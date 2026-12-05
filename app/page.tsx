import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  ShieldCheck,
  Clock,
  CreditCard,
  MessageCircle,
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
          subtitle="88 brands and 241 plans at fixed PKR prices — ChatGPT, Claude, Canva, CapCut, Netflix and VPNs. Pay locally, get help choosing, and order on WhatsApp. No account, no form."
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-slate-900 px-6 py-3.5 rounded-xl font-bold text-sm shadow-card hover:opacity-95 transition-all hover:-translate-y-0.5 active:translate-y-0 min-h-[48px] flex items-center"
            >
              <WhatsAppIcon className="w-4 h-4 mr-2 text-[#25D366]" />
              Chat on WhatsApp
            </a>
            <Link
              href="/discover/"
              className="border-2 border-white/70 text-white px-6 py-3.5 rounded-xl font-bold text-sm hover:bg-white/10 transition-all hover:-translate-y-0.5 active:translate-y-0 min-h-[48px] flex items-center"
            >
              <span>Explore AI Tools</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>

          {/* Trust strip — replaces a "Trusted By" logo row: no borrowed logos. */}
          <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-6 md:gap-8 pt-2 text-xs font-semibold text-blue-100 list-none p-0 m-0">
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
            <li className="flex items-center space-x-1.5">
              <MessageCircle className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
              <span>No signup — order on WhatsApp</span>
            </li>
          </ul>
        </BlueHero>

        {/* 2. Features — "Everything You Need to Excel with AI" */}
        <section aria-labelledby="home-everything" className="space-y-4">
          <div className="text-center max-w-measure mx-auto space-y-2">
            <h2 id="home-everything" className="text-h2-sm md:text-h2 font-bold text-text">
              Everything You Need to Excel with AI
            </h2>
            <p className="text-sm md:text-base text-text-secondary leading-relaxed">
              One place to find the tool, compare its plans, and order it in PKR.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              {
                icon: Layers,
                t: 'Smart Tool Stacks',
                d: 'Ready-made combinations for one job — ChatGPT with Canva for posts, Kling AI with CapCut for videos — priced in PKR.',
              },
              {
                icon: Workflow,
                t: 'Workflow Library',
                d: 'Short playbooks that turn one job — a video, a design, a study plan — into repeatable steps, using only tools we sell.',
              },
              {
                icon: TrendingUp,
                t: 'Progress Tracking',
                d: 'Your toolkit grows one tool at a time — start small, add what you need, and keep the PKR price in front of you.',
              },
            ].map((c) => (
              <div
                key={c.t}
                className="p-4 sm:p-5 rounded-2xl border border-separator bg-bg-card space-y-2"
              >
                <span
                  className="w-10 h-10 rounded-xl bg-accent-soft text-accent flex items-center justify-center"
                  aria-hidden="true"
                >
                  <c.icon className="w-5 h-5" />
                </span>
                <h3 className="font-bold text-sm md:text-base text-text">{c.t}</h3>
                <p className="text-xs md:text-sm text-text-secondary leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Onboarding — "Get Your Personal AI Plan in 3 Minutes" */}
        <section aria-labelledby="home-plan-3min" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 items-start">
            <div className="space-y-3">
              <h2 id="home-plan-3min" className="text-h2-sm md:text-h2 font-bold text-text">
                Get Your Personal AI Plan in 3 Minutes
              </h2>
              <p className="text-sm md:text-base text-text-secondary leading-relaxed">
                Tell us what you do and what you need. We point you to the right tools from the
                88 brands we actually sell — with the PKR price and warranty in front of you.
              </p>
              <ul className="space-y-1.5 text-xs md:text-sm text-text-secondary list-none p-0 m-0">
                {[
                  'A plan made for your role in under 3 minutes',
                  'Tool picks from the 88 brands we actually sell',
                  'PKR prices with warranty, before you pay',
                  'No account, no form — just WhatsApp',
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-1">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] text-white px-6 py-3.5 rounded-xl font-bold text-sm shadow-card hover:opacity-95 transition-all inline-flex items-center min-h-[48px]"
                >
                  <WhatsAppIcon className="w-4 h-4 mr-2" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 list-none p-0 m-0">
              {[
                { t: 'Tell us what you do', d: 'Founder, student, freelancer, creator — pick your role.' },
                { t: 'Tell us your goal', d: 'Content, design, video, study, automation — what do you need?' },
                { t: 'Set your budget', d: 'PKR, comfort level, team size — what works for you?' },
                { t: 'Get your plan', d: 'The tools, the PKR price, and the first steps on WhatsApp.' },
              ].map((s, i) => (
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
          </div>
        </section>

        {/* 4. Bottom CTA — blue gradient */}
        <section
          aria-labelledby="home-cta"
          className="-mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-10 md:py-12 text-center bg-[linear-gradient(135deg,#4F6DF5,#2563EB_55%,#1D4ED8)]"
        >
          <div className="max-w-measure mx-auto space-y-3">
            <h2 id="home-cta" className="text-h2-sm md:text-h2 font-bold text-white">
              Ready to Transform How You Work with AI?
            </h2>
            <p className="text-sm md:text-base text-blue-100 leading-relaxed">
              Tell us the tool and the plan. We confirm the PKR price and warranty first — you only
              pay after that.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-slate-900 px-6 py-3.5 rounded-xl font-bold text-sm shadow-card hover:opacity-95 transition-all inline-flex items-center min-h-[48px]"
              >
                <WhatsAppIcon className="w-4 h-4 mr-2 text-[#25D366]" />
                Chat on WhatsApp
              </a>
              <Link
                href="/discover/"
                className="border-2 border-white/70 text-white px-6 py-3.5 rounded-xl font-bold text-sm hover:bg-white/10 transition-all inline-flex items-center min-h-[48px]"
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
