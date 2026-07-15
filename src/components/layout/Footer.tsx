"use client";

import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { personal } from "@/data/resume";

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative z-10 border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="font-[var(--font-display)] text-lg font-semibold text-gradient">
              {personal.name}
            </p>
            <p className="mt-1 text-sm text-muted">{personal.title}</p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              data-cursor-hover
              className="flex h-10 w-10 items-center justify-center rounded-full glass hover:border-accent/60 hover:text-accent transition-colors"
            >
              <Github size={17} />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              data-cursor-hover
              className="flex h-10 w-10 items-center justify-center rounded-full glass hover:border-accent/60 hover:text-accent transition-colors"
            >
              <Linkedin size={17} />
            </a>
            <a
              href={`mailto:${personal.email}`}
              aria-label="Email"
              data-cursor-hover
              className="flex h-10 w-10 items-center justify-center rounded-full glass hover:border-accent/60 hover:text-accent transition-colors"
            >
              <Mail size={17} />
            </a>
            <button
              onClick={scrollTop}
              aria-label="Back to top"
              data-cursor-hover
              className="flex h-10 w-10 items-center justify-center rounded-full glass hover:border-accent/60 hover:text-accent transition-colors"
            >
              <ArrowUp size={17} />
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-border pt-6 text-xs text-muted sm:flex-row">
          <p>© {year} {personal.name}. All rights reserved.</p>
          <p>Designed & built with Next.js, React Three Fiber & Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
