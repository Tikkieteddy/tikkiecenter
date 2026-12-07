# ข้อจำกัดและแผนรับช่วงต่อ

รายการนี้เป็นผลตรวจ source ไม่ใช่งานที่ได้รับอนุมัติให้ implement ในการส่งมอบครั้งนี้
อย่าแก้ทั้งหมดทันที ให้เลือกขอบเขตตามคำสั่งเจ้าของงาน

## P0 ก่อนใช้ request center กับข้อมูลจริง

1. เปลี่ยน mock login เป็น auth/session ที่ server ตรวจได้ และ authorization ตาม role/ownership ทุก read/write
   source ปัจจุบันมี admin identifier และ password hash ฝั่ง client และ localStorage role ไม่ป้องกัน route
   ห้ามนำค่า credential เดิมลงเอกสารหรือใช้เป็นแนวทาง production; วางแผน reset/rotate กับเจ้าของงาน
2. เชื่อม DB และ request CRUD จริง พร้อม validation บน server
   Create Request ตอนนี้ setTimeout แสดง toast ไม่บันทึก; ticket TK-2026-0023 คงที่
   callback ใช้ event.currentTarget ภายหลัง asynchronous boundary ควรเก็บ form reference และทดสอบเมื่อปรับ submit
3. บันทึก task/status history/comment/internal note ใน transaction และ enforce visibility ของ internal fields
4. ส่ง email จริงจาก server ผ่าน provider ที่เลือก เก็บ queued/sent/failed, retries และ idempotency
   sendTaskEmail ตอนนี้คืน mock-email-service เท่านั้น StatusUpdate เรียกเพียง template builder
5. สำรอง Timeline ก่อนแก้ persistence; อย่า reset ข้อมูลเพื่อให้ UI ดูสะอาด

Acceptance ขั้นต่ำ:
Requester สร้างงานแล้ว refresh ยังอยู่; requester อื่นอ่านงานที่ไม่มีสิทธิ์ไม่ได้; Viewer แก้ไม่ได้
เปลี่ยนสถานะแล้วมี history และ email attempt จริง; internal note ไม่หลุดไป requester/email
สร้างพร้อมกันสองคำขอได้ ticket ไม่ซ้ำ และไม่มี secret ใน client bundle

## P1 ความถูกต้องของข้อมูลและเวลา

- metrics.ts ใช้ currentBusinessDate = 2026-05-18 จาก mock-data แทนเวลาปัจจุบัน
- status-update มี completion/updated timestamps ของ mock วันที่เดียวกัน
- getTimingStatus ยังอาจจัด Rejected เป็น Overdue/Due soon และ Done ที่ไม่มี completion เป็น pending/overdue; ตัดสินกติกาให้ชัด
- getTasksDueThisWeek คือ rolling 0-7 วัน ไม่ใช่สัปดาห์ปฏิทิน
- getRequesterTasks ใช้ requester email ตัวอย่าง ไม่ได้ผูก authenticated identity
- formatDate/date helpers ผสม business +07:00 และ timezone ของ runtime; ทดสอบ UTC/Bangkok โดยเฉพาะวันที่ใน production
- Timeline ไม่มี completedAt ทำให้คำว่าเสร็จก่อน/ช้าใช้ today เทียบ deadline แทนวันเสร็จจริง
- Timeline auto status ไม่ re-evaluate ทุกวันเมื่อมี status เดิมอยู่
- readProjects เมื่อ JSON เสียจะเขียนว่างทับ; ต้องมี recovery/backup และ schema validation/version
- localStorage errors/quota/multiple-tabs ไม่มี handling ครบ; เพิ่ม recoverable error UI ก่อน sync backend
- Project progress = average phase ไม่ใช่ duration/effort weighted; ยืนยันก่อนเปลี่ยนสูตร

## P1 DB migration

- ใช้ schema.sql เป็นจุดเริ่ม ไม่กล่าวว่า production-ready เพียงเพราะมี tables
- ออกแบบ RLS/authorization, auth-user mapping, timeline tables และ ticket counter ตามปีแบบ atomic
- เพิ่ม updated_at, audit, migration versions และ backup/restore
- ให้ camelCase/SQL snake_case mapping อยู่ใน data boundary ที่ทดสอบได้
- เก็บ DB SDK server-only; lazy init เพื่อให้ build ไม่ต้องมี runtime secrets

## P2 UX / maintenance

- ตรวจ Thai/English ให้ครบ มีบางหน้าที่ Thai-only/English default และรูปแบบวันที่ EN คงที่
- settings/users เป็น UI/mock ตรวจ button ทุกตัวก่อนระบุว่าแก้ค่าจริงได้
- UI ที่ระบุ email Active/queued ใน mock อาจทำให้เข้าใจผิด ควรแยก demo/production state
- footer branding ต่างจากมาตรฐานล่าสุด; แยกงานและยืนยันขอบเขต
- manifest ยังเปิด requestment/login แม้เว็บแม่เป็น hub; ตัดสิน scope PWA ก่อนปรับ
- ไม่มี service worker; อย่า advertise offline support
- CSV มี quoted fields แต่ยังต้องประเมิน formula injection สำหรับข้อความจากผู้ใช้ และ BOM/Thai encoding กับ Excel
- public/project-map.html เป็น snapshot ไม่ auto-discover; local paths/metadata อาจไม่เหมาะกับการเปิดสาธารณะในอนาคต
- static hospital report ต้องมีผู้รับผิดชอบข้อมูล/วันที่อัปเดต ไม่เอาข้อวิเคราะห์เป็นข้อมูลการชำระเงินจริง

## ลำดับงานที่แนะนำ

1. ตรวจ live และสำรองข้อมูลผู้ใช้ที่มีอยู่
2. ตกลง auth + DB provider กับเจ้าของงาน แล้วทำ vertical slice create/detail/status ที่มีสิทธิ์จริง
3. เชื่อม transactional email และ notification log
4. แก้ date rules/metrics และ reports ด้วย fixture ที่ตรวจสูตรได้
5. migration Timeline พร้อม import/export ที่ผู้ใช้ยืนยัน
6. ขยาย tests และ observability ตาม flow ที่เริ่มใช้งานจริง

## Regression checklist

- / -> /home; personal/business อยู่คนละหน้า; ไม่มี Login header และ tabs ข้ามกลุ่ม
- รายการ Personal 5 รายการตามลำดับ; project map อยู่ฝั่งซ้ายและไม่ถูกนับรวม
- Business 2 รายการ; link request center -> /requestment/login
- ทุก request link และ email detail link อยู่ใต้ /requestment/
- legacy deep-link /requests/TK-.../update เก็บ ticket/suffix เมื่อ redirect
- กล่องเหลี่ยม 8px text หนา mobile ไม่มี horizontal overflow
- Timeline create/edit/delete/reorder phase/progress/filter/sort อยู่หลัง refresh (ใช้ข้อมูลทดสอบที่แยก)
- อย่าลบ localStorage จริงของผู้ใช้ระหว่างทดสอบ
- Report filter และ CSV เปิดได้; สูตรวันตรงกันระหว่าง UTC/Bangkok
- request submit/status/email ต้องตรวจ persistence และ provider delivery แยกจาก toast
- full build version เปิดด้วย keyboard focus/hover ได้
