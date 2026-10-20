'use client';
// The detail card that opens under a row when a tool is switched on: big, readable "why we use it",
// where it shows up in a client project, and prev/next to browse the tab without closing.

import type { CSSProperties } from 'react';
import { Icon } from '@/components/ui';
import { TOOL_TABS, type Tool } from '@/content/toolbox';
import { TOOL_ICONS, toolColorVars } from './toolIcons';

function Mark({ tool, className }: { tool: Tool; className: string }) {
  const mark = tool.icon ? TOOL_ICONS[tool.icon] : undefined;
  return mark
    ? <svg viewBox="0 0 24 24" aria-hidden="true" className={className}><path d={mark.path} /></svg>
    : <Icon id={tool.glyph ?? 'code'} className={className} />;
}

const NAV_BTN =
  'inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-solid border-line-2 bg-surface text-ink transition-colors hover:border-[var(--c)] hover:text-[var(--c)] focus-visible:outline focus-visible:outline-[2.5px] focus-visible:outline-offset-2 focus-visible:outline-gold';

export default function ToolDetail({
  id, tool, caret, index, total, onPrev, onNext, onClose,
}: {
  id: string; tool: Tool; caret: number; index: number; total: number;
  onPrev: () => void; onNext: () => void; onClose: () => void;
}) {
  const groups = TOOL_TABS.filter((t) => t.id !== 'core' && tool.tabs.includes(t.id)).map((t) => t.label);

  return (
    <div
      id={id}
      role="region"
      aria-label={`${tool.name}: why we use it`}
      style={toolColorVars(tool.color) as CSSProperties}
      className="relative animate-rise-in [--c:var(--cd)] night:[--c:var(--cn)] motion-reduce:animate-none"
    >
      {/* pointer up to the capsule that opened it */}
      <span
        aria-hidden="true"
        className="absolute -top-[9px] z-[2] h-[18px] w-[18px] rotate-45 border-0 border-l-[1.5px] border-t-[1.5px] border-solid border-[color-mix(in_srgb,var(--c)_45%,var(--line))] bg-surface transition-[left] duration-500 ease-[cubic-bezier(.7,0,.2,1)]"
        style={{ left: caret - 9 }}
      />
      <div className="relative overflow-hidden rounded-[28px] border-[1.5px] border-solid border-[color-mix(in_srgb,var(--c)_45%,var(--line))] bg-surface shadow-lift">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-[var(--c)]" />
        {/* soft brand glow + oversized faded mark */}
        <span aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--c)_16%,transparent),transparent_70%)]" />
        <Mark tool={tool} className="pointer-events-none absolute -bottom-10 right-6 h-[220px] w-[220px] fill-[var(--c)] text-[var(--c)] opacity-[0.06] max-md:hidden" />

        <div key={tool.id} className="relative grid animate-rise-in grid-cols-[minmax(0,250px)_minmax(0,1fr)_minmax(0,300px)] gap-9 p-9 motion-reduce:animate-none max-xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] max-xl:gap-7 max-md:grid-cols-1 max-md:gap-6 max-sm:p-6">
          {/* who */}
          <div className="flex flex-col items-start gap-4 max-xl:col-span-2 max-xl:flex-row max-xl:items-center max-md:col-span-1">
            <span className="flex h-[84px] w-[84px] flex-none items-center justify-center rounded-full border-[7px] border-solid border-[var(--c)] bg-surface shadow-[0_14px_30px_-14px_var(--c)]">
              <Mark tool={tool} className="h-[38px] w-[38px] fill-[var(--c)] text-[var(--c)]" />
            </span>
            <div className="flex flex-col gap-2.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.1em] text-[var(--c)]">
                <span className="relative inline-block h-[14px] w-[26px] rounded-full bg-[var(--c)]"><span className="absolute left-[14px] top-[2px] h-2.5 w-2.5 rounded-full bg-surface" /></span>
                IN OUR STACK
              </span>
              <h3 className="m-0 font-display text-[32px] font-extrabold leading-[1.05] tracking-[-0.02em] text-ink max-sm:text-[26px]">{tool.name}</h3>
              <div className="flex flex-wrap gap-1.5">
                {tool.for.split(' · ').map((f) => (
                  <span key={f} className="rounded-full bg-[color-mix(in_srgb,var(--c)_13%,transparent)] px-2.5 py-1 text-[12px] font-semibold text-ink">{f}</span>
                ))}
                {groups.map((g) => (
                  <span key={g} className="rounded-full border border-solid border-line-2 px-2.5 py-[3px] text-[12px] font-medium text-muted">{g}</span>
                ))}
              </div>
            </div>
          </div>

          {/* why */}
          <div className="flex flex-col gap-3">
            <span className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.12em] text-muted">Why it’s in our projects</span>
            <p className="m-0 font-display text-[22px] font-bold leading-[1.3] tracking-[-0.01em] text-ink max-sm:text-[19px]">{tool.use}</p>
            <p className="m-0 text-[16px] leading-[1.65] text-body max-sm:text-[15px]">{tool.why}</p>
          </div>

          {/* where */}
          <div className="flex flex-col gap-3.5 self-start rounded-[20px] border border-solid border-line bg-surface-2 p-5">
            <span className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.12em] text-muted">In your project</span>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {tool.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-[15px] leading-[1.45] text-ink">
                  <span className="mt-px flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[var(--c)] text-white night:text-[#0E1511]">
                    <Icon id="check" className="h-3 w-3" />
                  </span>
                  {pt}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative flex flex-wrap items-center justify-between gap-3 border-0 border-t border-dashed border-line-2 px-9 py-4 max-sm:px-6">
          <div className="flex items-center gap-2">
            <button type="button" onClick={onPrev} aria-label="Previous tool" className={NAV_BTN}><Icon id="arrow" className="h-4 w-4 rotate-180" /></button>
            <button type="button" onClick={onNext} aria-label="Next tool" className={NAV_BTN}><Icon id="arrow" className="h-4 w-4" /></button>
            <span className="ml-1.5 font-mono text-[12.5px] text-muted">{index + 1} / {total}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border-[1.5px] border-solid border-line-2 bg-surface px-4 text-[13.5px] font-semibold text-ink transition-colors hover:border-[var(--c)] focus-visible:outline focus-visible:outline-[2.5px] focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <span aria-hidden="true" className="relative inline-block h-[14px] w-[26px] rounded-full bg-line-2"><span className="absolute left-[2px] top-[2px] h-2.5 w-2.5 rounded-full bg-surface" /></span>
            Switch off
          </button>
        </div>
      </div>
    </div>
  );
}
