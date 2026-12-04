# OdontoLab — 3D dental scan explorer

เดโมหน้า dashboard สำหรับเปิดดูสแกนฟัน 3D ในเบราว์เซอร์
Next.js 16 (App Router) · MUI 9 · React Three Fiber · Tailwind CSS 4

## เริ่มใช้งาน

```bash
npm install
npm run dev
```

เปิด <http://localhost:3000> — **ต้องใช้ `localhost` ไม่ใช่ `127.0.0.1`** เพราะ Next 16
บล็อก dev resource ข้าม origin ถ้าจำเป็นต้องใช้ `127.0.0.1` ให้เพิ่ม
`allowedDevOrigins: ["127.0.0.1"]` ใน `next.config.ts` แล้วรีสตาร์ท dev server

| script | ทำอะไร |
| --- | --- |
| `npm run dev` | dev server + HMR |
| `npm run build` | production build |
| `npm run start` | รัน build ที่เสร็จแล้ว |
| `npm run lint` | ESLint (flat config) |

## โครงสร้างไฟล์

```
app/
├─ layout.tsx                  โครงเอกสาร: ฟอนต์, metadata, theme provider
├─ page.tsx                    ประกอบหน้าเรียงตามลำดับที่เห็นบนจอ (ไม่มีความรู้เรื่อง 3D)
├─ globals.css                 Tailwind entry + utility class ที่ใช้ซ้ำ
├─ theme/
│  ├─ tokens.ts                สี / gradient / พื้นผิวการ์ด ทั้งหมดอยู่ที่นี่
│  ├─ theme.ts                 MUI theme ที่สร้างจาก tokens
│  └─ AppThemeProvider.tsx     ThemeProvider + CssBaseline (client boundary)
└─ components/
   ├─ layout/                  โครงหน้า: AppHeader, SiteFooter, AmbientBackdrop, QuickActionsDial
   ├─ sections/                Hero (มี 3D preview), CtaBanner
   ├─ dashboard/               DashboardStats, StatCard, RecentScans + data.ts
   ├─ profile/                 ProfileCard
   └─ viewer/                  ObjViewer (การ์ด), ViewerCanvas (WebGL), TeethModel (OBJ + material),
                               ViewerToolbar, ViewerPreview (code-split), ViewerSkeleton, config.ts
```

โมเดลตัวอย่างอยู่ที่ `public/models/teeth.obj` (11,244 vertices / 11,152 faces)

## กติกาการเขียน

- **1 ไฟล์ = 1 หน้าที่ชัดเจน** ตั้งชื่อไฟล์เป็น PascalCase ตามชื่อ component (`Hero.tsx` → `Hero`)
- ข้อมูลจำลอง/ค่าคงที่ของ widget อยู่ใน `data.ts` หรือ `config.ts` ข้าง ๆ ไม่ฝังใน JSX
- **ไม่เขียนสี hex/rgba ใหม่ใน component** ให้ดึงจาก `app/theme/tokens.ts`
  (`color`, `brand()`, `slate()`, `gradient`, `panelSx`)
- `page.tsx` ทำหน้าที่แค่ประกอบ section ถ้า markup เริ่มยาวให้แยกออกเป็น component
- 3D viewer ถูก code-split ด้วย `ssr: false` ที่ `viewer/ViewerPreview.tsx` ที่เดียว
  ที่เหลือของหน้าไม่ต้องรู้ว่ามี WebGL
- ใส่ `"use client"` เฉพาะไฟล์ที่มี state / event handler / MUI theme
  (component ที่ถูก import จาก client tree อยู่แล้วไม่จำเป็นต้องมี)

## ลำดับการอ่านโค้ดที่แนะนำ

ทุกไฟล์มีคอมเมนต์ภาษาไทยอธิบาย "ทำไม" ไม่ใช่แค่ "ทำอะไร" — อ่านตามลำดับนี้จะเห็นภาพรวมเร็วที่สุด

1. `app/theme/tokens.ts` — สีทั้งหมดของแอปอยู่ที่นี่ เริ่มจากตรงนี้จะเข้าใจทุก component
2. `app/theme/theme.ts` + `AppThemeProvider.tsx` — ธีม MUI ประกอบจาก token อย่างไร
3. `app/layout.tsx` → `app/page.tsx` — โครงเอกสาร และลำดับ section ของหน้า
4. `components/layout/*` — header, footer, พื้นหลังตกแต่ง, ปุ่มลอย
5. `components/sections/Hero.tsx` → `components/viewer/*` — ตัวอย่าง 3D ตั้งแต่ต้นจนจบ
   (`ViewerPreview` → `ObjViewer` → `ViewerCanvas` → `TeethModel` + `config.ts`)
6. `components/dashboard/data.ts` → `StatCard.tsx` → `DashboardStats.tsx` → `RecentScans.tsx`
   — ตัวอย่างการแยกข้อมูลออกจาก UI
7. `components/profile/ProfileCard.tsx`
8. `app/globals.css` — utility class ที่ JSX เรียกใช้ (`text-gradient`, `grid-overlay`, skeleton)

## หมายเหตุ

- หน้าปัจจุบันใช้ข้อมูลจำลองจาก `components/dashboard/data.ts` ยังไม่ผูก API
- ปุ่ม/speed dial ทั้งหมดเป็น demo interaction (mailto, snackbar) ไม่ได้ต่อ backend
