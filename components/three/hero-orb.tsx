"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function WireIcosahedron() {
  const mesh = useRef<THREE.Mesh>(null);
  const inner = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (mesh.current) {
      mesh.current.rotation.y += delta * 0.12;
      mesh.current.rotation.x += delta * 0.04;
      // subtle parallax toward the cursor, always settles back
      mesh.current.rotation.x = THREE.MathUtils.lerp(
        mesh.current.rotation.x,
        mesh.current.rotation.x + state.pointer.y * 0.06,
        0.03
      );
    }
    if (inner.current) {
      inner.current.rotation.y -= delta * 0.08;
    }
  });

  return (
    <group>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshBasicMaterial color="#C9A15C" wireframe transparent opacity={0.55} />
      </mesh>
      <mesh ref={inner} scale={0.62}>
        <icosahedronGeometry args={[1.6, 0]} />
        <meshBasicMaterial color="#F5F3EE" wireframe transparent opacity={0.18} />
      </mesh>
    </group>
  );
}

export function HeroOrb() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute right-[2vw] top-1/2 hidden h-[420px] w-[420px] -translate-y-1/2 lg:block xl:h-[520px] xl:w-[520px]"
    >
      <Canvas camera={{ position: [0, 0, 5], fov: 40 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.6} />
        <WireIcosahedron />
      </Canvas>
    </div>
  );
}
