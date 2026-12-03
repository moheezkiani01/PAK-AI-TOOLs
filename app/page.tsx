import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Clock, CreditCard } from 'lucide-react';
import { getProducts, getSitePages, getBlogPosts, getComparisons } from '@/lib/data';
import { PlanRow } from '@/components/PlanRow';
import { Faq } from '@/components/Faq';
import { HeroSearch } from '@/components/HeroSearch';
import { WhatsAppIcon } from '@/components/WhatsAppFab';
import { HomeCategoryGrid } from '@/components/HomeCategoryGrid';
import { BrandMarquee } from '@/components/BrandMarquee';
import { HomeResourceLists } from '@/components/HomeResourceLists';
import { JsonLd } from '@/components/JsonLd';
import { buildWhatsAppLink, getGeneralWhatsAppMessage } from '@/lib/whatsapp';
import { SITE } from '@/lib/site.config';
import { baseOg } from '@/lib/seo';
import {
  getBrandGridData,
  getMarqueeBrands,
  getLastPriceUpdate,
  getCategoryListJsonLd,
} from '@/lib/brand-grid';
import { getPublishedAINewsPosts } from '@/lib/ai-news';
import { getFaqSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Cheap AI Tools & Subscriptions in Pakistan | PakAITools',
  description:
    'Buy cheap AI tools in Pakistan: ChatGPT, Claude, Canva Pro, Gemini, CapCut & Netflix at fixed PKR prices. Pay via JazzCash, EasyPaisa or SadaPay.',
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
      'Buy cheap AI tools in Pakistan: ChatGPT, Claude, Canva Pro, Gemini, CapCut & Netflix at fixed PKR prices. Pay via JazzCash, EasyPaisa or SadaPay.',
    url: 'https://pakaitools.store/',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cheap AI Tools & Subscriptions in Pakistan | PakAITools',
    description:
      'Buy cheap AI tools in Pakistan: ChatGPT, Claude, Canva Pro, Gemini, CapCut & Netflix at fixed PKR prices. Pay via JazzCash, EasyPaisa or SadaPay.',
    images: ['https://pakaitools.store/og-default.png'],
  },
};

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
  // Short, answer-first intro (about 40 words): what we sell, where, how you pay, what you see before ordering.
  const answerText =
    'PakAITools sells AI tools and digital subscriptions in Pakistan at fixed PKR prices. Pay locally with JazzCash, EasyPaisa or SadaPay, with no international card needed. Every plan shows its duration, account type and warranty before you order.';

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
  const marqueeBrands = getMarqueeBrands(groups);
  const priceUpdate = getLastPriceUpdate();
  const homeFaqJsonLd = getFaqSchema(homeFaqs);

  const homeGraph = {
    '@context': 'https://schema.org',
    '@graph': [getCategoryListJsonLd(groups), ...(homeFaqJsonLd ? [homeFaqJsonLd] : [])],
  };

  return (
    <>
      <JsonLd data={homeGraph} />

      <div className="space-y-10 md:space-y-12">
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
              href="/price-list/"
              className="bg-accent text-accent-on px-6 py-3.5 rounded-xl font-bold text-sm shadow-card hover:opacity-95 transition-all hover:-translate-y-0.5 active:translate-y-0 min-h-[48px] flex items-center"
            >
              <span>Browse Full Price List</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
            <a
              href={buildWhatsAppLink(getGeneralWhatsAppMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] text-white px-5 py-3.5 rounded-xl font-bold text-sm shadow-xs hover:opacity-95 transition-all hover:-translate-y-0.5 active:translate-y-0 min-h-[48px] flex items-center"
            >
              <WhatsAppIcon className="w-4 h-4 mr-2" />
              Ask on WhatsApp
            </a>
          </div>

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
          </ul>

          <p className="text-xs text-text-tertiary pt-1">
            Prices updated{' '}
            <time dateTime={priceUpdate.dateIso} className="font-semibold text-text-secondary">
              {priceUpdate.dateDisplay}
            </time>
            . PakAITools is an independent reseller, not affiliated with the brand owners.
          </p>
        </section>

        {/* 2. Popular brands: one auto-scrolling line, pauses on hover/focus */}
        <section aria-labelledby="home-brands" className="space-y-4">
          <SectionHeader
            id="home-brands"
            title="Popular brands"
            subtitle="Top brands in one scrolling line. Hover to pause, tap to open."
            href="/categories/"
            hrefLabel="All categories"
          />
          <BrandMarquee brands={marqueeBrands} />
        </section>

        {/* 3. Best sellers */}
        <section aria-labelledby="home-popular" className="space-y-4">
          <SectionHeader
            id="home-popular"
            title="Popular subscriptions in Pakistan"
            subtitle="Most requested plans, with duration and warranty shown upfront"
            href="/price-list/"
            hrefLabel="Full price list"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {popularPlans.map((p, i) => (
              // Plans 5-6 only show on large screens (2 rows x 3); phones/tablets see 4 balanced cards.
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

        {/* 4. Categories: 15 tiles, every brand lives one click deeper */}
        <section aria-labelledby="home-categories" className="space-y-4">
          <SectionHeader
            id="home-categories"
            title="Browse by category"
            subtitle={`${groups.length} categories, every plan priced in PKR`}
            href="/categories/"
            hrefLabel="All categories"
          />
          <HomeCategoryGrid groups={groups} />
        </section>

        {/* 5. How ordering works */}
        <section aria-labelledby="how-it-works-heading" className="space-y-4">
          <SectionHeader
            id="how-it-works-heading"
            title="How ordering works"
            subtitle={`Pay locally in PKR with ${SITE.paymentMethodsText}. No international card needed.`}
          />
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 list-none p-0 m-0">
            {[
              { t: 'Choose your plan', d: 'Compare duration, account type and warranty in PKR.' },
              { t: 'Pay locally', d: 'JazzCash, EasyPaisa, SadaPay, NayaPay, Raast or UBL transfer.' },
              {
                t: 'Send proof on WhatsApp',
                d: `Share your screenshot and plan name with ${SITE.whatsappDisplay}.`,
              },
              {
                t: 'Receive access',
                d: 'We deliver on WhatsApp after verification, 6 AM to 2 AM PKT.',
              },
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
        </section>

        {/* 6. Comparisons, guides and news as light link lists */}
        <section aria-labelledby="home-resources" className="space-y-4">
          <SectionHeader
            id="home-resources"
            title="Compare, learn and stay updated"
            subtitle="Plan comparisons, buying guides and AI news that matters in Pakistan"
          />
          <HomeResourceLists comparisons={comparisonItems} guides={guideItems} news={newsItems} />
        </section>

        {/* 7. FAQ */}
        <section aria-labelledby="faq-heading" className="space-y-4">
          <SectionHeader
            id="faq-heading"
            title="Frequently asked questions"
            subtitle="Everything you need to know before you order"
          />
          <Faq items={homeFaqs} hideHeading={true} />
        </section>
      </div>
    </>
  );
}
