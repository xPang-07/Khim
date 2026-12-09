// Supabase Edge Function: จุดเชื่อมระหว่างเว็บกับฐานข้อมูล
// - ตรวจรหัสลับและรหัสผู้ดูแลบนเซิร์ฟเวอร์
// - ซ่อนเนื้อหาที่ยังไม่ถึงเวลาเปิด ก่อนส่งให้เบราว์เซอร์
// - เขียนข้อมูลได้เฉพาะเมื่อรหัสผู้ดูแลถูกต้อง

import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type, authorization, apikey, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const sb = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
);

// ตั้งค่าด้วยคำสั่ง: supabase secrets set ADMIN_PASSCODE=1234
const ADMIN_PASSCODE = Deno.env.get("ADMIN_PASSCODE") ?? "";
const BUCKET = "photos";
const KINDS = ["settings", "chapter", "memory", "album", "event", "letter"];

// ฟิลด์ที่ยังส่งให้ผู้ชมได้ตอนเนื้อหายังล็อกอยู่ (นอกนั้นถูกซ่อน)
const KEEP_WHEN_LOCKED: Record<string, string[]> = {
  event: ["title", "type", "event_date", "description", "placeholder", "show_countdown"],
  letter: ["title"],
};

// ตั้งค่าด้วยคำสั่ง: supabase secrets set DISCORD_WEBHOOK_URL="https://discord.com/api/webhooks/..."
const DISCORD_WEBHOOK_URL = Deno.env.get("DISCORD_WEBHOOK_URL") ?? "";

async function sendDiscord(message: string) {
  if (!DISCORD_WEBHOOK_URL) return;
  const time = new Date().toLocaleString("th-TH", { timeZone: "Asia/Bangkok" });
  try {
    const res = await fetch(DISCORD_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        content: `${message}\n🕒 ${time} น.`.slice(0, 2000),
        allowed_mentions: { parse: [] }, // กันข้อความไป @everyone
      }),
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) console.warn("discord webhook:", res.status);
  } catch (err) {
    console.warn("discord webhook:", (err as Error).name);
  }
}

// ส่งเบื้องหลัง ไม่ให้ผู้ใช้ต้องรอ Discord
function notify(message: string) {
  const task = sendDiscord(message);
  (globalThis as any).EdgeRuntime?.waitUntil(task);
}

// แจ้งรหัสผิดไม่เกิน 1 ครั้งต่อ 30 วินาที กันการยิงรัว
let lastWrongNotice = 0;

async function codeMatches(code: unknown) {
  const { data } = await sb
    .from("content")
    .select("data")
    .eq("kind", "secret")
    .eq("id", "secret")
    .maybeSingle();
  return !!data && typeof code === "string" && code === data.data?.code;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, "Content-Type": "application/json" },
  });

