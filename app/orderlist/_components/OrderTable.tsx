"use client";

/**
 * การ์ดตารางคำสั่งซื้อ — แถวหลัก 1 แถวต่อ 1 ออเดอร์ กดแล้วกางดูรายการสินค้า
 *
 * โครงสร้าง
 * - หัวการ์ด: ชื่อตาราง + จำนวน + ช่องค้นหา
 * - แถวหลัก: รหัส / วันที่ / จำนวนชิ้น / ยอดรวม / สถานะ (chip) / ปุ่มกาง
 * - แถวที่กาง: รายการสินค้าของออเดอร์นั้น (ชื่อ, ราคาต่อหน่วย, จำนวน, รวม)
 */
import { useMemo, useState } from "react";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Collapse from "@mui/material/Collapse";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import { formatPrice } from "../../data/products";
import {
  formatDate,
  orderStatusStyles,
  orderTotal,
  orderUnits,
  type Order,
} from "../../data/orders";
import { color, panelSx, slate } from "../../theme/tokens";

/** สไตล์ร่วมของเซลล์หัวตาราง (ใช้ซ้ำทุกคอลัมน์) */
const headCellSx = { color: "text.secondary", fontSize: 12 };

export default function OrderTable({ orders }: { orders: Order[] }) {
  const [query, setQuery] = useState("");
  /** รหัสออเดอร์ที่กางอยู่ — เปิดได้ทีละหลายออเดอร์ */
  const [expanded, setExpanded] = useState<string[]>([]);

  const toggle = (id: string) =>
    setExpanded((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id],
    );

  /* ค้นจากรหัสออเดอร์ วันที่ สถานะ และชื่อสินค้าภายใน */
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return orders;
    return orders.filter((order) =>
      [order.id, order.status, formatDate(order.placedAt), ...order.items.map((i) => i.name)]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [orders, query]);

  return (
    <Paper elevation={0} sx={{ ...panelSx, p: { xs: 2, sm: 3 } }}>
      {/* หัวการ์ด */}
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
          <Typography variant="h3">Order history</Typography>
          <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.25 }}>
            {visible.length} of {orders.length} orders
          </Typography>
        </Box>
        <TextField
          size="small"
          placeholder="Search orders"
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
          sx={{ minWidth: { xs: "100%", sm: 240 } }}
        />
      </Box>

      <TableContainer>
        <Table size="small" aria-label="Order history">
          <TableHead>
            <TableRow>
              {/* colSpan เผื่อแถวที่กาง (รายละเอียดสินค้า) */}
              <TableCell sx={{ ...headCellSx, pl: 0 }}>Order</TableCell>
              <TableCell sx={headCellSx}>Date</TableCell>
              <TableCell
                align="right"
                sx={{ ...headCellSx, display: { xs: "none", sm: "table-cell" } }}
              >
                Items
              </TableCell>
              <TableCell align="right" sx={headCellSx}>
                Total
              </TableCell>
              <TableCell sx={headCellSx}>Status</TableCell>
              <TableCell align="right" sx={{ ...headCellSx, pr: 0 }} />
            </TableRow>
          </TableHead>

          <TableBody>
            {visible.map((order) => {
              const open = expanded.includes(order.id);
              const style = orderStatusStyles[order.status];

              return (
                <FragmentRow
                  key={order.id}
                  order={order}
                  open={open}
                  onToggle={() => toggle(order.id)}
                  style={style}
                />
              );
            })}

            {visible.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={6}
                  align="center"
                  sx={{ color: "text.secondary", py: 6 }}
                >
                  No orders found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}

/**
 * 1 ออเดอร์ = 2 แถว (แถวหลัก + แถวรายละเอียดที่กางได้)
 * แยกออกมาเป็น component เพื่อให้ React เก็บ state การกางได้ถูกต้อง
 */
function FragmentRow({
  order,
  open,
  onToggle,
  style,
}: {
  order: Order;
  open: boolean;
  onToggle: () => void;
  style: { color: string; background: string };
}) {
  return (
    <>
      <TableRow
        hover
        onClick={onToggle}
        sx={{ cursor: "pointer", "& > *": { borderBottom: open ? "none" : undefined } }}
      >
        <TableCell sx={{ pl: 0, fontWeight: 600 }}>{order.id}</TableCell>
        <TableCell sx={{ color: "text.secondary", fontSize: 12 }}>
          {formatDate(order.placedAt)}
        </TableCell>
        <TableCell
          align="right"
          sx={{ display: { xs: "none", sm: "table-cell" }, color: "text.secondary" }}
        >
          {orderUnits(order)}
        </TableCell>
        <TableCell
          align="right"
          sx={{ fontWeight: 700, fontVariantNumeric: "tabular-nums" }}
        >
          {formatPrice(orderTotal(order))}
        </TableCell>
        <TableCell>
          <Chip
            label={order.status}
            size="small"
            sx={{
              height: 22,
              fontSize: 11,
              fontWeight: 600,
              color: style.color,
              backgroundColor: style.background,
            }}
          />
        </TableCell>
        <TableCell align="right" sx={{ pr: 0 }}>
          <IconButton
            size="small"
            aria-label={open ? "Collapse order" : "Expand order"}
            aria-expanded={open}
            onClick={(event) => {
              /* หยุดไม่ให้คลิก bubbles ไปแถว (จะ toggle ซ้อน) */
              event.stopPropagation();
              onToggle();
            }}
            sx={{
              transform: open ? "rotate(180deg)" : "none",
              transition: "transform 160ms ease",
            }}
          >
            <ExpandMoreRoundedIcon fontSize="small" />
          </IconButton>
        </TableCell>
      </TableRow>

      <TableRow>
        <TableCell colSpan={6} sx={{ p: 0, borderBottom: open ? undefined : "none" }}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ px: { xs: 1, sm: 2 }, py: 1.5, backgroundColor: slate(0.03) }}>
              <Stack spacing={1}>
                {order.items.map((item) => (
                  <Box
                    key={item.productId}
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "1fr auto auto auto",
                      gap: 2,
                      alignItems: "center",
                    }}
                  >
                    <Box>
                      <Typography sx={{ fontSize: 13, fontWeight: 600 }}>
                        {item.name}
                      </Typography>
                      <Typography variant="caption" sx={{ color: color.inkMuted }}>
                        {item.productId}
                      </Typography>
                    </Box>
                    <Typography variant="body2" sx={{ color: "text.secondary" }}>
                      {formatPrice(item.price)} × {item.quantity}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}
                    >
                      {formatPrice(item.price * item.quantity)}
                    </Typography>
                    <Box sx={{ width: 24 }} />
                  </Box>
                ))}

                {order.discount > 0 && (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      pt: 1,
                      borderTop: "1px dashed",
                      borderColor: "divider",
                    }}
                  >
                    <Typography variant="body2" sx={{ color: "text.secondary" }}>
                      Discount
                    </Typography>
                    <Typography variant="body2" sx={{ color: color.success }}>
                      −{formatPrice(order.discount)}
                    </Typography>
                  </Box>
                )}

                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    Total
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: 700, fontVariantNumeric: "tabular-nums" }}
                  >
                    {formatPrice(orderTotal(order))}
                  </Typography>
                </Box>
              </Stack>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
}