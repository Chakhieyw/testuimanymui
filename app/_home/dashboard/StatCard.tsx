/**
 * การ์ดตัวเลข 1 ใบ (KPI tile) ใช้ใน section "Practice overview"
 *
 * รับข้อมูลทั้งหมดมาทาง prop `stat` ตัวเดียว แล้วแสดงเป็น
 *   [ไอคอน]                    [delta]
 *   ตัวเลขใหญ่
 *   ป้ายชื่อ
 */
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Stat } from "../../data/dashboard";
import { brand, panelSx } from "../../theme/tokens";

/**
 * @param stat ข้อมูลของการ์ด 1 ใบ (มาจาก `data.ts`)
 */
export default function StatCard({ stat }: { stat: Stat }) {
  /* ต้องตั้งชื่อตัวแปรขึ้นต้นด้วยตัวพิมพ์ใหญ่ เพราะ JSX มองว่าเป็น component
     (<Icon /> ไม่ใช่ <icon />) */
  const Icon = stat.icon;

  return (
    <Paper
      elevation={0}
      sx={{
        /* panelSx = ขอบ + radius + gradient พื้นหลังกลาง (theme/tokens.ts) */
        ...panelSx,
        p: 2.5,
        transition: "transform 160ms ease, border-color 160ms ease",
        /* ยกการ์ดขึ้นเล็กน้อยและเปลี่ยนสีขอบเมื่อเอาเมาส์วาง */
        "&:hover": {
          transform: "translateY(-2px)",
          borderColor: brand(0.35),
        },
      }}
    >
      {/* แถวบน: ไอคอนในกล่องสีจาง + ค่า delta ชิดขวา */}
      <Stack
        direction="row"
        sx={{ alignItems: "center", justifyContent: "space-between" }}
      >
        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: 2,
            display: "grid",
            placeItems: "center", // จัดไอคอนให้อยู่กลางกล่อง
            color: "primary.main",
            backgroundColor: stat.accent,
            border: "1px solid rgba(255, 255, 255, 0.06)",
          }}
        >
          <Icon fontSize="small" />
        </Box>
        <Typography
          variant="caption"
          sx={{
            fontWeight: 600,
            /* เขียวถ้าดีขึ้น แดงถ้าแย่ลง */
            color: stat.positive ? "success.main" : "error.main",
          }}
        >
          {stat.delta}
        </Typography>
      </Stack>

      {/* ตัวเลขหลัก — tabular-nums ทำให้หลักเลขตรงกันไม่กระตุก */}
      <Typography
        sx={{
          mt: 2,
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: "-0.04em",
          lineHeight: 1.1,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {stat.value}
      </Typography>
      <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.5 }}>
        {stat.label}
      </Typography>
    </Paper>
  );
}
