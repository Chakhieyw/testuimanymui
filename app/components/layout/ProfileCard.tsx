"use client";

/**
 * การ์ดโปรไฟล์ผู้ใช้ ( clinician ที่ล็อกอินอยู่ )
 *
 * แสดงข้อมูลแบบอ่านอย่างเดียว
 * - รูปย่อ (ตัวอักษรย่อ) + ป้ายยืนยันตัวตน
 * - ชื่อ + บทบาท
 * - ข้อมูลบัญชี: อายุ / บทบาท / แพ็กเกจ
 * - ที่ตั้ง + badge สิทธิ์การใช้งาน
 *
 * เป็น presentational component: ผู้เรียกเป็นคนกำหนดว่าจะแสดงใคร
 * (ค่า default ด้านล่างคือผู้ใช้ตัวอย่าง)
 */
import Link from "next/link";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import PlaceRoundedIcon from "@mui/icons-material/PlaceRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import { brand, gradient, panelSx, slate } from "../../theme/tokens";

/** บทบาทที่รองรับ — ใช้เป็น key ของ roleLabels */
export type UserRole = "admin" | "user" | "guest";

type Props = {
  name?: string;
  age?: number;
  role?: UserRole;
  email?: string;
  username?: string;
  /** แสดงปุ่ม "View profile" หรือไม่ (ปิดเมื่อการ์ดนี้อยู่ในหน้า /profile เอง) */
  showProfileLink?: boolean;
};

/** แปลงบทบาทภายในเป็นคำที่ผู้ใช้อ่านเข้าใจ */
const roleLabels: Record<UserRole, string> = {
  admin: "Administrator",
  user: "Clinician",
  guest: "Guest",
};

/**
 * แปลงชื่อเป็นตัวอักษรย่อสำหรับ avatar (ตัดคำนำหน้า "Dr." ออก)
 * @example initials("Dr. Anya S.") // => "AS"
 */
function initials(name: string) {
  return name
    .replace(/^Dr\.?\s*/i, "")
    .split(/\s+/)
    .map((part) => part[0]) // เอาตัวแรกของแต่ละคำ
    .join("")
    .slice(0, 2) // เอาแค่ 2 ตัวแรก
    .toUpperCase();
}

/**
 * @param name ชื่อที่จะแสดง
 * @param age อายุ (ปี)
 * @param role บทบาท ใช้เลือกคำและสีป้าย
 */
export default function ProfileCard({
  name = "Dr. Anya S.",
  age = 34,
  role = "admin",
  email = "anya.s@clinic.example",
  username = "anya",
  showProfileLink = true,
}: Props) {
  return (
    <Paper elevation={0} sx={{ ...panelSx, p: 3, height: "100%" }}>
      {/* หัวการ์ด: avatar + badge ยืนยันตัวตน + ชื่อ/บทบาท */}
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        {/* position: relative เพื่อให้ badge วางมุมขวาล่างของ avatar ได้ */}
        <Box sx={{ position: "relative" }}>
          <Avatar
            sx={{
              width: 56,
              height: 56,
              fontSize: 20,
              color: "#04241f",
              backgroundImage: gradient.brandAvatar,
              boxShadow: `0 12px 28px -14px ${brand(0.8)}`,
            }}
          >
            {initials(name)}
          </Avatar>
          <VerifiedRoundedIcon
            sx={{
              position: "absolute",
              right: -4,
              bottom: -4,
              fontSize: 20,
              color: "primary.main",
              /* พื้นหลังทึบเพื่อให้ badge "เจาะ" ขอบ avatar ออกมาดูสะอาด */
              backgroundColor: "background.paper",
              borderRadius: "50%",
            }}
          />
        </Box>
        <Box sx={{ minWidth: 0 }}>
          <Typography sx={{ fontSize: 17, fontWeight: 650, lineHeight: 1.25 }}>
            {name}
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Signed in · {roleLabels[role]}
          </Typography>
        </Box>
      </Stack>

      <Divider sx={{ my: 2.5 }} />

      {/* ข้อมูลบัญชี */}
      <Stack spacing={1.5}>
        <FactRow label="Age" value={`${age} years`} />
        <FactRow label="Role" value={roleLabels[role]} />
        <FactRow label="Plan" value="Clinic Pro" />
        <FactRow label="Email" value={email} />
        <FactRow label="Username" value={username} />
      </Stack>

      <Divider sx={{ my: 2.5 }} />

      {/* ที่ตั้ง */}
      <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
        <PlaceRoundedIcon sx={{ fontSize: 16, color: "text.secondary" }} />
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          Bangkok · Thailand
        </Typography>
      </Stack>

      {/* badge สิทธิ์การใช้งาน — แสดงตาม role จริง */}
      <Stack
        direction="row"
        spacing={1}
        sx={{ mt: 3, flexWrap: "wrap", rowGap: 1 }}
      >
        <Chip
          label={role === "admin" ? "Admin access" : "Store access"}
          size="small"
          sx={{
            color: "primary.light",
            backgroundColor: brand(0.12),
            border: `1px solid ${brand(0.28)}`,
          }}
        />
        <Chip
          label="2FA on"
          size="small"
          variant="outlined"
          sx={{ borderColor: slate(0.25), color: "text.secondary" }}
        />
      </Stack>

      {/* ลิงก์ไปหน้าโปรไฟล์เต็ม (ปิดได้ — การ์ดในหน้า /profile ไม่ต้องมี) */}
      {showProfileLink && (
        <Button
          component={Link}
          href="/profile"
          fullWidth
          variant="outlined"
          size="small"
          sx={{ mt: 3, borderRadius: 999 }}
        >
          View profile
        </Button>
      )}
    </Paper>
  );
}

/**
 * บรรทัด "ป้ายชื่อ — ค่า" ที่ใช้ซ้ำใน card
 * @param label ข้อความด้านซ้าย (สีจาง)
 * @param value ข้อความด้านขวา (ตัวหนา)
 */
function FactRow({ label, value }: { label: string; value: string }) {
  return (
    <Stack
      direction="row"
      sx={{ justifyContent: "space-between", alignItems: "baseline" }}
    >
      <Typography variant="body2" sx={{ color: "text.secondary" }}>
        {label}
      </Typography>
      <Typography variant="body2" sx={{ fontWeight: 600 }}>
        {value}
      </Typography>
    </Stack>
  );
}
