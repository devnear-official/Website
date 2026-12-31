'use client';
// Team showcase: a row of portrait panels (a vertical accordion on phones). The panel under the pointer
// opens wide and shows the person's details; the rest quieten down. Works with hover, tap and keyboard focus.
// The first member is open by default so the section never looks empty.

import { useState } from 'react';
import { TEAM } from '@/content/team';
import { cx } from '@/components/ui';

export default function TeamCards() {
  const [active, setActive] = useState(0);

  return (
    <ul
      className="m-0 flex list-none flex-col gap-2.5 p-0 md:h-[500px] md:flex-row md:gap-3"
      aria-label="DevNear team"
      onPointerLeave={(e) => { if (e.pointerType === 'mouse') setActive(0); }}
    >
      {TEAM.map((m, i) => {
        const on = i === active;
        return (
          <li
            key={m.photo}
            data-on={on}
            data-reveal
            onPointerEnter={(e) => { if (e.pointerType === 'mouse') setActive(i); }}
            className={cx(
              'group relative min-w-0 overflow-hidden rounded-[22px] border border-solid bg-term shadow-soft',
              'transition-[flex-grow,height,border-color,box-shadow] duration-[700ms] ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none',
              'max-md:h-[92px] max-md:data-[on=true]:h-[460px] max-sm:data-[on=true]:h-[430px]',
              'md:flex-[1_1_0%] md:data-[on=true]:flex-[3.2_1_0%]',
              on ? 'border-gold shadow-lift' : 'border-line'
            )}
          >
            <button
              type="button"
              aria-expanded={on}
              aria-label={`${m.name}, ${m.role}`}
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="absolute inset-0 z-[3] cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-offset-[-4px]"
            />

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/images/team/${m.photo}.jpg`}
              alt=""
              width={720}
              height={900}
              loading="lazy"
              decoding="async"
              className={cx(
                'absolute inset-0 h-full w-full object-cover object-[50%_12%] transition-[transform,filter] duration-[900ms] ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none',
                on ? 'scale-100 [filter:none]' : 'scale-[1.08] [filter:grayscale(.85)_brightness(.8)_contrast(1.05)]'
              )}
            />
            {/* terminal-style shading + corner brackets */}
            <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,14,26,0)_35%,rgba(10,14,26,.92)_100%)]" />
            <span aria-hidden="true" className={cx('absolute right-3.5 top-3.5 h-4 w-4 border-0 border-r-2 border-t-2 border-solid border-gold transition-opacity duration-500', on ? 'opacity-100' : 'opacity-0')} />
            <span aria-hidden="true" className={cx('absolute left-3.5 top-3.5 h-4 w-4 border-0 border-l-2 border-t-2 border-solid border-gold transition-opacity duration-500', on ? 'opacity-100' : 'opacity-0')} />

            {/* name: always visible */}
            <div
              data-on={on}
              className={cx(
                'pointer-events-none absolute inset-x-0 bottom-0 z-[2] flex flex-col gap-1 p-4 text-white md:p-5',
                'max-md:top-0 max-md:justify-center max-md:data-[on=true]:top-auto max-md:data-[on=true]:justify-end'
              )}
            >
              <span className="font-mono text-[12px] font-semibold tracking-[0.06em] text-gold">{`// ${m.tag}`}</span>
              <b className={cx('font-display font-extrabold leading-[1.1] tracking-[-0.02em] text-white transition-[font-size] duration-500', on ? 'text-[26px] max-sm:text-[23px]' : 'text-[16px] md:max-xl:text-[14.5px]')}>
                {m.name}
              </b>
              <span className={cx('text-[13.5px] text-[rgba(255,255,255,.8)]', !on && 'md:hidden')}>{m.role}</span>

              {/* details: fade in once the panel is open */}
              <div
                aria-hidden={!on}
                className={cx(
                  'grid transition-[grid-template-rows,opacity] duration-[600ms] ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none',
                  on ? 'grid-rows-[1fr] opacity-100 delay-150' : 'grid-rows-[0fr] opacity-0'
                )}
              >
                <div className="overflow-hidden md:min-w-[300px]">
                  <p className="mt-2 max-w-[42ch] border-0 border-t border-solid border-[rgba(255,255,255,.18)] pt-3 text-[14px] leading-[1.55] text-[rgba(255,255,255,.88)]">
                    <span className="mr-1.5 font-mono text-[12px] text-gold">{'// about'}</span>
                    {m.about}
                  </p>
                  <p className="mt-3 font-mono text-[12px] text-gold">{'// skills'}</p>
                  <ul className="m-0 mt-1.5 flex list-none flex-wrap gap-1.5 p-0">
                    {m.skills.map((s) => (
                      <li key={s} className="rounded-full border border-solid border-[rgba(255,255,255,.28)] bg-[rgba(255,255,255,.08)] px-2.5 py-[3px] font-mono text-[11.5px] text-white backdrop-blur-[4px]">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
