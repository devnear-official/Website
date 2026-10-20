'use client';
// The card wall on the right of Problem → Solution: problem cards and free-tool cards in columns that
// drift slowly up and down. Hover a problem card to see the fix; click to select it.
//
// - Each column renders its cards twice so the loop is seamless; the copy is aria-hidden and not focusable.
// - Drift pauses on hover, keyboard focus, the pause button, and while the wall is off screen.
// - Reduced motion: no drift, every card shown once in a normal grid.
// - Phones (columns = 0): two swipeable rails instead of drifting columns.

import { useEffect, useRef, useState } from 'react';
import { Icon, cx } from '@/components/ui';
import { FINDER_DRIFT_S, FINDER_PROBLEMS, FINDER_TOOLS, FINDER_WALL, type FinderProblem, type FinderTool, type Scene } from '@/content/finder';
import { track } from '@/lib/analytics';

const TOOL_TONE: Record<FinderTool['tone'], string> = {
  gold: 'bg-[rgba(255,182,39,.14)] text-[#FFB627]',
  grass: 'bg-[rgba(143,211,166,.14)] text-[#8FD3A6]',
  ink: 'bg-[rgba(245,242,233,.1)] text-[#F5F2E9]',
  clay: 'bg-[rgba(242,160,138,.15)] text-[#F2A08A]',
};

type Card = { kind: 'p'; item: FinderProblem } | { kind: 't'; item: FinderTool };

const CARDS: Card[] = FINDER_WALL.map((code) => {
  const [kind, id] = code.split(':');
  if (kind === 'p') return { kind: 'p', item: FINDER_PROBLEMS.find((p) => p.id === id)! };
  return { kind: 't', item: FINDER_TOOLS.find((t) => t.id === id)! };
});

function split(n: number) {
  const cols: Card[][] = Array.from({ length: n }, () => []);
  CARDS.forEach((c, i) => cols[i % n].push(c));
  return cols;
}

