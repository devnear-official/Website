'use client';
// One tool as a vertical switch. Off: the logo sits at the top with the tool name under it.
// Press it and the logo rolls down to the bottom (like a switch knob), the ring closes and
// the detail card opens under its row (ToolDetail). Press again to switch it off.

import type { CSSProperties } from 'react';
import { Icon, cx } from '@/components/ui';
import type { Tool } from '@/content/toolbox';
import { TOOL_ICONS, toolColorVars } from './toolIcons';

const EASE = 'ease-[cubic-bezier(.7,0,.2,1)]';

function Mini({ on }: { on?: boolean }) {
  // the little switch drawn next to "OFF" / "IN OUR STACK"
  return (
    <span aria-hidden="true" className={cx('relative inline-block h-[14px] w-[26px] flex-none rounded-full transition-colors duration-500', on ? 'bg-[var(--c)]' : 'bg-line-2')}>
      <span className={cx('absolute top-[2px] h-2.5 w-2.5 rounded-full bg-surface shadow-[0_1px_2px_rgba(0,0,0,.25)] transition-[left] duration-500', on ? 'left-[14px]' : 'left-[2px]')} />
    </span>
  );
}

export default function ToolCapsule({ tool, on, onToggle, panelId }: { tool: Tool; on: boolean; onToggle: () => void; panelId: string }) {
  const mark = tool.icon ? TOOL_ICONS[tool.icon] : undefined;

  return (
    <button
      type="button"
      aria-pressed={on}
      aria-expanded={on}
      aria-controls={on ? panelId : undefined}
      data-tool={tool.id}
      onClick={onToggle}
      style={toolColorVars(tool.color) as CSSProperties}
      className="group relative block h-[372px] w-full cursor-pointer rounded-full border-0 bg-transparent p-0 text-center [--c:var(--cd)] night:[--c:var(--cn)] focus-visible:outline focus-visible:outline-[2.5px] focus-visible:outline-offset-4 focus-visible:outline-gold max-sm:h-[360px]"
    >
      {/* dashed shell + brand-coloured arc on the right; the arc closes into a full ring when on */}
      <span aria-hidden="true" className="absolute inset-0 rounded-full border-[1.5px] border-dashed border-line-2" />
      <span
        aria-hidden="true"
        className={cx(
          'absolute inset-0 rounded-full border-[4px] border-solid border-transparent [border-right-color:var(--c)] transition-[border-color] duration-700',
          'group-hover:[border-bottom-color:var(--c)] group-aria-pressed:[border-color:var(--c)]'
        )}
      />
      {/* inner pill */}
      <span
        aria-hidden="true"
        className="absolute inset-[9px] rounded-full bg-surface shadow-soft transition-[background-color] duration-700 group-aria-pressed:bg-[color-mix(in_srgb,var(--c)_9%,var(--surface))]"
      />

      {/* the empty "socket" the knob drops into */}
      <span
        aria-hidden="true"
        className="absolute left-[calc(50%-58px)] top-[236px] z-[1] flex h-[116px] w-[116px] items-center justify-center rounded-full border-2 border-dashed border-line-2 text-muted transition-[opacity,transform] duration-500 group-hover:scale-[1.04] group-hover:border-[var(--c)] group-hover:text-[var(--c)] group-aria-pressed:scale-90 group-aria-pressed:opacity-0 max-sm:left-[calc(50%-52px)] max-sm:h-[104px] max-sm:w-[104px]"
      >
        <Icon id="chevd" className="h-5 w-5 animate-bounce motion-reduce:animate-none" />
      </span>

      {/* the knob: rolls from the top to the bottom */}
      <span
        aria-hidden="true"
        className={cx(
          'absolute left-[calc(50%-58px)] top-5 z-[2] flex h-[116px] w-[116px] items-center justify-center rounded-full border-[10px] border-solid border-[var(--c)] bg-surface',
          'transition-[transform,box-shadow] duration-[750ms] motion-reduce:transition-none', EASE,
          'group-aria-pressed:translate-y-[216px] group-aria-pressed:shadow-[0_16px_34px_-12px_var(--c)] max-sm:left-[calc(50%-52px)] max-sm:h-[104px] max-sm:w-[104px] max-sm:border-[9px] max-sm:group-aria-pressed:translate-y-[216px]'
        )}
      >
        <span className={cx('flex transition-transform duration-[750ms] motion-reduce:transition-none', EASE, 'group-hover:scale-110 group-aria-pressed:rotate-[360deg]')}>
          {mark ? (
            <svg viewBox="0 0 24 24" className="h-[48px] w-[48px] fill-[var(--c)] max-sm:h-[42px] max-sm:w-[42px]"><path d={mark.path} /></svg>
          ) : (
            <Icon id={tool.glyph ?? 'code'} className="h-[50px] w-[50px] text-[var(--c)] max-sm:h-[44px] max-sm:w-[44px]" />
          )}
        </span>
      </span>

      {/* off: name under the knob */}
      <span
        className={cx(
          'absolute inset-x-5 top-[166px] z-[1] flex flex-col items-center gap-2.5 transition-[opacity,transform] duration-500 motion-reduce:transition-none',
          'group-aria-pressed:translate-y-6 group-aria-pressed:opacity-0 max-sm:top-[150px]'
        )}
      >
        <span className="font-display text-[17px] font-bold leading-[1.2] text-ink max-sm:text-[15.5px]">{tool.name}</span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold tracking-[0.08em] text-muted">
          <Mini />OFF
        </span>
      </span>

      {/* on: name + pointer to the detail card */}
      <span className="absolute inset-x-[22px] top-[64px] z-[1] flex flex-col items-center gap-2.5 max-sm:inset-x-4 max-sm:top-[56px]">
        <span className="inline-flex -translate-y-2 items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.1em] text-[var(--c)] opacity-0 transition-[opacity,transform] duration-500 group-aria-pressed:translate-y-0 group-aria-pressed:opacity-100 group-aria-pressed:delay-[280ms] motion-reduce:transition-none">
          <Mini on />ON
        </span>
        <span className="-translate-y-2 font-display text-[20px] font-extrabold leading-[1.15] text-ink opacity-0 transition-[opacity,transform] duration-500 group-aria-pressed:translate-y-0 group-aria-pressed:opacity-100 group-aria-pressed:delay-[350ms] motion-reduce:transition-none max-sm:text-[17px]">
          {tool.name}
        </span>
        <span className="-translate-y-2 rounded-full bg-[color-mix(in_srgb,var(--c)_14%,transparent)] px-2.5 py-1 text-[11px] font-semibold text-ink opacity-0 transition-[opacity,transform] duration-500 group-aria-pressed:translate-y-0 group-aria-pressed:opacity-100 group-aria-pressed:delay-[420ms] motion-reduce:transition-none">
          {tool.for}
        </span>
        <span className="mt-1 inline-flex -translate-y-2 items-center gap-1 text-[12px] font-semibold text-muted opacity-0 transition-[opacity,transform] duration-500 group-aria-pressed:translate-y-0 group-aria-pressed:opacity-100 group-aria-pressed:delay-[490ms] motion-reduce:transition-none">
          Details below <Icon id="chevd" className="h-3.5 w-3.5" />
        </span>
      </span>
      <span className="sr">{on ? 'Switched on, details shown below.' : 'Press to see why we use it.'}</span>
    </button>
  );
}
