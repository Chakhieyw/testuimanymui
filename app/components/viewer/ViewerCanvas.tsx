"use client";

/**
 * ชั้น WebGL ของ viewer — มีแค่ "ฉาก 3D" ไม่มี UI การ์ด
 *
 * เนื้อหาข้างใน <Canvas>
 * - ไฟล์นี้คือฝั่ง three.js: แสง, โมเดล, ตัวควบคุมกล้อง
 * - component ลูกทุกตัวที่อยู่ใน <Canvas> ทำงานในบริบทของ three.js
 *   (ไม่ใช่ DOM) จึงใช้ <div> หรือ MUI ข้างในไม่ได้
 */
import { Bounds, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import type { ComponentRef, RefObject } from "react";
import TeethModel from "./TeethModel";
import { CAMERA, ORBIT } from "./config";

/** type ของ ref ที่ชี้ไปยัง OrbitControls (ใช้สั่ง reset()) */
export type OrbitControlsHandle = ComponentRef<typeof OrbitControls>;

type Props = {
  /** true = กล้องหมุนรอบโมเดลอัตโนมัติ */
  autoRotate: boolean;
  /** true = แสดงโมเดลเป็นโครงลวด */
  wireframe: boolean;
  /** ref ที่การ์ดใช้เรียก reset view */
  controlsRef: RefObject<OrbitControlsHandle | null>;
  /** แจ้งเมื่อโมเดลโหลดเสร็จ (ใช้ปิด loading overlay) */
  onModelReady: () => void;
};

export default function ViewerCanvas({
  autoRotate,
  wireframe,
  controlsRef,
  onModelReady,
}: Props) {
  return (
    <Canvas
      camera={CAMERA}
      /* dpr = device pixel ratio — จำกัดไม่เกิน 2 กันจอ retina กินแรงเกินไป */
      dpr={[1, 2]}
      /* alpha: true = พื้นหลังโปร่งใส ให้เห็น gradient ของการ์ดด้านหลัง */
      gl={{ antialias: true, alpha: true }}
    >
      {/* ---- ไฟล์แสง (จัดเป็น rig: หลัก + เติม + ขอบ) ---- */}
      <ambientLight intensity={0.55} />
      {/* hemisphereLight = แสงจากฟ้า (บน) และพื้น (ล่าง) ให้สีแตกต่างกัน */}
      <hemisphereLight args={["#dff6ff", "#0a1424", 1.1]} />
      {/* แสงหลักจากด้านขวาบน ให้ผิวฟันมีไฮไลต์ */}
      <directionalLight position={[3, 5, 4]} intensity={2.2} color="#f2fffd" />
      {/* แสงเขียวจากด้านหลังซ้าย ให้ขอบเรือง ๆ ตามแบรนด์ */}
      <directionalLight position={[-4, 2, -3]} intensity={1.1} color="#7ff5e3" />
      {/* แสงม่วงจากด้านล่าง ให้เงาไม่ดำสนิท */}
      <pointLight position={[0, -2.5, 3]} intensity={8} color="#9d8cff" />

      {/* Suspense = โชว์ fallback (null) ระหว่างรอโมเดลโหลด
          Bounds = จัดกล้องให้พอดีโมเดลทุกขนาด (fit) ตัดส่วนเกิน (clip)
          และคอยปรับเมื่อมีอะไรเปลี่ยน (observe) */}
      <Suspense fallback={null}>
        <Bounds fit clip observe margin={1.15}>
          <TeethModel wireframe={wireframe} onReady={onModelReady} />
        </Bounds>
      </Suspense>

      {/* ตัวควบคุมกล้อง: ลากหมุน / สกรอลซูม / คลิกขวาเลื่อน
          enableDamping = มีความหนืดตอนหยุดลาก รู้สึกนุ่มนวลกว่า */}
      <OrbitControls
        ref={controlsRef}
        makeDefault
        enableDamping
        dampingFactor={ORBIT.dampingFactor}
        autoRotate={autoRotate}
        autoRotateSpeed={ORBIT.autoRotateSpeed}
        minDistance={ORBIT.minDistance}
        maxDistance={ORBIT.maxDistance}
      />
    </Canvas>
  );
}