export default function FinderWall({
  selected, onSelect, columns, reduce,
}: { selected: string; onSelect: (id: string) => void; columns: 0 | 2 | 3; reduce: boolean }) {
  const [paused, setPaused] = useState(false);
  const [offscreen, setOffscreen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOffscreen(!e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const card = (c: Card, copy: boolean, key: string, className?: string) =>
    c.kind === 'p'
      ? <ProblemCard key={key} p={c.item} on={selected === c.item.id} copy={copy} onSelect={onSelect} className={className} />
      : <ToolCard key={key} t={c.item} copy={copy} className={className} />;

  /* phones: two swipeable rails */
  if (columns === 0) {
    const rail = 'flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden';
    return (
      <div id="tools" className="-mx-4 flex scroll-mt-24 flex-col gap-4">
        <p className="px-4 text-[13px] text-[#AEB9B0]">Tap a problem to see the fix · swipe for more</p>
        <div className={rail} role="group" aria-label="Business problems">
          {CARDS.filter((c) => c.kind === 'p').map((c) => card(c, false, c.item.id, 'w-[256px] flex-none snap-start'))}
        </div>
        <div className={rail} role="group" aria-label="Free tools">
          {CARDS.filter((c) => c.kind === 't').map((c) => card(c, false, c.item.id, 'w-[220px] flex-none snap-start'))}
        </div>
      </div>
    );
  }

  /* reduced motion: a still grid, every card once */
  if (reduce) {
    return (
      <div id="tools" className="grid scroll-mt-24 gap-4" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
        {split(columns).map((col, ci) => (
          <div key={ci} className="flex min-w-0 flex-col gap-4">{col.map((c) => card(c, false, c.item.id))}</div>
        ))}
      </div>
    );
  }

  const stopped = paused || offscreen;
  return (
    <div id="tools" ref={root} className="absolute inset-0 scroll-mt-24">
      <div
        className="grid h-full gap-4 overflow-hidden [mask-image:linear-gradient(180deg,transparent_0,#000_90px,#000_calc(100%-90px),transparent_100%)] [&:focus-within_[data-col]]:[animation-play-state:paused] [&:hover_[data-col]]:[animation-play-state:paused]"
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      >
        {split(columns).map((col, ci) => (
          <div key={ci} className="min-w-0">
            <div
              data-col
              className={cx('flex flex-col gap-4 pb-4', ci % 2 ? 'animate-drift-down' : 'animate-drift-up', stopped && '[animation-play-state:paused]')}
              style={{ animationDuration: `${FINDER_DRIFT_S[ci % 3]}s`, animationDelay: `${-[6, 30, 44][ci % 3]}s` }}
            >
              {col.map((c) => card(c, false, c.item.id))}
              {col.map((c) => card(c, true, c.item.id + '-copy'))}
            </div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-6 right-2 z-[3] flex items-center gap-2.5">
        <span className="rounded-full border border-solid border-[#26332B] bg-[rgba(14,21,17,.82)] px-3 py-2 text-[12.5px] text-[#AEB9B0] backdrop-blur-[6px]">
          Tap a problem · hover to see the fix
        </span>
        <button
          type="button"
          onClick={() => { setPaused(!paused); track('finder_wall_pause', { paused: !paused }); }}
          aria-pressed={paused}
          aria-label={paused ? 'Play the card wall' : 'Pause the card wall'}
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-solid border-[#34453A] bg-[rgba(14,21,17,.82)] text-[#F5F2E9] backdrop-blur-[6px] transition-colors hover:border-gold"
        >
          {paused
            ? <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z" /></svg>
            : <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z" /></svg>}
        </button>
      </div>
    </div>
  );
}

/* ---------- cards ---------- */

function SceneRows({ scene, after }: { scene: Scene; after?: boolean }) {
  return (
    <>
      <span className={cx('flex justify-between font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em]', after ? 'text-[#8FD3A6]' : 'text-[rgba(245,242,233,.62)]')}>
        <span className="truncate">{scene.title}</span>
        <span className={cx('flex-none pl-2', !after && 'text-[#F2A08A]')}>● {after ? 'live' : 'today'}</span>
      </span>
      {scene.rows.map(([a, b, c]) => (
        <span
          key={a}
          className={cx(
            'flex items-center gap-2 rounded-[9px] px-[9px] py-[7px] text-[11.5px]',
            after ? 'bg-[rgba(255,255,255,.94)] text-[#15201A] shadow-[0_6px_14px_-8px_rgba(0,0,0,.5)]' : 'border border-dashed border-[rgba(255,255,255,.14)] bg-[rgba(255,255,255,.07)] text-[#E9E4D8]'
          )}
        >
          <span className={cx('min-w-0 flex-1 truncate', after && 'font-semibold')}>{a}</span>
          {b && <span className={cx('text-[10.5px] tabular-nums', after ? 'text-[#646E66]' : 'text-[rgba(245,242,233,.6)]')}>{b}</span>}
          <span className={cx('rounded-md px-1.5 py-0.5 text-[10px] font-bold', after ? 'bg-[#E3F2E8] text-[#1B6B3C]' : 'bg-[rgba(242,160,138,.16)] text-[#F2A08A]')}>{c}</span>
        </span>
      ))}
    </>
  );
}

function ProblemCard({
  p, on, copy, onSelect, className,
}: { p: FinderProblem; on: boolean; copy: boolean; onSelect: (id: string) => void; className?: string }) {
  const n = String(FINDER_PROBLEMS.indexOf(p) + 1).padStart(2, '0');
  const layer = 'absolute inset-3.5 flex flex-col gap-[7px] transition-[opacity,transform] duration-[450ms] ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none';
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-hidden={copy || undefined}
      tabIndex={copy ? -1 : undefined}
      onClick={() => onSelect(p.id)}
      className={cx(
        'group flex w-full cursor-pointer flex-col overflow-hidden rounded-[20px] border border-solid bg-[#17211B] p-0 text-left transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(.2,.7,.2,1)]',
        'hover:-translate-y-1 hover:shadow-[0_30px_60px_-28px_rgba(0,0,0,.8)] focus-visible:outline focus-visible:outline-[2.5px] focus-visible:outline-offset-[3px] focus-visible:outline-gold',
        on ? 'border-gold shadow-[0_0_0_2px_#FFB627]' : 'border-[#26332B]',
        className
      )}
    >
      <span className="relative block h-[172px]" style={{ background: p.tone }} aria-hidden="true">
        <span className={cx(layer, 'group-hover:-translate-y-3.5 group-hover:opacity-0 group-aria-pressed:-translate-y-3.5 group-aria-pressed:opacity-0')}>
          <SceneRows scene={p.before} />
        </span>
        <span className={cx(layer, 'translate-y-3.5 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-aria-pressed:translate-y-0 group-aria-pressed:opacity-100')}>
          <SceneRows scene={p.after} after />
        </span>
      </span>
      <span className="flex flex-col gap-1.5 px-4 pb-4 pt-3.5">
        <span className="flex items-center justify-between">
          <span className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#8A978D]">PROBLEM {n}</span>
          <span className={cx('h-2.5 w-2.5 rounded-full', on ? 'animate-pulse-gold bg-gold motion-reduce:animate-none' : 'border-[1.5px] border-solid border-[#4A5A4F]')} />
        </span>
        <span className="text-[15px] font-bold leading-[1.3] text-[#F5F2E9]">{p.title}</span>
        <span className="grid text-[12.5px] font-semibold leading-[1.4] [&>*]:[grid-area:1/1]">
          <span className="text-[#8A978D] transition-opacity duration-300 group-hover:opacity-0 group-aria-pressed:opacity-0">Hover to see the fix</span>
          <span className="text-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-aria-pressed:opacity-100">→ {p.solution}</span>
        </span>
      </span>
    </button>
  );
}

function ToolCard({ t, copy, className }: { t: FinderTool; copy: boolean; className?: string }) {
  return (
    <a
      href={t.href}
      aria-hidden={copy || undefined}
      tabIndex={copy ? -1 : undefined}
      onClick={() => track('finder_tool_click', { tool: t.id })}
      className={cx(
        'group flex flex-col gap-[9px] rounded-[20px] border border-solid border-[#26332B] bg-[#121B16] p-[18px] no-underline transition-[transform,border-color] duration-300 hover:-translate-y-[3px] hover:border-gold focus-visible:outline focus-visible:outline-[2.5px] focus-visible:outline-offset-[3px] focus-visible:outline-gold',
        className
      )}
    >
      <span className="flex items-start justify-between">
        <span className={cx('flex h-[38px] w-[38px] items-center justify-center rounded-xl', TOOL_TONE[t.tone])}><Icon id={t.icon} className="h-5 w-5" /></span>
        <span className="font-mono text-[10.5px] font-semibold tracking-[0.08em] text-[#8A978D]">FREE TOOL</span>
      </span>
      <span className="font-display text-[17px] font-bold leading-[1.2] text-[#F5F2E9]">{t.title}</span>
      <span className="text-[13px] leading-[1.45] text-[#9CA89F]">{t.text}</span>
      <span className="flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] border-solid border-[#34453A] text-[#E4E9E2] transition-[transform,background-color,color] duration-300 group-hover:translate-x-[3px] group-hover:bg-gold group-hover:text-gold-ink">
        <Icon id="arrow" className="h-[15px] w-[15px]" />
      </span>
    </a>
  );
}
