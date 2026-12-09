"use client";

/**
 * แถบเมนูด้านบน (AppBar) แบบติดหนึบ (sticky) + พื้นหลังโปร่งแสงเบลอ
 *
 * องค์ประกอบเรียงจากซ้ายไปขวา
 * 1. ปุ่ม hamburger (แสดงเฉพาะจอเล็ก)
 * 2. โลโก้ + ชื่อแบรนด์ + ป้าย beta
 * 3. เมนูหลัก (แสดงเฉพาะจอกลางขึ้นไป)
 * 4. ปุ่ม GitHub, ปุ่ม Sign in, รูปโปรไฟล์ (ชิดขวา)
 *
 * หมายเหตุ: เมนูผูกกับ route จริงแล้ว (Overview -> /, Scans -> /scans)
 *           และใช้ pathname ตัดสินเมนูที่กำลังเปิดอยู่
 */
import { alpha } from "@mui/material/styles";
import Link from "next/link";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Toolbar from "@mui/material/Toolbar";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import AdminPanelSettingsRoundedIcon from "@mui/icons-material/AdminPanelSettingsRounded";
import GitHubIcon from "@mui/icons-material/GitHub";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import MenuIcon from "@mui/icons-material/Menu";
import ThreeSixtyRoundedIcon from "@mui/icons-material/ThreeSixtyRounded";
import { brand, color, gradient, slate } from "../../theme/tokens";
import { usePathname, useRouter } from "next/navigation";
import { useSessionUserId } from "../../data/session";
import { useUsers } from "../../data/userStore";

/** รายการเมนู — ใช้ pathname ตัดสินว่าอันไหนกำลังเปิดอยู่ */
const navigation = [
  { label: "Overview", href: "/" },
  { label: "Scans", href: "/scans" },
];

/** หน้าที่ไม่ต้องแสดงปุ่ม Sign in (มีฟอร์ม login อยู่แล้ว) */
const AUTH_PATHS = ["/login", "/register", "/forgot-password"];

/**
 * @returns header ที่ปักอยู่ด้านบนตลอดเวลา
 */
export default function AppHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const userId = useSessionUserId();
  /* ผู้ใช้มาจาก store (รวมคนที่สมัครใหม่) — ลิงก์ Admin แสดงเฉพาะ role admin */
  const users = useUsers();
  const isAdmin = users.find((u) => u.id === userId)?.role === "admin";
  /* ซ่อนปุ่ม Sign in เมื่อ log in อยู่แล้ว หรืออยู่หน้าที่มีฟอร์ม login */
  const hideSignIn = Boolean(userId) || AUTH_PATHS.includes(pathname);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      color="transparent"
      sx={{
        borderBottom: "1px solid",
        borderColor: "divider",
        /* พื้นหลังโปร่งแสงเล็กน้อย + blur เพื่อให้เนื้อหาที่เลื่อนผ่าน
           มองเห็นเป็นเงาอยู่ข้างหลัง (glass effect) */
        background: alpha(color.canvas, 0.72),
        backdropFilter: "blur(18px)",
      }}
    >
      {/* Toolbar: จัดของเรียงแนวนอน + จำกัดความกว้างให้ตรงกับ Container */}
      <Toolbar className="mx-auto w-full max-w-6xl gap-2 px-4 sm:px-6">
        {/* ปุ่มเปิดเมนู — ซ่อนเมื่อจอกว้างพอ (md ขึ้นไป) */}
        <IconButton
          size="small"
          edge="start"
          aria-label="Open navigation"
          sx={{ display: { md: "none" }, color: "text.secondary" }}
        >
          <MenuIcon fontSize="small" />
        </IconButton>

        {/* โลโก้: ไอคอน 360° บนพื้น gradient + ชื่อแบรนด์ */}
        <Button
          onClick={() => {
            router.push("/");
          }}
        >
          <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
            <Box
              className="grid h-9 w-9 place-items-center rounded-xl"
              sx={{
                background: gradient.brandLogo,
                boxShadow: `0 8px 24px -10px ${brand(0.75)}`,
              }}
            >
              <ThreeSixtyRoundedIcon sx={{ fontSize: 20, color: "#04241f" }} />
            </Box>
            <Box sx={{ lineHeight: 1 }}>
              <Typography
                component="span"
                sx={{ fontSize: 16, fontWeight: 700, letterSpacing: "-0.03em" }}
              >
                OdontoLab
              </Typography>
              <Chip
                label="beta"
                size="small"
                sx={{
                  ml: 1,
                  height: 18,
                  fontSize: 10,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "primary.light",
                  backgroundColor: brand(0.12),
                  border: `1px solid ${brand(0.28)}`,
                }}
              />
            </Box>
          </Stack>
        </Button>

        {/* เมนูหลัก: ซ่อนบนมือถือ แสดงเป็นแถวบนจอ md ขึ้นไป */}
        <Stack
          component="nav"
          direction="row"
          spacing={0.5}
          aria-label="Primary"
          sx={{ ml: 4, display: { xs: "none", md: "flex" } }}
        >
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Button
                key={item.label}
                component={Link}
                href={item.href}
                color="inherit"
                size="small"
                sx={{
                  color: isActive ? "text.primary" : "text.secondary",
                  fontWeight: isActive ? 600 : 500,
                  borderRadius: 2,
                  px: 1.5,
                  "&:hover": {
                    color: "text.primary",
                    backgroundColor: slate(0.1),
                  },
                }}
              >
                {item.label}
              </Button>
            );
          })}
        </Stack>

        {/* ตัวดัน (spacer) ทำให้กลุ่มถัดไปชิดขวา */}
        <Box sx={{ flexGrow: 1 }} />

        {/* ปุ่มไอคอน GitHub — ซ่อนบนมือถือ */}
        <Tooltip title="View source">
          <IconButton
            size="small"
            aria-label="View source"
            sx={{
              color: "text.secondary",
              display: { xs: "none", sm: "inline-flex" },
            }}
          >
            <GitHubIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        {/* ลิงก์ Admin — แสดงเฉพาะผู้ใช้ที่ log in ด้วย role admin */}
        {isAdmin && (
          <Button
            variant="contained"
            size="small"
            startIcon={<AdminPanelSettingsRoundedIcon />}
            onClick={() => {
              router.push("/admin");
            }}
            sx={{
              borderRadius: 999,
              backgroundImage: gradient.brandCta,
              color: color.canvas,
              fontWeight: 700,
            }}
          >
            Admin
          </Button>
        )}

        {/* ลิงก์โปรไฟล์ — แสดงเฉพาะเมื่อ log in อยู่ */}
        {userId && (
          <Tooltip title="My profile">
            <IconButton
              size="small"
              aria-label="My profile"
              onClick={() => {
                router.push("/profile");
              }}
              sx={{ color: "text.secondary" }}
            >
              <PersonRoundedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        )}

        {/* ปุ่ม Sign in — ซ่อนเมื่อ log in อยู่แล้ว (หรืออยู่หน้า login/register/forgot-password) */}
        {!hideSignIn && (
          <Button
            variant="outlined"
            sx={{
              display: { xs: "none", sm: "inline-flex" },
              borderRadius: 999,
            }}
            onClick={() => {
              router.push("/login");
            }}
          >
            Sign in
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
}
