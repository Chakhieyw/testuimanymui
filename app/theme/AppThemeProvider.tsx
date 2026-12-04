"use client";

/**
 * ตัวห่อที่ให้ทั้งแอปใช้ MUI theme + CssBaseline
 *
 * ทำไมต้องเป็น client component
 * - ThemeProvider ของ MUI ใช้ React context และ emotion (CSS-in-JS)
 *   ซึ่งทำงานได้เฉพาะฝั่ง client เท่านั้น จึงต้องมี "use client" ที่ไฟล์นี้
 *   แล้ว import ไปใช้ใน `app/layout.tsx` (ซึ่งเป็น server component)
 *
 * ทำไมต้องมี CssBaseline
 * - เป็นการ reset CSS พื้นฐานของเบราว์เซอร์ (margin, box-sizing, พื้นหลัง)
 *   ให้ตรงกับ palette ที่เราตั้งไว้ ทำให้ทุกหน้าเริ่มต้นจากจุดเดียวกัน
 */
import type { ReactNode } from "react";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import theme from "./theme";

/**
 * @param children เนื้อหาทั้งแอป (จาก layout)
 * @returns element ที่ทุก component ข้างในอ่าน theme ได้ผ่าน `sx` และ hook
 */
export default function AppThemeProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
