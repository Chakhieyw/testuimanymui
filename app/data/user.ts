/**
 * ข้อมูลตัวอย่าง (mock data) ของผู้ใช้ — เป็น "ข้อมูลตั้งต้น" (seed) เท่านั้น
 *
 * การอ่าน/เพิ่มผู้ใช้จริงทำผ่าน data/userStore.ts (รวมคนที่สมัครใหม่ด้วย)
 * ไฟล์นี้ไม่ควรถูก import โดยตรงจาก component — ใช้ userStore แทน
 *
 * ⚠️ `pw` เป็นข้อความธรรมดาเพราะเป็นข้อมูลจำลองเท่านั้น
 *    ของจริงต้องเก็บเป็น hash ที่ฝั่ง server และห้ามส่งมาที่ client
 */

/** บทบาทที่เป็นไปได้ของผู้ใช้ */
export type UserRole = "admin" | "user";

/** รูปร่างของข้อมูลผู้ใช้ 1 คน */
export type User = {
  id: string;
  name: string;
  age: number;
  role: UserRole;
  email: string;
  /** ชื่อที่ใช้ log in */
  username: string;
  /** รหัสผ่านจำลอง (ห้ามใช้ของจริง) */
  pw: string;
};

/** ผู้ใช้ทั้งหมด: admin 1 คน + user 9 คน */
export const users: User[] = [
  {
    id: "U-001",
    name: "Dr. Anya S.",
    age: 34,
    role: "admin",
    email: "anya.s@clinic.example",
    username: "admin",
    pw: "Admin@1234",
  },
  {
    id: "U-002",
    name: "M. Chen",
    age: 29,
    role: "user",
    email: "m.chen@clinic.example",
    username: "mchen",
    pw: "Chen@1234",
  },
  {
    id: "U-003",
    name: "K. Rivera",
    age: 41,
    role: "user",
    email: "k.rivera@clinic.example",
    username: "krivera",
    pw: "Rivera@1234",
  },
  {
    id: "U-004",
    name: "A. Bakker",
    age: 37,
    role: "user",
    email: "a.bakker@clinic.example",
    username: "abakker",
    pw: "Bakker@1234",
  },
  {
    id: "U-005",
    name: "S. Okafor",
    age: 32,
    role: "user",
    email: "s.okafor@clinic.example",
    username: "sokafor",
    pw: "Okafor@1234",
  },
  {
    id: "U-006",
    name: "L. Nguyen",
    age: 27,
    role: "user",
    email: "l.nguyen@clinic.example",
    username: "lnguyen",
    pw: "Nguyen@1234",
  },
  {
    id: "U-007",
    name: "P. Sharma",
    age: 45,
    role: "user",
    email: "p.sharma@clinic.example",
    username: "psharma",
    pw: "Sharma@1234",
  },
  {
    id: "U-008",
    name: "T. Müller",
    age: 38,
    role: "user",
    email: "t.muller@clinic.example",
    username: "tmuller",
    pw: "Muller@1234",
  },
  {
    id: "U-009",
    name: "J. Tanaka",
    age: 31,
    role: "user",
    email: "j.tanaka@clinic.example",
    username: "jtanaka",
    pw: "Tanaka@1234",
  },
  {
    id: "U-010",
    name: "R. Santos",
    age: 36,
    role: "user",
    email: "r.santos@clinic.example",
    username: "rsantos",
    pw: "Santos@1234",
  },
];
