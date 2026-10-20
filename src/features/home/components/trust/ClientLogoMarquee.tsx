'use client';
// Slow, seamless client rail. One set of chips is real (keyboard + screen readers); the copies that make the
// loop seamless are aria-hidden and not tabbable, but still clickable with a mouse.
// Pauses on hover, on keyboard focus, with the pause button, and is static for reduced-motion visitors.

import { useState } from 'react';
import { Icon, cx } from '@/components/ui';
import type { TrustClient } from '@/content/trust';

const COPIES = 4; // copies per half; enough to fill wide screens with only a few clients

type Props = { clients: TrustClient[]; activeClientId: string | null; onSelect: (id: string) => void; reduce: boolean };

export default function ClientLogoMarquee({ clients, activeClientId, onSelect, reduce }: Props) {
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [stopped, setStopped] = useState(false);
  const paused = hover || focus || stopped;

  const chip = (c: TrustClient, real: boolean, key: string) => {
    const on = c.id === activeClientId;
    return (
      <li key={key} className="shrink-0">
        <button
          type="button"
          onClick={() => onSelect(c.id)}
          aria-pressed={real ? on : undefined}
          aria-hidden={real ? undefined : true}
          tabIndex={real ? 0 : -1}
          aria-label={real ? `${c.name}${c.testimonials.length ? ': show testimonial' : ': show project'}` : undefined}
          className={cx(
            'relative flex h-[54px] min-w-[190px] cursor-pointer items-center gap-3 rounded-2xl border-[1.5px] border-solid px-4 text-left transition-[border-color,background-color,box-shadow] duration-300',
            on ? 'border-grass bg-grass-soft shadow-soft' : 'border-line bg-surface hover:border-line-2'
          )}
        >
          {c.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={c.logo} alt="" className="h-7 w-auto max-w-[96px] object-contain" />
          ) : (
            <span aria-hidden="true" className={cx('flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] font-display text-[13px] font-extrabold', on ? 'bg-grass text-white night:text-[#07170E]' : 'bg-surface-3 text-ink')}>
              {c.name.slice(0, 2)}
            </span>
          )}
          <span className="min-w-0">
            <b className="block font-display text-[15px] leading-[1.2] text-ink">{c.name}</b>
            <small className="block text-[12px] text-muted">{c.industry}{c.testimonials.length ? '' : ' · project'}</small>
          </span>
          {/* active state is not colour-only: a tick appears */}
          <span aria-hidden="true" className={cx('ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-grass text-white transition-opacity duration-300 night:text-[#07170E]', on ? 'opacity-100' : 'opacity-0')}>
            <Icon id="check" className="h-3 w-3 [stroke-width:3.2]" />
          </span>
        </button>
      </li>
    );
  };

  const half = (h: number) =>
    Array.from({ length: COPIES }).flatMap((_, k) => clients.map((c) => chip(c, h === 0 && k === 0, `${h}-${k}-${c.id}`)));

  return (
    <div className="flex flex-col gap-3">
      <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-3 px-6 max-sm:px-4">
        <p className="font-mono text-[12.5px] font-semibold text-muted">// clients we’ve built for — pick one to see their story</p>
        {!reduce ? (
          <button
            type="button"
            onClick={() => setStopped((v) => !v)}
            aria-pressed={stopped}
            aria-label={stopped ? 'Play client rail' : 'Pause client rail'}
            className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-full border-[1.5px] border-solid border-line-2 bg-surface px-3.5 font-mono text-[12px] font-semibold text-ink hover:border-gold"
          >
            {stopped ? (
              <Icon id="play" className="h-3.5 w-3.5" />
            ) : (
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden="true"><path d="M8 5v14M16 5v14" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>
            )}
            {stopped ? 'play' : 'pause'}
          </button>
        ) : null}
      </div>

      {reduce ? (
        <ul className="m-0 mx-auto flex max-w-[1240px] list-none flex-wrap justify-center gap-3 p-0 px-6 max-sm:px-4" aria-label="Clients">
          {clients.map((c) => chip(c, true, c.id))}
        </ul>
      ) : (
        <div
          className="overflow-hidden py-1 [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)]"
          onPointerEnter={() => setHover(true)}
          onPointerLeave={() => setHover(false)}
          onFocus={() => setFocus(true)}
          onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocus(false); }}
        >
          <div className={cx('flex w-max animate-marquee [animation-duration:60s]', paused && '[animation-play-state:paused]')}>
            <ul className="m-0 flex list-none gap-3 p-0 pr-3" aria-label="Clients">{half(0)}</ul>
            <ul className="m-0 flex list-none gap-3 p-0 pr-3" aria-hidden="true">{half(1)}</ul>
          </div>
        </div>
      )}
    </div>
  );
}
