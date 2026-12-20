'use client';

import React, { useEffect, useState } from 'react';
import GitHubCalendar from 'react-github-calendar';
import {
  ExternalLink,
  Award,
  GitCommitHorizontal,
  GitPullRequest,
  GitMerge,
  Flame,
  Activity,
} from 'lucide-react';
import {
  achievementsData,
  codingProfiles,
  personalInfo,
  type AchievementItem,
} from '@/app/data/portfolio';
import type { GitHubStatsPayload } from '@/app/api/github/route';
import { LeetCodeIcon, CodeChefIcon, GitHubIcon } from '../icons';
import { ActionLink } from '../button';
import { useTheme } from '../theme-context';
import { SpotlightCard, SpotlightLinkCard } from '../spotlight-card';
import {
  PixelHeatMeter,
  PixelSectionHeader,
} from '../pixel-ui';

const INITIAL_GH_STATS: GitHubStatsPayload = {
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

export function AchievementsSection() {
  const { theme } = useTheme();
  const isGreen = theme === 'green';
  const [lcRating, setLcRating] = useState(codingProfiles.leetcode.contestRating);
  const [lcTop, setLcTop] = useState(codingProfiles.leetcode.contestTopPercentage);
  const [lcBadge, setLcBadge] = useState(codingProfiles.leetcode.badge);
  const [gh, setGh] = useState<GitHubStatsPayload>(INITIAL_GH_STATS);

  useEffect(() => {
    let active = true;
    fetch('/api/leetcode')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.contestRating) {
          setLcRating(data.contestRating);
          if (data.contestTopPercentage) setLcTop(data.contestTopPercentage);
          if (data.badge) setLcBadge(data.badge);
        }
      })
      .catch(() => {});

    fetch('/api/github')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: GitHubStatsPayload | null) => {
        if (active && data?.username) {
          setGh(data);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  const categories: AchievementItem['category'][] = ['Key Highlights'];
  const mergeRate = gh.totalPrs > 0 ? Math.round((gh.mergedPrs / gh.totalPrs) * 100) : 0;
  const yearlyEntries = Object.entries(gh.contributionsByYear).sort(([a], [b]) => a.localeCompare(b));
  const maxYearCount = Math.max(1, ...yearlyEntries.map(([, v]) => v));

  return (
    <div className="space-y-6">

      {/* Key Highlights with Pixel Trophy GIF */}
      {categories.map((category) => {
        const items = achievementsData.filter((a) => a.category === category);
        return (
          <section key={category} className="space-y-3">
            <PixelSectionHeader title={category} gif="trophy" heatLevel={5} as="h3" />
            <div className="space-y-3">
              {items.map((item, idx) => (
                <SpotlightCard
                  key={item.id}
                  as="article"
                  interactive
                  index={idx + 2}
                  className="p-4 sm:p-5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <span className="w-9 h-9 rounded-[2px] bg-theme-surfaceTint border border-theme-accent/40 text-theme-accent flex items-center justify-center shrink-0 shadow-[2px_2px_0px_var(--pixel-shadow)] transition-all duration-200 group-hover/card:border-theme-accent group-hover/card:shadow-[0_0_12px_rgb(var(--theme-accent)/0.2)]">
                        <Award className="w-4 h-4" />
                      </span>
                      <div className="min-w-0 space-y-1">
                        <h4 className="text-[15px] font-bold text-theme-text group-hover/card:text-theme-accentBright transition-colors leading-snug">
                          {item.title}
                        </h4>
                        <div className="text-xs text-theme-textDim">{item.organization}</div>
                        {item.description && (
                          <p className="text-[13.5px] text-theme-textMuted leading-relaxed">
                            {item.description}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-end justify-between gap-2 shrink-0">
                      <span className="px-2.5 py-1 rounded-[2px] bg-theme-surfaceTint border border-theme-accent/45 text-[9.5px] font-pixel uppercase tracking-wider text-theme-accentSoft">
                        {item.highlight}
                      </span>
                      {item.link && (
                        <ActionLink href={item.link} external variant="ghost" size="sm" className="!px-1.5 group/btn">
                          <span>View</span>
                          <ExternalLink className="w-3 h-3 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                        </ActionLink>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </section>
        );
      })}
      
      <section className="space-y-3">
        <PixelSectionHeader
          title="GitHub Stats"
          heatLevel={5}
          right={
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[2px] border border-theme-border bg-theme-surfaceInput text-[10px] font-pixel text-theme-accentSoft">
              <span
                className="w-1.5 h-1.5 rounded-[1px]"
                style={{
                  backgroundColor: gh.live ? 'var(--pixel-lvl-4)' : 'var(--pixel-lvl-2)',
                  boxShadow: gh.live ? '0 0 6px var(--pixel-lvl-4)' : undefined,
                }}
              />
              <span>{gh.live ? 'LIVE' : 'SYNC'}</span>
            </span>
          }
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <SpotlightCard as="div" interactive index={0} className="p-4">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-pixel uppercase text-theme-textDim">
                  <GitCommitHorizontal className="w-3.5 h-3.5 text-theme-accent" />
                  <span>Commits</span>
                </span>
                <PixelHeatMeter value={5} total={5} size="xs" />
              </div>
              <div className="text-2xl font-pixel text-theme-accent tracking-tight leading-none">
                {gh.totalCommits.toLocaleString()}
              </div>
              <div className="text-[11px] text-theme-textMuted">
                {gh.lastYearContributions.toLocaleString()} contribs last yr
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard as="div" interactive index={1} className="p-4">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-pixel uppercase text-theme-textDim">
                  <GitPullRequest className="w-3.5 h-3.5 text-theme-accent" />
                  <span>Pull Req</span>
                </span>
                <PixelHeatMeter value={4} total={5} size="xs" />
              </div>
              <div className="text-2xl font-pixel text-theme-accent tracking-tight leading-none">
                {gh.totalPrs}
              </div>
              <div className="text-[11px] text-theme-textMuted flex items-center gap-1">
                <GitMerge className="w-3 h-3 text-theme-accent shrink-0" />
                <span>
                  {gh.mergedPrs} merged ({mergeRate}%)
                </span>
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard as="div" interactive index={2} className="p-4">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-pixel uppercase text-theme-textDim">
                  <Activity className="w-3.5 h-3.5 text-theme-accent" />
                  <span>All-Time</span>
                </span>
                <PixelHeatMeter value={5} total={5} size="xs" />
              </div>
              <div className="text-2xl font-pixel text-theme-accent tracking-tight leading-none">
                {gh.totalContributions.toLocaleString()}
              </div>
              <div className="text-[11px] text-theme-textMuted">
                {gh.publicRepos} public repos · {gh.followers} followers
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard as="div" interactive index={3} className="p-4">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-pixel uppercase text-theme-textDim">
                  <Flame className="w-3.5 h-3.5 text-theme-accent" />
                  <span>Streak</span>
                </span>
                <PixelHeatMeter value={3} total={5} size="xs" />
              </div>
              <div className="text-2xl font-pixel text-theme-accent tracking-tight leading-none">
                {gh.longestStreak}d
              </div>
              <div className="text-[11px] text-theme-textMuted">
                {gh.activeDays} active days · peak {gh.bestDay.count}/day
              </div>
            </div>
          </SpotlightCard>
        </div>

        
      </section>

      <SpotlightCard as="section" interactive={false} index={6}>
        <div className="flex flex-wrap items-center justify-between gap-2.5 px-4 py-3 border-b border-theme-borderSubtle">
          <div className="flex items-center gap-2.5 min-w-0">
            <GitHubIcon className="w-4 h-4 text-theme-accent shrink-0" />
            <h3 className="text-xs font-pixel text-theme-accent truncate">
              GitHub Activity (@{personalInfo.githubUsername})
            </h3>
          </div>
          <div className="flex items-center">
            <ActionLink href={personalInfo.contact.github} external variant="outline" size="sm">
              <GitHubIcon className="w-3.5 h-3.5" />
            </ActionLink>
          </div>
        </div>

        <div className="p-5 overflow-x-auto flex justify-center">
          <GitHubCalendar
            username={personalInfo.githubUsername}
            blockSize={12}
            blockMargin={4}
            fontSize={12}
            colorScheme="dark"
            theme={{
              dark: isGreen
                ? ['#101D16', '#0E4429', '#006D32', '#26A641', '#39FF88']
                : ['#182033', '#1B3D6B', '#2563EB', '#3B9EFF', '#7DD3FC'],
            }}
            style={{ color: isGreen ? '#86AB95' : '#94A3B8' }}
          />
        </div>
      </SpotlightCard>

      <section className="space-y-3">
        <PixelSectionHeader title="Coding Profiles" heatLevel={4} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SpotlightLinkCard
            href={codingProfiles.leetcode.url}
            target="_blank"
            rel="noopener noreferrer"
            index={0}
            className="p-5"
          >
            <div className="space-y-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-[2px] bg-theme-surfaceTint border border-theme-accent/45 text-theme-accent flex items-center justify-center shadow-[2px_2px_0px_var(--pixel-shadow)] transition-all duration-200 group-hover/card:border-theme-accent group-hover/card:shadow-[0_0_14px_rgb(var(--theme-accent)/0.22)]">
                    <LeetCodeIcon className="w-4 h-4" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-theme-text group-hover/card:text-theme-accent transition-colors">
                      LeetCode · {lcBadge}
                    </h3>
                    <div className="text-xs text-theme-textDim">@{codingProfiles.leetcode.username}</div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-theme-textDim transition-all duration-200 group-hover/card:text-theme-accent group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5" />
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-baseline gap-2.5">
                  <span className="text-2xl font-pixel text-theme-accent">{lcRating}</span>
                  <span className="text-xs text-theme-textMuted">
                    Top {lcTop}% Global
                  </span>
                </div>
                <PixelHeatMeter value={5} total={5} size="sm" />
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2.5 border-t border-theme-borderSubtle">
                {codingProfiles.leetcode.badges.map((badge) => (
                  <span
                    key={badge}
                    className="tech-pill px-2 py-0.5 rounded-[2px] bg-theme-surfaceChip border border-theme-border text-[11px] text-theme-accentSoft"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </SpotlightLinkCard>

          <SpotlightLinkCard
            href={codingProfiles.codechef.url}
            target="_blank"
            rel="noopener noreferrer"
            index={1}
            className="p-5"
          >
            <div className="space-y-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-[2px] bg-theme-surfaceTint border border-theme-accent/45 text-theme-accent flex items-center justify-center shadow-[2px_2px_0px_var(--pixel-shadow)] transition-all duration-200 group-hover/card:border-theme-accent group-hover/card:shadow-[0_0_14px_rgb(var(--theme-accent)/0.22)]">
                    <CodeChefIcon className="w-4 h-4" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-theme-text group-hover/card:text-theme-accent transition-colors">
                      CodeChef · {codingProfiles.codechef.stars}
                    </h3>
                    <div className="text-xs text-theme-textDim">@{codingProfiles.codechef.username}</div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-theme-textDim transition-all duration-200 group-hover/card:text-theme-accent group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5" />
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-baseline gap-2.5">
                  <span className="text-2xl font-pixel text-theme-accent">
                    {codingProfiles.codechef.rating}
                  </span>
                  <span className="text-xs text-theme-textMuted">
                    DSA {codingProfiles.codechef.dsaRating}
                  </span>
                </div>
                <PixelHeatMeter value={4} total={5} size="sm" />
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2.5 border-t border-theme-borderSubtle">
                {codingProfiles.codechef.badges.map((badge) => (
                  <span
                    key={badge}
                    className="tech-pill px-2 py-0.5 rounded-[2px] bg-theme-surfaceChip border border-theme-border text-[11px] text-theme-accentSoft"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </SpotlightLinkCard>
        </div>
      </section>
    </div>
  );
}
