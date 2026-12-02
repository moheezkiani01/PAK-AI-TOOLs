#!/usr/bin/env node
/**
 * Pakistan search-intent SEO generator. Idempotent and deterministic: titles/descriptions are rebuilt
 * from each product's own data (price, duration, warranty, account type) on every run, so they never go stale.
 *
 *   node scripts/apply-pakistan-intent-seo.mjs               -> updates data/products.json + data/hubs.json
 *   node scripts/apply-pakistan-intent-seo.mjs --csv out.csv -> also writes a before/after review sheet
 *
 * Optional: data/seo-overrides.json  { "<product-slug>": { "seoTitle": "...", "metaDesc": "..." } }
 *
 * Pakistani search patterns used: "<tool> price in Pakistan", "buy <tool> in Pakistan", "cheap <tool> Pakistan",
 * "<tool> JazzCash / EasyPaisa", "<tool> without credit card".
 */
import fs from 'fs';
import path from 'path';

const DATA = path.join(process.cwd(), 'data');
const rd = (f) => JSON.parse(fs.readFileSync(path.join(DATA, f), 'utf8'));
const wr = (f, d) => fs.writeFileSync(path.join(DATA, f), JSON.stringify(d, null, 2));
const csvArg = process.argv.indexOf('--csv');
const CSV_OUT = csvArg > -1 ? process.argv[csvArg + 1] : null;

const products = rd('products.json');
const mergedRaw = rd('merged_plans.json');
const merged = Array.isArray(mergedRaw) ? mergedRaw : mergedRaw.plans;
const hubs = rd('hubs.json');
const sitePages = fs.existsSync(path.join(DATA, 'site_pages.json')) ? rd('site_pages.json') : {};
const overrides = fs.existsSync(path.join(DATA, 'seo-overrides.json')) ? rd('seo-overrides.json') : {};

const MAX_TITLE = 60;
const MAX_DESC = 155;
const CHEAP_MAX = 1500; // "cheap" wording only for plans up to Rs. 1,500
const PAY = 'JazzCash, EasyPaisa or SadaPay';

const isPriced = (p) => /^\d[\d,]*$/.test(String(p.price ?? '').trim());
const num = (p) => Number(String(p.price).replace(/,/g, ''));
const rs = (n) => 'Rs. ' + Number(n).toLocaleString('en-US');
const clean = (s) => String(s || '').replace(/\s+/g, ' ').trim();
const noParen = (s) => clean(String(s || '').replace(/\s*\([^)]*\)/g, ''));
const core = (p) => clean((p.h1 || p.name).replace(/\s+Price in Pakistan$/i, ''));

function trimDangling(s) {
  let t = s.trim(), prev = '';
  while (t !== prev) {
    prev = t;
    t = t.replace(/[\s,:;\u2013\u2014\-&+|/]+$/, '').replace(/\s+(in|of|and|for|vs|to|with|the|a|an|on|at|by|or|from|per)$/i, '');
  }
  return t.trim();
}
function cutWords(s, max) {
  if (s.length <= max) return s;
  const cut = s.slice(0, max + 1);
  const i = cut.lastIndexOf(' ');
  return trimDangling(i > 20 ? cut.slice(0, i) : s.slice(0, max));
}
const first = (cands, max) => cands.find((c) => c.length <= max);

/* ---------- account type -> short buyer-friendly phrase ----------
 * STRICT: only labels we can prove from the start of the account-type text; otherwise '' (label omitted).
 * A wrong label in a meta description would be a false claim, so ambiguity means "say nothing". */
