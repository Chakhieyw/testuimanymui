"use client";

/**
 * หน้า Home หลัง log in — แสดงสินค้า (โมเดล 3D) ที่ขาย
 *
 * - ถ้ายังไม่ได้ log in จะถูกส่งกลับไป /login
 * - admin ที่เข้ามาจะถูกพาไป /admin เว้นแต่ตั้งใจดูหน้าร้าน (?store=1)
 * - route จริงคือ /home (app/home/page.tsx re-export ไฟล์นี้)
 * - ส่วนประกอบของหน้านี้อยู่ในโฟลเดอร์เดียวกัน:
 *   HomeAppBar (HomeBrand, HomeCartButton, HomeUserActions), ProductGrid, ProductCard
 */
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import AmbientBackdrop from "../../components/layout/AmbientBackdrop";
import SiteFooter from "../../components/layout/SiteFooter";
import { signOut, useSessionUserId } from "../../data/session";
import { useUsers } from "../../data/userStore";
import { useCartCount, addToCart } from "../../data/cartStore";
import { color } from "../../theme/tokens";
import HomeAppBar from "./HomeAppBar";
import ProductGrid from "./ProductGrid";

export default function ProductsHomePage() {
  const router = useRouter();
  const userId = useSessionUserId();
  const cartCount = useCartCount();
  /* ผู้ใช้มาจาก store (รวมคนที่สมัครใหม่) */
  const users = useUsers();
  const user = users.find((u) => u.id === userId);

  useEffect(() => {
    if (userId === null) {
      router.replace("/login");
      return;
    }
    if (!user) return;
    const isStoreView =
      new URLSearchParams(window.location.search).get("store") === "1";
    if (user.role === "admin" && !isStoreView) router.replace("/admin");
  }, [userId, user, router]);

  if (!user) return null;

  return (
    <main className="relative flex flex-1 flex-col">
      <AmbientBackdrop />

      <HomeAppBar
        userName={user.name}
        userRole={user.role}
        cartCount={cartCount}
        onSignOut={() => signOut(router)}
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

        <ProductGrid onAdd={addToCart} />

        <SiteFooter />
      </Container>
    </main>
  );
}