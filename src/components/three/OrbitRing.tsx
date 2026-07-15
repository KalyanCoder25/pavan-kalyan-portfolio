"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type OrbitRingProps = {
  radius: number;
  count: number;
  speed: number;
  tilt: number;
  color: string;
};

/** A ring of small glowing nodes that orbit the core object. */
export default function OrbitRing({
  radius,
  count,
  speed,
  tilt,
  color,
}: OrbitRingProps) {
  const groupRef = useRef<THREE.Group>(null);

  const nodes = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2;
      return { angle, x: Math.cos(angle) * radius, z: Math.sin(angle) * radius };
    });
  }, [count, radius]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * speed;
    }
  });

  return (
    <group ref={groupRef} rotation={[tilt, 0, 0]}>
      <mesh>
        <torusGeometry args={[radius, 0.004, 8, 128]} />
        <meshBasicMaterial color={color} transparent opacity={0.25} />
      </mesh>
      {nodes.map((n, i) => (
        <mesh key={i} position={[n.x, 0, n.z]}>
          <sphereGeometry args={[0.035, 12, 12]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={1.4}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}
