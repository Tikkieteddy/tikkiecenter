# รัน ดูแล และเผยแพร่

## Local setup (Windows PowerShell)

ตำแหน่ง checkout ที่ตรวจวันที่ส่งมอบ:
`C:\Users\TIKKIE\Documents\New project\tikkiecenter`
โฟลเดอร์ worktree เก่าชื่อ .tikkiecenter-project-timeline ไม่ใช่ตำแหน่งปัจจุบัน

```powershell
git clone https://github.com/Tikkieteddy/tikkiecenter.git
Set-Location tikkiecenter
npm ci
npm run dev
```

เปิด http://127.0.0.1:3000/home
ถ้าพอร์ตถูกใช้: `npm run dev -- --port 3001`
ระบบคำขอเริ่มที่ /requestment/login
ไม่จำเป็นต้องมี production secrets เพื่อ build mock UI

```powershell
npm run lint
npm run build
npm run start -- --port 3001
```

npm test ปัจจุบันเรียก build เท่านั้น ไม่มี unit/E2E suite
scripts/start-tikkie-dev.ps1 ผูก path Node แบบ Windows ให้ใช้ npm scripts เป็นหลักบนเครื่องอื่น

## Environment inventory

.env.example เป็น template ห้ามใส่ค่าจริงในเอกสาร

| ตัวแปร | วัตถุประสงค์ที่เตรียมไว้ | สถานะ |
| --- | --- | --- |
| DATABASE_URL | Postgres connection | ยังไม่มี runtime DB adapter |
| NEXT_PUBLIC_TASK_DETAIL_BASE_URL | origin ของ task link | placeholder; ต้องตรวจการใช้งานเมื่อ implement |
| EMAIL_PROVIDER | smtp/sendgrid/resend | ยังไม่เชื่อม provider |
| EMAIL_FROM | sender | ยังไม่เชื่อม provider |
| RESEND_API_KEY | Resend | ไม่ได้ implement |
| SENDGRID_API_KEY | SendGrid | ไม่ได้ implement |
| OPERATION_SMTP_HOST/PORT/USER/PASS | SMTP | ไม่ได้ implement |
| BUILD_ROUND | daily build round | build script อ่านจริง |

Settings UI ไม่ใช่แหล่งบันทึก environment จริง มีค่า demo และชื่อ TASK_DETAIL_BASE_URL ซึ่งไม่ตรงกับ template ทั้งหมด
อย่าใส่ service-role key, email secret หรือ password ใน NEXT_PUBLIC_*
ห้าม dump .env, .vercel auth, token หรือ full credentials ใน log/prompt
ถ้าต้องใช้ production environment ให้ดึงผ่านบัญชีที่ได้รับสิทธิ์ และเก็บใน ignored .env*.local/.vercel

## Vercel target ที่ใช้งานเดิม

- Project: tikkiecenter
- Team slug: tikkieteddys-projects
- Project ID: prj_S9e3G2ZTuVipR46V2eLSlBNV0MdT
- Team ID: team_v1azUprOSNNCgFrL6nszbGj8
- Domain: https://tikkiecenter.vercel.app
- Git branch ที่ผู้ดูแลส่งงาน: master
- ต้องตรวจ production branch จริงก่อนตั้ง auto-deploy เพราะประวัติ push master เคยเกิด Preview และ deploy production ด้วย CLI แยก
- ID ไม่ใช่ secret แต่สิทธิ์บัญชี/CLI ต้องรับจากเจ้าของงาน ไม่สร้างหรือย้าย target เอง

```powershell
npx vercel link --yes --project tikkiecenter --scope tikkieteddys-projects
npx vercel inspect https://tikkiecenter.vercel.app
```

ตรวจ diff, build และ target ก่อน release แล้วจึง commit/push ตาม branch workflow ที่ตกลง
สาขางานใหม่แนะนำ codex/... หรือชื่อที่เจ้าของงานกำหนด ห้าม force-push/rewrite history

```powershell
npx vercel deploy --yes --prod
npx vercel inspect <deployment-url>
```

