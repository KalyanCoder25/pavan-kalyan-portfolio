"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Star, GitFork, ExternalLink } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import { personal } from "@/data/resume";
import type { GitHubRepo } from "@/lib/github";

/**
 * Client-side fetch of the latest public, non-fork GitHub repositories
 * for the configured username. Kept client-side (rather than a server
 * component) so the Projects section stays interactive and always shows
 * fresh data without requiring a rebuild/redeploy.
 */
export default function LatestRepos() {
  const [repos, setRepos] = useState<GitHubRepo[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!personal.githubUsername) {
      setError(true);
      return;
    }

    const controller = new AbortController();

    fetch(
      `https://api.github.com/users/${personal.githubUsername}/repos?sort=updated&per_page=100`,
      { signal: controller.signal, headers: { Accept: "application/vnd.github+json" } }
    )
      .then((res) => {
        if (!res.ok) throw new Error("GitHub API error");
        return res.json() as Promise<GitHubRepo[]>;
      })
      .then((data) => {
        const filtered = data
          .filter((r) => !r.fork)
          .sort(
            (a, b) =>
              new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
          )
          .slice(0, 4);
        setRepos(filtered);
      })
      .catch(() => setError(true));

    return () => controller.abort();
  }, []);

  if (error || (repos && repos.length === 0)) {
    return (
      <GlassCard className="p-8 text-center">
        <Github className="mx-auto text-muted" size={24} />
        <p className="mt-3 text-sm text-muted">
          Live repositories will appear here once{" "}
          <code className="font-mono text-accent">
            NEXT_PUBLIC_GITHUB_USERNAME
          </code>{" "}
          is configured in the environment.
        </p>
      </GlassCard>
    );
  }

  if (!repos) {
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-32 animate-pulse rounded-2xl bg-white/[0.03]" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {repos.map((repo, i) => (
        <motion.a
          key={repo.id}
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-hover
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.08 }}
        >
          <GlassCard className="h-full p-5 transition-colors hover:border-accent/40">
            <div className="flex items-center justify-between">
              <h4 className="flex items-center gap-2 font-medium text-foreground">
                <Github size={15} className="text-accent" />
                {repo.name}
              </h4>
              <ExternalLink size={14} className="text-muted" />
            </div>
            <p className="mt-2 line-clamp-2 text-sm text-muted">
              {repo.description || "No description provided."}
            </p>
            <div className="mt-4 flex items-center gap-4 text-xs text-muted">
              {repo.language && (
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  {repo.language}
                </span>
              )}
              <span className="flex items-center gap-1">
                <Star size={12} /> {repo.stargazers_count}
              </span>
              <span className="flex items-center gap-1">
                <GitFork size={12} /> {repo.forks_count}
              </span>
            </div>
          </GlassCard>
        </motion.a>
      ))}
    </div>
  );
}
