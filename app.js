/* =========================================================
   การตั้งค่า
   ========================================================= */
const CONFIG = {
  // ใส่ URL ของ Edge Function หลังจาก deploy (ดูคู่มือใน README.md)
  apiUrl: "https://dndqgwrpyeyfaqofpkrv.supabase.co/functions/v1/api",
  timezone: "Asia/Bangkok",
  sessionMinutes: 180,
  wrongCodeMessage: "กรอกรหัสในโทรศัพท์อยู่ทุกวัน ไม่รู้รึ",

  // ปฏิกิริยาเมื่อใส่รหัสผิด เพิ่มแอนิเมชันใหม่ได้ที่นี่
  onWrongCode: [
    (el) => {
      el.classList.remove("shake");
      void el.offsetWidth;
      el.classList.add("shake");
    },
  ],
};

const ICON_PATHS = {
  home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/>',
  heart: '<path d="M12 20s-7.5-4.6-9.2-9.3C1.6 7.3 4 4.5 7 4.5c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3 0 5.4 2.8 4.2 6.2C19.5 15.4 12 20 12 20Z"/>',
  image: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="m4 17 5-4.5 4 3.5 3-2.5 4 3.5"/>',
  mail: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="m3.5 7 8.5 6.5L20.5 7"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  book: '<path d="M5 4.5A2 2 0 0 1 7 2.5h12v16H7a2 2 0 0 0-2 2z"/><path d="M5 20.5a2 2 0 0 0 2 1h12v-3M9 7h6M9 10.5h4"/>',
  pencil: '<path d="M4 20l1-4.5L16 4.5a2.1 2.1 0 0 1 3 3L8 18.5z"/><path d="m14 6.5 3 3"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
  left: '<path d="m14.5 5-7 7 7 7"/>', right: '<path d="m9.5 5 7 7-7 7"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  up: '<path d="m5 14.5 7-7 7 7"/>', down: '<path d="m5 9.5 7 7 7-7"/>',
};
const ic = (n) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON_PATHS[n] || ""}</svg>`;
const plain = (t) => String(t ?? "").replace(/\s*[♡♥❤]\uFE0F?/g, "");

const ACCENTS = {
  pink: ["ชมพู", "#f8c8dc", "#c4678d", "#fde6f0"],
  lavender: ["ลาเวนเดอร์", "#a99bd1", "#7f6fb0", "#e5defa"],
  sky: ["ฟ้า", "#7fb2d9", "#4f86b3", "#d6e8f6"],
  mint: ["มินต์", "#7fc4ad", "#4f9a83", "#d5efe5"],
  peach: ["พีช", "#e9a27a", "#c97a4d", "#fadfcf"],
};
const HOME_SECTIONS = {
  counter: "นับเวลาที่เป็นแฟนกัน",
  anniversary: "นับถอยหลังวันครบรอบรายเดือน",
  quote: "คำพูด / ข้อความพิเศษ",
  memories: "ความทรงจำล่าสุด",
  albums: "อัลบั้ม",
  links: "ปุ่มลัดไปหน้าต่าง ๆ",
};
const DEFAULT_SETTINGS = {
  site_title: "Pang & Khim", name_a: "Pang", name_b: "Khim", tagline: "",
  welcome_eyebrow: "ยินดีต้อนรับกลับมา", welcome_title: "Pang & Khim", welcome_text: "",
  hero_image: "", hero_layout: "center",
  btn1_label: "จดหมาย", btn1_link: "#/letters", btn2_label: "อัลบั้ม", btn2_link: "#/albums",
  together_since: "2026-01-04",
  quote_text: "", quote_by: "",
  accent: "pink", hearts: true,
  home_sections: [
    { id: "counter", on: true }, { id: "anniversary", on: true },
    { id: "quote", on: true },
    { id: "memories", on: true }, { id: "albums", on: true }, { id: "links", on: false },
  ],
  journey_hidden: true,
  journey_message: "หน้านี้กำลังถูกสร้างอยู่ เร็ว ๆ นี้จะเปิดให้ดูนะ",
};

// โครงสร้างฟอร์มผู้ดูแล: แต่ละประเภทมีฟิลด์อะไรบ้าง
const SCHEMA = {
  chapter: {
    label: "บทของเรา",
    fields: [
      { k: "title", t: "text", l: "ชื่อบท" },
      { k: "description", t: "textarea", l: "คำอธิบาย" },
    ],
  },
  memory: {
    label: "ความทรงจำ",
    fields: [
      { k: "chapter_id", t: "select", l: "อยู่ในบท", o: "chapters" },
      { k: "title", t: "text", l: "หัวข้อ" },
      { k: "date", t: "date", l: "วันที่" },
      { k: "location", t: "text", l: "สถานที่ (ถ้ามี)" },
      { k: "description", t: "textarea", l: "ข้อความ" },
      { k: "images", t: "gallery", l: "รูปภาพ" },
    ],
  },
  album: {
    label: "อัลบั้ม",
    fields: [
      { k: "title", t: "text", l: "ชื่ออัลบั้ม" },
      { k: "description", t: "textarea", l: "คำอธิบาย" },
      { k: "date", t: "date", l: "วันที่" },
      { k: "cover", t: "image", l: "รูปปก" },
      { k: "images", t: "gallery", l: "รูปภาพ" },
    ],
  },
  letter: {
    label: "จดหมาย",
    fields: [
      { k: "title", t: "text", l: "หัวจดหมาย" },
      { k: "unlock_at", t: "datetime", l: "เวลาเปิด (เวลาประเทศไทย)", h: "เว้นว่าง = เปิดอ่านได้ทันที" },
      { k: "cover", t: "image", l: "รูปปกซอง" },
      { k: "content", t: "textarea", l: "เนื้อหาจดหมาย", big: true },
      { k: "signature", t: "text", l: "ลงท้าย" },
      { k: "published", t: "bool", l: "เผยแพร่" },
    ],
  },
  settings: {
    label: "หน้าแรกและธีม",
    fields: [
      { t: "heading", l: "ส่วนต้อนรับ (บนสุดของหน้าแรก)" },
      { k: "welcome_eyebrow", t: "text", l: "ข้อความเล็กด้านบน" },
      { k: "welcome_title", t: "text", l: "หัวข้อใหญ่" },
      { k: "welcome_text", t: "textarea", l: "ข้อความต้อนรับ" },
      { k: "hero_image", t: "image", l: "รูปหน้าแรก", h: "แนะนำรูปแนวตั้ง ใบหน้าอยู่กลางภาพ" },
      { k: "hero_layout", t: "select", l: "รูปแบบการจัดวาง", o: [["center", "กลางหน้า (รูปอยู่บน)"], ["split", "รูปอยู่ข้างข้อความ"], ["cover", "รูปเต็มพื้นหลัง"]] },
      { k: "btn1_label", t: "text", l: "ปุ่มที่ 1: ข้อความ", h: "เว้นว่าง = ไม่แสดงปุ่ม" },
      { k: "btn1_link", t: "text", l: "ปุ่มที่ 1: ลิงก์", h: "หน้าในเว็บ เช่น #/albums หรือ https://..." },
      { k: "btn2_label", t: "text", l: "ปุ่มที่ 2: ข้อความ" },
      { k: "btn2_link", t: "text", l: "ปุ่มที่ 2: ลิงก์" },
      { t: "heading", l: "ชื่อและวันสำคัญ" },
      { k: "name_a", t: "text", l: "ชื่อคนที่ 1" },
      { k: "name_b", t: "text", l: "ชื่อคนที่ 2" },
      { k: "together_since", t: "date", l: "วันที่เริ่มคบกัน", h: "ใช้นับเวลาที่เป็นแฟนกัน และวันครบรอบรายเดือน" },
      { t: "heading", l: "ส่วนต่าง ๆ ในหน้าแรก" },
      { k: "home_sections", t: "sections", l: "เปิด/ปิดและเรียงลำดับ", h: "ติ๊กเพื่อแสดง ใช้ปุ่มลูกศรเพื่อเรียง" },
      { k: "quote_text", t: "textarea", l: "คำพูด / ข้อความพิเศษ" },
      { k: "quote_by", t: "text", l: "ชื่อผู้พูด (ถ้ามี)" },
      { t: "heading", l: "ธีมและบรรยากาศ" },
      { k: "accent", t: "select", l: "สีหลัก", o: Object.entries(ACCENTS).map(([k, v]) => [k, v[0]]) },
      { k: "hearts", t: "bool", l: "แสดงหัวใจลอยในพื้นหลัง" },
      { t: "heading", l: "ทั่วไป" },
      { k: "site_title", t: "text", l: "ชื่อเว็บไซต์" },
      { k: "tagline", t: "text", l: "ข้อความใต้ชื่อ (หน้าใส่รหัส)" },
      { t: "heading", l: "หน้าเรื่องราวของเรา" },
      { k: "journey_hidden", t: "bool", l: "ซ่อนหน้าเรื่องราวของเรา (กำลังสร้าง)" },
      { k: "journey_message", t: "textarea", l: "ข้อความตอนที่หน้านี้ถูกซ่อน" },
    ],
  },
  secret: {
    label: "รหัสลับ",
    fields: [{ k: "code", t: "text", l: "รหัสลับใหม่สำหรับเธอ" }],
  },
};

/* =========================================================
   ตัวช่วย
   ========================================================= */
const $ = (sel, root = document) => root.querySelector(sel);
const view = $("#view");
const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const SESSION_KEY = "ols_session_until";
const ADMIN_KEY = "ols_admin_pass";
const CODE_KEY = "ols_code"; // รหัสลับที่ผ่านแล้ว ใช้ยืนยันตอนส่ง log

let store = emptyStore();
let entranceMode = "guest"; // "guest" หรือ "admin"
let draft = null;           // ข้อมูลที่กำลังแก้ไขในหน้าผู้ดูแล
let editMode = false;       // ผู้ดูแลเปิดโหมดแก้ไขบนหน้าเว็บ

let lastRefresh = 0;
let lastHash = null;
let toastTimer;

function emptyStore() {
  return {
    settings: { ...DEFAULT_SETTINGS },
    chapters: [], memories: [], albums: [], events: [], letters: [],
  };
}

function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function paragraphs(text) {
  return esc(text)
    .split(/\n{2,}/)
    .map((p) => `<p>${p.replace(/\n/g, "<br>")}</p>`)
    .join("");
}

function fmtDate(s) {
  if (!s) return "";
  const d = new Date(s.length === 10 ? `${s}T00:00:00+07:00` : s);
  return d.toLocaleDateString("th-TH", { day: "numeric", month: "long", year: "numeric", timeZone: CONFIG.timezone });
}

function fmtDateTime(iso) {
  return `${new Date(iso).toLocaleString("th-TH", {
    day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: CONFIG.timezone,
  })} น.`;
}

// แปลงเวลาเป็นค่าที่ช่อง datetime-local แสดงได้ (เวลาประเทศไทย)
function toInputDateTime(iso) {
  if (!iso) return "";
  return new Date(iso)
    .toLocaleString("sv-SE", { timeZone: CONFIG.timezone, hour12: false })
    .slice(0, 16)
    .replace(" ", "T");
}

function splitMs(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

function emptyState(text) {
  return `<div class="empty">${esc(text)}</div>`;
}

function coverHtml(src, fallback) {
  if (src) return `<div class="cover"><img src="${esc(src)}" alt="" loading="lazy" /></div>`;
  return `<div class="cover" aria-hidden="true">${ic(fallback || "heart")}</div>`;
}

function setNotice(msg, isError = false) {
  const t = $("#toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.toggle("error", isError);
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), isError ? 5000 : 2600);
}

function applyTheme() {
  const s = store.settings, a = ACCENTS[s.accent] || ACCENTS.pink, st = document.documentElement.style;
  st.setProperty("--rose", a[1]); st.setProperty("--rose-deep", a[2]); st.setProperty("--soft-pink", a[3]);
  $("#hearts").hidden = s.hearts === false;
  $("#brand").innerHTML = `${esc(plain(s.site_title))}${ic("heart")}`;
  document.title = plain(s.site_title);
}

/* =========================================================
   การเชื่อมต่อ API
   ========================================================= */
function adminPass() {
  return sessionStorage.getItem(ADMIN_KEY) || undefined;
}

async function api(action, body = {}) {
  const res = await fetch(CONFIG.apiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action, passcode: adminPass(), ...body }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || "เกิดข้อผิดพลาด กรุณาลองใหม่");
  return json;
}

// แจ้งเตือน Discord ผ่านเซิร์ฟเวอร์ (ไม่รอผล ถ้าส่งไม่ได้หน้าเว็บยังใช้ได้ปกติ)
// ไม่ส่งเมื่อเป็นผู้ดูแล เพื่อไม่ให้การทดสอบของตัวเองไปกวนใน Discord
function logAction(event, id) {
  const code = sessionStorage.getItem(CODE_KEY);
  if (!code || isAdminSession()) return;
  fetch(CONFIG.apiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "log", event, id, code }),
    keepalive: true,
  }).catch(() => {});
}

let loadedAdmin = false;
const wantsFullData = () => routeParts()[0] === "admin" || (editMode && isAdminSession());

async function loadData() {
  loadedAdmin = wantsFullData();
  const { rows = [] } = await api("list", { as_guest: !loadedAdmin });
  const of = (kind) =>
    rows.filter((r) => r.kind === kind).sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
  const site = rows.find((r) => r.kind === "settings") || {};
  const settings = { ...DEFAULT_SETTINGS, ...site };
  settings.together_since ||= DEFAULT_SETTINGS.together_since;
  settings.home_sections = withNewSections(settings.home_sections);
  store = {
    settings,
    chapters: of("chapter"),
    memories: of("memory"),
    albums: of("album"),
    events: of("event"),
    letters: of("letter"),
    raw: rows,
  };
}

// ค่าที่เคยบันทึกไว้อาจยังไม่มีส่วนครบรอบ หรือยังมีส่วนวันเกิดที่เอาออกแล้ว
function withNewSections(saved) {
  const list = structuredCloneSafe(Array.isArray(saved) ? saved : DEFAULT_SETTINGS.home_sections)
    .filter((x) => !["birthdays", "countdown"].includes(x.id));
  if (!list.some((x) => x.id === "anniversary")) {
    list.splice(list.findIndex((x) => x.id === "counter") + 1, 0, { id: "anniversary", on: true });
  }
  return list;
}

function itemsOf(kind) {
  return { chapter: store.chapters, memory: store.memories,
    album: store.albums, letter: store.letters }[kind] || [];
}

async function uploadImage(file) {
  const { signedUrl, publicUrl } = await api("upload_url", { filename: file.name });
  const res = await fetch(signedUrl, {
    method: "PUT",
    headers: { "Content-Type": file.type || "application/octet-stream" },
    body: file,
  });
  if (!res.ok) throw new Error("อัปโหลดรูปไม่สำเร็จ");
  return publicUrl;
}

/* =========================================================
   การเข้าสู่ระบบ (ฝั่งเบราว์เซอร์ใช้แค่เก็บเวลาหมดอายุ)
   ========================================================= */
function hasSession() {
  const until = Number(sessionStorage.getItem(SESSION_KEY));
  return Number.isFinite(until) && until > Date.now();
}

function startSession() {
  sessionStorage.setItem(SESSION_KEY, String(Date.now() + CONFIG.sessionMinutes * 60000));
}

function isAdminSession() {
  return hasSession() && !!adminPass();
}

async function logout() {
  sessionStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(ADMIN_KEY);
  sessionStorage.removeItem(CODE_KEY);
  draft = null;
  editMode = false;
  closeDrawer(true);
  closeDiary(true);
  location.hash = "";
  try { await loadData(); } catch { /* ใช้ข้อมูลเดิม */ }
  renderApp();
}

// หน้าผู้ใช้แสดงข้อมูลเหมือนที่ผู้ชมเห็นจริง (ซ่อนที่ยังไม่เผยแพร่/ยังไม่ถึงเวลา) ส่วนห้องผู้ดูแลเห็นทั้งหมด
async function onRoute() {
  const adm = routeParts()[0] === "admin";
  if (!$("#drawer").hidden) closeDrawer(true);
  if (!adm) draft = null;
  if (isAdminSession() && loadedAdmin !== wantsFullData()) {
    try { await loadData(); } catch { /* ใช้ข้อมูลเดิม */ }
  }
  renderApp();
}

/* =========================================================
   หน้ารหัสลับ
   ========================================================= */
function renderEntrance() {
  document.body.classList.remove("unlocking");
  $("#site-header").hidden = true;
  $("#fabs").hidden = true;
  const isAdm = entranceMode === "admin";
  const label = isAdm ? "รหัสผู้ดูแล" : "รหัสลับ";
  const len = isAdm ? CODE_LENGTH.admin : CODE_LENGTH.guest;

  view.innerHTML = `
    <section class="entrance">
      <div class="entrance-inner">
        <p class="eyebrow">${isAdm ? "พื้นที่ของผู้ดูแล" : "เฉพาะสำหรับเธอ"}</p>
        <h1 class="entrance-title">${esc(store.settings.site_title)}</h1>
        <p class="lead center">${esc(store.settings.tagline)}</p>
        <form class="entrance-form" id="code-form" autocomplete="off">
          <div class="otp" style="--otp-count:${len}" role="group" aria-label="${label} ${len} หลัก">
            ${Array.from({ length: len }, (_, i) =>
              `<input class="otp-box" type="password" inputmode="numeric" autocomplete="off" aria-label="${label} หลักที่ ${i + 1}" data-otp />`).join("")}
          </div>
          <button class="btn" id="code-submit" type="submit">เข้าสู่ระบบ</button>
          <div class="feedback" id="feedback" role="status"></div>
          <button class="link-btn" type="button" id="mode-toggle">
            ${isAdm ? "← กลับไปหน้ารหัสลับ" : "เข้าสู่ระบบผู้ดูแล"}
          </button>
        </form>
      </div>
    </section>`;

  $("#code-form").addEventListener("submit", onCodeSubmit);
  bindOtp($("#code-form"));
  $("#mode-toggle").addEventListener("click", () => {
    entranceMode = isAdm ? "guest" : "admin";
    renderEntrance();
  });
  otpBoxes()[0].focus();
}

// จำนวนหลักของรหัส: รหัสลับ 6 หลัก รหัสผู้ดูแล 4 หลัก
const CODE_LENGTH = { guest: 6, admin: 4 };
const otpBoxes = () => [...document.querySelectorAll("[data-otp]")];

// ทำให้ช่องรหัสทำงานเหมือน OTP: พิมพ์แล้วไปช่องถัดไป ลบแล้วถอยกลับ ลูกศรซ้ายขวา วางรหัสทั้งชุดได้ ครบแล้วส่งอัตโนมัติ
function bindOtp(form) {
  const boxes = otpBoxes();
  const focusAt = (i) => {
    const b = boxes[Math.max(0, Math.min(i, boxes.length - 1))];
    b.focus();
    b.select();
  };
  const full = () => boxes.every((b) => b.value);

  boxes.forEach((box, i) => {
    box.addEventListener("focus", () => box.select());
    box.addEventListener("input", () => {
      box.value = box.value.replace(/\D/g, "").slice(-1);
      if (box.value && i < boxes.length - 1) focusAt(i + 1);
      if (full()) form.requestSubmit();
    });
    box.addEventListener("keydown", (e) => {
      if (e.key === "Backspace" && !box.value && i > 0) {
        e.preventDefault();
        boxes[i - 1].value = "";
        focusAt(i - 1);
      } else if (e.key === "ArrowLeft" && i > 0) {
        e.preventDefault();
        focusAt(i - 1);
      } else if (e.key === "ArrowRight" && i < boxes.length - 1) {
        e.preventDefault();
        focusAt(i + 1);
      }
    });
  });

  form.addEventListener("paste", (e) => {
    const text = (e.clipboardData || window.clipboardData).getData("text").replace(/\D/g, "");
    if (!text) return;
    e.preventDefault();
    boxes.forEach((b, i) => { b.value = text[i] ?? ""; });
    if (full()) {
      boxes[boxes.length - 1].focus();
      form.requestSubmit();
    } else {
      focusAt(text.length);
    }
  });
}

async function onCodeSubmit(e) {
  e.preventDefault();
  const fb = $("#feedback");
  const btn = $("#code-submit");
  const boxes = otpBoxes();
  if (btn.disabled) return;

  const guess = boxes.map((b) => b.value).join("");
  if (guess.length < boxes.length) {
    fb.textContent = `กรอกรหัสให้ครบ ${boxes.length} หลัก`;
    boxes.find((b) => !b.value).focus();
    return;
  }

  const setBusy = (busy) => { btn.disabled = busy; boxes.forEach((b) => (b.disabled = busy)); };
  setBusy(true);
  fb.textContent = "กำลังตรวจสอบ...";
  let ok = false;
  try {
    const res = entranceMode === "admin"
      ? await api("check_admin", { passcode: guess })
      : await api("check_code", { code: guess });
    ok = !!res.ok;
  } catch (err) {
    fb.textContent = err instanceof TypeError
      ? "เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ กรุณาลองใหม่"
      : err.message;
    setBusy(false);
    return;
  }
  if (!ok) setBusy(false);

  if (ok) {
    startSession();
    if (entranceMode === "admin") sessionStorage.setItem(ADMIN_KEY, guess);
    else sessionStorage.setItem(CODE_KEY, guess);
    document.body.classList.add("unlocking");
    setTimeout(() => {
      document.body.classList.remove("unlocking");
      location.hash = "#/home";
      renderApp();
    }, REDUCED_MOTION ? 50 : 1000);
    return;
  }

  fb.textContent = CONFIG.wrongCodeMessage;
  boxes.forEach((b) => (b.value = ""));
  boxes[0].focus();

  const card = $(".entrance-inner");
  CONFIG.onWrongCode.forEach((handler) => {
    try { handler(card); } catch (err) { console.warn(err); }
  });
}

/* =========================================================
   การแสดงผลหลัก
   ========================================================= */
function routeParts() {
  return location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
}

function renderApp() {
  applyTheme();
  if (!hasSession()) {
    renderEntrance();
    return;
  }

  let [name = "home", kind, id] = routeParts();
  if (name === "admin" && !kind) {
    kind = "settings";
    history.replaceState(null, "", "#/admin/settings");
  }
  const admin = isAdminSession();
  $("#site-header").hidden = false;
  $("#fabs").hidden = false;
  $("#edit-fab").hidden = !admin;
  $("#edit-fab").classList.toggle("on", admin && editMode);
  $("#edit-fab").setAttribute("aria-pressed", String(admin && editMode));
  $("#logout-btn").hidden = false;
  document.querySelectorAll(".site-nav a[data-route]").forEach((a) => {
    a.classList.toggle("active", a.dataset.route === name);
  });

  let html;
  if (name === "admin") {
    html = admin ? renderAdmin(kind, id) : `<div class="empty">หน้านี้สำหรับผู้ดูแลเท่านั้น</div>`;
  } else {
    const renderers = { home: renderHome, journey: renderJourney, albums: renderAlbums, letters: renderLetters };
    html = (renderers[name] || renderHome)();
  }

  const changed = location.hash !== lastHash;
  lastHash = location.hash;
  view.innerHTML = html;
  if (changed) {
    view.classList.remove("page-in");
    void view.offsetWidth;
    view.classList.add("page-in");
    window.scrollTo({ top: 0, behavior: "auto" });
    view.focus({ preventScroll: true });
  }
  if (name === "journey") observeTimeline();
  if (admin && editMode && name !== "admin") decorateForEdit(name);
  if (name === "admin") $(".admin-tabs a.active")?.scrollIntoView({ inline: "center", block: "nearest" });
}

/* =========================================================
   หน้าแรก
   ========================================================= */
function safeLink(l) { return /^(#\/|https?:\/\/)/.test(l || ""); }

/* ---------- ตัวนับเวลาและนับถอยหลัง (ยึดเวลาประเทศไทย) ---------- */
const TH_OFFSET = 7 * 3600e3;

// เที่ยงคืนเวลาไทยของวันที่กำหนด (month เริ่มที่ 0, เดือนเกิน 11 จะข้ามปีให้เอง)
// ถ้าเดือนนั้นไม่มีวันที่ดังกล่าว (เช่น 31) ใช้วันสุดท้ายของเดือน
function thMidnight(year, month, day) {
  const last = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return Date.UTC(year, month, Math.min(day, last)) - TH_OFFSET;
}

function thToday(now = Date.now()) {
  const d = new Date(now + TH_OFFSET);
  return { y: d.getUTCFullYear(), m: d.getUTCMonth(), d: d.getUTCDate() };
}

function togetherInfo(since, now = Date.now()) {
  const [y, m, d] = String(since || "").split("-").map(Number);
  const start = thMidnight(y, m - 1, d);
  if (!(now >= start)) return null;
  const t = thToday(now);
  let months = (t.y - y) * 12 + (t.m - (m - 1));
  if (thMidnight(y, m - 1 + months, d) > now) months--;
  const rest = Math.floor((now - thMidnight(y, m - 1 + months, d)) / 864e5);
  return { years: Math.floor(months / 12), months: months % 12, rest, ...splitMs(now - start) };
}

// ครบรอบรายเดือนครั้งถัดไป ในวันครบรอบเองจะได้ today = true ตลอดทั้งวัน
function nextMonthly(since, now = Date.now()) {
  const [y, m, d] = String(since || "").split("-").map(Number);
  if (!y || !m || !d) return null;
  const t = thToday(now);
  let n = Math.max(1, (t.y - y) * 12 + (t.m - (m - 1)));
  while (thMidnight(y, m - 1 + n, d) + 864e5 <= now) n++;
  const at = thMidnight(y, m - 1 + n, d);
  return { n, at, today: now >= at };
}

const pad2 = (n) => String(n).padStart(2, "0");
const isoDay = (ms) => new Date(ms + TH_OFFSET).toISOString().slice(0, 10);

function unitsHtml(ms) {
  const r = splitMs(ms);
  return `<div class="countdown">${[[r.days, "วัน"], [pad2(r.hours), "ชั่วโมง"], [pad2(r.minutes), "นาที"], [pad2(r.seconds), "วินาที"]]
    .map(([v, l]) => `<div><strong>${v}</strong><span>${l}</span></div>`).join("")}</div>`;
}

const LIVE = {
  counter(s) {
    const i = togetherInfo(s.together_since);
    if (!i) return "";
    const ymd = [i.years && `${i.years} ปี`, i.months && `${i.months} เดือน`, `${i.rest} วัน`].filter(Boolean).join(" ");
    return `<div class="card counter"><p class="eyebrow">เราเป็นแฟนกันมาแล้ว</p><strong class="big-num">${i.days.toLocaleString("th-TH")}</strong><span>วัน</span>
      <p class="clock">${pad2(i.hours)} ชั่วโมง ${pad2(i.minutes)} นาที ${pad2(i.seconds)} วินาที</p>
      <p class="ymd">${ymd}</p></div>`;
  },
  anniversary(s) {
    const a = nextMonthly(s.together_since);
    if (!a) return "";
    const name = a.n % 12 === 0 ? `ครบรอบ ${a.n / 12} ปี` : `ครบรอบ ${a.n} เดือน`;
    return `<div class="card counter ${a.today ? "celebrate" : ""}"><p class="eyebrow">${a.today ? "วันนี้วันของเรา" : "วันครบรอบถัดไป"}</p><h2>${a.today ? `สุขสันต์วัน${name}นะ` : name}</h2>
      <p class="muted">${esc(fmtDate(isoDay(a.at)))}</p>${a.today ? "" : unitsHtml(a.at - Date.now())}</div>`;
  },
};

function heroHtml() {
  const s = store.settings, lay = ["split", "cover"].includes(s.hero_layout) ? s.hero_layout : "center";
  const img = s.hero_image
    ? lay === "cover" ? `<img class="hero-bg" src="${esc(s.hero_image)}" alt="" />` : `<img class="hero-photo" src="${esc(s.hero_image)}" alt="" />`
    : "";
  const btns = [[s.btn1_label, s.btn1_link, ""], [s.btn2_label, s.btn2_link, "ghost"]]
    .filter(([t, l]) => t && safeLink(l))
    .map(([t, l, c]) => `<a class="btn ${c}" href="${esc(l)}">${esc(t)}</a>`).join("");
  return `
    <section class="hero2 ${lay}">
      ${img}
      <div class="hero-copy">
        ${s.welcome_eyebrow ? `<p class="eyebrow">${esc(s.welcome_eyebrow)}</p>` : ""}
        ${s.name_a || s.name_b ? `<p class="names">${esc(s.name_a)} <span class="names-ic">${ic("heart")}</span> ${esc(s.name_b)}</p>` : ""}
        <h1>${esc(plain(s.welcome_title))}</h1>
        ${s.welcome_text ? `<p class="lead">${esc(s.welcome_text)}</p>` : ""}
        ${btns ? `<div class="actions">${btns}</div>` : ""}
      </div>
    </section>`;
}

function homeSection(id) {
  const s = store.settings;
  const wrap = (inner) => `<section class="section-block">${inner}</section>`;
  switch (id) {
    case "counter":
    case "anniversary": {
      const inner = LIVE[id](s);
      return inner ? wrap(`<div data-live="${id}" aria-live="off">${inner}</div>`) : "";
    }
    case "quote":
      return s.quote_text ? wrap(`<blockquote class="quote">${esc(s.quote_text)}${s.quote_by ? `<cite>— ${esc(s.quote_by)}</cite>` : ""}</blockquote>`) : "";
    case "memories": {
      const r = store.memories.slice().sort((a, b) => (b.date || "").localeCompare(a.date || "")).slice(0, 3);
      return r.length ? wrap(`<div class="section-head"><h2>ความทรงจำล่าสุด</h2></div><div class="grid">${r.map(memoryPreviewCard).join("")}</div>`) : "";
    }
    case "albums": {
      const a = store.albums.slice(0, 2);
      return a.length ? wrap(`<div class="section-head"><h2>อัลบั้ม</h2></div><div class="grid">${a.map((x) => `<a class="card event-card" href="#/albums">${coverHtml(x.cover || x.images?.[0]?.src || "", "heart")}<h3>${esc(x.title)}</h3><p class="meta">${(x.images || []).length} รูป</p></a>`).join("")}</div>`) : "";
    }
    case "links":
      return wrap(`<div class="links">${[["#/letters", "จดหมาย"], ["#/journey", "เรื่องราวของเรา"], ["#/albums", "อัลบั้ม"]].map(([h, t]) => `<a class="card" href="${h}">${t}</a>`).join("")}</div>`);
    default:
      return "";
  }
}

function renderHome() {
  const order = Array.isArray(store.settings.home_sections) ? store.settings.home_sections : DEFAULT_SETTINGS.home_sections;
  return heroHtml() + order.filter((x) => x.on).map((x) => homeSection(x.id)).join("");
}

function memoryPreviewCard(m) {
  return `
    <article class="card event-card">
      ${coverHtml(m.images?.[0]?.src || "", "heart")}
      <h3>${esc(m.title)}</h3>
      <p class="meta">${esc(fmtDate(m.date))}</p>
    </article>`;
}

/* =========================================================
   เรื่องราวของเรา
   ========================================================= */
function renderJourney() {
  const hidden = store.settings.journey_hidden !== false;
  const admin = isAdminSession();
  if (hidden && !admin) {
    return `
      <section class="section-head">
        <p class="eyebrow">กำลังสร้างอยู่</p>
        <h1>เรื่องราวของเรา</h1>
      </section>
      <div class="card construction">
        <p class="lead">${esc(plain(store.settings.journey_message))}</p>
        <p class="muted">กำลังรวบรวมทุกความทรงจำให้เป็นเรื่องราวที่สมบูรณ์ ขอบคุณที่รอนะ</p>
      </div>`;
  }
  const banner = hidden && admin
    ? `<div class="notice">หน้านี้ยังซ่อนจากผู้ชมอยู่ เปิดได้ที่ ผู้ดูแล > หน้าแรก</div>`
    : "";
  const chapters = store.chapters.map((c) => {
    const memories = store.memories
      .filter((m) => m.chapter_id === c.id)
      .sort((a, b) => (a.date || "").localeCompare(b.date || ""));
    const body = memories.length
      ? `<div class="timeline">${memories.map(timelineItem).join("")}</div>`
      : emptyState("ความทรงจำของบทนี้จะมาอยู่ตรงนี้");
    return `
      <section class="chapter" data-chapter-id="${esc(c.id)}">
        <div class="section-head">
          <p class="eyebrow">บท</p>
          <h2>${esc(c.title)}</h2>
          <p class="muted">${esc(c.description)}</p>
        </div>
        ${body}
      </section>`;
  }).join("");

  return `
    ${banner}
    <section class="section-head">
      <p class="eyebrow">เรื่องราวในหน้ากระดาษ</p>
      <h1>เรื่องราวของเรา</h1>
      <p class="lead">ตั้งแต่จุดเริ่มต้นจนถึงตอนนี้ และทุกอย่างที่ยังรอให้เกิดขึ้น</p>
    </section>
    ${chapters || emptyState("ยังไม่มีบท")}`;
}

function timelineItem(m) {
  const photos = (m.images || [])
    .map((img, i) => `<button type="button" data-photo-set="memory:${esc(m.id)}" data-index="${i}" aria-label="ดูรูปที่ ${i + 1}"><img src="${esc(img.src)}" alt="${esc(img.caption || m.title)}" loading="lazy" /></button>`)
    .join("");
  return `
    <div class="timeline-item" data-memory-id="${esc(m.id)}">
      <article class="polaroid">
        ${photos ? `<div class="photo-grid">${photos}</div>` : ""}
        <h3 class="polaroid-title">${esc(m.title)}</h3>
        <p class="meta">${esc(fmtDate(m.date))}${m.location ? ` · ${esc(m.location)}` : ""}</p>
        ${m.description ? `<p class="polaroid-note">${esc(m.description)}</p>` : ""}
      </article>
    </div>`;
}

function observeTimeline() {
  const items = document.querySelectorAll(".timeline-item");
  if (REDUCED_MOTION || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("in");
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.15 });
  items.forEach((el) => io.observe(el));
}

/* =========================================================
   อัลบั้มความทรงจำ
   ========================================================= */
function renderAlbums() {
  const cards = store.albums.map((a) => `
    <button class="card event-card album-card" type="button" data-album="${esc(a.id)}">
      ${coverHtml(a.cover || a.images?.[0]?.src || "", "heart")}
      <h3>${esc(a.title)}</h3>
      <p class="meta">${esc(fmtDate(a.date))} · ${(a.images || []).length} รูป</p>
      <p class="muted small-text">${esc(a.description || "")}</p>
    </button>`).join("");

  return `
    <section class="section-head">
      <p class="eyebrow">กรอบรูปเล็ก ๆ</p>
      <h1>อัลบั้มความทรงจำ</h1>
      <p class="lead">ภาพที่อยากเก็บไว้ใกล้ตัว</p>
    </section>
    ${cards ? `<div class="grid">${cards}</div>` : emptyState("อัลบั้มของเราจะมาอยู่ตรงนี้เร็ว ๆ นี้")}
    <div id="album-detail" class="detail-slot"></div>`;
}

function showAlbum(id) {
  const album = store.albums.find((a) => a.id === id);
  const target = $("#album-detail");
  if (!album || !target) return;
  logAction("open_album", id);
  const photos = (album.images || [])
    .map((img, i) => `<button type="button" data-photo-set="album:${esc(album.id)}" data-index="${i}" aria-label="ดูรูปที่ ${i + 1}"><img src="${esc(img.src)}" alt="${esc(img.caption || album.title)}" loading="lazy" /></button>`)
    .join("");
  target.innerHTML = `
    <div class="section-head">
      <h2>${esc(album.title)}</h2>
      <p class="muted">${esc(album.description || "")}</p>
    </div>
    ${photos ? `<div class="photo-grid">${photos}</div>` : emptyState("ยังไม่มีรูปในอัลบั้มนี้")}`;
  target.scrollIntoView({ behavior: REDUCED_MOTION ? "auto" : "smooth", block: "start" });
}

/* =========================================================
   จดหมายรัก
   ========================================================= */
function allLetters() {
  return store.letters.slice().sort((a, b) => Date.parse(a.unlock_at || 0) - Date.parse(b.unlock_at || 0));
}

function renderLetters() {
  const letters = allLetters();
  const body = letters.length
    ? `<div class="letter-list">${letters.map(letterCard).join("")}</div>`
    : emptyState("จดหมายของเราจะรอตรงนี้ ปิดผนึกไว้จนถึงวันของมัน");
  return `
    <section class="section-head">
      <p class="eyebrow">ปิดผนึกด้วยความรัก</p>
      <h1>จดหมาย</h1>
    </section>
    ${body}`;
}

// เวลาที่เหลือ แสดงเฉพาะหน่วยใหญ่สุด: ปี, เดือน, สัปดาห์, วัน, ชั่วโมง, นาที, วินาที
function timeLeft(iso, now = Date.now()) {
  const at = Date.parse(iso);
  const ms = at - now;
  if (!(ms > 0)) return "กำลังเปิด...";

  // นับเดือนตามปฏิทินไทย (เดือนยาวไม่เท่ากัน)
  const a = new Date(now + TH_OFFSET), b = new Date(at + TH_OFFSET);
  let months = (b.getUTCFullYear() - a.getUTCFullYear()) * 12 + b.getUTCMonth() - a.getUTCMonth();
  const clock = (now + TH_OFFSET) % 864e5;
  if (thMidnight(a.getUTCFullYear(), a.getUTCMonth() + months, a.getUTCDate()) + clock > at) months--;
  if (months >= 12) return `อีก ${Math.floor(months / 12)} ปี`;
  if (months >= 1) return `อีก ${months} เดือน`;

  const units = [[7 * 864e5, "สัปดาห์"], [864e5, "วัน"], [3600e3, "ชั่วโมง"], [60e3, "นาที"], [1e3, "วินาที"]];
  const [size, name] = units.find(([n]) => ms >= n) || units[units.length - 1];
  return `อีก ${Math.max(1, Math.floor(ms / size))} ${name}`;
}

// โซ่สองเส้นไขว้กันบนซอง (viewBox สัดส่วน 16:10 เท่ากับซอง)
function chainsHtml() {
  const chain = (x1, y1, x2, y2) => {
    const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
    const length = Math.hypot(x2 - x1, y2 - y1);
    let links = "";
    for (let d = 0, i = 0; d <= length; d += 6.4, i++) {
      links += i % 2
        ? `<path d="M${d - 4} 0h8"/>`
        : `<rect x="${d - 4.6}" y="-3" width="9.2" height="6" rx="3"/>`;
    }
    return `<g transform="translate(${x1} ${y1}) rotate(${angle})"><g class="chain-edge">${links}</g><g class="chain-metal">${links}</g></g>`;
  };
  return `<svg class="chains" viewBox="0 0 160 100" aria-hidden="true">${chain(-4, -2, 164, 102)}${chain(164, -2, -4, 102)}</svg>`;
}

function letterCard(l) {
  const locked = !!l.locked;
  const read = localStorage.getItem(`ols_read_${l.id}`) === "1";
  const note = locked
    ? (l.unlock_at ? `<span class="envelope-note" data-unlock="${esc(l.unlock_at)}">${esc(timeLeft(l.unlock_at))}</span>` : "")
    : `<span class="envelope-note">${read ? "อ่านแล้ว" : "แตะเพื่อเปิด"}</span>`;
  return `
    <div>
      <button class="envelope ${locked ? "locked" : ""}" type="button" data-letter="${esc(l.id)}" ${locked ? 'aria-disabled="true"' : ""}
        aria-label="${locked ? "จดหมายที่ยังปิดผนึก" : "เปิดจดหมาย"}: ${esc(l.title)}">
        <div class="envelope-body">
          <div class="envelope-flap"></div>
          ${locked ? chainsHtml() : ""}
          <div class="envelope-seal" aria-hidden="true">${ic(locked ? "lock" : "heart")}</div>
          <div class="envelope-label">${esc(l.title)}${note}</div>
        </div>
      </button>
    </div>`;
}

// จดหมายเปิดเป็น popup ทีละฉบับ ปิดได้ด้วยปุ่มปิด, แตะพื้นหลัง หรือ Esc
const modal = { el: $("#letter-modal"), body: $("#letter-body"), last: null, state: "closed", run: 0, anims: [] };

/* ---------- ฉากซองจดหมาย: ดึงกระดาษออกมาคลี่ และพับเก็บกลับ ----------
   กระดาษที่พับ/คลี่คือสำเนาของจดหมายที่กำลังอ่าน ตัดเป็นสามท่อน ขนาดและตำแหน่งตรงกันพอดี
   จังหวะสลับกับแผ่นจริงจึงมองไม่เห็นรอยต่อ */
function stageParts() {
  const q = (c) => modal.el.querySelector(c);
  return {
    stage: q(".env-stage"), back: q(".env-back"), flap: q(".env-flap"), paper: q(".env-paper"),
    front: q(".env-front"), sheet: q(".env-stage ~ .letter-sheet"),
  };
}

function play(el, frames, duration, delay = 0, easing = "cubic-bezier(.45, 0, .25, 1)") {
  const a = el.animate(frames, { duration, delay, easing, fill: "forwards" });
  modal.anims.push(a);
  return a.finished;
}

function resetStage() {
  modal.run++;
  modal.anims.forEach((a) => a.cancel());
  modal.anims = [];
  const p = stageParts();
  p.stage.hidden = true;
  p.flap.style.zIndex = "";
  p.paper.replaceChildren();
  p.paper.style.transform = "";
}

const FLAT = "perspective(1600px) rotateX(0deg)";
const FOLD_TOP = "perspective(1600px) rotateX(-180deg)";
const FOLD_BOTTOM = "perspective(1600px) rotateX(180deg)";

// สร้างกระดาษสามท่อนจากส่วนของจดหมายที่เห็นอยู่บนจอ (เรียกตอน stage ยังไม่ขยับ)
function buildFold(p) {
  const r = p.sheet.getBoundingClientRect();
  const s = p.stage.getBoundingClientRect();
  const top = Math.max(r.top, 0);
  const height = Math.min(r.bottom, window.innerHeight) - top;
  const third = height / 3;
  Object.assign(p.paper.style, {
    left: `${r.left - s.left}px`, top: `${top - s.top}px`, width: `${r.width}px`, height: `${height}px`,
  });

  // ขอบนอกของกระดาษจริงปล่อยให้เงาและเทปกาวล้นออกได้ ส่วนรอยต่อซ้อนกันครึ่งพิกเซลกันเห็นเส้น
  const above = r.top >= 0 ? "-60px" : "0px";
  const below = r.bottom <= window.innerHeight ? "-60px" : "0px";
  const piece = (name, index, clipTop, clipBottom) => {
    const el = document.createElement("div");
    el.className = `fold fold-${name}`;
    el.style.top = `${index * third}px`;
    el.style.height = `${third}px`;
    const face = document.createElement("div");
    face.className = "face";
    face.style.clipPath = `inset(${clipTop} -60px ${clipBottom} -60px)`;
    const copy = p.sheet.cloneNode(true);
    copy.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"));
    Object.assign(copy.style, { top: `${r.top - top - index * third}px`, height: `${r.height}px`, width: `${r.width}px` });
    face.append(copy);
    el.append(face);
    if (name !== "mid") {
      const rear = document.createElement("div");
      rear.className = "rear";
      el.append(rear);
    }
    return el;
  };
  const mid = piece("mid", 1, "-.5px", "-.5px");
  const upper = piece("top", 0, above, "-.5px");
  const lower = piece("bottom", 2, "-.5px", below);
  p.paper.replaceChildren(mid, upper, lower);

  // ตำแหน่งตอนอยู่ในซอง: ย่อกระดาษที่พับแล้วให้พอดีซอง และตอนโผล่พ้นปากซอง
  const dx = s.left + s.width / 2 - (r.left + r.width / 2);
  const dy = s.top + s.height / 2 - (top + height / 2);
  const k = Math.min(1, (s.width * 0.9) / r.width, (s.height * 0.84) / third);
  return {
    top: upper, bottom: lower, middle: mid.firstChild,
    inside: `translate(${dx}px, ${dy}px) scale(${k})`,
    out: `translate(${dx}px, ${dy - s.height * 1.02}px) scale(${k})`,
  };
}

// เงาด้านข้างของท่อนกลาง: ซ่อนตอนพับอยู่ ค่อย ๆ แผ่ออกตอนคลี่
const NARROW = { clipPath: "inset(-.5px 0px -.5px 0px)" };
const WIDE = { clipPath: "inset(-.5px -60px -.5px -60px)" };
const HIDDEN_ENV = { opacity: 0, translate: "0 90px" };
const SHOWN_ENV = { opacity: 1, translate: "0 0" };

async function openFromEnvelope() {
  const p = stageParts(), run = modal.run;
  const envelope = [p.back, p.flap, p.front];
  const live = () => run === modal.run;
  p.stage.hidden = false;
  const f = buildFold(p);
  f.top.style.transform = FOLD_TOP;
  f.bottom.style.transform = FOLD_BOTTOM;
  p.paper.style.transform = f.inside;
  f.middle.style.clipPath = NARROW.clipPath;
  try {
    await play(p.stage, [{ opacity: 0, transform: "translateY(40px)" }, { opacity: 1, transform: "none" }], 350);
    await play(p.flap, [{ transform: "rotateX(0deg)" }, { transform: "rotateX(180deg)" }], 420);
    if (!live()) return;
    p.flap.style.zIndex = 1; // ฝาซองที่เปิดแล้วอยู่หลังกระดาษ
    await play(p.paper, [{ transform: f.inside }, { transform: f.out }], 550);
    // ซองเลื่อนลง กระดาษขยายเข้าตำแหน่งอ่าน แล้วคลี่ต่อเนื่องกันไปเลย
    await Promise.all([
      ...envelope.map((el) => play(el, [SHOWN_ENV, HIDDEN_ENV], 450)),
      play(p.paper, [{ transform: f.out }, { transform: "none" }], 700),
      play(f.middle, [NARROW, WIDE], 550, 700),
      play(f.top, [{ transform: FOLD_TOP }, { transform: FLAT }], 550, 450),
      play(f.bottom, [{ transform: FOLD_BOTTOM }, { transform: FLAT }], 550, 700),
    ]);
    if (!live()) return;
    modal.el.classList.add("reading"); // สลับเป็นแผ่นจริงในเฟรมเดียวกัน
    resetStage();
    modal.state = "open";
  } catch { /* ถูกยกเลิกเพราะกดปิดระหว่างเปิด */ }
}

async function closeIntoEnvelope() {
  resetStage();
  const p = stageParts(), run = modal.run;
  const envelope = [p.back, p.flap, p.front];
  const live = () => run === modal.run;
  p.stage.hidden = false;
  const f = buildFold(p); // พับจากตำแหน่งที่เลื่อนอ่านอยู่ตอนนั้น
  envelope.forEach((el) => { play(el, [HIDDEN_ENV, HIDDEN_ENV], 1); });
  p.flap.style.zIndex = 1;
  play(p.flap, [{ transform: "rotateX(180deg)" }, { transform: "rotateX(180deg)" }], 1);
  modal.el.classList.remove("reading");
  try {
    await Promise.all([
      play(f.bottom, [{ transform: FLAT }, { transform: FOLD_BOTTOM }], 550),
      play(f.middle, [WIDE, NARROW], 550),
      play(f.top, [{ transform: FLAT }, { transform: FOLD_TOP }], 550, 250),
      play(p.paper, [{ transform: "none" }, { transform: f.out }], 700, 450),
      ...envelope.map((el) => play(el, [HIDDEN_ENV, SHOWN_ENV], 450, 700)),
    ]);
    await play(p.paper, [{ transform: f.out }, { transform: f.inside }], 500);
    if (!live()) return;
    p.flap.style.zIndex = ""; // ฝาซองกลับมาปิดทับด้านหน้า
    await play(p.flap, [{ transform: "rotateX(180deg)" }, { transform: "rotateX(0deg)" }], 420);
    await play(p.stage, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(40px)" }], 350, 200);
  } catch { /* ถูกยกเลิก */ }
}

function openLetter(id, btn) {
  const l = allLetters().find((x) => x.id === id);
  if (!l || modal.state !== "closed") return;
  if (l.locked) {
    CONFIG.onWrongCode.forEach((shake) => btn && shake(btn));
    setNotice(l.unlock_at ? `จดหมายยังล็อกอยู่ ${timeLeft(l.unlock_at)}` : "จดหมายยังล็อกอยู่");
    return;
  }
  localStorage.setItem(`ols_read_${id}`, "1");
  logAction("open_letter", id);
  modal.body.innerHTML = `
      ${l.unlock_at ? `<p class="letter-date">${esc(fmtDate(l.unlock_at))}</p>` : ""}
      <h2 id="letter-title">${esc(l.title)}</h2>
      ${l.content ? paragraphs(l.content) : `<p class="muted">จดหมายฉบับนี้กำลังเขียนอยู่ เร็ว ๆ นี้จะมาให้อ่าน</p>`}
      ${l.signature ? `<p class="sign">${esc(l.signature)}</p>` : ""}`;
  resetStage();
  modal.last = btn || null;
  modal.el.classList.remove("reading");
  modal.el.hidden = false;
  modal.el.scrollTop = 0;
  document.body.style.overflow = "hidden";
  requestAnimationFrame(() => modal.el.classList.add("show"));
  $("#letter-close").focus();
  if (REDUCED_MOTION) {
    modal.state = "open";
    modal.el.classList.add("reading");
    return;
  }
  modal.state = "opening";
  openFromEnvelope();
}

async function closeLetter() {
  if (modal.state === "closed" || modal.state === "closing") return;
  const wasOpen = modal.state === "open";
  modal.state = "closing";
  // กดปิดระหว่างที่ยังเปิดไม่เสร็จ = ปิดเลย ไม่ต้องเล่นฉากพับ
  if (wasOpen && !REDUCED_MOTION) {
    await closeIntoEnvelope();
  }
  modal.el.classList.remove("show");
  const done = () => {
    resetStage();
    modal.el.hidden = true;
    modal.el.classList.remove("reading");
    modal.state = "closed";
    document.body.style.overflow = "";
    const b = modal.last;
    if (b) {
      const n = b.querySelector(".envelope-note");
      if (n) n.textContent = "อ่านแล้ว";
      b.focus();
    }
  };
  REDUCED_MOTION ? done() : setTimeout(done, 320);
}

/* =========================================================
   หน้าผู้ดูแล (เวอร์ชันปรับปรุง: ทำงานในหน้าเดียว)
   ========================================================= */
const ADMIN_TABS = [
  ["settings", "หน้าแรก"],
  ["letter", "จดหมาย"],
  ["chapter", "เรื่องราวของเรา"],
  ["album", "อัลบั้ม"],
  ["secret", "รหัสลับ"],
];
const tabActive = (k, kind) => (k === "chapter" ? ["chapter", "memory"].includes(kind) : kind === k);
const RAW_KINDS = ["settings", "chapter", "memory", "album", "event", "letter"];
const META_KEYS = ["id", "kind", "sort_order", "locked", "updated_at"];
const SINGLETON_ID = { settings: "site", secret: "secret" };
const ADMIN_UI = { view: "form", q: "" }; // view: form | sql

const isSingleton = (kind) => kind in SINGLETON_ID;

function rowData(row) {
  return Object.fromEntries(Object.entries(row).filter(([k]) => !META_KEYS.includes(k)));
}

function structuredCloneSafe(v) {
  return v === undefined ? v : JSON.parse(JSON.stringify(v));
}

function defaultFor(f) {
  if (f.t === "bool") return ["published", "journey_hidden", "hearts"].includes(f.k);
  if (f.t === "sections") return structuredCloneSafe(DEFAULT_SETTINGS.home_sections);
  if (f.t === "gallery") return [];
  if (f.t === "select") return f.o === "chapters" ? (store.chapters[0]?.id || "") : f.o[0];
  if (f.t === "datetime") return null;
  return "";
}

function newId(kind) {
  return `${kind}-${Date.now().toString(36)}`;
}

function nextSort(kind) {
  return Math.max(0, ...itemsOf(kind).map((i) => i.sort_order ?? 0)) + 1;
}

function makeDraft(kind, id) {
  const cfg = SCHEMA[kind];
  const isNew = id === "new";
  let item = null;
  if (kind === "settings") item = store.settings;
  else if (kind !== "secret" && !isNew) item = itemsOf(kind).find((i) => i.id === id) || null;

  const data = {};
  cfg.fields.filter((f) => f.k).forEach((f) => {
    data[f.k] = item && item[f.k] !== undefined ? structuredCloneSafe(item[f.k]) : defaultFor(f);
  });
  if (kind === "secret") data.code = "";

  // เก็บฟิลด์ที่ฟอร์มไม่รู้จัก (เช่น ที่แก้ผ่านแท็บฐานข้อมูล) ไว้ ไม่ให้หายตอนบันทึก
  const known = new Set(cfg.fields.map((f) => f.k));
  const extra = {};
  if (item) {
    Object.keys(item).forEach((k) => {
      if (!known.has(k) && !META_KEYS.includes(k)) extra[k] = item[k];
    });
  }

  return {
    kind,
    id: isSingleton(kind) ? SINGLETON_ID[kind] : isNew ? newId(kind) : id,
    isNew,
    sort_order: item?.sort_order ?? (isNew ? nextSort(kind) : 0),
    data,
    extra,
    dirty: false,
  };
}

function collectData() {
  const out = { ...draft.extra };
  SCHEMA[draft.kind].fields.filter((f) => f.k).forEach((f) => {
    out[f.k] = draft.data[f.k] ?? defaultFor(f);
  });
  return out;
}

function currentRow() {
  const data = collectData();
  return {
    id: draft.id,
    kind: draft.kind,
    sort_order: draft.sort_order,
    unlock_at: data.unlock_at || null,
    published: data.published !== false,
    data,
  };
}

function sqlText(row) {
  const q = (v) => (v === null || v === undefined || v === "" ? "NULL" : `'${String(v).replace(/'/g, "''")}'`);
  const json = JSON.stringify(row.data, null, 2).replace(/'/g, "''");
  return `-- แถวนี้จะถูกบันทึกลงตาราง content เป็น
insert into content (id, kind, sort_order, unlock_at, published, data)
values (
  ${q(row.id)},
  ${q(row.kind)},
  ${Number(row.sort_order) || 0},
  ${q(row.unlock_at)},
  ${row.published ? "true" : "false"},
  '${json}'
)
on conflict (kind, id) do update set
  sort_order = excluded.sort_order,
  unlock_at = excluded.unlock_at,
  published = excluded.published,
  data = excluded.data;`;
}

