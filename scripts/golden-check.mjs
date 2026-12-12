#!/usr/bin/env node
/**
 * Verifies the BUILT site (out/) follows the golden ratio. Run after `next build`:
 *   node scripts/golden-check.mjs
 * Exit code 1 if any hard check fails. Tolerance: 0.5%.
 *
 * DISPLAY HEADINGS (owner decision 2026-12-05): H1/H2 do NOT follow the golden
 * ratio — they use Futurepedia's authored sizes exactly (H1 72px / H2 36px /
 * CTA H2 48px desktop, 30px mobile), so the type-scale section below validates
 * those exact sizes instead of PHI ratios. Everything else (paragraph
 * line-height, article column, reading measure, product split, micro-text,
 * legacy widths) is still checked against the golden ratio.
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

console.log('--- Type scale (Futurepedia authored display sizes, owner decision 2026-12-05) ---');
// Display headings use exact authored sizes, not PHI ratios (see header comment).
const exact = (cls, expectedRem, label) => {
  const got = rem(cls);
  line(Math.abs(got - expectedRem) <= 0.01, `${label} = ${(got * 16).toFixed(2)}px (expected ${(expectedRem * 16).toFixed(0)}px)`);
};
const h1 = rem('md:text-h1'), h2 = rem('md:text-h2'), base = rem('text-base'), h1s = rem('text-h1-sm'), h2s = rem('text-h2-sm');
exact('md:text-h1', 4.5, 'H1 desktop (md:text-h1)');
exact('text-h1-sm', 1.875, 'H1 mobile (text-h1-sm)');
exact('md:text-h2', 2.25, 'H2 desktop (md:text-h2)');
exact('text-h2-sm', 1.875, 'H2 mobile (text-h2-sm)');
exact('lg:text-7xl', 4.5, 'H1 desktop via lg:text-7xl (hero)');
exact('md:text-6xl', 3.75, 'H1 at md breakpoint (md:text-6xl)');
exact('md:text-5xl', 3, 'Bottom-CTA H2 desktop (md:text-5xl)');
// (md:text-4xl is not emitted — no element uses it directly. H2s render at the
// same 36px via the md:text-h2 token, checked above.)
exact('text-base', 1, 'Body text (text-base)');
line(h1 === h2 * 2 && h1s === 1.875 && h2s === 1.875, `H1/H2 desktop = ${(h1 / h2).toFixed(3)} (${(h1 * 16).toFixed(2)}px / ${(h2 * 16).toFixed(2)}px), mobile H1/H2 = ${(h1s * 16).toFixed(0)}px / ${(h2s * 16).toFixed(0)}px`);
line(Math.abs(base - 1) <= 0.01, `Body text = ${(base * 16).toFixed(2)}px`);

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
  // H1s use either the semantic heading tokens (text-h1-sm / md:text-h1 = 30/72px),
  // Futurepedia's authored homepage steps (text-3xl ... lg:text-7xl = 30/72px),
  // or his authored subpage steps (text-4xl / md:text-5xl = 36/48px).
  for (const m of h.matchAll(/<h1[^>]*class="([^"]*)"/g)) {
    const ok = (/\btext-h1-sm\b/.test(m[1]) && /\bmd:text-h1\b/.test(m[1]))
      || (/\btext-3xl\b/.test(m[1]) && /\blg:text-7xl\b/.test(m[1]))
      || (/\btext-4xl\b/.test(m[1]) && /\bmd:text-5xl\b/.test(m[1]));
    if (!ok) badH1++;
  }
  micro += (h.match(/text-\[(?:10|11)px\]/g) || []).length;
  legacyWidth += (h.match(/\bmax-w-(?:3xl|4xl)\b/g) || []).length;
}
line(badH1 === 0, `All H1s use the exact display sizes (homepage 30px mobile / 72px desktop, subpage 36px / 48px, ${badH1} violations across ${pages} pages)`);
line(micro === 0, `No text below 12.58px (${micro} micro-text usages)`);
line(legacyWidth === 0, `No legacy max-w-3xl/4xl containers (${legacyWidth})`);

console.log(failed ? `\n${failed} golden-ratio check(s) FAILED` : '\n🎉 Golden ratio checks passed');
process.exit(failed ? 1 : 0);
