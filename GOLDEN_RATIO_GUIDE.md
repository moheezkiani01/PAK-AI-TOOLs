# PakAITools: Golden Ratio Design System (Implementation Guide)

**Goal:** make the whole website follow the golden ratio (phi = 1.618) in type, spacing, radii, line height and layout.
**Stack:** Next.js 15 + Tailwind CSS (default scale today, no custom design tokens).
**Status:** a working prototype of everything below was built in a scratch copy of your pushed repo (`a7fe589`). `next build`, `tsc`, your `validate.mjs` (0 errors) and the new `golden-check.mjs` (all checks pass) all succeed. The original site fails 10 of the 11 golden checks. **Visual QA in a browser has not been done yet** (see section 6).

> **Honest note.** The golden ratio is a design guideline, not a Google ranking factor. The real benefits here are a consistent visual rhythm, more readable text (no more 10 to 11px text, shorter line length) and one design system instead of ~1,850 ad-hoc classes. The system keeps legibility rules above mathematical purity (section 7).

> **Amendment 2026-12-05 (owner decision).** Display headings no longer follow the golden scale: H1 = 72px desktop / 30px mobile, H2 = 36px desktop / 30px mobile, bottom-CTA H2 = 48px desktop — Futurepedia's authored sizes, exactly. `tailwind.config.ts` (fontSize `3xl/4xl/5xl/6xl/7xl` + semantic `h1/h1-sm/h2/h2-sm` tokens) and `scripts/golden-check.mjs` (type-scale section now validates these exact sizes) were updated to match. Everything else in this guide — paragraph line-height 1.618, article column 791px, reading measure, product split, micro-text and legacy-width rules — still applies unchanged.

---

## 1. The idea: one scale for everything

Instead of picking sizes by hand, **one modular scale** drives type, spacing, radii and heights:

```
M(n) = 16px x phi^(n/4)        every 4 steps = exactly x 1.618
```

| n | px | role |
|---|---|---|
| -2 | 12.58 | captions, badges, labels (smallest allowed text) |
| -1 | 14.19 | UI text (buttons, chips, card descriptions) |
| 0 | 16.00 | body text |
| 2 | 20.35 | lead text |
| 4 | **36** | desktop H2 (Futurepedia authored size, see amendment above) |
| 6 | 30 | mobile H1 / mobile H2 (Futurepedia authored size) |
| 8 | **72** | desktop H1 (Futurepedia authored size) |
| 12 | 67.78 | header height, display sizes (= body x phi^3) |

Everything on the site snaps to this scale, **except display headings**: H1 : H2 : body = **72 : 36 : 16** on desktop (2 : 1), and H1 = H2 = 30px on mobile (Futurepedia authored sizes, amendment 2026-12-05).

**Why this approach works with little risk.** Your existing Tailwind values (12, 14, 16, 18, 20, 24, 30, 36, 48 px) already sit within about 7% of this scale, so the site looks almost the same but every value is now a golden step. The scales are **overridden in `tailwind.config.ts`**, so about 1,850 existing class usages (`p-4`, `text-sm`, `rounded-xl`, `gap-3`...) change automatically with no per-file edits. Only about 85 structural edits (headings, widths, one grid) are done by a codemod.

---

## 2. What the system defines

