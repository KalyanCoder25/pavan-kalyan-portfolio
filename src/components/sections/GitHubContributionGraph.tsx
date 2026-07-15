"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { personal } from "@/data/resume";

type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

type ContributionResponse = {
  total: Record<string, number>;
  contributions: ContributionDay[];
};

const levelColor = [
  "bg-white/[0.04]",
  "bg-accent/25",
  "bg-accent/45",
  "bg-accent/70",
  "bg-accent",
];

/**
 * Renders a real GitHub contribution calendar using the public
 * github-contributions-api.deno.dev proxy (no auth/token required,
 * scrapes the same data shown on a GitHub profile page). Falls back to
 * a friendly empty state if the username isn't configured or the
 * request fails, so the section never breaks the build or page.
 */
export default function GitHubContributionGraph() {
  const [weeks, setWeeks] = useState<ContributionDay[][] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!personal.githubUsername) {
      setError(true);
      return;
    }

    const controller = new AbortController();

    fetch(
      `https://github-contributions-api.deno.dev/${personal.githubUsername}.json`,
      { signal: controller.signal }
    )
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json() as Promise<ContributionResponse>;
      })
      .then((data) => {
        const days = data.contributions;
        const chunked: ContributionDay[][] = [];
        for (let i = 0; i < days.length; i += 7) {
          chunked.push(days.slice(i, i + 7));
        }
        setWeeks(chunked);
      })
      .catch(() => setError(true));

    return () => controller.abort();
  }, []);

  if (error) {
    return (
      <p className="text-sm text-muted">
        Live contribution graph unavailable — configure{" "}
        <code className="font-mono text-accent">
          NEXT_PUBLIC_GITHUB_USERNAME
        </code>{" "}
        to enable it.
      </p>
    );
  }

  if (!weeks) {
    return (
      <div className="flex gap-1">
        {Array.from({ length: 30 }).map((_, i) => (
          <div key={i} className="h-3 w-3 animate-pulse rounded-sm bg-white/5" />
        ))}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto pb-2">
      <div className="flex gap-1">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map((day, di) => (
              <motion.div
                key={day.date}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.2, delay: (wi * 7 + di) * 0.0015 }}
                title={`${day.count} contributions on ${day.date}`}
                className={`h-3 w-3 rounded-sm ${levelColor[day.level]}`}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
