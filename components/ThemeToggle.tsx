'use client';

import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const saved = localStorage.getItem('pat_theme');
    if (saved === 'dark' || saved === 'light') {
      setTheme(saved);
      document.documentElement.setAttribute('data-theme', saved);
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setTheme(prefersDark ? 'dark' : 'light');
    }
  }, []);

  const toggle = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    localStorage.setItem('pat_theme', next);
    document.documentElement.setAttribute('data-theme', next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="h-[36px] w-[36px] rounded-[6px] text-text hover:bg-[#f7f6f3] dark:hover:bg-white/10 transition-colors flex items-center justify-center"
      aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
    >
      {/* His icon shows the current mode: sun in light, moon in dark. */}
      {theme === 'light' ? (
        <Sun className="w-[16px] h-[16px]" aria-hidden="true" />
      ) : (
        <Moon className="w-[16px] h-[16px]" aria-hidden="true" />
      )}
    </button>
  );
}