function acctShort(t, categorySlug) {
  const a = clean(t).toLowerCase();
  if (/esim/.test(a)) return 'Travel eSIM via QR code';
  if (/^(desktop-app )?(license|activation) key|^direct activation key/.test(a)) return 'Activation key';
  if (/^private family slot.*own existing/.test(a)) return 'Private slot on your email';
  if (/profile slot/.test(a)) return /^1? ?shared|^shared/.test(a) ? 'Shared profile slot' : /^dedicated/.test(a) ? 'Dedicated profile slot' : 'Profile slot';
  if (categorySlug === 'ai-apis' && /api key|redemption code|cdk|endpoint|pool login/.test(a)) return 'API access via key or code';
  if (/^(own-account upgrade|own-email|direct [a-z0-9 -]*(upgrade|activation) on your (own|existing)|direct (own-account )?upgrade|self-(activation|redemption))/.test(a)) return 'Upgrade on your own account';
  if (/^shared/.test(a)) return 'Shared account';
  if (/^(?:dedicated|full private)\b/.test(a)) return 'Dedicated account';
  return '';
}
// "1-Month Full Warranty: ..." -> "1-Month full warranty" (strip explanations after ':' and keep only leading duration token capitalised)
const warrShort = (w) => {
  const base = clean(noParen(w).split(':')[0]);
  return base.replace(/^(\S+)\s+(.*)$/, (m, a, b) => `${a} ${b.toLowerCase()}`);
};

/* ---------- product title / description ---------- */
// Progressively shorter versions of the plan name. The title ENDING ("in Pakistan", price) is never sacrificed.
function coreVariants(c) {
  const v = [c];
  const push = (x) => { x = clean(x); if (x && !v.includes(x)) v.push(x); };
  push(noParen(c));
  push(noParen(c).replace(/\bOwn-Account Upgrade\b/i, 'Upgrade'));
  push(noParen(c).replace(/\bOwn-Account Upgrade\b/i, 'Upgrade').replace(/\b(Account|Package|Plan)\b/gi, ''));
  push(noParen(c).replace(/\bOwn-Account Upgrade\b/i, 'Upgrade').replace(/\b(Account|Package|Plan|Premium|Unlimited|Ready|Dedicated)\b/gi, ''));
  push(noParen(c).replace(/\bFull\s+/gi, '').replace(/^(\w+)\b(.*?)\+\s*\1\s+AI\b/i, '$1$2+ AI'));
  return v;
}
function productTitle(p) {
  const c = core(p);
  const tails = isPriced(p)
    ? [` Price in Pakistan – ${rs(num(p))}`, ` in Pakistan – ${rs(num(p))}`, ` Pakistan – ${rs(num(p))}`, ' Price in Pakistan', ' in Pakistan']
    : [' Price in Pakistan – Live PKR Quote', ' in Pakistan – Live PKR Quote', ' Pakistan – Live Quote', ' Price in Pakistan', ' in Pakistan'];
  for (const tail of tails) for (const cv of coreVariants(c)) {
    if (cv.length + tail.length <= MAX_TITLE) return cv + tail;
  }
  // last resort: cut the plan name (never the ending)
  const tail = tails[tails.length - 1];
  return trimDangling(cutWords(noParen(c), MAX_TITLE - tail.length)) + tail;
}

function productDesc(p) {
  const c = core(p);
  const acct = acctShort(p.accountType, p.categorySlug);
  const warr = p.warranty ? warrShort(p.warranty) : '';
  let lead;
  if (isPriced(p)) {
    const cheap = num(p) <= CHEAP_MAX ? 'Cheap ' : '';
    lead = `${cheap}${noParen(c)} price in Pakistan: ${rs(num(p))}.`;
  } else lead = `Get a live PKR quote for ${noParen(c)} in Pakistan.`;
  const facts = [acct, warr].filter(Boolean).join(', ');
  const cands = [
    `${lead} ${facts}. Pay with ${PAY}. Order on WhatsApp.`,
    `${lead} ${facts}. Pay with ${PAY}.`,
    `${lead} ${facts}. Pay via JazzCash or EasyPaisa.`,
    `${lead} ${warr ? warr + '. ' : ''}Pay with ${PAY}. Order on WhatsApp.`,
    `${lead} ${warr ? warr + '. ' : ''}Pay via JazzCash or EasyPaisa. Order on WhatsApp.`,
    `${lead} Pay via JazzCash or EasyPaisa. Order on WhatsApp.`,
    lead,
  ].map((s) => s.replace(/\s+\./g, '.').replace(/\.\./g, '.').replace(/,\s*\./g, '.'));
  return first(cands, MAX_DESC) || cutWords(lead, MAX_DESC);
}

