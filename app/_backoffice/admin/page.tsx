"use client";

/**
 * หน้า admin (backoffice) — เข้าได้เฉพาะ role = admin
 * - ยังไม่ log in -> /login
 * - log in แล้วแต่ไม่ใช่ admin -> /home
 * โฟลเดอร์ _ ไม่ใช่ route ใน Next จึงมี app/admin/page.tsx re-export ไฟล์นี้
 */
import { useEffect, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import AmbientBackdrop from "../../components/layout/AmbientBackdrop";
import SiteFooter from "../../components/layout/SiteFooter";
import { SESSION_KEY } from "../../data/session";
import { users } from "../../data/user";
import { color } from "../../theme/tokens";
import AdminAppBar from "./AdminAppBar";
import AdminProductsTable from "./AdminProductsTable";
import AdminStats from "./AdminStats";
import AdminUsersTable from "./AdminUsersTable";

/* อ่าน session จาก sessionStorage: undefined = ยังอยู่ฝั่ง server, null = ยังไม่ log in
   ใช้ useSyncExternalStore แทน useState + useEffect เพื่อไม่ให้ setState ใน effect
   (eslint react-hooks/set-state-in-effect) และไม่เกิด hydration mismatch */
const subscribe = () => () => {};
const readSession = () => sessionStorage.getItem(SESSION_KEY);
const readServerSession = () => undefined;

export default function AdminPage() {
  const router = useRouter();
  const userId = useSyncExternalStore(
    subscribe,
    readSession,
    readServerSession,
  );

  const user = users.find((u) => u.id === userId);

  useEffect(() => {
    /* undefined = ยังไม่รู้ผลฝั่ง client, รอไปก่อน */
    if (userId === undefined) return;
    if (!user) router.replace("/login");
    else if (user.role !== "admin") router.replace("/home");
  }, [userId, user, router]);

  if (!user || user.role !== "admin") return null;

  const handleSignOut = () => {
    sessionStorage.removeItem(SESSION_KEY);
    router.push("/login");
  };

  return (
    <main className="relative flex flex-1 flex-col">
      <AmbientBackdrop />
      <AdminAppBar userName={user.name} onSignOut={handleSignOut} />

      <Container maxWidth="lg" sx={{ pt: { xs: 5, sm: 8 }, pb: 12 }}>
        <Box sx={{ mb: 5 }}>
          <Typography
            variant="h4"
            sx={{ fontWeight: 700, letterSpacing: "-0.03em" }}
          >
            Admin dashboard
          </Typography>
          <Typography sx={{ mt: 1, color: color.inkMuted }}>
            Manage users, products and monitor the store.
          </Typography>
        </Box>

        <Box sx={{ display: "grid", gap: 3 }}>
          <AdminStats />
          <AdminProductsTable />
          <AdminUsersTable />
        </Box>

        <SiteFooter />
      </Container>
    </main>
  );
}
