import React from 'react';

/**
 * Futurepedia exact hero: 135deg gradient #5b7fec -> #567beb -> #4871ea,
 * glow orbs, bottom fade to page background, translucent pill, white bold
 * Plus Jakarta Sans headline.
 * H1 uses Futurepedia's authored responsive sizes exactly
 * (text-3xl sm:text-4xl md:text-6xl lg:text-7xl = 30/36/60/72px);
 * golden-check.mjs validates these exact sizes (owner decision 2026-12-05).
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
    <section className="relative overflow-hidden -mx-4 sm:-mx-6 lg:-mx-8 -mt-24 px-4 sm:px-6 lg:px-8 pt-28 pb-16 md:pt-32 md:pb-48 lg:pt-40 text-center bg-[linear-gradient(135deg,#5b7fec_0%,#567beb_50%,#4871ea_100%)] dark:bg-[linear-gradient(135deg,#3d5bd8_0%,#315fe7_50%,#2a4bc0_100%)]">
      {/* Glow orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-[600px] w-[600px] rounded-full bg-white/5 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-24 h-[500px] w-[500px] rounded-full bg-white/10 blur-[100px]"
      />
      {/* Bottom fade to page background */}
      <div
        aria-hidden="true"
        className="hero-fade pointer-events-none absolute inset-x-0 bottom-0 h-96"
      />
      <div className="relative max-w-6xl mx-auto">
        <p className="mb-6 sm:mb-8 inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur text-white text-sm font-medium">
          {pill}
        </p>
        <h1 className="mb-6 font-display text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.05]">
          {title}
        </h1>
        <p className="mb-8 sm:mb-10 text-base leading-relaxed text-white max-w-2xl mx-auto">
          {subtitle}
        </p>
        {children && <div>{children}</div>}
      </div>
    </section>
  );
}
