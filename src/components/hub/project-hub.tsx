import Link from "next/link";
import { Archive, ArrowLeft, ArrowRight, ArrowUpRight, BatteryCharging, BriefcaseBusiness, Calculator, ClipboardList, FolderTree, GraduationCap, HeartHandshake, Newspaper, Presentation, ListChecks, Sparkles, UserRound } from "lucide-react";
import { BrandWordmark } from "@/components/brand/brand-wordmark";
import { VersionFooter } from "@/components/version-footer";
import styles from "./project-hub.module.css";

export type Group = "personal" | "business" | "class";
export const groups: Record<Group, { name: string; description: string; icon: typeof UserRound }> = {
  personal: { name: "Personal", description: "เครื่องมือและโปรเจกต์ส่วนตัว", icon: UserRound },
  business: { name: "Business", description: "ระบบจัดการงานและโปรเจกต์ธุรกิจ", icon: BriefcaseBusiness },
  class: { name: "Class", description: "บทเรียน คอร์ส และสื่อการเรียนรู้", icon: GraduationCap },
};
const projects: { group: Group; title: string; label: string; description: string; href: string; icon: typeof UserRound }[] = [
  { group: "personal", title: "ttdLab Archive", label: "Archive", description: "เข้าใช้งานเว็บ Archive ของ ttdLab", href: "https://archive.ttdlab.workers.dev/", icon: Archive },
  {
    group: "personal",
    title: "TaskHub",
    label: "PDCA",
    description: "จัดการงานแบบ PDCA แก้ได้ในตารางเดียว คำนวณความคืบหน้าให้อัตโนมัติ แตกงานเป็นรายการย่อย มอบหมายข้ามทีมได้ และเตือนงานใกล้กำหนดส่ง",
    href: "https://taskhub.ttdlab.workers.dev/",
    icon: ListChecks,
  },
  { group: "personal", title: "EV Charge Daily Calculator", label: "EV Power", description: "คำนวณค่าชาร์จรถ EV รายวัน รายสัปดาห์ รายเดือน และประมาณการล่วงหน้า", href: "https://evpower-beta.vercel.app/", icon: BatteryCharging },
  { group: "business", title: "ระบบติดตามคำขอภายใน", label: "Tikkie Center", description: "ส่งงาน ติดตามสถานะ ดูบันทึกอีเมล และรายงาน", href: "/requestment/login", icon: ClipboardList },
  { group: "business", title: "Requirement & Acceptance Management System", label: "Model Web Mock", description: "จัดการบรีฟ มอบหมายงาน ติดตาม UAT และตรวจรับงาน", href: "https://model-web-mock.vercel.app/", icon: ListChecks },
  { group: "personal", title: "ข้อมูลการรับบริจาค", label: "Donation Information", description: "ข้อมูลวิเคราะห์โรงพยาบาลห่างไกล ความยากจน และความเพียงพอของงบประมาณ", href: "/donation-information.html", icon: HeartHandshake },
  { group: "personal", title: "คำนวณไทยช่วยไทย 60/40", label: "Thai Help Calculator", description: "คำนวณส่วนที่รัฐช่วย ค่าใช้จ่ายของเรา และสิทธิคงเหลือวันนี้", href: "https://thai-help-calculator.vercel.app", icon: Calculator },
  { group: "class", title: "การใช้ AI กับงานข่าวออนไลน์", label: "AI for Online News", description: "สไลด์สอนการใช้ AI ในงานข่าวออนไลน์ ตั้งแต่เครื่องมือ การตรวจสอบ จริยธรรม และตัวอย่างการใช้งานจริง", href: "/ai-for-journalists", icon: Newspaper },
  { group: "class", title: "AI Journalism 2026", label: "AI-Powered Newsroom", description: "สไลด์อินเทอร์แอคทีฟสำหรับ workshop ห้องข่าวยุค AI การตรวจสอบภาพและข้อมูล และการใช้ AI อย่างรับผิดชอบ", href: "/ai-journalism-gg", icon: Presentation },
];

export function ProjectHub({ group }: { group?: Group }) {
  const selected = group ? groups[group] : null;
  const visibleProjects = projects.filter((project) => project.group === group);
  return (
    <main className={`brand-orbit-surface ${styles.surface}`}>
      <div className={styles.shell}>
        <header className={styles.header}>
          <Link href="/home" aria-label="ttdLab Home"><BrandWordmark size="lg" /></Link>
        </header>
        <section className={styles.content}>
          <div className={styles.heading}>
            {group ? <Link href="/home" className={styles.back}><ArrowLeft size={16} aria-hidden="true" /> ทุกโปรเจกต์</Link> : <span className={styles.introBadge}><Sparkles size={14} aria-hidden="true" /> ศูนย์รวมโปรเจกต์ของติ๊ก</span>}
            <h1>{selected?.name ?? "Tikkie Center"}</h1>
            <p className={styles.subtitle}>{selected?.description ?? "หน้าเดียวสำหรับเข้าใช้งานทุกโปรเจกต์สำคัญ เลือกกลุ่มที่ต้องการ แล้วไปต่อได้ทันที"}</p>
            {group === "personal" ? (
              <a href="/project-map.html" className={styles.mapLink}>
                <FolderTree size={20} aria-hidden="true" />
                <span>project map</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ) : null}
          </div>
          {!group ? (
            <div className={styles.categories}>
              {(Object.keys(groups) as Group[]).map((key) => {
                const item = groups[key];
                const Icon = item.icon;
                return (
                  <Link key={key} href={`/home/${key}`} className={`${styles.category} ${styles[key]}`}>
                    <span className={styles.categoryIcon}><Icon size={30} strokeWidth={1.6} aria-hidden="true" /></span>
                    <h2>{item.name}</h2><p>{item.description}</p>
                    <span className={styles.count}>{projects.filter((project) => project.group === key).length} โปรเจกต์ <ArrowRight size={16} aria-hidden="true" /></span>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className={styles.groupContent}>
              {visibleProjects.length === 0 ? <p className={styles.empty}>ยังไม่มีโปรเจกต์ในกลุ่มนี้</p> : null}
              <ul className={styles.projects}>
                {visibleProjects.map((project) => {
                  const Icon = project.icon;
                  return (
                    <li key={project.href}>
                      <a href={project.href} className={`${styles.project} ${styles[group]}`}>
                        <span className={styles.projectIcon}><Icon size={24} strokeWidth={1.7} aria-hidden="true" /></span>
                        <div className={styles.projectCopy}>
                          <span className={styles.eyebrow}>{project.label}</span><h2>{project.title}</h2><p>{project.description}</p>
                        </div>
                        <span className={styles.open}><span className={styles.openLabel}>Open</span><ArrowUpRight size={16} aria-hidden="true" /></span>
                      </a>
                    </li>
                  );
                })}
              </ul>
              <p className={styles.total}>{visibleProjects.length} โปรเจกต์ใน {selected?.name}</p>
            </div>
          )}
        </section>
        <VersionFooter variant="dark" className="py-5" />
      </div>
    </main>
  );
}
