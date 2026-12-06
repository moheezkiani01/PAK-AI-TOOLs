import type { Config } from 'tailwindcss';

/**
 * GOLDEN-RATIO DESIGN SYSTEM
 * One modular scale drives type, spacing, radii and heights:
 *     M(n) = 16px * PHI^(n/4)        (every 4 steps = exactly x1.618)
 * Existing Tailwind class names are kept; their VALUES snap to the nearest M(n),
 * so the redesign needs almost no class edits (see GOLDEN_RATIO_GUIDE.md).
 * EXCEPTION (owner decision 2026-12-05): display headings use Futurepedia's
 * authored sizes exactly (H1 72px / H2 36px desktop) instead of the golden
 * scale — see the fontSize block below and scripts/golden-check.mjs.
 */
const PHI = (1 + Math.sqrt(5)) / 2;
const rem = (n: number) => `${+Math.pow(PHI, n / 4).toFixed(4)}rem`; // 1rem = 16px
const lh = (q: number) => +Math.pow(PHI, q / 4).toFixed(3);           // line-height steps

// line-heights: tight=PHI^1/4, snug=PHI^2/4, normal=PHI^3/4, relaxed=PHI (1.618), loose=PHI^1.5
const LH = { tight: lh(1), snug: lh(2), normal: lh(3), relaxed: lh(4), loose: lh(6) };

const config: Config = {
  darkMode: ['class', '[data-theme="dark"]'],
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: { DEFAULT: 'var(--c-bg)', card: 'var(--c-bg2)', subtle: 'var(--c-bg3)' },
        text: { DEFAULT: 'var(--c-text)', secondary: 'var(--c-text2)', tertiary: 'var(--c-text3)' },
        accent: { DEFAULT: 'var(--c-accent)', soft: 'var(--c-accent-soft)', on: 'var(--c-on-accent)' },
        separator: 'var(--c-sep)',
        whatsapp: '#128C7E',
        success: 'var(--c-ok)',
        warning: 'var(--c-warn)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Inter', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', 'sans-serif'],
        display: ['var(--font-display)', '"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: { subtle: 'var(--sh1)', card: 'var(--sh2)', 'card-hover': 'var(--sh2-hover)' },

      // ---- TYPE: default Tailwind names snap to the golden scale ----------------
      // Display headings are the exception (owner decision 2026-12-05): they use
      // Futurepedia's authored sizes exactly (H1 72px / H2 36px / CTA H2 48px
      // desktop), so 3xl/4xl/5xl/6xl/7xl below are the exact Tailwind-default px
      // values, not golden steps. Everything else (body, UI text, line-height,
      // spacing, radii, layout) still snaps to the golden scale.
      fontSize: {
        xs:   [rem(-2), { lineHeight: String(LH.normal) }],   // 12.58px  captions / labels
        sm:   [rem(-1), { lineHeight: String(LH.normal) }],   // 14.19px  UI text
        base: [rem(0),  { lineHeight: String(LH.normal) }],   // 16.00px  body
        lg:   [rem(1),  { lineHeight: String(LH.normal) }],   // 18.05px
        xl:   ['1.25rem', { lineHeight: '1.75rem' }],       // 20px  Tailwind default = Futurepedia authored card H3 (was golden 20.35px; owner decision 2026-12-05: display sizes exact)
        '2xl': [rem(3), { lineHeight: String(LH.snug) }],     // 22.95px
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],       // 30px  mobile H1 / mobile H2 / CTA H2
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],         // 36px  desktop H2
        '5xl': ['3rem', { lineHeight: '1' }],                 // 48px  bottom-CTA H2
        '6xl': ['3.75rem', { lineHeight: '1' }],              // 60px  H1 at md breakpoint
        '7xl': ['4.5rem', { lineHeight: '1.05' }],            // 72px  desktop H1
        '8xl': [rem(15), { lineHeight: '1' }],
        '9xl': [rem(17), { lineHeight: '1' }],
        // semantic heading tokens: Futurepedia authored sizes (see note above)
        'h1':    ['4.5rem', { lineHeight: '1.05' }],          // 72px (desktop H1)
        'h1-sm': ['1.875rem', { lineHeight: '1.05' }],        // 30px (mobile  H1)
        'h2':    ['2.25rem', { lineHeight: '2.5rem' }], // 36px (desktop H2) — Futurepedia authored leading 40px
        'h2-sm': ['1.875rem', { lineHeight: '2.25rem' }], // 30px (mobile  H2) — Futurepedia authored leading 36px
      },
      lineHeight: {
        none: '1',
        tight: String(LH.tight),
        snug: String(LH.snug),
        normal: String(LH.normal),
        relaxed: String(LH.relaxed), // 1.618 for paragraphs
        loose: String(LH.loose),
      },

      // ---- SPACE / SIZE: numeric keys snap to the nearest M(n) ------------------
      // (keys 11 and 12 are forced to 47.24px so tap targets stay >= 44px)
      spacing: {
        0.5: rem(-17), 1: rem(-12), 1.5: rem(-8), 2: rem(-6), 2.5: rem(-4), 3: rem(-2), 3.5: rem(-1),
        4: rem(0), 5: rem(2), 6: rem(3), 7: rem(5), 8: rem(6), 9: rem(7), 10: rem(8), 11: rem(9),
        12: rem(9), 14: rem(10), 16: rem(12), 20: rem(13), 24: rem(15), 28: rem(16), 32: rem(17),
        36: rem(18), 40: rem(19), 44: rem(20), 48: rem(21), 52: rem(21), 56: rem(22), 60: rem(22),
        64: rem(23), 72: rem(24), 80: rem(25), 96: rem(26),
      },

      // ---- RADII ---------------------------------------------------------------
      borderRadius: {
        sm: rem(-17), DEFAULT: '0.75rem', md: rem(-8), lg: rem(-6),
        xl: rem(-2), '2xl': rem(0), '3xl': rem(3),
      },

      // ---- LAYOUT WIDTHS (container 1280px) ------------------------------------
      maxWidth: {
        article: `${(80 / PHI).toFixed(3)}rem`,  // 49.44rem = 791px = 1280 / PHI  (main column)
        measure: rem(30),                         // 36.93rem = 591px, ~72 characters per line
      },
    },
  },
  plugins: [],
};

export default config;
