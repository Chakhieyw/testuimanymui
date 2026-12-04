/**
 * MUI theme ของแอป: ธีมมืด + ค่าเริ่มต้นของ component
 *
 * ไฟล์นี้ทำหน้าที่แค่ "ประกอบ" ค่าต่าง ๆ เข้าด้วยกัน
 * - สีทั้งหมดดึงจาก `tokens.ts` (ไม่เขียน hex ใหม่ที่นี่)
 * - `components` ด้านล่างคือการ override หน้าตา default ของ MUI
 *   เช่น ปุ่มทุกปุ่มไม่มีตัวอักษรตัวพิมพ์ใหญ่, ขอบมนเป็นวงกลม
 */
import { createTheme } from "@mui/material/styles";
import { color, gradient, slate } from "./tokens";

const theme = createTheme({
  /* ---------------------------------------------------------------
   * palette — ชุดสีที่ MUI ใช้ทั้งระบบ
   * ตั้ง mode: "dark" เพื่อให้ component ที่ MUI สร้างเอง (tooltip,
   * popover, ตาราง) ปรับสีตามโหมดมืดโดยอัตโนมัติ
   * --------------------------------------------------------------- */
  palette: {
    mode: "dark",
    primary: {
      main: color.brand,
      light: color.brandLight,
      dark: "#16b39c",
      contrastText: "#04241f", // สีตัวอักษรบนปุ่มสีเขียว
    },
    secondary: {
      main: color.violet,
      light: "#c4b8ff",
      dark: "#6f57e8",
      contrastText: "#140a33",
    },
    info: { main: color.info },
    success: { main: color.success },
    warning: { main: color.warning },
    error: { main: color.danger },
    background: {
      default: color.canvas,
      paper: color.surface,
    },
    text: {
      primary: color.ink,
      secondary: color.inkMuted,
    },
    divider: slate(0.14),
  },

  /* radius เริ่มต้นของ component MUI ทั่วไป */
  shape: {
    borderRadius: 16,
  },

  /* ---------------------------------------------------------------
   * typography — ขนาด/น้ำหนักตัวอักษรของแต่ละ variant
   * h1 ใช้ clamp() เพื่อให้ขนาดตัวอักษรยืดหยุ่นตามความกว้างจอ
   * --------------------------------------------------------------- */
  typography: {
    fontFamily:
      'var(--font-geist-sans), ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
    h1: {
      fontSize: "clamp(2.6rem, 5.2vw, 4.1rem)",
      fontWeight: 700,
      lineHeight: 1.04,
      letterSpacing: "-0.045em",
    },
    h2: {
      fontSize: "1.6rem",
      fontWeight: 650,
      lineHeight: 1.2,
      letterSpacing: "-0.03em",
    },
    h3: {
      fontSize: "1.15rem",
      fontWeight: 650,
      letterSpacing: "-0.02em",
    },
    body1: {
      fontSize: "1rem",
      lineHeight: 1.7,
    },
    body2: {
      fontSize: "0.875rem",
      lineHeight: 1.6,
    },
    button: {
      fontWeight: 600,
      letterSpacing: "-0.01em",
    },
    caption: {
      fontSize: "0.75rem",
      letterSpacing: "0.01em",
    },
  },

  /* ---------------------------------------------------------------
   * components — override หน้าตา default ของ MUI
   * --------------------------------------------------------------- */
  components: {
    /* ปรับการเรนเดอร์ตัวอักษรให้คมขึ้น (เหมือนที่ tailwind ทำ) */
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          WebkitFontSmoothing: "antialiased",
          MozOsxFontSmoothing: "grayscale",
        },
      },
    },
    /* MUI ใส่ gradient ทับสีพื้นของ Paper ให้เอง — ปิดไว้
       แล้วให้แต่ละการ์ดเลือก gradient เองผ่าน `panelSx` */
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    /* การ์ดของ MUI ใช้พื้นหลังมาตรฐานเดียวกับ panel */
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: gradient.panel,
          border: `1px solid ${slate(0.12)}`,
        },
      },
    },
    /* ปุ่มทุกปุ่ม: ไม่มีเงา, ไม่แปลงตัวอักษรเป็นพิมพ์ใหญ่, ขอบมนเต็ม */
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 999,
          fontWeight: 600,
          letterSpacing: "-0.01em",
        },
        /* ปุ่มหลักใช้ gradient แบรนด์ (slot ชื่อ `contained` ใน MUI 9) */
        contained: {
          color: "#04241f",
          backgroundImage: gradient.brandCta,
        },
        outlined: {
          borderColor: slate(0.3),
        },
      },
    },
    /* chip ทุกตัวเป็นทรงแคปซูล */
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          fontWeight: 600,
        },
      },
    },
    /* เส้นตารางให้จางกว่า default เพื่อไม่ให้ตารางดูหนัก */
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderColor: slate(0.1),
        },
      },
    },
    /* tooltip เป็นกล่องเข้มขอบบาง อ่านง่ายบนพื้นมืด */
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: "rgba(8, 15, 26, 0.96)",
          border: `1px solid ${slate(0.18)}`,
          fontSize: 12,
          paddingBlock: 6,
          paddingInline: 10,
          borderRadius: 8,
        },
      },
    },
    /* ตัวอักษรใน avatar ให้หนาขึ้น */
    MuiAvatar: {
      styleOverrides: {
        root: {
          fontWeight: 700,
        },
      },
    },
  },
});

export default theme;