function markDirty() {
  if (!draft) return;
  draft.dirty = true;
  const d = $("#dirty");
  if (d) d.textContent = "ยังไม่ได้บันทึก";
  if (ADMIN_UI.view === "sql") {
    const p = $("#sql-pre");
    if (p) p.textContent = sqlText(currentRow());
  }
}

// เลือกเฉพาะ draft ที่ตรงกับหน้าที่เปิดอยู่ ไม่สร้างใหม่ทุกครั้ง
function ensureDraft(kind, id) {
  if (kind === "data") {
    draft = null;
    return;
  }
  if (isSingleton(kind)) {
    if (!draft || draft.kind !== kind) draft = makeDraft(kind, SINGLETON_ID[kind]);
    return;
  }
  if (!id) {
    draft = null;
    return;
  }
  if (!draft || draft.kind !== kind || draft.id !== id) draft = makeDraft(kind, id);
}

function renderAdmin(kind, id) {
  const tabs = ADMIN_TABS.map(([k, label]) =>
    `<a href="#/admin${k ? `/${k}` : ""}" class="${tabActive(k, kind) ? "active" : ""}">${label}</a>`).join("");
  return `
    <section class="admin">
      <h1>ห้องผู้ดูแล</h1>
      <nav class="admin-tabs" aria-label="หมวดผู้ดูแล">${tabs}</nav>
      <div id="admin-body">${adminBodyHtml(kind, id)}</div>
    </section>`;
}

