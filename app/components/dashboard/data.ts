/**
 * ข้อมูลตัวอย่าง (mock data) ของ dashboard
 *
 * แยกออกมาจาก component เพื่อให้เวลาต่อ API จริงแก้แค่ไฟล์นี้
 * - `stats`  = ตัวเลข 4 ใบในแถว "Practice overview"
 * - `scans`  = แถวในตาราง "Recent scans"
 * - `statusStyles` = สีของ chip ตามสถานะ
 */
import type { ComponentType } from "react";
import type { SvgIconProps } from "@mui/material/SvgIcon";
import BiotechRoundedIcon from "@mui/icons-material/BiotechRounded";
import FactCheckRoundedIcon from "@mui/icons-material/FactCheckRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import TimerRoundedIcon from "@mui/icons-material/TimerRounded";
import { alpha } from "@mui/material/styles";
import { brand, color } from "../../theme/tokens";

/** รูปร่างของข้อมูล 1 การ์ดตัวเลข */
export type Stat = {
  label: string;
  value: string;
  /** ตัวเลขเปรียบเทียบ เช่น "+12.4%" */
  delta: string;
  /** true = ตัวเลขขึ้น (สีเขียว), false = ลง (สีแดง) */
  positive: boolean;
  /** เก็บเป็น "component" ไม่ใช่ element เพื่อให้ฝั่ง render กำหนดขนาดเองได้ */
  icon: ComponentType<SvgIconProps>;
  /** สีพื้นหลังจาง ๆ หลังไอคอน */
  accent: string;
};

/** 4 การ์ดตัวเลขของ section Practice overview */
export const stats: Stat[] = [
  {
    label: "Scans reviewed",
    value: "128",
    delta: "+12.4%",
    positive: true,
    icon: FactCheckRoundedIcon,
    accent: brand(0.16),
  },
  {
    label: "Avg. review time",
    value: "3m 24s",
    delta: "−18.2%",
    positive: true, // เวลาลดลงถือเป็นเรื่องดี
    icon: TimerRoundedIcon,
    accent: alpha(color.info, 0.16),
  },
  {
    label: "Surface accuracy",
    value: "99.2%",
    delta: "+0.6%",
    positive: true,
    icon: BiotechRoundedIcon,
    accent: alpha(color.violet, 0.16),
  },
  {
    label: "Active clinicians",
    value: "24",
    delta: "+3",
    positive: true,
    icon: GroupsRoundedIcon,
    accent: alpha(color.success, 0.16),
  },
];

/** สถานะที่เป็นไปได้ของ 1 สแกน */
export type ScanStatus = "Reviewed" | "In review" | "Queued";

/** รูปร่างของข้อมูล 1 แถวในตาราง Recent scans */
export type Scan = {
  patient: string;
  id: string;
  region: string;
  status: ScanStatus;
  updated: string;
};

/** 4 แถวตัวอย่างในตาราง */
export const scans: Scan[] = [
  {
    patient: "M. Chen",
    id: "SCN-1042",
    region: "Upper arch",
    status: "Reviewed",
    updated: "2 min ago",
  },
  {
    patient: "K. Rivera",
    id: "SCN-1041",
    region: "Lower arch",
    status: "In review",
    updated: "14 min ago",
  },
  {
    patient: "A. Bakker",
    id: "SCN-1038",
    region: "Full jaw",
    status: "Queued",
    updated: "1 hr ago",
  },
  {
    patient: "S. Okafor",
    id: "SCN-1035",
    region: "Upper arch",
    status: "Reviewed",
    updated: "3 hr ago",
  },
];

/**
 * สีของ chip ตามสถานะ
 * Record<ScanStatus, ...> ทำให้ TypeScript บังคับว่าต้องมีครบทุกสถานะ
 */
export const statusStyles: Record<ScanStatus, { color: string; background: string }> = {
  Reviewed: { color: "success.main", background: alpha(color.success, 0.1) },
  "In review": { color: "info.main", background: alpha(color.info, 0.1) },
  Queued: { color: "warning.main", background: alpha(color.warning, 0.1) },
};
