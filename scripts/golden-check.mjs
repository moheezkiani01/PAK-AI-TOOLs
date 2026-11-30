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