function adminBodyHtml(kind, id) {
  ensureDraft(kind, id);
  if (!kind) return adminOverview();
  if (kind === "data") return dataTabHtml(id);
  if (!SCHEMA[kind]) return emptyState("ไม่พบหมวดนี้");
  if (isSingleton(kind)) return `<div class="admin-edit" id="admin-edit">${editorHtml()}</div>`;

  return `
    <div class="admin-wrap ${draft ? "has-draft" : ""}">
      ${["chapter", "memory"].includes(kind) ? journeyHeader(kind) : ""}
      <div class="admin-toolbar">
        <input class="field-in search" type="search" data-q value="${esc(ADMIN_UI.q)}" placeholder="ค้นหา..." aria-label="ค้นหาในหมวดนี้" />
        <button class="btn small" type="button" data-act="new">+ เพิ่ม</button>
      </div>
      <div class="admin-split">
        <div class="card admin-table-wrap" id="admin-table">${tableHtml(kind)}</div>
        <div class="admin-edit" id="admin-edit">${editorHtml()}</div>
      </div>
    </div>`;
}

function journeyHeader(kind) {
  const hidden = store.settings.journey_hidden !== false;
  return `
    <div class="journey-head">
      <div class="card journey-bar">
        <div>
          <strong>หน้าเรื่องราวของเรา: ${hidden ? "ซ่อนอยู่" : "เปิดให้ผู้ชมดูแล้ว"}</strong>
          <div class="muted small-text">${hidden ? "ผู้ชมจะเห็นข้อความว่ากำลังสร้างอยู่ แก้ข้อความได้ที่" : "ซ่อนได้ทุกเมื่อ แก้ข้อความตอนซ่อนได้ที่"} <a href="#/admin/settings">หน้าแรก</a></div>
        </div>
        <button class="btn small ${hidden ? "" : "ghost"}" type="button" data-act="journey-toggle">${hidden ? "เปิดหน้านี้" : "ซ่อนหน้านี้"}</button>
      </div>
      <div class="seg">
        <a href="#/admin/chapter" class="${kind === "chapter" ? "on" : ""}">บท</a>
        <a href="#/admin/memory" class="${kind === "memory" ? "on" : ""}">ความทรงจำ</a>
      </div>
    </div>`;
}