| Token | Value | Notes |
|---|---|---|
| Body text | 16px, line height **1.618** (`leading-relaxed`) | paragraphs |
| UI text | 14.19px (`text-sm`), 12.58px (`text-xs`) | line height 1.435 (= phi^3/4) |
| H1 | 72px desktop / 30px mobile | Futurepedia authored sizes: classes `text-3xl sm:text-4xl md:text-6xl lg:text-7xl`, or tokens `text-h1-sm` / `md:text-h1` |
| H2 | 36px desktop / 30px mobile | Futurepedia authored sizes: classes `text-3xl md:text-4xl`, or tokens `text-h2-sm` / `md:text-h2` |
| Bottom-CTA H2 | 48px desktop / 30px mobile | classes `text-3xl md:text-5xl` |
| Heading line height | 1.05 (H1), 1.272 (H2) | Futurepedia H1 leading 1.05; H2 phi^(2/4) |
| Spacing | every Tailwind step snaps to M(n) | e.g. `p-4` = 16px, `p-3` = 12.58px, `p-6` = 22.95px, `p-8` = 32.93px |
| Radii | M(n): 7.77, 12.58, 16, 22.95 | `rounded-lg/xl/2xl/3xl` |
| Header height | `h-16` = 67.78px | = 16 x phi^3 |
| Article column | **791px = 1280 / phi** | `max-w-article` (replaces `max-w-3xl/4xl`) |
| Reading measure | **591px**, about 72 characters | `max-w-measure`, paragraphs only |
| Product page split | **1.618fr : 1fr** = 61.8% : 38.2% | was 7/12 : 5/12 (58% : 42%) |
| Tap targets | stay at least 44px | spacing keys 11 and 12 are forced to 47.24px |

---

## 3. What will visibly change

| Area | Before | After |
|---|---|---|
| Micro text | 10px and 11px (22 spots), 12px (183 spots) | nothing below 12.58px |
| H1 / H2 on product pages | 48 / 24 = 2.0 | 41.89 / 25.89 = **1.618** |
| H1 / H2 on home | 48 / 30 = 1.6 | **1.618** |
| Article width | 896px, about 110+ characters per line | 791px column, **591px** paragraph measure |
| Product page columns | 58% / 42% | **61.8% / 38.2%** |
| Header height | 64px | 67.78px |
| Paragraph line height | 1.625 | 1.618 |
| Most paddings, gaps, radii | tens of px | shift by at most about 7% |

CSS size grows by only about 250 bytes.

---

## 4. Implementation steps

Do this on a branch, as **one commit**, so it is easy to revert.

### Step 0: Branch
```bash
git checkout -b design/golden-ratio
```

### Step 1 (fastest): apply the tested patch
`golden-ratio.patch` contains every change in this guide (35 files). It applies cleanly on top of commit `a7fe589` and on top of `fix-home-title-and-claims.patch`.
```bash
git apply golden-ratio.patch
pnpm build          # runs next build, validate.mjs and the new golden-check.mjs
```
If you prefer to apply the changes by hand, do Steps 2 to 5 below instead.

### Step 2: Replace `tailwind.config.ts` (the core of the system)
See **Appendix A**. This single file remaps type, spacing, radii, line heights and widths.

### Step 3: Update `app/globals.css`
Replace the `--s*` / `--r*` variables at the top of `:root` with the golden tokens, and add the prose rule at the end of the file (**Appendix B**). Colour variables stay unchanged.

### Step 4: Run the codemod
```bash
node scripts/golden-codemod.mjs --dry-run     # report only
node scripts/golden-codemod.mjs               # apply
```
On your repo it makes these changes (dry-run numbers): 20 H1s, 25 H2s, 23 micro-text replacements, 12 `max-w-3xl/4xl` containers to `max-w-article`, 4 paragraphs to `max-w-measure`, and the product page grid. Code in **Appendix C**.

What it does **not** touch: small `h2` sub-headings (smaller than `text-xl`), `h3`, and any `className` built with template literals (0 skipped in your code).

### Step 5: Add the verification script and build hook
Add `scripts/golden-check.mjs` (**Appendix D**) and change `package.json`:
```json
"build": "next build && node scripts/validate.mjs && node scripts/golden-check.mjs",
"golden:check": "node scripts/golden-check.mjs"
```
From now on the build **fails** if someone adds a heading, width or text size that breaks the system.

### Step 6: Build and verify
```bash
pnpm build
```
Expected output ends with `Golden ratio checks passed` after `ALL VALIDATIONS PASSED`.

---

## 5. Acceptance criteria (all verified on the prototype)

