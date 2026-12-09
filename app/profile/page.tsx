"use client";

/**
 * หน้า Profile (/profile) — โปรไฟล์ของผู้ใช้ที่ log in อยู่
 *
 * - ใช้ได้ทั้ง user และ admin (แสดง role ตามจริง)
 * - ยังไม่ log in -> /login
 * - ข้อมูลมาจาก session + store (รวมผู้ใช้ที่สมัครใหม่)
 *
 * App bar เป็นของหน้านี้เอง (ProfileAppBar) ในโฟลเดอร์ _components
 * เพื่อให้มีปุ่ม Orders / Store / Sign out เหมือนหน้าฝั่ง log in อื่น ๆ
 */
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import AmbientBackdrop from "../components/layout/AmbientBackdrop";
import SiteFooter from "../components/layout/SiteFooter";
import { signOut, useSessionUserId } from "../data/session";
import { useUsers } from "../data/userStore";
import { color } from "../theme/tokens";
import ProfileCard from "../components/layout/ProfileCard";
import ProfileAppBar from "./_components/ProfileAppBar";

export default function ProfilePage() {
  const router = useRouter();
  const userId = useSessionUserId();
  const users = useUsers();
  const user = users.find((u) => u.id === userId);

  useEffect(() => {
    if (userId === null) router.replace("/login");
  }, [userId, router]);

  if (!user) return null;

  return (
    <main className="relative flex flex-1 flex-col">
      <AmbientBackdrop />

      <ProfileAppBar
        userName={user.name}
        userRole={user.role}
        onSignOut={() => signOut(router)}
      />

      <Container maxWidth="md" sx={{ pt: { xs: 5, sm: 8 }, pb: 12 }}>
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h4"
            sx={{ fontWeight: 700, letterSpacing: "-0.03em" }}
          >
            My profile
          </Typography>
          <Typography sx={{ mt: 1, color: color.inkMuted }}>
            Your account information and access level.
          </Typography>
        </Box>

        <ProfileCard
          name={user.name}
          age={user.age}
          role={user.role}
          email={user.email}
          username={user.username}
          showProfileLink={false}
        />

        <SiteFooter
          links={[
            { label: "Home", href: "/home" },
            { label: "Orders", href: "/orderlist" },
            { label: "Contact", href: "mailto:hello@odontolab.app" },
          ]}
        />
      </Container>
    </main>
  );
}