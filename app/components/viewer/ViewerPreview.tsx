"use client";

/**
 * จุดเชื่อมเดียวของ 3D viewer กับหน้าอื่น
 *
 * ทำไมต้องแยกไฟล์นี้
 * - WebGL ทำงานได้เฉพาะในเบราว์เซอร์ จึงต้องโหลด viewer แบบ client-only
 *   ด้วย `ssr: false`
 * - `next/dynamic` จะแยก viewer เป็นไฟล์ JS อีกก้อน (code-split)
 *   หน้าแรกจึงโหลดเร็ว ไม่ต้องแบก three.js ตอนเปิดหน้า
 * - ระหว่างรอ chunk โหลด จะเห็น <ViewerSkeleton /> แทน
 *
 * Component อื่นแค่ import <ViewerPreview /> แล้ววางในหน้าได้เลย
 * ไม่ต้องรู้ว่าข้างในเป็น three.js
 */
import dynamic from "next/dynamic";
import ViewerSkeleton from "./ViewerSkeleton";

const ObjViewer = dynamic(() => import("./ObjViewer"), {
  ssr: false, // ห้ามเรนเดอร์ฝั่ง server (ไม่มี WebGL)
  loading: () => <ViewerSkeleton />, // แสดงระหว่างดาวน์โหลด chunk
});

/**
 * @returns การ์ด viewer พร้อม id="viewer" สำหรับให้ปุ่ม/link เลื่อนมาหา
 */
export default function ViewerPreview() {
  return (
    /* scroll-mt-24 = เว้นระยะด้านบนเมื่อ scrollIntoView
       เพื่อไม่ให้ sticky header ทับหัวการ์ด */
    <div id="viewer" className="scroll-mt-24">
      <ObjViewer />
    </div>
  );
}