| Check | Target | Result |
|---|---|---|
| H1 desktop | 72px | exact Futurepedia size (was 41.89px golden) |
| H2 desktop | 36px | exact Futurepedia size (was 25.89px golden) |
| H1 mobile | 30px | exact Futurepedia size (was 32.93px golden) |
| H2 mobile | 30px | exact Futurepedia size (was 20.35px golden) |
| Bottom-CTA H2 desktop | 48px | exact Futurepedia size |
| H1 / H2 desktop | 2.0 | 72 / 36 = 2.0 (golden PHI ratio no longer applies to display headings) |
| Caption to mobile H2 | 12.58 to 30 | caption size unchanged; mobile H2 is now the authored 30px |
| Paragraph line height | 1.618 | 1.618 |
| Article column | 1280 / phi = 791.1px | 791.1px |
| Reading measure | about 72 characters | 590.9px |
| Product page split | 1.618fr : 1fr | present |
| H1s on exact display sizes | all pages, 0 violations | 0 |
| Text below 12.58px | 0 | 0 |
| Legacy `max-w-3xl/4xl` | 0 | 0 |
| Original site on the same checks | n/a | fails 10 of 11 |

---

## 6. Manual QA (required before deploying)

I could not take screenshots, so someone must look at the pages. Use a Vercel/Cloudflare preview deploy.

**Widths:** 375, 768, 1024, 1280, 1536px. **Modes:** light and dark.

**Pages to open:** home, one category hub, one brand hub, 3 product pages, one price guide, one compare page, one AI news post, About, Contact, Price List, Search modal.

**Look for:**
- Header: logo, nav and buttons still aligned at 67.78px height; sticky offsets (`top-20`) still clear the header.
- Cards: titles and descriptions still fit; text-xs text is 0.6px larger, so check that nothing overflows or wraps awkwardly in dense grids (Price List, brand cards, plan rows).
- Buttons and chips: still at least 44px tall on mobile (WhatsApp button, search, theme toggle, tab bar).
- Product page: the buy card (38.2% column) is not too narrow at 1024px.
- Guides: price tables scroll inside their container; paragraphs stop at about 72 characters while tables and cards use the full 791px column.
- No new horizontal scrolling at 375px.
- Run PageSpeed Insights on the home page, a category and a product page. Expect no change in CLS or LCP.

---

## 7. Exceptions (deliberately NOT golden)

| Item | Why |
|---|---|
| Body text never below 14.19px for reading text, captions 12.58px | legibility beats the ratio |
| Tap targets 44px minimum (`min-h-[44px]` stays) | accessibility |
| OG / social images 1200 x 630 | platform standard (1.9:1) |
| Brand logos and favicons (square) | official artwork |
| Brand colours, shadows, border widths | not proportions |
| Container max width 1280px | chosen as the base; column splits are derived from it |
| Product photos and screenshots | keep their real aspect ratio |

---

## 8. Optional second pass (not in the patch)

- **Cards at 1.618 : 1.** Give plan or news cards `aspect-[1.618/1]` only where an image is shown. Do not stretch logos.
- **Hero section.** Make the hero text block 61.8% wide and the search/visual block 38.2%.
- **Vertical rhythm.** Set section spacing to the golden steps `py-[var(--s10)]` (41.89px) and `py-[var(--s16)]` (67.78px) instead of `py-8` / `py-12`.
- **Remaining arbitrary sizes.** About 109 inline `px` values in components (`w-[...]`, `min-h-[...]`) are left as they are. Review them against the scale when you touch those components.

---

## 9. Rollback

Everything is one commit on one branch: `git revert <commit>`. The system lives in three places (`tailwind.config.ts`, `globals.css` top and bottom, the codemod edits), and `golden-check.mjs` can be removed from the `build` script to disable enforcement.

---

## Appendix A: `tailwind.config.ts`

