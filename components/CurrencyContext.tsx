'use client';

import React, { createContext, useContext, useState } from 'react';

type Currency = 'PKR' | 'USD';

interface CurrencyContextType {
  currency: Currency;
  setCurrency: (c: Currency) => void;
}

const CurrencyContext = createContext<CurrencyContextType>({
  currency: 'PKR',
  setCurrency: () => {},
});

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  // Owner decision 2026-12-12: the header currency toggle was removed,
  // so the store is PKR-only. The currency is always 'PKR' — no saved
  // choice is read (a stale saved 'USD' is ignored) and there is no
  // geo-detect flip, so nobody can get stuck on USD. The provider API
  // is unchanged; PriceText still renders through it.
  const [currency, setCurrencyState] = useState<Currency>('PKR');

  const setCurrency = (_c: Currency) => {
    setCurrencyState('PKR');
    localStorage.setItem('pat_currency', 'PKR');
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}
