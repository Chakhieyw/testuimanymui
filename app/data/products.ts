/**
 * ข้อมูลตัวอย่าง (mock data) ของสินค้าในหน้า home
 *
 * ร้านขายโมเดล 3D ทันตกรรม แยกออกมาจาก component เพื่อให้เวลาต่อ API จริงแก้แค่ไฟล์นี้
 */
import type { ComponentType } from "react";
import type { SvgIconProps } from "@mui/material/SvgIcon";
import BiotechRoundedIcon from "@mui/icons-material/BiotechRounded";
import MedicalServicesRoundedIcon from "@mui/icons-material/MedicalServicesRounded";
import StraightenRoundedIcon from "@mui/icons-material/StraightenRounded";
import ViewInArRoundedIcon from "@mui/icons-material/ViewInArRounded";
import { alpha } from "@mui/material/styles";
import { brand, color } from "../theme/tokens";

/** หมวดหมู่สินค้า */
export type ProductCategory = "Full arch" | "Implants" | "Orthodontics" | "Training";

export const categories: ProductCategory[] = [
  "Full arch",
  "Implants",
  "Orthodontics",
  "Training",
];

/** รูปร่างของสินค้า 1 ชิ้น */
export type Product = {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  /** ราคา (USD) */
  price: number;
  /** คะแนนเฉลี่ย 0-5 */
  rating: number;
  /** จำนวนที่ขายแล้ว */
  sales: number;
  /** ไฟล์ที่ให้ดาวน์โหลด */
  formats: string[];
  icon: ComponentType<SvgIconProps>;
  /** สีพื้นหลังจาง ๆ ของรูปปก */
  accent: string;
  badge?: string;
};

export const products: Product[] = [
  {
    id: "P-101",
    name: "Adult Upper Arch — Healthy",
    category: "Full arch",
    description: "Clean upper arch scan with full gingival detail, ready for teaching.",
    price: 29,
    rating: 4.8,
    sales: 312,
    formats: ["OBJ", "STL"],
    icon: ViewInArRoundedIcon,
    accent: brand(0.12),
    badge: "Best seller",
  },
  {
    id: "P-102",
    name: "Adult Lower Arch — Healthy",
    category: "Full arch",
    description: "Matching lower arch with occlusal surfaces and natural wear.",
    price: 29,
    rating: 4.7,
    sales: 268,
    formats: ["OBJ", "STL"],
    icon: ViewInArRoundedIcon,
    accent: alpha(color.info, 0.12),
  },
  {
    id: "P-103",
    name: "Full Jaw Articulated Set",
    category: "Full arch",
    description: "Upper and lower jaw with articulation, perfect for occlusion lessons.",
    price: 59,
    rating: 4.9,
    sales: 154,
    formats: ["OBJ", "STL", "GLB"],
    icon: ViewInArRoundedIcon,
    accent: alpha(color.violet, 0.14),
    badge: "New",
  },
  {
    id: "P-201",
    name: "Single Implant — Molar",
    category: "Implants",
    description: "Implant fixture and crown on a lower molar, with exploded view layers.",
    price: 39,
    rating: 4.6,
    sales: 121,
    formats: ["STL", "GLB"],
    icon: MedicalServicesRoundedIcon,
    accent: alpha(color.success, 0.12),
  },
  {
    id: "P-202",
    name: "All-on-4 Implant Bridge",
    category: "Implants",
    description: "Four-implant full arch bridge model for surgical planning demos.",
    price: 79,
    rating: 4.9,
    sales: 87,
    formats: ["STL", "OBJ"],
    icon: MedicalServicesRoundedIcon,
    accent: brand(0.12),
    badge: "Pro",
  },
  {
    id: "P-301",
    name: "Crowding Case — Before / After",
    category: "Orthodontics",
    description: "Mild crowding with a treatment-stage sequence of six models.",
    price: 49,
    rating: 4.5,
    sales: 96,
    formats: ["STL"],
    icon: StraightenRoundedIcon,
    accent: alpha(color.warning, 0.12),
  },
  {
    id: "P-302",
    name: "Aligner Attachment Set",
    category: "Orthodontics",
    description: "Common attachment shapes placed on a reference arch.",
    price: 35,
    rating: 4.4,
    sales: 73,
    formats: ["STL", "OBJ"],
    icon: StraightenRoundedIcon,
    accent: alpha(color.info, 0.12),
  },
  {
    id: "P-401",
    name: "Caries Classification Kit",
    category: "Training",
    description: "Ten teeth showing caries stages I–V for student practice.",
    price: 25,
    rating: 4.7,
    sales: 205,
    formats: ["OBJ", "GLB"],
    icon: BiotechRoundedIcon,
    accent: alpha(color.danger, 0.12),
  },
  {
    id: "P-402",
    name: "Tooth Preparation Practice Set",
    category: "Training",
    description: "Prepared crown, inlay and veneer abutments with margin guides.",
    price: 45,
    rating: 4.8,
    sales: 140,
    formats: ["STL", "OBJ"],
    icon: BiotechRoundedIcon,
    accent: alpha(color.violet, 0.12),
  },
];

/** แปลงราคาเป็นข้อความ เช่น 29 -> "$29.00" */
export const formatPrice = (value: number) => `$${value.toFixed(2)}`;
