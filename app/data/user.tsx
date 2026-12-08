/**
 * ข้อมูลตัวอย่าง (mock data) ของผู้ใช้
 *
 * แยกออกมาจาก component เพื่อให้เวลาต่อ API จริงแก้แค่ไฟล์นี้
 * - `users`   = ผู้ใช้ทั้งหมด 10 คน (admin 1 คน + user 9 คน)
 * - `admin`   = ผู้ดูแลระบบ (คนเดียว)
 * - `members` = ผู้ใช้ทั่วไป 9 คน (ไม่รวม admin)
 * - `login`   = ตรวจ username/pw แล้วคืนผู้ใช้ (หรือ null)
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

/** ผู้ดูแลระบบ (มีคนเดียวใน mock data นี้) */
export const admin: User = users.find((u) => u.role === "admin") ?? users[0];

/** ผู้ใช้ทั่วไป 9 คน (ไม่รวม admin) */
export const members: User[] = users.filter((u) => u.role === "user");

/**
 * ตรวจ username + รหัสผ่านสำหรับหน้า log in (mock)
 * @returns ผู้ใช้ที่ตรงกัน หรือ null ถ้า username/รหัสผ่านผิด
 */
export function login(username: string, pw: string): User | null {
  return (
    users.find((u) => u.username === username.trim() && u.pw === pw) ?? null
  );
}
