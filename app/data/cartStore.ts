"use client";

/**
 * Store ของตะกร้าสินค้า (ฝั่ง client)
 *
 * ทำไมต้องมีไฟล์นี้
 * - เดิม `cartCount` เป็น useState ในหน้า home อย่างเดียว refresh แล้วหาย
 * - ที่นี่ทำชั้นบาง ๆ ที่ "ทับ" ค่าตะกร้าไว้บน localStorage
 *   แล้วแจ้งทุก component ที่ subscribe อยู่ให้ re-render
 *
 * หลักการ
 * - เก็บตะกร้าเป็น array ของ { productId, name, price, quantity }
 * - snapshot ถูก cache ไว้ เพื่อให้ getSnapshot คืน reference เดิมเมื่อไม่มีอะไรเปลี่ยน
 *
 * ⚠️ ของจริงควรย้ายไปฝั่ง server/API — localStorage เป็นแค่ที่พักชั่วคราว
 */
import { useSyncExternalStore } from "react";
import type { Product } from "./products";

/** คีย์ localStorage ที่เก็บตะกร้า */
const CART_KEY = "odonto:cart";

/** รายการ 1 ชิ้นในตะกร้า */
export type CartItem = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
};

/** อ่านตะกร้าจาก localStorage (ปลอดภัยเมื่ออยู่ฝั่ง server) */
function readStorage(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (row): row is CartItem =>
        Boolean(row) &&
        typeof row === "object" &&
        typeof (row as CartItem).productId === "string" &&
        typeof (row as CartItem).quantity === "number",
    );
  } catch {
    /* ข้อมูลเสียหาย — เริ่มจากตะกร้าว่าง */
    return [];
  }
}

/* ---------- สถานะของ store (module scope) ---------- */

let cart: CartItem[] = readStorage();
let snapshot: CartItem[] = cart;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function persist() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch {
    /* localStorage เต็ม/ถูกปิด — ค่าที่แก้ยังอยู่ในหน่วยความจำ */
  }
}

/* ---------- API ---------- */

export function subscribeCart(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/**
 * ตะกร้าว่างสำหรับฝั่ง server — ต้องเป็น reference เดียวตลอดอายุโมดูล
 *
 * ถ้าคืน `[]` ใหม่ทุกครั้ง useSyncExternalStore จะเห็นว่า snapshot เปลี่ยน
 * แล้ว re-render ไม่หยุด (error: "The result of getServerSnapshot should be cached")
 */
const EMPTY_CART: CartItem[] = [];

/** snapshot ฝั่ง client */
export function getCart(): CartItem[] {
  return snapshot;
}

/** snapshot ฝั่ง server — ตะกร้าว่าง (reference คงที่) */
export function getServerCart(): CartItem[] {
  return EMPTY_CART;
}

/** hook หลัก — re-render อัตโนมัติเมื่อตะกร้าเปลี่ยน */
export function useCart(): CartItem[] {
  return useSyncExternalStore(subscribeCart, getCart, getServerCart);
}

/** จำนวนชิ้นรวมในตะกร้า */
export function useCartCount(): number {
  const items = useCart();
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

/**
 * เพิ่มสินค้าลงตะกร้า — ถ้ามีอยู่แล้วบวกจำนวน
 * @param product สินค้าที่กด Add
 */
export function addToCart(product: Product) {
  const existing = cart.find((item) => item.productId === product.id);
  if (existing) {
    cart = cart.map((item) =>
      item.productId === product.id
        ? { ...item, quantity: item.quantity + 1 }
        : item,
    );
  } else {
    cart = [
      ...cart,
      {
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
      },
    ];
  }
  snapshot = cart;
  persist();
  emit();
}

/** ลบสินค้าออกจากตะกร้าทั้งรายการ */
export function removeFromCart(productId: string) {
  cart = cart.filter((item) => item.productId !== productId);
  snapshot = cart;
  persist();
  emit();
}