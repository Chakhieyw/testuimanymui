/**
 * Footer ท้ายหน้า: ข้อความลิขสิทธิ์ + ลิงก์ทางลัด
 *
 * ปัญหาเดิม: ลิงก์ #viewer และ #practice-overview มีอยู่แค่บนหน้า "/"
 * แต่ footer ถูกใช้ใน /home, /admin, /orderlist ด้วย กดแล้วจึงไม่ไปไหน
 *
 * วิธีแก้: ให้ผู้เรียกส่ง `links` มาเองตาม anchor ที่หน้านั้นมีจริง
 * ถ้าไม่ส่งมา ใช้ชุด "ลิงก์ข้ามหน้า" ที่ทุกหน้าเข้าถึงได้
 */
import Link from "next/link";

type FooterLink = {
  label: string;
  href: string;
};

/** ลิงก์เริ่มต้น — ใช้เมื่อหน้านั้นไม่ได้กำหนด anchor ของตัวเอง */
const defaultLinks: FooterLink[] = [
  { label: "Overview", href: "/" },
  { label: "Scans", href: "/scans" },
  { label: "Contact", href: "mailto:hello@odontolab.app" },
];

/**
 * @param links รายการลิงก์ที่ต้องการ (ไม่ส่ง = ใช้ defaultLinks)
 * @returns footer ที่แยกเป็น 2 คอลัมน์บนจอกว้าง และซ้อนกันบนมือถือ
 */
export default function SiteFooter({ links = defaultLinks }: { links?: FooterLink[] }) {
  return (
    <footer className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row">
      <span>© 2026 OdontoLab — Built with Next.js, MUI and React Three Fiber.</span>
      <div className="flex gap-5">
        {/* anchor ในหน้าเดียวกันใช้ <a>, ลิงก์ข้ามหน้า/mailto ใช้ next/link */}
        {links.map((link) =>
          link.href.startsWith("#") || link.href.startsWith("mailto:") ? (
            <a
              key={link.label}
              className="transition-colors hover:text-slate-300"
              href={link.href}
            >
              {link.label}
            </a>
          ) : (
            <Link
              key={link.label}
              className="transition-colors hover:text-slate-300"
              href={link.href}
            >
              {link.label}
            </Link>
          ),
        )}
      </div>
    </footer>
  );
}