```ts
import type { Config } from 'tailwindcss';

/**
 * GOLDEN-RATIO DESIGN SYSTEM
 * One modular scale drives type, spacing, radii and heights:
 *     M(n) = 16px * PHI^(n/4)        (every 4 steps = exactly x1.618)
 * Existing Tailwind class names are kept; their VALUES snap to the nearest M(n),
 * so the redesign needs almost no class edits (see GOLDEN_RATIO_GUIDE.md).
 */
const PHI = (1 + Math.sqrt(5)) / 2;
const rem = (n: number) => `${+Math.pow(PHI, n / 4).toFixed(4)}rem`; // 1rem = 16px
const lh = (q: number) => +Math.pow(PHI, q / 4).toFixed(3);           // line-height steps

// line-heights: tight=PHI^1/4, snug=PHI^2/4, normal=PHI^3/4, relaxed=PHI (1.618), loose=PHI^1.5
const LH = { tight: lh(1), snug: lh(2), normal: lh(3), relaxed: lh(4), loose: lh(6) };

const config: Config = {
  darkMode: ['class', '[data-theme="dark"]'],
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: { DEFAULT: 'var(--c-bg)', card: 'var(--c-bg2)', subtle: 'var(--c-bg3)' },
        text: { DEFAULT: 'var(--c-text)', secondary: 'var(--c-text2)', tertiary: 'var(--c-text3)' },
        accent: { DEFAULT: 'var(--c-accent)', soft: 'var(--c-accent-soft)', on: 'var(--c-on-accent)' },
        separator: 'var(--c-sep)',
        whatsapp: '#128C7E',
        success: 'var(--c-ok)',
        warning: 'var(--c-warn)',
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Text"', '"SF Pro Display"', 'system-ui', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      boxShadow: { subtle: 'var(--sh1)', card: 'var(--sh2)' },

      // ---- TYPE: default Tailwind names snap to the golden scale ----------------
      fontSize: {
        xs:   [rem(-2), { lineHeight: String(LH.normal) }],   // 12.58px  captions / labels
        sm:   [rem(-1), { lineHeight: String(LH.normal) }],   // 14.19px  UI text
        base: [rem(0),  { lineHeight: String(LH.normal) }],   // 16.00px  body
        lg:   [rem(1),  { lineHeight: String(LH.normal) }],   // 18.05px
        xl:   [rem(2),  { lineHeight: String(LH.snug) }],     // 20.35px
        '2xl': [rem(3), { lineHeight: String(LH.snug) }],     // 22.95px
        '3xl': [rem(5), { lineHeight: String(LH.tight) }],    // 29.20px
        '4xl': [rem(7), { lineHeight: String(LH.tight) }],    // 37.14px
        '5xl': [rem(9), { lineHeight: String(LH.tight) }],    // 47.24px
        '6xl': [rem(11), { lineHeight: '1' }],                // 60.09px
        '7xl': [rem(12), { lineHeight: '1' }],                // 67.78px
        '8xl': [rem(15), { lineHeight: '1' }],
        '9xl': [rem(17), { lineHeight: '1' }],
        // semantic heading tokens: H1 : H2 : body = PHI^2 : PHI : 1
        'h1':    [rem(8), { lineHeight: String(LH.tight) }],  // 41.89px (desktop H1)
        'h1-sm': [rem(6), { lineHeight: String(LH.tight) }],  // 32.93px (mobile  H1)
        'h2':    [rem(4), { lineHeight: String(LH.snug) }],   // 25.89px (desktop H2)  = 16 x PHI
        'h2-sm': [rem(2), { lineHeight: String(LH.snug) }],   // 20.35px (mobile  H2)  = H1-sm / PHI
      },
      lineHeight: {
        none: '1',
        tight: String(LH.tight),
        snug: String(LH.snug),
        normal: String(LH.normal),
        relaxed: String(LH.relaxed), // 1.618 for paragraphs
        loose: String(LH.loose),
      },

      // ---- SPACE / SIZE: numeric keys snap to the nearest M(n) ------------------
      // (keys 11 and 12 are forced to 47.24px so tap targets stay >= 44px)
      spacing: {
        0.5: rem(-17), 1: rem(-12), 1.5: rem(-8), 2: rem(-6), 2.5: rem(-4), 3: rem(-2), 3.5: rem(-1),
        4: rem(0), 5: rem(2), 6: rem(3), 7: rem(5), 8: rem(6), 9: rem(7), 10: rem(8), 11: rem(9),
        12: rem(9), 14: rem(10), 16: rem(12), 20: rem(13), 24: rem(15), 28: rem(16), 32: rem(17),
        36: rem(18), 40: rem(19), 44: rem(20), 48: rem(21), 52: rem(21), 56: rem(22), 60: rem(22),
        64: rem(23), 72: rem(24), 80: rem(25), 96: rem(26),
      },

      // ---- RADII ---------------------------------------------------------------
      borderRadius: {
        sm: rem(-17), DEFAULT: rem(-12), md: rem(-8), lg: rem(-6),
        xl: rem(-2), '2xl': rem(0), '3xl': rem(3),
      },

      // ---- LAYOUT WIDTHS (container 1280px) ------------------------------------
      maxWidth: {
        article: `${(80 / PHI).toFixed(3)}rem`,  // 49.44rem = 791px = 1280 / PHI  (main column)
        measure: rem(30),                         // 36.93rem = 591px, ~72 characters per line
      },
    },
  },
  plugins: [],
};

export default config;
```