/* ---------- richer on-page description (review sheet / optional use) ---------- */
function onPage(p) {
  const c = core(p), acct = acctShort(p.accountType, p.categorySlug), warr = p.warranty ? warrShort(p.warranty) : '';
  const madeToOrder = /made-to-order|business hours|\bhours?\b/i.test(p.deliveryTime || '');
  const price = isPriced(p) ? `${c} price in Pakistan is ${rs(num(p))} on PakAITools.` : `${c} is quoted live in PKR on PakAITools because rates change often.`;
  const parts = [price];
  if (acct) parts.push(`${acct}${warr ? ' with ' + warr : ''}.`);
  parts.push(`Pay in PKR with ${PAY}; no international card needed.`);
  parts.push(madeToOrder ? 'Message WhatsApp support to confirm timing before you pay.' : 'Order on WhatsApp; delivery within 15 minutes after payment verification.');
  return parts.join(' ');
}
function keywords(p, brandName) {
  const c = core(p), b = brandName || c.split(' ').slice(0, 2).join(' ');
  return [
    `${b} price in Pakistan`,
    `buy ${c.toLowerCase()} Pakistan`,
    `${b} ${isPriced(p) && num(p) <= CHEAP_MAX ? 'cheap ' : ''}subscription Pakistan`,
    `${b} JazzCash EasyPaisa`,
    `${b} without credit card Pakistan`,
  ].join(' | ');
}

/* ---------- hubs ---------- */
const brandNameBySlug = new Map(hubs.brands.map((b) => [b.brandSlug, b.brandSlug === 'claude' ? 'Claude Pro' : b.name]));
const plansOfBrand = (slug) => [...products.filter((p) => p.brandSlug === slug), ...merged.filter((m) => m.brandSlug === slug)];
const minPrice = (list) => {
  const n = list.filter(isPriced).map(num);
  return n.length ? Math.min(...n) : null;
};
function brandDisplayForSeo(b) {
  if (b.brandSlug === 'claude') return 'Claude Pro';
  return b.name;
}
function brandTitle(b) {
  const name = brandDisplayForSeo(b);
  const min = minPrice(plansOfBrand(b.brandSlug));
  // Avoid repeating "Pakistan ... in Pakistan" (e.g. Pakistan eSIM)
  if (/^pakistan\b/i.test(name)) {
    const cands = min
      ? [`${name} Price – From ${rs(min)} (PKR)`, `${name} Price – From ${rs(min)}`]
      : [`${name} Price – Live PKR Quotes`];
    return first(cands, MAX_TITLE) || cutWords(`${name} Price`, MAX_TITLE);
  }
  const cands = min
    ? [`${name} Price in Pakistan – From ${rs(min)} (PKR)`, `${name} Price in Pakistan – From ${rs(min)}`, `${name} Price in Pakistan (PKR)`]
    : [`${name} Price in Pakistan – Live PKR Quotes`, `${name} Price in Pakistan (PKR)`];
  return first(cands, MAX_TITLE) || cutWords(`${name} Price in Pakistan`, MAX_TITLE);
}
function brandDesc(b) {
  const name = brandDisplayForSeo(b);
  const list = plansOfBrand(b.brandSlug);
  const min = minPrice(list), n = list.filter(isPriced).map(num), max = n.length ? Math.max(...n) : null;
  const inPk = /^pakistan\b/i.test(name) ? '' : ' in Pakistan';
  const lead = min && max && min !== max ? `Compare ${name} plans${inPk} from ${rs(min)} to ${rs(max)}.` : min ? `${name} price${inPk}: ${rs(min)}.` : `Get live PKR quotes for ${name}${inPk}.`;
  const cands = [
    `${lead} Warranty shown for every plan. Pay with ${PAY}. Order on WhatsApp.`,
    `${lead} Warranty shown per plan. Pay via JazzCash or EasyPaisa. Order on WhatsApp.`,
    `${lead} Pay via JazzCash or EasyPaisa. Order on WhatsApp.`,
    lead,
  ];
  return first(cands, MAX_DESC) || cutWords(lead, MAX_DESC);
}
function categoryDesc(c) {
  const all = [...products.filter((p) => p.categorySlug === c.slug), ...merged.filter((m) => m.categorySlug === c.slug)];
  const min = minPrice(all);
  const nice = c.slug === 'esim' ? 'Travel eSIM' : clean(c.h1.replace(/\s+Price in Pakistan$/i, ''));
  const lead = min ? `Buy ${nice} plans in Pakistan from ${rs(min)}.` : `Buy ${nice} plans in Pakistan at PKR prices.`;
  const cands = [
    `${lead} Pay with ${PAY}. Warranty shown per plan. Order on WhatsApp.`,
    `${lead} Pay via JazzCash or EasyPaisa. Warranty shown per plan.`,
    `${lead} Pay via JazzCash or EasyPaisa.`,
    lead,
  ];
  return first(cands, MAX_DESC) || cutWords(lead, MAX_DESC);
}

