import fs from 'node:fs';
import path from 'node:path';

const ROOT_DIR = process.cwd();
const DATA_DIR = path.join(ROOT_DIR, 'data');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

// Load catalog data
const categories = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'categories.json'), 'utf8'));
const products = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'products.json'), 'utf8'));
const brands = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'brands.json'), 'utf8'));
const hubs = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'hubs.json'), 'utf8'));
const blogs = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'blogs.json'), 'utf8'));
const comparisons = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'comparisons.json'), 'utf8'));
const mergedPlans = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'merged_plans.json'), 'utf8'));

const SITE_URL = 'https://pakaitools.store';

// 1. Build llms.txt
function buildLlmsTxt() {
  const guideItems = Array.isArray(blogs.items) ? blogs.items : [];
  const compItems = Array.isArray(comparisons.items) ? comparisons.items : [];
  const totalPlans = products.length + mergedPlans.length;

  let out = `# PakAITools

> PakAITools (https://pakaitools.store) is an independent Pakistani digital software marketplace offering ${totalPlans} software plans across AI tools, VPNs, design software, streaming subscriptions, and developer APIs with fixed PKR pricing, upfront warranty coverage, local payment support (JazzCash, EasyPaisa, SadaPay, NayaPay, Raast), and delivery within 15 minutes after payment verification.

- Site: https://pakaitools.store
- Founder: Moheez Kiani
- Primary WhatsApp Support: +92 321 9305619 (reply within 5 minutes)
- Official Email: support@pakaitools.store (reply within 1 hour)
- Location: Rawalpindi / Islamabad, Pakistan
- Operating Hours: Monday – Sunday, 6:00 AM – 2:00 AM PKT (UTC+5)
- Payment Methods: JazzCash, EasyPaisa, SadaPay, NayaPay, Raast / bank transfer, Binance Pay (USDT)
- Full Machine-Readable Knowledge Base: https://pakaitools.store/llms-full.txt

## Key Resource Pages
- [Full Price List](${SITE_URL}/price-list/): Complete catalog of plans with fixed PKR pricing and warranty details.
- [Categories Directory](${SITE_URL}/categories/): 15 curated digital software categories.
- [Payment Methods](${SITE_URL}/payment-methods/): Comprehensive local wallet and bank transfer guide.
- [Refund & Warranty Policy](${SITE_URL}/refund-warranty-policy/): Upfront plan warranties, replacement procedures, and pro-rata refunds.
- [About Us](${SITE_URL}/about/): Company background, founder details, and order lifecycle.
- [Contact Support](${SITE_URL}/contact/): Direct WhatsApp desk, support hours, and warranty claim instructions.
- [Buying Guides Hub](${SITE_URL}/blog/): 16 comprehensive purchasing guides for Pakistan digital workers.
- [Plan Comparisons Hub](${SITE_URL}/compare/): 20 side-by-side feature and price comparisons.

## Categories (${categories.length})
`;

  for (const cat of categories) {
    const catProducts = products.filter((p) => p.categorySlug === cat.slug);
    const catBrands = brands.filter((b) => b.categorySlug === cat.slug);
    out += `- [${cat.name}](${SITE_URL}/${cat.slug}/): ${catBrands.length} brands, ${catProducts.length} plans. Fixed PKR pricing with local warranty.\n`;
  }

  out += `\n## Buying Guides (${guideItems.length})\n`;
  for (const guide of guideItems) {
    const summary = (guide.summary || guide.desc || guide.metaDesc || '').replace(/\*\*/g, '').slice(0, 160);
    out += `- [${guide.title}](${SITE_URL}/blog/${guide.slug}/): ${summary}\n`;
  }

  out += `\n## Plan Comparisons (${compItems.length})\n`;
  for (const comp of compItems) {
    const verdict = (comp.verdict || comp.metaDesc || '').replace(/\*\*/g, '').slice(0, 160);
    out += `- [${comp.rawTitle || comp.h1}](${SITE_URL}/compare/${comp.slug}/): ${verdict}\n`;
  }

  out += `\n## Popular Plans in Pakistan\n`;
  const popular = products.slice(0, 12);
  for (const p of popular) {
    out += `- [${p.name}](${SITE_URL}/product/${p.slug}/): Rs. ${(p.price || 0).toLocaleString('en-PK')} (${p.duration || '1 Month'}) - Warranty: ${p.warranty}\n`;
  }

  return out.trim() + '\n';
}

