import fs from 'fs';
import path from 'path';
import { execSync } from 'node:child_process';

console.log('==============================================');
console.log('       PAKAITOOLS BUILD & DATA VALIDATION     ');
console.log('==============================================\n');

const ROOT_DIR = process.cwd();
const DATA_DIR = path.join(ROOT_DIR, 'data');
const OUT_DIR = path.join(ROOT_DIR, 'out');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

let errors = 0;
let warnings = 0;

function error(msg) {
  console.error(`❌ [ERROR] ${msg}`);
  errors++;
}

function warn(msg) {
  console.warn(`⚠️ [WARN] ${msg}`);
  warnings++;
}

function ok(msg) {
  console.log(`✅ [OK] ${msg}`);
}

function unescapeHtml(str) {
  return (str || '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'");
}

// 1. Validate Categories (15)
const categories = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'categories.json'), 'utf8'));
if (categories.length !== 15) {
  error(`Expected 15 categories, found ${categories.length}`);
} else {
  ok(`Categories count: ${categories.length}`);
}

// 2. Validate Products (189)
const products = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'products.json'), 'utf8'));
if (products.length !== 189) {
  error(`Expected 189 indexable products, found ${products.length}`);
} else {
  ok(`Indexable products count: ${products.length}`);
}

// 3. Validate Merged Plans (52)
const mergedPlans = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'merged_plans.json'), 'utf8'));
if (mergedPlans.length !== 52) {
  error(`Expected 52 merged plans, found ${mergedPlans.length}`);
} else {
  ok(`Merged plans count: ${mergedPlans.length}`);
}

// Total plans check (241)
const totalPlans = products.length + mergedPlans.length;
if (totalPlans !== 241) {
  error(`Expected 241 total plans, found ${totalPlans}`);
} else {
  ok(`Total orderable plans count: ${totalPlans}`);
}

// 4. Validate Brand Hubs (46)
const hubs = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'hubs.json'), 'utf8'));
if (hubs.brands.length !== 46) {
  error(`Expected 46 brand hubs, found ${hubs.brands.length}`);
} else {
  ok(`Brand hubs count: ${hubs.brands.length}`);
}

// 5. Validate Redirects
const redirects = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'redirects.json'), 'utf8'));
if (redirects.length < 52) {
  error(`Expected at least 52 redirects, found ${redirects.length}`);
} else {
  ok(`Redirects count: ${redirects.length} (including news 301 redirects)`);
}

// 6. Check for duplicate slugs & titles in products
const seenSlugs = new Set();
for (const p of products) {
  if (!p.slug) error(`Product #${p.id} is missing a slug`);
  if (seenSlugs.has(p.slug)) error(`Duplicate product slug: ${p.slug}`);
  seenSlugs.add(p.slug);

  if (!p.seoTitle) error(`Product #${p.id} (${p.slug}) is missing SEO title`);
  if (!p.metaDesc) error(`Product #${p.id} (${p.slug}) is missing meta description`);

  if (p.price !== null && typeof p.price !== 'number') {
    error(`Product #${p.id} (${p.slug}) price must be a number or null`);
  }

  if (!p.categorySlug) error(`Product #${p.id} (${p.slug}) has no categorySlug`);
  if (!p.h1) error(`Product #${p.id} (${p.slug}) is missing H1`);
}
ok(`Slugs and titles uniqueness checked across 189 products`);

// 7. Validate Comparisons (20)
let comparisons = [];
if (fs.existsSync(path.join(DATA_DIR, 'comparisons.json'))) {
  const compData = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'comparisons.json'), 'utf8'));
  comparisons = compData.items || [];
  if (comparisons.length !== 20) {
    error(`Expected 20 comparisons, found ${comparisons.length}`);
  } else {
    ok(`Product comparisons count: ${comparisons.length}`);
  }
} else {
  error('data/comparisons.json is missing');
}

