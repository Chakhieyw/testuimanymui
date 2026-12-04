"use client";

/**
 * หน้า Scans (/scans) — รายการสแกนทั้งหมดของคลินิก
 *
 * เพิ่มขึ้นมาเพื่อทดสอบ App Router: ไฟล์นี้อยู่ที่ app/scans/page.tsx
 * จึงกลายเป็น route `/scans` โดยอัตโนมัติ โดยยังใช้ layout เดิมจาก app/layout.tsx
 *
 * โครงสร้างคล้ายหน้าแรก:
 * - AmbientBackdrop + AppHeader + Container + SiteFooter
 * - เนื้อหาหลักเป็นตารางสแกนเต็มหน้า + ตัวกรองสถานะ
 *
 * ข้อมูลยังเป็น mock จาก components/dashboard/data.ts
 * (ขยายเป็นรายการยาวกว่า RecentScans บนหน้าแรกเล็กน้อย)
 */
import { useMemo, useState } from "react";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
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
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import InputAdornment from "@mui/material/InputAdornment";
import Link from "next/link";
import AmbientBackdrop from "../components/layout/AmbientBackdrop";
import AppHeader from "../components/layout/AppHeader";
import SiteFooter from "../components/layout/SiteFooter";
import {
  scans as recentScans,
  statusStyles,
  type Scan,
  type ScanStatus,
} from "../components/dashboard/data";
import { brand, panelSx, slate } from "../theme/tokens";

/** ตัวกรองสถานะ — "All" = แสดงทุกแถว */
type StatusFilter = "All" | ScanStatus;

/** รายการตัวกรองที่แสดงเป็น chip */
const FILTERS: StatusFilter[] = ["All", "Reviewed", "In review", "Queued"];

/**
 * ขยาย mock data ให้ยาวกว่าหน้าแรกเล็กน้อย
 * (ต่อท้ายรายการเดิมด้วยเคสสมมติอีก 4 รายการ)
 */
const allScans: Scan[] = [
  ...recentScans,
  {
    patient: "L. Nguyen",
    id: "SCN-1032",
    region: "Lower arch",
    status: "Reviewed",
    updated: "5 hr ago",
  },
  {
    patient: "J. Patel",
    id: "SCN-1029",
    region: "Full jaw",
    status: "In review",
    updated: "Yesterday",
  },
  {
    patient: "E. Rossi",
    id: "SCN-1024",
    region: "Upper arch",
    status: "Queued",
    updated: "Yesterday",
  },
  {
    patient: "H. Kim",
    id: "SCN-1018",
    region: "Lower arch",
    status: "Reviewed",
    updated: "2 days ago",
  },
];

/** สไตล์หัวตาราง — ใช้ซ้ำทุกคอลัมน์ */
const headCellSx = { color: "text.secondary", fontSize: 12 };

/**
 * แปลงชื่อผู้ป่วยเป็นตัวอักษรย่อ 2 ตัวสำหรับ avatar
 * @example initials("M. Chen") // => "MC"
 */
function initials(name: string) {
  return name.replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase();
}

/**
 * หน้า /scans — รายการสแกนทั้งหมด + ค้นหา + กรองสถานะ
 */