const isAdmin = (passcode: unknown) =>
  ADMIN_PASSCODE.length > 0 && typeof passcode === "string" && passcode === ADMIN_PASSCODE;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  if (req.method !== "POST") return json({ error: "ไม่รองรับวิธีนี้" }, 405);

  let body: any;
  try {
    body = await req.json();
  } catch {
    return json({ error: "ข้อมูลที่ส่งมาไม่ถูกต้อง" }, 400);
  }

  const admin = isAdmin(body.passcode);

  // การเขียนข้อมูลทุกครั้งต้องมีรหัสผู้ดูแลที่ถูกต้อง
  const ADMIN_ACTIONS = ["save", "delete", "upload_url"];
  if (ADMIN_ACTIONS.includes(body.action) && !admin) {
    return json({ error: "ไม่มีสิทธิ์ใช้งานส่วนผู้ดูแล" }, 401);
  }

  switch (body.action) {
    case "check_admin":
      return json({ ok: admin });

    case "check_code": {
      const ok = await codeMatches(body.code);
      if (ok) {
        notify("🔓 มีคนเข้าสู่เว็บด้วยรหัสลับ");
      } else if (Date.now() - lastWrongNotice > 30_000) {
        lastWrongNotice = Date.now();
        notify("⚠️ มีคนใส่รหัสลับผิด");
      }
      return json({ ok });
    }

    // แจ้งการกระทำของผู้ชม: ต้องมีรหัสลับถูกต้อง และเซิร์ฟเวอร์อ่านชื่อเรื่องจากฐานข้อมูลเอง
    case "log": {
      const events: Record<string, [string, string]> = {
        open_letter: ["letter", "💌 เปิดอ่านจดหมาย"],
        open_album: ["album", "🖼️ เปิดดูอัลบั้ม"],
      };
      if (!Object.hasOwn(events, body.event) || typeof body.id !== "string") {
        return json({ error: "ข้อมูลไม่ถูกต้อง" }, 400);
      }
      if (!(await codeMatches(body.code))) return json({ error: "ไม่มีสิทธิ์" }, 401);
      const [kind, label] = events[body.event];
      const { data: row } = await sb
        .from("content")
        .select("data, published, unlock_at")
        .eq("kind", kind)
        .eq("id", body.id)
        .maybeSingle();
      if (!row?.published || (row.unlock_at && Date.parse(row.unlock_at) > Date.now())) {
        return json({ ok: false });
      }
      notify(`${label}: ${row.data?.title || "(ไม่มีชื่อ)"}`);
      return json({ ok: true });
    }

    case "list": {
      const { data, error } = await sb
        .from("content")
        .select("*")
        .neq("kind", "secret")
        .neq("kind", "diary") // ไดอารี่อ่านได้ผ่าน diary_list ที่ตรวจรหัสเท่านั้น
        .order("sort_order", { ascending: true });
      if (error) return json({ error: error.message }, 500);

      const now = Date.now();
      // as_guest: ผู้ดูแลขอดูในมุมมองเดียวกับผู้ชม (ซ่อนที่ยังไม่เผยแพร่และที่ยังล็อก)
      const viewer = admin && !body.as_guest;
      const rows = (data ?? [])
        .filter((r) => viewer || r.published)
        .map((r) => {
          const locked = !viewer && !!r.unlock_at && Date.parse(r.unlock_at) > now;
          let d: Record<string, unknown> = r.data ?? {};
          if (locked) {
            const keep = KEEP_WHEN_LOCKED[r.kind] ?? [];
            d = Object.fromEntries(keep.filter((k) => k in d).map((k) => [k, d[k]]));
          }
          return {
            ...d,
            id: r.id,
            kind: r.kind,
            sort_order: r.sort_order,
            unlock_at: r.unlock_at,
            published: r.published,
            updated_at: r.updated_at,
            locked,
          };
        });
      return json({ rows });
    }

    case "save": {
      if (!admin) return json({ error: "ไม่มีสิทธิ์ใช้งานส่วนผู้ดูแล" }, 401);
      const { kind, id, sort_order = 0, data = {} } = body;
      const allowed = [...KINDS, "secret"];
      if (!allowed.includes(kind) || typeof id !== "string" || !id) {
        return json({ error: "ข้อมูลไม่ถูกต้อง" }, 400);
      }
      const { error } = await sb.from("content").upsert(
        {
          id,
          kind,
          sort_order: Number(sort_order) || 0,
          unlock_at: data.unlock_at || null,
          published: data.published !== false,
          data,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "kind,id" },
      );
      if (error) return json({ error: error.message }, 500);
      return json({ ok: true });
    }

    case "delete": {
      if (!admin) return json({ error: "ไม่มีสิทธิ์ใช้งานส่วนผู้ดูแล" }, 401);
      const { kind, id } = body;
      if (![...KINDS, "diary"].includes(kind) || typeof id !== "string") {
        return json({ error: "ข้อมูลไม่ถูกต้อง" }, 400);
      }
      const { error } = await sb.from("content").delete().eq("kind", kind).eq("id", id);
      if (error) return json({ error: error.message }, 500);
      return json({ ok: true });
    }

    case "upload_url": {
      if (!admin) return json({ error: "ไม่มีสิทธิ์ใช้งานส่วนผู้ดูแล" }, 401);
      const ext =
        String(body.filename ?? "").split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") ||
        "jpg";
      const path = `${crypto.randomUUID()}.${ext}`;
      const { data, error } = await sb.storage.from(BUCKET).createSignedUploadUrl(path);
      if (error) return json({ error: error.message }, 500);
      const { data: pub } = sb.storage.from(BUCKET).getPublicUrl(path);
      return json({ signedUrl: data.signedUrl, publicUrl: pub.publicUrl });
    }

    // ไดอารี่: อ่านและเขียนได้เมื่อมีรหัสลับหรือรหัสผู้ดูแล
    case "diary_list": {
      if (!admin && !(await codeMatches(body.code))) return json({ error: "ไม่มีสิทธิ์" }, 401);
      const { data, error } = await sb
        .from("content")
        .select("id, data")
        .eq("kind", "diary")
        .order("id", { ascending: false })
        .limit(1000);
      if (error) return json({ error: error.message }, 500);
      const entries = (data ?? []).map((r) => ({
        id: r.id,
        text: r.data?.text ?? "",
        created_at: r.data?.created_at,
      }));
      return json({ entries });
    }

    case "diary_save": {
      if (!admin && !(await codeMatches(body.code))) return json({ error: "ไม่มีสิทธิ์" }, 401);
      const text = typeof body.text === "string" ? body.text.trim() : "";
      if (!text || text.length > 5000) return json({ error: "ข้อความว่างหรือยาวเกินไป" }, 400);

      const now = new Date().toISOString(); // เวลาบันทึกมาจากเซิร์ฟเวอร์
      let id = `diary-${Date.now()}-${crypto.randomUUID().slice(0, 8)}`;
      let createdAt = now;
      if (body.id) {
        // แก้ของเดิมได้เฉพาะผู้ดูแล และคงเวลาเดิมไว้
        if (!admin) return json({ error: "ไม่มีสิทธิ์แก้ไขบันทึก" }, 401);
        const { data: old } = await sb
          .from("content")
          .select("data")
          .eq("kind", "diary")
          .eq("id", String(body.id))
          .maybeSingle();
        if (!old) return json({ error: "ไม่พบบันทึกนี้" }, 404);
        id = String(body.id);
        createdAt = old.data?.created_at ?? now;
      }

      const { error } = await sb.from("content").upsert(
        { id, kind: "diary", sort_order: 0, published: true, data: { text, created_at: createdAt }, updated_at: now },
        { onConflict: "kind,id" },
      );
      if (error) {
        const needsSql = error.message.includes("content_kind_check");
        return json({ error: needsSql ? "ยังไม่ได้รันไฟล์ supabase/diary.sql ในฐานข้อมูล" : error.message }, 500);
      }
      if (!admin && !body.id) notify("📔 มีบันทึกไดอารี่ใหม่");
      return json({ ok: true, id });
    }

    default:
      return json({ error: "ไม่รู้จักคำสั่งนี้" }, 400);
  }
});
