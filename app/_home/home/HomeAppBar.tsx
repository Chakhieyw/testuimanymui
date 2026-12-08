"use client";

/**
 * App bar เฉพาะของหน้า Home (หลัง log in)
 *
 * ซ้าย: โลโก้ (HomeBrand) | ขวา: ตะกร้า (HomeCartButton) + ผู้ใช้/Sign out (HomeUserActions)
 * sticky + พื้นหลังโปร่งแสงเบลอ สไตล์เดียวกับ AppHeader ของหน้าอื่น
 */
import { alpha } from "@mui/material/styles";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import { color } from "../../theme/tokens";
import HomeBrand from "./HomeBrand";
import HomeCartButton from "./HomeCartButton";
import HomeUserActions from "./HomeUserActions";

type HomeAppBarProps = {
  userName: string;
  userRole?: string;
  cartCount: number;
  onSignOut: () => void;
};

export default function HomeAppBar({
  userName,
  userRole,
  cartCount,
  onSignOut,
}: HomeAppBarProps) {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      color="transparent"
      sx={{
        borderBottom: "1px solid",
        borderColor: "divider",
        background: alpha(color.canvas, 0.72),
        backdropFilter: "blur(18px)",
      }}
    >
      <Toolbar className="mx-auto w-full max-w-6xl gap-2 px-4 sm:px-6">
        <HomeBrand />

        {/* ตัวดันให้กลุ่มด้านขวาชิดขวา */}
        <Box sx={{ flexGrow: 1 }} />

        <HomeCartButton count={cartCount} />
        <HomeUserActions
          name={userName}
          role={userRole}
          onSignOut={onSignOut}
        />
      </Toolbar>
    </AppBar>
  );
}
