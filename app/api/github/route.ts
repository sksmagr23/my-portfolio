import { NextResponse } from 'next/server';
import { personalInfo } from '@/app/data/portfolio';

export interface GitHubStatsPayload {
  username: string;
  publicRepos: number;
  followers: number;
  totalCommits: number;
  totalPrs: number;
  mergedPrs: number;
  openPrs: number;
  closedPrs: number;
  totalContributions: number;
  lastYearContributions: number;
  contributionsByYear: Record<string, number>;
  activeDays: number;
  longestStreak: number;
  currentStreak: number;
  bestDay: { date: string; count: number };
  live: boolean;
}

const FALLBACK_STATS: GitHubStatsPayload = {
  username: personalInfo.githubUsername,
  publicRepos: 68,
  followers: 19,
  totalCommits: 826,
  totalPrs: 121,
  mergedPrs: 111,
  openPrs: 3,
  closedPrs: 7,
  totalContributions: 1511,
  lastYearContributions: 539,
  contributionsByYear: {
    '2023': 1,
    '2024': 534,
    '2025': 443,
    '2026': 533,
  },
  activeDays: 140,
  longestStreak: 21,
  currentStreak: 1,
  bestDay: { date: '2026-09-05', count: 14 },
  live: false,
};

interface ContribDay {
  date: string;
  count: number;
  level: number;
}

function computeStreakStats(days: ContribDay[]) {
  let longestStreak = 0;
  let running = 0;
  let activeDays = 0;
  let bestDay = { date: '', count: 0 };

  for (const d of days) {
    if (d.count > 0) {
      activeDays++;
      running++;
      if (running > longestStreak) longestStreak = running;
      if (d.count > bestDay.count) bestDay = { date: d.date, count: d.count };
    } else {
      running = 0;
    }
  }

  let currentStreak = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) {
      currentStreak++;
    } else if (i < days.length - 1) {
      break;
    }
  }

  return { activeDays, longestStreak, currentStreak, bestDay };
}

