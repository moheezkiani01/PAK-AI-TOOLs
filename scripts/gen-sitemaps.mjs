import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

const ROOT_DIR = process.cwd();
const DATA_DIR = path.join(ROOT_DIR, 'data');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

const categories = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'categories.json'), 'utf8'));
const products = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'products.json'), 'utf8'));
const hubs = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'hubs.json'), 'utf8'));
const faqPack = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'faq', 'pakaitools-faq-pack-v2.json'), 'utf8'));

let comparisons = [];
let compData = null;
if (fs.existsSync(path.join(DATA_DIR, 'comparisons.json'))) {
  compData = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'comparisons.json'), 'utf8'));
  comparisons = compData.items || [];
}

let blogs = [];
let blogData = null;
if (fs.existsSync(path.join(DATA_DIR, 'blogs.json'))) {
  blogData = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'blogs.json'), 'utf8'));
  blogs = blogData.items || [];
}

let aiNews = [];
if (fs.existsSync(path.join(DATA_DIR, 'ai-news.json'))) {
  const rawNews = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'ai-news.json'), 'utf8'));
  aiNews = rawNews.filter((p) => !p.draft);
}

const sitePages = fs.existsSync(path.join(DATA_DIR, 'site_pages.json'))
  ? JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'site_pages.json'), 'utf8'))
  : {};
const staticPagesDateMap = sitePages.updatedAt || {};

const DOMAIN = (process.env.NEXT_PUBLIC_SITE_URL || 'https://pakaitools.store').replace(/\/+$/, '');
const cachePath = path.join(DATA_DIR, 'lastmod-cache.json');
const cache = fs.existsSync(cachePath) ? JSON.parse(fs.readFileSync(cachePath, 'utf8')) : {};
const today = new Date().toISOString().slice(0, 10);

function lastmodFor(urlPath, dataObj, fallbackDate) {
  const hash = crypto.createHash('sha1').update(JSON.stringify(dataObj || {})).digest('hex');
  const prev = cache[urlPath];
  if (!prev) {
    cache[urlPath] = { hash, lastmod: fallbackDate || today };
  } else if (prev.hash !== hash) {
    cache[urlPath] = { hash, lastmod: today };
  }
  return cache[urlPath].lastmod;
}

