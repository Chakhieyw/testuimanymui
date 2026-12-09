"use client";

/**
 * Store ของผู้ใช้ (ฝั่ง client) — ให้ Register สร้างบัญชีจริงได้
 *
 * ทำไมต้องมีไฟล์นี้
 * - เดิม `users` ใน data/user.ts เป็นค่าคงที่ หน้า /register แค่จำลองการส่งฟอร์ม
 *   ไม่ได้สร้างบัญชีจริง พอลอง login ด้วยบัญชีใหม่จึงไม่ผ่าน
 * - ที่นี่ทำชั้นบาง ๆ ที่รวมผู้ใช้ตั้งต้น + ผู้ใช้ที่สมัครใหม่ แล้วแจ้งทุก
 *   component ที่ subscribe อยู่ให้ re-render
 *
 * หลักการ
 * - `users` ใน data/user.ts ยังเป็น "ข้อมูลตั้งต้น" (seed) ไม่ถูกแก้
 * - ผู้ใช้ใหม่เก็บใน localStorage (`odonto:extra-users`)
 * - snapshot ถูก cache ไว้ เพื่อให้ getSnapshot คืน reference เดิมเมื่อไม่มีอะไรเปลี่ยน
 *
 * ⚠️ ของจริงต้องย้ายไปฝั่ง server: เก็บ hash ของรหัสผ่าน และห้ามส่ง pw มาที่ client
 */
import { useSyncExternalStore } from "react";
import { users as baseUsers, type User, type UserRole } from "./user";

/** คีย์ localStorage ที่เก็บผู้ใช้ที่สมัครใหม่ */
const EXTRA_USERS_KEY = "odonto:extra-users";

/** ข้อมูลที่ต้องกรอกตอนสมัคร */
export type SignUpInput = {
  name: string;
  username: string;
  email: string;
  pw: string;
  /** อายุไม่บังคับ — ไม่กรอกใช้ 0 */
  age?: number;
  role?: UserRole;
};

/** อ่านผู้ใช้ที่สมัครใหม่จาก localStorage (ปลอดภัยเมื่ออยู่ฝั่ง server) */
function readStorage(): User[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(EXTRA_USERS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    /* กรองเอาเฉพาะ object ที่มีฟิลด์จำเป็นครบ กันข้อมูลเสียหายทำหน้าจอพัง */
    return parsed.filter(
      (row): row is User =>
        Boolean(row) &&
        typeof row === "object" &&
        typeof (row as User).id === "string" &&
        typeof (row as User).username === "string" &&
        typeof (row as User).pw === "string",
    );
  } catch {
    return [];
  }
}

/** รวมผู้ใช้ตั้งต้น + ผู้ใช้ใหม่ แล้วคำนวณ reference ใหม่ */
function buildSnapshot(extra: User[]): User[] {
  return extra.length === 0 ? baseUsers : [...baseUsers, ...extra];
}

/* ---------- สถานะของ store (module scope) ---------- */

let extraUsers: User[] = readStorage();
let snapshot: User[] = buildSnapshot(extraUsers);
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function persist() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(EXTRA_USERS_KEY, JSON.stringify(extraUsers));
  } catch {
    /* localStorage เต็ม/ถูกปิด — ค่าที่เพิ่มยังอยู่ในหน่วยความจำจนกว่าจะรีเฟรช */
  }
}

/* ---------- API ที่ component เรียกใช้ ---------- */

export function subscribeUsers(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** snapshot ฝั่ง client (มีผู้ใช้ใหม่รวมอยู่ด้วย) */
export function getUsers(): User[] {
  return snapshot;
}

/** snapshot ฝั่ง server — ค่าตั้งต้นเท่านั้น */
export function getServerUsers(): User[] {
  return baseUsers;
}

/**
 * hook หลักที่ component ใช้ — re-render อัตโนมัติเมื่อมีผู้ใช้ใหม่
 * @example const users = useUsers();
 */
export function useUsers(): User[] {
  return useSyncExternalStore(subscribeUsers, getUsers, getServerUsers);
}

/**
 * ค้นหาผู้ใช้ด้วย username หรือ email (ใช้ตรวจซ้ำตอนสมัคร)
 * @returns true ถ้ามีอยู่แล้ว
 */
export function isTaken(username: string, email: string): boolean {
  const u = username.trim().toLowerCase();
  const e = email.trim().toLowerCase();
  return snapshot.some(
    (user) =>
      user.username.toLowerCase() === u || user.email.toLowerCase() === e,
  );
}

/** สร้าง id ถัดไปแบบ U-011, U-012 ... (ต่อจากเลขมากสุดที่มี) */
function nextUserId(all: User[]): string {
  const max = all.reduce((highest, user) => {
    const match = /^U-(\d+)$/.exec(user.id);
    return match ? Math.max(highest, Number(match[1])) : highest;
  }, 0);
  return `U-${String(max + 1).padStart(3, "0")}`;
}

/**
 * สมัครสมาชิก — เพิ่มผู้ใช้ใหม่ลง store
 *
 * @throws Error เมื่อ username หรือ email ซ้ำ (ให้ผู้เรียกโชว์ข้อความ)
 * @returns ผู้ใช้ที่สร้างใหม่
 */
export function signUp(input: SignUpInput): User {
  if (isTaken(input.username, input.email)) {
    throw new Error("That username or email is already registered");
  }

  const user: User = {
    id: nextUserId(snapshot),
    /* ยังไม่มีช่องชื่อ-นามสกุลในฟอร์ม → ใช้ username เป็นชื่อที่แสดง */
    name: input.name.trim() || input.username.trim(),
    age: input.age ?? 0,
    role: input.role ?? "user",
    email: input.email.trim(),
    username: input.username.trim(),
    pw: input.pw,
  };

  extraUsers = [...extraUsers, user];
  snapshot = buildSnapshot(extraUsers);
  persist();
  emit();

  return user;
}

/**
 * ตรวจ username + รหัสผ่านจาก store (แทน login() แบบค่าคงที่)
 * @returns ผู้ใช้ที่ตรงกัน หรือ null
 */
export function authenticate(username: string, pw: string): User | null {
  const name = username.trim();
  return (
    snapshot.find((user) => user.username === name && user.pw === pw) ?? null
  );
}