function buildHeaders() {
  const headers: Record<string, string> = {
    'User-Agent': `${personalInfo.githubUsername}-portfolio`,
    Accept: 'application/vnd.github+json',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

async function fetchJson<T>(url: string, headers: Record<string, string>): Promise<T | null> {
  try {
    const res = await fetch(url, { headers, next: { revalidate: 3600 } });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function GET() {
  const username = personalInfo.githubUsername;
  const ghHeaders = buildHeaders();
  const baseHeaders = { 'User-Agent': `${username}-portfolio` };

  try {
    const [contribsAll, contribsLast, userProfile] = await Promise.all([
      fetchJson<{ total?: Record<string, number> }>(
        `https://github-contributions-api.jogruber.de/v4/${username}?y=all`,
        baseHeaders
      ),
      fetchJson<{ total?: { lastYear?: number }; contributions?: ContribDay[] }>(
        `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
        baseHeaders
      ),
      fetchJson<{ public_repos?: number; followers?: number }>(
        `https://api.github.com/users/${username}`,
        ghHeaders
      ),
    ]);

    let totalCommits = FALLBACK_STATS.totalCommits;
    let totalPrs = FALLBACK_STATS.totalPrs;
    let mergedPrs = FALLBACK_STATS.mergedPrs;
    let openPrs = FALLBACK_STATS.openPrs;
    let gotLiveSearch = false;

    if (process.env.GITHUB_TOKEN) {
      const gqlQuery = `
        query($login: String!) {
          user(login: $login) {
            pullRequests(states: [OPEN, CLOSED, MERGED]) { totalCount }
            mergedPRs: pullRequests(states: MERGED) { totalCount }
            openPRs: pullRequests(states: OPEN) { totalCount }
            contributionsCollection {
              totalCommitContributions
              restrictedContributionsCount
            }
          }
        }
      `;
      const gqlRes = await fetch('https://api.github.com/graphql', {
        method: 'POST',
        headers: { ...ghHeaders, 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: gqlQuery, variables: { login: username } }),
        next: { revalidate: 3600 },
      });
      if (gqlRes.ok) {
        const gqlJson = await gqlRes.json();
        const u = gqlJson?.data?.user;
        if (u) {
          totalPrs = u.pullRequests?.totalCount ?? totalPrs;
          mergedPrs = u.mergedPRs?.totalCount ?? mergedPrs;
          openPrs = u.openPRs?.totalCount ?? openPrs;
          const cc = u.contributionsCollection;
          if (cc) {
            totalCommits = Math.max(
              totalCommits,
              (cc.totalCommitContributions ?? 0) + (cc.restrictedContributionsCount ?? 0)
            );
          }
          gotLiveSearch = true;
        }
      }
    }

    if (!gotLiveSearch) {
      const [commitsJson, prsTotalJson, prsMergedJson, prsOpenJson] = await Promise.all([
        fetchJson<{ total_count?: number }>(
          `https://api.github.com/search/commits?q=author:${username}&per_page=1`,
          ghHeaders
        ),
        fetchJson<{ total_count?: number }>(
          `https://api.github.com/search/issues?q=author:${username}+type:pr&per_page=1`,
          ghHeaders
        ),
        fetchJson<{ total_count?: number }>(
          `https://api.github.com/search/issues?q=author:${username}+type:pr+is:merged&per_page=1`,
          ghHeaders
        ),
        fetchJson<{ total_count?: number }>(
          `https://api.github.com/search/issues?q=author:${username}+type:pr+is:open&per_page=1`,
          ghHeaders
        ),
      ]);

      if (typeof commitsJson?.total_count === 'number') {
        totalCommits = commitsJson.total_count;
        gotLiveSearch = true;
      }
      if (typeof prsTotalJson?.total_count === 'number') {
        totalPrs = prsTotalJson.total_count;
        gotLiveSearch = true;
      }
      if (typeof prsMergedJson?.total_count === 'number') {
        mergedPrs = prsMergedJson.total_count;
      }
      if (typeof prsOpenJson?.total_count === 'number') {
        openPrs = prsOpenJson.total_count;
      }
    }

    const contributionsByYear = contribsAll?.total ?? FALLBACK_STATS.contributionsByYear;
    const totalContributions = Object.values(contributionsByYear).reduce(
      (sum, val) => sum + (Number.isFinite(val) ? val : 0),
      0
    );
    const lastYearContributions =
      contribsLast?.total?.lastYear ?? FALLBACK_STATS.lastYearContributions;

    const streak =
      contribsLast?.contributions && contribsLast.contributions.length > 0
        ? computeStreakStats(contribsLast.contributions)
        : {
            activeDays: FALLBACK_STATS.activeDays,
            longestStreak: FALLBACK_STATS.longestStreak,
            currentStreak: FALLBACK_STATS.currentStreak,
            bestDay: FALLBACK_STATS.bestDay,
          };

    const closedPrs = Math.max(0, totalPrs - mergedPrs - openPrs);

    const payload: GitHubStatsPayload = {
      username,
      publicRepos: userProfile?.public_repos ?? FALLBACK_STATS.publicRepos,
      followers: userProfile?.followers ?? FALLBACK_STATS.followers,
      totalCommits,
      totalPrs,
      mergedPrs,
      openPrs,
      closedPrs,
      totalContributions: totalContributions || FALLBACK_STATS.totalContributions,
      lastYearContributions,
      contributionsByYear,
      activeDays: streak.activeDays,
      longestStreak: streak.longestStreak,
      currentStreak: streak.currentStreak,
      bestDay: streak.bestDay.count > 0 ? streak.bestDay : FALLBACK_STATS.bestDay,
      live: Boolean(contribsLast || userProfile || gotLiveSearch),
    };

    return NextResponse.json(payload);
  } catch {
    return NextResponse.json(FALLBACK_STATS);
  }
}
