"use client";

import { useMousePosition } from "@/hooks/useMousePosition";

/**
 * A large soft radial gradient that follows the cursor, giving glass
 * panels and section backgrounds a subtle "flashlight" highlight —
 * a signature touch on premium dark-themed engineering sites.
 */
export default function MouseSpotlight() {
  const position = useMousePosition();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] hidden md:block transition-opacity duration-300"
      style={{
        opacity: position ? 1 : 0,
        background: position
          ? `radial-gradient(600px circle at ${position.x}px ${position.y}px, var(--accent-glow), transparent 60%)`
          : undefined,
        mixBlendMode: "screen",
      }}
    />
  );
}
