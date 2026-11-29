import fs from 'node:fs';
import path from 'node:path';
import { SITE, SITE_URL } from './site.config';
import type { Product, CategoryHub, BrandHub, BlogPost } from './types';
import type { AINewsPost } from './ai-news';
import { getBrandBySlug, getCategoryBySlug } from './data';

export function getOrganizationSchema() {
  return {
    '@type': ['Organization', 'OnlineStore'],
    '@id': `${SITE_URL}/#organization`,
    name: SITE.name,
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/logo-512.png`,
      width: 512,
      height: 512,
    },
    description: 'Independent Pakistani store for AI tools and digital subscriptions priced in PKR.',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'PK',
    },
    email: 'support@pakaitools.store',
    telephone: '+92-321-9305619',
    founder: {
      '@type': 'Person',
      '@id': `${SITE_URL}/about/#founder`,
      name: SITE.founder,
      url: `${SITE_URL}/about/`,
    },
    areaServed: 'PK',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+92-321-9305619',
      contactType: 'customer support',
      email: 'support@pakaitools.store',
      areaServed: 'PK',
      availableLanguage: ['English', 'Urdu'],
    },
  };
}

export function getWebSiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE.name,
    alternateName: 'Pak AI Tools',
    inLanguage: 'en-PK',
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
  };
}

/**
 * Site-wide schema containing Organization and WebSite in a single @graph with @context.
 * Placed in layout <head> so every page has Organization and WebSite.
 */
export function getSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      getOrganizationSchema(),
      getWebSiteSchema(),
    ],
  };
}

export function wrapInGraph(nodes: any[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes.filter(Boolean),
  };
}

export function getBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
}

export function getBreadcrumbGraphSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@graph': [getBreadcrumbSchema(items)],
  };
}

export function getFaqSchema(faqs: Array<{ question: string; answer: string }>) {
  if (!faqs || faqs.length === 0) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: (f.answer || '').replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1'),
      },
    })),
  };
}

export function parseWarrantyDays(warranty?: string): number | null {
  if (!warranty) return null;
  const lower = warranty.toLowerCase();
  if (lower.includes('no warranty')) return null;
  const dayMatch = lower.match(/(\d+)\s*-?\s*day/);
  if (dayMatch) return parseInt(dayMatch[1], 10);
  const monthMatch = lower.match(/(\d+)\s*-?\s*month/);
  if (monthMatch) return parseInt(monthMatch[1], 10) * 30;
  if (lower.includes('1-month') || lower.includes('1 month')) return 30;
  const yearMatch = lower.match(/(\d+)\s*-?\s*year/);
  if (yearMatch) return parseInt(yearMatch[1], 10) * 365;
  if (lower.includes('1-year') || lower.includes('1 year')) return 365;
  return null;
}

export function getProductSchema(
  product: Product,
  breadcrumbs: Array<{ name: string; url: string }>,
  _brandLogo?: string | null,
  faqPageNode?: any
) {
  const graph: any[] = [];
  const canonicalUrl = `${SITE_URL}/product/${product.slug}/`;

  // Use brand display name and category display name
  const brandObj = getBrandBySlug(product.brandSlug);
  const categoryObj = getCategoryBySlug(product.categorySlug);

  let brandName = brandObj?.displayName || product.brandSlug;
  if (product.brandSlug === 'canva') {
    brandName = 'Canva';
  }
  const categoryName = categoryObj?.name || product.categorySlug;

  const ogPngPath = path.join(process.cwd(), 'public', 'og', `${product.slug}.png`);
  const hasCustomOg = fs.existsSync(ogPngPath);
  const productImage = hasCustomOg
    ? `${SITE_URL}/og/${product.slug}.png`
    : `${SITE_URL}/og-default.png`;

  // Stable priceValidUntil from reviewed date + 90 days
  const priceValidUntil = SITE.priceValidUntil;

  // Requirement: Omit the Product node on quote-only plans.
  if (typeof product.price === 'number' && product.price > 0) {
    const productNode: any = {
      '@type': 'Product',
      '@id': `${canonicalUrl}#product`,
      name: product.name,
      description: product.answer,
      image: [productImage],
      sku: product.slug,
      brand: {
        '@type': 'Brand',
        name: brandName,
      },
      category: categoryName,
      url: canonicalUrl,
      offers: {
        '@type': 'Offer',
        url: canonicalUrl,
        priceCurrency: 'PKR',
        price: product.price.toString(),
        priceValidUntil: priceValidUntil,
        availability: 'https://schema.org/InStock',
        itemCondition: 'https://schema.org/NewCondition',
        seller: {
          '@id': `${SITE_URL}/#organization`,
        },
      },
    };
    graph.push(productNode);
  }

  graph.push(getBreadcrumbSchema(breadcrumbs));

  if (faqPageNode) {
    graph.push(faqPageNode);
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function getCollectionSchema(
  title: string,
  url: string,
  breadcrumbs: Array<{ name: string; url: string }>,
  faqs?: Array<{ question: string; answer: string }>,
  items?: Array<{ name: string; url: string }>,
  faqPageNode?: any
) {
  const canonical = `${SITE_URL}${url}`;
  const graph: any[] = [
    {
      '@type': 'CollectionPage',
      '@id': canonical,
      url: canonical,
      name: title,
      isPartOf: {
        '@id': `${SITE_URL}/#website`,
      },
    },
    getBreadcrumbSchema(breadcrumbs),
  ];

  if (items && items.length > 0) {
    graph.push({
      '@type': 'ItemList',
      itemListElement: items.map((it, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: it.name,
        url: it.url.startsWith('http') ? it.url : `${SITE_URL}${it.url}`,
      })),
    });
  }

  if (faqPageNode) {
    graph.push(faqPageNode);
  } else if (faqs && faqs.length > 0) {
    const faqSchema = getFaqSchema(faqs);
    if (faqSchema) graph.push(faqSchema);
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function getAboutSchema(breadcrumbs: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        name: 'About PakAITools',
        url: `${SITE_URL}/about/`,
        isPartOf: {
          '@id': `${SITE_URL}/#website`,
        },
        mainEntity: {
          '@type': 'Person',
          '@id': `${SITE_URL}/about/#founder`,
          name: SITE.founder,
          jobTitle: 'Founder',
          url: `${SITE_URL}/about/`,
        },
      },
      getBreadcrumbSchema(breadcrumbs),
    ],
  };
}

