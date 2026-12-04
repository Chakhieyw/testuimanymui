"use client";

/**
 * การ์ดตัวอย่างสแกน 3D (ตัวที่ผู้ใช้เห็นในหน้าแรก)
 *
 * โครงสร้างการ์ด
 * ┌ หัวการ์ด: ชื่อไฟล์ + จำนวน vertex/face + toolbar ───────────┐
 * │ พื้นที่ WebGL (h-[360px]…) + แสงฟุ้งพื้น + overlay ตอนโหลด   │
 * └ ท้ายการ์ด: คำใบ้การควบคุม + ค่า fov ───────────────────────┘
 *
 * ไฟล์นี้เป็น "สมอง" ของ viewer: เก็บ state แล้วส่งต่อไปให้
 * - ViewerCanvas (ฉาก 3D)
 * - ViewerToolbar (ปุ่มควบคุม)
 * ตัวโมเดล OBJ อยู่ใน TeethModel.tsx
 */
import { useCallback, useRef, useState } from "react";
import { useProgress } from "@react-three/drei";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import RotateRightRoundedIcon from "@mui/icons-material/RotateRightRounded";
import ViewerCanvas, { type OrbitControlsHandle } from "./ViewerCanvas";
import ViewerToolbar from "./ViewerToolbar";
import { CAMERA, MODEL } from "./config";
import { brand, gradient, slate } from "../../theme/tokens";

export default function ObjViewer() {
  /* ---- state ของมุมมอง ---- */
  const [autoRotate, setAutoRotate] = useState(true); // หมุนอัตโนมัติตั้งแต่แรก
  const [wireframe, setWireframe] = useState(false); // โหมดโครงลวด
  const [loaded, setLoaded] = useState(false); // โมเดลพร้อมแสดงหรือยัง

  /* ref ไปยัง OrbitControls เพื่อเรียก reset() ตอนกดปุ่มรีเซ็ต
     (ref ใช้เก็บค่าที่ไม่ต้องให้ component re-render) */
  const controlsRef = useRef<OrbitControlsHandle>(null);

  /* useProgress อ่านเปอร์เซ็นต์การโหลดจาก loader ของ drei
     ใช้โชว์ตัวเลข "Loading scan 42%" ใน overlay */
  const { progress } = useProgress();

  /* useCallback = จำ function ไว้ ไม่สร้างใหม่ทุก render
     (สำคัญเพราะ TeethModel เรียกใน useEffect ซึ่งผูกกับ identity ของ function) */
  const handleModelReady = useCallback(() => setLoaded(true), []);
  const resetView = useCallback(() => controlsRef.current?.reset(), []);

  return (
    <Box
      className="overflow-hidden rounded-3xl"
      sx={{
        border: `1px solid ${slate(0.14)}`,
        background: gradient.viewer,
        /* เงาใหญ่ด้านล่าง + เส้นไฮไลต์บาง ๆ ด้านบน ให้ดูเป็นการ์ดกระจก */
        boxShadow: `0 40px 80px -48px rgba(0, 0, 0, 0.9), inset 0 1px 0 rgba(255, 255, 255, 0.04)`,
      }}
    >
      {/* ---------- หัวการ์ด ---------- */}
      <Box
        className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 sm:px-5"
        sx={{ borderColor: "divider" }}
      >
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
          {/* ไอคอนหมุน 360° ในกล่อง gradient */}
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: 2.5,
              display: "grid",
              placeItems: "center",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              background: gradient.brandLogo,
            }}
          >
            <RotateRightRoundedIcon sx={{ fontSize: 18, color: "primary.main" }} />
          </Box>
          <Box>
            <Typography sx={{ fontSize: 14, fontWeight: 600, lineHeight: 1.25 }}>
              {MODEL.title}
            </Typography>
            {/* ข้อมูลไฟล์ (ตัวเลขจริงจากโมเดล) */}
            <Typography
              variant="caption"
              sx={{ color: "text.secondary", fontFamily: "var(--font-geist-mono)" }}
            >
              {MODEL.fileName} · {MODEL.vertices} vertices · {MODEL.faces} faces
            </Typography>
          </Box>
        </Stack>

        {/* ปุ่มควบคุมทั้งหมดอยู่ใน ViewerToolbar */}
        <ViewerToolbar
          autoRotate={autoRotate}
          wireframe={wireframe}
          onToggleAutoRotate={() => setAutoRotate((value) => !value)}
          onToggleWireframe={() => setWireframe((value) => !value)}
          onReset={resetView}
        />
      </Box>

      {/* ---------- พื้นที่แสดงผล 3D ---------- */}
      {/* relative เพื่อให้ overlay/แสงฟุ้งวางทับ canvas ได้ */}
      <div className="relative h-[360px] sm:h-[440px] lg:h-[500px]">
        <ViewerCanvas
          autoRotate={autoRotate}
          wireframe={wireframe}
          controlsRef={controlsRef}
          onModelReady={handleModelReady}
        />

        {/* แสงฟุ้งจาง ๆ ใต้โมเดล ให้ดูเหมือนมีพื้นที่วาง */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-10 bottom-6 h-24 rounded-[100%] opacity-60 blur-2xl"
          style={{
            background: `radial-gradient(closest-side, ${brand(0.22)}, transparent)`,
          }}
        />

        {/* overlay ตอนโหลด: บัง canvas ไว้จนกว่าโมเดลจะพร้อม */}
        {!loaded && (
          <div className="absolute inset-0 z-10 grid place-items-center bg-[#070d17]/75 backdrop-blur-sm">
            <div className="flex flex-col items-center gap-3">
              <CircularProgress size={34} thickness={3} />
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                Loading scan {Math.round(progress)}%
              </Typography>
            </div>
          </div>
        )}
      </div>

      {/* ---------- ท้ายการ์ด ---------- */}
      <Box
        className="flex flex-wrap items-center justify-between gap-2 border-t px-4 py-3 sm:px-5"
        sx={{ borderColor: "divider" }}
      >
        {/* คำใบ้การใช้งาน (ซ่อนอันสุดท้ายบนมือถือเพราะที่ไม่พอ) */}
        <Stack direction="row" spacing={2.5} sx={{ color: "text.secondary" }}>
          <Typography variant="caption">Drag to orbit</Typography>
          <Typography variant="caption">Scroll to zoom</Typography>
          <Typography
            variant="caption"
            sx={{ display: { xs: "none", sm: "block" } }}
          >
            Right-drag to pan
          </Typography>
        </Stack>
        {/* ค่า fov ดึงจาก config เพื่อไม่ให้ตัวเลขไม่ตรงกับกล้องจริง */}
        <Typography
          variant="caption"
          sx={{ color: "text.disabled", fontFamily: "var(--font-geist-mono)" }}
        >
          fov {CAMERA.fov} · orbit enabled
        </Typography>
      </Box>
    </Box>
  );
}
