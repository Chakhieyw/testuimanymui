/**
 * การ์ดตาราง "Recent scans"
 *
 * โครงสร้าง
 * - หัวการ์ด: ชื่อตาราง + คำอธิบาย + ปุ่ม "View all"
 * - ตาราง: ผู้ป่วย (avatar + id) / บริเวณที่สแกน / สถานะ (chip) / เวลาอัปเดต
 *
 * ข้อมูลมาจาก `data.ts` (mock) — ยังไม่ได้ต่อ API
 */
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import { scans, statusStyles } from "../../data/dashboard";
import { panelSx, slate } from "../../theme/tokens";

/** สไตล์ร่วมของเซลล์หัวตาราง (ใช้ซ้ำทุกคอลัมน์) */
const headCellSx = { color: "text.secondary", fontSize: 12 };

/**
 * แปลงชื่อผู้ป่วยเป็นตัวอักษรย่อ 2 ตัวสำหรับ avatar
 * @example initials("M. Chen") // => "MC"
 */
function initials(name: string) {
  /* ตัดทุกอย่างที่ไม่ใช่ a-z/A-Z (จุด เว้นวรรค) แล้วเอาสองตัวแรก */
  return name.replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase();
}

/**
 * @returns การ์ดที่มีตารางรายการสแกนล่าสุด
 */
export default function RecentScans() {
  return (
    <Paper elevation={0} sx={{ ...panelSx, p: { xs: 2, sm: 3 } }}>
      {/* หัวการ์ด */}
      <Stack
        direction="row"
        spacing={2}
        sx={{ mb: 2, alignItems: "center", justifyContent: "space-between" }}
      >
        <Box>
          <Typography variant="h3">Recent scans</Typography>
          <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.25 }}>
            Reviewed by your clinic this week
          </Typography>
        </Box>
        <Button size="small" sx={{ color: "primary.main", borderRadius: 999 }}>
          View all
        </Button>
      </Stack>

      {/* TableContainer ทำให้ตารางเลื่อนแนวนอนได้ถ้าจอแคบเกิน */}
      <TableContainer>
        <Table size="small" aria-label="Recent scans">
          <TableHead>
            <TableRow>
              {/* pl/pr: 0 = ชิดขอบการ์ดพอดี ไม่ให้เยื้องเข้าไป */}
              <TableCell sx={{ ...headCellSx, pl: 0 }}>Patient</TableCell>
              {/* คอลัมน์ Region ซ่อนบนมือถือ (แสดงเฉพาะ sm ขึ้นไป) */}
              <TableCell
                sx={{ ...headCellSx, display: { xs: "none", sm: "table-cell" } }}
              >
                Region
              </TableCell>
              <TableCell sx={headCellSx}>Status</TableCell>
              <TableCell align="right" sx={{ ...headCellSx, pr: 0 }}>
                Updated
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {/* สร้างแถวจากข้อมูล — key ใช้ id ที่ไม่ซ้ำ */}
            {scans.map((scan) => (
              <TableRow
                key={scan.id}
                sx={{
                  "&:last-child td": { borderBottom: 0 }, // แถวสุดท้ายไม่ต้องมีเส้นล่าง
                  "&:hover": { backgroundColor: slate(0.04) },
                }}
              >
                {/* คอลัมน์ 1: avatar + ชื่อ + รหัสสแกน */}
                <TableCell sx={{ pl: 0 }}>
                  <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
                    <Avatar
                      sx={{
                        width: 30,
                        height: 30,
                        fontSize: 11,
                        color: "text.primary",
                        backgroundColor: slate(0.16),
                      }}
                    >
                      {initials(scan.patient)}
                    </Avatar>
                    <Box>
                      <Typography sx={{ fontSize: 13, fontWeight: 600, lineHeight: 1.2 }}>
                        {scan.patient}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          color: "text.disabled",
                          fontFamily: "var(--font-geist-mono)",
                          fontSize: 10,
                        }}
                      >
                        {scan.id}
                      </Typography>
                    </Box>
                  </Stack>
                </TableCell>

                {/* คอลัมน์ 2: บริเวณที่สแกน (ซ่อนบนมือถือ) */}
                <TableCell
                  sx={{
                    display: { xs: "none", sm: "table-cell" },
                    color: "text.secondary",
                  }}
                >
                  {scan.region}
                </TableCell>

                {/* คอลัมน์ 3: chip สถานะ — สีดูจาก statusStyles[สถานะ] */}
                <TableCell>
                  <Chip
                    label={scan.status}
                    size="small"
                    sx={{
                      height: 22,
                      fontSize: 11,
                      fontWeight: 600,
                      color: statusStyles[scan.status].color,
                      backgroundColor: statusStyles[scan.status].background,
                    }}
                  />
                </TableCell>

                {/* คอลัมน์ 4: เวลาที่อัปเดตล่าสุด */}
                <TableCell
                  align="right"
                  sx={{ color: "text.secondary", fontSize: 12, pr: 0 }}
                >
                  {scan.updated}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
