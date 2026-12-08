"use client";

/**
 * Dialog แก้ไขข้อมูลสินค้า (ใช้ในหน้า admin)
 *
 * ฟิลด์ที่แก้ได้: ชื่อ, หมวดหมู่, รายละเอียด, ราคา, คะแนน, ยอดขาย,
 * ฟอร์แมตไฟล์ (คั่นด้วยจุลภาค) และป้าย badge
 *
 * ตรวจค่าก่อนบันทึก: ชื่อต้องไม่ว่าง, ราคา/คะแนน/ยอดขายต้องเป็นตัวเลขที่ไม่ติดลบ
 * บันทึกแล้วเรียก updateProduct ซึ่งจะแจ้ง store ให้ทุกหน้าอัปเดตตาม
 */
import { useState, type FormEvent } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { categories, type Product, type ProductCategory } from "../../data/products";
import { toDraft, updateProduct } from "../../data/productStore";
import { color, gradient } from "../../theme/tokens";

type Props = {
  product: Product;
  onClose: () => void;
};

export default function AdminProductDialog({ product, onClose }: Props) {
  const initial = toDraft(product);
  const [name, setName] = useState(initial.name);
  const [category, setCategory] = useState<ProductCategory>(initial.category);
  const [description, setDescription] = useState(initial.description);
  /* ช่องตัวเลขเก็บเป็นข้อความเพื่อให้พิมพ์ค้าง/ลบได้ แล้วค่อยแปลงตอนบันทึก */
  const [price, setPrice] = useState(String(initial.price));
  const [rating, setRating] = useState(String(initial.rating));
  const [sales, setSales] = useState(String(initial.sales));
  const [formats, setFormats] = useState(initial.formats.join(", "));
  const [badge, setBadge] = useState(initial.badge);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const priceValue = Number(price);
    const ratingValue = Number(rating);
    const salesValue = Number(sales);

    if (!name.trim()) return setError("Name cannot be empty");
    if (!Number.isFinite(priceValue) || priceValue < 0)
      return setError("Price must be a number of 0 or more");
    if (!Number.isFinite(ratingValue) || ratingValue < 0 || ratingValue > 5)
      return setError("Rating must be between 0 and 5");
    if (!Number.isFinite(salesValue) || salesValue < 0)
      return setError("Sales must be a number of 0 or more");

    /* "OBJ, STL" -> ["OBJ", "STL"] (ตัดช่องว่าง/ตัวว่างทิ้ง) */
    const formatList = formats
      .split(",")
      .map((f) => f.trim().toUpperCase())
      .filter(Boolean);

    updateProduct(product.id, {
      name: name.trim(),
      category,
      description: description.trim(),
      price: priceValue,
      rating: ratingValue,
      sales: salesValue,
      formats: formatList,
      badge: badge.trim(),
    });

    onClose();
  };

  return (
    <Dialog open onClose={onClose} maxWidth="sm" fullWidth>
      <Box component="form" onSubmit={handleSubmit}>
        <DialogTitle sx={{ fontWeight: 700 }}>
          Edit product
          <Typography variant="body2" sx={{ color: color.inkMuted, mt: 0.5 }}>
            {product.id}
          </Typography>
        </DialogTitle>

        <DialogContent>
          <Stack spacing={2.5} sx={{ mt: 1 }}>
            {error && <Alert severity="error">{error}</Alert>}

            <TextField
              label="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              fullWidth
            />

            <TextField
              select
              label="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value as ProductCategory)}
              fullWidth
            >
              {categories.map((item) => (
                <MenuItem key={item} value={item}>
                  {item}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              label="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              multiline
              minRows={2}
              fullWidth
            />

            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <TextField
                label="Price (USD)"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                type="number"
                slotProps={{ htmlInput: { min: 0, step: 1 } }}
                fullWidth
              />
              <TextField
                label="Rating (0-5)"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                type="number"
                slotProps={{ htmlInput: { min: 0, max: 5, step: 0.1 } }}
                fullWidth
              />
              <TextField
                label="Sold"
                value={sales}
                onChange={(e) => setSales(e.target.value)}
                type="number"
                slotProps={{ htmlInput: { min: 0, step: 1 } }}
                fullWidth
              />
            </Stack>

            <TextField
              label="Formats"
              value={formats}
              onChange={(e) => setFormats(e.target.value)}
              helperText="คั่นด้วยจุลภาค เช่น OBJ, STL, GLB"
              fullWidth
            />

            <TextField
              label="Badge"
              value={badge}
              onChange={(e) => setBadge(e.target.value)}
              helperText="เว้นว่างได้ เช่น Best seller, New"
              fullWidth
            />
          </Stack>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={onClose} sx={{ color: color.inkMuted }}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            sx={{
              backgroundImage: gradient.brandCta,
              color: color.canvas,
              fontWeight: 700,
            }}
          >
            Save changes
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}