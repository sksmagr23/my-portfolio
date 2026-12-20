'use client';

import React from 'react';
import Image from 'next/image';
import {
  MapPin,
  Mail,
  Copy,
  Check,
  FileText,
  MessageSquare,
  ArrowUpRight,
  Terminal
} from 'lucide-react';
import { personalInfo, socialLinks, type TabId } from '@/app/data/portfolio';
import { PlatformIcon } from './icons';
import { ActionButton, ActionLink } from './button';
import { PixelGif } from './pixel-ui';

interface SidebarProps {
  onSelectTab: (tab: TabId) => void;
  onOpenSkills: () => void;
  onCopyEmail: () => void;
  copiedEmail: boolean;
  onCloseMobile?: () => void;
}

export function Sidebar({
  onSelectTab,
  onOpenSkills,
  onCopyEmail,
  copiedEmail,
  onCloseMobile,
}: SidebarProps) {
  return (
    <aside
      aria-label="Developer profile sidebar"
      className="flex flex-col h-full overflow-y-auto space-y-3.5 text-theme-text"
    >
      <section className="ide-panel border-t-[3px] border-t-theme-accent p-4 space-y-3.5">
        <div className="flex items-start gap-3.5">
          <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-theme-accent bg-[#DCE4F0] shrink-0 shadow-[0_0_14px_rgb(var(--theme-accent)/0.22)]">
            <Image
              src={personalInfo.avatar}
              alt={personalInfo.name}
              fill
              sizes="64px"
              priority
              className="object-cover object-top"
            />
          </div>
          <div className="min-w-0 pt-0.5">
            <h1 className="text-[16px] font-pixel font-semibold text-theme-text leading-tight">
              {personalInfo.name}
            </h1>
            <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-theme-accent mt-1 leading-snug">
              {personalInfo.rolesLine}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-theme-textMuted">
          <MapPin className="w-3.5 h-3.5 text-theme-accent shrink-0" />
          <span>{personalInfo.location}</span>
        </div>

        <p className="text-[13px] text-theme-textMuted leading-relaxed">
          Final-year B.Tech · IIT (BHU) Varanasi
        </p>
      </section>

      <section className="ide-panel pixel-matrix-bg p-4 space-y-2.5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-[1px] bg-theme-accent opacity-70" />
                <span className="relative inline-flex rounded-[1px] h-2 w-2 bg-theme-accent" />
              </span>
              <span className="text-[11px] font-pixel uppercase tracking-[0.06em] text-theme-accent truncate">
                {personalInfo.availability.status}
              </span>
            </div>

            <div className="text-xs text-theme-textMuted">{personalInfo.availability.detail}</div>
            {/* <PixelHeatMeter value={4} total={5} size="xs" /> */}
          </div>

          <div className="w-10 h-10 rounded-[2px] border border-theme-border bg-theme-surfaceInput overflow-hidden shrink-0 flex items-center justify-center shadow-[2px_2px_0px_var(--pixel-shadow)]">
            <PixelGif name="server" alt="DevOps server rack animation" className="w-11 h-11 object-contain" />
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-theme-borderSubtle text-[13px] text-theme-textSecondary">
          <a
            href={`mailto:${personalInfo.email}`}
            className="flex items-center gap-2 hover:text-theme-accent truncate transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-theme-textDim shrink-0" />
            <span className="truncate">{personalInfo.email}</span>
          </a>
        </div>
      </section>

      <section className="ide-panel pixel-matrix-bg p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-[11px] font-pixel text-theme-accent flex items-center gap-1.5">
            <span className="text-theme-accent">#</span>
            <span>Tech Stack</span>
          </h4>
          <button
            type="button"
            onClick={() => {
              onCloseMobile?.();
              onOpenSkills();
            }}
            className="group/more inline-flex items-center gap-1 text-[10px] font-pixel uppercase tracking-wider text-theme-accentSoft hover:text-theme-accent transition-colors"
          >
            <span>More</span>
            <ArrowUpRight className="w-3 h-3 transition-transform duration-200 group-hover/more:translate-x-0.5 group-hover/more:-translate-y-0.5" />
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {personalInfo.sidebarCoreSkills.map((skill) => (
            <span
              key={skill}
              className="tech-pill px-2 py-1 rounded-[2px] bg-theme-surface border border-theme-border text-[12px] text-theme-textSecondary"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section className="ide-panel pixel-matrix-bg p-4 space-y-3.5">
        <h4 className="text-[11px] font-pixel text-theme-accent flex items-center gap-1.5">
          <span className="text-theme-accent">#</span>
          <span>Socials</span>
        </h4>

        <div className="grid grid-cols-6 gap-1.5">
          {socialLinks.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target={item.id === 'email' ? undefined : '_blank'}
              rel={item.id === 'email' ? undefined : 'noopener noreferrer'}
              title={item.name}
              aria-label={item.name}
              className="h-9 rounded-[2px] flex items-center justify-center bg-theme-surfaceSubtle border border-theme-borderPanel text-theme-textMuted shadow-[2px_2px_0px_var(--pixel-shadow)] hover:border-theme-accent hover:text-theme-accent hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[3px_3px_0px_rgb(var(--theme-accent)/0.32)] transition-all duration-150"
            >
              <PlatformIcon id={item.id} className="w-4 h-4" />
            </a>
          ))}
        </div>

        <div className="space-y-2.5 pt-1">
  <div className="grid grid-cols-2 gap-2.5">
    <ActionLink
      href={personalInfo.resumeUrl}
      external
      variant="primary"
      size="lg"
      className="w-full"
    >
      <FileText className="w-4 h-4" />
      <span>Resume</span>
    </ActionLink>

    <ActionLink
      href={personalInfo.terminalUrl}
      external
      variant="secondary"
      size="lg"
      className="w-full"
    >
      <Terminal className="w-4 h-4" />
      <span>Terminal</span>
    </ActionLink>
  </div>

  <ActionButton
    variant="secondary"
    size="lg"
    onClick={() => {
      onSelectTab('contact');
      onCloseMobile?.();
    }}
    className="w-full"
  >
    <MessageSquare className="w-4 h-4" />
    <span>Send a Message</span>
  </ActionButton>
</div>
      </section>
    </aside>
  );
}