// 2. Build llms-full.txt
function buildLlmsFullTxt() {
  const guideItems = Array.isArray(blogs.items) ? blogs.items : [];
  const compItems = Array.isArray(comparisons.items) ? comparisons.items : [];
  const brandHubs = hubs.brands || [];

  let out = `# PakAITools – Complete Knowledge Base & Product Directory

PakAITools (https://pakaitools.store) is Pakistan's independent digital subscription marketplace.
Founder & Operator: Moheez Kiani
Official WhatsApp: +92 321 9305619 (reply within 5 minutes)
Official Email: support@pakaitools.store (reply within 1 hour)
Support Schedule: Monday to Sunday, 6:00 AM – 2:00 AM PKT (UTC+5)
Currencies Accepted: Fixed Pakistani Rupee (PKR), USD via Binance Pay (USDT)
Domestic Payment Methods: JazzCash, EasyPaisa, SadaPay, NayaPay, Raast / Pakistani Bank Transfers
Standard Delivery Window: Delivery within 15 minutes after payment verification during business hours.

---

## 1. Operating Policies & Rules

### Order Lifecycle
1. Customer reviews plan specifications, warranty terms, and account type on pakaitools.store.
2. Customer messages official WhatsApp (+92 321 9305619) with the chosen plan name.
3. Support provides official domestic payment account details (JazzCash, EasyPaisa, SadaPay, NayaPay, Raast).
4. Customer transfers exact PKR amount and shares screenshot / transaction ID.
5. Support verifies payment within 2 to 5 minutes.
6. Support dispatches subscription credentials, invite link, or license key via WhatsApp within 15 minutes after payment verification for ready stock.
7. Customer confirms successful access; warranty window begins.

### Account Types
- **Full Private Account:** Dedicated login credentials exclusively assigned to the customer. Customer may change passwords and save private workflows.
- **Shared / Slot Profile:** Cost-effective individual profile slot in a multi-user family or business plan. Assigned with a private PIN. Changing master account passwords or recovery details is strictly prohibited and voids warranty.
- **Own-Account Upgrade:** The subscription is applied to customer's personal email via official workspace invite or voucher code. No passwords required for invites; if direct billing assistance is required, credentials are used temporarily and customer is instructed to change passwords immediately after delivery.
- **API Keys & eSIMs:** Delivered as digital API tokens, license keys, or QR activation codes.

### Warranty & Refund Rules
- Every plan has an explicit warranty period stated upfront (e.g., 25 days, 30 days, 6 months, 1 year).
- If an account experiences vendor restrictions or login downtime during warranty, support replaces or restores it within 24 hours.
- If a replacement cannot be provided, a fair pro-rata refund or store credit is issued for unused days.

---

## 2. Software Categories & Brand Hubs

`;

  for (const cat of categories) {
    const catProducts = products.filter((p) => p.categorySlug === cat.slug);
    const catBrands = brands.filter((b) => b.categorySlug === cat.slug);
    out += `### ${cat.name}\n`;
    out += `URL: ${SITE_URL}/${cat.slug}/\n`;
    out += `Summary: ${catBrands.length} brands, ${catProducts.length} plans available with fixed PKR pricing.\n`;
    out += `Brands in this category: ${catBrands.map((b) => b.displayName).join(', ')}\n\n`;
  }

  out += `---

## 3. Brand Hubs Directory (${brandHubs.length} Hubs)

`;

  for (const hub of brandHubs) {
    const hubProds = products.filter((p) => p.brandSlug === hub.brandSlug);
    out += `### ${hub.name}\n`;
    out += `URL: ${SITE_URL}${hub.url}\n`;
    out += `Category: ${hub.categorySlug}\n`;
    out += `Description: ${(hub.answer || hub.metaDesc || '').replace(/\*\*/g, '')}\n`;
    out += `Plans: ${hubProds.map((p) => `${p.name} (Rs. ${(p.price || 0).toLocaleString('en-PK')})`).join('; ')}\n\n`;
  }

  out += `---

## 4. Complete Product Catalog (${products.length} Products)

`;

  for (const p of products) {
    out += `### ${p.name}\n`;
    out += `- Canonical URL: ${SITE_URL}/product/${p.slug}/\n`;
    out += `- Category: ${p.categorySlug} | Brand: ${p.brandSlug}\n`;
    out += `- Price (PKR): Rs. ${(p.price || 0).toLocaleString('en-PK')}\n`;
    out += `- Duration: ${p.duration || '1 Month'}\n`;
    out += `- Warranty: ${p.warranty}\n`;
    out += `- Account Type: ${p.accountType || 'Verified Subscription'}\n`;
    out += `- Summary: ${(p.answer || p.metaDesc || '').replace(/\*\*/g, '')}\n`;
    if (p.quickFacts && typeof p.quickFacts === 'object') {
      const facts = Object.entries(p.quickFacts)
        .map(([k, v]) => `${k}: ${v}`)
        .join(' | ');
      out += `- Quick Facts: ${facts}\n`;
    }
    out += `\n`;
  }

  out += `---

## 5. Buying Guides (${guideItems.length} Comprehensive Guides)

`;

  for (const g of guideItems) {
    out += `### ${g.title}\n`;
    out += `- URL: ${SITE_URL}/blog/${g.slug}/\n`;
    out += `- Summary: ${(g.summary || g.desc || g.metaDesc || '').replace(/\*\*/g, '')}\n`;
    out += `\n`;
  }

  out += `---

## 6. Plan Comparisons (${compItems.length} Head-to-Head Comparisons)

`;

  for (const c of compItems) {
    out += `### ${c.rawTitle || c.h1}\n`;
    out += `- URL: ${SITE_URL}/compare/${c.slug}/\n`;
    out += `- Category: ${c.category}\n`;
    out += `- Verdict: ${(c.verdict || c.metaDesc || '').replace(/\*\*/g, '')}\n`;
    out += `\n`;
  }

  return out.trim() + '\n';
}

// Generate files
const llmsTxt = buildLlmsTxt();
const llmsFullTxt = buildLlmsFullTxt();

fs.writeFileSync(path.join(PUBLIC_DIR, 'llms.txt'), llmsTxt, 'utf8');
fs.writeFileSync(path.join(PUBLIC_DIR, 'llms-full.txt'), llmsFullTxt, 'utf8');

console.log(`Generated public/llms.txt (${llmsTxt.length} bytes, ${llmsTxt.split('\n').length} lines)`);
console.log(`Generated public/llms-full.txt (${llmsFullTxt.length} bytes, ${llmsFullTxt.split('\n').length} lines)`);
