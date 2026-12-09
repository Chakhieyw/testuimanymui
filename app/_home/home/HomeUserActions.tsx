"use client";

/**
 * ส่วนผู้ใช้ใน App bar ของหน้า Home: avatar + ชื่อ + ป้าย admin + ปุ่ม Sign out
 * กด avatar/ชื่อแล้วไปหน้าโปรไฟล์ (/profile)
 */
import Link from "next/link";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import AdminPanelSettingsRoundedIcon from "@mui/icons-material/AdminPanelSettingsRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import { brand, color, gradient } from "../../theme/tokens";

type HomeUserActionsProps = {
  name: string;
  role?: string;
  onSignOut: () => void;
};

export default function HomeUserActions({
  name,
  role,
  onSignOut,
}: HomeUserActionsProps) {
  return (
    <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
      <Stack
        component={Link}
        href="/profile"
        direction="row"
        spacing={1}
        sx={{
          alignItems: "center",
          display: { xs: "none", sm: "flex" },
          color: "inherit",
          textDecoration: "none",
          borderRadius: 999,
          py: 0.25,
          px: 0.75,
          transition: "background-color 140ms ease",
          "&:hover": { backgroundColor: brand(0.08) },
        }}
      >
        <Avatar
          sx={{
            width: 30,
            height: 30,
            fontSize: 14,
            fontWeight: 700,
            color: "#04241f",
            background: gradient.brandAvatar,
          }}
        >
          {name.charAt(0).toUpperCase()}
        </Avatar>
        <Typography sx={{ fontSize: 14, fontWeight: 600 }}>{name}</Typography>
        {role === "admin" && (
          <Chip
            label="admin"
            size="small"
            sx={{
              height: 20,
              color: color.brandLight,
              backgroundColor: brand(0.12),
              border: `1px solid ${brand(0.28)}`,
            }}
          />
        )}
      </Stack>

      {/* admin เท่านั้น: ปุ่มกลับไปหน้า backoffice */}
      {role === "admin" && (
        <Button
          component={Link}
          href="/admin"
          variant="contained"
          size="small"
          startIcon={<AdminPanelSettingsRoundedIcon />}
          sx={{
            borderRadius: 999,
            backgroundImage: gradient.brandCta,
            color: color.canvas,
            fontWeight: 700,
          }}
        >
          Backoffice
        </Button>
      )}

      <Button
        variant="outlined"
        size="small"
        startIcon={<LogoutRoundedIcon />}
        onClick={onSignOut}
        sx={{ borderRadius: 999 }}
      >
        Sign out
      </Button>
    </Stack>
  );
}