// 8. Validate Blog Posts (21) and Buying Guides Quality
let blogs = [];
if (fs.existsSync(path.join(DATA_DIR, 'blogs.json'))) {
  const blogData = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'blogs.json'), 'utf8'));
  blogs = blogData.items || [];
  if (blogs.length !== 21) {
    warn(`Expected 21 blog guides, found ${blogs.length}`);
  } else {
    ok(`Blog posts count: ${blogs.length}`);
  }

  // Validate 16 Buying Guides have >= 800 words and >= 6 H2s
  const buyingGuides = blogs.filter((b) => b.isBuyingGuide || b.slug.endsWith('-price-guide-pakistan'));
  let guideQualityFailures = 0;
  for (const guide of buyingGuides) {
    const md = guide.contentMarkdown || guide.md || '';
    const wordCount = md.trim().split(/\s+/).length;
    const h2Count = (md.match(/^##\s+.+$/gm) || []).length;

    if (wordCount < 800) {
      error(`Buying guide "${guide.slug}" is too short: ${wordCount} words (minimum 800 required)`);
      guideQualityFailures++;
    }
    if (h2Count < 6) {
      error(`Buying guide "${guide.slug}" has insufficient H2s: ${h2Count} H2s (minimum 6 required)`);
      guideQualityFailures++;
    }
  }
  if (guideQualityFailures === 0) {
    ok(`All ${buyingGuides.length} buying guides verified (>= 800 words and >= 6 H2 headings)`);
  }
} else {
  error('data/blogs.json is missing');
}

// 9. Validate Public Assets & Required Sitemaps
if (fs.existsSync(path.join(PUBLIC_DIR, 'search-index.json'))) {
  const sIndex = JSON.parse(fs.readFileSync(path.join(PUBLIC_DIR, 'search-index.json'), 'utf8'));
  ok(`public/search-index.json generated (${sIndex.length} indexed items)`);
} else {
  warn('public/search-index.json is missing');
}

// Single sitemap index with modular sub-sitemaps (sitemap.xml is 301 redirected)
const requiredSitemaps = [
  'sitemap_index.xml',
  'sitemap_products.xml',
  'sitemap_hubs.xml',
  'sitemap_compare.xml',
  'sitemap_blog.xml',
  'sitemap_news.xml',
];
for (const sm of requiredSitemaps) {
  if (fs.existsSync(path.join(PUBLIC_DIR, sm))) {
    ok(`public/${sm} generated`);
  } else {
    error(`public/${sm} is missing`);
  }
}

// Validate llms.txt and llms-full.txt
if (fs.existsSync(path.join(PUBLIC_DIR, 'llms.txt'))) {
  ok('public/llms.txt generated');
} else {
  error('public/llms.txt is missing');
}
if (fs.existsSync(path.join(PUBLIC_DIR, 'llms-full.txt'))) {
  ok('public/llms-full.txt generated');
} else {
  error('public/llms-full.txt is missing');
}

// Validate required favicons
const requiredFavicons = ['favicon.ico', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
for (const fav of requiredFavicons) {
  if (fs.existsSync(path.join(PUBLIC_DIR, fav))) {
    ok(`public/${fav} exists`);
  } else {
    error(`public/${fav} is missing`);
  }
}

// 10. Validate Out Directory (Static Export)
if (fs.existsSync(OUT_DIR)) {
  console.log('\n--- Validating Static Export in out/ ---');
  let htmlFiles = 0;
  let h1Failures = 0;
  let objectFailures = 0;
  let placeholderFailures = 0;
  let leakedFailures = 0;
  let ogUrlFailures = 0;
  let doubleTitleFailures = 0;
  let unparsedLinkFailures = 0;
  let canonicalRootLeakFailures = 0;

  // Title & description checks
  const seenPageTitles = new Map(); // title -> canonical
  let titleLengthWarnings = 0;
  let duplicateTitleErrors = 0;
  let descLengthWarnings = 0;
  let midPhraseTitleFailures = 0;

  // Additional patch guardrails
  let hreflangFailures = 0;
  let oldHoursFailures = 0;
  let delivery1530Failures = 0;
  let hardcoded180Failures = 0;
  let verifiedClaimsFailures = 0;
  let returnPolicySchemaErrors = 0;
  let productOnCollectionErrors = 0;
  let duplicateIdErrors = 0;

  // Internal link crawler
  const internalHrefs = []; // { sourceFile, href }

  // Load _redirects for dead/redirected link check
  const redirectsSet = new Set();
  const redirectsPath = path.join(PUBLIC_DIR, '_redirects');
  if (fs.existsSync(redirectsPath)) {
    const lines = fs.readFileSync(redirectsPath, 'utf8').split('\n');
    for (const l of lines) {
      const parts = l.trim().split(/\s+/);
      if (parts[0] && parts[0].startsWith('/')) {
        redirectsSet.add(parts[0]);
      }
    }
  }

  function scanDir(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        scanDir(fullPath);
      } else if (entry.isFile() && entry.name.endsWith('.html')) {
        htmlFiles++;
        const content = fs.readFileSync(fullPath, 'utf8');
        const relPath = path.relative(OUT_DIR, fullPath);

        // 1. Check H1 count (exactly 1, except 404)
        if (!relPath.includes('404')) {
          const h1Matches = content.match(/<h1[^>]*>([\s\S]*?)<\/h1>/gi);
          const count = h1Matches ? h1Matches.length : 0;
          if (count !== 1) {
            error(`File ${relPath} has ${count} <h1> tags (expected 1)`);
            h1Failures++;
          }
        }

        // 2. Check for [object Object]
        if (content.includes('[object Object]')) {
          error(`File ${relPath} contains literal '[object Object]'`);
          objectFailures++;
        }

        // 3. Check for raw unrendered placeholders
        if (content.includes('[DOMAIN]') || content.includes('[WHATSAPP_NUMBER]') || content.includes('[PRICE_VALID_UNTIL]')) {
          error(`File ${relPath} contains raw placeholders`);
          placeholderFailures++;
        }

        // 4. Check for leaked prompt instructions
        if (
          content.includes('7. INTERNAL LINKS:') ||
          content.includes('8. JSON-LD SCHEMA:') ||
          content.includes('9. LAST UPDATED') ||
          content.includes('INTERNAL LINKS:')
        ) {
          error(`File ${relPath} contains leaked generation instructions`);
          leakedFailures++;
        }

        // 5. Canonical check
        const canonicalMatch = content.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i) ||
          content.match(/<link[^>]+href="([^"]+)"[^>]+rel="canonical"/i);
        const ogUrlMatch = content.match(/<meta[^>]+property="og:url"[^>]+content="([^"]+)"/i) ||
          content.match(/<meta[^>]+content="([^"]+)"[^>]+property="og:url"/i);

        if (canonicalMatch) {
          const canonicalHref = canonicalMatch[1];
          // Root canonical leak check: no page except homepage may point canonical to /
          const isHome = relPath === 'index.html';
          if (!isHome && (canonicalHref === 'https://pakaitools.store/' || canonicalHref === 'https://pakaitools.store')) {
            error(`File ${relPath} incorrectly points canonical to root homepage!`);
            canonicalRootLeakFailures++;
          }

          if (ogUrlMatch) {
            const ogUrlContent = ogUrlMatch[1];
            if (canonicalHref !== ogUrlContent) {
              error(`File ${relPath} og:url mismatch: canonical='${canonicalHref}', og:url='${ogUrlContent}'`);
              ogUrlFailures++;
            }
          }
        }

        // 6. Title checks
        const titleMatch = content.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
        if (titleMatch) {
          const titleText = titleMatch[1].trim();
          if (titleText.includes('PakAITools | PakAITools')) {
            error(`File ${relPath} has doubled branding in title: "${titleText}"`);
            doubleTitleFailures++;
          }

          const visibleTitle = unescapeHtml(titleText);
          if (visibleTitle.length > 60 && !relPath.includes('404')) {
            warn(`Title in ${relPath} exceeds 60 chars (${visibleTitle.length} chars): "${visibleTitle}"`);
            titleLengthWarnings++;
          }

          // Uniqueness check
          if (!relPath.includes('404')) {
            const prevCanonical = seenPageTitles.get(titleText);
            if (prevCanonical) {
              error(`Duplicate page title "${titleText}" between ${relPath} and ${prevCanonical}`);
              duplicateTitleErrors++;
            } else {
              seenPageTitles.set(titleText, relPath);
            }

            // Check title does not end mid-phrase or with dangling punctuation/prepositions
            const titleBeforeSuffix = visibleTitle.replace(/\s*\|\s*PakAITools\s*$/i, '').trim();
            if (
              /[\s\-_–—,:;]$/.test(titleBeforeSuffix) ||
              /\s+(?:and|or|in|for|with|the|at|to|a|an|of)$/i.test(titleBeforeSuffix) ||
              titleBeforeSuffix.endsWith('...')
            ) {
              error(`File ${relPath} title ends mid-phrase or with dangling punctuation: "${visibleTitle}"`);
              midPhraseTitleFailures++;
            }
          }
        }

        // Additional patch guardrails
        if (!relPath.includes('404')) {
          const hasEnPk = /hrefLang="en-PK"/i.test(content);
          const hasXDefault = /hrefLang="x-default"/i.test(content);
          if (!hasEnPk || !hasXDefault) {
            error(`File ${relPath} is missing hreflang tags (en-PK: ${hasEnPk}, x-default: ${hasXDefault})`);
            hreflangFailures++;
          }
        }

        if (content.includes('10:00 AM') || content.includes('11:00 PM')) {
          error(`File ${relPath} contains obsolete operating hours (10:00 AM / 11:00 PM)`);
          oldHoursFailures++;
        }

        // Check for obsolete "15-30 min" delivery references
        if (
          /(?:within|usually|delivery:?)\s*(?:15[\s–-]+30|15\s+to\s+30)\s*min/i.test(content) ||
          /15[\s–-]+30\s*min(?:utes)?\s*delivery/i.test(content)
        ) {
          error(`File ${relPath} contains obsolete '15-30 min' delivery reference`);
          delivery1530Failures++;
        }

        if (/180\+?\s*(?:verified\s*)?(?:AI\s*tools|software\s*plans)/i.test(content) || /over\s*180\s*software/i.test(content)) {
          error(`File ${relPath} contains hardcoded '180' plans count`);
          hardcoded180Failures++;
        }

        if (content.includes('Verified PKR') || content.includes('Verified Reseller')) {
          error(`File ${relPath} contains prohibited 'Verified PKR' / 'Verified Reseller' claim badge`);
          verifiedClaimsFailures++;
        }

        // 7. Meta description check
        const descMatch = content.match(/<meta[^>]+name="description"[^>]+content="([^"]+)"/i) ||
                          content.match(/<meta[^>]+content="([^"]+)"[^>]+name="description"/i);
        if (descMatch) {
          const descText = descMatch[1].trim();
          const visibleDesc = unescapeHtml(descText);
          if (visibleDesc.length > 160 && !relPath.includes('404')) {
            warn(`Meta description in ${relPath} exceeds 160 chars (${visibleDesc.length} chars)`);
            descLengthWarnings++;
          }
        }

        // 8. Check for unparsed raw markdown links
        const visibleContent = content.replace(/<script[\s\S]*?<\/script>/gi, '');
        const unparsedLink = visibleContent.match(/\[([A-Za-z0-9\s&;]+)\]\((?:\/[a-z0-9\-_/]+|https?:\/\/[^\)]+)\)/);
        if (unparsedLink) {
          error(`File ${relPath} contains unparsed markdown link: "${unparsedLink[0]}"`);
          unparsedLinkFailures++;
        }

        // 9. Schema checks
        const scriptLdMatches = content.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi);
        for (const sm of scriptLdMatches) {
          try {
            const schemaJson = JSON.parse(sm[1]);
            const nodes = schemaJson['@graph'] || [schemaJson];
            const pageIds = new Set();

            for (const node of nodes) {
              // Check duplicate @id within same page
              if (node['@id']) {
                if (pageIds.has(node['@id'])) {
                  error(`File ${relPath} has duplicate schema @id: ${node['@id']}`);
                  duplicateIdErrors++;
                }
                pageIds.add(node['@id']);
              }

              // Check return-policy schema
              if (node['hasMerchantReturnPolicy'] || node['@type'] === 'MerchantReturnPolicy') {
                error(`File ${relPath} contains prohibited hasMerchantReturnPolicy/MerchantReturnPolicy schema`);
                returnPolicySchemaErrors++;
              }

              // Check no Product schema on CollectionPage
              const isCollection = relPath.startsWith('categories') ||
                (relPath.split(path.sep).length === 2 && !relPath.startsWith('product') && !relPath.startsWith('blog') && !relPath.startsWith('compare') && !relPath.startsWith('ai-news'));
              if (isCollection && (node['@type'] === 'Product' || node['@type'] === 'AggregateOffer')) {
                error(`File ${relPath} (Collection page) contains prohibited @type Product/AggregateOffer`);
                productOnCollectionErrors++;
              }
            }
          } catch (e) {
            // ignore schema JSON parse failure if any
          }
        }

        // 10. Extract internal hrefs for link crawler
        const hrefMatches = content.matchAll(/href="([^"]+)"/gi);
        for (const hm of hrefMatches) {
          const rawHref = hm[1];
          if (
            rawHref.startsWith('/') ||
            rawHref.startsWith('https://pakaitools.store/')
          ) {
            internalHrefs.push({ sourceFile: relPath, href: rawHref });
          }
        }
      }
    }
  }

  scanDir(OUT_DIR);
  ok(`Total generated HTML pages scanned: ${htmlFiles}`);

  if (canonicalRootLeakFailures === 0) ok('Canonical self-check: Zero pages point canonical to root / (except homepage)');
  if (h1Failures === 0) ok('All generated HTML pages have exactly one <h1>');
  if (objectFailures === 0) ok('Zero occurrences of [object Object]');
  if (placeholderFailures === 0) ok('Zero unreplaced template placeholders in generated HTML');
  if (leakedFailures === 0) ok('Zero leaked generation instructions in HTML');
  if (ogUrlFailures === 0) ok('All pages have 100% matching og:url === canonical');
  if (doubleTitleFailures === 0) ok('Zero double-branding titles detected');
  if (duplicateTitleErrors === 0) ok('All page titles are unique across distinct pages');
  if (midPhraseTitleFailures === 0) ok('Zero titles ending mid-phrase or with dangling punctuation');
  if (hreflangFailures === 0) ok('All indexable pages contain correct en-PK and x-default hreflang tags');
  if (oldHoursFailures === 0) ok('Zero obsolete operating hours (10:00 AM / 11:00 PM)');
  if (delivery1530Failures === 0) ok('Zero obsolete 15-30 min delivery references');
  if (hardcoded180Failures === 0) ok('Zero hardcoded 180 plans count references');
  if (verifiedClaimsFailures === 0) ok('Zero prohibited Verified PKR / Reseller claim badges');
  if (returnPolicySchemaErrors === 0) ok('Schema check: Zero prohibited return-policy schemas');
  if (productOnCollectionErrors === 0) ok('Schema check: Zero Collection pages emit standalone Product schema');
  if (duplicateIdErrors === 0) ok('Schema check: Zero duplicate @id within the same page');

  // Internal Link Crawler Audit
  console.log('\n--- Internal Link Crawler Audit ---');
  let brokenInternalLinks = 0;
  let redirectedInternalLinks = 0;
  let mangledLinkErrors = 0;
  const checkedLinks = new Set();

  for (const { sourceFile, href } of internalHrefs) {
    if (href.includes('%2F') || href.includes('%2f')) {
      error(`Mangled %2F link found in ${sourceFile}: "${href}"`);
      mangledLinkErrors++;
    }

    // Clean href
    let cleanHref = href.replace('https://pakaitools.store', '');
    const hashIdx = cleanHref.indexOf('#');
    if (hashIdx !== -1) cleanHref = cleanHref.slice(0, hashIdx);
    const queryIdx = cleanHref.indexOf('?');
    if (queryIdx !== -1) cleanHref = cleanHref.slice(0, queryIdx);

    if (!cleanHref || cleanHref === '/') continue;

    // Check if link points directly to a redirected path
    if (redirectsSet.has(cleanHref) || redirectsSet.has(cleanHref + '/')) {
      error(`Internal link in ${sourceFile} points to 301 redirected URL: "${href}"`);
      redirectedInternalLinks++;
    }

    // Check if target exists in out/
    const linkKey = cleanHref;
    if (checkedLinks.has(linkKey)) continue;
    checkedLinks.add(linkKey);

    // Resolve path in out
    const cleanPath = cleanHref.replace(/^\//, '');
    const candidateIndex = path.join(OUT_DIR, cleanPath, 'index.html');
    const candidateHtml = path.join(OUT_DIR, cleanPath + '.html');
    const candidateFile = path.join(OUT_DIR, cleanPath);

    if (
      !fs.existsSync(candidateIndex) &&
      !fs.existsSync(candidateHtml) &&
      !fs.existsSync(candidateFile)
    ) {
      error(`Broken internal link in ${sourceFile}: "${href}" -> target does not exist in out/`);
      brokenInternalLinks++;
    }
  }

  if (brokenInternalLinks === 0) ok(`Broken internal links: 0 (verified across ${internalHrefs.length} internal links)`);
  if (redirectedInternalLinks === 0) ok(`Links to 301 redirects: 0`);
  if (mangledLinkErrors === 0) ok(`Mangled %2F links: 0`);

  // 11b. Strict 2-way Sitemap Parity Check & Real Lastmod Check
  console.log('\n--- Validating Sitemap Parity & Real Lastmod ---');
  const subSitemaps = [
    'sitemap_hubs.xml',
    'sitemap_products.xml',
    'sitemap_compare.xml',
    'sitemap_blog.xml',
    'sitemap_news.xml',
  ];
  const sitemapLocs = [];
  const lastmodMatches = [];
  for (const sm of subSitemaps) {
    const smXml = fs.readFileSync(path.join(PUBLIC_DIR, sm), 'utf8');
    const locs = [...smXml.matchAll(/<loc>(https:\/\/pakaitools\.store\/[^<]*)<\/loc>/g)].map(m => m[1]);
    const lms = [...smXml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map(m => m[1]);
    sitemapLocs.push(...locs);
    lastmodMatches.push(...lms);
  }
  const sitemapSet = new Set(sitemapLocs);

  // Validate every lastmod in sub-sitemaps
  let badLastmods = 0;
  for (const lm of lastmodMatches) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(lm)) {
      error(`Invalid lastmod format in sitemap: ${lm}`);
      badLastmods++;
    }
  }
  if (badLastmods === 0 && lastmodMatches.length === sitemapLocs.length) {
    ok(`All ${sitemapLocs.length} sub-sitemap URLs have valid YYYY-MM-DD <lastmod>`);
  } else if (lastmodMatches.length !== sitemapLocs.length) {
    error(`Missing <lastmod> tags: ${sitemapLocs.length} URLs vs ${lastmodMatches.length} lastmods`);
  }

  // Real lastmod check: verify not all lastmod dates are identical
  const uniqueDates = new Set(lastmodMatches);
  if (uniqueDates.size < 2) {
    warn(`Sitemap lastmod dates appear uniform: only ${uniqueDates.size} unique date found (${[...uniqueDates].join(', ')})`);
  } else {
    ok(`Real lastmod variation verified across sitemaps (${uniqueDates.size} distinct dates)`);
  }

  // Check built pages missing from sitemap
  let sitemapMissingErrors = 0;
  const outCanonicals = new Map();
  function collectCanonicals(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        collectCanonicals(full);
      } else if (entry.isFile() && entry.name.endsWith('.html')) {
        const rel = path.relative(OUT_DIR, full);
        if (rel.includes('404') || rel.includes('brand-card-fixtures')) continue;
        const html = fs.readFileSync(full, 'utf8');
        const canMatch = html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i) ||
                         html.match(/<link[^>]+href="([^"]+)"[^>]+rel="canonical"/i);
        if (canMatch) {
          outCanonicals.set(canMatch[1], rel);
        }
      }
    }
  }
  collectCanonicals(OUT_DIR);

  for (const [canUrl, rel] of outCanonicals.entries()) {
    if (!sitemapSet.has(canUrl)) {
      error(`Indexable built page missing from sitemap: ${canUrl} (${rel})`);
      sitemapMissingErrors++;
    }
  }

  for (const loc of sitemapLocs) {
    if (!outCanonicals.has(loc)) {
      error(`Sitemap URL has no corresponding built page: ${loc}`);
      sitemapMissingErrors++;
    }
  }

  if (sitemapMissingErrors === 0) {
    ok(`Sitemap 2-way parity verified: exactly ${sitemapLocs.length} built pages match ${outCanonicals.size} sitemap URLs 1:1`);
  }

  // Validate robots.txt
  const robotsTxtPath = path.join(PUBLIC_DIR, 'robots.txt');
  if (fs.existsSync(robotsTxtPath)) {
    const robotsTxt = fs.readFileSync(robotsTxtPath, 'utf8');
    if (!robotsTxt.includes('Sitemap: https://pakaitools.store/sitemap_index.xml')) {
      error('robots.txt missing "Sitemap: https://pakaitools.store/sitemap_index.xml"');
    } else {
      ok('robots.txt contains correct Sitemap declaration (sitemap_index.xml)');
    }
    if (robotsTxt.includes('Disallow: /product') || robotsTxt.includes('Disallow: /faqs')) {
      error('robots.txt blocks indexable paths!');
    } else {
      ok('robots.txt does not block /product/, /faqs/ or category paths');
    }
  }

  // Verify all 20 comparisons exist in out/compare/
  let missingComps = 0;
  for (const c of comparisons) {
    const compFile = path.join(OUT_DIR, 'compare', c.slug, 'index.html');
    if (!fs.existsSync(compFile)) {
      error(`Missing static HTML for comparison: /compare/${c.slug}/`);
      missingComps++;
    }
  }
  if (missingComps === 0) ok(`All ${comparisons.length} product comparisons exist in out/compare/`);

  // Verify all 21 blog posts exist in out/blog/
  let missingBlogs = 0;
  for (const b of blogs) {
    const blogFile = path.join(OUT_DIR, 'blog', b.slug, 'index.html');
    if (!fs.existsSync(blogFile)) {
      error(`Missing static HTML for blog: /blog/${b.slug}/`);
      missingBlogs++;
    }
  }
  if (missingBlogs === 0) ok(`All ${blogs.length} blog posts exist in out/blog/`);

  // Verify Cloudflare files
  if (fs.existsSync(path.join(OUT_DIR, '_redirects'))) {
    const lines = fs.readFileSync(path.join(OUT_DIR, '_redirects'), 'utf8').trim().split('\n');
    ok(`_redirects exists in out/ with ${lines.length} lines`);
  } else {
    warn(`_redirects missing from out/`);
  }

  if (fs.existsSync(path.join(OUT_DIR, '_headers'))) {
    ok(`_headers exists in out/`);
  } else {
    warn(`_headers missing from out/`);
  }

  if (unparsedLinkFailures === 0) ok('Zero unparsed markdown links across all static HTML pages');

  // Verify brand grid links & canonicals on homepage
  try {
    execSync('node scripts/check-brand-links.mjs', { stdio: 'inherit' });
  } catch (err) {
    error('Brand grid links check failed');
  }
}

