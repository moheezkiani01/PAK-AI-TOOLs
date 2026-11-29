import categoriesData from '@/data/categories.json';
import productsData from '@/data/products.json';
import hubsData from '@/data/hubs.json';
import mergedPlansData from '@/data/merged_plans.json';
import brandsData from '@/data/brands.json';
import sitePagesData from '@/data/site_pages.json';
import comparisonsData from '@/data/comparisons.json';
import blogsData from '@/data/blogs.json';
import newsData from '@/data/news.json';

import type {
  Category,
  Brand,
  Product,
  MergedPlan,
  CategoryHub,
  BrandHub,
  BlogPost,
  ComparisonItem,
  ComparisonHub,
  NewsArticle,
} from './types';

export function getCategories(): Category[] {
  return categoriesData as Category[];
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return (categoriesData as Category[]).find((c) => c.slug === slug);
}

export function getProducts(): Product[] {
  return productsData as Product[];
}

export function getProductBySlug(slug: string): Product | undefined {
  return (productsData as Product[]).find((p) => p.slug === slug);
}

export function getMergedPlans(): MergedPlan[] {
  return mergedPlansData as MergedPlan[];
}

export function getBrands(): Brand[] {
  return brandsData as Brand[];
}

export function getBrandsByCategory(categorySlug: string): Brand[] {
  return (brandsData as Brand[]).filter((b) => b.categorySlug === categorySlug);
}

export function getBrandBySlug(slug: string): Brand | undefined {
  return (brandsData as Brand[]).find((b) => b.slug === slug);
}

export function getCategoryHub(categorySlug: string): CategoryHub | undefined {
  return (hubsData.categories as CategoryHub[]).find((c) => c.slug === categorySlug);
}

export function getBrandHub(categorySlug: string, brandSlug: string): BrandHub | undefined {
  return (hubsData.brands as BrandHub[]).find(
    (b) => b.categorySlug === categorySlug && b.brandSlug === brandSlug
  );
}

export function getAllBrandHubs(): BrandHub[] {
  return hubsData.brands as BrandHub[];
}

export function getProductsByBrand(brandSlug: string): Product[] {
  return (productsData as Product[]).filter((p) => p.brandSlug === brandSlug);
}

export function getMergedPlansByBrand(brandSlug: string): MergedPlan[] {
  return (mergedPlansData as MergedPlan[]).filter((p) => p.brandSlug === brandSlug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return (productsData as Product[]).filter((p) => p.categorySlug === categorySlug);
}

export function getCategoryCounts(categorySlug: string): { brandCount: number; planCount: number } {
  const brands = getBrandsByCategory(categorySlug);
  const products = getProductsByCategory(categorySlug);
  const merged = getMergedPlans().filter((mp) => mp.categorySlug === categorySlug);
  return {
    brandCount: brands.length,
    planCount: products.length + merged.length,
  };
}

export function getTotalPlanCount(): number {
  return productsData.length + (mergedPlansData as any[]).length;
}

export function getSitePages() {
  return sitePagesData as any;
}

export function getBlogHub() {
  return (blogsData as any).hub;
}

export function getBlogPosts(): BlogPost[] {
  const bp = (blogsData as any)?.items;
  return Array.isArray(bp) ? bp : [];
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return getBlogPosts().find((b) => b.slug === slug);
}

export function getComparisons(): ComparisonItem[] {
  const items = (comparisonsData as any)?.items;
  return Array.isArray(items) ? items : [];
}

export function getComparisonHub(): ComparisonHub {
  return (comparisonsData as any).hub;
}

export function getComparisonBySlug(slug: string): ComparisonItem | undefined {
  return getComparisons().find((c) => c.slug === slug);
}

export function getNewsArticles(): NewsArticle[] {
  return (newsData as NewsArticle[]) || [];
}

export function getNewsArticleBySlug(slug: string): NewsArticle | undefined {
  return getNewsArticles().find((n) => n.slug === slug);
}

export const RELATED_COMP_MAP: Record<string, string[]> = {
  'ai-chatbots': [
    'chatgpt-plus-vs-claude-pro-vs-gemini-ai-plus',
    'chatgpt-plans-pakistan',
    'kimi-ai-vs-manus-ai-vs-minimax-explore',
  ],
  'ai-video-image': ['kling-ai-vs-dreamina-ai-vs-runway-vs-google-veo-3'],
  'ai-apis': [
    'claude-api-vs-deepseek-api-vs-qwen-api-vs-grok-api',
    'cursor-pro-api-plans-pakistan',
    'openart-ai-vs-muse-video-api',
  ],
  'ai-voice-audio': ['suno-ai-pro-vs-suno-premier', 'elevenlabs-vs-minimax-voice-pakistan'],
  'design-creative': ['adobe-creative-cloud-vs-canva-pro-vs-figma-pro'],
  'video-editing': ['capcut-pro-vs-alight-motion-vs-wink-vip', 'meitu-vip-vs-xingtu-svip'],
  'streaming': [
    'netflix-4k-vs-amazon-prime-vs-hbo-max-vs-paramount-plus',
    'spotify-premium-vs-youtube-premium-vs-apple-music',
  ],
  'vpn-privacy': ['expressvpn-vs-nordvpn-vs-surfshark-vs-proton-vs-purevpn'],
  'education': [
    'coursera-vs-udemy-vs-skillshare-pakistan',
    'duolingo-super-vs-duolingo-max-vs-quizlet-plus',
  ],
  'productivity-software': ['notion-plus-vs-notion-business-vs-gamma-vs-microsoft-365'],
  'developer-tools': ['cursor-pro-api-plans-pakistan'],
  'cloud-storage': ['notion-plus-vs-notion-business-vs-gamma-vs-microsoft-365'],
  'antivirus': ['kaspersky-plus-vs-kaspersky-premium-pakistan'],
  'antidetect-proxies': ['expressvpn-vs-nordvpn-vs-surfshark-vs-proton-vs-purevpn'],
  'esim': ['pakistan-esim-plans-compared'],
};

export function getRelatedComparisons(categorySlug: string): ComparisonItem[] {
  const slugs = RELATED_COMP_MAP[categorySlug] || [];
  const allComps = getComparisons();
  return slugs
    .map((slug) => allComps.find((c) => c.slug === slug))
    .filter((c): c is ComparisonItem => Boolean(c));
}

