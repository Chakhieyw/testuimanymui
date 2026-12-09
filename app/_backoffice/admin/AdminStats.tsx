"use client";

/**
 * การ์ดตัวเลขสรุปของหน้า admin
 * คำนวณจาก mock data (users, products) — ต่อ API จริงแก้ที่ data/ ได้เลย
 * หมายเหตุ: อ่านสินค้าจาก store เพื่อให้ตัวเลขขยับตามที่ admin แก้ไข
 */
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import AdminPanelSettingsRoundedIcon from "@mui/icons-material/AdminPanelSettingsRounded";
import Inventory2RoundedIcon from "@mui/icons-material/Inventory2Rounded";
import PaidRoundedIcon from "@mui/icons-material/PaidRounded";
import { alpha } from "@mui/material/styles";
import type { ComponentType } from "react";
import type { SvgIconProps } from "@mui/material/SvgIcon";
import { formatPrice } from "../../data/products";
import { useProducts } from "../../data/productStore";
import { useUsers } from "../../data/userStore";
import { brand, color, panelSx } from "../../theme/tokens";

type Item = {
  label: string;
  value: string;
  icon: ComponentType<SvgIconProps>;
  accent: string;
};

export default function AdminStats() {
  /* อ่านสินค้าและผู้ใช้จาก store — ตัวเลขจะเปลี่ยนตามที่ admin แก้ไข/มีคนสมัครใหม่ */
  const products = useProducts();
  const users = useUsers();
  const revenue = products.reduce((sum, p) => sum + p.price * p.sales, 0);

  const items: Item[] = [
    {
      label: "Total users",
      value: String(users.length),
      icon: GroupsRoundedIcon,
      accent: brand(0.16),
    },
    {
      label: "Admins",
      value: String(users.filter((u) => u.role === "admin").length),
      icon: AdminPanelSettingsRoundedIcon,
      accent: alpha(color.violet, 0.16),
    },
    {
      label: "Products",
      value: String(products.length),
      icon: Inventory2RoundedIcon,
      accent: alpha(color.info, 0.16),
    },
    {
      label: "Total revenue",
      value: formatPrice(revenue),
      icon: PaidRoundedIcon,
      accent: alpha(color.success, 0.16),
    },
  ];

  return (
    <Box
      sx={{
        display: "grid",
        gap: 2,
        gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
      }}
    >
      {items.map(({ label, value, icon: Icon, accent }) => (
        <Box key={label} sx={{ ...panelSx, p: 2.5, display: "flex", gap: 2 }}>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: 2,
              display: "grid",
              placeItems: "center",
              bgcolor: accent,
            }}
          >
            <Icon />
          </Box>
          <Box>
            <Typography variant="caption" sx={{ color: color.inkMuted }}>
              {label}
            </Typography>
            <Typography sx={{ fontSize: "1.5rem", fontWeight: 700, lineHeight: 1.2 }}>
              {value}
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
}