async function toggleJourney() {
  const hidden = store.settings.journey_hidden !== false;
  try {
    await api("save", { kind: "settings", id: "site", sort_order: 0, data: { ...rowData(store.settings), journey_hidden: !hidden } });
    await loadData();
    refreshAdminBody();
    setNotice(hidden ? "เปิดหน้าเรื่องราวของเรา ผู้ชมเห็นแล้ว" : "ซ่อนหน้าเรื่องราวของเรา");
  } catch (err) {
    setNotice(err.message, true);
  }
}

function refreshAdminBody() {
  const [, kind, id] = routeParts();
  const el = $("#admin-body");
  if (el) el.innerHTML = adminBodyHtml(kind, id);
}

function adminOverview() {
  const counts = [
    ["บทของเรา", "chapter", store.chapters.length],
    ["ความทรงจำ", "memory", store.memories.length],
    ["อัลบั้ม", "album", store.albums.length],
    ["จดหมาย", "letter", store.letters.length],
  ];
  return `
    <div class="grid stats">
      ${counts.map(([label, k, n]) => `
        <a class="card stat" href="#/admin/${k}"><strong>${n}</strong><span>${label}</span></a>`).join("")}
    </div>
    <p class="muted">กดการ์ดเพื่อเข้าหมวดนั้น ในหน้าหมวดจะเห็นทุกรายการในตาราง กดแถวเพื่อแก้ไขได้เลย</p>`;
}

