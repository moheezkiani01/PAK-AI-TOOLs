'use client';

import React from 'react';
import Link from 'next/link';
import { MessageCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { PriceText } from './PriceText';
import { buildWhatsAppLink, getProductWhatsAppMessage } from '@/lib/whatsapp';
import { useCurrency } from './CurrencyContext';

interface PlanRowProps {
  id: number;
  name: string;
  slug: string;
  price: number | null;
  duration: string;
  warranty: string;
  isMerged?: boolean;
  redirectTo?: string;
  parentHubUrl?: string;
  layout?: 'row' | 'card';
}

function conciseDuration(raw: string): string {
  return (raw || '')
    .replace(/\s*\([^)]*warranty[^)]*\)/gi, '')
    .replace(/\s*\(cycle-based monthly slot\)/gi, '')
    .trim();
}

function conciseWarranty(raw: string): string {
  const beforeColon = (raw || '').split(':')[0].trim();
  return beforeColon.replace(/\s*\([^)]*\)/g, '').trim() || beforeColon;
}

/**
 * PlanRow component for plan listings and homepage cards.
 * - `layout="row"` (default): full-width horizontal row for brand/price-list pages.
 * - `layout="card"`: equal-height grid card with full-width title and pinned bottom price/CTA bar.
 * - Stretched <Link> covers the card while keeping anchor text strictly to the plan name.
 */
export function PlanRow({
  id,
  name,
  slug,
  price,
  duration,
  warranty,
  isMerged = false,
  redirectTo,
  parentHubUrl,
  layout = 'row',
}: PlanRowProps) {
  const { currency } = useCurrency();
  const targetUrl = redirectTo || parentHubUrl || '/';
  const pageUrl = isMerged
    ? `https://pakaitools.store${targetUrl}`
    : `https://pakaitools.store/product/${slug}/`;

  const waLink = buildWhatsAppLink(
    getProductWhatsAppMessage(name, price, duration, pageUrl, currency === 'USD')
  );

  if (isMerged) {
    return (
      <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border border-separator bg-bg-card hover:bg-bg-subtle transition-colors gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-text text-sm md:text-base truncate">
            {name}
          </h3>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mt-1.5 text-xs text-text-secondary">
            <span className="px-2 py-0.5 rounded bg-bg-subtle border border-separator font-medium">
              {duration}
            </span>
            <span className="inline-flex items-center gap-1 text-text-tertiary">
              <ShieldCheck className="w-3.5 h-3.5 text-accent flex-shrink-0" aria-hidden="true" />
              <span>{warranty}</span>
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end space-x-4 flex-shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-separator">
          <div className="text-left sm:text-right">
            <PriceText pkr={price} className="text-sm md:text-base" />
          </div>

          <div>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-accent text-accent-on px-3.5 py-1.5 rounded-lg text-xs font-semibold hover:opacity-95 transition-opacity min-h-[36px]"
            >
              <MessageCircle className="w-3.5 h-3.5 mr-1" />
              Order on WhatsApp
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (layout === 'card') {
    const shortDur = conciseDuration(duration);
    const shortWar = conciseWarranty(warranty);

    return (
      <div className="group relative h-full flex flex-col justify-between p-4 sm:p-5 rounded-2xl border border-separator bg-bg-card hover:border-accent hover:shadow-card focus-within:ring-2 focus-within:ring-accent transition-all gap-3">
        <div className="min-w-0 space-y-2.5">
          <h3 className="font-bold text-text text-sm md:text-base group-hover:text-accent transition-colors leading-snug line-clamp-2 min-h-[2.75rem]">
            <Link
              href={`/product/${slug}/`}
              className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
            >
              {name}
            </Link>
          </h3>

          <div className="space-y-1.5 text-xs">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-md bg-bg-subtle border border-separator font-medium text-text-secondary max-w-full truncate">
                {shortDur}
              </span>
            </div>
            <p
              className="flex items-center gap-1.5 text-text-tertiary min-w-0"
              title={warranty}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-accent flex-shrink-0" aria-hidden="true" />
              <span className="truncate">{shortWar}</span>
            </p>
          </div>
        </div>

        <div className="mt-auto pt-3 border-t border-separator/60 flex items-center justify-between gap-3">
          <PriceText pkr={price} className="text-sm md:text-base leading-tight" />
          <span
            className="inline-flex items-center bg-bg-subtle text-text group-hover:bg-accent group-hover:text-accent-on border border-separator px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors min-h-[36px] flex-shrink-0"
            aria-hidden="true"
          >
            View plan
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border border-separator bg-bg-card hover:border-accent hover:shadow-card focus-within:ring-2 focus-within:ring-accent transition-all gap-3">
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-text text-sm md:text-base group-hover:text-accent transition-colors line-clamp-2">
          <Link
            href={`/product/${slug}/`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {name}
          </Link>
        </h3>
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mt-1.5 text-xs text-text-secondary">
          <span className="px-2 py-0.5 rounded bg-bg-subtle border border-separator font-medium">
            {duration}
          </span>
          <span className="inline-flex items-center gap-1 text-text-tertiary">
            <ShieldCheck className="w-3.5 h-3.5 text-accent flex-shrink-0" aria-hidden="true" />
            <span>{warranty}</span>
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end space-x-4 flex-shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-separator">
        <div className="text-left sm:text-right">
          <PriceText pkr={price} className="text-sm md:text-base" />
        </div>

        <div>
          <span
            className="inline-flex items-center bg-bg-subtle text-text group-hover:bg-accent group-hover:text-accent-on border border-separator px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors min-h-[36px]"
            aria-hidden="true"
          >
            View plan
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </span>
        </div>
      </div>
    </div>
  );
}

export default PlanRow;
