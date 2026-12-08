"use client";

/**
 * หน้า Home หลัง log in — แสดงสินค้า (โมเดล 3D) ที่ขาย
 *
 * - ถ้ายังไม่ได้ log in จะถูกส่งกลับไป /login
 * - route จริงคือ /home (app/home/page.tsx re-export ไฟล์นี้)
 * - ส่วนประกอบของหน้านี้อยู่ในโฟลเดอร์เดียวกัน:
 *   HomeAppBar (HomeBrand, HomeCartButton, HomeUserActions), ProductGrid, ProductCard
 */
import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import AmbientBackdrop from "../../components/layout/AmbientBackdrop";
import SiteFooter from "../../components/layout/SiteFooter";
import { SESSION_KEY } from "../../data/session";
import { users } from "../../data/user";
import { color } from "../../theme/tokens";
import HomeAppBar from "./HomeAppBar";
import ProductGrid from "./ProductGrid";

/* อ่าน session จาก sessionStorage: undefined = ยังอยู่ฝั่ง server, null = ยังไม่ log in */
const subscribe = () => () => {};
const readSession = () => sessionStorage.getItem(SESSION_KEY);
const readServerSession = () => undefined;

export default function ProductsHomePage() {
  const router = useRouter();
  const userId = useSyncExternalStore(
    subscribe,
    readSession,
    readServerSession,
  );
  const [cartCount, setCartCount] = useState(0);

  /* ยังไม่ log in -> กลับไปหน้า login
     admin -> กลับไป backoffice อัตโนมัติ เว้นแต่ตั้งใจเข้ามาดูหน้าร้าน (?store=1) */
  useEffect(() => {
    if (userId === null) {
      router.replace("/login");
      return;
    }
    const current = users.find((u) => u.id === userId);
    if (!current) return;
    const isStoreView =
      new URLSearchParams(window.location.search).get("store") === "1";
    if (current.role === "admin" && !isStoreView) router.replace("/admin");
  }, [userId, router]);

  const user = users.find((u) => u.id === userId);
  if (!user) return null;

  const handleSignOut = () => {
    sessionStorage.removeItem(SESSION_KEY);
    router.push("/login");
  };

  return (
    <main className="relative flex flex-1 flex-col">
      <AmbientBackdrop />

      <HomeAppBar
        userName={user.name}
        userRole={user.role}
        cartCount={cartCount}
        onSignOut={handleSignOut}
      />

      <Container maxWidth="lg" sx={{ pt: { xs: 5, sm: 8 }, pb: 12 }}>
        {/* ส่วนต้อนรับ */}
        <Box sx={{ mb: 5 }}>
          <Typography
            variant="h4"
            sx={{ fontWeight: 700, letterSpacing: "-0.03em" }}
          >
            Welcome, {user.name}
          </Typography>
          <Typography sx={{ mt: 1, color: color.inkMuted }}>
            Browse 3D dental models ready to download.
          </Typography>
        </Box>

        <ProductGrid onAdd={() => setCartCount((n) => n + 1)} />

        <SiteFooter />
      </Container>
    </main>
  );
}
