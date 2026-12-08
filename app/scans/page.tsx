"use client";

/**
 * หน้า Scans (/scans) — รายการสแกนทั้งหมดของคลินิก
 *
 * ไฟล์นี้อยู่ที่ app/scans/page.tsx จึงเป็น route `/scans` อัตโนมัติ
 * และทำหน้าที่แค่ "ประกอบ" + เก็บ state (คำค้นหา / ตัวกรอง)
 *
 *   components/layout/  พื้นหลัง, header, footer (ใช้ร่วมกับหน้าแรก)
 *   components/scans/  toolbar, ตาราง, ข้อมูล + logic การกรอง
 */
import { useMemo, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import Link from "next/link";
import AmbientBackdrop from "../components/layout/AmbientBackdrop";
import AppHeader from "../components/layout/AppHeader";
import SiteFooter from "../components/layout/SiteFooter";
import ScansTable from "./_components/ScansTable";
import ScansToolbar from "./_components/ScansToolbar";
import { allScans, filterScans, type StatusFilter } from "./_components/scanList";
import { panelSx, slate } from "../theme/tokens";

/**
 * หน้า /scans — รายการสแกนทั้งหมด + ค้นหา + กรองสถานะ
 */
export default function ScansPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<StatusFilter>("All");

  /* คำนวณใหม่เฉพาะเมื่อ query หรือ filter เปลี่ยน */
  const filtered = useMemo(() => filterScans(allScans, query, filter), [query, filter]);

  return (
    <main className="relative flex-1">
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

        <ScansToolbar
          query={query}
          onQueryChange={setQuery}
          filter={filter}
          onFilterChange={setFilter}
        />

        {/* การ์ดตารางรายการสแกน */}
        <Paper elevation={0} sx={{ ...panelSx, p: { xs: 2, sm: 3 } }}>
          <Box sx={{ mb: 2 }}>
            <Typography variant="h3">Scan queue</Typography>
            <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.25 }}>
              {filtered.length} result{filtered.length === 1 ? "" : "s"}
              {filter !== "All" ? ` · ${filter}` : ""}
              {query.trim() ? ` · “${query.trim()}”` : ""}
            </Typography>
          </Box>

          <ScansTable scans={filtered} />
        </Paper>

        <SiteFooter />
      </Container>
    </main>
  );
}
