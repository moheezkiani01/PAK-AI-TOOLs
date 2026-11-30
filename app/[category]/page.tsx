import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  getCategories,
  getCategoryBySlug,
  getCategoryHub,
  getBrandsByCategory,
  getProductsByCategory,
  getCategoryCounts,
  getRelatedComparisons,
} from '@/lib/data';
import { BrandCard } from '@/components/BrandCard';
import { BrandGrid } from '@/components/BrandGrid';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Faq } from '@/components/Faq';
import { PackFaq } from '@/components/PackFaq';
import { JsonLd } from '@/components/JsonLd';
import { getCollectionSchema } from '@/lib/schema';
import { getFaqByCategorySlug } from '@/lib/faq';
import { renderMarkdown } from '@/lib/markdown';
import { ShieldCheck, BookOpen, ArrowRight } from 'lucide-react';
import { SITE } from '@/lib/site.config';
import { buildWhatsAppLink, getCategoryWhatsAppMessage } from '@/lib/whatsapp';
import { baseOg, optimizeSeoTitle } from '@/lib/seo';
import { pluralize } from '@/lib/format';

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  const categories = getCategories();
  return categories.map((c) => ({
    category: c.slug,
  }));
}

const CATEGORY_SHORT_TITLES: Record<string, string> = {
  'productivity-software': 'Business Software',
  'antivirus': 'Antivirus',
  'antidetect-proxies': 'Antidetect & Proxy',
  'ai-video-image': 'AI Video & Image Tools',
  'education': 'Online Learning',
  'ai-chatbots': 'AI Chatbot',
  'ai-voice-audio': 'AI Voice & Audio',
  'design-creative': 'Design & Creative',
  'video-editing': 'Video Editing',
  'developer-tools': 'Developer Tools',
  'cloud-storage': 'Cloud Storage',
  'streaming': 'Streaming',
  'ai-apis': 'AI APIs',
  'vpn-privacy': 'VPN & Privacy',
  'esim': 'Travel eSIM',
};

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category: catSlug } = await params;
  const hub = getCategoryHub(catSlug);
  const cat = getCategoryBySlug(catSlug);

  if (!cat) return {};

  const shortName = CATEGORY_SHORT_TITLES[cat.slug] || cat.name;
  const rawTitle = `${shortName} Price in Pakistan`;
  const cleanTitle = optimizeSeoTitle(rawTitle);
  const titleStr = typeof cleanTitle === 'string' ? cleanTitle : cleanTitle.absolute;
  const description = hub?.metaDesc || `Compare ${cat.name} plans in Pakistan. Local PKR payment, warranty per plan, WhatsApp support.`;
  const canonicalUrl = `https://pakaitools.store/${cat.slug}/`;

  return {
    title: cleanTitle,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: { 'en-PK': canonicalUrl, 'x-default': canonicalUrl },
    },
    openGraph: {
      ...baseOg,
      title: titleStr,
      description,
      url: canonicalUrl,
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: catSlug } = await params;
  const category = getCategoryBySlug(catSlug);
  const hub = getCategoryHub(catSlug);

  if (!category) {
    notFound();
  }

  const counts = getCategoryCounts(catSlug);
  const brands = getBrandsByCategory(catSlug);
  const products = getProductsByCategory(catSlug);
  const relatedComparisons = getRelatedComparisons(catSlug);

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: category.name, url: `/${category.slug}/` },
  ];

  const faqCategory = getFaqByCategorySlug(catSlug);
  const faqPageNode = faqCategory
    ? faqCategory.jsonld['@graph'].find((n: any) => n['@type'] === 'FAQPage')
    : undefined;

  // B8 Content Uniqueness: Check if category has verified unique FAQs (hide templated generic FAQs)
  const isTemplatedFaq = !hub?.faqs || hub.faqs.some((f) => f.question.startsWith('What is the price of '));
  const uniqueFaqs = isTemplatedFaq ? undefined : hub.faqs;

  const brandItems = brands.map((b) => ({
    name: b.displayName,
    url: b.isMultiPlan ? `/${category.slug}/${b.slug}/` : (b.productUrl || `/product/${b.productSlug || b.slug}/`),
  }));

  const schema = getCollectionSchema(
    hub?.h1 || `${category.name} Price in Pakistan`,
    `/${category.slug}/`,
    breadcrumbs,
    uniqueFaqs,
    brandItems,
    faqPageNode
  );

  const brandsWithPrices = brands.map((brand) => {
    const brandProducts = products.filter(
      (p) => p.brandSlug === brand.slug || p.slug === brand.productSlug
    );
    const prices = brandProducts
      .map((p) => p.price)
      .filter((pr): pr is number => pr !== null && typeof pr === 'number');
    const minPrice = prices.length > 0 ? Math.min(...prices) : null;
    const fullName = (brand.productSlug ? brandProducts.find((p) => p.slug === brand.productSlug)?.name : null) || brand.displayName;
    return {
      ...brand,
      name: fullName,
      minPrice,
    };
  });

  return (
    <div className="space-y-6 md:space-y-8 py-2">
      <JsonLd schema={schema} />
      <Breadcrumbs items={breadcrumbs} />

      {/* Header & Answer Paragraph */}
      <section className="space-y-3">
        <h1 className="text-h1-sm md:text-h1 font-black text-text">
          {hub?.h1 || `${category.name} Price in Pakistan`}
        </h1>
        <div className="p-4 md:p-5 rounded-2xl bg-accent-soft/40 border border-accent/20 space-y-3">
          <p className="text-sm md:text-base text-text leading-relaxed font-medium">
            {(hub?.answer ||
              `PakAITools lists ${pluralize(counts.brandCount, 'verified brand')} and ${pluralize(counts.planCount, 'plan')} in ${category.name} with fixed PKR pricing for Pakistan. Every plan includes guaranteed warranty coverage, no credit card required, and fast WhatsApp delivery for ready plans during business hours.`).replace(/\*\*/g, '')}
          </p>
          <div className="flex flex-wrap items-center gap-3 text-xs text-text-secondary pt-2 border-t border-accent/15">
            <span className="flex items-center">
              <ShieldCheck className="w-3.5 h-3.5 mr-1 text-accent" />
              Documented Warranty on Every Plan
            </span>
            <span>·</span>
            <span>Delivery: within 15 minutes after payment verification</span>
            <span>·</span>
            <span>Last updated: <time dateTime={products.map((p) => p.updatedAt).filter(Boolean).sort().reverse()[0] || '2026-11-22'}>{products.map((p) => p.updatedAt).filter(Boolean).sort().reverse()[0] || '2026-11-22'}</time></span>
          </div>
        </div>
      </section>

      {/* Brand Grid (Equal-size cards) */}
      <section aria-labelledby="brands-grid-heading" className="space-y-3">
        <h2 id="brands-grid-heading" className="text-h2-sm md:text-h2 font-bold text-text">
          Brands in {category.name}
        </h2>
        <BrandGrid brands={brandsWithPrices} />
      </section>

      {/* Rich Markdown Content if available (without duplicate Brand grid) */}
      {hub?.contentMarkdown && (
        <section className="rounded-2xl border border-separator bg-bg-card p-6 md:p-8 space-y-3">
          <div
            className="catalogue-content space-y-4 text-text-secondary text-sm md:text-base leading-relaxed"
            dangerouslySetInnerHTML={{ __html: renderMarkdown(hub.contentMarkdown) }}
          />
        </section>
      )}

      {/* Related Category Guide Link */}
      <section className="p-5 rounded-2xl border border-accent/30 bg-accent-soft/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-accent text-accent-on flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-text text-sm md:text-base">
              Need help deciding? Read the {category.name} Buying Guide
            </h3>
            <p className="text-xs text-text-secondary">
              Compare features, device limits, and see which plan fits your budget.
            </p>
          </div>
        </div>
        <Link
          href={`/blog/${category.slug}-price-guide-pakistan/`}
          className="bg-accent text-accent-on px-4 py-2 rounded-xl font-bold text-xs shadow-xs hover:opacity-95 whitespace-nowrap min-h-[40px] flex items-center"
        >
          Read Buying Guide <ArrowRight className="w-3.5 h-3.5 ml-1" />
        </Link>
      </section>

      {/* Related Comparisons */}
      {relatedComparisons.length > 0 && (
        <section aria-labelledby="related-comparisons-heading" className="space-y-4">
          <div className="flex items-center justify-between border-b border-separator pb-2">
            <div>
              <h2 id="related-comparisons-heading" className="text-h2-sm md:text-h2 font-bold text-text">
                Compare {category.name} Alternatives
              </h2>
              <p className="text-xs md:text-sm text-text-secondary mt-0.5">
                Side-by-side plan comparisons with Pakistan pricing and feature verdicts
              </p>
            </div>
            <Link
              href="/compare/"
              className="text-xs md:text-sm font-semibold text-accent hover:underline flex items-center"
            >
              All Comparisons <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {relatedComparisons.map((comp) => (
              <Link
                key={comp.slug}
                href={`/compare/${comp.slug}/`}
                className="p-4 rounded-xl border border-separator bg-bg-card hover:border-accent hover:shadow-card transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-accent mb-1 block">
                    Comparison
                  </span>
                  <h3 className="font-bold text-sm md:text-base text-text mb-1 line-clamp-2">
                    {comp.rawTitle || comp.h1 || comp.seoTitle}
                  </h3>
                  {comp.verdict && (
                    <p className="text-xs text-text-secondary line-clamp-2">
                      {comp.verdict}
                    </p>
                  )}
                </div>
                <div className="mt-3 flex items-center text-xs font-semibold text-accent">
                  Read comparison <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* FAQs */}
      {faqCategory ? (
        <PackFaq
          title={`Frequently Asked Questions about ${faqCategory.label}`}
          faqs={faqCategory.faqs}
          lastReviewed="November 26, 2026"
        />
      ) : uniqueFaqs && uniqueFaqs.length > 0 ? (
        <Faq items={uniqueFaqs} />
      ) : null}

      {/* Trust Notice */}
      <div className="p-4 rounded-xl border border-separator bg-bg-subtle text-xs text-text-tertiary flex items-start space-x-2">
        <ShieldCheck className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
        <p>
          Trust Notice: PakAITools is an independent reseller and is not affiliated with, endorsed by, or officially partnered with any brand in {category.name}. All product names, logos, and brands are property of their respective owners. Have questions? WhatsApp Support:{' '}
          <a
            href={buildWhatsAppLink(getCategoryWhatsAppMessage(category.name, `https://pakaitools.store/${category.slug}/`))}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline font-semibold hover:opacity-80"
          >
            {SITE.whatsappDisplay}
          </a>.
        </p>
      </div>
    </div>
  );
}
