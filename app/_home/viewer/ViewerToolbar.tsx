"use client";

/**
 * กลุ่มปุ่มควบคุมมุมมองของการ์ด viewer
 *
 * รับสถานะและ callback จาก parent (ObjViewer) ทั้งหมด
 * ไฟล์นี้จึงไม่มี state ของตัวเอง — ง่ายต่อการทดสอบและอ่าน
 *
 * ปุ่มที่แสดง: ป้าย OBJ, เปิด/ปิด auto-orbit, เปิด/ปิด wireframe, รีเซ็ตมุมมอง
 */
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import GridOnRoundedIcon from "@mui/icons-material/GridOnRounded";
import RestartAltRoundedIcon from "@mui/icons-material/RestartAltRounded";
import RotateRightRoundedIcon from "@mui/icons-material/RotateRightRounded";
import { slate } from "../../theme/tokens";
import { MODEL } from "./config";

type Props = {
  autoRotate: boolean;
  wireframe: boolean;
  onToggleAutoRotate: () => void;
  onToggleWireframe: () => void;
  onReset: () => void;
};

export default function ViewerToolbar({
  autoRotate,
  wireframe,
  onToggleAutoRotate,
  onToggleWireframe,
  onReset,
}: Props) {
  return (
    <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
      {/* ป้ายบอกนามสกุลไฟล์ของโมเดล */}
      <Chip
        label={MODEL.format}
        size="small"
        variant="outlined"
        sx={{
          height: 22,
          fontSize: 10,
          letterSpacing: "0.08em",
          color: "text.secondary",
          borderColor: slate(0.25),
        }}
      />

      {/* ปุ่มสลับการหมุนอัตโนมัติ — tooltip เปลี่ยนข้อความตามสถานะ */}
      <Tooltip title={autoRotate ? "Stop auto-orbit" : "Start auto-orbit"}>
        <IconButton
          size="small"
          aria-label="Toggle auto-orbit"
          aria-pressed={autoRotate}
          color={autoRotate ? "primary" : "default"}
          onClick={onToggleAutoRotate}
        >
          <RotateRightRoundedIcon fontSize="small" />
        </IconButton>
      </Tooltip>

      {/* ปุ่มสลับ wireframe */}
      <Tooltip title="Toggle wireframe">
        <IconButton
          size="small"
          aria-label="Toggle wireframe"
          aria-pressed={wireframe}
          color={wireframe ? "primary" : "default"}
          onClick={onToggleWireframe}
        >
          <GridOnRoundedIcon fontSize="small" />
        </IconButton>
      </Tooltip>

      {/* ปุ่มรีเซ็ตมุมมองกลับไปค่าเริ่มต้น */}
      <Tooltip title="Reset view">
        <IconButton size="small" aria-label="Reset view" onClick={onReset}>
          <RestartAltRoundedIcon fontSize="small" />
        </IconButton>
      </Tooltip>
    </Stack>
  );
}
