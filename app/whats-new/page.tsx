import React from 'react';
import type { Metadata } from 'next';
import { BlueHero } from '@/components/BlueHero';
import { WhatsNewClient, type WhatsNewItem } from '@/components/WhatsNewClient';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { getBlogPosts } from '@/lib/data';
import { getPublishedAINewsPosts } from '@/lib/ai-news';
import { baseOg } from '@/lib/seo';

export const metadata: Metadata = {
  title: "What's New in AI",
  description:
    'AI news that matters in Pakistan, plus our latest buying guides — new releases, price changes and plan updates for the tools we sell.',
  alternates: {
    canonical: 'https://pakaitools.store/whats-new/',
    languages: {
      'en-PK': 'https://pakaitools.store/whats-new/',
      'x-default': 'https://pakaitools.store/whats-new/',
    },
  },
  openGraph: {
    ...baseOg,
    title: "What's New in AI",
    description:
      'AI news that matters in Pakistan, plus our latest buying guides — new releases, price changes and plan updates for the tools we sell.',
    url: 'https://pakaitools.store/whats-new/',
  },
};

const dateFmt = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

export default function WhatsNewPage() {
  const newsItems: WhatsNewItem[] = getPublishedAINewsPosts().map((n) => ({
    kind: 'news',
    href: `/ai-news/${n.slug}/`,
    title: n.title,
    meta: dateFmt.format(new Date(n.datePublished)),
    blurb: n.quickAnswer || n.description || '',
  }));

  const guideItems: WhatsNewItem[] = getBlogPosts().map((g) => ({
    kind: 'guide',
    href: `/blog/${g.slug}/`,
    title: g.title || g.slug,
    meta: 'Buying guide',
    blurb: ((g as unknown as { description?: string }).description || '').replace(/\*\*/g, ''),
  }));

  const items = [...newsItems, ...guideItems];

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: "What's New", url: '/whats-new/' },
  ];

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://pakaitools.store/whats-new/#webpage',
        url: 'https://pakaitools.store/whats-new/',
        name: "What's New in AI",
        description: 'AI news and buying guides for the tools PakAITools sells in Pakistan.',
        inLanguage: 'en-PK',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://pakaitools.store/' },
          { '@type': 'ListItem', position: 2, name: "What's New", item: 'https://pakaitools.store/whats-new/' },
        ],
      },
    ],
  };

  return (
    <div className="space-y-6 md:space-y-8">
      <JsonLd data={schema} />
      <Breadcrumbs items={breadcrumbs} />
      <BlueHero
        pill="News & guides"
        title="What's New in AI"
        subtitle="New releases, price changes and plan updates for the tools we sell — plus buying guides that help you pick the right plan in PKR."
      />
      <WhatsNewClient items={items} />
    </div>
  );
}
