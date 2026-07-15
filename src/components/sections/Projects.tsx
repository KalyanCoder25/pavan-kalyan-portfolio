"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, Sparkles } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import Badge from "@/components/ui/Badge";
import MagneticButton from "@/components/ui/MagneticButton";
import LatestRepos from "./LatestRepos";
import GitHubContributionGraph from "./GitHubContributionGraph";
import { projects, personal } from "@/data/resume";

export default function Projects() {
  return (
    <section id="projects" className="relative z-10 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built."
          description="Selected work from my résumé, plus a live feed of what I'm currently shipping on GitHub."
        />

        <div className="mt-14 space-y-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <GlassCard glow className="grid gap-8 p-8 md:grid-cols-5 md:p-10">
                <div className="md:col-span-3">
                  <div className="flex items-center gap-2">
                    {project.featured && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-3 py-1 text-xs font-mono text-accent">
                        <Sparkles size={12} /> Featured
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 font-[var(--font-display)] text-2xl font-semibold">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-muted leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <MagneticButton href={project.githubUrl} variant="secondary">
                      <Github size={15} /> View Code
                    </MagneticButton>
                    {project.liveUrl && (
                      <MagneticButton href={project.liveUrl} variant="primary">
                        <ExternalLink size={15} /> Live Demo
                      </MagneticButton>
                    )}
                  </div>
                </div>

                <div className="md:col-span-2">
                  <p className="text-xs font-mono uppercase tracking-widest text-accent">
                    Highlights
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {project.bullets.slice(0, 4).map((point) => (
                      <li key={point} className="flex gap-2 text-sm text-muted">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Live GitHub activity */}
        <div className="mt-20">
          <div className="flex items-center justify-between">
            <h3 className="font-[var(--font-display)] text-xl font-semibold">
              Latest on GitHub
            </h3>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              className="text-sm text-accent hover:underline"
            >
              View profile →
            </a>
          </div>
          <div className="mt-6">
            <LatestRepos />
          </div>

          <div className="mt-10">
            <p className="text-xs font-mono uppercase tracking-widest text-muted">
              Contribution Activity
            </p>
            <div className="mt-4">
              <GitHubContributionGraph />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
