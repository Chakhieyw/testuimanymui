/**
 * Root layout — "โครงเอกสาร" ที่ครอบทุกหน้า
 *
 * หน้าที่มีแค่ 3 อย่าง
 * 1. โหลดฟอนต์ Geist / Geist Mono แล้วผูกเป็น CSS variable
 * 2. ประกาศ metadata (title/description) ให้ SEO และแท็บเบราว์เซอร์
 * 3. ครอบ children ด้วย AppThemeProvider เพื่อให้ทั้งแอปใช้ MUI theme เดียวกัน
 *
 * ส่วน "เนื้อหาหน้า" ทั้งหมดอยู่ใน `app/page.tsx`
 */
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import AppThemeProvider from "./theme/AppThemeProvider";
import "./globals.css";

/* next/font จะดาวน์โหลดฟอนต์ตอน build และ self-host ให้
   `variable` คือชื่อ CSS variable ที่จะถูกใช้ใน theme/globals.css */
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/* metadata ถูกอ่านโดย Next ตอน build (ไม่ต้องมี "use client") */
export const metadata: Metadata = {
  title: "OdontoLab · 3D dental scan explorer",
  description:
    "Explore dental scans in real time, straight from the browser. Orbit, inspect and review every tooth in three dimensions.",
};

/**
 * @param children หน้าที่ถูกเรนเดอร์ตาม URL (ตอนนี้มีหน้าเดียว)
 * `LayoutProps<"/">` เป็น type ที่ Next 16 สร้างให้เอง (ไม่ต้องประกาศเอง)
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    /* h-full = ให้ html สูงเต็มจอ เพื่อให้จัด layout ภายในได้ง่าย */
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      {/* flex-col + min-h-full ทำให้ footer ถูกดันไปอยู่ท้ายหน้าเสมอ */}
      <body className="min-h-full flex flex-col">
        <AppThemeProvider>{children}</AppThemeProvider>
      </body>
    </html>
  );
}
