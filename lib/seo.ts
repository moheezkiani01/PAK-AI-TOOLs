import type { Metadata } from 'next';
import { SITE, SITE_URL } from './site.config';

/**
 * Shared Open Graph base configuration.
 */
export const baseOg = {
  type: 'website' as const,
  siteName: SITE.name,
  locale: 'en_PK',
  images: [
    {
      url: `${SITE_URL}/og-default.png`,
      width: 1200,
      height: 630,
      alt: 'PakAITools: AI tools and subscriptions in Pakistan, priced in PKR',
    },
  ],
};

const TRAILING_STOP_WORDS = /\s+(?:and|or|in|for|with|the|at|to|a|an|of|–|-|&)$/i;

/**
 * Optimizes page title so full title (with " | PakAITools" if it fits) is <= 60 characters.
 * 1. If clean + " | PakAITools" <= 60 chars, return clean (Next.js layout template appends suffix).
 * 2. If clean + " | PakAITools" > 60 chars, apply smart replacements.
 * 3. If clean <= 60 chars, drop the " | PakAITools" suffix (return { absolute: clean }) instead of losing words/price.
 * 4. If still > 60 chars, truncate at a natural word boundary without cutting mid-phrase.
 */
export function optimizeSeoTitle(rawTitle: string): string | { absolute: string } {
  let clean = (rawTitle || '').replace(/\s*\|\s*PakAITools\s*$/i, '').trim();
  const suffix = ' | PakAITools';

  // If already fits with suffix, return string so Next.js template adds " | PakAITools"
  if (clean.length + suffix.length <= 60) {
    return clean;
  }

  // 1. Drop trailing parenthetical e.g. "(Warranty)"
  if (/\s*\([^)]+\)\s*$/.test(clean)) {
    const withoutParen = clean.replace(/\s*\([^)]+\)\s*$/, '').trim();
    if (withoutParen.length + suffix.length <= 60) {
      return withoutParen;
    }
    clean = withoutParen;
  }

  // 2. Phrase replacements
  if (clean.includes(' Price in Pakistan – Plans in PKR')) {
    clean = clean.replace(' Price in Pakistan – Plans in PKR', ' Price in Pakistan').trim();
    if (clean.length + suffix.length <= 60) {
      return clean;
    }
  }

  if (clean.includes('– All Plans (PKR)')) {
    clean = clean.replace('– All Plans (PKR)', '– All Plans').trim();
    if (clean.length + suffix.length <= 60) {
      return clean;
    }
  }

  if (clean.includes(' Price in Pakistan – All Plans')) {
    clean = clean.replace(' Price in Pakistan – All Plans', ' Price in Pakistan').trim();
    if (clean.length + suffix.length <= 60) {
      return clean;
    }
  }

  // 3. Drop suffix for titles up to 60 chars instead of losing words/price
  if (clean.length <= 60) {
    return { absolute: clean };
  }

  // 4. Hard truncate at word boundary without cutting mid-phrase
  let truncated = clean.slice(0, 60);
  const lastSpace = truncated.lastIndexOf(' ');
  if (lastSpace > 30) {
    truncated = truncated.slice(0, lastSpace);
  }
  truncated = truncated.replace(/[\s\-_–—,:;]+$/, '').trim();
  while (TRAILING_STOP_WORDS.test(truncated)) {
    truncated = truncated.replace(TRAILING_STOP_WORDS, '').trim();
  }
  return { absolute: truncated };
}

export function getSeoTitleString(title: string | { absolute: string }): string {
  return typeof title === 'string' ? title : title.absolute;
}

export interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  image?: {
    url: string;
    width?: number;
    height?: number;
    alt?: string;
  };
  type?: 'website' | 'article';
}

/**
 * Generates complete, uniform metadata across all page templates.
 * Guarantees title, meta description, canonical, complete OpenGraph and Twitter cards.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  image,
  type = 'website',
}: PageMetadataInput): Metadata {
  const cleanTitle = optimizeSeoTitle(title);
  const titleStr = getSeoTitleString(cleanTitle);
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath.endsWith('/') ? normalizedPath : `${normalizedPath}/`}`;

  const ogImage = image
    ? {
        url: image.url.startsWith('http')
          ? image.url
          : `${SITE_URL}${image.url.startsWith('/') ? '' : '/'}${image.url}`,
        width: image.width || 1200,
        height: image.height || 630,
        alt: image.alt || titleStr,
      }
    : {
        url: `${SITE_URL}/og-default.png`,
        width: 1200,
        height: 630,
        alt: 'PakAITools: AI tools and subscriptions in Pakistan, priced in PKR',
      };

  return {
    title: cleanTitle,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: { 'en-PK': canonicalUrl, 'x-default': canonicalUrl },
    },
    openGraph: {
      title: titleStr,
      description,
      url: canonicalUrl,
      siteName: SITE.name,
      locale: 'en_PK',
      type,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: titleStr,
      description,
      images: [ogImage.url],
    },
  };
}
