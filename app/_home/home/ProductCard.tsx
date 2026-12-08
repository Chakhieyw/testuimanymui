/**
 * การ์ดสินค้า 1 ชิ้น: รูปปก + ชื่อ + รายละเอียด + ราคา + ปุ่มเพิ่มลงตะกร้า
 */
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import AddShoppingCartRoundedIcon from "@mui/icons-material/AddShoppingCartRounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import { formatPrice, type Product } from "../../data/products";
import { brand, color, panelSx, slate } from "../../theme/tokens";

/**
 * @param product ข้อมูลสินค้า (มาจาก data/products.ts)
 * @param onAdd เรียกเมื่อกดปุ่มเพิ่มลงตะกร้า
 */
export default function ProductCard({
  product,
  onAdd,
}: {
  product: Product;
  onAdd: (product: Product) => void;
}) {
  const Icon = product.icon;

  return (
    <Paper
      elevation={0}
      sx={{
        ...panelSx,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        transition: "transform 160ms ease, border-color 160ms ease",
        "&:hover": { transform: "translateY(-2px)", borderColor: brand(0.35) },
      }}
    >
      {/* รูปปก (ใช้ไอคอนแทนภาพ 3D ไปก่อน) */}
      <Box
        sx={{
          position: "relative",
          height: 150,
          display: "grid",
          placeItems: "center",
          backgroundColor: product.accent,
          borderBottom: "1px solid",
          borderColor: slate(0.12),
        }}
      >
        <Icon sx={{ fontSize: 64, color: color.brandLight }} />
        {product.badge && (
          <Chip
            label={product.badge}
            size="small"
            sx={{
              position: "absolute",
              top: 12,
              left: 12,
              height: 20,
              fontSize: 11,
              fontWeight: 700,
              color: color.canvas,
              backgroundColor: color.brand,
            }}
          />
        )}
      </Box>

      <Stack spacing={1.25} sx={{ p: 2.5, flex: 1 }}>
        <Typography variant="caption" sx={{ color: color.inkMuted, letterSpacing: "0.06em", textTransform: "uppercase" }}>
          {product.category}
        </Typography>
        <Typography sx={{ fontSize: 17, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.25 }}>
          {product.name}
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          {product.description}
        </Typography>

        {/* ฟอร์แมตไฟล์ */}
        <Stack direction="row" spacing={0.75}>
          {product.formats.map((format) => (
            <Chip
              key={format}
              label={format}
              size="small"
              sx={{ height: 20, fontSize: 11, backgroundColor: slate(0.12) }}
            />
          ))}
        </Stack>

        {/* คะแนน + ยอดขาย */}
        <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
          <StarRoundedIcon sx={{ fontSize: 18, color: color.warning }} />
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {product.rating.toFixed(1)}
          </Typography>
          <Typography variant="caption" sx={{ color: color.inkMuted }}>
            · {product.sales} sold
          </Typography>
        </Stack>

        <Box sx={{ flexGrow: 1 }} />

        {/* ราคา + ปุ่ม */}
        <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between", pt: 1 }}>
          <Typography sx={{ fontSize: 22, fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>
            {formatPrice(product.price)}
          </Typography>
          <Button
            variant="outlined"
            size="small"
            startIcon={<AddShoppingCartRoundedIcon />}
            onClick={() => onAdd(product)}
            sx={{ borderRadius: 999 }}
          >
            Add
          </Button>
        </Stack>
      </Stack>
    </Paper>
  );
}
