"use client";

/**
 * Session ของผู้ใช้ (mock) — เก็บ id ผู้ใช้ที่ log in แล้วใน sessionStorage
 *
 * รวมทุกอย่างที่เกี่ยวกับ session ไว้ที่เดียว:
 * - `SESSION_KEY`  คีย์ที่ใช้เก็บ
 * - `useSessionUserId()`  hook อ่าน id (undefined = ฝั่ง server, null = ยังไม่ log in)
 * - `signIn()`     บันทึก id ลง sessionStorage
 * - `signOut()`    ลบ session แล้วพาไป /login
 *
 * ⚠️ ของจริงควรใช้ cookie/session ฝั่ง server ไม่ใช่ sessionStorage
 */
import { useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";

/** ชนิดของ router จาก useRouter() — ใช้เป็นพารามิเตอร์ของ signOut */
export type AppRouter = ReturnType<typeof useRouter>;

/** คีย์ที่ใช้เก็บ id ผู้ใช้ที่ log in แล้ว */
export const SESSION_KEY = "odonto:user";

/* sessionStorage ไม่มี event ให้ subscribe — ไม่ต้องมี listener */
const subscribe = () => () => {};
const readSession = () => sessionStorage.getItem(SESSION_KEY);
/* undefined = ยังอยู่ฝั่ง server (useSyncExternalStore จะใช้ค่า client ต่อ) */
const readServerSession = () => undefined;

/**
 * อ่าน id ผู้ใช้ที่ log in อยู่
 * @returns `undefined` = ยังไม่รู้ผล (ฝั่ง server), `null` = ยังไม่ log in
 */
export function useSessionUserId(): string | null | undefined {
  return useSyncExternalStore(subscribe, readSession, readServerSession);
}

/** บันทึกว่าผู้ใช้ id นี้ log in อยู่ */
export function signIn(userId: string) {
  sessionStorage.setItem(SESSION_KEY, userId);
}

/**
 * ออกจากระบบ — ลบ session แล้วไปหน้า login
 * @param router router จาก useRouter()
 */
export function signOut(router: AppRouter) {
  sessionStorage.removeItem(SESSION_KEY);
  router.push("/login");
}