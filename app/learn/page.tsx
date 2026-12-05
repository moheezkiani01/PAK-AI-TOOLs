import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { GraduationCap, ArrowRight } from 'lucide-react';
import { BlueHero } from '@/components/BlueHero';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { WhatsAppIcon } from '@/components/WhatsAppFab';
import { buildWhatsAppLink, getGeneralWhatsAppMessage } from '@/lib/whatsapp';
import { LEARN_TOPICS } from '@/lib/directory';
import { baseOg } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Learn AI, Coding & More in Pakistan',
  description:
    'Learn AI, Machine Learning, Python, Chatbot Development, Web Development, SEO, Digital Marketing, SQL and Data Science. Price on WhatsApp.',
  alternates: {
    canonical: 'https://pakaitools.store/learn/',
    languages: {
      'en-PK': 'https://pakaitools.store/learn/',
      'x-default': 'https://pakaitools.store/learn/',
    },
  },
  openGraph: {
    ...baseOg,
    title: 'Learn AI, Coding & More in Pakistan',
    description:
      'Learn AI, Machine Learning, Python, Chatbot Development, Web Development, SEO, Digital Marketing, SQL and Data Science. Price on WhatsApp.',
    url: 'https://pakaitools.store/learn/',
  },
};

/**
 * Learn page — Futurepedia pattern, adapted to what we actually sell.
 * NO courses sold yet: no membership pricing, no testimonials/reviews,
 * no fake course pages. Every topic ends on WhatsApp for a price.
 */
const LEARN_STEPS = [
  { t: 'Pick a topic', d: 'AI, Python, SEO, data — start with the one your work needs most.' },
  { t: 'Learn the basics', d: 'Short, plain lessons — no jargon, no long theory first.' },
  { t: 'Try a real tool', d: 'Open the actual tool and do the task yourself, step by step.' },
  { t: 'Build something small', d: 'One post, one script, one report — finish something real.' },
  { t: 'Ask on WhatsApp', d: 'Stuck on a step? Message us and we point you to the right tool.' },
  { t: 'Keep practising', d: 'One small job a day beats one long course you never finish.' },
];

export default function LearnPage() {
  const waUrl = buildWhatsAppLink(getGeneralWhatsAppMessage('https://pakaitools.store/learn/'));

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Learn', url: '/learn/' },
  ];

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://pakaitools.store/learn/#webpage',
        url: 'https://pakaitools.store/learn/',
        name: 'Learn AI, Coding & More in Pakistan',
        description: 'Practical learning topics for students and freelancers. Price confirmed on WhatsApp.',
        inLanguage: 'en-PK',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://pakaitools.store/' },
          { '@type': 'ListItem', position: 2, name: 'Learn', item: 'https://pakaitools.store/learn/' },
        ],
      },
    ],
  };

  return (
    <div className="space-y-6 md:space-y-8">
      <JsonLd data={schema} />
      <Breadcrumbs items={breadcrumbs} />
      <BlueHero
        pill="Practical learning · Price on WhatsApp"
        title="Learn AI, coding and more"
        subtitle="Practical topics for students and freelancers — AI, Python, SEO, data and more. Message us on WhatsApp and we confirm the price for your topic."
      />

      <section aria-labelledby="learn-steps" className="space-y-4">
        <h2 id="learn-steps" className="text-h2-sm md:text-h2 font-bold text-text">
          How learning works here
        </h2>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3 list-none p-0 m-0">
          {LEARN_STEPS.map((s, i) => (
            <li
              key={s.t}
              className="flex gap-3 p-3 sm:p-4 rounded-2xl border border-separator bg-bg-card m-0"
            >
              <span
                className="w-7 h-7 rounded-full bg-accent-soft text-accent text-xs font-bold flex items-center justify-center flex-shrink-0"
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="font-bold text-sm text-text">{s.t}</h3>
                <p className="text-xs text-text-secondary leading-relaxed mt-0.5">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="learn-topics" className="space-y-4">
        <h2 id="learn-topics" className="text-h2-sm md:text-h2 font-bold text-text">
          Topics you can learn
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-2.5 sm:gap-3">
          {LEARN_TOPICS.map((l) => (
            <div
              key={l.topic}
              className="p-3 sm:p-4 rounded-2xl border border-separator bg-bg-card flex flex-col gap-2"
            >
              <span
                className="w-9 h-9 rounded-xl bg-accent-soft text-accent flex items-center justify-center"
                aria-hidden="true"
              >
                <GraduationCap className="w-5 h-5" />
              </span>
              <h3 className="font-bold text-sm text-text leading-snug">{l.topic}</h3>
              <p className="text-xs text-text-secondary leading-relaxed flex-1">{l.blurb}</p>
              <a
                href={buildWhatsAppLink(
                  `Hi PakAITools, I want to learn ${l.topic}. Please confirm the price on WhatsApp.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                Price on WhatsApp
              </a>
            </div>
          ))}
        </div>
        <p className="text-xs text-text-tertiary">
          No courses are listed with a fixed price yet — every topic price is confirmed on
          WhatsApp before you pay. Free buying guides:{' '}
          <Link href="/blog/" className="text-accent font-semibold hover:underline">
            read the blog
          </Link>
          .
        </p>
      </section>

      <section
        aria-labelledby="learn-cta"
        className="-mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-12 md:py-20 text-center bg-[linear-gradient(180deg,#5b7fec_0%,#4871ea_100%)] dark:bg-[linear-gradient(180deg,#3d5bd8_0%,#2a4bc0_100%)] min-h-[436px] flex flex-col items-center justify-center"
      >
        <div className="max-w-2xl mx-auto space-y-3">
          <h2 id="learn-cta" className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white">
            Not sure which topic to start with?
          </h2>
          <p className="text-lg leading-7 text-white">
            Tell us what you do and what you want to build. We will point you to the right topic
            and the right tool — and confirm the price on WhatsApp.
          </p>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#eef2fd] text-[#153eb7] w-[250px] max-w-full h-14 rounded-[10px] font-semibold text-base shadow-card hover:opacity-95 transition-all inline-flex items-center justify-center"
          >
            <WhatsAppIcon className="w-4 h-4 mr-2 text-[#25D366]" />
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
