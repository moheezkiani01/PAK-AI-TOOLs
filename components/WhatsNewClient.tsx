'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Newspaper, BookOpen } from 'lucide-react';

export type WhatsNewItem = {
  kind: 'news' | 'guide';
  href: string;
  title: string;
  meta: string;
  blurb: string;
};

const TABS: { key: 'all' | 'releases' | 'guides'; label: string }[] = [
  { key: 'all', label: 'All Updates' },
  { key: 'releases', label: 'Major Releases' },
  { key: 'guides', label: 'Buying Guides' },
];

/**
 * What's New feed filter. "Major Releases" = the AI-news posts (real
 * product launches); "Buying Guides" = the blog guides. No invented
 * update types — the feed only shows what the repo actually publishes.
 */
export function WhatsNewClient({ items }: { items: WhatsNewItem[] }) {
  const [tab, setTab] = useState<'all' | 'releases' | 'guides'>('all');
  const visible =
    tab === 'all' ? items : items.filter((i) => (tab === 'releases' ? i.kind === 'news' : i.kind === 'guide'));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter updates">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={tab === t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-2 rounded-full text-sm font-bold border transition-all min-h-[40px] ${
              tab === t.key
                ? 'bg-accent text-accent-on border-accent shadow-xs'
                : 'border-separator bg-bg-card text-text-secondary hover:border-accent hover:text-accent'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {visible.map((item) => (
          <article
            key={item.href}
            className="p-4 sm:p-5 rounded-2xl border border-separator bg-bg-card hover:border-accent hover:shadow-card transition-all flex flex-col"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-accent uppercase tracking-wider">
              {item.kind === 'news' ? (
                <>
                  <Newspaper className="w-3.5 h-3.5" aria-hidden="true" />
                  AI news
                </>
              ) : (
                <>
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  Buying guide
                </>
              )}
            </span>
            <h3 className="font-bold text-sm md:text-base text-text leading-snug mt-2">
              <Link href={item.href} className="hover:text-accent transition-colors">
                {item.title}
              </Link>
            </h3>
            {item.blurb && (
              <p className="text-xs md:text-sm text-text-secondary leading-relaxed mt-1 flex-1">
                {item.blurb}
              </p>
            )}
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-separator/60">
              <span className="text-xs text-text-tertiary">{item.meta}</span>
              <Link
                href={item.href}
                className="inline-flex items-center gap-1 text-xs font-bold text-accent hover:underline"
              >
                Read more
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
