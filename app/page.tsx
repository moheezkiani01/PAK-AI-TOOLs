import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  ShieldCheck,
  Clock,
  CreditCard,
  MessageCircle,
  Scale,
  Layers,
  Workflow,
  Briefcase,
  GraduationCap,
  Newspaper,
  BookOpen,
  CheckCircle2,
} from 'lucide-react';
import { getProducts, getSitePages, getBlogPosts, getComparisons } from '@/lib/data';
import { PlanRow } from '@/components/PlanRow';
import { BrandCard } from '@/components/BrandCard';
import { Faq } from '@/components/Faq';
import { HeroSearch } from '@/components/HeroSearch';
import { WhatsAppIcon } from '@/components/WhatsAppFab';
import { HomeCategoryGrid } from '@/components/HomeCategoryGrid';
import { JsonLd } from '@/components/JsonLd';
import { buildWhatsAppLink, getGeneralWhatsAppMessage } from '@/lib/whatsapp';
import { SITE } from '@/lib/site.config';
import { baseOg } from '@/lib/seo';
import {
  getBrandGridData,
  getFeaturedBrands,
  getLastPriceUpdate,
  getCategoryListJsonLd,
} from '@/lib/brand-grid';
import { getPublishedAINewsPosts } from '@/lib/ai-news';
import { getFaqSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Cheap AI Tools & Subscriptions in Pakistan | PakAITools',
  description:
    'Buy cheap AI tools in Pakistan: ChatGPT, Claude, Canva Pro, Gemini, CapCut & Netflix at fixed PKR prices. 88 brands, 241 plans. Pay with JazzCash or EasyPaisa.',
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
      'Buy cheap AI tools in Pakistan: ChatGPT, Claude, Canva Pro, Gemini, CapCut & Netflix at fixed PKR prices. 88 brands, 241 plans. Pay with JazzCash or EasyPaisa.',
    url: 'https://pakaitools.store/',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cheap AI Tools & Subscriptions in Pakistan | PakAITools',
    description:
      'Buy cheap AI tools in Pakistan: ChatGPT, Claude, Canva Pro, Gemini, CapCut & Netflix at fixed PKR prices. 88 brands, 241 plans. Pay with JazzCash or EasyPaisa.',
    images: ['https://pakaitools.store/og-default.png'],
  },
};

/** Most requested plans — the same 6 the store already sells most. */
const POPULAR_PLAN_SLUGS = [
  'claude-pro-full-private-1-month',
  'chatgpt-plus-vip-1-month',
  'gemini-ai-plus-6-months',
  'capcut-pro-personal-30-days',
  'netflix-premium-4k-slot-1-month',
  'google-veo-3-ultra-45000-credits-1-month',
];

const POPULAR_COMPARISON_SLUGS = [
  'chatgpt-plus-vs-claude-pro-vs-gemini-ai-plus',
  'adobe-creative-cloud-vs-canva-pro-vs-figma-pro',
  'expressvpn-vs-nordvpn-vs-surfshark-vs-proton-vs-purevpn',
];

/** Trending: the most searched brands in the store's own featured list. */
const TRENDING_BRAND_SLUGS = ['chatgpt', 'claude', 'gemini', 'canva', 'capcut', 'netflix'];

/**
 * New in: brands behind the highest product IDs (#273–#280), i.e. the
 * most recently added listings in the catalogue. No invented "new" dates.
 */
const NEW_BRAND_SLUGS = ['lovable', 'seedance', 'meta', 'grok', 'dreamina-ai', 'amazon'];

/** Learn topics. No course pages exist yet — every topic ends on WhatsApp for a price. */
const LEARN_TOPICS: { topic: string; blurb: string }[] = [
  { topic: 'AI', blurb: 'How to use AI tools at work, step by step, with real examples.' },
  { topic: 'Machine Learning', blurb: 'The basics of how machine learning models learn from data.' },
  { topic: 'Python', blurb: 'Python from zero: the language behind most AI tools and scripts.' },
  { topic: 'Chatbot Development', blurb: 'Build a chatbot that answers questions for your business.' },
  { topic: 'Web Development', blurb: 'Build fast websites and landing pages that work on any phone.' },
  { topic: 'SEO', blurb: 'How Google finds your pages, and how to rank for real searches.' },
  { topic: 'Digital Marketing', blurb: 'Reach customers in Pakistan with ads, content and WhatsApp.' },
  { topic: 'SQL', blurb: 'Ask questions of your own data with simple SQL queries.' },
  { topic: 'Data Science', blurb: 'Turn raw numbers into charts and decisions you can act on.' },
  { topic: 'Data Analysis', blurb: 'Clean, read and explain data for reports and clients.' },
];