function tableHtml(kind) {
  const all = itemsOf(kind);
  const q = ADMIN_UI.q.trim().toLowerCase();
  const rows = all.filter((it) => !q || JSON.stringify(rowData(it)).toLowerCase().includes(q));
  if (!all.length) return `<div class="empty-cta"><p class="muted">ยังไม่มีรายการ</p><button class="btn small" type="button" data-act="new">+ เพิ่มรายการแรก</button></div>`;
  if (!rows.length) return `<p class="muted pad">ไม่พบรายการที่ค้นหา</p>`;
  const has = (k) => SCHEMA[kind].fields.some((f) => f.k === k);
  return `<ul class="li-list">${rows.map((it) => {
    const idx = all.indexOf(it);
    const sub = [it.date && fmtDate(it.date), it.unlock_at && `เปิด ${fmtDateTime(it.unlock_at)}`].filter(Boolean).join(" · ");
    return `
      <li class="li ${draft && draft.id === it.id ? "on" : ""}" data-select="${esc(it.id)}">
        <div class="li-main"><strong>${esc(it.title || "(ไม่มีชื่อ)")}</strong>${sub ? `<span class="muted small-text">${esc(sub)}</span>` : ""}</div>
        ${has("published") ? `<button class="pill ${it.published ? "on" : ""}" type="button" data-act="pub" data-id="${esc(it.id)}" aria-pressed="${!!it.published}">${it.published ? "เผยแพร่" : "ซ่อน"}</button>` : ""}
        <div class="row-btns">
          <button type="button" data-act="move" data-dir="-1" data-id="${esc(it.id)}" ${idx === 0 ? "disabled" : ""} aria-label="เลื่อนขึ้น">${ic("up")}</button>
          <button type="button" data-act="move" data-dir="1" data-id="${esc(it.id)}" ${idx === all.length - 1 ? "disabled" : ""} aria-label="เลื่อนลง">${ic("down")}</button>
        </div>
      </li>`;
  }).join("")}</ul>`;
}

function editorHtml() {
  if (!draft) return `<div class="empty">เลือกรายการจากรายการ หรือกด "+ เพิ่ม"</div>`;
  const cfg = SCHEMA[draft.kind], single = isSingleton(draft.kind);
  return `
    <form class="admin-form card" id="admin-form" onsubmit="return false">
      <div class="ed-head">
        ${single ? "" : `<button class="back" type="button" data-act="back">${ic("left")} กลับ</button>`}
        <h2>${esc(cfg.label)}${draft.isNew ? " (ใหม่)" : ""}</h2>
      </div>
      ${cfg.fields.map((f) => fieldHtml(f, draft.data)).join("")}
      ${single ? "" : `
        <label class="af"><span class="af-label">ลำดับการแสดง</span><span class="af-hint">เลขน้อยแสดงก่อน หรือใช้ปุ่มลูกศรในรายการ</span>
          <input class="field-in" type="number" inputmode="numeric" data-sort value="${draft.sort_order}" /></label>
        <div class="danger-zone">
          <button class="btn ghost" type="button" data-act="dup">คัดลอกรายการนี้</button>
          ${draft.isNew ? "" : `<button class="btn ghost danger" type="button" data-act="delete">ลบรายการ</button>`}
        </div>`}
      <div class="ed-bar"><span id="dirty" class="dirty">${draft.dirty ? "ยังไม่ได้บันทึก" : ""}</span><button class="btn" type="button" data-act="save">บันทึก</button></div>
    </form>`;
}

function backToList(kind) {
  if (draft?.dirty && !confirm("มีการแก้ไขที่ยังไม่ได้บันทึก ต้องการออกไหม?")) return;
  draft = null;
  history.replaceState(null, "", `#/admin/${kind}`);
  refreshAdminBody();
}

function optionsOf(f) {
  return f.o === "chapters" ? store.chapters.map((c) => [c.id, c.title]) : f.o.map((x) => (Array.isArray(x) ? x : [x, x]));
}

function fieldHtml(f, d) {
  const v = d[f.k];
  const id = `f-${f.k}`;
  const label = `<span class="af-label">${esc(f.l)}</span>${f.h ? `<span class="af-hint">${esc(f.h)}</span>` : ""}`;
  switch (f.t) {
    case "heading":
      return `<h3 class="af-group">${esc(f.l)}</h3>`;
    case "sections":
      return `<div class="af">${label}<ol class="sec-list">${(v || []).map((x, i) => `
        <li><label class="sw"><input type="checkbox" data-sec="${i}" ${x.on ? "checked" : ""} /><span>${esc(HOME_SECTIONS[x.id] || x.id)}</span></label>
          <span class="row-btns">
            <button type="button" data-act="img-up" data-k="${f.k}" data-idx="${i}" aria-label="เลื่อนขึ้น">${ic("up")}</button>
            <button type="button" data-act="img-down" data-k="${f.k}" data-idx="${i}" aria-label="เลื่อนลง">${ic("down")}</button>
          </span></li>`).join("")}</ol></div>`;
    case "textarea":
      return `<label class="af ${f.big ? "af-big" : ""}">${label}
        <textarea class="field-area" id="${id}" data-k="${f.k}" rows="${f.big ? 12 : 3}">${esc(v ?? "")}</textarea></label>`;
    case "select":
      return `<label class="af">${label}
        <select class="field-in" data-k="${f.k}">${optionsOf(f).map(([val, txt]) =>
          `<option value="${esc(val)}" ${val === v ? "selected" : ""}>${esc(txt)}</option>`).join("")}</select></label>`;
    case "datetime":
      return `<label class="af">${label}
        <input class="field-in" type="datetime-local" data-k="${f.k}" data-t="datetime" value="${toInputDateTime(v)}" /></label>`;
    case "date":
      return `<label class="af">${label}
        <input class="field-in" type="date" data-k="${f.k}" value="${esc(v ?? "")}" /></label>`;
    case "bool":
      return `<label class="af check"><input type="checkbox" data-k="${f.k}" ${v ? "checked" : ""} /> ${esc(f.l)}</label>`;
    case "image":
      return `<div class="af">${label}
        ${v ? `<img class="thumb" src="${esc(v)}" alt="" />
               <button class="btn ghost small danger" type="button" data-act="img-clear" data-k="${f.k}">เอารูปออก</button>`
            : `<p class="muted small-text">ยังไม่มีรูป</p>`}
        <label class="upload">เลือกรูป
          <input class="visually-hidden" type="file" accept="image/*" data-upload="${f.k}" /></label></div>`;
    case "gallery": {
      const imgs = v || [];
      const rows = imgs.map((im, i) => `
        <div class="gi">
          <img src="${esc(im.src)}" alt="" />
          <input class="field-in" data-k="${f.k}" data-idx="${i}" value="${esc(im.caption || "")}" placeholder="คำบรรยายรูป" />
          <div class="row-btns">
            <button type="button" data-act="img-up" data-k="${f.k}" data-idx="${i}" aria-label="เลื่อนขึ้น">${ic("up")}</button>
            <button type="button" data-act="img-down" data-k="${f.k}" data-idx="${i}" aria-label="เลื่อนลง">${ic("down")}</button>
            <button type="button" class="danger" data-act="img-del" data-k="${f.k}" data-idx="${i}">ลบ</button>
          </div>
        </div>`).join("");
      return `<div class="af">${label}
        <div class="gallery-edit">${rows || `<p class="muted small-text">ยังไม่มีรูป</p>`}</div>
        <label class="upload">+ เพิ่มรูป (เลือกได้หลายรูป)
          <input class="visually-hidden" type="file" accept="image/*" multiple data-upload-gallery="${f.k}" /></label></div>`;
    }
    default:
      return `<label class="af">${label}
        <input class="field-in" type="text" data-k="${f.k}" value="${esc(v ?? "")}" /></label>`;
  }
}

function rerenderEditor() {
  const el = $("#admin-edit");
  if (el && draft) {
    el.innerHTML = editorHtml();
    markDirty();
  }
}

function onAdminInput(e) {
  const el = e.target;
  if (el.hasAttribute("data-q")) {
    ADMIN_UI.q = el.value;
    const [, kind] = routeParts();
    const t = $("#admin-table");
    if (t && kind) t.innerHTML = tableHtml(kind);
    return;
  }
  if (!draft || el.type === "file") return;
  if (el.hasAttribute("data-sort")) {
    draft.sort_order = Number(el.value) || 0;
  } else {
    if (el.dataset.sec !== undefined) {
      draft.data.home_sections[Number(el.dataset.sec)].on = el.checked;
      return markDirty();
    }
    const k = el.dataset.k;
    if (!k) return;
    if (el.dataset.idx !== undefined) draft.data[k][Number(el.dataset.idx)].caption = el.value;
    else if (el.dataset.t === "datetime") draft.data[k] = el.value ? `${el.value}:00+07:00` : null;
    else if (el.type === "checkbox") draft.data[k] = el.checked;
    else draft.data[k] = el.value;
  }
  markDirty();
}

async function onAdminFile(el) {
  const files = [...el.files];
  if (!files.length || !draft) return;
  setNotice("กำลังอัปโหลดรูป...");
  try {
    if (el.dataset.upload) {
      draft.data[el.dataset.upload] = await uploadImage(files[0]);
    } else {
      const k = el.dataset.uploadGallery;
      draft.data[k] = draft.data[k] || [];
      for (const f of files) {
        draft.data[k].push({ src: await uploadImage(f), caption: "" });
      }
    }
    rerenderEditor();
    setNotice("อัปโหลดรูปแล้ว กดบันทึกเพื่อเก็บการเปลี่ยนแปลง");
  } catch (err) {
    setNotice(err.message, true);
  }
  el.value = "";
}

function swap(arr, a, b) {
  [arr[a], arr[b]] = [arr[b], arr[a]];
}

async function onAdminClick(e) {
  const t = e.target;
  const act = t.closest("[data-act]");
  if (act) return handleAct(act);

  const vb = t.closest("[data-view-set]");
  if (vb) {
    ADMIN_UI.view = vb.dataset.viewSet;
    return refreshAdminBody();
  }

  const row = t.closest("[data-select]");
  if (row) return selectItem(routeParts()[1], row.dataset.select);
}

async function handleAct(btn) {
  const act = btn.dataset.act;
  const [, kind] = routeParts();

  if (act === "save") return saveDraft();
  if (act === "back") return backToList(kind);
  if (act === "journey-toggle") return toggleJourney();
  if (act === "dup") return duplicateDraft();
  if (act === "delete") return deleteDraft();
  if (act === "new") return selectItem(kind, "new");
  if (act === "move") return moveItem(kind, btn.dataset.id, Number(btn.dataset.dir));
  if (act === "pub") return togglePublished(kind, btn.dataset.id);
  if (act === "raw-new") return selectItem("data", "new");
  if (act === "raw-save") return rawSave();
  if (act === "raw-delete") return rawDelete(btn.dataset.kind, btn.dataset.id);

  if (!draft) return;
  const k = btn.dataset.k;
  const idx = Number(btn.dataset.idx);
  if (act === "img-clear") { draft.data[k] = ""; return rerenderEditor(); }
  if (act === "img-del") { draft.data[k].splice(idx, 1); return rerenderEditor(); }
  if (act === "img-up" && idx > 0) { swap(draft.data[k], idx, idx - 1); return rerenderEditor(); }
  if (act === "img-down" && idx < draft.data[k].length - 1) { swap(draft.data[k], idx, idx + 1); return rerenderEditor(); }
}

function selectItem(kind, sel) {
  if (draft?.dirty && !confirm("มีการแก้ไขที่ยังไม่ได้บันทึก ต้องการเปลี่ยนรายการไหม?")) return;
  if (kind === "data") {
    draft = null;
    history.replaceState(null, "", `#/admin/data/${sel}`);
  } else {
    draft = makeDraft(kind, sel);
    history.replaceState(null, "", `#/admin/${kind}/${draft.id}`);
  }
  refreshAdminBody();
}

async function afterChange() {
  await loadData();
  if (draft && !draft.dirty && !draft.isNew && !isSingleton(draft.kind)) {
    draft = makeDraft(draft.kind, draft.id);
  }
  refreshAdminBody();
}

async function saveDraft() {
  if (!draft) return;
  const { kind, id, isNew } = draft;
  const data = collectData();
  if (kind === "secret" && !data.code) return setNotice("กรุณาใส่รหัสลับใหม่ก่อนบันทึก", true);
  if (data.title !== undefined && !String(data.title).trim()) {
    $('[data-k="title"]')?.focus();
    return setNotice("กรุณาใส่ชื่อก่อนบันทึก", true);
  }
  const saveBtn = $('[data-act="save"]');
  if (saveBtn) { saveBtn.disabled = true; saveBtn.textContent = "กำลังบันทึก..."; }

  setNotice("กำลังบันทึก...");
  try {
    await api("save", { kind, id, sort_order: draft.sort_order, data });
    await loadData();
    applyTheme();
    draft = makeDraft(kind, id);
    if (isNew) history.replaceState(null, "", `#/admin/${kind}/${id}`);
    refreshAdminBody();
    setNotice("บันทึกแล้ว ✓");
  } catch (err) {
    if (saveBtn) { saveBtn.disabled = false; saveBtn.textContent = "บันทึก"; }
    setNotice(err.message, true);
  }
}

async function duplicateDraft() {
  if (!draft || isSingleton(draft.kind)) return;
  const { kind } = draft;
  const data = collectData();
  if (data.title !== undefined) data.title = `${data.title || ""} (สำเนา)`;
  const id = newId(kind);
  setNotice("กำลังคัดลอก...");
  try {
    await api("save", { kind, id, sort_order: nextSort(kind), data });
    await loadData();
    draft = makeDraft(kind, id);
    history.replaceState(null, "", `#/admin/${kind}/${id}`);
    refreshAdminBody();
    setNotice("คัดลอกแล้ว ตอนนี้กำลังแก้ไขสำเนา");
  } catch (err) {
    setNotice(err.message, true);
  }
}

async function deleteDraft() {
  if (!draft) return;
  const { kind, id, isNew } = draft;
  if (!confirm("ลบรายการนี้ใช่ไหม? ไม่สามารถย้อนกลับได้")) return;
  try {
    if (!isNew) {
      await api("delete", { kind, id });
      await loadData();
    }
    const first = itemsOf(kind)[0];
    draft = first ? makeDraft(kind, first.id) : null;
    history.replaceState(null, "", `#/admin/${kind}${first ? `/${first.id}` : ""}`);
    refreshAdminBody();
    setNotice("ลบรายการแล้ว");
  } catch (err) {
    setNotice(err.message, true);
  }
}

