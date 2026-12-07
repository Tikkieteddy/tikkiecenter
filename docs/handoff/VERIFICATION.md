# หลักฐานตรวจชุดส่งมอบ

วันที่: 6 ธันวาคม 2026 (Asia/Bangkok)
Source baseline: f5b7b6e (master)
ขอบเขตงาน: เอกสารและแพ็กเกจส่งมอบ ไม่เปลี่ยน application behavior

## ตรวจแล้วในงานนี้

- git status ก่อนแก้: clean, master...origin/master ตาม tracking ref ในเครื่อง
- ตรวจ README, routing/config, hub, request/auth/email/data, Timeline storage/model, SQL และ version script จาก source จริง
- npm run lint: ผ่าน exit 0
- npm run build: ผ่าน exit 0 บน Node 24.14.1 / npm 11.11.0 / Next 16.4.6
- Build สร้าง 19 static pages และ dynamic request-detail/update routes ได้
- prebuild สร้าง V.1.6.8+20261206.1 ได้ จึงยืนยันว่าวัน build เปลี่ยนอัตโนมัติ
- คืนเฉพาะไฟล์ generated ที่เปลี่ยนจากการตรวจ build กลับค่าเดิม เพื่อไม่ปนการเปลี่ยน runtime กับงานเอกสาร
- ไม่เพิ่มเลข semantic version สำหรับงานเอกสาร
- ตรวจรายการไฟล์ใน ZIP และตัด .env*, .vercel, .git, node_modules, .next และ cache ออก

## ไม่ได้ตรวจหรือทำในงานนี้

- ไม่ fetch/pull remote ล่าสุด จึงไม่รับรองว่า tracking ref เท่ากับ GitHub ณ เวลาที่อ่านเอกสารในอนาคต
- ไม่เปิด production browser หรือยืนยัน deployment ปัจจุบันใหม่
- ไม่ตรวจค่าหรือดึง secrets ใน Vercel
- ไม่ login ด้วย credential เดิม ไม่ส่งอีเมลจริง ไม่ทดสอบ DB integration เพราะ source ยังเป็น mock
- ไม่ทดสอบ localStorage ที่เป็นข้อมูลจริงของผู้ใช้
- ไม่ commit/push/deploy เอกสารโดยอัตโนมัติ

## วิธีตรวจ package

ZIP รวม tracked source และเอกสารส่งมอบที่ยังไม่ commit
มี HANDOFF-MANIFEST.json พร้อม source commit วันที่ รายชื่อไฟล์และ SHA-256 ของแต่ละไฟล์
ข้อมูลที่มีอยู่แล้วใน source เช่น mock credential verifier และ metadata ใน static HTML ถูกเก็บใน snapshot ให้ผู้รับช่วงเห็นสภาพจริง
อย่าเผยแพร่ ZIP นี้เป็น public asset และอย่าเข้าใจว่า ZIP มี secrets หรือ browser data ที่จำเป็นต่อ production ครบแล้ว
รับ credential จากเจ้าของงานแยกต่างหาก และประเมินสิทธิ์ก่อนเปิดเผย source
