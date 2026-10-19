// Section 3 · Stats — three headline numbers. Values: config/site.ts (verify before launch).
// On scroll, gold lines run from the hero's 3D console into these cards (driven by src/lib/three/hero-console.js:
// hooks #statFlow and [data-stat]).
'use client';
import { Section, cx } from '@/components/ui';
import { site } from '@/config/site';
import CountUp from 'react-countup';

export default function Stats() {
  return (
    <Section id="stats" className="relative !py-14">
      <svg
        id="statFlow"
        viewBox="0 0 1000 200"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-[120px] z-0 h-[200px] w-full overflow-visible max-md:hidden [&_path]:fill-none [&_path]:stroke-gold [&_path]:opacity-85 [&_path]:[stroke-linecap:round] [&_path]:[stroke-width:1.5]"
      >
        <path d="M732 0 C732 100 170 70 170 200" />
        <path d="M740 0 C740 110 500 80 500 200" />
        <path d="M748 0 C748 100 830 70 830 200" />
      </svg>
      <div className="relative z-[1] grid w-full grid-cols-3 overflow-hidden rounded-[18px] border border-solid border-line bg-surface shadow-card">
        {site.stats.map((s, i) => (
          <div
            key={s.label}
            data-stat
            className={cx(
              "relative flex flex-col items-center px-8 py-[26px] text-center max-sm:px-2 max-sm:py-4 before:absolute before:left-1/2 before:top-0 before:h-[2px] before:w-[44%] before:-translate-x-1/2 before:scale-x-[var(--lit,0)] before:bg-gold before:shadow-[0_0_14px_var(--gold)] before:transition-transform before:duration-500 before:content-['']",
              i > 0 && 'border-0 border-l border-solid border-line'
            )}
          >
            
            <b className="font-display text-[clamp(30px,4vw,44px)] font-extrabold leading-[normal] tracking-[-0.03em] text-ink">
              <CountUp  start={0}
          end={s.value}
          duration={2.5}
          enableScrollSpy
          scrollSpyOnce={false}
          suffix="+"/>
              {/* {s.value} */}
            </b>
            <span className="text-[14px] text-muted max-sm:leading-[1.3]">{s.label}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
