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
