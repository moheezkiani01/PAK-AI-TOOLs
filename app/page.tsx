import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  ShieldCheck,
  Clock,
  CreditCard,
  Layers,
  Workflow,
  TrendingUp,
  CheckCircle2,
} from 'lucide-react';
import { BlueHero } from '@/components/BlueHero';
import { WhatsAppIcon } from '@/components/WhatsAppFab';
import { JsonLd } from '@/components/JsonLd';
import { buildWhatsAppLink, getGeneralWhatsAppMessage } from '@/lib/whatsapp';
import { baseOg } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Cheap AI Tools & Subscriptions in Pakistan | PakAITools',
  description:
    'Find the right AI tools for your work in Pakistan — 88 brands, 241 plans at fixed PKR prices. Pay on WhatsApp, no signup.',
  alternates: {
    canonical: 'https://pakaitools.store/',
    languages: {
      'en-PK': 'https://pakaitools.store/',
      'x-default': 'https://pakaitools.store/',
    },
  },
  openGraph: {
    ...baseOg,
    title: 'Cheap AI Tools & Subscriptions in Pakistan | PakAITools',
    description:
      'Find the right AI tools for your work in Pakistan — 88 brands, 241 plans at fixed PKR prices. Pay on WhatsApp, no signup.',
    url: 'https://pakaitools.store/',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cheap AI Tools & Subscriptions in Pakistan | PakAITools',
    description:
      'Find the right AI tools for your work in Pakistan — 88 brands, 241 plans at fixed PKR prices. Pay on WhatsApp, no signup.',
    images: ['https://pakaitools.store/og-default.png'],
  },
};

/**
 * SLIM homepage — Futurepedia pattern, 1-to-1.
 * Only: blue hero, 3 features, 3-minute plan, bottom CTA.
 * NO tool listings, NO Trending/Popular/New tabs, NO search box,
 * NO category grid, NO comparison, NO workflow cards, NO business
 * section, NO What's New feed, NO Learn cards, NO FAQ, NO newsletter.
 * All of that lives on its own page (/discover, /ai-tools, /compare,
 * /workflows, /business, /whats-new, /learn).
 */
