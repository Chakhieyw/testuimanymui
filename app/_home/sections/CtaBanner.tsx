/**
 * แบนเนอร์ชวนใช้งาน (CTA) ที่วางอยู่เหนือ footer
 *
 * เป็นกล่องพื้นหลังไล่สี (gradient.cta) ที่มี
 * - ฝั่งซ้าย: หัวข้อ + คำอธิบาย
 * - ฝั่งขวา: ปุ่ม "Start a free scan" (mailto) และลิงก์กลับไป viewer
 *
 * ไม่มี state/event handler จึงไม่ต้องมี "use client"
 */
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import { gradient, slate } from "../../theme/tokens";

/**
 * @returns กล่อง CTA (margin-top 10 = เว้นจากเนื้อหาก่อนหน้า)
 */
export default function CtaBanner() {
  return (
    <Box
      sx={{
        mt: 10,
        p: { xs: 3, sm: 5 },
        borderRadius: 4,
        position: "relative",
        overflow: "hidden", // กัน gradient ล้นออกนอกมุมโค้ง
        border: `1px solid ${slate(0.14)}`,
        background: gradient.cta,
      }}
    >
      {/* md ขึ้นไป: ข้อความซ้าย-ปุ่มขวา / จอเล็ก: เรียงลงมา */}
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={3}
        sx={{
          alignItems: { xs: "flex-start", md: "center" },
          justifyContent: "space-between",
        }}
      >
        <div>
          <Typography variant="h2">Ready to inspect your next scan?</Typography>
          <Typography
            variant="body2"
            sx={{ mt: 1, maxWidth: 520, color: "text.secondary" }}
          >
            Start with the sample upper-arch model, or connect your own scanner in
            under two minutes.
          </Typography>
        </div>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
          {/* mailto: เปิดโปรแกรมอีเมลพร้อมหัวข้อที่ตั้งไว้ */}
          <Button
            variant="contained"
            startIcon={<BoltRoundedIcon />}
            href="mailto:hello@odontolab.app?subject=New%20scan"
            sx={{ px: 2.5 }}
          >
            Start a free scan
          </Button>
          {/* anchor ธรรมดา → เลื่อนกลับไปการ์ด 3D (behavior นุ่มนวลมาจาก globals.css) */}
          <Button variant="text" href="#viewer" sx={{ px: 2.5 }}>
            Back to viewer
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
