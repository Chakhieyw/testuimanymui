"use client";

/**
 * หน้า Order list — ประวัติคำสั่งซื้อของผู้ใช้ที่ log in อยู่
 *
 * - ยังไม่ log in -> /login ; admin ที่เข้ามาดูได้ (ใช้ ?store=1 จากหน้าร้าน)
 * - route จริงคือ /orderlist (ไฟล์นี้อยู่ที่ app/orderlist/page.tsx)
 * - ส่วนประกอบของหน้านี้อยู่ในโฟลเดอร์ _components ของโฟลเดอร์เดียวกัน
 *
 * ข้อมูลยังเป็น mock จาก data/orders.ts — ต่อ API จริงแก้ที่ไฟล์นั้น
 */
import { useEffect, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import AmbientBackdrop from "../components/layout/AmbientBackdrop";
import SiteFooter from "../components/layout/SiteFooter";
import { SESSION_KEY } from "../data/session";
import { users } from "../data/user";
import { orders } from "../data/orders";
import { color } from "../theme/tokens";
import OrderListAppBar from "./_components/OrderListAppBar";
import OrderStats from "./_components/OrderStats";
import OrderTable from "./_components/OrderTable";

/* อ่าน session จาก sessionStorage: undefined = ยังอยู่ฝั่ง server, null = ยังไม่ log in */
const subscribe = () => () => {};
const readSession = () => sessionStorage.getItem(SESSION_KEY);
const readServerSession = () => undefined;

export default function OrderListPage() {
  const router = useRouter();
  const userId = useSyncExternalStore(
    subscribe,
    readSession,
    readServerSession,
  );

  /* ยังไม่ log in -> กลับไปหน้า login */
  useEffect(() => {
    if (userId === null) router.replace("/login");
  }, [userId, router]);

  const user = users.find((u) => u.id === userId);
  if (!user) return null;

  /* เฉพาะออเดอร์ของผู้ใช้คนนี้ — ของคนอื่นไม่ต้องเห็น */
  const myOrders = orders.filter((order) => order.userId === user.id);

  const handleSignOut = () => {
    sessionStorage.removeItem(SESSION_KEY);
    router.push("/login");
  };

  return (
    <main className="relative flex flex-1 flex-col">
      <AmbientBackdrop />

      <OrderListAppBar
        userName={user.name}
        userRole={user.role}
        onSignOut={handleSignOut}
      />

      <Container maxWidth="lg" sx={{ pt: { xs: 5, sm: 8 }, pb: 12 }}>
        <Box sx={{ mb: 5 }}>
          <Typography
            variant="h4"
            sx={{ fontWeight: 700, letterSpacing: "-0.03em" }}
          >
            My orders
          </Typography>
          <Typography sx={{ mt: 1, color: color.inkMuted }}>
            Review your purchases and download the models again.
          </Typography>
        </Box>

        <Box sx={{ display: "grid", gap: 3 }}>
          <OrderStats orders={myOrders} />
          <OrderTable orders={myOrders} />
        </Box>

        <SiteFooter />
      </Container>
    </main>
  );
}