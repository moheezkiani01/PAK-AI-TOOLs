import type { Config } from 'tailwindcss';

/**
 * GOLDEN-RATIO DESIGN SYSTEM
 * One modular scale drives type, spacing, radii and heights:
 *     M(n) = 16px * PHI^(n/4)        (every 4 steps = exactly x1.618)
 * Existing Tailwind class names are kept; their VALUES snap to the nearest M(n),
 * so the redesign needs almost no class edits (see GOLDEN_RATIO_GUIDE.md).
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
        sans: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Text"', '"SF Pro Display"', 'system-ui', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      boxShadow: { subtle: 'var(--sh1)', card: 'var(--sh2)' },

      // ---- TYPE: default Tailwind names snap to the golden scale ----------------
      fontSize: {
        xs:   [rem(-2), { lineHeight: String(LH.normal) }],   // 12.58px  captions / labels
        sm:   [rem(-1), { lineHeight: String(LH.normal) }],   // 14.19px  UI text
        base: [rem(0),  { lineHeight: String(LH.normal) }],   // 16.00px  body
        lg:   [rem(1),  { lineHeight: String(LH.normal) }],   // 18.05px
        xl:   [rem(2),  { lineHeight: String(LH.snug) }],     // 20.35px
        '2xl': [rem(3), { lineHeight: String(LH.snug) }],     // 22.95px
        '3xl': [rem(5), { lineHeight: String(LH.tight) }],    // 29.20px
        '4xl': [rem(7), { lineHeight: String(LH.tight) }],    // 37.14px
        '5xl': [rem(9), { lineHeight: String(LH.tight) }],    // 47.24px
        '6xl': [rem(11), { lineHeight: '1' }],                // 60.09px
        '7xl': [rem(12), { lineHeight: '1' }],                // 67.78px
        '8xl': [rem(15), { lineHeight: '1' }],
        '9xl': [rem(17), { lineHeight: '1' }],
        // semantic heading tokens: H1 : H2 : body = PHI^2 : PHI : 1
        'h1':    [rem(8), { lineHeight: String(LH.tight) }],  // 41.89px (desktop H1)
        'h1-sm': [rem(6), { lineHeight: String(LH.tight) }],  // 32.93px (mobile  H1)
        'h2':    [rem(4), { lineHeight: String(LH.snug) }],   // 25.89px (desktop H2)  = 16 x PHI
        'h2-sm': [rem(2), { lineHeight: String(LH.snug) }],   // 20.35px (mobile  H2)  = H1-sm / PHI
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
        sm: rem(-17), DEFAULT: rem(-12), md: rem(-8), lg: rem(-6),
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
