/**
 * พื้นหลังตกแต่งของทั้งหน้า (ไม่ใช่เนื้อหา ไม่รับการคลิก)
 *
 * ประกอบด้วย 4 ชั้น จากหลังไปหน้า
 * 1. grid-overlay  — เส้นตาราง blueprint จาง ๆ
 * 2. ambient-teal  — แสงฟุ้งเขียวกลางจอด้านบน
 * 3. ambient-violet— แสงฟุ้งม่วงด้านซ้าย
 * 4. ambient-teal  — แสงเขียวด้านขวา (จางกว่า)
 *
 * คลาสทั้งหมดอยู่ใน `app/globals.css`
 * `fixed inset-0 -z-10` = ตรึงเต็มจอและอยู่หลังเนื้อหาทุกชั้น
 */
export default function AmbientBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="grid-overlay absolute inset-0" />
      <div className="ambient-teal absolute -top-64 left-1/2 h-[640px] w-[900px] -translate-x-1/2 blur-3xl" />
      <div className="ambient-violet absolute -left-40 top-1/4 h-[520px] w-[520px] blur-3xl" />
      <div className="ambient-teal absolute -right-32 top-1/2 h-[460px] w-[460px] opacity-60 blur-3xl" />
    </div>
  );
}
