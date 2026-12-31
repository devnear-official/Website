'use client';
// Four trust cards shaped like leaves that sit together like a four-leaf clover and separate on hover, keyboard focus or tap.
// Content is always readable in both states; the motion is only a reveal.

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Icon, cx } from '@/components/ui';
import { LogoMark } from '@/components/layout/LogoMark';
import { TRUST_CARDS } from '@/content/trust';

// Four leaves around a centre: each leaf's two pointed tips run along a diagonal, one tip touching the centre.
// per leaf: compact offset (toward the centre) + tilt, expanded offset (away from it), leaf shape and a soft
// green tint that deepens toward the centre tip.
const POSE = [
  { cx: '8px', cy: '8px', cr: '-2deg', ex: '-8px', ey: '-8px', leaf: 'rounded-[10px_46%_10px_46%] max-sm:rounded-[8px_34%_8px_34%]', tint: 'bg-[linear-gradient(135deg,var(--surface)_45%,var(--grass-soft))]' },
  { cx: '-8px', cy: '8px', cr: '2deg', ex: '8px', ey: '-8px', leaf: 'rounded-[46%_10px_46%_10px] max-sm:rounded-[34%_8px_34%_8px]', tint: 'bg-[linear-gradient(225deg,var(--surface)_45%,var(--grass-soft))]' },
  { cx: '8px', cy: '-8px', cr: '2deg', ex: '-8px', ey: '8px', leaf: 'rounded-[46%_10px_46%_10px] max-sm:rounded-[34%_8px_34%_8px]', tint: 'bg-[linear-gradient(45deg,var(--surface)_45%,var(--grass-soft))]' },
  { cx: '-8px', cy: '-8px', cr: '-2deg', ex: '8px', ey: '8px', leaf: 'rounded-[10px_46%_10px_46%] max-sm:rounded-[8px_34%_8px_34%]', tint: 'bg-[linear-gradient(315deg,var(--surface)_45%,var(--grass-soft))]' },
];

export default function TrustFlowerCards() {
  const [manual, setManual] = useState(false); // hover / focus / tap
  const [inView, setInView] = useState(false); // scrolled into the middle of the screen
  const open = manual || inView;
  const setOpen = setManual;
  const root = useRef<HTMLDivElement>(null);

  // the leaves open as the flower scrolls into view and fold back when it leaves
  useEffect(() => {
    const el = root.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: '-18% 0px -18% 0px', threshold: [0.35] });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // close when tapping outside on touch screens
  useEffect(() => {
    if (!manual) return;
    const off = (e: PointerEvent) => { if (root.current && !root.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('pointerdown', off);
    return () => document.removeEventListener('pointerdown', off);
  }, [manual]);

  const lastPointer = useRef<string>('mouse');

  return (
    <div
      ref={root}
      data-open={open}
      className="group relative mx-auto w-full max-w-[600px] p-1.5"
      onPointerDown={(e) => { lastPointer.current = e.pointerType; }}
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') setOpen(true); }}
      onPointerLeave={(e) => { if (e.pointerType === 'mouse') setOpen(false); }}
      onFocus={() => setOpen(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false); }}
    >
      <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 max-sm:gap-2" aria-label="Why you can trust DevNear">
        {TRUST_CARDS.map((c, i) => {
          const p = POSE[i];
          const style = { '--cx': p.cx, '--cy': p.cy, '--cr': p.cr, '--ex': p.ex, '--ey': p.ey } as CSSProperties;
          return (
            <li key={c.id} style={style} className={cx(
              'relative z-[1] [transform:translate(var(--cx),var(--cy))_rotate(var(--cr))] transition-transform duration-[650ms] ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none',
              'group-data-[open=true]:[transform:translate(var(--ex),var(--ey))_rotate(0deg)]'
            )}>
              <a
                href={c.href}
                onClick={(e) => {
                  // touch: first tap opens the flower, the next tap follows the link
                  if (lastPointer.current === 'touch' && !open) { e.preventDefault(); setOpen(true); }
                }}
                className={cx(
                  'group/card flex aspect-[1.15/1] h-full flex-col items-center justify-center gap-1.5 border border-solid border-line px-[13%] py-[9%] text-center text-body no-underline shadow-soft transition-[box-shadow,border-color] duration-500',
                  'hover:border-gold focus-visible:border-gold group-data-[open=true]:shadow-lift',
                  'max-sm:aspect-auto max-sm:min-h-[168px] max-sm:px-4 max-sm:py-5',
                  p.leaf, p.tint
                )}
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-grass-soft text-grass-ink">
                  <Icon id={c.icon} className="h-5 w-5" />
                </span>
                <h3 className="text-[16px] leading-[1.2] max-sm:text-[14.5px]">{c.title}</h3>
                <p className="text-[13px] leading-[1.45] text-muted max-sm:text-[12px]">{c.text}</p>
                <span className="mt-0.5 inline-flex items-center justify-center gap-1.5 text-center text-[13px] font-semibold text-grass-ink max-sm:text-[12px]">
                  {c.cta}
                  <Icon id="arrow" className="h-3.5 w-3.5 transition-transform duration-300 group-hover/card:translate-x-[3px]" />
                </span>
              </a>
            </li>
          );
        })}
      </ul>

      {/* the DevNear seal in the middle: always visible; the leaves open around it */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 z-[2] flex h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-solid border-line bg-bg shadow-soft transition-[transform,opacity] duration-[650ms] ease-[cubic-bezier(.2,.7,.2,1)] group-data-[open=true]:scale-[0.92] group-data-[open=true]:shadow-lift motion-reduce:transition-none max-sm:h-[54px] max-sm:w-[54px]"
      >
        <LogoMark size={40} className="h-10 w-10 max-sm:h-8 max-sm:w-8" />
        <span className="mt-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted max-sm:hidden">proof</span>
      </span>
    </div>
  );
}