function urlXml(loc, lastmod) {
  if (lastmod) {
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`;
  }
  return `  <url>
    <loc>${loc}</loc>
  </url>`;
}

// 1. Products Sitemap (189 products)
const productUrls = products.map((p) => {
  const lastmod = lastmodFor(`/product/${p.slug}/`, p, p.updatedAt);
  return urlXml(`${DOMAIN}/product/${p.slug}/`, lastmod);
});

const productsXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${productUrls.join('\n')}
</urlset>`;
fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap_products.xml'), productsXml);

// 2. Hubs Sitemap (Category Hubs + Brand Hubs + Static pages)
const hubUrls = [
  // Homepage
  urlXml(`${DOMAIN}/`, lastmodFor('/', { count: products.length }, staticPagesDateMap['/'] || '2026-11-22')),
  // Categories index
  urlXml(`${DOMAIN}/categories/`, lastmodFor('/categories/', categories, staticPagesDateMap['/categories/'] || '2026-11-22')),
  // Price list
  urlXml(`${DOMAIN}/price-list/`, lastmodFor('/price-list/', products, staticPagesDateMap['/price-list/'] || '2026-11-22')),
  // Futurepedia-pattern directory pages (Phase 1 v2)
  urlXml(`${DOMAIN}/discover/`, lastmodFor('/discover/', { count: products.length }, '2026-12-05')),
  urlXml(`${DOMAIN}/ai-tools/`, lastmodFor('/ai-tools/', categories, '2026-12-05')),
  urlXml(`${DOMAIN}/workflows/`, lastmodFor('/workflows/', { count: 3 }, '2026-12-05')),
  urlXml(`${DOMAIN}/business/`, lastmodFor('/business/', sitePages.pages?.about, '2026-12-05')),
  urlXml(`${DOMAIN}/whats-new/`, lastmodFor('/whats-new/', aiNews, '2026-12-05')),
  urlXml(`${DOMAIN}/learn/`, lastmodFor('/learn/', { count: 10 }, '2026-12-05')),
  // Static pages
  urlXml(`${DOMAIN}/faqs/`, lastmodFor('/faqs/', faqPack, staticPagesDateMap['/faqs/'] || '2026-11-26')),
  urlXml(`${DOMAIN}/payment-methods/`, lastmodFor('/payment-methods/', sitePages.pages?.payment, staticPagesDateMap['/payment-methods/'] || '2026-11-24')),
  urlXml(`${DOMAIN}/refund-warranty-policy/`, lastmodFor('/refund-warranty-policy/', sitePages.pages?.refund, staticPagesDateMap['/refund-warranty-policy/'] || '2026-11-24')),
  urlXml(`${DOMAIN}/about/`, lastmodFor('/about/', sitePages.pages?.about, staticPagesDateMap['/about/'] || '2026-11-24')),
  urlXml(`${DOMAIN}/contact/`, lastmodFor('/contact/', sitePages.pages?.contact, staticPagesDateMap['/contact/'] || '2026-11-24')),
  urlXml(`${DOMAIN}/privacy-policy/`, lastmodFor('/privacy-policy/', sitePages.pages?.privacy, staticPagesDateMap['/privacy-policy/'] || '2026-11-24')),
  urlXml(`${DOMAIN}/terms/`, lastmodFor('/terms/', sitePages.pages?.terms, staticPagesDateMap['/terms/'] || '2026-11-24')),
];

// 15 Category Hubs
categories.forEach((c) => {
  const catHub = hubs.categories.find((x) => x.slug === c.slug);
  const lastmod = lastmodFor(`/${c.slug}/`, { cat: c, hub: catHub }, c.updatedAt || '2026-11-22');
  hubUrls.push(urlXml(`${DOMAIN}/${c.slug}/`, lastmod));
});

// 46 Brand Hubs
hubs.brands.forEach((bh) => {
  const lastmod = lastmodFor(bh.url, bh, bh.updatedAt || '2026-11-22');
  hubUrls.push(urlXml(`${DOMAIN}${bh.url}`, lastmod));
});

const hubsXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${hubUrls.join('\n')}
</urlset>`;
fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap_hubs.xml'), hubsXml);

// 3. Comparisons Sitemap (20 comparison items + hub)
const compareUrls = [urlXml(`${DOMAIN}/compare/`, lastmodFor('/compare/', compData, (compData && compData.updatedAt) || '2026-11-22'))];
comparisons.forEach((c) => {
  const lastmod = lastmodFor(`/compare/${c.slug}/`, c, c.updatedAt || c.updated || c.published || c.date || '2026-11-22');
  compareUrls.push(urlXml(`${DOMAIN}/compare/${c.slug}/`, lastmod));
});

const compareXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${compareUrls.join('\n')}
</urlset>`;
fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap_compare.xml'), compareXml);

// 4. Blog Sitemap (21 guides + hub)
const blogUrls = [urlXml(`${DOMAIN}/blog/`, lastmodFor('/blog/', blogData, (blogData && blogData.updatedAt) || '2026-11-22'))];
blogs.forEach((b) => {
  const lastmod = lastmodFor(`/blog/${b.slug}/`, b, b.updatedAt || b.updated || b.published || b.date || '2026-11-22');
  blogUrls.push(urlXml(`${DOMAIN}/blog/${b.slug}/`, lastmod));
});

const blogXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${blogUrls.join('\n')}
</urlset>`;
fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap_blog.xml'), blogXml);

// 5. News Sitemap (published items only + hub)
const newsUrls = [urlXml(`${DOMAIN}/ai-news/`, lastmodFor('/ai-news/', aiNews, '2026-11-25'))];
const NEWS_PER_PAGE = 12;
const totalNewsPages = Math.ceil(aiNews.length / NEWS_PER_PAGE);
if (totalNewsPages > 1) {
  for (let p = 2; p <= totalNewsPages; p++) {
    newsUrls.push(urlXml(`${DOMAIN}/ai-news/page/${p}/`, today));
  }
}
aiNews.forEach((n) => {
  const lastmod = lastmodFor(`/ai-news/${n.slug}/`, n, (n.dateModified || n.datePublished || '').split('T')[0]);
  newsUrls.push(urlXml(`${DOMAIN}/ai-news/${n.slug}/`, lastmod));
});

const newsXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${newsUrls.join('\n')}
</urlset>`;
fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap_news.xml'), newsXml);

// Helper to find latest date in url array
function getLatestDate(urls) {
  let latest = '';
  for (const u of urls) {
    const m = u.match(/<lastmod>([^<]+)<\/lastmod>/);
    if (m && (!latest || m[1] > latest)) latest = m[1];
  }
  return latest || today;
}

// 6. Sitemap Index (5 sub-sitemaps)
const indexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${DOMAIN}/sitemap_products.xml</loc>
    <lastmod>${getLatestDate(productUrls)}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${DOMAIN}/sitemap_hubs.xml</loc>
    <lastmod>${getLatestDate(hubUrls)}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${DOMAIN}/sitemap_compare.xml</loc>
    <lastmod>${getLatestDate(compareUrls)}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${DOMAIN}/sitemap_blog.xml</loc>
    <lastmod>${getLatestDate(blogUrls)}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${DOMAIN}/sitemap_news.xml</loc>
    <lastmod>${getLatestDate(newsUrls)}</lastmod>
  </sitemap>
</sitemapindex>`;
fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap_index.xml'), indexXml);

// Save updated lastmod-cache.json
fs.writeFileSync(cachePath, JSON.stringify(cache, null, 2));

console.log(`Saved sitemap_index.xml and 5 sub-sitemaps. Cache updated in data/lastmod-cache.json.`);