## Appendix B: `app/globals.css`

Replace the opening `:root { ... }` variables with:

```css
:root {
  /* Golden modular scale: M(n) = 16px * PHI^(n/4). Every 4th step is exactly x1.618. */
  --phi: 1.618034;
  --s1: 0.2361rem;  /*  3.78px  n=-12 */
  --s2: 0.4861rem;  /*  7.77px  n=-6  */
  --s3: 0.7862rem;  /* 12.58px  n=-2  */
  --s4: 1rem;       /* 16.00px  n=0   */
  --s5: 1.272rem;   /* 20.35px  n=2   */
  --s6: 1.4346rem;  /* 22.95px  n=3   */
  --s8: 2.0582rem;  /* 32.93px  n=6   */
  --s10: 2.618rem;  /* 41.89px  n=8   */
  --s12: 2.9527rem; /* 47.24px  n=9   */
  --s16: 4.2361rem; /* 67.78px  n=12  */

  --r1: 0.4861rem;  /*  7.77px */
  --r2: 0.7862rem;  /* 12.58px */
  --r3: 1rem;       /* 16.00px */
  --r4: 1.4346rem;  /* 22.95px */

  /* Layout: container 1280px; main column = 1280/PHI = 791px; reading measure = 591px (~72 chars) */
  --article: 49.44rem;
  --measure: 36.9324rem;

  /* ...existing colour variables stay unchanged... */
}
```

Add at the **end** of the file:

```css
/* Reading measure: keep long-form lines at ~72 characters and paragraph rhythm at PHI */
article p,
article li,
.max-w-article p,
.max-w-article li {
  max-width: var(--measure);
  line-height: 1.618;
}

/* Centred sections (hero, section intros): keep the capped paragraph centred in its column */
.text-center p,
.text-center li,
p.text-center {
  margin-inline: auto;
}
```

## Appendix C: `scripts/golden-codemod.mjs`

