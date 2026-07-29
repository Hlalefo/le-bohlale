"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const GOLD = new THREE.Color("#C9A15C");
const NODE_COUNT = 90;
const FIELD = { x: 26, y: 15, z: 14 };
const LINK_DISTANCE = 5.2;

/**
 * A quiet field of connected nodes drifting behind the page.
 * Reads as "network / automation" without competing with copy.
 */
function NodeField() {
  const points = useRef<THREE.Points>(null);
  const lines = useRef<THREE.LineSegments>(null);
  const group = useRef<THREE.Group>(null);
  const { viewport } = useThree();

  const positions = useMemo(() => {
    const arr = new Float32Array(NODE_COUNT * 3);
    for (let i = 0; i < NODE_COUNT; i++) {
      arr[i * 3] = (Math.random() - 0.5) * FIELD.x;
      arr[i * 3 + 1] = (Math.random() - 0.5) * FIELD.y;
      arr[i * 3 + 2] = (Math.random() - 0.5) * FIELD.z;
    }
    return arr;
  }, []);

  const linePositions = useMemo(() => {
    const segments: number[] = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      const ax = positions[i * 3];
      const ay = positions[i * 3 + 1];
      const az = positions[i * 3 + 2];
      for (let j = i + 1; j < NODE_COUNT; j++) {
        const bx = positions[j * 3];
        const by = positions[j * 3 + 1];
        const bz = positions[j * 3 + 2];
        const d = Math.hypot(ax - bx, ay - by, az - bz);
        if (d < LINK_DISTANCE) {
          segments.push(ax, ay, az, bx, by, bz);
        }
      }
    }
    return new Float32Array(segments);
  }, [positions]);

  const mouse = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    mouse.current.x = state.pointer.x;
    mouse.current.y = state.pointer.y;

    if (group.current) {
      // Extremely slow ambient rotation + gentle parallax toward the pointer.
      group.current.rotation.y += 0.0006;
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        mouse.current.y * 0.05,
        0.02
      );
      group.current.rotation.y = THREE.MathUtils.lerp(
        group.current.rotation.y,
        group.current.rotation.y + mouse.current.x * 0.02,
        0.02
      );
    }
  });

  return (
    <group ref={group} scale={viewport.width < 8 ? 0.75 : 1}>
      <lineSegments ref={lines}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={linePositions.length / 3}
            array={linePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color={GOLD} transparent opacity={0.06} />
      </lineSegments>
      <points ref={points}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={NODE_COUNT}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial color={GOLD} size={0.045} transparent opacity={0.5} sizeAttenuation />
      </points>
    </group>
  );
}

export function NetworkBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 opacity-70"
      style={{ mixBlendMode: "screen" }}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 11], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <NodeField />
      </Canvas>
    </div>
  );
}
