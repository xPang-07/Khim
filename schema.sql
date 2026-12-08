-- ============================================================
-- Pang & Khim: ตารางเนื้อหาทั้งหมด (รันใน Supabase SQL Editor)
-- ============================================================

create table if not exists public.content (
  id text not null,
  kind text not null check (kind in ('settings', 'secret', 'chapter', 'memory', 'album', 'event', 'letter')),
  sort_order int not null default 0,
  unlock_at timestamptz,
  published boolean not null default true,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (kind, id)
);

create index if not exists content_kind_sort_idx on public.content (kind, sort_order);
create index if not exists content_unlock_idx on public.content (unlock_at);

-- เปิด RLS และไม่ตั้ง policy ใดๆ สำหรับ anon
-- ทำให้เว็บเบราว์เซอร์อ่าน/เขียนตารางนี้โดยตรงไม่ได้ ต้องผ่าน Edge Function เท่านั้น
alter table public.content enable row level security;

-- ที่เก็บรูปภาพ (อ่านได้สาธารณะ เขียนผ่าน signed URL ที่ออกโดย Edge Function)
insert into storage.buckets (id, name, public)
values ('photos', 'photos', true)
on conflict (id) do nothing;

-- ============================================================
-- ข้อมูลเริ่มต้น (แก้ได้ทั้งหมดจากหน้าผู้ดูแล)
-- ============================================================

insert into public.content (id, kind, sort_order, data) values
  ('site', 'settings', 0, '{
    "site_title": "Pang & Khim",
    "tagline": "ทุกช่วงเวลาที่มีเธอ คือความทรงจำที่ควรค่าแก่การเก็บรักษา",
    "welcome_title": "Pang & Khim",
    "welcome_text": "โลกเล็ก ๆ ที่เต็มไปด้วยความทรงจำ ช่วงเวลา และทุกสิ่งที่ฉันอยากจดจำไปกับเธอ"
  }'::jsonb),
  ('secret', 'secret', 0, '{"code": "change-me"}'::jsonb)
on conflict (kind, id) do nothing;

insert into public.content (id, kind, sort_order, unlock_at, data) values
  ('letter-for-you', 'letter', 1, '2026-12-10 00:00:00+07',
   '{"title": "จดหมายถึงเธอ", "content": "", "signature": "", "cover": "", "published": true}'::jsonb)
on conflict (kind, id) do nothing;

insert into public.content (id, kind, sort_order, data) values
  ('beginning', 'chapter', 1, '{"title": "จุดเริ่มต้น", "description": "จุดที่ทุกอย่างเริ่มต้น"}'::jsonb),
  ('first-memories', 'chapter', 2, '{"title": "ความทรงจำแรกของเรา", "description": "สิ่งเล็ก ๆ ที่จะไม่มีวันลืม"}'::jsonb),
  ('growing', 'chapter', 3, '{"title": "เติบโตไปด้วยกัน", "description": "ทุกฤดูกาล เราใกล้กันขึ้นเรื่อย ๆ"}'::jsonb),
  ('special', 'chapter', 4, '{"title": "ช่วงเวลาพิเศษ", "description": "วันที่โดดเด่นกว่าวันอื่น"}'::jsonb),
  ('present', 'chapter', 5, '{"title": "ตอนนี้ของเรา", "description": "ตรงนี้ ตอนนี้"}'::jsonb),
  ('future', 'chapter', 6, '{"title": "อนาคตของเรา", "description": "บทที่ยังไม่ได้เขียน"}'::jsonb)
on conflict (kind, id) do nothing;
