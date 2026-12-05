'use client';

import React, { useEffect, useState } from 'react';
import { BrandCard } from '@/components/BrandCard';
import { PlanRow } from '@/components/PlanRow';
import type { BrandCardData, CategoryGroup } from '@/lib/brand-grid';

export type PopularPlan = {
  id: number;
  name: string;
  slug: string;
  price: number | null;
  duration: string;
  warranty: string;
};

type Tab = 'trending' | 'popular' | 'new';

const TABS: { key: Tab; label: string; href: string }[] = [
  { key: 'trending', label: 'Trending', href: '/discover/' },
  { key: 'popular', label: 'Popular', href: '/discover/?tab=popular' },
  { key: 'new', label: 'New', href: '/discover/?tab=new' },
];

/**
 * Discover tabs + category filter. Tabs are real links (?tab=...) so the
 * default view is a plain static page; the active tab is read from the URL
 * on mount. All three panels stay in the HTML (hidden ones with `hidden`)
 * so the link validator can still verify every card.
 */
export function DiscoverClient({
  groups,
  trendingBrands,
  newBrands,
  popularPlans,
}: {
  groups: CategoryGroup[];
  trendingBrands: BrandCardData[];
  newBrands: BrandCardData[];
  popularPlans: PopularPlan[];
}) {
  const [tab, setTab] = useState<Tab>('trending');
  const [category, setCategory] = useState<string>('all');

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get('tab');
    if (t === 'popular' || t === 'new') setTab(t);
  }, []);

  const visibleGroups = category === 'all' ? groups : groups.filter((g) => g.slug === category);

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Tool lists">
        {TABS.map((t) => (
          <a
            key={t.key}
            href={t.href}
            role="tab"
            aria-selected={tab === t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-2 rounded-full text-sm font-bold border transition-all min-h-[40px] inline-flex items-center ${
              tab === t.key
                ? 'bg-accent text-accent-on border-accent shadow-xs'
                : 'border-separator bg-bg-card text-text-secondary hover:border-accent hover:text-accent'
            }`}
          >
            {t.label}
          </a>
        ))}
      </div>

      {/* Trending panel */}
      <section aria-labelledby="home-brands" className={tab === 'trending' ? 'space-y-3' : 'hidden'}>
        <h2 id="home-brands" className="text-h2-sm md:text-h2 font-bold text-text">
          Trending now
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {trendingBrands.map((b) => (
            <BrandCard key={b.slug} brand={b} priority />
          ))}
        </div>
      </section>

      {/* Popular panel */}
      <section aria-labelledby="home-popular" className={tab === 'popular' ? 'space-y-3' : 'hidden'}>
        <h2 id="home-popular" className="text-h2-sm md:text-h2 font-bold text-text">
          Most requested plans
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {popularPlans.map((p, i) => (
            <div key={p.slug} className={i >= 4 ? 'hidden lg:block h-full' : 'h-full'}>
              <PlanRow
                id={p.id}
                name={p.name}
                slug={p.slug}
                price={p.price}
                duration={p.duration}
                warranty={p.warranty}
                layout="card"
              />
            </div>
          ))}
        </div>
      </section>

      {/* New panel */}
      <section aria-labelledby="home-new" className={tab === 'new' ? 'space-y-3' : 'hidden'}>
        <h2 id="home-new" className="text-h2-sm md:text-h2 font-bold text-text">
          New in
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {newBrands.map((b) => (
            <BrandCard key={b.slug} brand={b} />
          ))}
        </div>
      </section>

      {/* Category filter pills + full directory */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setCategory('all')}
            className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-all min-h-[36px] ${
              category === 'all'
                ? 'bg-accent text-accent-on border-accent'
                : 'border-separator bg-bg-card text-text-secondary hover:border-accent hover:text-accent'
            }`}
          >
            All categories
          </button>
          {groups.map((g) => (
            <button
              key={g.slug}
              type="button"
              onClick={() => setCategory(g.slug)}
              className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-all min-h-[36px] ${
                category === g.slug
                  ? 'bg-accent text-accent-on border-accent'
                  : 'border-separator bg-bg-card text-text-secondary hover:border-accent hover:text-accent'
              }`}
            >
              {g.title}
            </button>
          ))}
        </div>

        <div className="space-y-6">
          {visibleGroups.map((group) => (
            <div key={group.slug} className="space-y-3">
              <h3 className="font-bold text-base md:text-lg text-text">
                {group.title}{' '}
                <span className="text-sm font-semibold text-text-tertiary">
                  · {group.totalBrandCount} brands, {group.totalPlanCount} plans
                </span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                {group.brands.map((b) => (
                  <BrandCard key={b.slug} brand={b} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
