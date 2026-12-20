'use client';

import React from 'react';
import { useTheme } from './theme-context';

export type PixelGifName = 'contrib-wave' | 'coder' | 'server' | 'trophy' | 'rocket' | 'mail';

interface PixelGifProps {
  name: PixelGifName;
  alt: string;
  className?: string;
}

export function PixelGif({ name, alt, className = '' }: PixelGifProps) {
  const { theme } = useTheme();
  const variant = theme === 'green' ? 'green' : 'blue';
  return (
    <img
      src={`/gifs/${name}-${variant}.gif`}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`pixelated select-none ${className}`.trim()}
    />
  );
}

interface PixelHeatMeterProps {
  value: number;
  total?: number;
  size?: 'xs' | 'sm' | 'md';
  className?: string;
}

const CELL_SIZE = {
  xs: 'w-2 h-2',
  sm: 'w-2.5 h-2.5',
  md: 'w-3 h-3',
};

export function PixelHeatMeter({
  value,
  total = 5,
  size = 'sm',
  className = '',
}: PixelHeatMeterProps) {
  const clamped = Math.max(0, Math.min(total, value));
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center gap-[3px] ${className}`.trim()}
    >
      {Array.from({ length: total }).map((_, idx) => {
        let level = 0;
        if (idx < clamped) {
          const ratio = (idx + 1) / total;
          if (ratio > 0.8) level = 4;
          else if (ratio > 0.6) level = 3;
          else if (ratio > 0.35) level = 2;
          else level = 1;
        }
        return (
          <span
            key={idx}
            className={`${CELL_SIZE[size]} rounded-[2px] border border-white/[0.06] transition-transform duration-150 group-hover/card:scale-110`}
            style={{
              backgroundColor: `var(--pixel-lvl-${level})`,
              transitionDelay: `${idx * 25}ms`,
            }}
          />
        );
      })}
    </span>
  );
}

export function PixelLegend({ className = '' }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-center gap-1.5 text-[10px] font-pixel uppercase tracking-wider text-theme-textDim ${className}`.trim()}
      aria-hidden="true"
    >
      <span>Less</span>
      <span className="inline-flex items-center gap-[3px]">
        {[0, 1, 2, 3, 4].map((lvl) => (
          <span
            key={lvl}
            className="w-[10px] h-[10px] rounded-[2px] border border-white/[0.07]"
            style={{ backgroundColor: `var(--pixel-lvl-${lvl})` }}
          />
        ))}
      </span>
      <span>More</span>
    </div>
  );
}

interface PixelSectionHeaderProps {
  title: string;
  gif?: PixelGifName;
  heatLevel?: number;
  right?: React.ReactNode;
  as?: 'h2' | 'h3';
}

export function PixelSectionHeader({
  title,
  gif,
  heatLevel = 4,
  right,
  as = 'h2',
}: PixelSectionHeaderProps) {
  const Tag = as;
  return (
    <div className="flex flex-wrap items-center justify-between gap-2.5">
      <div className="flex items-center gap-2.5 min-w-0">
        {gif ? (
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-[2px] border border-theme-border bg-theme-surfaceInput overflow-hidden shrink-0 shadow-[2px_2px_0px_var(--pixel-shadow)]">
            <PixelGif name={gif} alt="" className="w-6 h-6 object-contain" />
          </span>
        ) : (
          <PixelHeatMeter value={heatLevel} total={3} size="xs" />
        )}
        <Tag className="text-sm sm:text-[15px] font-pixel font-normal text-theme-accent flex items-center gap-1.5 tracking-[0.06em]">
          <span className="text-theme-accentBright opacity-80">#</span>
          <span>{title}</span>
        </Tag>
      </div>
      {right ? <div className="shrink-0">{right}</div> : <PixelHeatMeter value={heatLevel} total={5} size="xs" className="hidden sm:inline-flex opacity-80" />}
    </div>
  );
}
