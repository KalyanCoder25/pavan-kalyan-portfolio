"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Cloud, Server, Layers, Terminal } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import Badge from "@/components/ui/Badge";
import { personal, summary, areasOfInterest } from "@/data/resume";

const highlights = [
  {
    icon: Cloud,
    title: "Cloud-Native Focus",
    text: "Hands-on with AWS (EC2, S3, IAM) and GCP, specializing in Cloud Infrastructure Design & Engineering.",
  },
  {
    icon: Server,
    title: "Backend Engineering",
    text: "Ships production-style REST APIs with Java, Spring Boot and Node.js backed by MySQL/MongoDB.",
  },
  {
    icon: Layers,
    title: "Full-Stack Delivery",
    text: "Builds complete, layered applications end-to-end — from React frontends to persisted data layers.",
  },
  {
    icon: Terminal,
    title: "CS Fundamentals",
    text: "Strong grounding in DSA, OOP, DBMS, Operating Systems and Computer Networks.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative z-10 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering reliable systems, from database to deploy."
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-5 lg:items-start">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2"
          >
            <GlassCard glow className="relative overflow-hidden p-3">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl">
                <Image
                  src="/images/profile.jpg"
                  alt={`Portrait of ${personal.name}`}
                  fill
                  sizes="(max-width: 1024px) 90vw, 400px"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
              </div>
            </GlassCard>

            <div className="mt-6 flex flex-wrap gap-2">
              {areasOfInterest.map((area) => (
                <Badge key={area}>{area}</Badge>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <p className="text-base leading-relaxed text-muted md:text-lg">
              {summary}
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {highlights.map((h, i) => (
                <motion.div
                  key={h.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                >
                  <GlassCard className="h-full p-5 transition-colors hover:border-accent/40">
                    <h.icon className="text-accent" size={20} />
                    <h3 className="mt-3 font-semibold text-foreground">
                      {h.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-muted leading-relaxed">
                      {h.text}
                    </p>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
