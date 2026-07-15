import { personal } from "@/data/resume";

export type GitHubRepo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  fork: boolean;
};

const GITHUB_API = "https://api.github.com";

/**
 * Fetches the authenticated user's most recently updated public,
 * non-fork repositories. Fails soft (returns []) so the UI can fall
 * back gracefully if the username isn't configured or the API is
 * rate-limited — this keeps the Projects section resilient offline
 * and during static builds without a token.
 */
export async function getLatestRepos(limit = 6): Promise<GitHubRepo[]> {
  if (!personal.githubUsername) return [];

  try {
    const res = await fetch(
      `${GITHUB_API}/users/${personal.githubUsername}/repos?sort=updated&per_page=100`,
      {
        next: { revalidate: 3600 },
        headers: { Accept: "application/vnd.github+json" },
      }
    );

    if (!res.ok) return [];

    const repos: GitHubRepo[] = await res.json();
    return repos
      .filter((r) => !r.fork)
      .sort(
        (a, b) =>
          new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
      )
      .slice(0, limit);
  } catch {
    return [];
  }
}

export type GitHubUserStats = {
  public_repos: number;
  followers: number;
  following: number;
};

export async function getUserStats(): Promise<GitHubUserStats | null> {
  if (!personal.githubUsername) return null;
  try {
    const res = await fetch(`${GITHUB_API}/users/${personal.githubUsername}`, {
      next: { revalidate: 3600 },
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}
