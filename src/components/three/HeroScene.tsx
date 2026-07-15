"use client";

import { useRef, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Stars, Float, Preload } from "@react-three/drei";
import * as THREE from "three";
import CoreObject from "./CoreObject";
import OrbitRing from "./OrbitRing";

function PointerRig({
  pointer,
}: {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const { camera } = useThree();

  useFrame(() => {
    camera.position.x = THREE.MathUtils.lerp(
      camera.position.x,
      pointer.current.x * 0.6,
      0.02
    );
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      pointer.current.y * 0.4,
      0.02
    );
    camera.lookAt(0, 0, 0);
  });

  return null;
}

function SceneContents() {
  const pointer = useRef({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent) => {
    pointer.current = {
      x: (e.clientX / window.innerWidth) * 2 - 1,
      y: -(e.clientY / window.innerHeight) * 2 + 1,
    };
  };

  return (
    <group onPointerMove={handlePointerMove}>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={2} color="#22d3ee" />
      <pointLight position={[-5, -3, -5]} intensity={1.2} color="#6366f1" />

      <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.6}>
        <CoreObject pointer={pointer} />
      </Float>

      <OrbitRing radius={2.4} count={8} speed={0.12} tilt={0.4} color="#22d3ee" />
      <OrbitRing radius={3.1} count={12} speed={-0.08} tilt={-0.25} color="#6366f1" />

      <Stars
        radius={50}
        depth={40}
        count={1800}
        factor={2.2}
        saturation={0}
        fade
        speed={0.6}
      />

      <PointerRig pointer={pointer} />
    </group>
  );
}

/**
 * Full-viewport interactive 3D scene for the hero section. Wrapped in a
 * plain <div onPointerMove> at the DOM level (via SceneContents' group)
 * rather than relying on OrbitControls, since the hero should feel alive
 * without hijacking page scroll.
 */
export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 45 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="!absolute inset-0"
    >
      <Suspense fallback={null}>
        <SceneContents />
        <Preload all />
      </Suspense>
    </Canvas>
  );
}
