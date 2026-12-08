"use client";

/**
 * ส่วนแสดงสินค้า: ช่องค้นหา + ตัวกรองหมวดหมู่ + ตาราง (grid) ของการ์ดสินค้า
 */
import { useMemo, useState } from "react";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import InputAdornment from "@mui/material/InputAdornment";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import { categories, type Product, type ProductCategory } from "../../data/products";
import { useProducts } from "../../data/productStore";
import { brand, color, slate } from "../../theme/tokens";
import ProductCard from "./ProductCard";

/**
 * @param onAdd เรียกเมื่อผู้ใช้กดเพิ่มสินค้าลงตะกร้า
 */
export default function ProductGrid({ onAdd }: { onAdd: (product: Product) => void }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ProductCategory | "All">("All");
  /* อ่านจาก store — ถ้า admin แก้ไขสินค้า หน้าร้านอัปเดตตามทันที */
  const products = useProducts();

  /* กรองตามหมวดหมู่ + คำค้น (ชื่อหรือรายละเอียด) */
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (q === "" || `${p.name} ${p.description}`.toLowerCase().includes(q)),
    );
  }, [products, query, category]);

  return (
    <section>
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={2}
        sx={{ alignItems: { md: "center" }, justifyContent: "space-between", mb: 3 }}
      >
        {/* ตัวกรองหมวดหมู่ */}
        <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap", rowGap: 1 }}>
          {(["All", ...categories] as const).map((item) => {
            const active = item === category;
            return (
              <Chip
                key={item}
                label={item}
                onClick={() => setCategory(item)}
                sx={{
                  color: active ? color.brandLight : color.inkMuted,
                  backgroundColor: active ? brand(0.14) : slate(0.08),
                  border: "1px solid",
                  borderColor: active ? brand(0.4) : "transparent",
                }}
              />
            );
          })}
        </Stack>

        <TextField
          size="small"
          placeholder="Search models"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          sx={{ minWidth: { md: 280 } }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRoundedIcon fontSize="small" />
                </InputAdornment>
              ),
            },
          }}
        />
      </Stack>

      {visible.length === 0 ? (
        <Typography sx={{ py: 8, textAlign: "center", color: color.inkMuted }}>
          No models match your search.
        </Typography>
      ) : (
        <Box
          sx={{
            display: "grid",
            gap: 3,
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, minmax(0, 1fr))",
              lg: "repeat(3, minmax(0, 1fr))",
            },
          }}
        >
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} onAdd={onAdd} />
          ))}
        </Box>
      )}
    </section>
  );
}