async function moveItem(kind, id, dir) {
  if (draft?.dirty) return setNotice("บันทึกการแก้ไขก่อน แล้วค่อยเรียงลำดับ", true);
  const list = itemsOf(kind).slice();
  const i = list.findIndex((x) => x.id === id);
  const j = i + dir;
  if (i < 0 || j < 0 || j >= list.length) return;
  swap(list, i, j);
  setNotice("กำลังเรียงลำดับ...");
  try {
    for (let k = 0; k < list.length; k++) {
      if ((list[k].sort_order ?? 0) !== k + 1) {
        await api("save", { kind, id: list[k].id, sort_order: k + 1, data: rowData(list[k]) });
      }
    }
    await afterChange();
    setNotice("เรียงลำดับแล้ว");
  } catch (err) {
    setNotice(err.message, true);
  }
}

async function togglePublished(kind, id) {
  if (draft?.dirty && draft.id === id) return setNotice("บันทึกการแก้ไขก่อน แล้วค่อยเปลี่ยนสถานะ", true);
  const it = itemsOf(kind).find((x) => x.id === id);
  if (!it) return;
  const data = { ...rowData(it), published: !it.published };
  try {
    await api("save", { kind, id, sort_order: it.sort_order ?? 0, data });
    await afterChange();
    setNotice(data.published ? "เผยแพร่แล้ว ผู้ชมจะเห็น" : "ซ่อนแล้ว ผู้ชมจะไม่เห็น");
  } catch (err) {
    setNotice(err.message, true);
  }
}

/* ---------- แท็บฐานข้อมูล: แถวดิบตามที่เก็บในตาราง content ---------- */
function dataTabHtml(sel) {
  const rows = (store.raw || []).slice().sort(
    (a, b) => a.kind.localeCompare(b.kind) || (a.sort_order ?? 0) - (b.sort_order ?? 0),
  );
  const isNew = sel === "new";
  const sep = sel && !isNew ? sel.indexOf(":") : -1;
  const cur = sep > 0
    ? rows.find((r) => r.kind === sel.slice(0, sep) && r.id === sel.slice(sep + 1))
    : null;

  const table = rows.length
    ? `<div class="table-scroll"><table class="tbl">
        <thead><tr><th>kind</th><th>id</th><th>sort_order</th><th>unlock_at</th><th>published</th><th>updated_at</th></tr></thead>
        <tbody>${rows.map((r) => `
          <tr class="${cur && r.kind === cur.kind && r.id === cur.id ? "on" : ""}" data-select="${esc(r.kind)}:${esc(r.id)}">
            <td>${esc(r.kind)}</td>
            <td class="small-text">${esc(r.id)}</td>
            <td class="num">${r.sort_order ?? 0}</td>
            <td class="small-text nowrap">${r.unlock_at ? esc(fmtDateTime(r.unlock_at)) : "NULL"}</td>
            <td>${r.published ? "true" : "false"}</td>
            <td class="small-text muted nowrap">${r.updated_at ? esc(fmtDateTime(r.updated_at)) : "-"}</td>
          </tr>`).join("")}</tbody>
      </table></div>`
    : `<p class="muted pad">ยังไม่มีแถว</p>`;

  const editor = cur || isNew
    ? `<div class="admin-form card">
         <div class="ed-head"><h2>${cur ? "แก้ไขแถว" : "แถวใหม่"}</h2></div>
         <div class="ed-bar">
           <button class="btn" type="button" data-act="raw-save">บันทึก<kbd>Ctrl+S</kbd></button>
           ${cur ? `<button class="btn ghost danger" type="button" data-act="raw-delete" data-kind="${esc(cur.kind)}" data-id="${esc(cur.id)}">ลบแถวนี้</button>` : ""}
         </div>
         <label class="af"><span class="af-label">kind</span>
           <select class="field-in" id="raw-kind" ${cur ? "disabled" : ""}>
             ${RAW_KINDS.map((k) => `<option value="${k}" ${k === (cur?.kind || "event") ? "selected" : ""}>${k}</option>`).join("")}
           </select></label>
         <label class="af"><span class="af-label">id</span>
           <input class="field-in" id="raw-id" value="${esc(cur?.id || "")}" ${cur ? "readonly" : ""} placeholder="เช่น memory-001" /></label>
         <label class="af"><span class="af-label">sort_order</span>
           <input class="field-in" id="raw-sort" type="number" value="${cur?.sort_order ?? 0}" /></label>
         <label class="af"><span class="af-label">data (JSON)</span>
           <textarea class="field-area af-big" id="raw-json" rows="16" spellcheck="false">${esc(JSON.stringify(cur ? rowData(cur) : {}, null, 2))}</textarea></label>
       </div>`
    : `<div class="empty">เลือกแถวจากตาราง หรือกด "+ เพิ่มแถวใหม่"</div>`;

  return `
    <div class="admin-toolbar">
      <button class="btn small" type="button" data-act="raw-new">+ เพิ่มแถวใหม่</button>
      <span class="muted small-text">ตรงกับตาราง content ในฐานข้อมูล</span>
    </div>
    <div class="admin-split">
      <div class="card admin-table-wrap">${table}</div>
      <div class="admin-edit">${editor}</div>
    </div>`;
}

async function rawSave() {
  const kind = $("#raw-kind")?.value;
  const id = ($("#raw-id")?.value || "").trim();
  const sort = Number($("#raw-sort")?.value) || 0;
  let data;
  try {
    data = JSON.parse($("#raw-json")?.value || "{}");
  } catch {
    return setNotice("รูปแบบ JSON ไม่ถูกต้อง ตรวจเครื่องหมายคำพูดและเครื่องหมายคอมม่า", true);
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return setNotice("ข้อมูลต้องอยู่ในรูปแบบ { } เท่านั้น", true);
  }
  if (!id) return setNotice("กรุณาใส่รหัสแถว (id)", true);

  setNotice("กำลังบันทึก...");
  try {
    await api("save", { kind, id, sort_order: sort, data });
    await loadData();
    history.replaceState(null, "", `#/admin/data/${kind}:${id}`);
    refreshAdminBody();
    setNotice("บันทึกแถวแล้ว ✓");
  } catch (err) {
    setNotice(err.message, true);
  }
}

async function rawDelete(kind, id) {
  if (!confirm(`ลบแถว ${kind} · ${id} ใช่ไหม? ไม่สามารถย้อนกลับได้`)) return;
  try {
    await api("delete", { kind, id });
    await loadData();
    history.replaceState(null, "", "#/admin/data");
    refreshAdminBody();
    setNotice("ลบแถวแล้ว");
  } catch (err) {
    setNotice(err.message, true);
  }
}

// กันการหลุดจากหน้าโดยที่ยังไม่ได้บันทึก
function guardUnsaved(e) {
  const link = e.target.closest(".admin-tabs a, .site-nav a, .seg a");
  if (link && draft?.dirty && !confirm("มีการแก้ไขที่ยังไม่ได้บันทึก ต้องการออกจากหน้านี้ไหม?")) {
    e.preventDefault();
  }
}

function onGlobalKey(e) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s" && routeParts()[0] === "admin" && isAdminSession()) {
    e.preventDefault();
    if (draft) saveDraft();
    else if (routeParts()[1] === "data") rawSave();
  }
}

/* =========================================================
   ตัวแสดงรูปภาพ (ไลท์บ็อกซ์)
   ========================================================= */
const lightbox = {
  el: $("#lightbox"),
  img: $("#lightbox-img"),
  caption: $("#lightbox-caption"),
  items: [],
  index: 0,
  touchX: null,
};

function openLightbox(setKey, index) {
  const [kind, id] = setKey.split(":");
  const source = kind === "memory"
    ? store.memories.find((m) => m.id === id)
    : store.albums.find((a) => a.id === id);
  if (!source || !source.images?.length) return;
  lightbox.items = source.images;
  lightbox.index = index;
  renderLightbox();
  lightbox.el.hidden = false;
  document.body.style.overflow = "hidden";
  $("#lightbox-close").focus();
}

function renderLightbox() {
  const item = lightbox.items[lightbox.index];
  if (!item) return;
  lightbox.img.src = item.src;
  lightbox.img.alt = item.caption || "";
  lightbox.caption.textContent = item.caption || "";
  const multi = lightbox.items.length > 1;
  $("#lightbox-prev").hidden = !multi;
  $("#lightbox-next").hidden = !multi;
}

function stepLightbox(dir) {
  const n = lightbox.items.length;
  if (n < 2) return;
  lightbox.index = (lightbox.index + dir + n) % n;
  renderLightbox();
}

function closeLightbox() {
  lightbox.el.hidden = true;
  lightbox.img.src = "";
  document.body.style.overflow = "";
}

/* =========================================================
   ลูกเล่นเล็ก ๆ และการนับถอยหลัง
   ========================================================= */
function initIcons() {
  document.querySelectorAll("[data-icon]").forEach((el) => { el.innerHTML = ic(el.dataset.icon); });
}

function spawnHearts() {
  if (REDUCED_MOTION) return;
  const host = $("#hearts");
  const count = window.innerWidth < 600 ? 6 : 10;
  for (let i = 0; i < count; i++) {
    const s = document.createElement("span");
    s.innerHTML = ic("heart");
    s.style.left = `${Math.random() * 100}%`;
    s.style.fontSize = `${12 + Math.random() * 14}px`;
    s.style.animationDuration = `${18 + Math.random() * 18}s`;
    s.style.animationDelay = `${-Math.random() * 30}s`;
    host.appendChild(s);
  }
}

async function tick() {
  document.querySelectorAll("[data-live]").forEach((el) => {
    el.innerHTML = LIVE[el.dataset.live](store.settings);
  });

  let expired = false;
  document.querySelectorAll("[data-unlock]").forEach((el) => {
    if (Date.parse(el.dataset.unlock) <= Date.now()) expired = true;
    el.textContent = timeLeft(el.dataset.unlock);
  });

  // เมื่อถึงเวลาเปิด ให้ดึงข้อมูลใหม่จากเซิร์ฟเวอร์ (เซิร์ฟเวอร์เป็นคนตัดสินว่าเปิดแล้วหรือยัง)
  const onAdminRoute = routeParts()[0] === "admin";
  if (expired && !onAdminRoute && drawer.el.hidden && Date.now() - lastRefresh > 15000) {
    lastRefresh = Date.now();
    try {
      await loadData();
      renderApp();
    } catch { /* จะลองใหม่ในรอบถัดไป */ }
  }
}

/* =========================================================
   โหมดแก้ไขบนหน้าเว็บ (ผู้ดูแล)
   ========================================================= */
const drawer = { el: $("#drawer"), body: $("#admin-edit-drawer") };

async function toggleEditMode() {
  if (!isAdminSession()) return;
  editMode = !editMode;
  try {
    await loadData();
  } catch (err) {
    editMode = !editMode;
    return setNotice(err.message, true);
  }
  if (routeParts()[0] === "admin") location.hash = "#/home";
  else renderApp();
}

function editButton(target, label, icon = "pencil") {
  return `<button type="button" class="edit-btn" data-edit="${esc(target)}" aria-label="${esc(label)}">${ic(icon)}<span>${esc(label)}</span></button>`;
}

// ใส่ปุ่มแก้ไขลงบนหน้าที่แสดงอยู่
function decorateForEdit(page) {
  const actions = {
    home: [["settings:site", "แก้ไขหน้าแรกและธีม"], ["secret:secret", "รหัสลับ"]],
    letters: [["letter:new", "เพิ่มจดหมาย"]],
    journey: [["chapter:new", "เพิ่มบท"], ["memory:new", "เพิ่มความทรงจำ"], ["settings:site", "ซ่อน/เปิดหน้านี้"]],
    albums: [["album:new", "เพิ่มอัลบั้ม"]],
  }[page] || [];
  view.insertAdjacentHTML("afterbegin", `<div class="edit-bar"><strong>โหมดแก้ไข</strong>${actions
    .map(([t, l]) => editButton(t, l, t.endsWith(":new") ? "pencil" : "settings")).join("")}</div>`);

  view.querySelectorAll("[data-letter]").forEach((card) => {
    const l = store.letters.find((x) => x.id === card.dataset.letter);
    if (!l) return;
    const status = !l.published ? "ซ่อนอยู่" : l.unlock_at && Date.parse(l.unlock_at) > Date.now() ? `ล็อกถึง ${fmtDateTime(l.unlock_at)}` : "";
    card.parentElement.insertAdjacentHTML("beforeend", `<div class="edit-row">${editButton(`letter:${l.id}`, "แก้ไข")}<span class="muted small-text">${esc(status)}</span></div>`);
  });
  view.querySelectorAll("[data-album]").forEach((card) => {
    const wrap = document.createElement("div");
    card.replaceWith(wrap);
    wrap.append(card);
    wrap.insertAdjacentHTML("beforeend", `<div class="edit-row">${editButton(`album:${card.dataset.album}`, "แก้ไข")}</div>`);
  });
  view.querySelectorAll("[data-chapter-id] > .section-head").forEach((head) => {
    head.insertAdjacentHTML("beforeend", `<div class="edit-row">${editButton(`chapter:${head.parentElement.dataset.chapterId}`, "แก้ไขบท")}</div>`);
  });
  view.querySelectorAll("[data-memory-id]").forEach((item) => {
    item.insertAdjacentHTML("beforeend", `<div class="edit-row">${editButton(`memory:${item.dataset.memoryId}`, "แก้ไข")}</div>`);
  });
}

function openDrawer(target) {
  if (!isAdminSession() || !loadedAdmin) return;
  const [kind, ...rest] = target.split(":");
  draft = makeDraft(kind, rest.join(":"));
  drawer.body.innerHTML = editorHtml();
  drawer.body.id = "admin-edit"; // ตัวช่วยแก้ไขเดิม (อัปโหลด/เรียงรูป) มองหา id นี้
  drawer.el.hidden = false;
  drawer.body.scrollTop = 0;
  document.body.style.overflow = "hidden";
}

function closeDrawer(force = false) {
  if (drawer.el.hidden) return;
  if (!force && draft?.dirty && !confirm("มีการแก้ไขที่ยังไม่ได้บันทึก ต้องการปิดไหม?")) return;
  draft = null;
  drawer.el.hidden = true;
  drawer.body.innerHTML = "";
  drawer.body.id = "admin-edit-drawer";
  document.body.style.overflow = "";
}

async function drawerCommit(work, message) {
  try {
    await work();
    await loadData();
    closeDrawer(true);
    renderApp();
    setNotice(message);
  } catch (err) {
    setNotice(err.message, true);
  }
}