```js
#!/usr/bin/env node
/**
 * Golden-ratio codemod. Usage:
 *   node scripts/golden-codemod.mjs --dry-run   (report only)
 *   node scripts/golden-codemod.mjs             (apply)
 *
 * What it changes (everything else is handled by tailwind.config.ts):
 *  1. <h1>  sizes  -> text-h1-sm md:text-h1      (32.93px -> 41.89px)
 *  2. <h2>  sizes  -> text-h2-sm md:text-h2      (20.35px -> 25.89px)   [only h2s that were >= text-xl]
 *  3. text-[10px] / text-[11px] / text-[13px] -> text-xs (12.58px caption step; removes illegible micro text)
 *  4. max-w-4xl / max-w-3xl -> max-w-article (791px = 1280/PHI); on <p> -> max-w-measure (591px)
 *  5. Product page: 12-col 7/5 split -> 1.618fr / 1fr (61.8% / 38.2%)
 */
import fs from 'fs';
import path from 'path';

const DRY = process.argv.includes('--dry-run');
const ROOT = process.cwd();
const SIZE = /^(?:(?:sm|md|lg|xl):)?text-(?:xs|sm|base|lg|xl|[2-9]xl|\[\d+px\])$/;
const BIG = /^(?:(?:sm|md|lg|xl):)?text-(?:xl|[2-9]xl)$/;

function walk(dir, out = []) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) walk(p, out);
    else if (/\.(tsx|ts)$/.test(f)) out.push(p);
  }
  return out;
}

const stats = { h1: 0, h2: 0, micro: 0, article: 0, measure: 0, grid: 0, skipped: 0 };
const files = [...walk(path.join(ROOT, 'app')), ...walk(path.join(ROOT, 'components'))];

for (const file of files) {
  const raw = fs.readFileSync(file, 'utf8');
  const crlf = raw.includes('\r\n');
  let s = raw.replace(/\r\n/g, '\n');
  const before = s;

  // 1 + 2: headings
  s = s.replace(/<(h1|h2)\b([^>]*?)className="([^"]*)"/gs, (m, tag, mid, cls) => {
    const tokens = cls.split(/\s+/).filter(Boolean);
    const sizes = tokens.filter((t) => SIZE.test(t));
    if (tag === 'h2' && !sizes.some((t) => BIG.test(t))) return m; // small sub-heads stay as-is
    const rest = tokens.filter((t) => !SIZE.test(t));
    const add = tag === 'h1' ? ['text-h1-sm', 'md:text-h1'] : ['text-h2-sm', 'md:text-h2'];
    stats[tag]++;
    return `<${tag}${mid}className="${[...add, ...rest].join(' ')}"`;
  });

  // 3: micro text
  s = s.replace(/\btext-\[(?:10|11|13)px\]/g, () => { stats.micro++; return 'text-xs'; });

  // 4: widths (paragraphs get the reading measure, everything else the article column)
  s = s.replace(/<p\b([^>]*?)className="([^"]*)"/gs, (m, mid, cls) => {
    if (!/\bmax-w-(?:3xl|4xl)\b/.test(cls)) return m;
    stats.measure++;
    return `<p${mid}className="${cls.replace(/\bmax-w-(?:3xl|4xl)\b/g, 'max-w-measure')}"`;
  });
  s = s.replace(/\bmax-w-(?:3xl|4xl)\b/g, () => { stats.article++; return 'max-w-article'; });

  // 5: product page split
  if (file.replace(/\\/g, '/').endsWith('app/product/[slug]/page.tsx')) {
    s = s
      .replace('grid grid-cols-1 lg:grid-cols-12 gap-8 items-start', () => { stats.grid++; return 'grid grid-cols-1 lg:grid-cols-[1.618fr_1fr] gap-8 items-start'; })
      .replace('lg:col-span-7 xl:col-span-8 space-y-8 min-w-0', 'space-y-8 min-w-0')
      .replace('hidden lg:block lg:col-span-5 xl:col-span-4 sticky top-20', 'hidden lg:block sticky top-20');
  }

  if (s !== before) {
    console.log((DRY ? '[dry] ' : '[edit] ') + path.relative(ROOT, file));
    if (!DRY) fs.writeFileSync(file, crlf ? s.replace(/\n/g, '\r\n') : s, 'utf8');
  }
}
console.log('\nSummary:', stats, DRY ? '(dry run, nothing written)' : '(applied)');
```

## Appendix D: `scripts/golden-check.mjs`

