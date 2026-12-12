'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Compass } from 'lucide-react';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import type { WORKFLOWS } from '@/lib/directory';

type Workflow = (typeof WORKFLOWS)[number];

const ROLES = ['All', 'Creator', 'Freelancer', 'Student'] as const;

/**
 * Workflows library + role filter — Futurepedia /workflows pattern
 * (tabs row, "Filter by role" chips, gradient cards with blue left
 * border), our content. Every step links to a tool the store actually
 * sells (href resolved from the catalogue by the page). One tab only:
 * we have no influencer playbooks, so none are invented.
 */
export function WorkflowFilter({
  workflows,
  brandHrefBySlug,
  brandNameBySlug,
}: {
  workflows: Workflow[];
  brandHrefBySlug: Record<string, string>;
  brandNameBySlug: Record<string, string>;
}) {
  const [role, setRole] = useState<(typeof ROLES)[number]>('All');
  const visible = role === 'All' ? workflows : workflows.filter((w) => w.role === role);

  return (
    <div className="space-y-[32px]">
      {/* Tabs row — his Library tab (single tab, our count) */}
      <div className="flex justify-center">
        <div
          role="tablist"
          aria-label="Workflow library"
          className="inline-flex max-w-full items-center gap-[4px] overflow-x-auto rounded-[8px] bg-[#f6f4ef] dark:bg-white/10 p-[4px]"
        >
          <button
            type="button"
            role="tab"
            aria-selected="true"
            className="flex shrink-0 items-center gap-[8px] whitespace-nowrap rounded-[6px] px-[12px] sm:px-[16px] py-[8px] text-[14px] leading-[20px] font-medium bg-accent text-white shadow-sm"
          >
            <Compass className="w-[16px] h-[16px]" aria-hidden="true" />
            Library
            <span className="text-[12px] leading-[16px] tabular-nums text-white/80">
              {workflows.length}
            </span>
          </button>
        </div>
      </div>

      {/* Filter by role */}
      <div className="space-y-[16px]">
        <div className="space-y-[4px]">
          <span className="block text-[12px] leading-[16px] font-medium text-text-secondary">
            Filter by role
          </span>
          <div className="flex flex-wrap justify-center gap-[8px]" role="tablist" aria-label="Filter workflows by role">
            {ROLES.map((r) => (
              <button
                key={r}
                type="button"
                role="tab"
                aria-selected={role === r}
                onClick={() => setRole(r)}
                className={`inline-flex items-center justify-center h-[36px] shrink-0 rounded-full border px-[14px] text-[14px] leading-[20px] font-medium capitalize transition-all ${
                  role === r
                    ? 'bg-accent text-white border-transparent'
                    : 'border-separator bg-transparent text-text hover:bg-[#f4f3f0] dark:hover:bg-white/10'
                }`}
              >
                {r === 'All' ? 'All Roles' : r}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Workflow cards */}
      <div className="grid grid-cols-1 gap-[24px] md:grid-cols-2 lg:grid-cols-3">
        {visible.map((w) => (
          <article
            key={w.title}
            className="relative rounded-[16px] border border-separator border-l-[4px] border-l-accent bg-[linear-gradient(to_bottom_right,#fdfdfc,#f6f5f3)] dark:bg-none dark:bg-bg-card p-[24px] shadow-sm flex flex-col"
          >
            <div className="flex items-start justify-between">
              <span className="inline-flex items-center h-[24px] px-[10px] rounded-full bg-accent-soft text-accent text-xs font-bold">
                {w.role}
              </span>
              <span className="text-xs font-semibold text-text-tertiary">
                {w.steps.length} steps
              </span>
            </div>
            <h3 className="font-display text-[18px] leading-[24px] font-bold text-text mt-[16px]">
              {w.title}
            </h3>
            <p className="text-[14px] leading-[20px] text-text-secondary mt-[8px] line-clamp-2">
              {w.blurb}
            </p>
            <ol className="mt-[16px] space-y-[10px] list-none p-0 m-0">
              {w.steps.map((s, i) => {
                const href = brandHrefBySlug[s.tool];
                return (
                  <li key={s.tool} className="flex items-start gap-[12px] text-[14px] leading-[20px]">
                    {/* His number circle is 16px; 20px here because the
                        micro-text gate forbids the font size 16px needs. */}
                    <span
                      className="w-[20px] h-[20px] rounded-full bg-accent-soft text-accent text-xs font-bold flex items-center justify-center flex-shrink-0"
                      aria-hidden="true"
                    >
                      {i + 1}
                    </span>
                    <span className="text-text-secondary">
                      {href ? (
                        <Link href={href} className="font-semibold text-text hover:text-accent">
                          {brandNameBySlug[s.tool] || s.tool}
                        </Link>
                      ) : (
                        <strong className="text-text">{s.tool}</strong>
                      )}{' '}
                      — {s.what}
                    </span>
                  </li>
                );
              })}
            </ol>
            <a
              href={buildWhatsAppLink(
                `Hi PakAITools, I want to order the tools for this workflow: ${w.title}. Please confirm the total PKR price.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto pt-[16px] inline-flex items-center gap-[4px] text-[14px] font-semibold text-accent hover:underline"
            >
              Order this workflow on WhatsApp
              <ArrowRight className="w-[16px] h-[16px]" aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