/* ---------- apply ---------- */
const rows = [];
let changed = 0;
const seenTitles = new Map();

for (const p of products) {
  const ov = overrides[p.slug] || {};
  const prevTitle = p.seoTitle, prevDesc = p.metaDesc;
  let t = ov.seoTitle || productTitle(p);
  if (seenTitles.has(t)) { // keep titles unique across pages, without ever losing "in Pakistan"
    const full = clean(core(p).replace(/[()]/g, ''));
    const priceTail = isPriced(p) ? ` in Pakistan – ${rs(num(p))}` : ' in Pakistan – Live Quote';
    const opts = [
      trimDangling(cutWords(full, MAX_TITLE - ' in Pakistan'.length)) + ' in Pakistan',
      trimDangling(cutWords(full, MAX_TITLE - priceTail.length)) + priceTail,
    ];
    t = opts.find((o) => !seenTitles.has(o)) || opts[1];
  }
  seenTitles.set(t, p.slug);
  const d = ov.metaDesc || productDesc(p);
  if (p.seoTitle !== t || p.metaDesc !== d) changed++;
  p.seoTitle = t; p.metaDesc = d;
  rows.push({ type: 'product', url: `/product/${p.slug}/`, prevTitle, title: t, prevDesc, desc: d, h1: p.h1, onPage: onPage(p), kw: keywords(p, brandNameBySlug.get(p.brandSlug)) });
}
for (const b of hubs.brands) {
  const prevTitle = b.seoTitle, prevDesc = b.metaDesc, t = brandTitle(b), d = brandDesc(b);
  // Keep Title/H1 consistent on pakistan-esim and claude
  if (b.brandSlug === 'pakistan-esim' && b.h1 === 'Pakistan eSIM Price in Pakistan') {
    b.h1 = 'Pakistan eSIM Price – Travel Data Plans';
  }
  if (b.seoTitle !== t || b.metaDesc !== d) changed++;
  b.seoTitle = t; b.metaDesc = d;
  const kwName = brandDisplayForSeo(b);
  rows.push({ type: 'brand hub', url: b.url || `/${b.categorySlug}/${b.brandSlug}/`, prevTitle, title: t, prevDesc, desc: d, h1: b.h1, onPage: b.answer, kw: `${kwName} price in Pakistan | buy ${kwName} Pakistan | ${kwName} JazzCash EasyPaisa | cheap ${kwName} Pakistan` });
}
for (const c of hubs.categories) {
  const prevDesc = c.metaDesc, d = categoryDesc(c);
  if (c.slug === 'esim') {
    c.seoTitle = 'Travel eSIM Price in Pakistan';
    c.h1 = 'Travel eSIM Price in Pakistan';
  }
  if (c.metaDesc !== d) changed++;
  c.metaDesc = d;
  rows.push({ type: 'category hub', url: c.url || `/${c.slug}/`, prevTitle: c.seoTitle, title: c.seoTitle + '  (title built in app/[category]/page.tsx)', prevDesc, desc: d, h1: c.h1, onPage: c.answer, kw: `${c.h1.replace(/ Price in Pakistan$/i, '')} price in Pakistan | buy ${c.h1.replace(/ Price in Pakistan$/i, '').toLowerCase()} Pakistan | cheap ${c.h1.replace(/ Price in Pakistan$/i, '').toLowerCase()} Pakistan` });
}
wr('products.json', products);
wr('hubs.json', hubs);
console.log(`apply-pakistan-intent-seo: ${products.length} products, ${hubs.brands.length} brand hubs, ${hubs.categories.length} categories (${changed} changed)`);

