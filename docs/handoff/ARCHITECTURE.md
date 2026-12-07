# โครงสร้างและข้อมูล

## Stack

Next.js App Router + React + TypeScript + Tailwind v4
UI components เป็น source ใน `src/components/ui` แบบ shadcn/ui-style; icons ใช้ Lucide; charts ใช้ Recharts
เส้นทาง import `@/` ชี้ `src/`
ไม่มี external state library หรือ DB/email SDK ที่เชื่อมระบบจริง

ค่าที่อ่านจาก package-lock ในวันที่ส่งมอบ:
Next 16.4.6, React/React DOM 19.2.4, Tailwind 4.2.4, TypeScript 6.0.3, Recharts 3.8.1, Lucide 0.555.0
package.json ใช้ semver ranges บางตัว ให้ใช้ `npm ci` เพื่อยึด lockfile
เครื่องที่ตรวจ: Node 24.14.1, npm 11.11.0; Vercel settings เดิมเลือก Node 24.x

## Code map

| ไฟล์/โฟลเดอร์ | ความรับผิดชอบ |
| --- | --- |
| src/app/layout.tsx | metadata, viewport, globals และ AppFrame |
| src/app/page.tsx | root redirect ไป /home |
| src/app/home/page.tsx | hub หลัก |
| src/app/home/[group]/page.tsx | validate personal/business, generateStaticParams |
| src/components/hub/project-hub.tsx | รายการโปรเจกต์ทั้งหมด กลุ่ม ลำดับ link และปุ่ม project map |
| src/components/hub/project-hub.module.css | hub layout/สี/typography/mobile |
| src/components/brand/brand-wordmark.tsx | ttdLab wordmark |
| src/app/globals.css | tokens, font, พื้นหลัง brand-orbit-surface |
| src/components/operation/app-frame.tsx | layout ระบบคำขอ, sidebar/mobile nav, แยก hub/login |
| src/components/operation/language-provider.tsx | translations และ persisted language |
| src/components/operation/request-dashboard.tsx | Dashboard metrics/cards |
| src/components/operation/request-form.tsx | UI submit จำลอง |
| src/components/operation/status-update-form.tsx | preview status และข้อความ email |
| src/components/operation/task-list.tsx | desktop table/mobile cards |
| src/components/operation/report-dashboard.tsx | filters/charts/CSV |
| src/lib/operation/types.ts | TypeScript models ของ request center |
| src/lib/operation/mock-data.ts | mock users/tasks/comments/history/email และวันธุรกิจจำลอง |
| src/lib/operation/metrics.ts | date/timing/filter/group/count/CSV |
| src/lib/operation/email.ts | template builder และ send stub |
| src/app/requestment/timeline/page.tsx | Timeline dashboard, filter/sort/modal state |
| src/components/timeline/* | list/card/phases/filters/stats/modals |
| src/hooks/useTimelineProjects.ts | localStorage CRUD |
| src/types/timeline.ts | models/status/progress/health/date helpers |
| database/schema.sql | SQL schema, indexes, seed admin profile |
| scripts/generate-build-info.mjs | generate เวอร์ชันก่อน dev/build |
| src/generated/build-info.ts | generated fallback ที่ track ใน Git |
| public/project-map.html | static project inventory ที่ผู้ใช้ส่ง |
| public/donation-information.html | static hospital report ที่ผู้ใช้ส่ง |

## Canonical routes

| Route | หน้าที่ |
| --- | --- |
| /home | เลือกกลุ่ม |
| /home/personal | รายการส่วนตัว |
| /home/business | รายการธุรกิจ |
| /requestment | redirect ไป /requestment/dashboard |
| /requestment/login | mock admin login |
| /requestment/dashboard | dashboard |
| /requestment/requests | all requests |
| /requestment/requests/new | create request |
| /requestment/requests/[ticketId] | task detail |
| /requestment/requests/[ticketId]/update | update status |
| /requestment/my-requests | requester list (mock email filter) |
| /requestment/timeline | projects/phases |
| /requestment/reports | reports |
| /requestment/notifications | mock notification log |
| /requestment/users | mock users view |
| /requestment/settings | settings UI |
| /project-map.html | HTML asset ตรงจาก public |
| /donation-information.html | HTML asset ตรงจาก public |
| /manifest.webmanifest | PWA manifest |

`next.config.ts` ทำ permanent redirect จาก /dashboard และ /request ไป /requestment/dashboard
/login, /my-requests, /notifications, /reports, /settings, /timeline, /users ไป counterpart ใต้ /requestment
/requests/:path* เก็บ suffix และส่งเข้า /requestment/requests/:path*
ห้ามลบ legacy redirects โดยไม่ประเมิน bookmark/email links เก่า

## Data flow

Hub: static config -> server component -> anchor ไป internal/external URL
Request center: mock-data.ts -> metrics/pages -> UI; การ submit อยู่ใน client state ไม่ได้เขียนกลับ dataset
Timeline: localStorage -> hydration -> normalize -> state -> useEffect persist
Email: previewTask -> buildTaskEmailTemplate -> local result state; ไม่ได้ส่งออก network
Reports: mock dataset -> filterTasks -> counts/charts/tables -> buildCsv -> browser download

## Browser storage

| Key | ค่า/ผลกระทบ |
| --- | --- |
| timeline_projects | Project[]; ข้อมูลจริงของผู้ใช้เฉพาะ browser/origin |
| tikkie-ops-session | mock admin email/role/loginAt; ไม่ใช่สิทธิ์จาก server |
| tikkie-ops-language | th หรือ en; initial fallback en |

เปลี่ยน path ใน origin เดิมไม่ทำให้ localStorage หาย แต่เปลี่ยน hostname/browser/device จะเห็นคนละข้อมูล
useTimelineProjects เริ่ม seed ว่าง และกรอง id ที่ขึ้นต้น project-seed-
หาก JSON เสีย readProjects จะ reset กลับว่าง นี่เป็นความเสี่ยงที่ต้องปรับก่อนรองรับข้อมูลสำคัญ
ห้ามเรียก clear/removeItem/reset โดยไม่มีการสำรองและขอบเขตที่ผู้ใช้ยืนยัน

## SQL

ตาราง users, tasks, task_comments, task_status_history, email_notifications, settings
FK task ย่อยใช้ cascade; assignee/user reference บางจุดใช้ set null
settings.setting_value เป็น JSONB
มี constraints ของ role/status/priority/email_type และ indexes ตาม task/status/deadline
SQL seed admin เป็น profile เท่านั้น ไม่ได้สร้าง auth account หรือ password
ยังไม่มี Timeline tables, RLS, ticket sequence, updated_at trigger, notification retry/idempotency หรือ schema migration tracking

UI ใช้ camelCase แต่ SQL ใช้ snake_case ต้องมี mapper ที่ชัดเมื่อเชื่อม DB
อย่าใช้ SQL destructive reset หรือ import mock ทับข้อมูลจริง

## Timeline contract

Project: id, name, description, startDate, team, teamMembers, externalLinks, phases, createdAt
team: dev/design/data/other
Phase: id, name, description, startDate, deadline, progress 0-100, status, optional externalLink
status: done/delayed_done/active/delayed_active/pending
สีมาตรฐานอยู่ใน src/types/timeline.ts
progress รวมเป็นค่าเฉลี่ย phase เท่ากัน ไม่ถ่วงน้ำหนัก
status ที่บันทึกไว้มีลำดับความสำคัญเหนือ auto-detection; ไม่มี background scheduler เปลี่ยนทุกวัน
ไม่มี completion timestamp ใน phase จึงคำนวณความล่าช้าตอนปิดงานแบบแม่นยำไม่ได้

## Assets และขอบเขตข้อมูล

Static HTML สองไฟล์มี CSS/JS/data ของตัวเอง ไม่ได้รับ AppFrame หรือ LanguageProvider
Project Map เป็น snapshot ที่มีชื่อ repo และ local folder paths ไม่ใช่ source ของโปรเจกต์เหล่านั้น
รายงานโรงพยาบาลเป็นข้อมูลวิเคราะห์ ไม่ใช่ระบบรับเงินหรือเชื่อมธนาคาร
ตรวจ secrets/ข้อมูลภายในก่อนแทนไฟล์หรือเพิ่ม public asset ครั้งถัดไป
