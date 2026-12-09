"use client";

/**
 * หน้า Forgot password (/forgot-password)
 *
 * ผู้ใช้กรอกอีเมลที่ใช้สมัคร แล้วระบบจำลองการส่งลิงก์รีเซ็ต
 * (ยังไม่มีการส่งอีเมลจริง — แค่โชว์สถานะสำเร็จเพื่อให้ flow ครบ)
 *
 * สไตล์เดียวกับหน้า /login ทุกอย่าง: AmbientBackdrop + AppHeader + panelSx
 */
import { useState, type FormEvent } from "react";
import Link from "next/link";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import MuiLink from "@mui/material/Link";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import AmbientBackdrop from "../components/layout/AmbientBackdrop";
import AppHeader from "../components/layout/AppHeader";
import { brand, color, gradient, panelSx, slate } from "../theme/tokens";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  /** true = ส่งคำขอแล้ว (แสดงกล่องยืนยันแทนฟอร์ม) */
  const [sent, setSent] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    /* TODO: ต่อ API ส่งอีเมลรีเซ็ตรหัสผ่านจริงตรงนี้ */
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubmitting(false);
    setSent(true);
  };

  return (
    <main className="relative flex flex-1 flex-col">
      <AmbientBackdrop />
      <AppHeader />

      <Container maxWidth="xs" sx={{ py: { xs: 6, sm: 10 }, my: "auto" }}>
        {/* โลโก้ + หัวข้อ */}
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Box
            sx={{
              mx: "auto",
              mb: 2,
              width: 56,
              height: 56,
              borderRadius: 3,
              backgroundImage: gradient.brandAvatar,
              boxShadow: `0 8px 32px ${brand(0.35)}`,
            }}
          />
          <Typography variant="h4" sx={{ fontWeight: 700, color: color.ink }}>
            Forgot password?
          </Typography>
          <Typography sx={{ mt: 1, color: color.inkMuted }}>
            Enter your email and we will send you a reset link.
          </Typography>
        </Box>

        <Box
          sx={{
            ...panelSx,
            p: { xs: 3, sm: 4 },
            backdropFilter: "blur(12px)",
            backgroundColor: slate(0.04),
          }}
        >
          {sent ? (
            /* สถานะส่งสำเร็จ — ไม่บอกว่าอีเมลมีในระบบหรือไม่ (กันการเดาบัญชี) */
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
              <Alert severity="success">
                If an account exists for {email}, a reset link is on its way.
              </Alert>
              <Typography variant="body2" sx={{ color: color.inkMuted }}>
                Please check your inbox and spam folder. The link expires in 30
                minutes.
              </Typography>
              <Button
                component={Link}
                href="/login"
                variant="contained"
                size="large"
                fullWidth
                sx={{
                  backgroundImage: gradient.brandCta,
                  color: color.canvas,
                  fontWeight: 700,
                }}
              >
                Back to sign in
              </Button>
            </Box>
          ) : (
            <Box
              component="form"
              onSubmit={handleSubmit}
              sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}
            >
              <TextField
                label="Email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                fullWidth
              />

              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={submitting}
                fullWidth
                sx={{
                  backgroundImage: gradient.brandCta,
                  color: color.canvas,
                  fontWeight: 700,
                  "&.Mui-disabled": { opacity: 0.6, color: color.canvas },
                }}
              >
                {submitting ? "Sending..." : "Send reset link"}
              </Button>
            </Box>
          )}
        </Box>

        <Typography
          variant="body2"
          sx={{ mt: 3, textAlign: "center", color: color.inkMuted }}
        >
          Remembered it?{" "}
          <MuiLink
            component={Link}
            href="/login"
            underline="hover"
            sx={{ color: color.brand, fontWeight: 600 }}
          >
            Sign in
          </MuiLink>
        </Typography>
      </Container>
    </main>
  );
}