function drawerSave() {
  if (!draft) return;
  const { kind, id, sort_order } = draft;
  const data = collectData();
  if (kind === "secret" && !data.code) return setNotice("กรุณาใส่รหัสลับใหม่ก่อนบันทึก", true);
  if (data.title !== undefined && !String(data.title).trim()) return setNotice("กรุณาใส่ชื่อก่อนบันทึก", true);
  setNotice("กำลังบันทึก...");
  return drawerCommit(() => api("save", { kind, id, sort_order, data }), "บันทึกแล้ว ✓");
}

function onDrawerClick(e) {
  if (e.target === drawer.el) return closeDrawer();
  const btn = e.target.closest("[data-act]");
  if (!btn || !draft) return;
  const act = btn.dataset.act;
  if (act === "save") return drawerSave();
  if (act === "back") return closeDrawer();
  if (act === "delete") {
    const { kind, id } = draft;
    if (!confirm("ลบรายการนี้ใช่ไหม? ไม่สามารถย้อนกลับได้")) return;
    return drawerCommit(() => api("delete", { kind, id }), "ลบรายการแล้ว");
  }
  if (act === "dup") {
    const { kind } = draft;
    const data = collectData();
    data.title = `${data.title || ""} (สำเนา)`;
    return drawerCommit(() => api("save", { kind, id: newId(kind), sort_order: nextSort(kind), data }), "คัดลอกแล้ว");
  }
  handleAct(btn); // จัดการรูปภาพและลำดับส่วนต่าง ๆ
}

/* =========================================================
   ไดอารี่: สมุดหนึ่งหน้าต่อหนึ่งวัน ใช้กระดาษแบบเดียวกับจดหมาย
   ========================================================= */
const diary = {
  el: $("#diary"), body: $("#diary-body"), book: $("#diary .book"),
  days: [], pages: [], page: 0, writing: null, busy: false,
  opened: false, closing: false, ready: null, closeTimer: 0, hintTimer: 0,
  hintEl: null,
};

const diaryApi = (action, body = {}) => api(action, { code: sessionStorage.getItem(CODE_KEY) || undefined, ...body });

const fmtDay = (ms) => new Date(ms).toLocaleDateString("th-TH", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: CONFIG.timezone });
const fmtTime = (ms) => `${new Date(ms).toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit", timeZone: CONFIG.timezone })} น.`;

function groupByDay(entries) {
  const days = [];
  entries.slice().sort((a, b) => Date.parse(a.created_at) - Date.parse(b.created_at)).forEach((entry) => {
    const key = isoDay(Date.parse(entry.created_at));
    if (days[days.length - 1]?.key !== key) days.push({ key, entries: [] });
    days[days.length - 1].entries.push(entry);
  });
  return days;
}

async function loadDiary(focusId) {
  const { entries = [] } = await diaryApi("diary_list");
  diary.days = groupByDay(entries);
  diary.pages = paginateDiary(diary.days);
  const found = diary.pages.findIndex((p) => p.parts.some((x) => x.entry.id === focusId));
  diary.page = found >= 0 ? found : Math.max(0, diary.pages.length - 1);
}

// หนึ่งส่วน = บันทึกทั้งอันหรือบางส่วนของบันทึกที่ยาวจนต้องขึ้นหน้าใหม่
function diaryPartHtml({ entry, text, first }) {
  const admin = isAdminSession();
  const head = first
    ? `<p class="diary-time">${esc(fmtTime(Date.parse(entry.created_at)))}${admin ? `
      <button type="button" data-diary="edit" data-id="${esc(entry.id)}">แก้ไข</button>
      <button type="button" data-diary="delete" data-id="${esc(entry.id)}">ลบ</button>` : ""}</p>`
    : `<p class="diary-time">ต่อจากหน้าก่อน</p>`;
  return `${head}<p>${esc(text)}</p>`;
}

function diaryPageHtml(page = diary.pages[diary.page]) {
  if (!page) return `<h2>สมุดบันทึก</h2><p>ยังไม่มีบันทึก</p>`;
  return `<h2>${esc(fmtDay(page.at))}</h2>${page.parts.map(diaryPartHtml).join("")}`;
}

// ทดลองใส่เนื้อหาลงกระดาษจริงขนาดเดียวกัน (ซ่อนอยู่) เพื่อดูว่าพอดีหน้าหรือไม่
function diaryProbeBody() {
  let probe = diary.book.querySelector(".diary-probe");
  if (!probe) {
    probe = document.createElement("article");
    probe.className = "letter-sheet diary-probe";
    probe.setAttribute("aria-hidden", "true");
    probe.innerHTML = `<div class="letter-body"></div>`;
    diary.book.append(probe);
  }
  return probe.firstElementChild;
}

// แบ่งบันทึกเป็นหน้า: ขึ้นวันใหม่ = หน้าใหม่เสมอ และถ้าข้อความเกินหน้า จะตัดไปเริ่มหน้าถัดไป
function paginateDiary(days) {
  const body = diaryProbeBody();
  const fits = (page) => {
    body.innerHTML = diaryPageHtml(page);
    return body.scrollHeight <= body.clientHeight + 1;
  };
  const pages = [];
  for (const day of days) {
    let page;
    const open = () => {
      page = { at: Date.parse(day.entries[0].created_at), parts: [] };
      pages.push(page);
    };
    open();
    for (const entry of day.entries) {
      let rest = entry.text || "";
      let first = true;
      for (;;) {
        page.parts.push({ entry, text: rest, first, offset: entry.text.length - rest.length });
        if (fits(page)) break;
        page.parts.pop();
        if (page.parts.length > 0) { open(); continue; } // หน้านี้มีของอยู่แล้ว ขึ้นหน้าใหม่ก่อน

        // หน้าว่างแล้วยังไม่พอ: หาความยาวมากที่สุดที่พอดี (ค้นแบบไบนารี)
        let lo = 0, hi = Math.max(rest.length - 1, 0);
        while (lo < hi) {
          const mid = Math.ceil((lo + hi) / 2);
          page.parts.push({ entry, text: rest.slice(0, mid), first, offset: entry.text.length - rest.length });
          const ok = fits(page);
          page.parts.pop();
          if (ok) lo = mid; else hi = mid - 1;
        }
        let cut = Math.max(lo, 1);
        if (cut < rest.length) {
          // พยายามตัดตรงช่องว่างหรือขึ้นบรรทัดใหม่ เพื่อไม่ให้คำขาดกลางคัน
          const sp = Math.max(rest.lastIndexOf("\n", cut), rest.lastIndexOf(" ", cut));
          if (sp > 0 && sp >= cut * 0.6) cut = sp;
        }
        page.parts.push({ entry, text: rest.slice(0, cut), first, offset: entry.text.length - rest.length });
        rest = rest.slice(cut).replace(/^\s+/, "");
        first = false;
        if (!rest) break;
        open();
      }
    }
  }
  return pages;
}

// เปลี่ยนขนาดหน้าจอแล้วแบ่งหน้าใหม่ โดยพยายามคงหน้าเดิมที่กำลังอ่านไว้
function repaginateDiary() {
  if (diary.el.hidden || diary.writing || !diary.days.length) return;
  const start = diary.pages[diary.page]?.parts[0];
  diary.pages = paginateDiary(diary.days);
  const found = start
    ? diary.pages.findIndex((p) => p.parts.some((x) => x.entry.id === start.entry.id && x.offset <= start.offset && start.offset < x.offset + x.text.length))
    : -1;
  diary.page = found >= 0 ? found : Math.min(diary.page, Math.max(0, diary.pages.length - 1));
  renderDiary();
}

function renderDiary() {
  const w = diary.writing;
  diary.body.classList.toggle("writing", !!w);
  diary.body.innerHTML = w
    ? `<h2>${esc(fmtDay(w.at))}</h2>
       <p class="diary-time">${w.id ? esc(fmtTime(w.at)) : "เวลาจะบันทึกให้อัตโนมัติ"}</p>
       <textarea id="diary-text" maxlength="5000" rows="10" placeholder="วันนี้เป็นยังไงบ้าง..." aria-label="ข้อความไดอารี่">${esc(w.text)}</textarea>`
    : diaryPageHtml();
  const n = diary.pages.length;
  $("#diary-bar").innerHTML = w
    ? `<button type="button" class="btn ghost" data-diary="cancel">ยกเลิก</button><button type="button" class="btn" data-diary="save">บันทึก</button>`
    : `<button type="button" class="turn" data-diary="prev" aria-label="หน้าก่อน" ${diary.page <= 0 ? "disabled" : ""}>${ic("left")}</button>
       <span>${n ? `หน้า ${diary.page + 1} / ${n}` : "หน้าว่าง"}</span>
       <button type="button" class="turn" data-diary="next" aria-label="หน้าถัดไป" ${diary.page >= n - 1 ? "disabled" : ""}>${ic("right")}</button>
       <button type="button" class="turn" data-diary="search" aria-label="ค้นหาในสมุด">${ic("search")}</button>
       ${isAdminSession() ? `<button type="button" class="btn" data-diary="write">เขียนบันทึก</button>` : ""}`;
}

// พลิกหน้า: ไปข้างหน้า = แผ่นเดิมพลิกออก, ย้อนกลับ = แผ่นก่อนหน้าพลิกกลับเข้ามา
async function turnPage(step) {
  const target = diary.page + step;
  if (!diary.opened || diary.busy || diary.writing || target < 0 || target >= diary.pages.length) return;
  if (REDUCED_MOTION) { diary.page = target; return renderDiary(); }
  diary.busy = true;
  const sheet = diary.book.querySelector(".letter-sheet");
  const copyOf = () => {
    const copy = sheet.cloneNode(true);
    copy.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
    copy.classList.add("turning");
    copy.setAttribute("aria-hidden", "true");
    return copy;
  };
  const FLAT_PAGE = { transform: "perspective(1800px) rotateY(0deg)", opacity: 1 };
  const TURNED = { transform: "perspective(1800px) rotateY(-105deg)", opacity: 0 };
  const from = diary.page;
  let leaf;
  if (step > 0) {
    leaf = copyOf();
    diary.page = target;
    renderDiary();
  } else {
    diary.page = target;
    renderDiary();
    leaf = copyOf();
    diary.page = from;
    renderDiary();
  }
  diary.el.scrollTop = 0;
  diary.book.append(leaf);
  try {
    await leaf.animate(step > 0 ? [FLAT_PAGE, TURNED] : [TURNED, FLAT_PAGE], { duration: 650, easing: "ease-in-out", fill: "both" }).finished;
  } catch { /* ถูกยกเลิกตอนปิดสมุด */ }
  leaf.remove();
  diary.page = target;
  renderDiary();
  diary.busy = false;
}

async function openDiary() {
  if (diary.closing) hideDiary(); // กดเปิดซ้ำระหว่างปิด
  if (!diary.el.hidden) return;
  diary.writing = null;
  diary.days = [];
  diary.pages = [];
  diary.opened = false;
  diary.el.hidden = false;
  diary.el.scrollTop = 0;
  document.body.style.overflow = "hidden";
  diary.body.innerHTML = "";
  $("#diary-bar").innerHTML = "";
  diary.book.classList.add("closed");
  diary.book.classList.remove("is-open");
  requestAnimationFrame(() => diary.el.classList.add("show"));
  $("#diary-close").focus();

  // โหลดข้อมูลไว้ก่อน แต่ยังไม่เปิดหน้าสมุดจนกว่าผู้ใช้จะแตะ
  diary.ready = loadDiary().then(() => null, (err) => err);

  // ถ้าผู้ใช้ไม่แตะสมุดภายใน 3 วินาที ค่อย ๆ แสดงคำใบ้
  clearTimeout(diary.hintTimer);
  diary.hintEl.classList.remove("on");
  diary.hintTimer = setTimeout(() => diary.hintEl.classList.add("on"), 3000);
}

// แตะสมุดครั้งเดียวเพื่อเปิด: พลิกปกออก แล้วแสดงหน้าแรก
async function openBook() {
  if (diary.opened || !diary.el.classList.contains("show") || diary.closing) return;
  diary.opened = true;
  clearTimeout(diary.hintTimer);
  diary.hintEl.classList.remove("on");
  diary.book.classList.remove("closed");
  requestAnimationFrame(() => requestAnimationFrame(() => diary.book.classList.add("is-open")));
  diary.body.innerHTML = `<p>กำลังเปิดสมุด...</p>`;
  const err = await diary.ready;
  if (err) {
    diary.body.innerHTML = `<p>เปิดสมุดไม่ได้: ${esc(err.message)}</p><p>ลองออกจากระบบแล้วเข้าใหม่</p>`;
    return;
  }
  renderDiary();
  document.fonts?.ready.then(() => { if (!diary.el.hidden && !diary.writing) repaginateDiary(); });
}

const diaryDirty = () => !!diary.writing && diary.writing.text.trim() !== diary.writing.original.trim();

function hideDiary() {
  clearTimeout(diary.closeTimer);
  clearTimeout(diary.hintTimer);
  closeSearch();
  diary.closing = false;
  diary.opened = false;
  diary.el.classList.remove("show");
  diary.book.classList.remove("is-open");
  diary.book.classList.add("closed");
  diary.book.querySelectorAll(".turning").forEach((el) => el.remove());
  diary.hintEl.classList.remove("on");
  diary.el.hidden = true;
  document.body.style.overflow = "";
}

// ปิดสมุด: ปกปิดลงก่อน แล้วค่อยจางหน้าจอออก
function closeDiary(force = false) {
  if (diary.el.hidden || diary.closing) return;
  if (!force && diaryDirty() && !confirm("ยังไม่ได้บันทึก ต้องการปิดสมุดไหม?")) return;
  diary.writing = null;
  closeSearch();
  diary.closing = true;
  clearTimeout(diary.hintTimer);
  diary.hintEl.classList.remove("on");
  if (!diary.opened) {
    diary.el.classList.remove("show");
    diary.closeTimer = setTimeout(hideDiary, 350);
    return;
  }
  diary.book.classList.remove("is-open"); // ปกสมุดปิดลงตามแอนิเมชัน
  diary.closeTimer = setTimeout(() => {
    diary.el.classList.remove("show");
    diary.closeTimer = setTimeout(hideDiary, 350);
  }, 950);
}

/* ---------- ค้นหาในสมุด: ตามคำ วันที่ หรือทั้งสองอย่าง ---------- */
function diarySearchResults() {
  const q = $("#diary-q").value.trim();
  const date = $("#diary-date").value;
  if (!q && !date) return null;
  const needle = q.toLowerCase();
  const list = [];
  diary.days.forEach((d) => d.entries.forEach((x) => {
    if (date && isoDay(Date.parse(x.created_at)) !== date) return;
    const text = x.text || "";
    const at = needle ? text.toLowerCase().indexOf(needle) : 0;
    if (at < 0) return;
    list.push({ entry: x, at, text });
  }));
  return list.reverse(); // ใหม่สุดขึ้นก่อน
}

