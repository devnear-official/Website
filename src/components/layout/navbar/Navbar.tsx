'use client';
// Section 1 · Navbar — terminal style, a mega menu per item, mobile drawer. Styled with Tailwind.
// Menu text and links: content/nav.ts. Colours/fonts: tailwind.config.ts (CSS variables, so day/night just works).

import { useCallback, useEffect, useRef, useState } from 'react';
import { NAV_MENUS, type NavMenu } from '@/config/nav';

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ');

const Icon = ({ id, className = 'h-[18px] w-[18px]' }: { id: string; className?: string }) => (
  <svg className={cx('i shrink-0', className)} aria-hidden="true">
    <use href={`#${id}`} />
  </svg>
);

const BTN_RESET = 'appearance-none border-0 bg-transparent p-0 m-0 font-[inherit] cursor-pointer';
const DOT = 'inline-block h-[7px] w-[7px] shrink-0 rounded-full bg-online animate-pulse-dot motion-reduce:animate-none';

// "$ …" command · "✓ …" success · two leading spaces = dim output
function TermLine({ line }: { line: string }) {
  if (line.startsWith('$')) return <><span className="text-[#FFC247]">$</span>{line.slice(1)}</>;
  if (line.startsWith('✓')) return <><span className="text-[#4CC982]">✓</span>{line.slice(1)}</>;
  if (line.startsWith('  ')) return <span className="text-term-dim">{line}</span>;
  return <>{line}</>;
}

function dhakaTime() {
  try {
    return new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Dhaka' });
  } catch {
    return new Date().toTimeString().slice(0, 5);
  }
}

function Logo() {
  return (
    <>
      <svg width="38" height="22" viewBox="0 0 48 28" fill="none" aria-hidden="true" className="shrink-0">
        <path d="M3 3h9a11 11 0 0 1 0 22H3z" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
        <path d="M28 25V3l16 22V3" stroke="#23894D" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx="44" cy="3" r="3.4" fill="#FFB627" />
      </svg>
      <b className="flex items-center font-mono text-[19px] font-bold tracking-[-0.04em]">
        devnear_
        <span aria-hidden="true" className="ml-0.5 inline-block h-5 w-2.5 bg-gold animate-blink motion-reduce:animate-none" />
      </b>
    </>
  );
}

function Cta({ full, onClick }: { full?: boolean; onClick?: () => void }) {
  return (
    <a
      href="/#start"
      onClick={onClick}
      className={cx(
        'group relative inline-flex h-11 min-w-[178px] items-center justify-center overflow-hidden rounded-xl bg-gold px-[18px]',
        'font-body text-[14.5px] font-semibold text-gold-ink no-underline shadow-press transition-transform hover:text-gold-ink active:translate-y-0.5 active:shadow-press-sm',
        full && 'w-full'
      )}
    >
      <span className="inline-flex items-center gap-2 whitespace-nowrap transition duration-200 group-hover:-translate-y-full group-hover:opacity-0 group-focus-visible:-translate-y-full group-focus-visible:opacity-0">
        Start a Project <Icon id="arrow" className="h-4 w-4" />
      </span>
      <span className="absolute inset-0 inline-flex translate-y-full items-center justify-center whitespace-nowrap font-mono text-[13.5px] font-semibold opacity-0 transition duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
        $ start --project
      </span>
    </a>
  );
}

