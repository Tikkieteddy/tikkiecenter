# ส่งมอบ Tikkie Center ให้ Claude Code

วันที่ตรวจ source: 6 ธันวาคม 2026 (Asia/Bangkok)
ฐานโค้ด: commit `f5b7b6e` บน `master`; เอกสารชุดนี้เป็นงานเพิ่มเติมหลัง commit นั้น
เวอร์ชันแอปที่อ่านได้: `1.6.8`
สถานะ Git ก่อนทำเอกสาร: clean และแสดงว่าเท่ากับ local `origin/master` (ไม่ได้ fetch เพื่อตรวจ remote ใหม่ในงานเอกสารนี้)

## เริ่มอ่านตามลำดับ

1. `CLAUDE.md`: กติกาทำงานและสิ่งที่ห้ามทำให้ถอยหลัง
2. เอกสารนี้: ภาพรวมและความต้องการที่ยืนยันแล้ว
3. `ARCHITECTURE.md`: routes, code map, persistence และโมเดลข้อมูล
4. `OPERATIONS.md`: ติดตั้ง รัน ทดสอบ release สำรองและกู้คืน
5. `BACKLOG.md`: ข้อจำกัดจริงและงานที่แนะนำให้รับช่วงต่อ
6. `CLAUDE-START-PROMPT.md`: prompt เริ่มรับงานพร้อมใช้

## วัตถุประสงค์

Tikkie Center เปลี่ยนจากระบบติดตามคำขอเดี่ยวมาเป็นเว็บแม่รวมโปรเจกต์ของติ๊ก ภายใต้ domain และ repo เดียวกัน ระบบติดตามคำขอเป็นเพียงหนึ่งกลุ่มฟีเจอร์ชื่อ `requestment` โปรเจกต์ที่ลิงก์ออกไป Cloudflare Workers/Vercel อื่นมี source และ lifecycle ของตัวเอง ไม่ได้รวม backend ไว้ใน repo นี้

## สถานะจริง แยกจากความต้องการ

| ส่วน | ทำงานปัจจุบัน | ข้อจำกัด |
| --- | --- | --- |
| Hub | เลือก Personal/Business, เปิดโปรเจกต์, แสดงจำนวนรายการ | รายการกำหนดใน source ไม่ใช่ CMS |
| Project Map | เปิด static HTML, ค้นหา กรอง และขยายรายละเอียด | ข้อมูลฝังในไฟล์ ไม่ sync GitHub หรือเครื่องอัตโนมัติ |
| ข้อมูลการรับบริจาค | เปิดรายงาน HTML จากไฟล์ที่ผู้ใช้ส่ง | ไม่ใช่ payment/donation gateway; ไม่ได้ตรวจความถูกต้องของรายงานในงานส่งมอบ |
| Dashboard/Tasks/Reports | แสดงและกรอง mock arrays, ส่งออก CSV | ไม่มีฐานข้อมูล runtime |
| Create Request | validate ช่องและแสดงผลสำเร็จจำลอง | ไม่สร้าง record จริง; ticket ถูก hardcode |
| Update Status | preview และเตรียมข้อความอีเมล พร้อม confirm Done/Rejected | ไม่ persist task/history และไม่ส่งอีเมลจริง |
| Login | ตรวจ admin ด้วย hash ฝั่ง client และเขียน localStorage | ไม่ใช่ authentication หรือ authorization ที่ปลอดภัย |
| Timeline | เพิ่ม/แก้/ลบ project และ phase, filter/sort | เก็บเฉพาะ browser ของผู้ใช้ใน localStorage |
| Database | มี SQL users/tasks/comments/history/email/settings | ไม่มี DB client/migration pipeline/RLS ที่พร้อมใช้ |
| Email | template 7 ชนิดและ stub | ยังไม่มี provider SDK/SMTP implementation หรือ background worker |
| PWA | มี manifest และ icons | ไม่มี service worker/offline implementation |

## หน้าและการจัดกลุ่ม

เว็บแม่: `/` ส่งไป `/home`; `/tikkiecenter/home` เป็นทางเข้าเก่าที่ redirect กลับ `/home`

Personal ที่ `/home/personal` เรียงดังนี้:

1. ttdLab Archive -> https://archive.ttdlab.workers.dev/
2. TaskHub -> https://taskhub.ttdlab.workers.dev/
3. EV Charge Daily Calculator -> https://evpower-beta.vercel.app/
4. ข้อมูลการรับบริจาค -> `/donation-information.html`
5. คำนวณไทยช่วยไทย 60/40 -> https://thai-help-calculator.vercel.app

TaskHub ใช้คำอธิบายที่ผู้ใช้ยืนยันแล้ว:
> จัดการงานแบบ PDCA แก้ได้ในตารางเดียว คำนวณความคืบหน้าให้อัตโนมัติ แตกงานเป็นรายการย่อย มอบหมายข้ามทีมได้ และเตือนงานใกล้กำหนดส่ง

ปุ่ม `project map` อยู่ใต้คำอธิบาย Personal ด้านซ้าย ลิงก์ `/project-map.html` ไม่ใช่รายการที่ 6 จำนวนรายการจึงยังเป็น 5

Business ที่ `/home/business`:

