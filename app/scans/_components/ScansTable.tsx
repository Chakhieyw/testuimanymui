"use client";

/**
 * ตารางรายการสแกนของหน้า /scans
 * รับรายการที่กรองแล้วผ่าน props — ไม่ยุ่งกับ state การค้นหา
 */
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import { statusStyles, type Scan } from "../../data/dashboard";
import { slate } from "../../theme/tokens";
import { initials } from "./scanList";

/** สไตล์หัวตาราง — ใช้ซ้ำทุกคอลัมน์ */
const headCellSx = { color: "text.secondary", fontSize: 12 };

export default function ScansTable({ scans }: { scans: Scan[] }) {
  return (
    <TableContainer>
      <Table size="small" aria-label="All scans">
        <TableHead>
          <TableRow>
            <TableCell sx={{ ...headCellSx, pl: 0 }}>Patient</TableCell>
            <TableCell sx={{ ...headCellSx, display: { xs: "none", sm: "table-cell" } }}>
              Region
            </TableCell>
            <TableCell sx={headCellSx}>Status</TableCell>
            <TableCell align="right" sx={{ ...headCellSx, pr: 0 }}>
              Updated
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {scans.length === 0 ? (
            /* กรณีไม่พบผลลัพธ์ — แถวเดียวเต็มความกว้าง */
            <TableRow>
              <TableCell colSpan={4} sx={{ py: 6, textAlign: "center", borderBottom: 0 }}>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  No scans match this filter.
                </Typography>
              </TableCell>
            </TableRow>
          ) : (
            scans.map((scan) => (
              <TableRow
                key={scan.id}
                sx={{
                  "&:last-child td": { borderBottom: 0 },
                  "&:hover": { backgroundColor: slate(0.04) },
                }}
              >
                {/* ผู้ป่วย: avatar + ชื่อ + รหัส */}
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

                {/* บริเวณ — ซ่อนบนมือถือ */}
                <TableCell
                  sx={{ display: { xs: "none", sm: "table-cell" }, color: "text.secondary" }}
                >
                  {scan.region}
                </TableCell>

                {/* สถานะ — สีจาก statusStyles */}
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

                <TableCell align="right" sx={{ color: "text.secondary", fontSize: 12, pr: 0 }}>
                  {scan.updated}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
