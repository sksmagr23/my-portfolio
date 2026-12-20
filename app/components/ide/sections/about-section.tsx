'use client';

import { useEffect, useState } from 'react';
import {
  personalInfo,
  educationData,
  codingProfiles,
  currentlyExploring,
  Extracuricular,
} from '@/app/data/portfolio';
import { SpotlightCard } from '../spotlight-card';
import { PixelGif, PixelHeatMeter, PixelLegend } from '../pixel-ui';

export function AboutSection() {
  const [lcRating, setLcRating] = useState(codingProfiles.leetcode.contestRating);
  const [lcTop, setLcTop] = useState(codingProfiles.leetcode.contestTopPercentage);
  const [lcBadge, setLcBadge] = useState(codingProfiles.leetcode.badge);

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
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-5">
      <SpotlightCard as="section" interactive={false} index={0} className="p-5 sm:p-6">
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-5">
            <div className="space-y-3.5 min-w-0 flex-1">
              <div className="flex flex-wrap gap-1.5">
                {personalInfo.roles.map((role) => (
                  <span
                    key={role}
                    className="tech-pill px-2.5 py-1 rounded-[2px] bg-theme-surfaceTint border border-theme-accent/45 text-[10px] font-pixel uppercase tracking-wider text-theme-accentSoft"
                  >
                    {role}
                  </span>
                ))}
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-theme-text leading-snug">
                {personalInfo.tagline}
              </h2>

              <p className="text-[14.5px] text-theme-textMuted leading-relaxed max-w-2xl">
                {personalInfo.intro}
              </p>
            </div>

            <div className="shrink-0 self-start flex flex-col gap-1.5 p-2 rounded-[2px] border border-theme-border bg-theme-surfaceInput shadow-[3px_3px_0px_var(--pixel-shadow)]">
              <PixelGif
                name="coder"
                alt="Animated pixel developer desk"
                className="w-40 sm:w-44 h-auto rounded-[1px]"
              />
              <div className="flex items-center justify-between gap-2 px-0.5">
                <span className="text-[9px] font-pixel uppercase text-theme-accentSoft">
                  shipping...
                </span>
                <PixelHeatMeter value={4} total={4} size="xs" />
              </div>
            </div>
          </div>

          <div className="rounded-[2px] border border-theme-borderSubtle bg-theme-surfaceInput/80 p-1.5">
            <PixelGif
              name="contrib-wave"
              alt="Animated pixel contribution activity matrix"
              className="w-full h-7 sm:h-8 object-cover rounded-[1px]"
            />
          </div>

          <div className="pt-3 border-t border-theme-borderSubtle space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-pixel text-theme-accent flex items-center gap-1.5">
                <span className="text-theme-accent">#</span>
                <span>Education</span>
              </h3>
              <PixelLegend className="hidden sm:inline-flex" />
            </div>
            <div className="divide-y divide-theme-borderSubtle">
              {educationData.map((edu) => (
                <div
                  key={edu.id}
                  className="py-2.5 px-2 -mx-2 rounded-[2px] first:pt-1.5 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-1 transition-colors duration-150 hover:bg-theme-surfaceTint/40"
                >
                  <div>
                    <div className="text-[14.5px] font-semibold text-theme-text">
                      {edu.institution}
                    </div>
                    <div className="text-[13px] text-theme-textMuted">{edu.degree}</div>
                  </div>
                  {edu.status && (
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[2px] bg-theme-surfaceTint/80 border border-theme-accent/35 text-[9.5px] font-pixel uppercase tracking-wider text-theme-accent self-start sm:self-center shrink-0">
                      <span className="w-1.5 h-1.5 rounded-[1px] bg-theme-accent" />
                      <span>{edu.status}</span>
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </SpotlightCard>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <SpotlightCard as="div" interactive index={1} className="p-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-pixel text-theme-accent flex items-center gap-1.5">
                <span className="text-theme-accent">#</span>
                <span>Interests</span>
              </h3>
              <PixelHeatMeter value={4} total={4} size="xs" />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {currentlyExploring.map((topic) => (
                <span
                  key={topic}
                  className="tech-pill px-2.5 py-1 rounded-[2px] bg-theme-surfaceChip border border-theme-border text-xs text-theme-textSecondary"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </SpotlightCard>

        <SpotlightCard as="div" interactive index={2} className="p-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-pixel text-theme-accent flex items-center gap-1.5">
                <span className="text-theme-accent">#</span>
                <span>Extra Curricular</span>
              </h3>
              <PixelHeatMeter value={3} total={4} size="xs" />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {Extracuricular.map((item) => (
                <span
                  key={item}
                  className="tech-pill px-2.5 py-1 rounded-[2px] bg-theme-surfaceChip border border-theme-border text-xs text-theme-textSecondary"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </SpotlightCard>
      </section>
    </div>
  );
}
