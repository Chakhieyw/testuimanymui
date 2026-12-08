"use client";

/**
 * Store ของสินค้า (ฝั่ง client) — ให้ admin แก้ไขข้อมูลสินค้าได้
 *
 * ทำไมต้องมีไฟล์นี้
 * - เดิม `products` ใน data/products.ts เป็นค่าคงที่ อ่านได้อย่างเดียว
 *   พอ admin แก้ไขแล้วหน้าร้านก็ไม่เปลี่ยนตาม
 * - ที่นี่จึงทำชั้นบาง ๆ ที่ "ทับ" ค่าที่ admin แก้ไว้บนข้อมูลตั้งต้น
 *   แล้วแจ้งทุก component ที่ subscribe อยู่ให้ re-render
 *
 * หลักการ
 * - `products` ใน data/products.ts ยังเป็น "ข้อมูลตั้งต้น" (seed) ไม่ถูกแก้
 * - ค่าที่ admin แก้ เก็บเป็น overrides ต่อ id แล้ว persist ลง localStorage
 * - snapshot ถูก cache ไว้ เพื่อให้ getSnapshot คืน reference เดิมเมื่อไม่มีอะไรเปลี่ยน
 *   (ถ้าคืน array ใหม่ทุกครั้ง useSyncExternalStore จะ re-render ไม่หยุด)
 *
 * ⚠️ ของจริงควรย้ายการแก้ไขไปฝั่ง server/API — localStorage เป็นแค่ที่พักชั่วคราว
 */
import { useSyncExternalStore } from "react";
import {
  products as baseProducts,
  type Product,
  type ProductCategory,
} from "./products";

/** คีย์ localStorage ที่เก็บค่าที่ admin แก้ไข */
const OVERRIDE_KEY = "odonto:product-overrides";

/** ฟิลด์ที่ admin แก้ไขได้ (เฉพาะฟิลด์ที่เก็บลง localStorage ได้) */
export type ProductDraft = {
  name: string;
  category: ProductCategory;
  description: string;
  price: number;
  rating: number;
  sales: number;
  formats: string[];
  badge: string;
};

/** ค่าที่แก้ไว้ต่อ id — id ไหนไม่มีในนี้คือใช้ค่าตั้งต้น */
type Overrides = Record<string, Partial<ProductDraft>>;

/** อ่าน overrides จาก localStorage (ปลอดภัยเมื่ออยู่ฝั่ง server) */
function readStorage(): Overrides {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(OVERRIDE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    return parsed as Overrides;
  } catch {
    /* ข้อมูลเสียหาย — เริ่มจากค่าตั้งต้นดีกว่าให้หน้าจอพัง */
    return {};
  }
}

/** ทับค่าตั้งต้นด้วย overrides */
function merge(overrides: Overrides): Product[] {
  return baseProducts.map((product) => {
    const patch = overrides[product.id];
    return patch ? { ...product, ...patch } : product;
  });
}

/* ---------- สถานะของ store (module scope) ---------- */

let overrides: Overrides = readStorage();
let snapshot: Product[] = merge(overrides);
const listeners = new Set<() => void>();

/** แจ้งทุก component ที่ subscribe อยู่ */
function emit() {
  listeners.forEach((listener) => listener());
}

/** เขียน overrides ลง localStorage */
function persist() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(OVERRIDE_KEY, JSON.stringify(overrides));
  } catch {
    /* localStorage เต็ม/ถูกปิด — ค่าที่แก้ยังอยู่ในหน่วยความจำจนกว่าจะรีเฟรช */
  }
}

/* ---------- API ที่ component เรียกใช้ ---------- */

/** subscribe สำหรับ useSyncExternalStore */
export function subscribeProducts(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** snapshot ฝั่ง client (ค่าที่ admin แก้แล้ว) */
export function getProducts(): Product[] {
  return snapshot;
}

/** snapshot ฝั่ง server — ค่าตั้งต้น (reference คงที่) */
export function getServerProducts(): Product[] {
  return baseProducts;
}

/**
 * hook หลักที่ component ใช้ — re-render อัตโนมัติเมื่อมีการแก้ไขสินค้า
 * @example const products = useProducts();
 */
export function useProducts(): Product[] {
  return useSyncExternalStore(
    subscribeProducts,
    getProducts,
    getServerProducts,
  );
}

/**
 * บันทึกการแก้ไขสินค้า 1 ชิ้น
 * @param id    รหัสสินค้า
 * @param draft ค่าใหม่ทั้งชุด (ฟิลด์ที่แก้ได้)
 */
export function updateProduct(id: string, draft: ProductDraft) {
  overrides = { ...overrides, [id]: { ...draft } };
  snapshot = merge(overrides);
  persist();
  emit();
}

/**
 * คืนค่าสินค้า 1 ชิ้นกลับเป็นค่าเริ่มต้น (ลบ overrides ของ id นั้น)
 */
export function resetProduct(id: string) {
  if (!overrides[id]) return;
  const next = { ...overrides };
  delete next[id];
  overrides = next;
  snapshot = merge(overrides);
  persist();
  emit();
}

/** สินค้านี้ถูก admin แก้ไขไว้หรือยัง */
export function isOverridden(id: string) {
  return Boolean(overrides[id]);
}

/**
 * แปลง Product -> ProductDraft (ใช้เติมค่าลงฟอร์มแก้ไข)
 */
export function toDraft(product: Product): ProductDraft {
  return {
    name: product.name,
    category: product.category,
    description: product.description,
    price: product.price,
    rating: product.rating,
    sales: product.sales,
    formats: [...product.formats],
    badge: product.badge ?? "",
  };
}