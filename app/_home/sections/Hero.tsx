"use client";

/**
 * ส่วนหัวของหน้า (Hero) — ข้อความโปรโมท + ปุ่ม + ตัวเลขสรุป + ตัวอย่าง 3D
 *
 * โครงสร้าง: grid 2 คอลัมน์บนจอใหญ่
 *   ซ้าย  = ข้อความ (chip, พาดหัว, คำอธิบาย, ปุ่ม, ตัวเลข 3 ช่อง)
 *   ขวา   = <ViewerPreview /> ซึ่งเป็น component ที่แยก chunk ของ 3D ไว้
 *
 * ไฟล์นี้เป็น client component เพราะมี onClick (เลื่อนหน้าจอ)
 */
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import ViewerPreview from "../viewer/ViewerPreview";
import { brand } from "../../theme/tokens";

/** ตัวเลขสั้น ๆ ใต้ปุ่ม — มาจากค่าจริงของโมเดลในไฟล์ OBJ */
const facts = [
  { value: "11.2k", label: "vertices" },
  { value: "1.6 MB", label: "OBJ scan" },
  { value: "360°", label: "free orbit" },
];

/**
 * เลื่อนหน้าจอไปที่การ์ด viewer แบบนุ่มนวล
 * ใช้ id="viewer" ที่ถูกวางไว้ใน ViewerPreview
 */
function scrollToViewer() {
  document
    .getElementById("viewer")
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/**
 * @returns section hero (ข้อความ + ตัวอย่าง 3D)
 */
export default function Hero() {
  return (
    /* lg:grid-cols-[...] = 2 คอลัมน์สัดส่วน 1 : 1.15 บนจอใหญ่
       จอเล็กจะเรียงซ้อนเป็นคอลัมน์เดียว (ค่าเริ่มต้นของ grid) */
    <section className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-14">
      <div>
        {/* ป้ายเล็กบอกว่ามีตัวอย่าง 3D ให้ดูจริง */}
        <Chip
          icon={<AutoAwesomeRoundedIcon sx={{ fontSize: 16 }} />}
          label="Live 3D preview · OBJ"
          sx={{
            height: 32,
            pl: 0.5,
            color: "primary.light",
            backgroundColor: brand(0.08),
            border: `1px solid ${brand(0.26)}`,
            "& .MuiChip-icon": { color: "primary.main" },
          }}
        />

        {/* พาดหัวหลัก: ครึ่งหลังใช้คลาส text-gradient (นิยามใน globals.css) */}
        <Typography variant="h1" component="h1" sx={{ mt: 3, textWrap: "balance" }}>
          See every tooth in{" "}
          <span className="text-gradient">three dimensions</span>.
        </Typography>

        {/* คำอธิบายสั้น ๆ */}
        <Typography
          variant="body1"
          sx={{
            mt: 2.5,
            maxWidth: 480,
            color: "text.secondary",
            fontSize: "1.05rem",
          }}
        >
          Orbit a real dental scan straight in the browser. Inspect enamel, occlusal
          surfaces and arch alignment frame by frame — no plugins, no installs, just
          WebGL.
        </Typography>

        {/* ปุ่มหลัก 2 ปุ่ม: เรียงแถวบนจอ sm ขึ้นไป / เรียงตั้งบนมือถือ */}
        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ mt: 4 }}>
          <Button variant="contained" size="large" onClick={scrollToViewer} sx={{ px: 3 }}>
            Open the viewer
          </Button>
          <Button
            variant="outlined"
            size="large"
            href="mailto:hello@odontolab.app"
            sx={{ px: 3 }}
          >
            Book a demo
          </Button>
        </Stack>

        {/* ตัวเลข 3 ช่อง คั่นด้วยเส้นบน (border-t) เพื่อแบ่งโซนข้อความ */}
        <div className="mt-9 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-6">
          {facts.map((fact) => (
            <div key={fact.label}>
              <Typography
                sx={{
                  fontSize: 22,
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.1,
                }}
              >
                {fact.value}
              </Typography>
              <Typography
                sx={{
                  mt: 0.5,
                  fontSize: 11,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "text.secondary",
                }}
              >
                {fact.label}
              </Typography>
            </div>
          ))}
        </div>
      </div>

      {/* ตัวอย่าง 3D — ตัว component จัดการ loading และ WebGL เองทั้งหมด */}
      <ViewerPreview />
    </section>
  );
}
