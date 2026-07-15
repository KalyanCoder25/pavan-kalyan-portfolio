"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Icosahedron } from "@react-three/drei";
import * as THREE from "three";

type CoreObjectProps = {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
};

/**
 * The centerpiece object of the hero scene: a distorted, glowing
 * icosahedron that slowly rotates and gently follows the pointer,
 * evoking the "AI core" motif seen on premium engineering sites.
 */
export default function CoreObject({ pointer }: CoreObjectProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!groupRef.current || !meshRef.current) return;

    groupRef.current.rotation.y += delta * 0.15;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      pointer.current.y * 0.3,
      0.03
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      -pointer.current.x * 0.2,
      0.03
    );

    const t = state.clock.getElapsedTime();
    const scale = 1 + Math.sin(t * 0.8) * 0.03;
    meshRef.current.scale.setScalar(scale);
  });

  return (
    <group ref={groupRef}>
      <Icosahedron ref={meshRef} args={[1.4, 8]}>
        <MeshDistortMaterial
          color="#22d3ee"
          attach="material"
          distort={0.4}
          speed={1.6}
          roughness={0.15}
          metalness={0.85}
          emissive="#0891b2"
          emissiveIntensity={0.35}
        />
      </Icosahedron>
      <Icosahedron args={[1.85, 1]}>
        <meshBasicMaterial
          color="#6366f1"
          wireframe
          transparent
          opacity={0.18}
        />
      </Icosahedron>
    </group>
  );
}
