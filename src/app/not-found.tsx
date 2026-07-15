"use client";

import { motion } from "framer-motion";
import { Home, ArrowLeft } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
      <motion.span
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="font-[var(--font-display)] text-[7rem] font-bold leading-none text-gradient sm:text-[10rem]"
      >
        404
      </motion.span>

      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="mt-4 font-[var(--font-display)] text-2xl font-semibold sm:text-3xl"
      >
        This route hasn&apos;t been deployed.
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.25 }}
        className="mt-3 max-w-md text-muted"
      >
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
        Let&apos;s get you back on track.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35 }}
        className="mt-8 flex flex-wrap items-center justify-center gap-4"
      >
        <MagneticButton href="/" variant="primary">
          <Home size={15} /> Back to Home
        </MagneticButton>
        <MagneticButton href="/#contact" variant="secondary">
          <ArrowLeft size={15} /> Contact Me
        </MagneticButton>
      </motion.div>
    </div>
  );
}