export default function HomePage() {
  const waUrl = buildWhatsAppLink(getGeneralWhatsAppMessage());

  // ItemList of the site's main pages, so the homepage keeps honest
  // structured data after the category ItemList moved to /discover.
  const homeGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ItemList',
        '@id': 'https://pakaitools.store/#itemlist-main-pages',
        name: 'PakAITools main pages',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Discover AI Tools', url: 'https://pakaitools.store/discover/' },
          { '@type': 'ListItem', position: 2, name: 'All AI Tool Categories', url: 'https://pakaitools.store/ai-tools/' },
          { '@type': 'ListItem', position: 3, name: 'Compare AI Tools', url: 'https://pakaitools.store/compare/' },
          { '@type': 'ListItem', position: 4, name: 'AI Workflows', url: 'https://pakaitools.store/workflows/' },
          { '@type': 'ListItem', position: 5, name: 'AI Tools for Business', url: 'https://pakaitools.store/business/' },
          { '@type': 'ListItem', position: 6, name: "What's New in AI", url: 'https://pakaitools.store/whats-new/' },
          { '@type': 'ListItem', position: 7, name: 'Learn AI, coding and more', url: 'https://pakaitools.store/learn/' },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={homeGraph} />

      <div className="space-y-10 md:space-y-14">
        {/* 1. Hero — blue gradient, WhatsApp CTA (no signup, no Get Started Free) */}
        <BlueHero
          pill="Your AI toolkit for work in Pakistan"
          title="Find the right AI tools for your work, with guidance in plain words"
          subtitle="88 brands and 241 plans at fixed PKR prices. Order on WhatsApp — no account, no form."
        >
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-[59px]">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#5a76ca] w-[250px] max-w-full h-[50px] rounded-[10px] font-semibold text-base shadow-card hover:opacity-95 transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center"
            >
              <WhatsAppIcon className="w-4 h-4 mr-2 text-[#25D366]" />
              Chat on WhatsApp
            </a>
            <Link
              href="/discover/"
              className="border border-white/40 text-white w-[178px] max-w-full h-[50px] rounded-[10px] font-semibold text-base hover:bg-white/10 transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center"
            >
              <span>Explore AI Tools</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>

          {/* Trust strip — sits on the blue part of the hero, where
              Futurepedia puts "Trusted by teams at": same place, same
              space, our own label. No borrowed logos. */}
          <div className="pt-14 md:pt-[70px] space-y-4">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--c-trusted)]">
              Order with confidence
            </p>
            <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-2 md:gap-x-16 text-sm font-semibold text-white list-none p-0 m-0">
              <li className="flex items-center space-x-1.5">
                <CreditCard className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                <span>Pay in PKR locally</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <Clock className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                <span>Usually delivered in 15 minutes</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                <span>Warranty shown upfront</span>
              </li>
            </ul>
          </div>
        </BlueHero>

        {/* 2. Features — "Everything You Need to Excel with AI" */}
        <section aria-labelledby="home-everything" className="section-surface -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-12 md:py-20 border-t border-separator space-y-6">
          <div className="text-center mx-auto space-y-2">
            <h2 id="home-everything" className="font-display text-h2-sm md:text-h2 font-bold tracking-tight text-text">
              Everything You Need to Excel with AI
            </h2>
            <p className="text-lg text-text-secondary leading-relaxed">
              Find the tool, compare plans, and order in PKR.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                icon: Layers,
                t: 'Smart Tool Stacks',
                d: 'Tool combinations that fit one job, priced in PKR.',
              },
              {
                icon: Workflow,
                t: 'Workflow Library',
                d: 'Short playbooks that turn a job into repeatable steps.',
              },
              {
                icon: TrendingUp,
                t: 'Progress Tracking',
                d: 'Add tools one at a time, as your work grows.',
              },
            ].map((c) => (
              <div
                key={c.t}
                className="p-6 rounded-2xl border border-separator bg-[var(--c-bg2)] space-y-6 min-h-[198px] shadow-none"
              >
                <span
                  className="w-12 h-12 rounded-xl bg-[#ecf0fa] dark:bg-[#1c2a4a] text-[#547de9] dark:text-[#7a9bf0] flex items-center justify-center"
                  aria-hidden="true"
                >
                  <c.icon className="w-6 h-6" />
                </span>
                <h3 className="font-bold text-base text-text">{c.t}</h3>
                <p className="text-sm leading-7 text-text-secondary">{c.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Onboarding — "Get Your Personal AI Plan in 3 Minutes" */}
        <section aria-labelledby="home-plan-3min" className="section-surface -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-12 md:py-20 border-t border-separator space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 items-start">
            <div className="space-y-3">
              <h2 id="home-plan-3min" className="font-display text-h2-sm md:text-h2 font-bold tracking-tight text-text">
                Get Your Personal AI Plan in <span className="text-[var(--c-accent-word)]">3 Minutes</span>
              </h2>
              <p className="text-lg text-text-secondary leading-relaxed">
                Tell us what you do and what you need. We point you to the right tools, with the
                price and warranty up front.
              </p>
              <ul className="text-base text-text list-none p-0 m-0">
                {[
                  'A plan for your role, in under 3 minutes',
                  'Picks from the 88 brands we sell',
                  'PKR price and warranty, before you pay',
                  'No account, no form. Just WhatsApp.',
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2 py-2">
                    <CheckCircle2 className="w-5 h-5 text-[var(--c-accent-check)] flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-1">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-accent text-accent-on w-[263px] max-w-full h-12 rounded-lg font-bold text-sm shadow-card hover:opacity-95 transition-all inline-flex items-center justify-center"
                >
                  <WhatsAppIcon className="w-4 h-4 mr-2" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
            <ol className="grid grid-cols-1 gap-[17px] list-none p-0 m-0">
              {[
                { t: 'Tell us what you do', d: 'Founder, student, freelancer, creator.' },
                { t: 'Tell us your goal', d: 'Content, design, video, study.' },
                { t: 'Set your budget', d: 'PKR budget, comfort level, team size.' },
                { t: 'Get your plan', d: 'Tools, PKR price, first steps.' },
              ].map((s, i) => (
                <li
                  key={s.t}
                  className="flex gap-[17px] p-4 rounded-2xl border border-separator bg-[var(--c-bg2)] m-0 min-h-[76px]"
                >
                  <span
                    className="w-9 h-9 md:w-11 md:h-11 rounded-full bg-[#315fe7] text-white text-sm font-bold flex items-center justify-center flex-shrink-0"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-sm text-text">{s.t}</h3>
                    <p className="text-sm text-text-secondary leading-relaxed mt-0.5">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 4. Bottom CTA — blue gradient */}
        <section
          aria-labelledby="home-cta"
          className="-mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-12 md:py-20 text-center bg-[linear-gradient(180deg,#5b7fec_0%,#4871ea_100%)] dark:bg-[linear-gradient(180deg,#3d5bd8_0%,#2a4bc0_100%)] min-h-[436px] flex flex-col items-center justify-center"
        >
          <div className="max-w-2xl mx-auto space-y-3">
            <h2 id="home-cta" className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white">
              Ready to Transform How You Work with AI?
            </h2>
            <p className="text-lg leading-7 text-white">
              Pick a tool and a plan. We confirm the price and warranty before you pay.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-[59px] pt-1">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#eef2fd] text-[#153eb7] w-[250px] max-w-full h-14 rounded-[10px] font-semibold text-base shadow-card hover:opacity-95 transition-all inline-flex items-center justify-center"
              >
                <WhatsAppIcon className="w-4 h-4 mr-2 text-[#25D366]" />
                Chat on WhatsApp
              </a>
              <Link
                href="/discover/"
                className="border border-[#89a3f1] text-white w-[156px] max-w-full h-14 rounded-[10px] font-semibold text-base hover:bg-white/10 transition-all inline-flex items-center justify-center"
              >
                <span>Browse Tools</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
