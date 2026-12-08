/**
 * ข้อมูลและ logic ของหน้า /scans (ไม่มี UI)
 *
 * - `allScans`   = mock data ที่ยาวกว่า RecentScans บนหน้าแรก
 * - `FILTERS`    = รายการ chip กรองสถานะ
 * - `filterScans` = กรองตามคำค้นหา + สถานะ
 * - `initials`   = ตัวอักษรย่อสำหรับ avatar
 */
import {
  scans as recentScans,
  type Scan,
  type ScanStatus,
} from "../../data/dashboard";

/** ตัวกรองสถานะ — "All" = แสดงทุกแถว */
export type StatusFilter = "All" | ScanStatus;

/** รายการตัวกรองที่แสดงเป็น chip */
export const FILTERS: StatusFilter[] = ["All", "Reviewed", "In review", "Queued"];

/** ต่อท้ายรายการเดิมด้วยเคสสมมติอีก 4 รายการ */
export const allScans: Scan[] = [
  ...recentScans,
  { patient: "L. Nguyen", id: "SCN-1032", region: "Lower arch", status: "Reviewed", updated: "5 hr ago" },
  { patient: "J. Patel", id: "SCN-1029", region: "Full jaw", status: "In review", updated: "Yesterday" },
  { patient: "E. Rossi", id: "SCN-1024", region: "Upper arch", status: "Queued", updated: "Yesterday" },
  { patient: "H. Kim", id: "SCN-1018", region: "Lower arch", status: "Reviewed", updated: "2 days ago" },
];

/**
 * แปลงชื่อผู้ป่วยเป็นตัวอักษรย่อ 2 ตัวสำหรับ avatar
 * @example initials("M. Chen") // => "MC"
 */
export function initials(name: string) {
  return name.replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase();
}

/** กรองรายการตามคำค้นหา (ชื่อ / รหัส / บริเวณ) และสถานะ */
export function filterScans(scans: Scan[], query: string, filter: StatusFilter) {
  const q = query.trim().toLowerCase();
  return scans.filter((scan) => {
    if (filter !== "All" && scan.status !== filter) return false;
    if (!q) return true;
    return (
      scan.patient.toLowerCase().includes(q) ||
      scan.id.toLowerCase().includes(q) ||
      scan.region.toLowerCase().includes(q)
    );
  });
}
