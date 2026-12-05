'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Scale } from 'lucide-react';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import type { BrandCardData } from '@/lib/brand-grid';

export type ComparisonLink = { slug: string; title: string };

/**
 * Pick two tools and compare them. If the store already publishes a
 * comparison covering both, link to it; otherwise offer WhatsApp — we
 * never invent a comparison page that does not exist.
 */
export function ComparePicker({
  brands,
  comparisons,
}: {
  brands: BrandCardData[];
  comparisons: ComparisonLink[];
}) {
  const [tool1, setTool1] = useState<string>(brands[0]?.slug || '');
  const [tool2, setTool2] = useState<string>(brands[1]?.slug || '');

  const name1 = brands.find((b) => b.slug === tool1)?.displayName || tool1;
  const name2 = brands.find((b) => b.slug === tool2)?.displayName || tool2;

  const match =
    tool1 && tool2 && tool1 !== tool2
      ? comparisons.find((c) => {
          const s = c.slug.toLowerCase();
          return s.includes(tool1.toLowerCase()) && s.includes(tool2.toLowerCase());
        })
      : undefined;

  const waUrl = buildWhatsAppLink(
    `Hi PakAITools, I want to compare ${name1} vs ${name2} in Pakistan. Please confirm the PKR prices.`
  );

  const selectClass =
    'w-full px-3 py-3 rounded-xl border border-separator bg-bg-card text-sm font-semibold text-text min-h-[48px]';

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-3 items-center">
        <label className="block space-y-1.5">
          <span className="text-xs font-bold text-text-secondary uppercase tracking-wider">
            Select Tool 1
          </span>
          <select
            value={tool1}
            onChange={(e) => setTool1(e.target.value)}
            className={selectClass}
            aria-label="Select first tool to compare"
          >
            {brands.map((b) => (
              <option key={b.slug} value={b.slug}>
                {b.displayName || b.name}
              </option>
            ))}
          </select>
        </label>

        <span
          className="w-12 h-12 rounded-full bg-accent text-accent-on text-sm font-black hidden md:flex items-center justify-center mx-auto shadow-card"
          aria-hidden="true"
        >
          VS
        </span>

        <label className="block space-y-1.5">
          <span className="text-xs font-bold text-text-secondary uppercase tracking-wider">
            Select Tool 2
          </span>
          <select
            value={tool2}
            onChange={(e) => setTool2(e.target.value)}
            className={selectClass}
            aria-label="Select second tool to compare"
          >
            {brands.map((b) => (
              <option key={b.slug} value={b.slug}>
                {b.displayName || b.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {match ? (
          <Link
            href={`/compare/${match.slug}/`}
            className="bg-accent text-accent-on px-6 py-3.5 rounded-xl font-bold text-sm shadow-card hover:opacity-95 transition-all inline-flex items-center min-h-[48px]"
          >
            <Scale className="w-4 h-4 mr-2" aria-hidden="true" />
            Compare {name1} vs {name2}
            <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
          </Link>
        ) : (
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-accent text-accent-on px-6 py-3.5 rounded-xl font-bold text-sm shadow-card hover:opacity-95 transition-all inline-flex items-center min-h-[48px]"
          >
            <Scale className="w-4 h-4 mr-2" aria-hidden="true" />
            Ask on WhatsApp: {name1} vs {name2}
            <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
          </a>
        )}
        <p className="text-xs text-text-tertiary">
          {match
            ? 'We publish a full comparison for this pair.'
            : tool1 === tool2
              ? 'Pick two different tools to compare.'
              : 'No published comparison for this pair yet — we will compare the PKR prices for you on WhatsApp.'}
        </p>
      </div>
    </div>
  );
}
