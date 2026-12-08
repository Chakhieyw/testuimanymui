"use client";

/**
 * โลโก้ + ชื่อแบรนด์ + ป้าย beta สำหรับ App bar ของหน้า Home
 * กดแล้วกลับไปหน้า /home
 */
import Link from "next/link";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ThreeSixtyRoundedIcon from "@mui/icons-material/ThreeSixtyRounded";
import { brand, gradient } from "../../theme/tokens";

export default function HomeBrand() {
  return (
    <Stack
      component={Link}
      href="/home"
      direction="row"
      spacing={1.25}
      sx={{ alignItems: "center", color: "inherit", textDecoration: "none" }}
    >
      <Box
        className="grid h-9 w-9 place-items-center rounded-xl"
        sx={{
          background: gradient.brandLogo,
          boxShadow: `0 8px 24px -10px ${brand(0.75)}`,
        }}
      >
        <ThreeSixtyRoundedIcon sx={{ fontSize: 20, color: "#04241f" }} />
      </Box>
      <Box sx={{ lineHeight: 1 }}>
        <Typography
          component="span"
          sx={{ fontSize: 16, fontWeight: 700, letterSpacing: "-0.03em" }}
        >
          OdontoLab
        </Typography>
        <Chip
          label="beta"
          size="small"
          sx={{
            ml: 1,
            height: 18,
            fontSize: 10,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: "primary.light",
            backgroundColor: brand(0.12),
            border: `1px solid ${brand(0.28)}`,
          }}
        />
      </Box>
    </Stack>
  );
}
