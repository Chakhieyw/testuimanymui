/**
 * ค่าคงที่ทั้งหมดของ 3D viewer รวมไว้ที่เดียว
 *
 * ถ้าต้องเปลี่ยนโมเดล / กล้อง / วัสดุ / ความเร็วหมุน
 * แก้ที่ไฟล์นี้ไฟล์เดียว ไม่ต้องไล่หาใน component
 */

/** ข้อมูลไฟล์โมเดล — ตัวเลข vertex/face เป็นค่าจริงที่อ่านจากไฟล์ OBJ */
export const MODEL = {
  /** path ที่ browser เรียกได้ (ไฟล์อยู่ใน public/models) */
  url: "/models/teeth.obj",
  format: "OBJ",
  fileName: "teeth.obj",
  title: "Teeth scan · upper arch",
  vertices: "11,244",
  faces: "11,152",
} as const;

/** ตำแหน่งกล้องเริ่มต้น (มุมมอง 3/4) และองศารับภาพ (fov) */
export const CAMERA: { position: [number, number, number]; fov: number } = {
  position: [1.4, 1.1, 2.1],
  fov: 45,
};

/** ขีดจำกัดและ "ความรู้สึก" ของการหมุน/ซูม */
export const ORBIT = {
  autoRotateSpeed: 1.1, // ความเร็วตอนหมุนอัตโนมัติ
  dampingFactor: 0.08, // ยิ่งน้อยยิ่งหยุดช้า (นุ่มนวล)
  minDistance: 1.2, // ซูมเข้าได้ใกล้สุด
  maxDistance: 8, // ซูมออกได้ไกลสุด
} as const;

/** วัสดุผิวฟันแบบเคลือบเงา (MeshPhysicalMaterial) */
export const MATERIAL = {
  color: "#e8f7f3",
  roughness: 0.28, // ความหยาบผิว (ต่ำ = เงา)
  metalness: 0.04,
  clearcoat: 0.6, // ชั้นเคลือบเงาด้านบน เหมือนน้ำลาย/เคลือบฟัน
  clearcoatRoughness: 0.22,
} as const;