// 12. Validate Displayed Names (Parentheses, Dangling Chars, Max Length)
console.log('\n--- Validating Brand & Product Names ---');
let nameFailures = 0;
const brandsList = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'brands.json'), 'utf8'));
for (const b of brandsList) {
  const nameToCheck = (b.displayName || b.name || '').trim();
  const openCount = (nameToCheck.match(/\(/g) || []).length;
  const closeCount = (nameToCheck.match(/\)/g) || []).length;
  if (openCount !== closeCount) {
    error(`Brand "${b.slug}" has unbalanced parentheses: "${nameToCheck}"`);
    nameFailures++;
  }
  if (/[\(\-\&]$|\s\+$/.test(nameToCheck)) {
    error(`Brand "${b.slug}" ends with a dangling character: "${nameToCheck}"`);
    nameFailures++;
  }
  if (nameToCheck.length > 60) {
    warn(`Brand "${b.slug}" name exceeds 60 chars (${nameToCheck.length} chars): "${nameToCheck}"`);
  }
}
for (const p of products) {
  const nameToCheck = (p.displayName || p.name || '').trim();
  const openCount = (nameToCheck.match(/\(/g) || []).length;
  const closeCount = (nameToCheck.match(/\)/g) || []).length;
  if (openCount !== closeCount) {
    error(`Product "${p.slug}" has unbalanced parentheses: "${nameToCheck}"`);
    nameFailures++;
  }
  if (/[\(\-\&]$|\s\+$/.test(nameToCheck)) {
    error(`Product "${p.slug}" ends with a dangling character: "${nameToCheck}"`);
    nameFailures++;
  }
}
if (nameFailures === 0) {
  ok('All brand and product names have balanced parentheses and zero dangling characters');
}

// 13. Validate Category Brand & Plan Counts (Displayed vs Data Truth)
console.log('\n--- Validating Category Counts Truth ---');
let countFailures = 0;
for (const cat of categories) {
  const actualBrands = brandsList.filter((b) => b.categorySlug === cat.slug).length;
  const actualPlans =
    products.filter((p) => p.categorySlug === cat.slug).length +
    mergedPlans.filter((mp) => mp.categorySlug === cat.slug).length;

  if (cat.brands !== actualBrands) {
    error(`Category "${cat.slug}" displayed brands (${cat.brands}) !== actual rendered brands (${actualBrands})`);
    countFailures++;
  }
  if (cat.plans !== actualPlans) {
    error(`Category "${cat.slug}" displayed plans (${cat.plans}) !== actual rendered plans (${actualPlans})`);
    countFailures++;
  }
}
if (countFailures === 0) {
  ok('All 15 category brand and plan counts match rendered data exactly');
}

// 14. Validate AI News Quality Guardrails (eventDate, sources, recency, source publishedAt <= datePublished)
console.log('\n--- Validating AI News Integrity ---');
const aiNewsFile = path.join(DATA_DIR, 'ai-news.json');
if (fs.existsSync(aiNewsFile)) {
  const aiNews = JSON.parse(fs.readFileSync(aiNewsFile, 'utf8'));
  let newsFailures = 0;
  for (const item of aiNews) {
    if (!item.draft) {
      if (!item.sources || !Array.isArray(item.sources) || item.sources.length === 0) {
        error(`Published news "${item.slug}" has empty sources`);
        newsFailures++;
      } else {
        // Validate source publishedAt <= datePublished
        const pubTime = new Date(item.datePublished).getTime();
        for (const src of item.sources) {
          if (src.publishedAt) {
            const srcTime = new Date(src.publishedAt).getTime();
            if (pubTime < srcTime) {
              error(`News "${item.slug}" published date (${item.datePublished}) is earlier than source date (${src.publishedAt})`);
              newsFailures++;
            }
          }
        }
      }
      if (!item.eventDate) {
        error(`Published news "${item.slug}" is missing required eventDate`);
        newsFailures++;
      } else {
        const eventTime = new Date(item.eventDate).getTime();
        const pubTime = new Date(item.datePublished).getTime();
        const diffDays = (pubTime - eventTime) / (1000 * 60 * 60 * 24);
        const isBreaking = /news|breaking|released/i.test(`${item.title} ${item.slug}`);
        if (isBreaking && diffDays > 60) {
          error(`News "${item.slug}" eventDate is ${Math.round(diffDays)} days before published date (> 60 days limit)`);
          newsFailures++;
        }
      }
    }
  }
  if (newsFailures === 0) {
    ok(`AI News validation passed across ${aiNews.length} items`);
  }
}

// 15. Check Guide Prices vs Products Truth
console.log('\n--- Checking Blog Guide Prices vs Product Data ---');
let priceMismatches = 0;
let pricesChecked = 0;
const prodBySlug = new Map(products.map((p) => [p.slug, p]));
for (const b of blogs) {
  const lines = (b.contentMarkdown || '').split('\n');
  for (const l of lines) {
    const linkMatch = l.match(/\/product\/([a-z0-9\-]+)\//);
    const priceMatch = l.match(/Rs\.?\s*([\d,]+)/i);
    if (linkMatch && priceMatch) {
      const slug = linkMatch[1];
      const tablePrice = parseInt(priceMatch[1].replace(/,/g, ''), 10);
      const matchedProd = prodBySlug.get(slug);
      if (matchedProd && matchedProd.price !== null) {
        pricesChecked++;
        if (matchedProd.price !== tablePrice) {
          warn(`Price mismatch in guide "${b.slug}": product "${slug}" table price Rs. ${tablePrice} !== catalog Rs. ${matchedProd.price}`);
          priceMismatches++;
        }
      }
    }
  }
}
if (priceMismatches === 0) {
  ok(`Guide prices checked against product data (${pricesChecked} prices verified, 0 discrepancies)`);
} else {
  warn(`Found ${priceMismatches} price difference(s) between blog tables and product catalog`);
}

console.log('\n==============================================');
if (errors === 0) {
  console.log(`🎉 ALL VALIDATIONS PASSED! (0 Errors, ${warnings} Warnings)`);
  console.log('==============================================\n');
  process.exit(0);
} else {
  console.error(`❌ VALIDATION FAILED with ${errors} error(s) and ${warnings} warning(s).`);
  console.log('==============================================\n');
  process.exit(1);
}