function MegaBody({ m, clock }: { m: NavMenu; clock: string }) {
  const count = m.groups.reduce((n, g) => n + g.items.length, 0);
  return (
    <>
      {/* left: terminal panel */}
      <div className="relative flex min-h-full flex-col gap-3.5 overflow-hidden rounded-[20px] bg-term p-6 text-term-text before:pointer-events-none before:absolute before:inset-0 before:bg-scanlines before:content-['']">
        <div className="flex gap-1.5">
          <i className="h-2.5 w-2.5 rounded-full bg-[#FF6B5B]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#FFC247]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#4CC982]" />
        </div>
        <h3 className="mt-1 font-display text-[27px] font-extrabold leading-[1.12] tracking-[-0.02em] text-white">{m.title}</h3>
        <p className="text-sm leading-relaxed text-term-text">{m.desc}</p>
        <pre className="m-0 overflow-x-auto whitespace-pre rounded-xl border border-solid border-term-line bg-term-2 px-3.5 py-3 font-mono text-[12.5px] leading-[1.75] text-term-text">
          {m.cmd.map((l, k) => (
            <span key={k}>
              <TermLine line={l} />
              {k < m.cmd.length - 1 ? '\n' : ''}
            </span>
          ))}
        </pre>
        <a
          href={m.runHref}
          className="mt-auto inline-flex h-10 items-center gap-2 self-start rounded-[10px] bg-[#FFC247] px-3.5 font-mono text-[13px] font-semibold text-[#1E1404] no-underline shadow-[0_3px_0_#C47E06]"
        >
          {m.run} <Icon id="arrow" className="h-[15px] w-[15px]" />
        </a>
      </div>

      {/* right: link groups */}
      <div className="grid grid-cols-3 content-start gap-x-[34px] gap-y-[30px]">
        {m.groups.map((g) => (
          <div key={g.t} className="flex min-w-0 flex-col">
            <div className="mb-2 flex items-center gap-[13px] border-0 border-b-[1.5px] border-dashed border-line-2 pb-3.5">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[1.5px] border-solid border-line-2 bg-surface text-ink">
                <Icon id={g.ic} className="h-5 w-5" />
              </span>
              <span>
                <b className="block font-body text-base font-semibold leading-snug text-ink">{g.t}</b>
                <small className="mt-0.5 block font-mono text-[11.5px] font-medium text-muted">{g.s}</small>
              </span>
            </div>
            <ul className="m-0 list-none p-0">
              {g.items.map(([label, href, tag]) => (
                <li key={label}>
                  <a href={href} className="group flex items-center gap-2.5 py-2 text-sm text-body no-underline transition-colors hover:text-ink focus-visible:text-ink">
                    <span className="w-0 overflow-hidden font-mono text-[13px] font-semibold text-gold-text opacity-0 transition-all duration-150 group-hover:w-3 group-hover:opacity-100 group-focus-visible:w-3 group-focus-visible:opacity-100">&gt;</span>
                    <span className="min-w-0 flex-1">{label}</span>
                    {tag ? <span className="rounded-md bg-gold-soft px-[7px] py-0.5 font-mono text-[10.5px] font-semibold text-gold-text">{tag}</span> : null}
                    <Icon id="arrow" className="h-4 w-4 text-muted transition duration-150 group-hover:translate-x-[3px] group-hover:text-gold-text" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* footer strip */}
      <div className="col-span-full flex flex-wrap items-center justify-between gap-3 border-0 border-t border-solid border-line pt-4 font-mono text-[12.5px] font-medium text-muted">
        <span className="inline-flex items-center gap-2"><span className={DOT} />online · Dhaka · {clock} &nbsp;|&nbsp; ~/{m.label} · {count} links</span>
        <span>
          Not sure where to start?{' '}
          <a href="/#start" className="font-semibold text-grass-ink no-underline">Try the 5-question planner →</a>
        </span>
      </div>
    </>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(-1);
  const [drawer, setDrawer] = useState(false);
  const [clock, setClock] = useState('--:--');
  const [mode, setMode] = useState<'day' | 'night'>('day');
  const [caret, setCaret] = useState(0);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const megaRef = useRef<HTMLDivElement>(null);
  const closeT = useRef<ReturnType<typeof setTimeout>>();
  const canHover = useRef(false);

  // team clock (Dhaka)
  useEffect(() => {
    const tick = () => setClock(dhakaTime());
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  // day/night is owned by lib/site.js; we reflect it and ask it to change
  useEffect(() => {
    canHover.current = window.matchMedia('(hover: hover)').matches;
    setMode(document.documentElement.getAttribute('data-mode') === 'night' ? 'night' : 'day');
    const onMode = (e: Event) => setMode((e as CustomEvent).detail === 'night' ? 'night' : 'day');
    window.addEventListener('dn:mode', onMode);
    return () => window.removeEventListener('dn:mode', onMode);
  }, []);
  const toggleMode = () => window.dispatchEvent(new CustomEvent('dn:setmode', { detail: mode === 'night' ? 'day' : 'night' }));

  const placeCaret = useCallback((i: number) => {
    const b = btns.current[i], m = megaRef.current;
    if (!b || !m) return;
    const r = b.getBoundingClientRect(), mr = m.getBoundingClientRect();
    setCaret(r.left + r.width / 2 - mr.left - 9);
  }, []);

  const show = (i: number) => { clearTimeout(closeT.current); setOpen(i); };
  const hideSoon = () => { clearTimeout(closeT.current); closeT.current = setTimeout(() => setOpen(-1), 180); };

  useEffect(() => { if (open >= 0) placeCaret(open); }, [open, placeCaret]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (drawer) setDrawer(false);
      else if (open >= 0) { const b = btns.current[open]; setOpen(-1); b?.focus(); }
    };
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (open >= 0 && !t.closest('#dn-mega') && !t.closest('[data-menu-btn]')) setOpen(-1);
    };
    const onResize = () => { if (open >= 0) placeCaret(open); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
      window.removeEventListener('resize', onResize);
    };
  }, [open, drawer, placeCaret]);

  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [drawer]);

  const onKeyNav = (e: React.KeyboardEvent, i: number) => {
    const n = NAV_MENUS.length;
    if (e.key === 'ArrowRight') { e.preventDefault(); btns.current[(i + 1) % n]?.focus(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); btns.current[(i - 1 + n) % n]?.focus(); }
    if (e.key === 'ArrowDown') {
      e.preventDefault(); show(i);
      setTimeout(() => megaRef.current?.querySelector<HTMLAnchorElement>('ul a')?.focus(), 30);
    }
  };

  const current = open >= 0 ? NAV_MENUS[open] : null;

  return (
    <>
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <symbol id="star" viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" /></symbol>
        <symbol id="hamb" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16" /></symbol>
      </svg>

      <header className="sticky top-[env(safe-area-inset-top,0px)] z-[60] border-0 border-b border-solid border-line bg-[color-mix(in_srgb,var(--bg)_86%,transparent)] backdrop-blur-[14px] backdrop-saturate-[1.4] transition-colors duration-500">
        <div className="relative mx-auto flex min-h-[74px] max-w-[1280px] items-center gap-[18px] px-6 max-sm:px-4">
          <a href="/" aria-label="DevNear home" className="flex shrink-0 items-center gap-2.5 text-ink no-underline">
            <Logo />
          </a>

          <ul role="menubar" aria-label="Main" className="mx-auto my-0 flex list-none items-center gap-0.5 p-0 max-[1140px]:hidden">
            {NAV_MENUS.map((m, i) => (
              <li role="none" key={m.key}>
                <button
                  ref={(el) => { btns.current[i] = el; }}
                  data-menu-btn
                  type="button"
                  role="menuitem"
                  aria-haspopup="true"
                  aria-expanded={open === i}
                  aria-controls="dn-mega"
                  onMouseEnter={() => { if (canHover.current) show(i); }}
                  onMouseLeave={() => { if (canHover.current) hideSoon(); }}
                  onClick={() => (open === i && !canHover.current ? setOpen(-1) : show(i))}
                  onKeyDown={(e) => onKeyNav(e, i)}
                  className={cx(
                    BTN_RESET,
                    'group relative inline-flex h-11 items-center gap-1.5 whitespace-nowrap rounded-[10px] px-2.5 font-mono text-sm font-medium text-body transition-colors',
                    'hover:bg-surface-3 hover:text-ink aria-expanded:bg-surface-3 aria-expanded:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold'
                  )}
                >
                  <span className="w-0 overflow-hidden text-gold-text opacity-0 transition-all duration-200 group-hover:w-[11px] group-hover:opacity-100 group-focus-visible:w-[11px] group-focus-visible:opacity-100 group-aria-expanded:w-[11px] group-aria-expanded:opacity-100">&gt;</span>
                  <span><span className="text-muted">~/</span>{m.label}</span>
                  <Icon id="chevd" className="h-3.5 w-3.5 text-muted transition-transform duration-200 group-aria-expanded:rotate-180 group-aria-expanded:text-gold-text" />
                </button>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-2.5 max-[1140px]:ml-auto">
            <span title="Our team’s local time" className="hidden h-[34px] items-center gap-2 whitespace-nowrap rounded-[9px] border border-solid border-line bg-surface px-3 font-mono text-xs font-medium text-body min-[1501px]:inline-flex">
              <span className={DOT} />online<span className="text-line-2">·</span>
              <span className="hidden min-[1601px]:inline">Dhaka<span className="text-line-2"> · </span></span>{clock}
            </span>
            <button
              type="button"
              onClick={toggleMode}
              aria-label={mode === 'night' ? 'Switch to day' : 'Switch to night'}
              className={cx(BTN_RESET, 'inline-flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-solid border-line bg-surface text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold')}
            >
              <Icon id={mode === 'night' ? 'sun' : 'moon'} />
            </button>
            <div className="max-[1140px]:hidden"><Cta /></div>
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={drawer}
              aria-controls="dn-drawer"
              onClick={() => setDrawer(true)}
              className={cx(BTN_RESET, 'hidden h-11 w-11 items-center justify-center rounded-xl border border-solid border-line bg-surface text-ink max-[1140px]:inline-flex')}
            >
              <Icon id="hamb" className="h-[22px] w-[22px]" />
            </button>
          </div>

          {/* mega menu */}
          <div
            id="dn-mega"
            ref={megaRef}
            onMouseEnter={() => clearTimeout(closeT.current)}
            onMouseLeave={() => { if (canHover.current) hideSoon(); }}
            onClick={(e) => { if ((e.target as HTMLElement).closest('a')) setOpen(-1); }}
            className={cx(
              'absolute left-6 right-6 top-[calc(100%+14px)] z-[65] grid grid-cols-[minmax(0,300px)_minmax(0,1fr)] gap-7 rounded-[26px] border border-solid border-line bg-surface p-[26px] shadow-float',
              'transition-[opacity,transform,visibility] duration-200 max-[1140px]:hidden',
              current ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
            )}
          >
            <span
              style={{ left: caret }}
              className="absolute -top-[9px] h-[18px] w-[18px] rotate-45 rounded-tl border-0 border-l border-t border-solid border-line bg-surface transition-[left] duration-200"
            />
            {current ? <MegaBody m={current} clock={clock} /> : null}
          </div>
        </div>
      </header>

      <div
        onClick={() => setOpen(-1)}
        className={cx(
          'fixed inset-0 z-[55] bg-[rgba(10,14,26,.18)] transition-opacity duration-200',
          current ? 'visible opacity-100' : 'invisible opacity-0'
        )}
      />

      {/* mobile drawer */}
      <aside
        id="dn-drawer"
        aria-label="Menu"
        aria-hidden={!drawer}
        className={cx(
          'fixed inset-0 z-[90] hidden overflow-y-auto bg-bg px-4 pb-[calc(env(safe-area-inset-bottom,0px)+24px)] pt-[calc(env(safe-area-inset-top,0px)+16px)] transition-[transform,visibility] duration-300 max-[1140px]:block',
          drawer ? 'visible translate-x-0' : 'invisible translate-x-full'
        )}
      >
        <div className="mb-[18px] flex items-center justify-between">
          <a href="/" onClick={() => setDrawer(false)} className="flex items-center gap-2.5 text-ink no-underline"><Logo /></a>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setDrawer(false)}
            className={cx(BTN_RESET, 'inline-flex h-11 w-11 items-center justify-center rounded-xl border border-solid border-line bg-surface text-ink')}
          >
            <Icon id="x" className="h-[22px] w-[22px]" />
          </button>
        </div>
        {NAV_MENUS.map((m) => (
          <details key={m.key} className="group border-0 border-b border-solid border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between px-1 py-4 font-mono text-base font-semibold text-ink [&::-webkit-details-marker]:hidden">
              ~/{m.label}
              <Icon id="chevd" className="h-[18px] w-[18px] transition-transform duration-200 group-open:rotate-180" />
            </summary>
            <div className="px-1 pb-3.5">
              {m.groups.map((g) => (
                <div key={g.t}>
                  <b className="mb-1 mt-3 block font-mono text-xs font-semibold uppercase tracking-[0.06em] text-gold-text">{g.t}</b>
                  {g.items.map(([label, href]) => (
                    <a key={label} href={href} onClick={() => setDrawer(false)} className="flex items-center justify-between py-[9px] text-[15px] text-body no-underline">
                      {label}<Icon id="arrow" className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </details>
        ))}
        <div className="mt-[22px] flex flex-col gap-2.5">
          <Cta full onClick={() => setDrawer(false)} />
          <span className="inline-flex h-[34px] items-center justify-center gap-2 rounded-[9px] border border-solid border-line bg-surface font-mono text-xs font-medium text-body">
            <span className={DOT} />online · Dhaka · {clock}
          </span>
        </div>
      </aside>
    </>
  );
}
