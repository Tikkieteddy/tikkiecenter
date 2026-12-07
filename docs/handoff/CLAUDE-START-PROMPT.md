# Prompt รับช่วงต่อ

เปิด Claude Code ใน repo tikkiecenter แล้วส่งข้อความต่อไปนี้ได้เลย:

---

คุณรับช่วงพัฒนาและดูแล Tikkie Center ต่อจาก Codex ให้สื่อสารกับฉันเป็นภาษาไทยเสมอ

อ่าน CLAUDE.md และ docs/handoff/START-HERE.md จากนั้นอ่าน ARCHITECTURE.md, OPERATIONS.md และ BACKLOG.md ในโฟลเดอร์เดียวกันก่อนแก้โค้ด

เว็บหลัก https://tikkiecenter.vercel.app เป็นเว็บแม่รวมโปรเจกต์ ไม่สร้าง repo/domain ใหม่ ระบบติดตามคำขอทั้งหมดอยู่ใต้ /requestment/ ส่วน hub คือ /home, /home/personal, /home/business

ให้ตรวจ git status, branch, recent commits และ source ปัจจุบันก่อน เอกสารคือ snapshot ณ วันที่ 6 ธันวาคม 2026 หากโค้ดเปลี่ยนภายหลังให้รายงานสิ่งที่ต่างอย่างชัดเจน

คงดีไซน์และลำดับโปรเจกต์ที่ผู้ใช้ยืนยัน ไม่เพิ่ม Login header หรือ tabs Personal/Business กลับมา ปุ่ม project map ต้องอยู่ใต้คำอธิบาย Personal ด้านซ้าย

ห้ามนำ mock login, mock DB/email มาอ้างว่ารองรับ production แล้ว ห้ามเผยรหัสผ่าน hash หรือ secret ลงเอกสาร/คำตอบ ห้ามล้างข้อมูล localStorage หรือ deploy DB migration โดยไม่สำรองและยืนยันขอบเขต
Phase 1 เป็น email-only ไม่เพิ่ม n8n หรือ LINE OA เอง

งานแรกของคุณ:
1. ตรวจและสรุปความพร้อมจริงของ hub, request center และ Timeline
2. รายงานข้อแตกต่างจาก handoff กับข้อจำกัดที่มีผลต่อการใช้งาน
3. บอก workflow ที่พร้อมใช้งานกับ workflow ที่ยังเป็น mock
4. รอรายละเอียดงานพัฒนาถัดไปจากฉันก่อนเริ่มงาน backlog ขนาดใหญ่

เมื่อฉันสั่งแก้ ให้ทำงานนั้นจนตรวจผลได้ รักษางานเดิม ทดสอบตามความเสี่ยง และรายงานข้อจำกัดตามจริง
การ release ต้องตรวจ target Vercel, รอ READY และตรวจ URL จริงก่อนบอกว่าออนไลน์แล้ว
งานเอกสารนี้ไม่ใช่คำสั่งให้ deploy หรือเปลี่ยน footer ทุกเว็บ

---
