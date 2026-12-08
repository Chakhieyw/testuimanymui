"use client";

/**
 * การ์ดตัวเลขสรุปของหน้า order list
 * นับจากออเดอร์ของผู้ใช้ที่ log in อยู่ (ไม่ใช้ออเดอร์ของทั้งระบบ)
 */
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Inventory2RoundedIcon from "@mui/icons-material/Inventory2Rounded";
import PaidRoundedIcon from "@mui/icons-material/PaidRounded";
import PendingActionsRoundedIcon from "@mui/icons-material/PendingActionsRounded";
import TaskAltRoundedIcon from "@mui/icons-material/TaskAltRounded";
import { alpha } from "@mui/material/styles";
import type { ComponentType } from "react";
import type { SvgIconProps } from "@mui/material/SvgIcon";
import { formatPrice } from "../../data/products";
import { orderTotal, type Order } from "../../data/orders";
import { brand, color, panelSx } from "../../theme/tokens";

type Item = {
  label: string;
  value: string;
  icon: ComponentType<SvgIconProps>;
  accent: string;
};

export default function OrderStats({ orders }: { orders: Order[] }) {
  /* ยอดใช้จ่ายไม่นับออเดอร์ที่ถูกคืนเงินแล้ว */
  const spent = orders
    .filter((order) => order.status !== "Refunded")
    .reduce((sum, order) => sum + orderTotal(order), 0);

  const items: Item[] = [
    {
      label: "Orders",
      value: String(orders.length),
      icon: Inventory2RoundedIcon,
      accent: brand(0.16),
    },
    {
      label: "Delivered",
      value: String(orders.filter((o) => o.status === "Delivered").length),
      icon: TaskAltRoundedIcon,
      accent: alpha(color.success, 0.16),
    },
    {
      label: "In progress",
      value: String(
        orders.filter((o) => o.status === "Paid" || o.status === "Processing")
          .length,
      ),
      icon: PendingActionsRoundedIcon,
      accent: alpha(color.warning, 0.16),
    },
    {
      label: "Total spent",
      value: formatPrice(spent),
      icon: PaidRoundedIcon,
      accent: alpha(color.info, 0.16),
    },
  ];

  return (
    <Box
      sx={{
        display: "grid",
        gap: 2,
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, 1fr)",
          md: "repeat(4, 1fr)",
        },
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
            <Typography
              sx={{ fontSize: "1.5rem", fontWeight: 700, lineHeight: 1.2 }}
            >
              {value}
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
}