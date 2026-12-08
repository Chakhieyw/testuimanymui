"use client";

/**
 * ตารางจัดการสินค้าในหน้า admin — ดู/แก้ไข/รีเซ็ตข้อมูลสินค้า
 *
 * - ค้นหาได้ทั้งชื่อ หมวดหมู่ และรหัส
 * - กดปุ่ม "Edit" เปิด dialog แก้ไข (ชื่อ, หมวดหมู่, รายละเอียด, ราคา,
 *   คะแนน, ยอดขาย, ฟอร์แมตไฟล์, ป้าย badge)
 * - บันทึกแล้วหน้าร้าน (/home) เห็นค่าใหม่ทันที เพราะอ่านจาก store เดียวกัน
 * - ป้าย "Edited" หมายถึงสินค้านั้นถูกแก้ทับค่าตั้งต้นไว้ และกด Reset คืนค่าได้
 */
import { useMemo, useState } from "react";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TextField from "@mui/material/TextField";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import RestoreRoundedIcon from "@mui/icons-material/RestoreRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import { alpha } from "@mui/material/styles";
import { formatPrice, type Product } from "../../data/products";
import {
  isOverridden,
  resetProduct,
  useProducts,
} from "../../data/productStore";
import { color, panelSx } from "../../theme/tokens";
import AdminProductDialog from "./AdminProductDialog";

export default function AdminProductsTable() {
  const products = useProducts();
  const [query, setQuery] = useState("");
  /** สินค้าที่กำลังแก้ไข — null = ปิด dialog */
  const [editing, setEditing] = useState<Product | null>(null);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) =>
      [p.id, p.name, p.category, p.description].some((v) =>
        v.toLowerCase().includes(q),
      ),
    );
  }, [products, query]);

  return (
    <Box sx={{ ...panelSx, p: { xs: 2, sm: 3 } }}>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          mb: 2,
        }}
      >
        <Box>
          <Typography variant="h3">Products</Typography>
          <Typography variant="body2" sx={{ color: color.inkMuted }}>
            {rows.length} of {products.length} models — แก้ไขแล้วหน้าร้าน
            อัปเดตทันที
          </Typography>
        </Box>
        <TextField
          size="small"
          placeholder="Search products"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRoundedIcon fontSize="small" />
                </InputAdornment>
              ),
            },
          }}
          sx={{ minWidth: { xs: "100%", sm: 260 } }}
        />
      </Box>

      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Category</TableCell>
              <TableCell align="right">Price</TableCell>
              <TableCell align="right">Rating</TableCell>
              <TableCell align="right">Sold</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((p) => {
              const edited = isOverridden(p.id);
              return (
                <TableRow key={p.id} hover>
                  <TableCell>{p.id}</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>
                    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                      <span>{p.name}</span>
                      {edited && (
                        <Chip
                          size="small"
                          label="Edited"
                          sx={{
                            height: 18,
                            fontSize: 10,
                            bgcolor: alpha(color.warning, 0.16),
                            color: color.warning,
                          }}
                        />
                      )}
                    </Stack>
                  </TableCell>
                  <TableCell>{p.category}</TableCell>
                  <TableCell align="right" sx={{ fontVariantNumeric: "tabular-nums" }}>
                    {formatPrice(p.price)}
                  </TableCell>
                  <TableCell align="right">{p.rating.toFixed(1)}</TableCell>
                  <TableCell align="right">{p.sales}</TableCell>
                  <TableCell align="right">
                    <Stack direction="row" spacing={0.5} sx={{ justifyContent: "flex-end" }}>
                      <Tooltip title="Edit product">
                        <IconButton
                          size="small"
                          aria-label={`Edit ${p.name}`}
                          onClick={() => setEditing(p)}
                        >
                          <EditRoundedIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title={edited ? "Reset to default" : "Not edited yet"}>
                        <span>
                          <IconButton
                            size="small"
                            aria-label={`Reset ${p.name}`}
                            disabled={!edited}
                            onClick={() => resetProduct(p.id)}
                          >
                            <RestoreRoundedIcon fontSize="small" />
                          </IconButton>
                        </span>
                      </Tooltip>
                    </Stack>
                  </TableCell>
                </TableRow>
              );
            })}
            {rows.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ color: color.inkMuted, py: 4 }}>
                  No products found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* dialog แก้ไข — mount เฉพาะตอนเปิด เพื่อให้ state เริ่มใหม่ทุกครั้ง */}
      {editing && (
        <AdminProductDialog
          product={editing}
          onClose={() => setEditing(null)}
        />
      )}

      <Typography variant="caption" sx={{ display: "block", mt: 2, color: color.inkMuted }}>
        การแก้ไขเก็บใน localStorage ของเบราว์เซอร์นี้ — ต่อ API จริงให้เปลี่ยนที่
        data/productStore.ts
      </Typography>
    </Box>
  );
}