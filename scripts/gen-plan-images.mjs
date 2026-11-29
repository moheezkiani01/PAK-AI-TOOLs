import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const ROOT_DIR = process.cwd();
const DATA_DIR = path.join(ROOT_DIR, 'data');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const OG_DIR = path.join(PUBLIC_DIR, 'og');

if (!fs.existsSync(OG_DIR)) fs.mkdirSync(OG_DIR, { recursive: true });

// Delete any leftover SVG files from public/og/
const existingOgFiles = fs.readdirSync(OG_DIR);
let deletedSvgCount = 0;
for (const file of existingOgFiles) {
  if (file.endsWith('.svg')) {
    fs.unlinkSync(path.join(OG_DIR, file));
    deletedSvgCount++;
  }
}
if (deletedSvgCount > 0) {
  console.log(`Cleaned up ${deletedSvgCount} old SVG files from public/og/`);
}

const products = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'products.json'), 'utf8'));

console.log(`--- Generating ${products.length} 1200x630 PNG Share Cards Directly with sharp ---`);

function escapeXml(unsafe) {
  return (unsafe || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

await Promise.all(
  products.map(async (p) => {
    const safeName = escapeXml(p.name);
    const safeDur = escapeXml(p.duration || 'Digital Subscription');
    const safeWar = escapeXml(p.warranty || 'Replacement Warranty');
    const priceDisplay = p.price ? `Rs. ${p.price.toLocaleString('en-PK')}` : 'Live Quote';

    const svg = `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0b0f0e" />
      <stop offset="60%" stop-color="#141a18" />
      <stop offset="100%" stop-color="#0a6b5b" />
    </linearGradient>
    <radialGradient id="glow" cx="80%" cy="20%" r="60%">
      <stop offset="0%" stop-color="#4cc9b0" stop-opacity="0.25" />
      <stop offset="100%" stop-color="#4cc9b0" stop-opacity="0" />
    </radialGradient>
  </defs>

  <!-- Background -->
  <rect width="1200" height="630" fill="url(#bg)" />
  <rect width="1200" height="630" fill="url(#glow)" />

  <!-- Subtle Border Frame -->
  <rect x="40" y="40" width="1120" height="550" rx="24" fill="none" stroke="#2a3531" stroke-width="2" />

  <!-- Header Badge -->
  <g transform="translate(80, 80)">
    <rect width="200" height="48" rx="12" fill="#0a6b5b" fill-opacity="0.3" stroke="#4cc9b0" stroke-width="1.5" />
    <text x="100" y="30" fill="#4cc9b0" font-family="-apple-system, system-ui, sans-serif" font-size="20" font-weight="bold" text-anchor="middle">
      PakAITools
    </text>
  </g>

  <!-- Duration & Warranty Tag -->
  <g transform="translate(300, 80)">
    <rect width="280" height="48" rx="12" fill="#1d2522" stroke="#2a3531" stroke-width="1.5" />
    <text x="140" y="30" fill="#b6c3be" font-family="-apple-system, system-ui, sans-serif" font-size="18" font-weight="600" text-anchor="middle">
      ${safeDur} · ${safeWar}
    </text>
  </g>

  <!-- Main Title -->
  <text x="80" y="240" fill="#ffffff" font-family="-apple-system, system-ui, sans-serif" font-size="52" font-weight="900" width="1040">
    <tspan x="80" dy="0">${safeName.slice(0, 40)}</tspan>
    ${safeName.length > 40 ? `<tspan x="80" dy="65">${safeName.slice(40, 85)}</tspan>` : ''}
  </text>

  <!-- Subtitle -->
  <text x="80" y="${safeName.length > 40 ? 385 : 325}" fill="#b6c3be" font-family="-apple-system, system-ui, sans-serif" font-size="26" font-weight="500">
    Price in Pakistan · Local PKR Payment · Fast Delivery
  </text>

  <!-- Price Box -->
  <g transform="translate(80, ${safeName.length > 40 ? 430 : 380})">
    <rect width="320" height="74" rx="16" fill="#0a6b5b" />
    <text x="160" y="47" fill="#ffffff" font-family="-apple-system, system-ui, sans-serif" font-size="34" font-weight="bold" text-anchor="middle">
      ${priceDisplay}
    </text>
  </g>

  <!-- Footer Info -->
  <text x="80" y="550" fill="#97a7a1" font-family="-apple-system, system-ui, sans-serif" font-size="20">
    JazzCash · EasyPaisa · SadaPay · Raast · WhatsApp Support (+92 321 9305619)
  </text>
  <text x="1120" y="550" fill="#4cc9b0" font-family="-apple-system, system-ui, sans-serif" font-size="20" font-weight="bold" text-anchor="end">
    https://pakaitools.store
  </text>
</svg>`;

    const pngPath = path.join(OG_DIR, `${p.slug}.png`);
    await sharp(Buffer.from(svg))
      .resize(1200, 630)
      .png({ compressionLevel: 8 })
      .toFile(pngPath);
  })
);

console.log(`Successfully generated ${products.length} 1200x630 PNG share cards directly into public/og/!`);

// Ensure standard favicons exist
const logoSrc = path.join(PUBLIC_DIR, 'logo-source-square.png');
if (fs.existsSync(logoSrc)) {
  const icoPath = path.join(PUBLIC_DIR, 'favicon.ico');
  const icon192Path = path.join(PUBLIC_DIR, 'icon-192.png');
  const icon512Path = path.join(PUBLIC_DIR, 'icon-512.png');
  const appleTouchPath = path.join(PUBLIC_DIR, 'apple-touch-icon.png');

  if (!fs.existsSync(icoPath) || !fs.existsSync(icon192Path) || !fs.existsSync(icon512Path) || !fs.existsSync(appleTouchPath)) {
    console.log('Generating required favicon files from logo-source-square.png...');
    await sharp(logoSrc).resize(192, 192).png().toFile(icon192Path);
    await sharp(logoSrc).resize(512, 512).png().toFile(icon512Path);
    await sharp(logoSrc).resize(180, 180).png().toFile(appleTouchPath);
    const icoBuf = await sharp(logoSrc).resize(48, 48).png().toBuffer();
    fs.writeFileSync(icoPath, icoBuf);
    console.log('Favicons generated successfully!');
  }
}
