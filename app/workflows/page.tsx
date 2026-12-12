import React from 'react';
import type { Metadata } from 'next';
import { BlueHero } from '@/components/BlueHero';
import { WorkflowFilter } from '@/components/WorkflowFilter';
import { JsonLd } from '@/components/JsonLd';
import { getBrandGridData } from '@/lib/brand-grid';
import { WORKFLOWS } from '@/lib/directory';
import { baseOg } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'AI Workflows in Pakistan',
  description:
    'Step-by-step AI workflows using tools we actually sell in Pakistan — faceless YouTube videos, a freelance design business, smarter study. All priced in PKR.',
  alternates: {
    canonical: 'https://pakaitools.store/workflows/',
    languages: {
      'en-PK': 'https://pakaitools.store/workflows/',
      'x-default': 'https://pakaitools.store/workflows/',
    },
  },
  openGraph: {
    ...baseOg,
    title: 'AI Workflows in Pakistan',
    description:
      'Step-by-step AI workflows using tools we actually sell in Pakistan — faceless YouTube videos, a freelance design business, smarter study. All priced in PKR.',
    url: 'https://pakaitools.store/workflows/',
  },
};

export default function WorkflowsPage() {
  const groups = getBrandGridData();
  const allBrands = groups.flatMap((g) => g.brands);
  const brandHrefBySlug: Record<string, string> = {};
  const brandNameBySlug: Record<string, string> = {};
  for (const b of allBrands) {
    brandHrefBySlug[b.slug] = b.href;
    brandNameBySlug[b.slug] = b.displayName || b.name;
  }

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://pakaitools.store/workflows/#webpage',
        url: 'https://pakaitools.store/workflows/',
        name: 'AI Workflows in Pakistan',
        description: 'Step-by-step AI workflows built only from tools PakAITools actually sells.',
        inLanguage: 'en-PK',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://pakaitools.store/' },
          { '@type': 'ListItem', position: 2, name: 'AI Workflows', item: 'https://pakaitools.store/workflows/' },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={schema} />
      <BlueHero
        compact
        pill="Step-by-step guides"
        title="AI"
        titleAccent="Workflows"
        subtitle="Pick a job, follow the steps, and every tool in it is one we actually sell in Pakistan — priced in PKR, with warranty shown upfront, and ordered on WhatsApp in minutes."
      />
      <div className="pt-[32px] pb-[64px]">
        <WorkflowFilter
          workflows={WORKFLOWS}
          brandHrefBySlug={brandHrefBySlug}
          brandNameBySlug={brandNameBySlug}
        />
      </div>
    </>
  );
}
