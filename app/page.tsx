"use client";

/**
 * หน้าแรก (Home page) — ทำหน้าที่แค่ "ประกอบ" section เท่านั้น
 *
 * ลำดับการอ่านไฟล์นี้ = ลำดับที่เห็นบนหน้าจอจริง
 * ส่วนที่ใช้ร่วมกันอยู่ใน `app/components` ส่วนของหน้าแรกอยู่ใน `app/_home` และรับผิดชอบ
 * ทั้ง markup, ข้อมูล และสไตล์ของตัวเอง:
 *
 *   components/layout/  header, footer, พื้นหลังตกแต่ง, ปุ่มลอย (ใช้ร่วมกันทุกหน้า)
 *   _home/sections/   hero (มี 3D preview) และแบนเนอร์ CTA
 *   _home/dashboard/  การ์ดตัวเลข + ตารางสแกน + mock data
 *   _home/profile/    การ์ดโปรไฟล์ผู้ใช้
 *   _home/viewer/     ตัวอย่างสแกน 3D (ถูกโหลดแบบแยก chunk)
 *
 * ถ้าไฟล์นี้เริ่มยาว ให้แยก markup ก้อนใหม่ไปเป็น component ใน `_home/sections/`
 * แล้วเรียกใช้จากตรงนี้เหมือนเดิม
 */
import Container from "@mui/material/Container";
import AmbientBackdrop from "./components/layout/AmbientBackdrop";
import AppHeader from "./components/layout/AppHeader";
import SiteFooter from "./components/layout/SiteFooter";
import CtaBanner from "./_home/sections/CtaBanner";
import Hero from "./_home/sections/Hero";
import DashboardStats from "./_home/dashboard/DashboardStats";
import RecentScans from "./_home/dashboard/RecentScans";
import ProfileCard from "./_home/profile/ProfileCard";
import QuickActionsDial from "./components/layout/QuickActionsDial";

/**
 * @returns หน้า dashboard ทั้งหน้า
 */
export default function HomePage() {
  return (
    /* relative + flex-1: ให้ main ขยายเต็มพื้นที่ที่ layout เหลือให้ */
    <main className="relative flex-1">
      {/* พื้นหลังตกแต่ง (grid + แสงฟุ้ง) อยู่หลังทุกอย่าง ไม่รับ event */}
      <AmbientBackdrop />
      <AppHeader />

      {/* Container = จำกัดความกว้างเนื้อหาให้อ่านสบาย + เว้นขอบซ้ายขวา */}
      <Container maxWidth="lg" sx={{ pt: { xs: 6, sm: 9 }, pb: 12 }}>
        {/* ส่วนหัว: ข้อความโปรโมท + ตัวอย่างสแกน 3D */}
        <Hero />

        {/* ส่วนตัวเลขสรุปของคลินิก */}
        <div className="mt-20">
          <DashboardStats />
        </div>

        {/* 2 คอลัมน์: ตารางสแกนล่าสุด (กว้างกว่า) + การ์ดโปรไฟล์ */}
        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
          <RecentScans />
          <ProfileCard name="Dr. Anya S." age={34} role="admin" />
        </div>

        {/* แบนเนอร์ชวนใช้งาน + footer */}
        <CtaBanner />
        <SiteFooter />
      </Container>

      {/* ปุ่มลอยมุมขวาล่าง (fixed) จึงต้องอยู่นอก Container */}
      <QuickActionsDial />
    </main>
  );
}
