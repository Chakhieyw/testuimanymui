/**
 * ข้อมูลตัวอย่าง (mock data) ของคำสั่งซื้อ
 *
 * แยกออกมาจาก component เพื่อให้เวลาต่อ API จริงแก้แค่ไฟล์นี้
 * - `orders` = รายการคำสั่งซื้อ 1 แถวต่อ 1 ออเดอร์
 * - `orderStatusStyles` = สีของ chip ตามสถานะ
 * - `formatDate` = แปลงวันที่เป็นข้อความแบบอ่านง่าย
 */
import { alpha } from "@mui/material/styles";
import { color } from "../theme/tokens";

/** สถานะที่เป็นไปได้ของ 1 ออเดอร์ */
export type OrderStatus = "Paid" | "Processing" | "Delivered" | "Refunded";

/** รายการ 1 บรรทัดในออเดอร์ */
export type OrderItem = {
  /** รหัสสินค้า (ตรงกับ products.ts) */
  productId: string;
  /** ชื่อสินค้าตอนสั่ง (เก็บไว้เพราะชื่ออาจถูกแก้ทีหลัง) */
  name: string;
  /** ราคาต่อหน่วยตอนสั่ง (USD) */
  price: number;
  quantity: number;
};

/** รูปร่างของข้อมูล 1 ออเดอร์ */
export type Order = {
  id: string;
  /** รหัสผู้ใช้ที่สั่ง (ตรงกับ user.tsx) */
  userId: string;
  /** วันที่สั่ง (ISO) */
  placedAt: string;
  status: OrderStatus;
  items: OrderItem[];
  /** ส่วนลด (USD) — 0 = ไม่มี */
  discount: number;
};

/** คำนวณยอดรวมของออเดอร์ (หลังหักส่วนลด) */
export const orderTotal = (order: Order) =>
  order.items.reduce((sum, item) => sum + item.price * item.quantity, 0) -
  order.discount;

/** จำนวนชิ้นรวมของออเดอร์ */
export const orderUnits = (order: Order) =>
  order.items.reduce((sum, item) => sum + item.quantity, 0);

/** แปลงวันที่ ISO -> "8 Dec 2026" */
export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

/** ตัวอย่างคำสั่งซื้อ 6 รายการ (ของ U-001 .. U-004) */
export const orders: Order[] = [
  {
    id: "OD-2041",
    userId: "U-001",
    placedAt: "2026-12-06",
    status: "Delivered",
    items: [
      { productId: "P-101", name: "Adult Upper Arch — Healthy", price: 29, quantity: 1 },
      { productId: "P-102", name: "Adult Lower Arch — Healthy", price: 29, quantity: 1 },
    ],
    discount: 0,
  },
  {
    id: "OD-2040",
    userId: "U-001",
    placedAt: "2026-12-04",
    status: "Paid",
    items: [
      { productId: "P-202", name: "All-on-4 Implant Bridge", price: 79, quantity: 1 },
    ],
    discount: 10,
  },
  {
    id: "OD-2038",
    userId: "U-002",
    placedAt: "2026-11-30",
    status: "Processing",
    items: [
      { productId: "P-301", name: "Crowding Case — Before / After", price: 49, quantity: 2 },
    ],
    discount: 0,
  },
  {
    id: "OD-2035",
    userId: "U-003",
    placedAt: "2026-11-24",
    status: "Delivered",
    items: [
      { productId: "P-401", name: "Caries Classification Kit", price: 25, quantity: 3 },
      { productId: "P-402", name: "Tooth Preparation Practice Set", price: 45, quantity: 1 },
    ],
    discount: 15,
  },
  {
    id: "OD-2031",
    userId: "U-004",
    placedAt: "2026-11-18",
    status: "Refunded",
    items: [
      { productId: "P-103", name: "Full Jaw Articulated Set", price: 59, quantity: 1 },
    ],
    discount: 0,
  },
  {
    id: "OD-2027",
    userId: "U-002",
    placedAt: "2026-11-11",
    status: "Delivered",
    items: [
      { productId: "P-201", name: "Single Implant — Molar", price: 39, quantity: 1 },
      { productId: "P-302", name: "Aligner Attachment Set", price: 35, quantity: 2 },
    ],
    discount: 5,
  },
];

/**
 * สีของ chip ตามสถานะ
 * Record<OrderStatus, ...> ทำให้ TypeScript บังคับว่าต้องมีครบทุกสถานะ
 */
export const orderStatusStyles: Record<
  OrderStatus,
  { color: string; background: string }
> = {
  Paid: { color: "info.main", background: alpha(color.info, 0.1) },
  Processing: { color: "warning.main", background: alpha(color.warning, 0.1) },
  Delivered: { color: "success.main", background: alpha(color.success, 0.1) },
  Refunded: { color: color.danger, background: alpha(color.danger, 0.1) },
};