const badT = products.filter((p) => p.seoTitle.length > MAX_TITLE).length;
const badD = products.filter((p) => p.metaDesc.length > MAX_DESC + 5).length;
console.log(`checks: titles >${MAX_TITLE}: ${badT} | descriptions >${MAX_DESC + 5}: ${badD} | unique titles: ${new Set(products.map((p) => p.seoTitle)).size}/${products.length}`);

if (CSV_OUT) {
  const homeOnPage = sitePages?.home?.a || 'PakAITools sells AI tools and digital subscriptions in Pakistan at fixed PKR prices. Choose from ChatGPT, Claude, Canva Pro, Gemini, CapCut, Netflix, VPNs and more across 15 categories. Pay locally with JazzCash, EasyPaisa or SadaPay, with no international card needed. Every plan shows its duration, account type and warranty before you order, and support is available on WhatsApp.';
  rows.unshift({ type: 'home', url: '/', prevTitle: 'AI Tools & Digital Subscriptions in Pakistan | PakAITools', title: 'Cheap AI Tools & Subscriptions in Pakistan | PakAITools', prevDesc: 'Buy AI tools, VPNs, design apps and streaming plans in Pakistan at fixed PKR prices. Pay via JazzCash, EasyPaisa or SadaPay. Fast delivery.', desc: 'Buy cheap AI tools in Pakistan: ChatGPT, Claude, Canva Pro, Gemini, CapCut & Netflix at fixed PKR prices. Pay via JazzCash, EasyPaisa or SadaPay.', h1: 'AI Tools & Digital Subscriptions in Pakistan, Priced in PKR', onPage: homeOnPage, kw: 'cheap AI tools Pakistan | AI subscriptions Pakistan PKR | buy ChatGPT Plus Pakistan | Canva Pro price in Pakistan' });
  const q = (s) => '"' + String(s ?? '').replace(/"/g, '""') + '"';
  const head = ['Type', 'URL', 'Current title', 'NEW title', 'New title chars', 'Current description', 'NEW meta description', 'New desc chars', 'H1', 'On-page description (suggested)', 'Focus & related keywords (Pakistan intent)'];
  const lines = [head.map(q).join(',')];
  for (const r of rows) lines.push([r.type, r.url, r.prevTitle, r.title, r.title.length, r.prevDesc, r.desc, r.desc.length, r.h1, r.onPage, r.kw].map(q).join(','));
  fs.writeFileSync(CSV_OUT, '\ufeff' + lines.join('\r\n'), 'utf8');
  console.log('CSV written:', CSV_OUT, `(${rows.length} rows)`);
}
