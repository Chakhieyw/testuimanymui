"use client";

/**
 * หน้า Login — ใช้ theme เดียวกับหน้าหลัก
 *
 * - พื้นหลัง: AmbientBackdrop (grid + แสงฟุ้งเขียว/ม่วง)
 * - การ์ด: panelSx จาก theme/tokens
 * - ปุ่มหลัก: gradient.brandCta, โลโก้: gradient.brandAvatar
 * - สีทั้งหมดมาจาก tokens ไม่เขียน hex ซ้ำในไฟล์นี้
 */
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import Container from "@mui/material/Container";
import FormControlLabel from "@mui/material/FormControlLabel";
import MuiLink from "@mui/material/Link";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import AmbientBackdrop from "../components/layout/AmbientBackdrop";
import AppHeader from "../components/layout/AppHeader";
import { SESSION_KEY } from "../data/session";
import { login } from "../data/user";
import { brand, color, gradient, panelSx, slate } from "../theme/tokens";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

/**
 * @returns หน้า login แบบการ์ดกลางจอ
 */
export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  /* TODO: เชื่อม API จริงตรงนี้ ตอนนี้จำลองการส่งฟอร์มเฉย ๆ */
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    const user = login(username, password);
    if (!user) {
      setError("Invalid username or password");
      setSubmitting(false);
      return;
    }
    setError(null);
    sessionStorage.setItem(SESSION_KEY, user.id);
    /* admin ไปหน้า backoffice ส่วน role อื่นไปหน้า home */
    router.push(user.role === "admin" ? "/admin" : "/home");
    setSubmitting(false);
  };

  return (
    <main className="relative flex flex-1 flex-col">
      {/* พื้นหลังตกแต่งเดียวกับหน้าหลัก */}
      <AmbientBackdrop />
      {/* header เดียวกับหน้าหลัก (app/page.tsx) */}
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
            Welcome back
          </Typography>
          <Typography sx={{ mt: 1, color: color.inkMuted }}>
            Sign in to continue to OdontoLab
          </Typography>
        </Box>

        {/* การ์ดฟอร์ม ใช้ panelSx เหมือนการ์ดในหน้าหลัก */}
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            ...panelSx,
            p: { xs: 3, sm: 4 },
            display: "flex",
            flexDirection: "column",
            gap: 2.5,
            backdropFilter: "blur(12px)",
            backgroundColor: slate(0.04),
          }}
        >
          <TextField
            label="Username"
            error={!!error}
            type="text"
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            fullWidth
          />

          <TextField
            label="Password"
            error={!!error}
            helperText={error}
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            fullWidth
            slotProps={{
              input: {
                endAdornment: (
                  <Button
                    size="small"
                    onClick={() => setShowPassword((v) => !v)}
                    sx={{ color: color.inkMuted, minWidth: 0 }}
                  >
                    {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                  </Button>
                ),
              },
            }}
          />

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <FormControlLabel
              control={
                <Checkbox
                  size="small"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  sx={{
                    color: slate(0.5),
                    "&.Mui-checked": { color: color.brand },
                  }}
                />
              }
              label={
                <Typography variant="body2" sx={{ color: color.inkMuted }}>
                  Remember me
                </Typography>
              }
            />
            <MuiLink
              component={Link}
              href="/forgot-password"
              underline="hover"
              variant="body2"
              sx={{ color: color.brand }}
            >
              Forgot password?
            </MuiLink>
          </Box>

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
            {submitting ? "Signing in..." : "Sign in"}
          </Button>
        </Box>

        <Typography
          variant="body2"
          sx={{ mt: 3, textAlign: "center", color: color.inkMuted }}
        >
          Do not have an account?{" "}
          <MuiLink
            component={Link}
            href="/register"
            underline="hover"
            sx={{ color: color.brand, fontWeight: 600 }}
          >
            Create one
          </MuiLink>
        </Typography>
      </Container>
    </main>
  );
}
