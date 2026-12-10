import type { Metadata } from "next";
import { LockKeyhole } from "lucide-react";
import { BrandWordmark } from "@/components/brand/brand-wordmark";
import { VersionFooter } from "@/components/version-footer";
import { isHubAuthConfigured, safeNextPath } from "@/lib/hub-auth";
import styles from "./hub-login.module.css";

export const metadata: Metadata = { title: "เข้าสู่ระบบ | Tikkie Center", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function HubLoginPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const params = await searchParams;
  const next = safeNextPath(params.next);
  const configured = isHubAuthConfigured();

  return (
    <main className={`brand-orbit-surface ${styles.surface}`}>
      <div className={styles.shell}>
        <header className={styles.header}><BrandWordmark size="lg" /></header>
        <section className={styles.content}>
          <form method="post" action="/api/hub-login" className={styles.card}>
            <span className={styles.icon}><LockKeyhole size={26} strokeWidth={1.7} aria-hidden="true" /></span>
            <h1>Tikkie Center</h1>
            <p className={styles.lead}>เข้าสู่ระบบเพื่อดูโปรเจกต์ทั้งหมด</p>
            {!configured ? <p className={styles.error} role="alert">ยังไม่ได้ตั้งค่าบัญชีเข้าใช้งานบน server</p> : null}
            {params.error ? <p className={styles.error} role="alert">ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง</p> : null}
            <input type="hidden" name="next" value={next} />
            <label className={styles.field}>
              <span>ชื่อผู้ใช้</span>
              <input name="username" autoComplete="username" required autoFocus />
            </label>
            <label className={styles.field}>
              <span>รหัสผ่าน</span>
              <input name="password" type="password" autoComplete="current-password" required />
            </label>
            <button type="submit" className={styles.submit}>เข้าสู่ระบบ</button>
          </form>
        </section>
        <VersionFooter variant="dark" className="py-5" />
      </div>
    </main>
  );
}
