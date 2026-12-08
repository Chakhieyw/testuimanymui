/**
 * Section "Practice overview" — หัวข้อ + การ์ดตัวเลข 4 ใบ
 *
 * ไฟล์นี้ทำหน้าที่แค่ "จัดวาง" (layout) เท่านั้น
 * ข้อมูลมาจาก `data.ts` และหน้าตาการ์ดแต่ละใบอยู่ใน `StatCard.tsx`
 */
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import StatCard from "./StatCard";
import { stats } from "../../data/dashboard";
import { alpha } from "@mui/material/styles";
import { color } from "../../theme/tokens";

/**
 * @returns section ที่มีหัวข้อ "Practice overview" และการ์ด 4 ใบ
 */
export default function DashboardStats() {
  return (
    /* aria-labelledby ชี้ไปที่ id ของหัวข้อ ทำให้ screen reader
       อ่านว่า section นี้ชื่ออะไร */
    <section aria-labelledby="practice-overview">
      {/* แถวหัวข้อ: ข้อความชิดซ้าย, chip "Live" ชิดขวา */}
      <Stack
        direction="row"
        spacing={2}
        sx={{
          mb: 2.5,
          alignItems: "flex-end",
          justifyContent: "space-between",
        }}
      >
        <Box>
          {/* id นี้ถูกใช้เป็น anchor จาก footer (#practice-overview) */}
          <Typography id="practice-overview" variant="h2">
            Practice overview
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.5 }}>
            Last 7 days · synced just now
          </Typography>
        </Box>
        <Chip
          size="small"
          label="Live"
          variant="outlined"
          sx={{
            mb: 0.5,
            color: "success.main",
            borderColor: alpha(color.success, 0.35),
            backgroundColor: alpha(color.success, 0.08),
          }}
        />
      </Stack>

      {/* มือถือ 1 คอลัมน์ → จอ sm 2 → จอ lg 4 คอลัมน์ */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} stat={stat} />
        ))}
      </div>
    </section>
  );
}