export default function ScansPage() {
  /* คำค้นหา (กรองชื่อผู้ป่วย / รหัสสแกน / บริเวณ) */
  const [query, setQuery] = useState("");
  /* สถานะที่เลือก — ค่าเริ่มต้นแสดงทุกสถานะ */
  const [filter, setFilter] = useState<StatusFilter>("All");

  /**
   * กรองรายการตาม query + status
   * useMemo: คำนวณใหม่เฉพาะเมื่อ query หรือ filter เปลี่ยน
   * (ไม่ต้องกรองซ้ำทุกครั้งที่ parent re-render)
   */
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allScans.filter((scan) => {
      const matchStatus = filter === "All" || scan.status === filter;
      if (!matchStatus) return false;
      if (!q) return true;
      return (
        scan.patient.toLowerCase().includes(q) ||
        scan.id.toLowerCase().includes(q) ||
        scan.region.toLowerCase().includes(q)
      );
    });
  }, [query, filter]);

  return (
    /* relative + flex-1: ให้ main ขยายเต็มพื้นที่ที่ layout เหลือให้ */
    <main className="relative flex-1">
      {/* พื้นหลังตกแต่ง (grid + แสงฟุ้ง) — ใช้ชุดเดียวกับหน้าแรก */}
      <AmbientBackdrop />
      <AppHeader />

      <Container maxWidth="lg" sx={{ pt: { xs: 4, sm: 6 }, pb: 12 }}>
        {/* หัวหน้า: ปุ่มกลับ + ชื่อหน้า + คำอธิบาย */}
        <Stack spacing={1.5} sx={{ mb: 3 }}>
          <Button
            component={Link}
            href="/"
            size="small"
            startIcon={<ArrowBackRoundedIcon />}
            sx={{
              alignSelf: "flex-start",
              color: "text.secondary",
              borderRadius: 999,
              px: 1.25,
              "&:hover": { color: "text.primary", backgroundColor: slate(0.1) },
            }}
          >
            Back to overview
          </Button>

          <Box>
            <Typography variant="h2" sx={{ fontSize: { xs: 28, sm: 34 }, fontWeight: 700 }}>
              All scans
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.5 }}>
              Search and filter every scan in your clinic queue
            </Typography>
          </Box>
        </Stack>

        {/* แถบเครื่องมือ: ช่องค้นหา + chip กรองสถานะ */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          sx={{ mb: 2.5, alignItems: { sm: "center" }, justifyContent: "space-between" }}
        >
          <TextField
            size="small"
            placeholder="Search patient, ID, or region…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            sx={{
              width: { xs: "100%", sm: 320 },
              "& .MuiOutlinedInput-root": {
                borderRadius: 999,
                backgroundColor: slate(0.04),
              },
            }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchRoundedIcon sx={{ fontSize: 18, color: "text.disabled" }} />
                  </InputAdornment>
                ),
              },
            }}
          />

          {/* กลุ่ม chip กรอง — ตัวที่เลือกจะมีพื้น brand จาง ๆ */}
          <Stack direction="row" spacing={0.75} sx={{ flexWrap: "wrap", gap: 0.75 }}>
            {FILTERS.map((item) => {
              const active = filter === item;
              return (
                <Chip
                  key={item}
                  label={item}
                  size="small"
                  clickable
                  onClick={() => setFilter(item)}
                  sx={{
                    fontWeight: active ? 600 : 500,
                    color: active ? "primary.light" : "text.secondary",
                    backgroundColor: active ? brand(0.14) : slate(0.06),
                    border: "1px solid",
                    borderColor: active ? brand(0.35) : slate(0.12),
                    "&:hover": {
                      backgroundColor: active ? brand(0.2) : slate(0.12),
                    },
                  }}
                />
              );
            })}
          </Stack>
        </Stack>

        {/* การ์ดตารางรายการสแกน */}
        <Paper elevation={0} sx={{ ...panelSx, p: { xs: 2, sm: 3 } }}>
          <Stack
            direction="row"
            spacing={2}
            sx={{ mb: 2, alignItems: "center", justifyContent: "space-between" }}
          >
            <Box>
              <Typography variant="h3">Scan queue</Typography>
              <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.25 }}>
                {filtered.length} result{filtered.length === 1 ? "" : "s"}
                {filter !== "All" ? ` · ${filter}` : ""}
                {query.trim() ? ` · “${query.trim()}”` : ""}
              </Typography>
            </Box>
          </Stack>

          <TableContainer>
            <Table size="small" aria-label="All scans">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ ...headCellSx, pl: 0 }}>Patient</TableCell>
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
                {filtered.length === 0 ? (
                  /* กรณีไม่พบผลลัพธ์ — แถวเดียวเต็มความกว้าง */
                  <TableRow>
                    <TableCell colSpan={4} sx={{ py: 6, textAlign: "center", borderBottom: 0 }}>
                      <Typography variant="body2" sx={{ color: "text.secondary" }}>
                        No scans match this filter.
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  filtered.map((scan) => (
                    <TableRow
                      key={scan.id}
                      sx={{
                        "&:last-child td": { borderBottom: 0 },
                        "&:hover": { backgroundColor: slate(0.04) },
                      }}
                    >
                      {/* คอลัมน์ผู้ป่วย: avatar + ชื่อ + รหัส */}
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
                            <Typography
                              sx={{ fontSize: 13, fontWeight: 600, lineHeight: 1.2 }}
                            >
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
                        sx={{
                          display: { xs: "none", sm: "table-cell" },
                          color: "text.secondary",
                        }}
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

                      <TableCell
                        align="right"
                        sx={{ color: "text.secondary", fontSize: 12, pr: 0 }}
                      >
                        {scan.updated}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>

        <SiteFooter />
      </Container>
    </main>
  );
}
