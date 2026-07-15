"use client";

import { AnchorHTMLAttributes, ButtonHTMLAttributes, useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type BaseProps = {
  variant?: "primary" | "secondary" | "ghost";
  children: React.ReactNode;
  className?: string;
};

type AsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type AsAnchor = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type MagneticButtonProps = AsButton | AsAnchor;

const variantClasses = {
  primary:
    "bg-gradient-to-r from-accent to-accent-2 text-black font-semibold shadow-[0_0_30px_var(--accent-glow)]",
  secondary: "glass text-foreground border border-border",
  ghost: "text-foreground hover:text-accent",
};

/** A button that subtly follows the cursor within its bounds (magnetic hover). */
export default function MagneticButton(props: MagneticButtonProps) {
  const { variant = "primary", className, children, href, ...rest } = props;
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    setOffset({ x: relX * 0.25, y: relY * 0.25 });
  };

  const handleMouseLeave = () => setOffset({ x: 0, y: 0 });

  const content = (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 150, damping: 12, mass: 0.3 }}
      className="inline-block"
      data-cursor-hover
    >
      <span
        className={cn(
          "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm transition-all duration-300 hover:scale-[1.03] active:scale-[0.97]",
          variantClasses[variant],
          className
        )}
      >
        {children}
      </span>
    </motion.div>
  );

  if (href) {
    return (
      <a
        href={href}
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
        className="inline-block"
      >
        {content}
      </a>
    );
  }

  return (
    <button {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)} className="inline-block">
      {content}
    </button>
  );
}
