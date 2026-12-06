import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ShieldCheck,
  Clock,
  CreditCard,
  Layers,
  Workflow,
  TrendingUp,
  CircleCheck,
  ArrowRight,
} from 'lucide-react';
import { BlueHero } from '@/components/BlueHero';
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

      <div>
        {/* 1. Hero — blue gradient, WhatsApp CTA (no signup, no Get Started Free) */}
        <BlueHero
          pill="Your AI toolkit for work in Pakistan"
          title="Find the right AI tools for your work in Pakistan, with guidance in plain words"
          subtitle="88 brands and 241 plans at fixed PKR prices. Order on WhatsApp — no account, no form, with help choosing your plan."
        >
          {/* Hero buttons — Futurepedia's exact authored classes:
              row "z-10 flex flex-col items-center justify-center gap-3
              sm:flex-row sm:gap-4"; primary "inline-flex ... rounded-xl
              px-10 gap-2 h-12 w-full bg-white text-base font-semibold
              text-primary shadow-xl sm:h-14 sm:w-auto sm:text-lg";
              secondary same shape, border-white/30, transparent, white
              text, no icon. Primary is TEXT ONLY (owner order: no icon). */}
          <div className="z-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center justify-center rounded-xl px-10 gap-2 h-12 w-full bg-white text-base font-semibold text-accent shadow-xl hover:bg-white/90 sm:h-14 sm:w-auto sm:text-lg"
            >
              Chat on WhatsApp
            </a>
            <Link
              href="/discover/"
              className="inline-flex cursor-pointer items-center justify-center font-medium border rounded-xl px-10 gap-2 h-12 border-white/30 bg-transparent text-base text-white backdrop-blur-sm hover:bg-white/20 sm:h-14 sm:text-lg"
            >
              Explore AI Tools
            </Link>
          </div>

          {/* Trust strip — Futurepedia's Trusted-by structure exactly:
              container "mt-10 md:mt-16"; label "mb-6 text-xs font-medium
              tracking-[0.2em] text-white/50 uppercase"; row "flex flex-wrap
              items-center justify-center gap-10 md:gap-14"; each item
              "h-8 md:h-10". Our own label, no borrowed logos.
              Mobile: gap-3 + text-sm + 16px icons so the row wraps 2+1
              instead of stacking one per line; items ordered short,
              medium, long so the two short ones share the first row. */}
          <div className="mt-10 md:mt-16">
            <p className="mb-6 text-xs font-medium tracking-[0.2em] text-white/50 uppercase">
              Order with confidence
            </p>
            <ul className="flex flex-wrap items-center justify-center gap-3 sm:gap-10 md:gap-14 list-none p-0 m-0">
              <li className="h-8 md:h-10 flex items-center gap-2">
                <CreditCard className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 text-white" aria-hidden="true" />
                <span className="text-sm sm:text-lg font-semibold text-white">Pay in PKR locally</span>
              </li>
              <li className="h-8 md:h-10 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 text-white" aria-hidden="true" />
                <span className="text-sm sm:text-lg font-semibold text-white">Warranty shown upfront</span>
              </li>
              <li className="h-8 md:h-10 flex items-center gap-2">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 text-white" aria-hidden="true" />
                <span className="text-sm sm:text-lg font-semibold text-white">Usually delivered in 15 minutes</span>
              </li>
            </ul>
          </div>
        </BlueHero>

        {/* 2. Features — "Everything You Need to Excel with AI".
            Futurepedia authored: heading block "mb-16 text-center",
            H2 "font-display mb-4 text-3xl font-bold tracking-tight
            md:text-4xl", subcopy "mx-auto max-w-2xl text-lg",
            grid "grid gap-6 md:grid-cols-2 lg:grid-cols-3",
            card "rounded-xl border bg-card p-6 shadow-card" + hover
            "transition-all duration-300 hover:-translate-y-1
            hover:border-primary/30 hover:shadow-card-hover" (border
            written as hover:border-[#567beb]/30: Tailwind v3.4 drops
            opacity modifiers on CSS-variable colours, so border-accent/30
            would compile to nothing),
            chip "mb-4 flex h-12 w-12 rounded-lg bg-primary/10",
            h3 "mb-2 font-display text-xl font-semibold tracking-tight". */}
        <section aria-labelledby="home-everything" className="section-surface -mx-4 px-4 py-12 md:py-20 border-t border-separator">
          <div className="mb-16 text-center mx-auto">
            <h2 id="home-everything" className="mb-4 font-display text-h2-sm md:text-h2 font-bold tracking-tight text-text">
              Everything You Need to Excel with AI
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-text-secondary leading-relaxed">
              Find the tool, compare plans, and order in PKR, with help on WhatsApp when you need it.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Layers,
                t: 'Smart Tool Stacks',
                d: 'Tool combinations that fit one job, priced in PKR and ready to order on WhatsApp, no signup needed.',
              },
              {
                icon: Workflow,
                t: 'Workflow Library',
                d: 'Short playbooks that turn a job into repeatable steps, with the right tools picked for your role.',
              },
              {
                icon: TrendingUp,
                t: 'Progress Tracking',
                d: 'Add tools one at a time as your work grows, and keep every PKR price and warranty in front of you.',
              },
            ].map((c) => (
              <div
                key={c.t}
                className="rounded-xl border border-separator bg-[var(--c-bg2)] p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-[#567beb]/30 hover:shadow-card-hover"
              >
                <span
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#ecf0fa] dark:bg-[#1c2a4a] text-[#547de9] dark:text-[#7a9bf0]"
                  aria-hidden="true"
                >
                  <c.icon className="w-6 h-6" />
                </span>
                <h3 className="mb-2 font-display text-xl font-semibold tracking-tight text-text">{c.t}</h3>
                <p className="text-text-secondary">{c.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Onboarding — "Get Your Personal AI Plan in 3 Minutes".
            Futurepedia authored: flat #FBFAF9 bg; H2 "3 Minutes" in blue
            gradient #4F76EA→#2E5DE6 (explicit {' '} before the span, v2.9
            — do not remove it, the space collapses otherwise); checklist
            "flex items-center gap-[12px]" (exact 12px — gap-3 compiles to
            12.58px on this repo's golden scale) with 24px pale circle + 16px
            lucide-circle-check (text-primary); button h-12 px-[32px] (exact
            32px — px-8 compiles to 32.93px) with
            ArrowRight; steps space-y-4 (16px) with cards "flex items-start
            gap-4 rounded-xl border bg-card p-5 shadow-card
            transition-all duration-300 hover:-translate-y-0.5
            hover:shadow-card-hover", number 44px gradient circle
            #4E75EA→#436CE9, title "mb-1 font-display font-semibold",
            subtext "text-sm". NOTE: this repo's golden scale shifts
            class values — gap-3 is 12.58px (theirs 12px), px-8 is
            32.93px (theirs 32px), h-11 would be 47.24px, so the 44px
            circle uses an exact arbitrary size instead. Their button is
            263px wide on desktop; ours is ~235px because our label
            "Chat on WhatsApp" is shorter than "Start Free Onboarding"
            (label NOT changed, owner wording). */}
        <section aria-labelledby="home-plan-3min" className="bg-[#fbfaf9] dark:bg-[#111a2c] -mx-4 px-4 py-12 md:py-20 border-t border-separator">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <h2 id="home-plan-3min" className="mb-6 font-display text-h2-sm md:text-h2 font-bold tracking-tight text-text text-center lg:text-left">
                Get Your Personal AI Plan in{' '}<span className="bg-[linear-gradient(90deg,#4f76ea,#2e5de6)] bg-clip-text text-transparent">3 Minutes</span>
              </h2>
              <p className="mb-8 text-center text-lg text-text-secondary leading-relaxed lg:text-left">
                Tell us what you do and what you need. We point you to the right tools, with the
                PKR price and warranty up front — before you pay anything.
              </p>
              <ul className="mb-8 space-y-4 text-base text-text list-none p-0 m-0">
                {[
                  'A plan for your role, in under 3 minutes',
                  'Picks from the 88 brands we sell',
                  'PKR price and warranty, before you pay',
                  'No account, no form. Just WhatsApp.',
                  'Save hours searching for the right tool',
                ].map((b) => (
                  <li key={b} className="flex items-center gap-[12px]">
                    <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#eaedf7] dark:bg-[#1c2a4a]" aria-hidden="true">
                      <CircleCheck className="h-4 w-4 text-accent dark:text-[#7a9bf0]" aria-hidden="true" />
                    </span>
                    <span className="font-medium">{b}</span>
                  </li>
                ))}
              </ul>
              <div>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex cursor-pointer items-center justify-center bg-accent text-accent-on font-semibold shadow-lg hover:opacity-95 h-12 w-full gap-2 rounded-lg px-[32px] text-base sm:w-auto"
                >
                  Chat on WhatsApp
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
            <ol className="space-y-4 list-none p-0 m-0">
              {[
                { t: 'Tell us what you do', d: 'Founder, student, freelancer, creator.' },
                { t: 'Tell us your goal', d: 'Content, design, video, study.' },
                { t: 'Set your budget', d: 'PKR budget, comfort level, team size.' },
                { t: 'Get your plan', d: 'Tools, PKR price, first steps.' },
              ].map((s, i) => (
                <li
                  key={s.t}
                  className="flex items-start gap-4 rounded-xl border border-separator bg-[var(--c-bg2)] p-5 shadow-card m-0 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card-hover"
                >
                  <span
                    className="h-[44px] w-[44px] rounded-full bg-[linear-gradient(135deg,#4e75ea,#436ce9)] text-white text-sm font-bold flex items-center justify-center flex-shrink-0 shadow-md"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="mb-1 font-display font-semibold text-text">{s.t}</h3>
                    <p className="text-sm text-text-secondary">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 4. Bottom CTA — blue gradient. Futurepedia authored:
            H2 "mb-6 font-display text-3xl font-bold tracking-tight
            text-white md:text-5xl", subcopy "mb-10 text-xl
            text-white/80", buttons row "flex flex-col items-center
            justify-center gap-4 sm:flex-row", buttons "rounded-xl
            px-10 gap-2 h-12 w-full ... sm:h-14 sm:w-auto sm:text-lg".
            Primary keeps our CTA colours (#EEF2FD / #153EB7), secondary
            keeps border #89A3F1 (= white/30 over this blue). Both
            buttons TEXT ONLY — no icons (owner order). */}
        <section
          aria-labelledby="home-cta"
          className="-mx-4 px-4 py-12 md:py-20 text-center bg-[linear-gradient(180deg,#5b7fec_0%,#4871ea_100%)] dark:bg-[linear-gradient(180deg,#3d5bd8_0%,#2a4bc0_100%)] min-h-[436px] flex flex-col items-center justify-center"
        >
          <div className="mx-auto max-w-[768px] text-center">
            <h2 id="home-cta" className="mb-6 font-display text-3xl md:text-5xl font-bold tracking-tight text-white">
              Ready to Transform How You Work with AI?
            </h2>
            <p className="mb-10 text-xl text-white/80">
              Pick a tool and a plan. We confirm the PKR price and warranty first — you only pay
              after that.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex cursor-pointer items-center justify-center rounded-xl px-10 gap-2 h-12 w-full bg-[#eef2fd] text-base font-semibold text-[#153eb7] shadow-xl hover:bg-white/90 sm:h-14 sm:w-auto sm:text-lg"
              >
                Chat on WhatsApp
              </a>
              <Link
                href="/discover/"
                className="inline-flex cursor-pointer items-center justify-center font-medium border rounded-xl px-10 gap-2 h-12 border-[#89a3f1] bg-transparent text-base text-white backdrop-blur-sm hover:bg-white/20 sm:h-14 sm:text-lg"
              >
                Browse Tools
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
