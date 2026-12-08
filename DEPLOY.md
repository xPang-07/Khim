# วิธีอัปเดต

## 1. สร้าง Discord webhook
Discord > ตั้งค่าห้อง > Integrations > Webhooks > New Webhook > Copy Webhook URL

## 2. ตั้งค่าและ deploy ฟังก์ชัน (รันในโฟลเดอร์โปรเจกต์)
    supabase secrets set DISCORD_WEBHOOK_URL="วางลิงก์ที่คัดลอกมา"
    supabase functions deploy api --no-verify-jwt

ต้องมี --no-verify-jwt เพราะหน้าเว็บเรียก API โดยไม่ส่ง token
ห้ามใส่ลิงก์ webhook ใน app.js หรือ commit ลง git

## 3. อัปโหลดไฟล์หน้าเว็บ
index.html, app.js, styles.css, admin.css (วิธีเดียวกับที่เคยทำ)

## 4. ทดสอบ
ออกจากระบบ แล้วเข้าด้วย "รหัสลับ" (ไม่ใช่รหัสผู้ดูแล) แล้วเปิดจดหมาย 1 ฉบับ
ตอนเข้าด้วยรหัสผู้ดูแล การเปิดจดหมาย/อัลบั้มจะไม่ถูกแจ้ง
