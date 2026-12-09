-- รันครั้งเดียวใน Supabase > SQL Editor : อนุญาตให้ตาราง content เก็บไดอารี่
begin;
alter table public.content drop constraint if exists content_kind_check;
alter table public.content add constraint content_kind_check
  check (kind in ('settings', 'secret', 'chapter', 'memory', 'album', 'event', 'letter', 'diary'));
commit;
