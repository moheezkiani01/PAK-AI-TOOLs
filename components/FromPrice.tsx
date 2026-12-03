'use client';

import React from 'react';
import { useCurrency } from './CurrencyContext';
import { formatPkr, formatUsd } from '@/lib/money';

/**
 * Tiny currency-aware "from Rs. X" label (follows the PKR/USD toggle).
 * Kept as the only client component inside the category tiles so the rest of
 * the tile markup is plain server-rendered HTML.
 */
export function FromPrice({ pkr }: { pkr: number | null }) {
  const { currency } = useCurrency();
  if (pkr == null) return <span suppressHydrationWarning>quote on request</span>;
  return (
    <span suppressHydrationWarning>
      from {currency === 'USD' ? formatUsd(pkr) : formatPkr(pkr)}
    </span>
  );
}

export default FromPrice;
