"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin, Calendar } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { education, personal } from "@/data/resume";

export default function Education() {
  return (
    <section id="education" className="relative z-10 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Education" title="Academic foundation." />

        <div className="mt-14 space-y-6">
          {education.map((edu, i) => (
            <motion.div
              key={edu.school}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <GlassCard glow className="flex flex-col gap-6 p-8 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-2 text-black">
                    <GraduationCap size={22} />
                  </span>
                  <div>
                    <h3 className="font-[var(--font-display)] text-xl font-semibold">
                      {edu.school}
                    </h3>
                    <p className="mt-1 text-muted">{edu.degree}</p>
                    <p className="mt-1 text-sm text-accent">{edu.specialization}</p>
                  </div>
                </div>

                <div className="flex flex-col gap-2 text-sm text-muted md:items-end">
                  <span className="flex items-center gap-2">
                    <Calendar size={14} className="text-accent" />
                    {edu.period}
                  </span>
                  <span className="flex items-center gap-2">
                    <MapPin size={14} className="text-accent" />
                    {personal.location}
                  </span>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
