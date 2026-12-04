"use client";

/**
 * ปุ่มลอยมุมขวาล่าง (SpeedDial) + snackbar ยืนยันผล
 *
 * การทำงาน
 * 1. กดปุ่มหลัก (FAB) → กางรายการ action ออกมา
 * 2. กด action ใดก็ตาม → ตั้งค่า `message` เป็นข้อความ แล้ว snackbar เด้งขึ้น
 * 3. snackbar ปิดเองใน 2.2 วินาที หรือกดปิดก็ได้
 *
 * ทั้งหมดเป็น demo interaction ยังไม่เชื่อม API จริง
 */
import { useState } from "react";
import Alert from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";
import SpeedDial from "@mui/material/SpeedDial";
import SpeedDialAction from "@mui/material/SpeedDialAction";
import SpeedDialIcon from "@mui/material/SpeedDialIcon";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import PrintRoundedIcon from "@mui/icons-material/PrintRounded";
import SaveRoundedIcon from "@mui/icons-material/SaveRounded";
import ShareRoundedIcon from "@mui/icons-material/ShareRounded";
import { alpha } from "@mui/material/styles";
import { color, gradient, slate } from "../../theme/tokens";

/** รายการ action ที่จะแสดงเมื่อกด FAB (เพิ่มได้ที่นี่) */
const actions = [
  { icon: <ContentCopyRoundedIcon />, name: "Copy link" },
  { icon: <SaveRoundedIcon />, name: "Save scan" },
  { icon: <PrintRoundedIcon />, name: "Print report" },
  { icon: <ShareRoundedIcon />, name: "Share with clinic" },
];

/**
 * @returns ปุ่มลอย + snackbar (ทั้งคู่ถูก fixed/portal จึงไม่กินพื้นที่หน้า)
 */
export default function QuickActionsDial() {
  /* null = ไม่มีข้อความ (snackbar ปิด), string = แสดงข้อความนั้น */
  const [message, setMessage] = useState<string | null>(null);

  /** ปิด snackbar (ใช้ทั้งตอนหมดเวลาและตอนกดกากบาท) */
  const close = () => setMessage(null);

  return (
    <>
      <SpeedDial
        ariaLabel="Quick actions"
        icon={<SpeedDialIcon />}
        sx={{
          /* ตรึงมุมขวาล่าง และยก z-index ให้อยู่เหนือเนื้อหาอื่น */
          position: "fixed",
          right: 24,
          bottom: 24,
          zIndex: 1200,
          /* สไตล์ปุ่มหลัก (FAB) */
          "& .MuiSpeedDial-fab": {
            color: "#04241f",
            backgroundImage: gradient.brandCta,
            boxShadow: `0 18px 40px -14px ${alpha(color.brand, 0.7)}`,
          },
          /* สไตล์ปุ่มย่อยที่กางออกมา (พื้นเข้มขอบบาง) */
          "& .MuiSpeedDialAction-fab": {
            backgroundColor: alpha(color.surface, 0.95),
            color: "text.primary",
            border: `1px solid ${slate(0.18)}`,
          },
        }}
      >
        {/* สร้างปุ่มย่อยจาก array; tooltip ใช้ชื่อเดียวกับ action */}
        {actions.map((action) => (
          <SpeedDialAction
            key={action.name}
            icon={action.icon}
            onClick={() => setMessage(`${action.name} · done`)}
            slotProps={{ tooltip: { title: action.name } }}
          />
        ))}
      </SpeedDial>

      {/* snackbar จะแสดงเมื่อ message ไม่ใช่ null */}
      <Snackbar
        open={message !== null}
        autoHideDuration={2200}
        onClose={close}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity="success"
          variant="filled"
          onClose={close}
          sx={{ borderRadius: 999, px: 2.5 }}
        >
          {message}
        </Alert>
      </Snackbar>
    </>
  );
}
