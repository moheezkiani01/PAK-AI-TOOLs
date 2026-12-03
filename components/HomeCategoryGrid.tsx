import React from 'react';
import Link from 'next/link';
import type { CategoryGroup } from '@/lib/brand-grid';
import { CategoryIcon } from './IconHelper';
import { FromPrice } from './FromPrice';
import { pluralize } from '@/lib/format';

/**
 * Compact "Browse by category" grid for the homepage.
 * One tile per category (15 links) instead of 15 full brand sections.
 * - Only the category name is the link text (stretched over the whole tile),
 *   so anchor text stays clean for Google and screen readers.
 * - Every brand is still one click away on the category hub page.
 */
export function HomeCategoryGrid({ groups }: { groups: CategoryGroup[] }) {
  return (
    <ul className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-2.5 sm:gap-3 list-none p-0 m-0 [&>li:last-child:nth-child(odd)]:col-span-2 md:[&>li:last-child:nth-child(odd)]:col-span-1">
      {groups.map((group) => {
        const prices = group.brands
          .map((b) => b.lowestPricePkr)
          .filter((p): p is number => typeof p === 'number' && p > 0);
        const lowest = prices.length ? Math.min(...prices) : null;
        const sample = group.brands
          .slice(0, 3)
          .map((b) => b.displayName || b.name)
          .join(', ');

        return (
          <li key={group.slug} className="m-0 p-0">
            <div className="group relative h-full flex flex-col gap-1.5 sm:gap-2 p-3 sm:p-4 rounded-2xl border border-separator bg-bg-card hover:border-accent hover:shadow-card transition-all focus-within:ring-2 focus-within:ring-accent">
              <div className="flex items-start sm:items-center gap-2 sm:gap-2.5">
                {group.icon && (
                  <span
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-accent-soft text-accent flex items-center justify-center flex-shrink-0"
                    aria-hidden="true"
                  >
                    <CategoryIcon name={group.icon} className="w-[18px] h-[18px]" />
                  </span>
                )}
                <h3 className="font-bold text-xs sm:text-sm text-text leading-snug group-hover:text-accent transition-colors">
                  <Link
                    href={group.href}
                    className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
                  >
                    {group.title}
                  </Link>
                </h3>
              </div>
              <p className="text-xs text-text-tertiary line-clamp-1">{sample}</p>
              <p className="text-xs font-semibold text-text-secondary mt-auto">
                {pluralize(group.totalPlanCount, 'plan')} · <FromPrice pkr={lowest} />
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default HomeCategoryGrid;
