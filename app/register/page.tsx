"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Alert from "@mui/material/Alert";
import Container from "@mui/material/Container";
import MuiLink from "@mui/material/Link";
import { Box, Button, TextField, Typography } from "@mui/material";
import AmbientBackdrop from "../components/layout/AmbientBackdrop";
import AppHeader from "../components/layout/AppHeader";
import { signIn } from "../data/session";
import { signUp } from "../data/userStore";
import { brand, color, gradient, panelSx, slate } from "../theme/tokens";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const passwordMismatch =
    confirmPassword.length > 0 && password !== confirmPassword;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (passwordMismatch) return;
    setSubmitting(true);
    setError(null);

    /* TODO: ต่อ API สมัครสมาชิกจริง — ตอนนี้บันทึกลง userStore (localStorage) */
    await new Promise((resolve) => setTimeout(resolve, 600));

    try {
      const user = signUp({
        name,
        username,
        email,
        pw: password,
      });
      /* สมัครเสร็จให้ log in ให้เลย แล้วพาไปหน้าร้าน */
      signIn(user.id);
      router.push("/home");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create account");
      setSubmitting(false);
    }
  };

  return (
    <main className="relative flex flex-1 flex-col">
      <AmbientBackdrop />
      {/* header เดียวกับหน้าหลัก (app/page.tsx) */}
      <AppHeader />

      <Container maxWidth="xs" sx={{ py: { xs: 6, sm: 10 }, my: "auto" }}>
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
            Create an Account
          </Typography>
          <Typography sx={{ mt: 1, color: color.inkMuted }}>
            Fill in the details below to create your account
          </Typography>
        </Box>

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
          {error && <Alert severity="error">{error}</Alert>}

          <TextField
            label="Name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
          />
          <TextField
            label="Email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            fullWidth
          />
          <TextField
            label="Username"
            type="text"
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            fullWidth
          />
          <TextField
            label="Password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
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

          <TextField
            label="Confirm password"
            type={showConfirmPassword ? "text" : "password"}
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            error={passwordMismatch}
            helperText={passwordMismatch ? "Passwords do not match" : undefined}
            required
            fullWidth
            slotProps={{
              input: {
                endAdornment: (
                  <Button
                    size="small"
                    onClick={() => setShowConfirmPassword((v) => !v)}
                    sx={{ color: color.inkMuted, minWidth: 0 }}
                  >
                    {showConfirmPassword ? (
                      <VisibilityOffIcon />
                    ) : (
                      <VisibilityIcon />
                    )}
                  </Button>
                ),
              },
            }}
          />

          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={submitting || passwordMismatch}
            fullWidth
            sx={{
              backgroundImage: gradient.brandCta,
              color: color.canvas,
              fontWeight: 700,
              "&.Mui-disabled": { opacity: 0.6, color: color.canvas },
            }}
          >
            {submitting ? "Creating account..." : "Create account"}
          </Button>
        </Box>

        <Typography
          variant="body2"
          sx={{ mt: 3, textAlign: "center", color: color.inkMuted }}
        >
          Already have an account?{" "}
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