READY และ alias domain ถูกต้องแล้วจึงตรวจ production URL
การได้ URL ระหว่าง Building/Queued ยังไม่ใช่สำเร็จ
อย่าส่ง deployment ซ้ำเพียงเพราะรอคิว อย่ายกเลิก build ของโปรเจกต์อื่น
Vercel build output บางครั้งใช้ Git history ไม่ครบ จึงได้ BUILD_ROUND ต่างจาก local; ถ้าต้อง unique ต่อวันให้ CI ส่ง BUILD_ROUND จาก counter กลาง
Version date ใช้เวลาที่ build จริง ไม่ควรแก้ตามวันที่ที่พิมพ์ในเอกสาร

## Version policy

package.json เป็น source of truth; lockfile ต้องเปลี่ยนตาม
major = breaking; minor = feature compatible; patch = fix/small improvement
`npm run version:patch`, `npm run version:minor`, `npm run version:major`
ไม่ bump ทุกครั้งที่รัน build; งานเอกสารล้วนไม่ต้อง bump/deploy
predev/prebuild เรียก scripts/generate-build-info.mjs สร้าง src/generated/build-info.ts
full: V.MAJOR.MINOR.PATCH+YYYYMMDD.ROUND; หน้าปกติแสดง V.MAJOR; tooltip เมื่อ hover/focus
วัน/ปีใช้ Asia/Bangkok; ช่วงลิขสิทธิ์เริ่ม 2026 และเพิ่มปีปัจจุบันหลังข้ามปี
fallback buildInfo ใน repo ล่าสุดคือ V.1.6.8+20261120.1 ไม่ใช่หลักฐาน live version ณ วันที่ส่งมอบ

ความต่างที่ยังไม่ได้แก้:
- VersionFooter ใน source ยังพิมพ์ TikkieTeddie Lab
- มาตรฐานส่วนตัวล่าสุดใน skill web-version-automation ระบุ ttdLab, ซ่อน footer ใน iframe และรายละเอียด style 12px
- static project-map มี footer ของไฟล์เอง
ให้แยก migration นี้เป็นงานใหม่ ไม่แก้ทุกเว็บหรือทุกไฟล์โดยอัตโนมัติ
ถ้าผู้ใช้ขอเปลี่ยนมาตรฐาน version/footer ให้ถามว่าทุกเว็บในระบบหรือเฉพาะเว็บนี้

## Backups / rollback

- Source/HTML assets: Git commit ก่อนแทนไฟล์
- Timeline: export localStorage.timeline_projects เป็น JSON จาก browser ของเจ้าของข้อมูล สำรองแต่ละ origin/device ก่อน migration
- ไม่ใช้ sample JSON ทับ storage จริง
- ถ้ามี DB ในอนาคต: backup + migration reversible + ทดสอบ restore ก่อน production
- ถ้าต้อง rollback: ตรวจ deployment เดิมที่ READY และ commit ที่ตรงกันก่อน
- `npx vercel rollback <deployment-url>` ต้องทำภายใต้ขอบเขตที่เจ้าของงานอนุมัติ
- rollback ของ Vercel อาจเปลี่ยน auto-assignment workflow ให้ตรวจ docs/สถานะในบัญชีก่อน release ครั้งถัดไป

## Troubleshooting

- route เก่าติด cache: หยุด preview ที่ใช้ .next แล้วล้างเฉพาะ generated .next ของ repo นี้ ตรวจ absolute path ก่อนลบ จากนั้น build ใหม่
- port ชน: ใช้พอร์ตอื่น ห้าม kill node ทุก process
- cache/root: next.config.ts ตั้ง turbopack.root = process.cwd() ต้องรันจาก repo root
- next-env.d.ts และ generated build-info อาจเปลี่ยนหลัง build ดู diff ก่อน commit อย่ารวม unrelated generated churn
- GitHub push ค้าง: ตรวจ credential manager และ network; ห้ามใส่ token ลง remote URL; ยืนยัน remote ref หลังสำเร็จ
- build ผ่านแต่ task ไม่บันทึก/email ไม่ส่ง: เป็นข้อจำกัด mock ปัจจุบัน ดู BACKLOG ไม่ใช่ปัญหา Vercel อย่างเดียว
- ลิงก์ report/map เป็น 404: ตรวจไฟล์ใน public และชื่อ href case/path ตรงกัน
