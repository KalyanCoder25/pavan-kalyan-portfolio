"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { skillCategories } from "@/data/resume";
import { cn } from "@/lib/utils";

export default function Skills() {
  const [active, setActive] = useState(0);
  const current = skillCategories[active];

  return (
    <section id="skills" className="relative z-10 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Skills"
          title="A toolbox built for cloud-native backends."
          description="Click a category to explore proficiency and the specific tools behind it."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          {/* Category selector */}
          <div className="lg:col-span-2 space-y-2">
            {skillCategories.map((cat, i) => (
              <button
                key={cat.category}
                onClick={() => setActive(i)}
                data-cursor-hover
                className={cn(
                  "w-full rounded-xl border px-5 py-4 text-left transition-all duration-300",
                  active === i
                    ? "glass-strong border-accent/50 shadow-[0_0_24px_-8px_var(--accent-glow)]"
                    : "glass border-transparent hover:border-border"
                )}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "font-medium transition-colors",
                      active === i ? "text-accent" : "text-foreground"
                    )}
                  >
                    {cat.category}
                  </span>
                  <span className="font-mono text-xs text-muted">
                    {cat.level}%
                  </span>
                </div>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${cat.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut", delay: i * 0.05 }}
                    className="h-full rounded-full bg-gradient-to-r from-accent to-accent-2"
                  />
                </div>
              </button>
            ))}
          </div>

          {/* Detail panel */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.category}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
              >
                <GlassCard glow className="p-8 h-full">
                  <span className="text-xs font-mono uppercase tracking-widest text-accent">
                    {current.category}
                  </span>
                  <h3 className="mt-2 font-[var(--font-display)] text-2xl font-semibold">
                    Proficiency: {current.level}%
                  </h3>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {current.skills.map((skill, i) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: i * 0.06 }}
                        className="rounded-full border border-border bg-white/5 px-4 py-2 text-sm text-foreground"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
