import type { Config } from 'tailwindcss';
import plugin from 'tailwindcss/plugin';

// DevNear design tokens. Colours point at CSS variables in app/globals.css,
// so every utility switches automatically between day and night.
const config: Config = {
  content: ['./src/**/*.{ts,tsx,js,jsx,md}'],
  corePlugins: {
    // Off: the base styles in app/globals.css (fonts, headings, links, icon sizing) are the reset.
    preflight: false,
  },
  theme: {
    // Breakpoints match the design: use max-sm (≤640), max-md (≤980), max-xl (≤1180).
    screens: { sm: '641px', md: '981px', xl: '1181px' },
    extend: {
      colors: {
        bg: 'var(--bg)',
        band: 'var(--band)',
        surface: { DEFAULT: 'var(--surface)', 2: 'var(--surface-2)', 3: 'var(--surface-3)' },
        line: { DEFAULT: 'var(--line)', 2: 'var(--line-2)' },
        ink: 'var(--ink)',
        body: 'var(--body)',
        muted: 'var(--muted)',
        gold: { DEFAULT: 'var(--gold)', deep: 'var(--gold-deep)', ink: 'var(--gold-ink)', soft: 'var(--gold-soft)', text: 'var(--gold-text)' },
        grass: { DEFAULT: 'var(--grass)', soft: 'var(--grass-soft)', ink: 'var(--grass-ink)' },
        clay: { DEFAULT: 'var(--clay)', soft: 'var(--clay-soft)', text: 'var(--clay-text)' },
        term: { DEFAULT: 'var(--term)', 2: 'var(--term-2)', line: 'var(--term-line)', text: 'var(--term-text)', dim: 'var(--term-dim)' },
        online: '#22C55E',
      },
      fontFamily: {
        display: ['var(--f-display)'],
        body: ['var(--f-body)'],
        mono: ['var(--f-mono)'],
        game: ['var(--f-game)'],
        hand: ['var(--f-hand)'],
      },
      boxShadow: {
        card: 'var(--hl), var(--shadow)',
        float: 'var(--shadow-lg)',
        soft: 'var(--shadow)',
        lift: 'var(--hl), var(--shadow-lg)',
        feat: 'var(--hl), 0 0 0 6px var(--gold-soft), var(--shadow-lg)',
        press: '0 3px 0 var(--gold-deep)',
        'press-sm': '0 1px 0 var(--gold-deep)',
      },
      keyframes: {
        marquee: { to: { transform: 'translateX(-50%)' } },
        blink: { '50%': { opacity: '0' } },
        'pulse-dot': {
          '0%': { boxShadow: '0 0 0 0 rgba(34,197,94,.55)' },
          '70%': { boxShadow: '0 0 0 7px rgba(34,197,94,0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(34,197,94,0)' },
        },
        'drift-up': { from: { transform: 'translateY(0)' }, to: { transform: 'translateY(-50%)' } },
        'drift-down': { from: { transform: 'translateY(-50%)' }, to: { transform: 'translateY(0)' } },
        'pulse-gold': {
          '0%,100%': { boxShadow: '0 0 0 0 rgba(255,182,39,.55)' },
          '50%': { boxShadow: '0 0 0 7px rgba(255,182,39,0)' },
        },
        'rise-in': { from: { opacity: '0', transform: 'translateY(10px)' }, to: { opacity: '1', transform: 'none' } },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        blink: 'blink 1.05s steps(1) infinite',
        'pulse-dot': 'pulse-dot 2s infinite',
        'drift-up': 'drift-up 72s linear infinite',
        'drift-down': 'drift-down 84s linear infinite',
        'pulse-gold': 'pulse-gold 1.8s infinite',
        'rise-in': 'rise-in .5s cubic-bezier(.2,.7,.2,1) both',
      },
      backgroundImage: {
        scanlines: 'repeating-linear-gradient(0deg, rgba(255,255,255,.025) 0 1px, transparent 1px 3px)',
      },
    },
  },
  plugins: [
    // night:  → applies when <html data-mode="night">
    plugin(({ addVariant }) => { addVariant('night', ':root[data-mode="night"] &'); }),
  ],
};
export default config;
