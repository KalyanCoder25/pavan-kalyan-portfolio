"use client";

import { useEffect, useState } from "react";

export type MousePosition = { x: number; y: number };

/**
 * Tracks the pointer's viewport position. Returns null until the first
 * pointer event fires, so consumers can avoid rendering effects before
 * there's a real coordinate (important for SSR / touch devices).
 */
export function useMousePosition() {
  const [position, setPosition] = useState<MousePosition | null>(null);

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  return position;
}
