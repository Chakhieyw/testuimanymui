"use client";

/**
 * โหลดไฟล์ OBJ และปรับวัสดุให้ดูเหมือนเคลือบฟัน แล้วบอก parent ว่าโหลดเสร็จ
 *
 * ขั้นตอนการทำงาน
 * 1. `useLoader` โหลด + แปลง OBJ เป็น three.js Group (มี cache ตาม url)
 * 2. clone ก๊อปปี้โมเดล เพื่อแก้ material ได้โดยไม่กระทบ cache ของ loader
 *    (ถ้าแก้ของจริง HMR หรือการกลับเข้าหน้าอีกครั้งจะได้ material ที่ถูกแก้ค้างไว้)
 * 3. เปลี่ยน material ของทุก mesh เป็น MeshPhysicalMaterial เงา ๆ
 * 4. effect ที่สองคอยเปิด/ปิด wireframe เมื่อผู้ใช้กดปุ่ม
 * 5. effect ที่สามเรียก `onReady()` เพื่อให้การ์ดปิด overlay "Loading"
 */
import { Center } from "@react-three/drei";
import { useLoader } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import { DoubleSide, Mesh, MeshPhysicalMaterial } from "three";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";
import { MATERIAL, MODEL } from "./config";

type Props = {
  /** true = แสดงเป็นโครงลวด (wireframe) */
  wireframe: boolean;
  /** เรียกครั้งเดียวเมื่อโมเดลถูกใส่เข้าฉากแล้ว */
  onReady: () => void;
};

export default function TeethModel({ wireframe, onReady }: Props) {
  /* useLoader คืนค่า object ที่โหลดแล้ว (Group) — ถ้าโหลดซ้ำ url เดิม
     จะได้ตัวที่ cache ไว้ ไม่ดาวน์โหลดใหม่ */
  const source = useLoader(OBJLoader, MODEL.url);

  /* useMemo: สร้างโมเดลที่ปรับแต่งแล้วครั้งเดียวต่อ source 1 ตัว
     (ไม่ให้สร้างใหม่ทุกครั้งที่ component re-render) */
  const model = useMemo(() => {
    const clone = source.clone(true);
    /* traverse = ไล่ทุก object ลูก (mesh) ในโมเดล */
    clone.traverse((child) => {
      if ((child as Mesh).isMesh) {
        (child as Mesh).material = new MeshPhysicalMaterial({
          ...MATERIAL,
          side: DoubleSide, // มองเห็นผิวทั้งสองด้าน (โมเดลอาจมี face กลับด้าน)
        });
      }
    });
    return clone;
  }, [source]);

  /* wireframe เปลี่ยนบ่อย (กดปุ่ม) จึงแยก effect นี้ไว้ ไม่ต้องสร้างโมเดลใหม่ */
  useEffect(() => {
    model.traverse((child) => {
      const mesh = child as Mesh;
      if (!mesh.isMesh) return;

      /* material อาจเป็นตัวเดียวหรือ array — normalize ให้เป็น array ก่อน */
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const material of materials) {
        /* เช็คว่า material นี้รองรับ wireframe จริงก่อนเขียนค่า */
        if ("wireframe" in material) {
          (material as MeshPhysicalMaterial).wireframe = wireframe;
        }
      }
    });
  }, [model, wireframe]);

  /* แจ้ง parent ว่าโมเดลพร้อมแล้ว (ใช้ซ่อน loading overlay) */
  useEffect(() => {
    onReady();
  }, [onReady]);

  return (
    /* Center = เลื่อนโมเดลให้จุดศูนย์กลางอยู่ที่ origin
       เพื่อให้การหมุนรอบตัวดูเป็นธรรมชาติ */
    <Center>
      <primitive object={model} />
    </Center>
  );
}
