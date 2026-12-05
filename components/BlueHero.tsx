import React from 'react';

/**
 * Futurepedia-pattern blue hero: full-width royal-blue gradient, white bold
 * headline, translucent pill, white / outline buttons. The H1 must keep the
 * golden heading tokens (text-h1-sm / md:text-h1) — golden-check enforces them.
 */
export function BlueHero({
  pill,
  title,
  subtitle,
  children,
}: {
  pill: string;
  title: string;
  subtitle: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="-mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-10 md:py-14 text-center bg-[linear-gradient(135deg,#4F6DF5,#2563EB_55%,#1D4ED8)]">
      <div className="max-w-article mx-auto space-y-4">
        <p className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/15 text-white text-xs font-bold tracking-wide border border-white/25">
          {pill}
        </p>
        <h1 className="text-h1-sm md:text-h1 font-black text-white tracking-tight leading-tight">
          {title}
        </h1>
        <p className="text-base md:text-lg text-blue-100 leading-relaxed max-w-measure mx-auto">
          {subtitle}
        </p>
        {children && <div className="pt-1">{children}</div>}
      </div>
    </section>
  );
}
