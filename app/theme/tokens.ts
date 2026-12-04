/**
 * Design tokens — แหล่งความจริงเดียวของ "สี" และ "พื้นผิวการ์ด" ของทั้งแอป
 *
 * ทำไมต้องมีไฟล์นี้
 * - เดิมสีแบบ rgba(148, 163, 184, 0.12) ถูกเขียนซ้ำกระจายอยู่หลาย component
 *   พอต้องปรับโทนสีก็ต้องไล่แก้หลายที่และลืมง่าย
 * - ตอนนี้ทุกสีอยู่ที่นี่ที่เดียว component เรียกใช้ผ่านชื่อที่สื่อความหมาย
 *
 * หลักการ
 * - `color` เก็บค่า hex ดิบ (ใช้ทั้งใน MUI theme และใน sx ของ component)
 * - `brand()` / `slate()` คืนค่า rgba ตามระดับความโปร่งใสที่ขอ
 * - `gradient` เก็บ gradient ที่ถูกใช้ซ้ำมากกว่า 1 ที่
 * - `panelSx` คือสไตล์ก้อนกลางของ "การ์ด" (ขอบ + พื้นหลัง) เอาไป spread ต่อ
 */
import { alpha } from "@mui/material/styles";

/**
 * สีพื้นฐาน ตั้งชื่อตาม "บทบาทการใช้งาน" ไม่ใช่ตามชื่อสี
 * เช่น surface = พื้นผิวที่ลอยเหนือหน้า, ink = สีตัวอักษร
 */
export const color = {
  /** พื้นหลังของหน้าเว็บ (เข้มที่สุด) */
  canvas: "#060a11",
  /** พื้นหลังของการ์ด/เมนูที่ลอยขึ้นมา */
  surface: "#0b1322",
  /** พื้นผิวที่สว่างขึ้นเล็กน้อย ใช้ในการ์ด viewer */
  surfaceRaised: "#111c2c",
  /** ชั้นที่เข้มที่สุดของฉาก 3D */
  night: "#070c14",
  /** สีตัวอักษรหลัก */
  ink: "#eaf2fb",
  /** สีตัวอักษรรอง / คำอธิบาย */
  inkMuted: "#93a4bb",
  /** สีเทากลาง ใช้ทำเส้นขอบและพื้นจาง ๆ */
  slate: "#94a3b8",
  /** สีแบรนด์หลัก (เขียวมินต์) */
  brand: "#42e8cd",
  brandLight: "#8df7e6",
  brandMint: "#5ff0d6",
  brandMid: "#35d6bd",
  brandDeep: "#22c0a9",
  /** สีเน้นที่สอง (ม่วง) ใช้ไล่ gradient คู่กับแบรนด์ */
  violet: "#a08cff",
  success: "#4ade80",
  info: "#5ab7ff",
  warning: "#fbbf24",
  danger: "#fb7185",
} as const;

/**
 * สีแบรนด์แบบโปร่งใส
 * @example brand(0.12) // => "rgba(66, 232, 205, 0.12)"
 * ใช้ทำพื้นหลังจาง ๆ ของ chip, badge, hover state
 */
export const brand = (opacity: number) => alpha(color.brand, opacity);

/**
 * สีเทากลางแบบโปร่งใส — ใช้ทำเส้นขอบ, เส้นคั่น, พื้น hover
 * @example slate(0.12) // => "rgba(148, 163, 184, 0.12)"
 */
export const slate = (opacity: number) => alpha(color.slate, opacity);

/** Gradient ที่ใช้ซ้ำมากกว่า 1 component (เก็บเป็น string พร้อมใช้ใน CSS) */
export const gradient = {
  /** ปุ่มหลัก (contained) และปุ่มลอย speed dial */
  brandCta: `linear-gradient(135deg, ${color.brandMint} 0%, ${color.brandMid} 55%, ${color.brandDeep} 100%)`,
  /** รูปโปรไฟล์และโลโก้ */
  brandAvatar: `linear-gradient(135deg, ${color.brandMint}, ${color.brandLight} 55%, ${color.violet})`,
  /** ช่องโลโก้ของ header (โปร่งใสกว่าเพื่อให้กลืนกับพื้นหลัง) */
  brandLogo: `linear-gradient(135deg, ${brand(0.9)}, ${alpha(color.violet, 0.85)})`,
  /** พื้นหลังการ์ดมาตรฐาน: สว่างด้านบนแล้วจางลงด้านล่าง */
  panel: `linear-gradient(180deg, ${slate(0.06)}, ${slate(0.01)})`,
  /** พื้นหลังการ์ด viewer: กระจกเข้ม */
  viewer: `linear-gradient(180deg, ${alpha(color.surfaceRaised, 0.92)}, ${alpha(color.night, 0.96)})`,
  /** แสงฟุ้งของแบนเนอร์ CTA (ไล่ 2 มุม + พื้นจาง) */
  cta: `radial-gradient(120% 160% at 0% 0%, ${brand(0.16)}, transparent 55%), radial-gradient(90% 140% at 100% 0%, ${alpha(color.violet, 0.14)}, transparent 55%), ${slate(0.03)}`,
} as const;

/**
 * สไตล์กลางของการ์ด (ขอบ + radius + gradient พื้นหลัง)
 * เอาไป spread แล้วเพิ่ม padding/effect ของแต่ละการ์ดเอง
 * @example sx={{ ...panelSx, p: 3 }}
 */
export const panelSx = {
  borderRadius: 3,
  border: "1px solid",
  borderColor: slate(0.12),
  backgroundImage: gradient.panel,
} as const;
