-- รันครั้งเดียวใน Supabase SQL Editor สำหรับโปรเจกต์ที่ใช้งานอยู่แล้ว
-- ย้ายจดหมายที่เคยอยู่ในหมวด "วันพิเศษ" (event ประเภทจดหมายรัก) มาเป็นหมวด "จดหมาย"
insert into public.content (id, kind, sort_order, unlock_at, published, data)
select id, 'letter', sort_order, unlock_at, published,
       jsonb_build_object('title', data->>'title', 'content', coalesce(data->>'content',''),
                          'signature', '', 'cover', coalesce(data->>'cover',''), 'published', published)
from public.content
where kind = 'event' and data->>'type' = 'จดหมายรัก'
on conflict (kind, id) do nothing;
