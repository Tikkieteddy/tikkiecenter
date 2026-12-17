# STATUS: tikkiecenter
- สถานะ: เสร็จแล้ว
- อัปเดตล่าสุด: 2026-12-17 05:56 (เวลากรุงเทพ)
- เวอร์ชัน: V.1.9.0+20261217.1 (production, commit 95af105)
- ลิงก์: https://tikkiecenter.vercel.app / https://github.com/Tikkieteddy/tikkiecenter

## สิ่งที่ต้องทำต่อ
- [ ] เพิ่มรายการอื่นในกลุ่ม Class เมื่อผู้ใช้ส่งมา
- [ ] ตัดสินใจเรื่อง checkout เก่าที่ `C:\Users\TIKKIE\Documents\New project\tikkiecenter` (เนื้อหาเหมือนที่ commit แล้ว)
- [ ] งานพัฒนาถัดไปตาม docs/handoff/BACKLOG.md (P0: auth จริง, DB, email จริง) รอคำสั่งผู้ใช้
- [ ] เพิ่มปุ่ม logout ใน hub (ตอนนี้ต้องลบ cookie เองหรือรอหมดอายุ 7 วัน)
- [x] deploy 1.9.0 ขึ้น production READY: ตรวจ URL จริงแล้ว /, /home/*, /requestment, ไฟล์ .html ใน hub ถูกส่งไป /hub-login; /ai-for-journalists และ /ai-journalism-gg ตอบ 200 โดยไม่ต้อง login; รหัสผิดและ cookie ปลอมเข้าไม่ได้
- [x] ทำ login ฝั่ง server (src/proxy.ts, /hub-login) กั้นทุกหน้า ยกเว้น /ai-for-journalists และ /ai-journalism-gg; ทดสอบในเครื่องผ่าน, commit 95af105
- [x] เพิ่มสไลด์ "การใช้ AI กับงานข่าวออนไลน์" V.2.75.1 ในกลุ่ม Class ที่ /ai-for-journalists (ไฟล์ public/class/ai-for-journalists.html) + redirect ลิงก์เดิม + .vercelignore, deploy READY ตรวจ URL จริงแล้ว
- [x] commit 3fb050d + deploy production (READY, alias tikkiecenter.vercel.app) ตรวจ /home/class 200 แล้ว
- [x] เพิ่มกล่อง Class ที่ /home และหน้า /home/class (3 กล่องบน desktop, 2 คอลัมน์ ≤860px, 1 คอลัมน์บนมือถือ)
- [x] ลบ worktree เก่า `.tikkiecenter-project-timeline` แล้ว (ไม่มีงานค้าง, d5baa15 อยู่ใน master)
- [x] fast-forward เป็น f5b7b6e และ commit เอกสาร handoff + CLAUDE.md ที่รวมกฎ STATUS.md แล้ว
- [x] รับมอบงานจาก Codex: อ่านเอกสาร, เทียบ ZIP กับ repo, ตรวจ source/live, ทดสอบ npm ci/lint/build ในสำเนาแยก

## รอผู้ใช้ตัดสินใจ
- พิจารณาเปลี่ยนรหัส hub ให้ยาวขึ้น (แก้ HUB_PASSWORD ใน Vercel แล้ว redeploy; session เดิมจะหมดอายุทันที)
- คำอธิบายกลุ่ม Class (ตอนนี้ใช้ "บทเรียน คอร์ส และสื่อการเรียนรู้") ต้องการเปลี่ยนหรือไม่
- เลือก auth/DB provider และ email provider สำหรับ Phase 1 (email-only)

## ปัญหาที่เจอ
- login hub เป็นบัญชีเดียว ไม่มี rate limit กลาง (หน่วง 0.8 วินาทีต่อครั้งที่ผิดเท่านั้น) รหัส 6 หลักเดาได้ถ้าโดนยิงหนัก
- ถ้าลบ HUB_USERNAME/HUB_PASSWORD ออกจาก Vercel จะไม่มีใครเข้า hub ได้ (fail closed)
- request center ยังเป็น mock ทั้งหมด (login ฝั่ง client, create/status ไม่บันทึก, email เป็น stub)
- Timeline เก็บใน localStorage ของ browser เท่านั้น ถ้า JSON เสียจะ reset เป็นว่าง
- มี branch ที่ยังไม่ merge เข้า master: wip/newsroom-editors-2026-05 (เก็บต้นแบบ Newsroom Editors ไว้ commit d0f1915)
- vercel.json ใช้ `npm install` ไม่ใช่ `npm ci`; footer ใน source ยังเป็น "TikkieTeddie Lab"

## บันทึกล่าสุด
- 2026-12-17 ผู้ใช้ตั้ง env ใน Vercel แล้ว deploy V.1.9.0 (login กั้น hub + /ai-journalism-gg) ขึ้น production READY และตรวจสิทธิ์บน URL จริงผ่าน
- 2026-12-17 ตรวจสถานะชุดใหญ่: ยังรอผู้ใช้ตั้ง env ใน Vercel ก่อน deploy 1.9.0 (commit ล่าสุด 95af105) มีไฟล์ค้าง 3 ไฟล์ และ branch wip ค้าง merge 1 branch
- 2026-12-10 เพิ่มสไลด์ /ai-journalism-gg และ login กั้น hub (1.9.0) commit+push แล้ว รอผู้ใช้ตั้ง env ก่อน deploy
- 2026-12-10 เพิ่มสไลด์ AI กับงานข่าวออนไลน์ใน Class ที่ /ai-for-journalists, เพิ่ม .vercelignore, deploy V.1.8.1 ขึ้น production READY
- 2026-12-09 deploy V.1.7.0 (กลุ่ม Class) ขึ้น production ผ่าน Vercel CLI สถานะ READY ตรวจ URL จริงแล้ว
- 2026-12-09 เพิ่มกลุ่ม Class (กล่องที่ 3 + /home/class), bump 1.7.0, lint/build ผ่าน, ตรวจ desktop/mobile แล้ว ยังไม่ commit
- 2026-12-07 ลบ worktree เก่า .tikkiecenter-project-timeline (ไม่มีงานค้าง) ทำให้ npm run lint ไม่ไปสแกน .next ของมันอีก
- 2026-12-07 push 8123ead ขึ้น origin/master; Vercel สร้าง Preview (success) production ยังเป็น V.1.6.8+20261120.1
- 2026-12-07 fast-forward master เป็น f5b7b6e, นำ docs/handoff + README/CLAUDE.md เข้า repo, lint ผ่าน (ยังไม่ push)
- 2026-12-07 รับมอบงานจาก Codex: ตรวจ ZIP (98 ไฟล์ hash ถูกต้อง) เทียบ f5b7b6e, ตรวจ live, ทดสอบ build ในสำเนาแยก ยังไม่แก้ฟีเจอร์/ไม่ deploy
