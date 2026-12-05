import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Briefcase, Megaphone, Palette, Cog, GraduationCap, ArrowRight } from 'lucide-react';
import { BlueHero } from '@/components/BlueHero';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { WhatsAppIcon } from '@/components/WhatsAppFab';
import { getBrandGridData } from '@/lib/brand-grid';
import { buildWhatsAppLink, getGeneralWhatsAppMessage } from '@/lib/whatsapp';
import { baseOg } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'AI Tools for Business in Pakistan',
  description:
    'Order AI tools for your whole team in Pakistan — ChatGPT, Canva, Notion, Zoom and more. One WhatsApp order, PKR payment, warranty per seat.',
  alternates: {
    canonical: 'https://pakaitools.store/business/',
    languages: {
      'en-PK': 'https://pakaitools.store/business/',
      'x-default': 'https://pakaitools.store/business/',
    },
  },
  openGraph: {
    ...baseOg,
    title: 'AI Tools for Business in Pakistan',
    description:
      'Order AI tools for your whole team in Pakistan — ChatGPT, Canva, Notion, Zoom and more. One WhatsApp order, PKR payment, warranty per seat.',
    url: 'https://pakaitools.store/business/',
  },
};

/**
 * For Business — Futurepedia pattern, adapted to a reseller.
 * NO invented adoption percentages: every fact here is a real team-order
 * fact (one WhatsApp order, PKR payment, warranty per seat).
 */
const FUNCTIONS: {
  icon: typeof Megaphone;
  title: string;
  blurb: string;
  toolSlugs: string[];
}[] = [
  {
    icon: Megaphone,
    title: 'Marketing & Content',
    blurb: 'Write posts, scripts and ads faster, and keep the brand consistent across the team.',
    toolSlugs: ['chatgpt', 'canva', 'kling-ai'],
  },
  {
    icon: Palette,
    title: 'Design & Creative',
    blurb: 'Give every designer the same pro tools, billed once in PKR instead of per-person cards.',
    toolSlugs: ['adobe-creative-cloud', 'figma', 'capcut'],
  },
  {
    icon: Cog,
    title: 'Operations & Productivity',
    blurb: 'Notes, docs and meetings in one stack, with one contact for the whole order.',
    toolSlugs: ['notion', 'microsoft', 'zoom-pro'],
  },
  {
    icon: GraduationCap,
    title: 'Learning & Training',
    blurb: 'Upskill the team with courses and language practice, paid locally in PKR.',
    toolSlugs: ['coursera', 'duolingo', 'udemy'],
  },
];

export default function BusinessPage() {
  const waUrl = buildWhatsAppLink(getGeneralWhatsAppMessage('https://pakaitools.store/business/'));

  // Tool links resolved from the catalogue — never guessed (a guessed hub
  // URL 404s and fails the link validator).
  const groups = getBrandGridData();
  const brandBySlug = new Map(groups.flatMap((g) => g.brands.map((b) => [b.slug, b])));

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'For Business', url: '/business/' },
  ];

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://pakaitools.store/business/#webpage',
        url: 'https://pakaitools.store/business/',
        name: 'AI Tools for Business in Pakistan',
        description: 'Order AI tools for a whole team in one WhatsApp order, paid in PKR.',
        inLanguage: 'en-PK',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://pakaitools.store/' },
          { '@type': 'ListItem', position: 2, name: 'For Business', item: 'https://pakaitools.store/business/' },
        ],
      },
    ],
  };

  return (
    <div className="space-y-6 md:space-y-8">
      <JsonLd data={schema} />
      <Breadcrumbs items={breadcrumbs} />
      <BlueHero
        pill="For teams · One WhatsApp order"
        title="How Companies Are Using AI Across Key Functions"
        subtitle="Give your team the same AI tools the freelancers use — ChatGPT, Canva, Notion, Zoom and more. One order, one PKR payment, warranty on every seat."
      />

      <section aria-labelledby="business-functions" className="space-y-4">
        <h2 id="business-functions" className="text-h2-sm md:text-h2 font-bold text-text">
          AI across your key functions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {FUNCTIONS.map((f) => (
            <article
              key={f.title}
              className="p-4 sm:p-5 rounded-2xl border border-separator bg-bg-card space-y-2"
            >
              <span
                className="w-10 h-10 rounded-xl bg-accent-soft text-accent flex items-center justify-center"
                aria-hidden="true"
              >
                <f.icon className="w-5 h-5" />
              </span>
              <h3 className="font-bold text-sm md:text-base text-text">{f.title}</h3>
              <p className="text-xs md:text-sm text-text-secondary leading-relaxed">{f.blurb}</p>
              <ul className="flex flex-wrap gap-1.5 list-none p-0 m-0">
                {f.toolSlugs.map((slug) => {
                  const b = brandBySlug.get(slug);
                  if (!b) return null;
                  return (
                    <li key={slug} className="m-0 p-0">
                      <Link
                        href={b.href}
                        className="inline-block px-2.5 py-1 rounded-full border border-separator bg-bg-subtle text-xs font-semibold text-text-secondary hover:border-accent hover:text-accent transition-colors"
                      >
                        {b.displayName || b.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="business-how" className="space-y-4">
        <h2 id="business-how" className="text-h2-sm md:text-h2 font-bold text-text">
          How a team order works
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-3">
          <div className="lg:col-span-3 p-4 sm:p-5 rounded-2xl border border-separator bg-bg-card space-y-3">
            <ul className="space-y-2 text-xs md:text-sm text-text-secondary list-none p-0 m-0">
              {[
                'Buy several seats of one tool in a single WhatsApp order — ChatGPT, Canva, Notion, Zoom and more.',
                'Pay once by JazzCash, EasyPaisa, SadaPay or bank transfer, in PKR. Binance Pay works for teams outside Pakistan.',
                'Every seat carries the same warranty as a single plan, written on the plan before you pay.',
                'One contact for the whole order: send the plan names and team size, and support confirms the total before you pay.',
              ].map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <Briefcase className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] text-white px-5 py-3 rounded-xl font-bold text-sm shadow-xs hover:opacity-95 transition-all min-h-[44px] inline-flex items-center"
              >
                <WhatsAppIcon className="w-4 h-4 mr-2" />
                Chat on WhatsApp
              </a>
              <Link
                href="/price-list/"
                className="px-5 py-3 rounded-xl border border-separator bg-bg-subtle font-bold text-sm text-text hover:border-accent hover:text-accent transition-all min-h-[44px] inline-flex items-center"
              >
                See the full price list
                <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-2 p-4 sm:p-5 rounded-2xl border border-separator bg-accent-soft/60 space-y-2">
            <h3 className="font-bold text-sm md:text-base text-text">Four steps, no signup</h3>
            <ol className="space-y-1.5 text-xs md:text-sm text-text-secondary list-none p-0 m-0">
              <li className="flex gap-2"><span className="font-bold text-accent">1.</span><span>Message the tools and seat count on WhatsApp.</span></li>
              <li className="flex gap-2"><span className="font-bold text-accent">2.</span><span>Support confirms the total in PKR and the warranty per seat.</span></li>
              <li className="flex gap-2"><span className="font-bold text-accent">3.</span><span>Pay locally and share the screenshot.</span></li>
              <li className="flex gap-2"><span className="font-bold text-accent">4.</span><span>Access is delivered seat by seat on WhatsApp.</span></li>
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}