/** Workflows built only from tools the store actually sells. */
const WORKFLOWS: { title: string; blurb: string; steps: { tool: string; what: string }[] }[] = [
  {
    title: 'Make a faceless YouTube video',
    blurb: 'Script it, generate the clips, add a voice, then edit — no camera needed.',
    steps: [
      { tool: 'chatgpt', what: 'Write the script and video ideas' },
      { tool: 'kling-ai', what: 'Generate the video clips' },
      { tool: 'elevenlabs', what: 'Add a natural voiceover' },
      { tool: 'capcut', what: 'Edit, caption and export' },
    ],
  },
  {
    title: 'Run a freelance design business',
    blurb: 'Take a client brief in the morning and deliver finished posts by evening.',
    steps: [
      { tool: 'chatgpt', what: 'Draft client replies and post captions' },
      { tool: 'canva', what: 'Design the posts and brand kit' },
      { tool: 'notion', what: 'Track clients, deadlines and invoices' },
      { tool: 'expressvpn', what: 'Work safely on public Wi-Fi' },
    ],
  },
  {
    title: 'Study smarter, not longer',
    blurb: 'Understand a hard topic, practise daily, and keep notes in one place.',
    steps: [
      { tool: 'chatgpt', what: 'Explain any topic in simple words' },
      { tool: 'duolingo', what: 'Practise a language every day' },
      { tool: 'notion', what: 'Keep notes and a revision plan' },
      { tool: 'coursera', what: 'Finish a course with a certificate' },
    ],
  },
];

const dateFmt = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

function SectionHeader({
  id,
  title,
  subtitle,
  href,
  hrefLabel,
}: {
  id: string;
  title: string;
  subtitle?: string;
  href?: string;
  hrefLabel?: string;
}) {
  return (
    <div className="flex items-end justify-between gap-3 border-b border-separator pb-3">
      <div>
        <h2 id={id} className="text-h2-sm md:text-h2 font-bold text-text">
          {title}
        </h2>
        {subtitle && <p className="text-xs md:text-sm text-text-secondary mt-0.5">{subtitle}</p>}
      </div>
      {href && hrefLabel && (
        <Link
          href={href}
          className="group inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-accent/25 bg-accent-soft/70 hover:bg-accent text-accent hover:text-accent-on text-xs md:text-sm font-semibold shadow-subtle transition-all min-h-[40px] flex-shrink-0"
        >
          <span>{hrefLabel}</span>
          <ArrowRight
            className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      )}
    </div>
  );
}

