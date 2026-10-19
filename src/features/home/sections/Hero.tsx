// Section 2 · Hero — copy + "What do you want to build?" picker on the left, the 3D build console on the right.
// The console (three.js) and all picker behaviour live in src/lib/three/hero-console.js.
// JS hooks (keep these ids): hcHero, hcStage, hcCanvas, hcLabels, hcCopy, hcPicker, hcTabs (button[data-i] + [data-bar]),
// hcAuto, hcInfoTitle, hcInfoText, hcInfoStack, hcInfoTime, hcAsk, hcIdea, hcHint

import { BTN_ICON, Btn, Icon, Lead, WRAP, cx } from '@/components/ui';
import { HERO_TYPES } from '@/content/hero';
import HeroConsole from '../components/HeroConsole';

const GLASS = 'bg-[color-mix(in_srgb,var(--surface)_80%,transparent)] backdrop-blur-[16px] backdrop-saturate-[1.3]';

export default function Hero() {
  const first = HERO_TYPES[0];
  return (
    <section
      id="hcHero"
      aria-label="DevNear introduction"
      className="relative isolate min-h-[clamp(720px,calc(100vh-72px),900px)] overflow-hidden max-md:flex max-md:min-h-0 max-md:flex-col max-md:pb-10"
    >
      {/* 3D stage */}
      <div id="hcStage" className="absolute inset-0 z-0 max-md:relative max-md:inset-auto max-md:order-1 max-md:mt-1 max-md:h-[440px] max-sm:h-[380px]">
        <canvas id="hcCanvas" className="block h-full w-full touch-pan-y" aria-label="3D build console showing the selected product type" />
      </div>
      {/* keeps the copy readable over the scene (desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(90deg,var(--bg)_0%,color-mix(in_srgb,var(--bg)_75%,transparent)_30%,transparent_50%),linear-gradient(0deg,var(--bg)_0%,transparent_14%)] max-md:hidden"
      />
      {/* labels that follow the orbiting 3D elements (filled by hero-console.js) */}
      <div id="hcLabels" className="pointer-events-none absolute inset-x-0 top-0 z-[3]" />

      <div className={cx(WRAP, 'pointer-events-none relative z-[2] grid min-h-[inherit] grid-cols-[minmax(0,540px)_1fr] content-center gap-y-6 pb-11 pt-9 max-md:contents')}>
        <div id="hcCopy" className="pointer-events-auto col-start-1 flex flex-col gap-5 max-md:order-none max-md:px-6 max-md:pb-2 max-md:pt-10 max-sm:px-4">
          <span className="inline-flex items-center gap-2 self-start rounded-full border border-solid border-line bg-surface py-1.5 pl-[7px] pr-[13px] text-[13px] font-semibold text-ink shadow-soft">
            <span className="rounded-full bg-gold px-[9px] py-0.5 text-[11.5px] text-gold-ink">New</span>Idea to Launch
          </span>
          <h1 className="text-[clamp(36px,3.9vw,54px)] font-extrabold leading-[1.02] tracking-[-0.035em]">
            Have{' '}
            <span className="relative whitespace-nowrap text-grass-ink">
              an Idea?
              <svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true" className="absolute bottom-[-0.14em] left-[-2%] h-[0.36em] w-[104%] overflow-visible">
                <path d="M3 14C50 4 120 2 197 9" className="fill-none stroke-gold [stroke-linecap:round] [stroke-width:7]" />
              </svg>
            </span>
            <br />
            You don’t need to know how to build it.
          </h1>
          <Lead className="!max-w-[46ch] !text-[17.5px]">Tell us what you’re trying to solve. We’ll help you figure out the rest — from planning to launch.</Lead>
          <div className="flex flex-wrap gap-3">
            <Btn href="#start">Start Your Project <Icon id="arrow" className={BTN_ICON} /></Btn>
            <Btn href="#journey" variant="ghost"><Icon id="play" className={BTN_ICON} />Explore How It Works</Btn>
          </div>
          <p className="flex flex-wrap gap-3.5 text-[13.5px] text-muted">
            <span><b className="font-semibold text-ink">Software · Mobile · AI</b></span>
            <span>Bangla or English</span>
            <span>You own the code</span>
          </p>
        </div>

        <div
          id="hcPicker"
          className={cx(GLASS, 'pointer-events-auto col-start-1 flex flex-col gap-3 rounded-[20px] border border-solid border-line p-3.5 shadow-lift max-md:order-2 max-md:mx-6 max-md:-mt-6 max-sm:mx-4')}
        >
          <div className="flex items-center justify-between gap-2.5 px-1">
            <p className="font-mono text-[12.5px] font-semibold text-muted">$ what do you want to build?</p>
            <span id="hcAuto" className="inline-flex items-center gap-1.5 font-mono text-[11.5px] font-medium text-muted">
              <i className="h-[7px] w-[7px] rounded-full bg-grass" />
              <span>auto-tour</span>
            </span>
          </div>

          <div id="hcTabs" role="group" aria-label="Product type" className="grid grid-cols-5 gap-1.5">
            {HERO_TYPES.map((t, i) => (
              <button
                key={t.k}
                type="button"
                data-i={i}
                aria-pressed={i === 0 ? 'true' : 'false'}
                className="relative flex cursor-pointer flex-col items-center gap-[5px] overflow-hidden rounded-[13px] border-[1.5px] border-solid border-line-2 bg-surface px-1 pb-[9px] pt-2.5 font-body text-[13px] font-semibold leading-[normal] text-body transition-colors hover:border-gold aria-pressed:border-gold aria-pressed:bg-gold-soft aria-pressed:text-ink max-sm:px-0.5 max-sm:text-[12px]"
              >
                <Icon id={t.icon} className="h-5 w-5 max-sm:h-[18px] max-sm:w-[18px]" />
                {t.label}
                <b data-bar className="absolute bottom-0 left-0 h-[3px] w-0 bg-gold" />
              </button>
            ))}
          </div>

          <div aria-live="polite" className="flex flex-wrap items-center gap-3.5 rounded-[13px] border border-solid border-line bg-surface-2 px-3 py-2.5">
            <div className="min-w-0 flex-[1_1_200px]">
              <strong id="hcInfoTitle" className="block font-display text-[15px] font-bold leading-[normal] text-ink">{first.title}</strong>
              <small id="hcInfoText" className="block text-[13px] text-muted">{first.text}</small>
            </div>
            <span className="flex flex-col items-end gap-0.5 text-right font-mono text-[11.5px] font-medium text-gold-text max-sm:items-start max-sm:text-left">
              <span id="hcInfoStack">{first.stack}</span>
              <span id="hcInfoTime">{first.time}</span>
            </span>
          </div>

          <form id="hcAsk" autoComplete="off" className="flex gap-1.5">
            <label className="sr" htmlFor="hcIdea">Or describe your idea</label>
            <input
              id="hcIdea"
              maxLength={80}
              placeholder="Or describe it… e.g. fee collection for my coaching center"
              className="h-[42px] min-w-0 flex-1 rounded-[11px] border-[1.5px] border-solid border-line-2 bg-surface px-3 font-body text-[14px] font-medium leading-[normal] text-ink focus:border-gold focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex h-[42px] cursor-pointer items-center gap-1.5 rounded-[11px] border-0 bg-gold px-3.5 font-body text-[14px] font-semibold text-gold-ink shadow-press"
            >
              Plan it <Icon id="arrow" className="h-[18px] w-[18px]" />
            </button>
          </form>
        </div>
      </div>

      <span id="hcHint" aria-hidden="true" className="absolute bottom-2.5 left-1/2 z-[4] flex -translate-x-1/2 items-center gap-2 font-mono text-[11.5px] font-medium text-muted max-md:hidden">
        <i className="h-[22px] w-px bg-[linear-gradient(var(--gold),transparent)]" />
        scroll
      </span>

      <HeroConsole />
    </section>
  );
}
