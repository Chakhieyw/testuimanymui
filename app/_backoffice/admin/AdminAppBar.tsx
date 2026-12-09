"use client";

/**
 * App bar ของหน้า admin (sticky, พื้นหลังโปร่งแสงเบลอ)
 * มีปุ่มกลับไปหน้า /home และปุ่ม Sign out
 */
import Link from "next/link";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import AdminPanelSettingsRoundedIcon from "@mui/icons-material/AdminPanelSettingsRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import StorefrontRoundedIcon from "@mui/icons-material/StorefrontRounded";
import { alpha } from "@mui/material/styles";
import { brand, color, gradient, slate } from "../../theme/tokens";

type Props = {
  userName: string;
  onSignOut: () => void;
};

export default function AdminAppBar({ userName, onSignOut }: Props) {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: alpha(color.canvas, 0.7),
        backdropFilter: "blur(14px)",
        borderBottom: `1px solid ${slate(0.12)}`,
      }}
    >
      <Toolbar sx={{ gap: 1.5 }}>
        <Box
          sx={{
            width: 34,
            height: 34,
            borderRadius: 2,
            display: "grid",
            placeItems: "center",
            background: gradient.brandLogo,
            color: "#04241f",
          }}
        >
          <AdminPanelSettingsRoundedIcon fontSize="small" />
        </Box>
        <Typography sx={{ fontWeight: 700, letterSpacing: "-0.02em" }}>
          OdontoLab
        </Typography>
        <Chip
          size="small"
          label="Backoffice"
          sx={{ bgcolor: brand(0.14), color: "primary.main" }}
        />

        <Box sx={{ flexGrow: 1 }} />

        {/* ชื่อผู้ใช้ — กดแล้วไปหน้าโปรไฟล์ */}
        <Button
          component={Link}
          href="/profile"
          size="small"
          variant="text"
          startIcon={<PersonRoundedIcon />}
          sx={{
            color: color.inkMuted,
            fontWeight: 600,
            textTransform: "none",
            display: { xs: "none", sm: "inline-flex" },
          }}
        >
          {userName}
        </Button>
        {/* ?store=1 = ตั้งใจเข้าหน้าร้านในฐานะ admin (ไม่ถูกเด้งกลับ /admin) */}
        <Button
          component={Link}
          href="/home?store=1"
          size="small"
          variant="outlined"
          startIcon={<StorefrontRoundedIcon />}
        >
          Store
        </Button>
        <Button
          size="small"
          variant="outlined"
          startIcon={<LogoutRoundedIcon />}
          onClick={onSignOut}
        >
          Sign out
        </Button>
      </Toolbar>
    </AppBar>
  );
}
