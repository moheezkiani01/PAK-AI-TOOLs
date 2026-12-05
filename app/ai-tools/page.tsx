import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BlueHero } from '@/components/BlueHero';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { CategoryIcon } from '@/components/IconHelper';
import { getBrandGridData, getCategoryListJsonLd } from '@/lib/brand-grid';
import { baseOg } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'All AI Tool Categories in Pakistan',
  description:
    'Browse all 15 AI tool categories in Pakistan — AI chatbots, video & image, APIs, design, VPNs, streaming, education and more. Every plan priced in PKR.',
  alternates: {
    canonical: 'https://pakaitools.store/ai-tools/',
    languages: {
      'en-PK': 'https://pakaitools.store/ai-tools/',
      'x-default': 'https://pakaitools.store/ai-tools/',
    },
  },
  openGraph: {
    ...baseOg,
    title: 'All AI Tool Categories in Pakistan',
    description:
      'Browse all 15 AI tool categories in Pakistan — AI chatbots, video & image, APIs, design, VPNs, streaming, education and more. Every plan priced in PKR.',
    url: 'https://pakaitools.store/ai-tools/',
  },
};

export default function AllCategoriesPage() {
  const groups = getBrandGridData();

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'All AI Tool Categories', url: '/ai-tools/' },
  ];

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://pakaitools.store/ai-tools/#webpage',
        url: 'https://pakaitools.store/ai-tools/',
        name: 'All AI Tool Categories in Pakistan',
        description: 'All 15 AI tool and subscription categories sold in Pakistan, priced in PKR.',
        inLanguage: 'en-PK',
      },
      getCategoryListJsonLd(groups),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://pakaitools.store/' },
          { '@type': 'ListItem', position: 2, name: 'All AI Tool Categories', item: 'https://pakaitools.store/ai-tools/' },
        ],
      },
    ],
  };

  return (
    <div className="space-y-6 md:space-y-8">
      <JsonLd data={schema} />
      <Breadcrumbs items={breadcrumbs} />
      <BlueHero
        pill="15 categories · 88 brands"
        title="All AI Tool Categories"
        subtitle="Pick a category and see every tool we sell in it — each brand is one listing, with all of its plans and PKR prices on that one page."
      />
      <section aria-labelledby="home-categories" className="space-y-4">
        <h2 id="home-categories" className="text-h2-sm md:text-h2 font-bold text-text">
          Browse by category
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {groups.map((group) => (
            <article
              key={group.slug}
              className="p-4 sm:p-5 rounded-2xl border border-separator bg-bg-card hover:border-accent hover:shadow-card transition-all"
            >
              <div className="flex items-start gap-3">
                {group.icon && (
                  <span
                    className="w-10 h-10 rounded-xl bg-accent-soft text-accent flex items-center justify-center flex-shrink-0"
                    aria-hidden="true"
                  >
                    <CategoryIcon name={group.icon} className="w-5 h-5" />
                  </span>
                )}
                <div className="min-w-0">
                  <h3 className="font-bold text-sm md:text-base text-text leading-snug">
                    <Link href={group.href} className="hover:text-accent transition-colors">
                      {group.title}
                    </Link>
                  </h3>
                  <p className="text-xs font-semibold text-text-tertiary mt-0.5">
                    {group.totalBrandCount} brands · {group.totalPlanCount} plans
                  </p>
                </div>
              </div>
              <p className="text-xs md:text-sm text-text-secondary leading-relaxed mt-3">
                {group.intro}
              </p>
              <ul className="flex flex-wrap gap-1.5 mt-3 list-none p-0 m-0">
                {group.brands.slice(0, 6).map((b) => (
                  <li key={b.slug} className="m-0 p-0">
                    <Link
                      href={b.href}
                      className="inline-block px-2.5 py-1 rounded-full border border-separator bg-bg-subtle text-xs font-semibold text-text-secondary hover:border-accent hover:text-accent transition-colors"
                    >
                      {b.displayName || b.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href={group.href}
                className="inline-flex items-center gap-1 text-xs font-bold text-accent hover:underline mt-3"
              >
                View all {group.title}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
