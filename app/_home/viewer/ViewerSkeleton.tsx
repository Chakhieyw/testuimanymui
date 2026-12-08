/**
 * Placeholder ระหว่างรอ JavaScript ของ viewer โหลดเสร็จ
 *
 * ใช้คลาส `.viewer-skeleton` (ใน globals.css) ซึ่งเป็นแถบสีจาง
 * ไหลผ่านซ้าย→ขวา เพื่อบอกผู้ใช้ว่ายังมีอะไรกำลังมา
 * ขนาด h-[520px] ใกล้เคียงกับการ์ดจริง ลดการกระโดดของ layout
 */
export default function ViewerSkeleton() {
  return (
    <div
      aria-hidden
      className="viewer-skeleton h-[520px] w-full rounded-3xl border border-white/10"
    />
  );
}
