import React from 'react';
import type { Metadata } from 'next';
import { BlueHero } from '@/components/BlueHero';
import { HeroSearch } from '@/components/HeroSearch';
import { DiscoverClient } from '@/components/DiscoverClient';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { getProducts } from '@/lib/data';
import {
  getBrandGridData,
  getFeaturedBrands,
  getBrandGridJsonLd,
} from '@/lib/brand-grid';
import {
  POPULAR_PLAN_SLUGS,
  TRENDING_BRAND_SLUGS,
  NEW_BRAND_SLUGS,
} from '@/lib/directory';
import { baseOg } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Discover AI Tools in Pakistan',
  description:
    'Discover 88 AI tools and subscriptions in Pakistan — ChatGPT, Claude, Canva, CapCut, Netflix, VPNs and more. Trending, popular and new, all priced in PKR.',
  alternates: {
    canonical: 'https://pakaitools.store/discover/',
    languages: {
      'en-PK': 'https://pakaitools.store/discover/',
      'x-default': 'https://pakaitools.store/discover/',
    },
  },
  openGraph: {
    ...baseOg,
    title: 'Discover AI Tools in Pakistan',
    description:
      'Discover 88 AI tools and subscriptions in Pakistan — ChatGPT, Claude, Canva, CapCut, Netflix, VPNs and more. Trending, popular and new, all priced in PKR.',
    url: 'https://pakaitools.store/discover/',
  },
};

export default function DiscoverPage() {
  const products = getProducts();
  const groups = getBrandGridData();

  const popularPlans = POPULAR_PLAN_SLUGS.map((slug) =>
    products.find((p) => p.slug === slug)
  )
    .filter(Boolean)
    .map((p) => ({
      id: p!.id,
      name: p!.name,
      slug: p!.slug,
      price: p!.price,
      duration: p!.duration,
      warranty: p!.warranty,
    }));

  const trendingBrands = getFeaturedBrands(groups);
  const newBrands = getFeaturedBrands(groups, NEW_BRAND_SLUGS);

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Discover AI Tools', url: '/discover/' },
  ];

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://pakaitools.store/discover/#webpage',
        url: 'https://pakaitools.store/discover/',
        name: 'Discover AI Tools in Pakistan',
        description:
          'Browse 88 AI tools and digital subscriptions in Pakistan, priced in PKR. Trending, popular and new listings.',
        inLanguage: 'en-PK',
      },
      ...getBrandGridJsonLd(groups),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://pakaitools.store/' },
          { '@type': 'ListItem', position: 2, name: 'Discover AI Tools', item: 'https://pakaitools.store/discover/' },
        ],
      },
    ],
  };

  return (
    <div className="space-y-6 md:space-y-8">
      <JsonLd data={schema} />
      <Breadcrumbs items={breadcrumbs} />
      <BlueHero
        pill="88 brands · 241 plans"
        title="Discover AI Tools"
        subtitle="Every AI tool and subscription we sell in Pakistan, in one place — trending, popular and new. Every brand is one listing, priced in PKR."
      >
        <div className="max-w-measure mx-auto">
          <HeroSearch />
        </div>
      </BlueHero>
      <DiscoverClient
        groups={groups}
        trendingBrands={trendingBrands}
        newBrands={newBrands}
        popularPlans={popularPlans}
      />
    </div>
  );
}
