import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { BrandCardData } from '@/lib/brand-grid';
import { pluralize } from '@/lib/format';
import { FromPrice } from './FromPrice';

/** Seconds each brand card spends crossing the screen. Lower = faster. */
const SECONDS_PER_BRAND = 4.5;

function BrandItem({
  brand,
  eager,
  hidden,
}: {
  brand: BrandCardData;
  eager: boolean;
  hidden: boolean;
}) {
  const name = brand.displayName || brand.name;
  const initials =
    name
      .replace(/[^a-zA-Z0-9 ]/g, '')
      .trim()
      .split(/\s+/)
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'AI';

  return (
    <li
      className="brand-marquee__item"
      // The second copy only exists to make the loop seamless: hidden from assistive tech and the tab order.
      aria-hidden={hidden ? true : undefined}
    >
      <div className="bm-card">
        <div className="bm-logo">
          {brand.logo?.src ? (
            <Image
              src={brand.logo.src}
              alt=""
              width={44}
              height={44}
              loading={eager ? undefined : 'lazy'}
            />
          ) : (
            <span className="text-xs font-bold text-accent" aria-hidden="true">
              {initials}
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="bm-name">
            <Link href={brand.href} tabIndex={hidden ? -1 : undefined} title={brand.name}>
              {name}
            </Link>
          </p>
          <p className="bm-sub">
            {pluralize(brand.planCount || 1, 'plan')} · <FromPrice pkr={brand.lowestPricePkr ?? null} />
          </p>
        </div>
      </div>
    </li>
  );
}

/**
 * One-line, auto-scrolling strip with every brand.
 * - Pure CSS animation (no JavaScript, no layout shift, crawlers see normal links).
 * - Pauses while the pointer is over it or a link inside has keyboard focus.
 * - With "reduce motion" turned on in the OS, it stops and becomes a normal swipeable row.
 */
export function BrandMarquee({ brands }: { brands: BrandCardData[] }) {
  if (brands.length === 0) return null;
  const duration = Math.max(40, Math.round(brands.length * SECONDS_PER_BRAND));

  return (
    <div
      className="brand-marquee"
      role="region"
      aria-label="Popular brands. Scrolls automatically and pauses on hover."
    >
      <ul
        className="brand-marquee__track list-none p-0 m-0"
        style={{ ['--marquee-duration' as string]: `${duration}s` }}
      >
        {brands.map((b, i) => (
          <BrandItem key={b.slug} brand={b} eager={i < 8} hidden={false} />
        ))}
        {brands.map((b) => (
          <BrandItem key={`${b.slug}-loop`} brand={b} eager={false} hidden={true} />
        ))}
      </ul>
    </div>
  );
}

export default BrandMarquee;
