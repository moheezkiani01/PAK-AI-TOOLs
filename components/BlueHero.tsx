import React from 'react';
import { Sparkles } from 'lucide-react';

/**
 * Futurepedia exact hero: 135deg gradient #5b7fec -> #567beb -> #4871ea,
 * glow orbs, bottom fade to page background, translucent pill, white bold
 * Plus Jakarta Sans headline.
 * H1 uses Futurepedia's authored responsive sizes exactly
 * (text-3xl sm:text-4xl md:text-6xl lg:text-7xl = 30/36/60/72px);
 * golden-check.mjs validates these exact sizes (owner decision 2026-12-05).
 *
 * compact = his subpage hero (discover/ai-tools/compare/workflows,
 * authored pt-20 pb-12 md:pb-14, H1 text-4xl md:text-5xl = 36/48px):
 * no bottom fade, no -mt-24; -mt-2 sm:-mt-3 md:-mt-4 cancels main's
 * top padding exactly so the hero sits flush under the header.
 */
export function BlueHero({
  pill,
  title,
  titleAccent,
  subtitle,
  compact,
  children,
}: {
  pill: string;
  title: string;
  titleAccent?: string;
  subtitle: string;
  compact?: boolean;
  children?: React.ReactNode;
}) {
  if (compact) {
    return (
      <section className="relative overflow-hidden -mx-4 -mt-2 sm:-mt-3 md:-mt-4 px-4 pt-[78px] pb-[48px] md:pb-[56px] text-center bg-[linear-gradient(135deg,#5b7fec_0%,#567beb_50%,#4871ea_100%)] dark:bg-[linear-gradient(135deg,#3d5bd8_0%,#315fe7_50%,#2a4bc0_100%)]">
        {/* Wave curves + centre glow — his subpage decor, exact values.
            pt is 78px not his authored 80px: his fixed header overlaps
            the hero by 2px, so rendered badge gap is 78px (measured). */}
        <div aria-hidden="true" className="hero-waves">
          <div className="hero-wave hero-wave-tr scale-75" />
          <div className="hero-wave hero-wave-bl scale-75" />
          <div className="hero-glow-center" />
        </div>
        {/* Glow orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/4 h-[300px] w-[300px] rounded-full bg-white/5 blur-[80px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-1/4 bottom-0 h-[250px] w-[250px] rounded-full bg-[#567beb]/10 blur-[60px]"
        />
        <div className="relative max-w-[768px] mx-auto">
          <p className="mb-[16px] inline-flex items-center gap-[8px] rounded-full border border-white/20 bg-white/10 px-[12px] py-[6px] text-[14px] leading-[20px] font-medium text-white backdrop-blur-sm">
            <Sparkles className="w-[16px] h-[16px]" aria-hidden="true" />
            {pill}
          </p>
          <h1 className="font-display mb-[12px] text-4xl md:text-5xl font-bold tracking-tight text-white">
            {title}
            {titleAccent && (
              <>
                {' '}
                <span className="text-white/90">{titleAccent}</span>
              </>
            )}
          </h1>
          <p className="mx-auto max-w-[672px] text-[16px] leading-[24px] text-white/80">
            {subtitle}
          </p>
          {children && <div className="mt-[24px]">{children}</div>}
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden -mx-4 -mt-24 px-4 pt-28 pb-16 md:pt-32 md:pb-48 lg:pt-40 text-center bg-[linear-gradient(135deg,#5b7fec_0%,#567beb_50%,#4871ea_100%)] dark:bg-[linear-gradient(135deg,#3d5bd8_0%,#315fe7_50%,#2a4bc0_100%)]">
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
