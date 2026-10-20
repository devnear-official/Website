'use client';
// Tabs + the grid of tool switches. One tool is on at a time: switching it on rolls its knob down and
// opens a detail card (ToolDetail) right under that card's row, with a pointer up to the card.

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { cx } from '@/components/ui';
import { TOOLS, TOOL_TABS, type ToolTab } from '@/content/toolbox';
import { track } from '@/lib/analytics';
import ToolCapsule from './ToolCapsule';
import ToolDetail from './ToolDetail';

const PANEL_ID = 'toolbox-detail';

export default function ToolboxExperience() {
  const [tab, setTab] = useState<ToolTab>('core');
  const [active, setActive] = useState<string | null>(null);
  const [cols, setCols] = useState(6);
  const [caret, setCaret] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const list = useRef<HTMLUListElement>(null);
  const panel = useRef<HTMLLIElement>(null);

  const tools = TOOLS.filter((t) => t.tabs.includes(tab));
  const index = tools.findIndex((t) => t.id === active);
  const tool = index >= 0 ? tools[index] : null;
  const meta = TOOL_TABS.find((t) => t.id === tab)!;

  // how many capsules fit on a row → where the detail card goes
  const measure = useCallback(() => {
    const ul = list.current;
    const first = ul?.querySelector<HTMLElement>('li[data-cap]');
    if (!ul || !first) return;
    const gap = parseFloat(getComputedStyle(ul).columnGap) || 0;
    setCols(Math.max(1, Math.floor((ul.clientWidth + gap) / (first.offsetWidth + gap))));
  }, []);
  useLayoutEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (list.current) ro.observe(list.current);
    return () => ro.disconnect();
  }, [measure]);

  // pointer position: centre of the active capsule
  useLayoutEffect(() => {
    if (!active || !list.current) return;
    const li = list.current.querySelector<HTMLElement>(`li[data-cap="${active}"]`);
    if (li) setCaret(li.offsetLeft + li.offsetWidth / 2);
  }, [active, cols, tab]);

  // bring the card into view when it opens below the fold
  useEffect(() => {
    if (!active || !panel.current) return;
    const r = panel.current.getBoundingClientRect();
    if (r.bottom > innerHeight) {
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      panel.current.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
    }
  }, [active]);

  // Escape switches the open tool off
  useEffect(() => {
    if (!active) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      const id = active;
      setActive(null);
      list.current?.querySelector<HTMLElement>(`[data-tool="${id}"]`)?.focus();
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [active]);

  const open = (id: string | null, how: string) => {
    setActive(id);
    track('toolbox_toggle', { tool: id ?? active ?? '', on: !!id, how });
  };
  const step = (d: number) => open(tools[(index + d + tools.length) % tools.length].id, 'arrow');
  const pickTab = (id: ToolTab) => { setTab(id); setActive(null); track('toolbox_tab', { tab: id }); };

  const onTabKey = (e: KeyboardEvent, i: number) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + TOOL_TABS.length) % TOOL_TABS.length;
    pickTab(TOOL_TABS[n].id);
    tabRefs.current[n]?.focus();
  };

  // the card sits after the last capsule of the active row (flex `order`)
  const rowEnd = index >= 0 ? Math.min(tools.length - 1, Math.floor(index / cols) * cols + cols - 1) : -1;

  return (
    <div className="flex flex-col gap-8">
      <div role="tablist" aria-label="Tool groups" className="mx-auto flex max-w-full flex-wrap justify-center gap-2 max-sm:-mx-4 max-sm:flex-nowrap max-sm:justify-start max-sm:overflow-x-auto max-sm:px-4 max-sm:[scrollbar-width:none]">
        {TOOL_TABS.map((t, i) => {
          const sel = t.id === tab;
          return (
            <button
              key={t.id}
              ref={(el) => { tabRefs.current[i] = el; }}
              id={`toolbox-tab-${t.id}`}
              type="button"
              role="tab"
              aria-selected={sel}
              aria-controls="toolbox-panel"
              tabIndex={sel ? 0 : -1}
              onClick={() => pickTab(t.id)}
              onKeyDown={(e) => onTabKey(e, i)}
              className={cx(
                'inline-flex min-h-[44px] flex-none cursor-pointer items-center gap-2 rounded-full border-[1.5px] border-solid px-[18px] text-[14px] font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-[2.5px] focus-visible:outline-offset-2 focus-visible:outline-gold',
                sel ? 'border-ink bg-ink text-bg' : 'border-line-2 bg-surface text-body hover:border-gold'
              )}
            >
              {t.label}
              <span className={cx('rounded-full px-1.5 py-px font-mono text-[11px]', sel ? 'bg-[rgba(255,255,255,.16)] night:bg-[rgba(0,0,0,.12)]' : 'bg-surface-2 text-muted')}>
                {TOOLS.filter((x) => x.tabs.includes(t.id)).length}
              </span>
            </button>
          );
        })}
      </div>

      <p className="m-0 border-0 border-b border-dashed border-line-2 pb-4 text-center text-[14.5px] text-body">
        <b className="text-ink">{meta.label}.</b> {meta.hint} <span className="text-muted max-sm:block">Switch a tool on to see why we use it.</span>
      </p>

      <ul
        key={tab}
        ref={list}
        id="toolbox-panel"
        role="tabpanel"
        aria-labelledby={`toolbox-tab-${tab}`}
        className="relative m-0 flex list-none flex-wrap justify-center gap-x-4 gap-y-7 p-0 max-sm:gap-x-3 max-sm:gap-y-5"
      >
        {tools.map((t, i) => (
          <li
            key={t.id}
            data-cap={t.id}
            className="w-[184px] animate-rise-in motion-reduce:animate-none max-sm:w-[calc(50%-6px)] max-sm:max-w-[190px]"
            style={{ animationDelay: `${i * 45}ms`, order: i * 2 }}
          >
            <ToolCapsule tool={t} on={active === t.id} panelId={PANEL_ID} onToggle={() => open(active === t.id ? null : t.id, 'press')} />
          </li>
        ))}
        {tool && (
          <li ref={panel} className="w-full scroll-mb-6 pt-2" style={{ order: rowEnd * 2 + 1 }}>
            <ToolDetail
              id={PANEL_ID}
              tool={tool}
              caret={caret}
              index={index}
              total={tools.length}
              onPrev={() => step(-1)}
              onNext={() => step(1)}
              onClose={() => open(null, 'close')}
            />
          </li>
        )}
      </ul>
    </div>
  );
}
