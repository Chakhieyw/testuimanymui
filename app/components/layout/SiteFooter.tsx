/**
 * Footer ท้ายหน้า: ข้อความลิขสิทธิ์ + ลิงก์ทางลัดในหน้า
 *
 * ลิงก์ทั้งหมดเป็น anchor ธรรมดา (ไม่ใช้ next/link) เพราะชี้ไปยัง
 * id ในหน้าเดียวกันหรือ mailto: ไม่ใช่ route ใหม่
 */
const links = [
  { label: "Viewer", href: "#viewer" }, // การ์ด 3D อยู่ที่ id="viewer"
  { label: "Overview", href: "#practice-overview" }, // หัวข้อ stats
  { label: "Contact", href: "mailto:hello@odontolab.app" },
];

/**
 * @returns footer ที่แยกเป็น 2 คอลัมน์บนจอกว้าง และซ้อนกันบนมือถือ
 */
export default function SiteFooter() {
  return (
    <footer className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row">
      <span>© 2026 OdontoLab — Built with Next.js, MUI and React Three Fiber.</span>
      <div className="flex gap-5">
        {/* วนสร้างลิงก์จาก array ด้านบน — เพิ่ม/ลบเมนูได้ที่จุดเดียว */}
        {links.map((link) => (
          <a
            key={link.label}
            className="transition-colors hover:text-slate-300"
            href={link.href}
          >
            {link.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
