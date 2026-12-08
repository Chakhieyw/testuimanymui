"use client";

/**
 * แถบหัวของหน้า order list (sticky + พื้นหลังโปร่งแสงเบลอ)
 *
 * ซ้าย: โลโก้ (HomeBrand) | ขวา: ปุ่มกลับไปหน้าร้าน + ผู้ใช้/Sign out
 */
import Link from "next/link";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import StorefrontRoundedIcon from "@mui/icons-material/StorefrontRounded";
import { alpha } from "@mui/material/styles";
import { color } from "../../theme/tokens";
import HomeBrand from "../../_home/home/HomeBrand";
import HomeUserActions from "../../_home/home/HomeUserActions";

type Props = {
  userName: string;
  userRole?: string;
  onSignOut: () => void;
};

export default function OrderListAppBar({ userName, userRole, onSignOut }: Props) {
  return (
    <Box
      component="header"
      sx={{
        position: "sticky",
        top: 0,
        zIndex: (theme) => theme.zIndex.appBar,
        borderBottom: "1px solid",
        borderColor: "divider",
        background: alpha(color.canvas, 0.72),
        backdropFilter: "blur(18px)",
      }}
    >
      <Toolbar className="mx-auto w-full max-w-6xl gap-2 px-4 sm:px-6">
        <HomeBrand />

        <Box sx={{ flexGrow: 1 }} />

        {/* ปุ่มกลับไปหน้าร้าน — admin จะถูกส่งไป /admin ถ้าไม่ใส่ ?store=1 */}
        <Button
          component={Link}
          href="/home?store=1"
          size="small"
          variant="outlined"
          startIcon={<StorefrontRoundedIcon />}
          sx={{ borderRadius: 999, display: { xs: "none", sm: "inline-flex" } }}
        >
          Store
        </Button>

        <HomeUserActions
          name={userName}
          role={userRole}
          onSignOut={onSignOut}
        />
      </Toolbar>
    </Box>
  );
}