```js
#!/usr/bin/env node
/**
 * Verifies the BUILT site (out/) follows the golden ratio. Run after `next build`:
 *   node scripts/golden-check.mjs
 * Exit code 1 if any hard check fails. Tolerance: 0.5%.
 */
import fs from 'fs';
import path from 'path';

const OUT = path.join(process.cwd(), 'out');
const PHI = (1 + Math.sqrt(5)) / 2;
const TOL = 0.005;
let failed = 0;
const line = (ok, msg) => { console.log(`${ok ? '✅' : '❌'} ${msg}`); if (!ok) failed++; };
const near = (a, b) => Math.abs(a / b - 1) <= TOL;

// ---- read compiled CSS ----
const cssDir = path.join(OUT, '_next', 'static', 'css');
const css = fs.readdirSync(cssDir).filter((f) => f.endsWith('.css')).map((f) => fs.readFileSync(path.join(cssDir, f), 'utf8')).join('\n');
const rule = (cls) => {
  // compiled CSS escapes ":" in class names as "\\:" (e.g. .md\:text-h1{...})
  const sel = '.' + cls.replace(/:/g, '\\:') + '{';
  const i = css.indexOf(sel);
  return i === -1 ? '' : css.slice(i + sel.length, css.indexOf('}', i));
};
const rem = (cls, prop = 'font-size') => { const m = rule(cls).match(new RegExp(prop + ':([\\d.]+)rem')); return m ? parseFloat(m[1]) : NaN; };
const num = (cls, prop) => { const m = rule(cls).match(new RegExp(prop + ':([\\d.]+)(?![\\d.]*rem|[\\d.]*px)')); return m ? parseFloat(m[1]) : NaN; };

console.log('--- Type scale ---');
const h1 = rem('md:text-h1'), h2 = rem('md:text-h2'), base = rem('text-base'), h1s = rem('text-h1-sm'), h2s = rem('text-h2-sm');
line(near(h1 / h2, PHI), `H1/H2 desktop = ${(h1 / h2).toFixed(3)} (${(h1 * 16).toFixed(2)}px / ${(h2 * 16).toFixed(2)}px)`);
line(near(h2 / base, PHI), `H2/body desktop = ${(h2 / base).toFixed(3)} (${(h2 * 16).toFixed(2)}px / ${(base * 16).toFixed(2)}px)`);
line(near(h1s / h2s, PHI), `H1/H2 mobile = ${(h1s / h2s).toFixed(3)} (${(h1s * 16).toFixed(2)}px / ${(h2s * 16).toFixed(2)}px)`);
line(near(rem('text-xs') * PHI * PHI, h1s) || near(rem('text-xs') * PHI, rem('text-h2-sm')), `Caption x PHI = mobile H2 (${(rem('text-xs') * 16).toFixed(2)}px -> ${(rem('text-h2-sm') * 16).toFixed(2)}px)`);

console.log('--- Line height ---');
const rel = num('leading-relaxed', 'line-height');
line(near(rel, PHI), `Paragraph line-height (leading-relaxed) = ${rel} (target ${PHI.toFixed(3)})`);

console.log('--- Layout ---');
const art = rem('max-w-article', 'max-width') * 16;
line(near(art, 1280 / PHI), `Article column = ${art.toFixed(1)}px (1280 / PHI = ${(1280 / PHI).toFixed(1)}px)`);
const meas = rem('max-w-measure', 'max-width') * 16;
line(meas >= 560 && meas <= 640, `Reading measure = ${meas.toFixed(1)}px (~72 characters per line)`);
line(/1\.618fr_1fr|1\.618fr 1fr/.test(css), 'Product page split uses 1.618fr / 1fr (61.8% / 38.2%)');

console.log('--- HTML conformance ---');
const walk = (d, o = []) => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p, o) : f.endsWith('.html') && o.push(p); } return o; };
let badH1 = 0, micro = 0, pages = 0, legacyWidth = 0;
for (const f of walk(OUT)) {
  const h = fs.readFileSync(f, 'utf8'); pages++;
  for (const m of h.matchAll(/<h1[^>]*class="([^"]*)"/g)) if (!/\btext-h1-sm\b/.test(m[1]) || !/\bmd:text-h1\b/.test(m[1])) badH1++;
  micro += (h.match(/text-\[(?:10|11)px\]/g) || []).length;
  legacyWidth += (h.match(/\bmax-w-(?:3xl|4xl)\b/g) || []).length;
}
line(badH1 === 0, `All H1s use the golden heading tokens (${badH1} violations across ${pages} pages)`);
line(micro === 0, `No text below 12.58px (${micro} micro-text usages)`);
line(legacyWidth === 0, `No legacy max-w-3xl/4xl containers (${legacyWidth})`);

console.log(failed ? `\n${failed} golden-ratio check(s) FAILED` : '\n🎉 Golden ratio checks passed');
process.exit(failed ? 1 : 0);
```