1. ระบบติดตามคำขอภายใน -> `/requestment/login`
2. Requirement & Acceptance Management System -> https://model-web-mock.vercel.app/

## ข้อกำหนด UI ปัจจุบัน

- ใช้ธีมตามภาพที่ผู้ใช้ส่ง: navy background, cyan/electric blue/purple accents, เส้นโค้งประกอบพื้นหลัง
- กล่องเหลี่ยมมุมเล็ก 8px ทั้งหน้าเลือกกลุ่มและแถวรายการ ชื่อหนา 800 คำอธิบายอ่านชัด
- ชื่อกลุ่ม/คำอธิบายฝั่งซ้าย รายการแนวนอนฝั่งขวาบน desktop; ซ้อนแนวตั้งบนมือถือ
- ไม่มีปุ่ม “เข้าระบบ” มุมขวาบนของ hub
- ไม่มีแถบ Personal/Business ที่หน้ารายการแต่ละกลุ่ม ให้กลับหน้าแรกผ่าน “ทุกโปรเจกต์”
- ระบบคำขอมี Thai/English ผ่าน LanguageProvider แต่ข้อความ hub และ Timeline ยังไม่ใช่ bilingual ครบทุกส่วน
- ข้อกำหนดสีเดิมของระบบคำขอ: พื้นน้ำเงินสดใช้ตัวเหลือง พื้นเหลืองใช้ตัวน้ำเงิน ตรวจ component ที่แก้ตามบริบท อย่าเปลี่ยนธีม hub ทั้งหมดเพื่อบังคับกฎนี้
- แบรนด์ปัจจุบันคือ ttdLab แต่ footer หลักใน source ยังใช้ชื่อเก่า ดูข้อแตกต่างใน OPERATIONS ก่อนเปลี่ยน

## ความต้องการระบบคำขอระยะถัดไป

Admin, Tikkie/Assignee, Requester, Viewer ต้องมีสิทธิ์จริงจาก server
แบบคำขอต้องมีชื่อ ผู้ขอ ทีม อีเมล ประเภท รายละเอียด attachment URL วันที่สร้าง deadline priority status assignee และ internal note
หมวดงานมี Video editor และ Backoffice&Admin; ทีมมี Backoffice&Admin และ “อื่นๆ ระบุ”
Ticket ID ต้องเป็น `TK-YYYY-0001` โดยเลขไม่ซ้ำภายใต้ concurrent requests
สถานะ: New / Reviewing / In Progress / Waiting for Info / Done / Rejected
Priority: Normal / Urgent / Very Urgent

Email-only แจ้งเมื่อรับคำขอ เปลี่ยนสถานะ รอข้อมูล เพิ่ม comment เสร็จ ปฏิเสธ และ overdue
ต้องบันทึกผลส่ง/ข้อผิดพลาด ไม่กล่าวว่า sent หากแค่ queued
ยังไม่เพิ่ม n8n หรือ LINE OA

Dashboard ต้องสรุป 10 ค่า: ทั้งหมด, ใหม่วันนี้, กำลังทำ, รอข้อมูล, เสร็จ, ปฏิเสธ, overdue, due soon, เสร็จตรงเวลา, เสร็จช้า
รายละเอียดงานมีประวัติสถานะ comments internal notes และ email history
Reports ต้องมี date/status/category/team/priority/assignee filters, summary, status bar, category donut, delayed/completed lists และ CSV
ใช้วันที่ธุรกิจ Asia/Bangkok เมื่อเปลี่ยนจาก mock เป็นข้อมูลจริง

## ประวัติที่ต้องรักษา

| ช่วง | การตัดสินใจ |
| --- | --- |
| เริ่มโครงการ | Next.js/TS/Tailwind, schema เตรียม PostgreSQL/Supabase, mock first, email only |
| ย้ายระบบ | รวมเว็บแม่และระบบคำขอ repo/domain เดียว, ระบบเดิมทั้งหมดใต้ /requestment/ |
| เปลี่ยนแบรนด์ | ttdLab wordmark และ favicon แทนโลโก้ Tikkie Project เดิม |
| จัดหมวด | Personal/Business ตามรายการข้างต้น |
| ปรับหน้าตา | วงกลมถูกเปลี่ยนเป็นกล่องเหลี่ยม ตัวหนังสือหนา; ภายในเป็นแถวแนวนอน |
| ลด navigation | เอาปุ่ม Login บน hub และ tabs ข้ามกลุ่มออก |
| เพิ่มเนื้อหา | รายงานรับบริจาค, TaskHub หลัง Archive, project map ด้านซ้าย |

ประวัติรายละเอียดอยู่ใน `git log` อย่าใช้ข้อสรุปจากบทสนทนาแทน source เมื่อข้อมูลขัดกัน

## ขอบเขตการส่งมอบนี้

จัดทำจาก source และประวัติใน checkout นี้ ไม่ได้ตรวจ Vercel runtime, account billing, remote environment values หรือข้อมูล localStorage ในเครื่องผู้ใช้
ไม่ได้ deploy ไม่ได้ย้ายฐานข้อมูล ไม่ได้หมุน credential และไม่ได้แก้ production behavior
credential เดิมต้องรับจากเจ้าของงานผ่านช่องทางปลอดภัย เอกสารนี้ไม่บันทึกรหัสผ่านหรือ hash