// ตัดข้อความรอบคำที่เจอ แล้วไฮไลต์คำนั้น
function diarySnippet({ text, at }, q) {
  if (!q) return esc(text.slice(0, 90)) + (text.length > 90 ? "…" : "");
  const start = Math.max(0, at - 30);
  const end = Math.min(text.length, at + q.length + 50);
  return `${start > 0 ? "…" : ""}${esc(text.slice(start, at))}<mark>${esc(text.slice(at, at + q.length))}</mark>${esc(text.slice(at + q.length, end))}${end < text.length ? "…" : ""}`;
}

function renderSearch() {
  const list = diarySearchResults();
  const msg = $("#diary-search-msg");
  const ul = $("#diary-results");
  if (!list) {
    msg.textContent = "พิมพ์คำที่อยากหา หรือเลือกวันที่";
    ul.innerHTML = "";
    return;
  }
  const q = $("#diary-q").value.trim();
  msg.textContent = list.length ? `พบ ${list.length} รายการ${list.length > 100 ? " (แสดง 100 รายการแรก)" : ""}` : "ไม่พบบันทึกที่ตรงกัน";
  ul.innerHTML = list.slice(0, 100).map((r) => {
    const ms = Date.parse(r.entry.created_at);
    return `<li><button type="button" data-jump="${esc(r.entry.id)}">
      <span class="res-date">${esc(fmtDay(ms))} · ${esc(fmtTime(ms))}</span>
      <span class="res-text">${diarySnippet(r, q)}</span></button></li>`;
  }).join("");
}

function openSearch() {
  if (!diary.opened || diary.writing) return;
  $("#diary-search").hidden = false;
  renderSearch();
  $("#diary-q").focus();
}

function closeSearch() {
  const panel = $("#diary-search");
  if (panel) panel.hidden = true;
  const cal = $("#diary-cal");
  if (cal) cal.hidden = true;
}

function jumpToEntry(id) {
  const idx = diary.pages.findIndex((p) => p.parts.some((x) => x.entry.id === id));
  if (idx < 0) return;
  closeSearch();
  diary.page = idx;
  renderDiary();
  diary.el.scrollTop = 0;
}

function updateDateLabel() {
  const v = $("#diary-date").value;
  $("#diary-date-label").textContent = v ? fmtDateShort(v) : "เลือกวันที่";
  $("#diary-date-btn").classList.toggle("has-value", !!v);
}

const fmtDateShort = (iso) => new Date(`${iso}T00:00:00+07:00`).toLocaleDateString("th-TH", { day: "numeric", month: "short", year: "numeric", timeZone: CONFIG.timezone });

let calView = { y: 0, m: 0 };
let calMode = "day";   // "day" = เลือกวัน, "year" = เลือกปี
let calYearStart = 0;  // ปีแรกของหน้าเลือกปี
const calIso = (y, m, d) => `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

function toggleCal(force) {
  const cal = $("#diary-cal");
  const open = typeof force === "boolean" ? force : cal.hidden;
  cal.hidden = !open;
  $("#diary-date-btn").setAttribute("aria-expanded", String(open));
  if (open) {
    const sel = $("#diary-date").value;
    const t = thToday();
    calView = sel ? { y: +sel.slice(0, 4), m: +sel.slice(5, 7) - 1 } : { y: t.y, m: t.m };
    calMode = "day";
    renderCal();
  }
}

function renderCal() {
  const cal = $("#diary-cal");
  const today = thToday();
  const sel = $("#diary-date").value;
  const beYear = (y) => y + 543; // แสดงเป็นปี พ.ศ. ให้ตรงกับที่ปฏิทินไทยใช้

  if (calMode === "year") {
    let years = "";
    for (let y = calYearStart; y < calYearStart + 12; y++) {
      const cls = ["cal-year", y === calView.y && "is-sel", y === today.y && "is-today"].filter(Boolean).join(" ");
      years += `<button type="button" class="${cls}" data-cal-year="${y}">${beYear(y)}</button>`;
    }
    cal.innerHTML = `
      <div class="cal-head">
        <button type="button" class="cal-nav" data-cal-shift="-12" aria-label="ปีก่อนหน้า">‹</button>
        <strong>${beYear(calYearStart)} – ${beYear(calYearStart + 11)}</strong>
        <button type="button" class="cal-nav" data-cal-shift="12" aria-label="ปีถัดไป">›</button>
      </div>
      <div class="cal-years">${years}</div>`;
    return;
  }

  const { y, m } = calView;
  const first = new Date(Date.UTC(y, m, 1)).getUTCDay();
  const days = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  const hasEntry = new Set(diary.days.map((d) => d.key));
  const title = new Date(Date.UTC(y, m, 1)).toLocaleDateString("th-TH", { month: "long", year: "numeric", timeZone: "UTC" });
  let cells = "";
  for (let i = 0; i < first; i++) cells += `<span></span>`;
  for (let d = 1; d <= days; d++) {
    const iso = calIso(y, m, d);
    const cls = ["cal-day",
      iso === sel && "is-sel",
      y === today.y && m === today.m && d === today.d && "is-today",
      hasEntry.has(iso) && "has-entry"].filter(Boolean).join(" ");
    cells += `<button type="button" class="${cls}" data-cal-day="${iso}" aria-label="${esc(fmtDate(iso))}">${d}</button>`;
  }
  cal.innerHTML = `
    <div class="cal-head">
      <button type="button" class="cal-nav" data-cal-shift="-1" aria-label="เดือนก่อนหน้า">‹</button>
      <button type="button" class="cal-title" data-cal-title aria-label="เลือกปี">${esc(title)} ▾</button>
      <button type="button" class="cal-nav" data-cal-shift="1" aria-label="เดือนถัดไป">›</button>
    </div>
    <div class="cal-week">${["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"].map((w) => `<span>${w}</span>`).join("")}</div>
    <div class="cal-grid">${cells}</div>`;
}

function bindSearch() {
  let timer;
  const refresh = () => { clearTimeout(timer); timer = setTimeout(renderSearch, 150); };
  $("#diary-q").addEventListener("input", refresh);
  $("#diary-date").addEventListener("change", () => { updateDateLabel(); renderSearch(); });
  $("#diary-date-btn").addEventListener("click", () => toggleCal());
  $("#diary-cal").addEventListener("click", (e) => {
    if (e.target.closest("[data-cal-title]")) {
      calMode = "year";
      calYearStart = calView.y - 5;
      return renderCal();
    }
    const shift = e.target.closest("[data-cal-shift]");
    if (shift) {
      const step = Number(shift.dataset.calShift);
      if (calMode === "year") {
        calYearStart += step;
      } else {
        const t = new Date(Date.UTC(calView.y, calView.m + step, 1));
        calView = { y: t.getUTCFullYear(), m: t.getUTCMonth() };
      }
      return renderCal();
    }
    const year = e.target.closest("[data-cal-year]");
    if (year) {
      calView.y = Number(year.dataset.calYear);
      calMode = "day";
      return renderCal();
    }
    const day = e.target.closest("[data-cal-day]");
    if (day) {
      $("#diary-date").value = day.dataset.calDay;
      toggleCal(false);
      $("#diary-date").dispatchEvent(new Event("change"));
    }
  });
  $("#diary-search-clear").addEventListener("click", () => {
    $("#diary-q").value = "";
    $("#diary-date").value = "";
    toggleCal(false);
    updateDateLabel();
    renderSearch();
    $("#diary-q").focus();
  });
  $("#diary-search-close").addEventListener("click", closeSearch);
  $("#diary-results").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-jump]");
    if (btn) jumpToEntry(btn.dataset.jump);
  });
}

async function onDiaryClick(e) {
  const btn = e.target.closest("[data-diary]");
  if (!btn || diary.busy) return;
  const act = btn.dataset.diary;
  const entry = diary.days.flatMap((d) => d.entries).find((x) => x.id === btn.dataset.id);
  if (act === "prev") return turnPage(-1);
  if (act === "next") return turnPage(1);
  if (act === "search") return openSearch();
  // ผู้ชมอ่านได้อย่างเดียว การเขียนและแก้ไขเป็นของผู้ดูแลเท่านั้น
  if (!isAdminSession() && (act === "write" || act === "edit" || act === "save" || act === "cancel")) return;
  if (act === "write" || (act === "edit" && entry)) {
    const text = entry?.text || "";
    diary.writing = { id: entry?.id, at: entry ? Date.parse(entry.created_at) : Date.now(), text, original: text };
    renderDiary();
    diary.el.scrollTop = 0;
    return $("#diary-text").focus();
  }
  if (act === "cancel") {
    if (diaryDirty() && !confirm("ทิ้งข้อความที่เขียนไว้ไหม?")) return;
    diary.writing = null;
    return renderDiary();
  }
  if (act === "save") {
    const { id, text } = diary.writing;
    if (!text.trim()) return setNotice("เขียนอะไรสักหน่อยก่อนบันทึกนะ", true);
    diary.busy = true;
    btn.disabled = true;
    try {
      const res = await diaryApi("diary_save", { id, text });
      diary.writing = null;
      setNotice("บันทึกลงสมุดแล้ว ✓");
      await loadDiary(res.id);
      renderDiary();
    } catch (err) {
      btn.disabled = false;
      setNotice(err.message, true); // ข้อความที่เขียนยังอยู่
    }
    diary.busy = false;
    return;
  }
  if (act === "delete" && entry && confirm("ลบบันทึกนี้ใช่ไหม? ไม่สามารถย้อนกลับได้")) {
    try {
      await api("delete", { kind: "diary", id: entry.id });
      await loadDiary();
      renderDiary();
      setNotice("ลบบันทึกแล้ว");
    } catch (err) {
      setNotice(err.message, true);
    }
  }
}

let diaryResizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(diaryResizeTimer);
  diaryResizeTimer = setTimeout(repaginateDiary, 200);
});

function bindDiaryAndEditor() {
  diary.hintEl = $("#diary-hint");
  diary.book.addEventListener("click", () => { if (!diary.opened) openBook(); });
  bindSearch();
  $("#diary-fab").addEventListener("click", openDiary);
  $("#diary-close").addEventListener("click", () => closeDiary());
  diary.el.addEventListener("click", onDiaryClick);
  diary.el.addEventListener("input", (e) => {
    if (e.target.id === "diary-text" && diary.writing) diary.writing.text = e.target.value;
  });
  let startX = null, startY = 0;
  diary.book.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; startY = e.touches[0].clientY; }, { passive: true });
  diary.book.addEventListener("touchend", (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - startY) * 1.5) turnPage(dx < 0 ? 1 : -1);
    startX = null;
  });

  $("#edit-fab").addEventListener("click", toggleEditMode);
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-edit]");
    if (btn) openDrawer(btn.dataset.edit);
  });
  drawer.el.addEventListener("click", onDrawerClick);
  $("#drawer-close").addEventListener("click", () => closeDrawer());
  drawer.el.addEventListener("input", onAdminInput);
  drawer.el.addEventListener("change", (e) => {
    if (e.target.type !== "file") return onAdminInput(e);
    if (e.target.dataset.upload || e.target.dataset.uploadGallery) onAdminFile(e.target);
  });

  document.addEventListener("keydown", (e) => {
    if (!drawer.el.hidden) {
      if (e.key === "Escape") closeDrawer();
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") { e.preventDefault(); drawerSave(); }
      return;
    }
    if (diary.el.hidden || diary.closing) return;
    if (e.key === "Escape") {
      if (!$("#diary-search").hidden) return closeSearch();
      return closeDiary();
    }
    if (!diary.opened) return;
    if (diary.writing || !$("#diary-search").hidden) return;
    if (e.key === "ArrowLeft") turnPage(-1);
    if (e.key === "ArrowRight") turnPage(1);
  });
  window.addEventListener("beforeunload", (e) => {
    if (diaryDirty()) { e.preventDefault(); e.returnValue = ""; }
  });
}

/* =========================================================
   เริ่มต้นระบบ
   ========================================================= */
function bindEvents() {
  window.addEventListener("hashchange", onRoute);
  $("#logout-btn").addEventListener("click", logout);
  document.addEventListener("click", guardUnsaved);
  document.addEventListener("keydown", onGlobalKey);
  window.addEventListener("beforeunload", (e) => {
    if (draft?.dirty) { e.preventDefault(); e.returnValue = ""; }
  });

  document.addEventListener("click", (e) => {
    const albumBtn = e.target.closest("[data-album]");
    if (albumBtn) return showAlbum(albumBtn.dataset.album);

    const letterBtn = e.target.closest("[data-letter]");
    if (letterBtn) return openLetter(letterBtn.dataset.letter, letterBtn);

    const photo = e.target.closest("[data-photo-set]");
    if (photo) return openLightbox(photo.dataset.photoSet, Number(photo.dataset.index));
  });

  view.addEventListener("input", onAdminInput);
  view.addEventListener("change", (e) => {
    if (e.target.type === "file") {
      if (e.target.dataset.upload || e.target.dataset.uploadGallery) onAdminFile(e.target);
      return;
    }
    onAdminInput(e);
  });
  view.addEventListener("click", onAdminClick);

  $("#letter-close").addEventListener("click", closeLetter);
  // ห้ามเลื่อนระหว่างพับ/คลี่ ไม่งั้นแผ่นจริงกับแผ่นที่กำลังขยับจะไม่ตรงกัน
  const holdScroll = (e) => { if (modal.state !== "open") e.preventDefault(); };
  modal.el.addEventListener("wheel", holdScroll, { passive: false });
  modal.el.addEventListener("touchmove", holdScroll, { passive: false });
  modal.el.addEventListener("click", (e) => { if (e.target === modal.el) closeLetter(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLetter(); });
  $("#lightbox-close").addEventListener("click", closeLightbox);
  $("#lightbox-prev").addEventListener("click", () => stepLightbox(-1));
  $("#lightbox-next").addEventListener("click", () => stepLightbox(1));
  lightbox.el.addEventListener("click", (e) => {
    if (e.target === lightbox.el) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox.el.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  lightbox.el.addEventListener("touchstart", (e) => { lightbox.touchX = e.touches[0].clientX; }, { passive: true });
  lightbox.el.addEventListener("touchend", (e) => {
    if (lightbox.touchX === null) return;
    const dx = e.changedTouches[0].clientX - lightbox.touchX;
    if (Math.abs(dx) > 50) stepLightbox(dx < 0 ? 1 : -1);
    lightbox.touchX = null;
  });
}

async function init() {
  initIcons();
  spawnHearts();
  bindEvents();
  bindDiaryAndEditor();
  setInterval(tick, 1000);

  try {
    await loadData();
  } catch (err) {
    view.innerHTML = `
      <div class="empty">
        <p>เชื่อมต่อเซิร์ฟเวอร์ไม่ได้</p>
        <p class="small-text">${esc(err.message)}</p>
        <button class="btn" type="button" onclick="location.reload()">ลองอีกครั้ง</button>
      </div>`;
    return;
  }
  renderApp();
}

init();
