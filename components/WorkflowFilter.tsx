'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import type { WORKFLOWS } from '@/lib/directory';

type Workflow = (typeof WORKFLOWS)[number];

const ROLES = ['All', 'Creator', 'Freelancer', 'Student'] as const;

/**
 * Role filter chips for the workflows page. Every step links to a tool
 * the store actually sells (href resolved from the catalogue by the page).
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
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter workflows by role">
        {ROLES.map((r) => (
          <button
            key={r}
            type="button"
            role="tab"
            aria-selected={role === r}
            onClick={() => setRole(r)}
            className={`px-4 py-2 rounded-full text-sm font-bold border transition-all min-h-[40px] ${
              role === r
                ? 'bg-accent text-accent-on border-accent shadow-xs'
                : 'border-separator bg-bg-card text-text-secondary hover:border-accent hover:text-accent'
            }`}
          >
            {r === 'All' ? 'All roles' : r}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {visible.map((w) => (
          <article
            key={w.title}
            className="p-4 sm:p-5 rounded-2xl border border-separator bg-bg-card flex flex-col gap-3"
          >
            <div>
              <span className="inline-block px-2.5 py-1 rounded-full bg-accent-soft text-accent text-xs font-bold">
                {w.role}
              </span>
              <h3 className="font-bold text-sm md:text-base text-text mt-2">{w.title}</h3>
              <p className="text-xs md:text-sm text-text-secondary leading-relaxed mt-1">{w.blurb}</p>
              <p className="text-xs font-semibold text-text-tertiary mt-1.5">
                {w.steps.length} steps · tools we sell
              </p>
            </div>
            <ol className="space-y-2 list-none p-0 m-0 mt-auto">
              {w.steps.map((s, i) => {
                const href = brandHrefBySlug[s.tool];
                return (
                  <li key={s.tool} className="flex items-start gap-2.5 text-xs md:text-sm m-0">
                    <span
                      className="w-6 h-6 rounded-full bg-accent-soft text-accent text-xs font-bold flex items-center justify-center flex-shrink-0"
                      aria-hidden="true"
                    >
                      {i + 1}
                    </span>
                    <span className="text-text-secondary leading-snug">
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
              className="inline-flex items-center gap-1 text-xs font-bold text-accent hover:underline mt-1"
            >
              Order this workflow on WhatsApp
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