export default function HomePage() {
  const products = getProducts();
  const sitePages = getSitePages();

  const h1Text = sitePages?.home?.h || 'AI Tools & Digital Subscriptions in Pakistan, Priced in PKR';
  // Answer-first intro, counts verified by script from data/*.json: 88 brands, 241 plans.
  const answerText =
    'PakAITools sells AI tools and digital subscriptions in Pakistan at fixed PKR prices — 88 brands and 241 plans, from ChatGPT and Claude to Canva, CapCut, Netflix and VPNs. Pay locally with JazzCash, EasyPaisa or SadaPay, with no international card needed. Every plan shows its duration, account type and warranty before you order.';

  const popularPlans = POPULAR_PLAN_SLUGS.map((slug) => products.find((p) => p.slug === slug)).filter(
    Boolean
  ) as typeof products;

  const allComparisons = getComparisons();
  const comparisonItems = POPULAR_COMPARISON_SLUGS.map((slug) =>
    allComparisons.find((c) => c.slug === slug)
  )
    .filter(Boolean)
    .map((c) => ({
      href: `/compare/${c!.slug}/`,
      title: (c!.rawTitle || c!.h1 || c!.slug) as string,
    }));

  const guideItems = getBlogPosts()
    .slice(0, 3)
    .map((g) => ({ href: `/blog/${g.slug}/`, title: (g.title || g.slug) as string }));

  const newsItems = getPublishedAINewsPosts()
    .slice(0, 3)
    .map((n) => ({
      href: `/ai-news/${n.slug}/`,
      title: n.title,
      meta: dateFmt.format(new Date(n.datePublished)),
    }));

  const homeFaqs = [
    {
      question: 'Do I need an international credit card to order?',
      answer: `No. You can pay in Pakistani Rupees (PKR) using local payment options including ${SITE.paymentMethodsText} without any international card fees or foreign exchange markups.`,
    },
    {
      question: 'How fast will my subscription be delivered?',
      answer:
        'Plans are delivered via WhatsApp, usually within 15 minutes after your payment is verified, during support hours (6 AM to 2 AM PKT). Some made-to-order plans can take longer, and support will confirm the timing when you order.',
    },
    {
      question: 'What happens if my subscription stops working?',
      answer:
        'Every plan displays its clear warranty period before you pay. If an access issue occurs on our side during your warranty term, contact WhatsApp support with a screenshot and we will restore or replace your account promptly.',
    },
    {
      question: 'Is PakAITools affiliated with official providers?',
      answer:
        'No. PakAITools is an independent reseller providing digital subscription accounts and vouchers for Pakistani users. We are not officially affiliated with or endorsed by Adobe, Netflix, OpenAI, or Canva.',
    },
    {
      question: 'Can I pay using cryptocurrencies or Binance Pay?',
      answer:
        'Yes. Customers outside Pakistan or those who prefer crypto can select USD to pay via Binance Pay (USDT). Message our WhatsApp support for quick Binance Pay details.',
    },
  ];

  const groups = getBrandGridData();
  const trendingBrands = getFeaturedBrands(groups, TRENDING_BRAND_SLUGS);
  const newBrands = getFeaturedBrands(groups, NEW_BRAND_SLUGS);
  // Brand slug -> hub/product URL, for the workflow steps (resolved from the catalogue, never guessed).
  const brandHrefBySlug = new Map(groups.flatMap((g) => g.brands.map((b) => [b.slug, b.href])));
  const priceUpdate = getLastPriceUpdate();
  const homeFaqJsonLd = getFaqSchema(homeFaqs);
  const waUrl = buildWhatsAppLink(getGeneralWhatsAppMessage());

  const homeGraph = {
    '@context': 'https://schema.org',
    '@graph': [getCategoryListJsonLd(groups), ...(homeFaqJsonLd ? [homeFaqJsonLd] : [])],
  };

  return (
    <>
      <JsonLd data={homeGraph} />

      <div className="space-y-10 md:space-y-14">
        {/* 1. Hero */}
        <section className="text-center max-w-article mx-auto space-y-3 sm:space-y-4">
          <h1 className="text-h1-sm md:text-h1 font-black text-text tracking-tight leading-tight">
            {h1Text}
          </h1>
          <p className="text-base md:text-lg text-text-secondary leading-relaxed">{answerText}</p>

          <div className="pt-2">
            <HeroSearch />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Link
              href="/#ai-directory"
              className="bg-accent text-accent-on px-6 py-3.5 rounded-xl font-bold text-sm shadow-card hover:opacity-95 transition-all hover:-translate-y-0.5 active:translate-y-0 min-h-[48px] flex items-center"
            >
              <span>Browse AI Tools</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] text-white px-5 py-3.5 rounded-xl font-bold text-sm shadow-xs hover:opacity-95 transition-all hover:-translate-y-0.5 active:translate-y-0 min-h-[48px] flex items-center"
            >
              <WhatsAppIcon className="w-4 h-4 mr-2" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Trust strip — replaces a "Trusted By" logo row: no signup, no borrowed logos. */}
          <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-6 md:gap-8 pt-3 text-xs font-semibold text-text-secondary list-none p-0 m-0">
            <li className="flex items-center space-x-1.5">
              <CreditCard className="w-4 h-4 text-accent flex-shrink-0" aria-hidden="true" />
              <span>Pay in PKR locally</span>
            </li>
            <li className="flex items-center space-x-1.5">
              <Clock className="w-4 h-4 text-accent flex-shrink-0" aria-hidden="true" />
              <span>Usually delivered in 15 minutes</span>
            </li>
            <li className="flex items-center space-x-1.5">
              <ShieldCheck className="w-4 h-4 text-accent flex-shrink-0" aria-hidden="true" />
              <span>Warranty shown upfront</span>
            </li>
            <li className="flex items-center space-x-1.5">
              <MessageCircle className="w-4 h-4 text-accent flex-shrink-0" aria-hidden="true" />
              <span>No signup — order on WhatsApp</span>
            </li>
          </ul>

          <p className="text-xs text-text-tertiary pt-1">
            Prices updated{' '}
            <time dateTime={priceUpdate.dateIso} className="font-semibold text-text-secondary">
              {priceUpdate.dateDisplay}
            </time>
            . PakAITools is an independent reseller, not affiliated with the brand owners.
          </p>
        </section>

        {/* 2. Everything you need — Futurepedia "Everything You Need to Excel with AI" pattern, our wording */}
        <section aria-labelledby="home-everything" className="space-y-4">
          <SectionHeader
            id="home-everything"
            title="Everything you need to buy AI tools in Pakistan"
            subtitle="One place to find the tool, compare its plans, and order it in PKR."
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              {
                icon: Layers,
                t: 'Ready-made tool stacks',
                d: 'ChatGPT with Canva for posts, Kling AI with CapCut for videos — combinations that already work together, priced in PKR.',
              },
              {
                icon: Workflow,
                t: 'Step-by-step workflows',
                d: 'Short playbooks that turn one job — a video, a design, a study plan — into repeatable steps with the tools we sell.',
              },
              {
                icon: ShieldCheck,
                t: 'Warranty you can see',
                d: 'Every plan shows its duration, account type and warranty before you pay. If it stops working inside the warranty, message us on WhatsApp.',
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

        {/* 3. Find your plan in 3 minutes — Futurepedia "Personal AI Plan in 3 Minutes" pattern, no signup */}
        <section aria-labelledby="home-plan-3min" className="space-y-4">
          <SectionHeader
            id="home-plan-3min"
            title="Find your plan in 3 minutes"
            subtitle="No account, no form — four quick steps and you know what to order."
          />
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 list-none p-0 m-0">
            {[
              { t: 'Pick your tool', d: 'ChatGPT, Claude, Canva, CapCut, Netflix — or search by name above.' },
              { t: 'Compare plans', d: 'Check duration, account type and warranty side by side, all in PKR.' },
              { t: 'Pay on WhatsApp', d: 'JazzCash, EasyPaisa, SadaPay, bank transfer or Binance Pay.' },
              { t: 'Get access', d: 'We deliver on WhatsApp, usually within 15 minutes after payment.' },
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
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs md:text-sm text-text-secondary list-none p-0 m-0">
            {[
              'Fixed PKR price — no card fees, no dollar surprise',
              'Warranty written on every plan before you pay',
              'Delivery on WhatsApp, 6 AM to 2 AM PKT',
              'Help choosing, in plain words, before you order',
            ].map((b) => (
              <li key={b} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 4. Browse Tools — the AI Directory */}
        <section id="ai-directory" aria-labelledby="home-directory" className="space-y-8 scroll-mt-20">
          <SectionHeader
            id="home-directory"
            title="Browse AI tools"
            subtitle="88 brands, 241 plans. Every brand is one listing — all of its plans live on that one page."
            href="/categories/"
            hrefLabel="All categories"
          />

          {/* 4a. Trending — validator expects section id home-brands */}
          <section aria-labelledby="home-brands" className="space-y-3">
            <h3 id="home-brands" className="font-bold text-base md:text-lg text-text">Trending now</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {trendingBrands.map((b) => (
                <BrandCard key={b.slug} brand={b} priority />
              ))}
            </div>
          </section>

          {/* 4b. Popular plans — validator expects section id home-popular */}
          <section aria-labelledby="home-popular" className="space-y-3">
            <h3 id="home-popular" className="font-bold text-base md:text-lg text-text">Most requested plans</h3>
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
            <p className="text-xs text-text-tertiary">
              *USD is approximate, at $1 = Rs. {SITE.pkrPerUsd}. All orders are billed in fixed PKR.
            </p>
          </section>

          {/* 4c. New in */}
          <div className="space-y-3">
            <h3 className="font-bold text-base md:text-lg text-text">New in</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {newBrands.map((b) => (
                <BrandCard key={b.slug} brand={b} />
              ))}
            </div>
          </div>

          {/* 4d. Full directory, grouped by category — descriptions stay as-is for now (Phase 2) */}
          <div className="space-y-6">
            {groups.map((group) => (
              <div key={group.slug} className="space-y-3">
                <h3 className="font-bold text-base md:text-lg text-text">
                  <Link href={group.href} className="hover:text-accent transition-colors">
                    {group.title}
                  </Link>{' '}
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
        </section>

        {/* 5. Browse by category */}
        <section aria-labelledby="home-categories" className="space-y-4 scroll-mt-20">
          <SectionHeader
            id="home-categories"
            title="Browse by category"
            subtitle={`${groups.length} categories, every plan priced in PKR`}
            href="/categories/"
            hrefLabel="All categories"
          />
          <HomeCategoryGrid groups={groups} />
        </section>

        {/* 6. Tool comparison */}
        <section aria-labelledby="home-compare" className="space-y-4">
          <SectionHeader
            id="home-compare"
            title="Compare tools before you buy"
            subtitle="Same job, different tools — see the plans and PKR prices side by side."
            href="/compare/"
            hrefLabel="All comparisons"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {comparisonItems.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="group p-4 sm:p-5 rounded-2xl border border-separator bg-bg-card hover:border-accent hover:shadow-card transition-all"
              >
                <span
                  className="w-10 h-10 rounded-xl bg-accent-soft text-accent flex items-center justify-center mb-3"
                  aria-hidden="true"
                >
                  <Scale className="w-5 h-5" />
                </span>
                <h3 className="font-bold text-sm md:text-base text-text group-hover:text-accent leading-snug transition-colors">
                  {c.title}
                </h3>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent mt-2">
                  Compare plans
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 7. Workflow */}
        <section id="workflow" aria-labelledby="home-workflow" className="space-y-4 scroll-mt-20">
          <SectionHeader
            id="home-workflow"
            title="Workflows that use the tools we sell"
            subtitle="Pick a job, follow the steps, and every tool in it is one we actually sell."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {WORKFLOWS.map((w) => (
              <article
                key={w.title}
                className="p-4 sm:p-5 rounded-2xl border border-separator bg-bg-card flex flex-col gap-3"
              >
                <div>
                  <h3 className="font-bold text-sm md:text-base text-text">{w.title}</h3>
                  <p className="text-xs md:text-sm text-text-secondary leading-relaxed mt-1">{w.blurb}</p>
                </div>
                <ol className="space-y-2 list-none p-0 m-0 mt-auto">
                  {w.steps.map((s, i) => {
                    const href = brandHrefBySlug.get(s.tool);
                    return (
                      <li key={s.tool} className="flex items-start gap-2.5 text-xs md:text-sm m-0">
                        <span
                          className="w-6 h-6 rounded-full bg-accent-soft text-accent text-xs font-bold flex items-center justify-center flex-shrink-0"
                          aria-hidden="true"
                        >
                          {i + 1}
                        </span>
                        <span className="text-text-secondary leading-snug">
                          {href ? (
                            <Link href={href} className="font-semibold text-text hover:text-accent">
                              {groups
                                .flatMap((g) => g.brands)
                                .find((b) => b.slug === s.tool)?.displayName || s.tool}
                            </Link>
                          ) : (
                            <strong className="text-text">{s.tool}</strong>
                          )}{' '}
                          — {s.what}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </article>
            ))}
          </div>
        </section>

        {/* 8. For Business */}
        <section id="for-business" aria-labelledby="home-business" className="space-y-4 scroll-mt-20">
          <SectionHeader
            id="home-business"
            title="For business: one order for the whole team"
            subtitle="No signup, no dashboard to learn — order seats for your team on WhatsApp."
          />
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
                </Link>
              </div>
            </div>
            <div className="lg:col-span-2 p-4 sm:p-5 rounded-2xl border border-separator bg-accent-soft/60 space-y-2">
              <h3 className="font-bold text-sm md:text-base text-text">How a team order works</h3>
              <ol className="space-y-1.5 text-xs md:text-sm text-text-secondary list-none p-0 m-0">
                <li className="flex gap-2"><span className="font-bold text-accent">1.</span><span>Message the tools and seat count on WhatsApp.</span></li>
                <li className="flex gap-2"><span className="font-bold text-accent">2.</span><span>Support confirms the total in PKR and the warranty per seat.</span></li>
                <li className="flex gap-2"><span className="font-bold text-accent">3.</span><span>Pay locally and share the screenshot.</span></li>
                <li className="flex gap-2"><span className="font-bold text-accent">4.</span><span>Access is delivered seat by seat on WhatsApp.</span></li>
              </ol>
            </div>
          </div>
        </section>

        {/* 9. What's New */}
        <section id="whats-new" aria-labelledby="home-whats-new" className="space-y-4 scroll-mt-20">
          <SectionHeader
            id="home-whats-new"
            title="What's new"
            subtitle="AI news that matters in Pakistan, plus our latest buying guides."
            href="/ai-news/"
            hrefLabel="All AI news"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="rounded-2xl border border-separator bg-bg-card p-4 sm:p-5">
              <h3 className="mb-3 pb-3 border-b border-separator/60">
                <Link
                  href="/ai-news/"
                  className="group inline-flex items-center gap-2.5 font-bold text-sm md:text-base text-text hover:text-accent transition-colors"
                >
                  <span
                    className="w-8 h-8 rounded-xl bg-accent-soft text-accent group-hover:bg-accent group-hover:text-accent-on flex items-center justify-center flex-shrink-0 transition-colors"
                    aria-hidden="true"
                  >
                    <Newspaper className="w-4 h-4" />
                  </span>
                  <span>AI news for Pakistan</span>
                </Link>
              </h3>
              <ul className="space-y-3 list-none p-0 m-0">
                {newsItems.map((n) => (
                  <li key={n.href} className="m-0 p-0">
                    <Link
                      href={n.href}
                      className="block text-sm font-medium text-text hover:text-accent leading-snug line-clamp-2 transition-colors"
                    >
                      {n.title}
                    </Link>
                    <p className="text-xs text-text-tertiary mt-0.5">{n.meta}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-separator bg-bg-card p-4 sm:p-5">
              <h3 className="mb-3 pb-3 border-b border-separator/60">
                <Link
                  href="/blog/"
                  className="group inline-flex items-center gap-2.5 font-bold text-sm md:text-base text-text hover:text-accent transition-colors"
                >
                  <span
                    className="w-8 h-8 rounded-xl bg-accent-soft text-accent group-hover:bg-accent group-hover:text-accent-on flex items-center justify-center flex-shrink-0 transition-colors"
                    aria-hidden="true"
                  >
                    <BookOpen className="w-4 h-4" />
                  </span>
                  <span>Buying guides</span>
                </Link>
              </h3>
              <ul className="space-y-3 list-none p-0 m-0">
                {guideItems.map((g) => (
                  <li key={g.href} className="m-0 p-0">
                    <Link
                      href={g.href}
                      className="block text-sm font-medium text-text hover:text-accent leading-snug line-clamp-2 transition-colors"
                    >
                      {g.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-4 pt-3 border-t border-separator/60">
                <Link
                  href="/blog/"
                  className="group inline-flex items-center justify-between w-full px-3.5 py-2 rounded-xl border border-accent/25 bg-accent-soft/70 hover:bg-accent text-accent hover:text-accent-on text-xs md:text-sm font-semibold shadow-subtle transition-all min-h-[40px]"
                >
                  <span>All guides</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 10. Learn */}
        <section id="learn" aria-labelledby="home-learn" className="space-y-4 scroll-mt-20">
          <SectionHeader
            id="home-learn"
            title="Learn AI, coding and more"
            subtitle="Practical topics for students and freelancers. Price is confirmed on WhatsApp — no review section yet."
            href="/blog/"
            hrefLabel="Free buying guides"
          />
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
        </section>

        {/* 11. FAQ */}
        <section aria-labelledby="faq-heading" className="space-y-4">
          <SectionHeader
            id="faq-heading"
            title="Frequently asked questions"
            subtitle="Everything you need to know before you order"
          />
          <Faq items={homeFaqs} hideHeading={true} />
        </section>

        {/* 12. Final call to action */}
        <section aria-labelledby="home-cta" className="rounded-2xl border border-separator bg-accent-soft/60 p-6 sm:p-8 text-center space-y-3">
          <h2 id="home-cta" className="text-h2-sm md:text-h2 font-bold text-text">
            Ready to order? Message us on WhatsApp.
          </h2>
          <p className="text-sm md:text-base text-text-secondary leading-relaxed max-w-measure mx-auto">
            Tell us the tool and the plan. We confirm the PKR price and warranty first — you only pay after that.
          </p>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] text-white px-6 py-3.5 rounded-xl font-bold text-sm shadow-card hover:opacity-95 transition-all inline-flex items-center min-h-[48px]"
          >
            <WhatsAppIcon className="w-4 h-4 mr-2" />
            Chat on WhatsApp
          </a>
        </section>
      </div>
    </>
  );
}