export function getContactSchema(breadcrumbs: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ContactPage',
        name: 'Contact PakAITools',
        url: `${SITE_URL}/contact/`,
        isPartOf: {
          '@id': `${SITE_URL}/#website`,
        },
      },
      getBreadcrumbSchema(breadcrumbs),
    ],
  };
}

export function getNewsArticleSchema(
  post: AINewsPost,
  breadcrumbs: Array<{ name: string; url: string }>
) {
  const canonicalUrl = `${SITE_URL}/ai-news/${post.slug}/`;
  const imageUrl = post.image.src.startsWith('http')
    ? post.image.src
    : `${SITE_URL}${post.image.src.startsWith('/') ? '' : '/'}${post.image.src}`;

  const articleNode: any = {
    '@type': 'NewsArticle',
    '@id': `${canonicalUrl}#article`,
    headline: post.title,
    description: post.description,
    image: [imageUrl],
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    author: {
      '@type': 'Person',
      '@id': `${SITE_URL}/about/#founder`,
      name: post.author.name,
      url: `${SITE_URL}/about/`,
    },
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    isPartOf: {
      '@id': `${SITE_URL}/#website`,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
  };

  const graph: any[] = [
    articleNode,
    getBreadcrumbSchema(breadcrumbs),
  ];

  if (post.faq && post.faq.length > 0) {
    const faqSchema = getFaqSchema(
      post.faq.map((f) => ({ question: f.q, answer: f.a }))
    );
    if (faqSchema) graph.push(faqSchema);
  }

  return wrapInGraph(graph);
}

export function getAINewsHubSchema(
  posts: AINewsPost[],
  breadcrumbs: Array<{ name: string; url: string }>,
  pageNumber: number = 1
) {
  const canonicalUrl =
    pageNumber === 1
      ? `${SITE_URL}/ai-news/`
      : `${SITE_URL}/ai-news/page/${pageNumber}/`;

  const collectionNode: any = {
    '@type': 'CollectionPage',
    '@id': canonicalUrl,
    url: canonicalUrl,
    name:
      pageNumber === 1
        ? 'AI News for Pakistan | PakAITools'
        : `AI News for Pakistan - Page ${pageNumber} | PakAITools`,
    description:
      'Verified AI news, price shifts, and local impact for Pakistani freelancers, businesses, and developers.',
    isPartOf: {
      '@id': `${SITE_URL}/#website`,
    },
  };

  const graph: any[] = [
    collectionNode,
    getBreadcrumbSchema(breadcrumbs),
  ];

  if (posts.length > 0) {
    const itemListNode = {
      '@type': 'ItemList',
      itemListElement: posts.map((post, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `${SITE_URL}/ai-news/${post.slug}/`,
        name: post.title,
      })),
    };
    graph.push(itemListNode);
  }

  return wrapInGraph(graph);
}
