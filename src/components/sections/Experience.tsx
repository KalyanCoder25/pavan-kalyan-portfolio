"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { experience } from "@/data/resume";

export default function Experience() {
  return (
    <section id="experience" className="relative z-10 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Experience"
          title="My journey so far."
          description="Academic milestones, certifications and independent projects that shaped my engineering foundation."
        />

        <div className="relative mt-14 space-y-8 before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-accent before:via-border before:to-transparent md:before:left-1/2">
          {experience.map((exp, i) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="relative pl-10 md:grid md:grid-cols-2 md:gap-10 md:pl-0"
            >
              <div className={i % 2 === 0 ? "md:order-1" : "md:order-2"}>
                {i % 2 === 0 && (
                  <div className="hidden md:block">
                    <TimelineCard exp={exp} />
                  </div>
                )}
              </div>

              <span className="absolute left-0 top-1 z-10 flex h-8 w-8 items-center justify-center rounded-full glass-strong border border-accent/50 text-accent md:left-1/2 md:-translate-x-1/2">
                <GraduationCap size={14} />
              </span>

              <div className={i % 2 === 0 ? "md:order-2" : "md:order-1"}>
                <TimelineCard exp={exp} className="md:hidden" />
                {i % 2 !== 0 && (
                  <div className="hidden md:block">
                    <TimelineCard exp={exp} />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TimelineCard({
  exp,
  className,
}: {
  exp: (typeof experience)[number];
  className?: string;
}) {
  return (
    <GlassCard className={`p-6 hover:border-accent/40 transition-colors ${className ?? ""}`}>
      <span className="font-mono text-xs text-accent">{exp.period}</span>
      <h3 className="mt-1.5 font-[var(--font-display)] text-lg font-semibold">
        {exp.role}
      </h3>
      <p className="text-sm text-muted">{exp.org}</p>
      <ul className="mt-3 space-y-1.5 text-sm text-muted">
        {exp.points.map((point) => (
          <li key={point} className="flex gap-2">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </GlassCard>
  );
}
