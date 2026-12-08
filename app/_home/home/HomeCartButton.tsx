"use client";

/**
 * ปุ่มตะกร้าสินค้า + badge แสดงจำนวนสินค้า สำหรับ App bar ของหน้า Home
 */
import Badge from "@mui/material/Badge";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import { useRouter } from "next/navigation";
import ShoppingCartRoundedIcon from "@mui/icons-material/ShoppingCartRounded";

type HomeCartButtonProps = {
  /** จำนวนสินค้าในตะกร้า */
  count: number;
  onClick?: () => void;
};

export default function HomeCartButton({ count, onClick }: HomeCartButtonProps) {
  const router = useRouter();

  return (
    <Tooltip title="My orders">
      <IconButton
        aria-label="My orders"
        /* ไม่ได้ส่ง onClick มา = พาไปหน้าคำสั่งซื้อ (ค่าเริ่มต้น) */
        onClick={onClick ?? (() => router.push("/orderlist"))}
        sx={{ color: "text.secondary" }}
      >
        <Badge badgeContent={count} color="primary">
          <ShoppingCartRoundedIcon />
        </Badge>
      </IconButton>
    </Tooltip>
  );
}
