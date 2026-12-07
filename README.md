# Tikkie Center

เว็บแม่รวมโปรเจกต์ของติ๊ก ภายใต้ ttdLab พร้อมระบบคำขอเดิมใต้ `/requestment/`

## ส่งมอบให้ Claude Code

เริ่มที่ [CLAUDE.md](CLAUDE.md) และ [ชุดส่งมอบ](docs/handoff/START-HERE.md)
มีภาพรวมระบบ code map, สถานะ mock/จริง, วิธีรัน/deploy, known issues และ prompt รับช่วงต่อ

## รันในเครื่อง

```powershell
npm ci
npm run dev
```

เปิด http://127.0.0.1:3000/home
ระบบคำขอ: http://127.0.0.1:3000/requestment/login

## ตรวจงาน

```powershell
npm run lint
npm run build
```

`npm test` เรียก build เท่านั้น ยังไม่มี automated unit/E2E suite

## เส้นทางหลัก

- `/home`: เลือก Personal / Business
- `/home/personal`: Archive, TaskHub, EV Power, ข้อมูลการรับบริจาค, ไทยช่วยไทย
- `/home/business`: ระบบคำขอ และ Requirement & Acceptance
- `/project-map.html`: เปิดจากปุ่ม project map ฝั่งซ้ายของ Personal
- `/donation-information.html`: รายงาน HTML ที่ผู้ใช้ส่ง
- `/requestment/*`: Dashboard, Login, Requests, My Requests, Timeline, Reports, Notifications, Users, Settings
- URL request-center เก่ามี permanent redirects ตาม next.config.ts

## สถานะระบบ

Hub และ static HTML เปิดใช้งานได้ ระบบคำขอยังอ่าน mock arrays และ submit/update เป็นการจำลอง
Timeline persist เฉพาะ browser ผ่าน localStorage key `timeline_projects`
Login เป็น client-side mock ไม่ใช่ server authentication; email ยังเป็น template/stub ไม่ได้ส่งจริง
SQL ใน database/schema.sql เป็นฐานสำหรับ PostgreSQL/Supabase ยังไม่เชื่อม runtime
Phase 1 เป็น email-only ไม่เพิ่ม n8n หรือ LINE OA จนกว่าจะมีคำสั่งใหม่

อ่าน [Architecture](docs/handoff/ARCHITECTURE.md), [Operations](docs/handoff/OPERATIONS.md) และ [Backlog](docs/handoff/BACKLOG.md) ก่อนรับช่วงพัฒนาต่อ
