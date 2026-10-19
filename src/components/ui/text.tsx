// Text pieces: headings, lead, lists, ticks and dots.
import type { ReactNode } from 'react';
import { cx } from '@/lib/utils';
import { Icon } from './Icon';

/* ---------- headings ---------- */
/** Small uppercase label above a heading (with a gold dot). */
export const EYEBROW =
  "inline-flex items-center gap-2 font-body text-[12px] font-bold leading-[normal] uppercase tracking-[0.14em] text-grass-ink before:h-[7px] before:w-[7px] before:rounded-full before:bg-gold before:content-['']";
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cx(EYEBROW, className)}>{children}</span>;
}

export function H2({ children, className }: { children: ReactNode; className?: string }) {
  return <h2 className={cx('text-[clamp(30px,3.5vw,42px)] font-extrabold leading-[1.1]', className)}>{children}</h2>;
}

export function Lead({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cx('max-w-[52ch] text-[17px] text-body', className)}>{children}</p>;
}

/* ---------- text bits ---------- */
export const H4 = 'font-display text-[15px] font-bold leading-[normal] tracking-[-0.01em] text-ink';
export const SMALL = 'text-[13px] text-muted';
export const BIG = 'font-display text-[22px] font-extrabold leading-[normal] tracking-[-0.02em] text-ink tabular-nums';

export const LI = 'flex items-start gap-2.5 text-[14.5px] text-body';
export const LI_ICON = 'mt-[3px] h-[17px] w-[17px] [stroke-width:2.6]';
export function Li({ x, children, className }: { x?: boolean; children: ReactNode; className?: string }) {
  return (
    <li className={cx(LI, className)}>
      <Icon id={x ? 'x' : 'check'} className={cx(LI_ICON, x ? 'text-clay' : 'text-grass')} />
      <span>{children}</span>
    </li>
  );
}
export const LIST = 'm-0 flex list-none flex-col gap-[9px] p-0';

export function Tick({ className }: { className?: string }) {
  return (
    <span className={cx('inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-grass text-white night:text-[#07170E]', className)}>
      <Icon id="check" className="h-[11px] w-[11px] [stroke-width:3.4]" />
    </span>
  );
}

export function Dot({ tone = 'ok', className }: { tone?: 'ok' | 'warn' | 'risk' | 'muted'; className?: string }) {
  const c = { ok: 'bg-grass', warn: 'bg-gold', risk: 'bg-clay', muted: 'bg-muted' }[tone];
  return <span className={cx('inline-block h-[9px] w-[9px] shrink-0 rounded-full', c, className)} />;
}

/** Striped placeholder for photos/screenshots you still need to add. */
export function Ph({ icon, label, className }: { icon: string; label: ReactNode; className?: string }) {
  return (
    <div
      className={cx(
        'relative flex items-center justify-center overflow-hidden rounded-[18px] border border-dashed border-line-2 p-5 text-center text-[13px] text-muted',
        'bg-[repeating-linear-gradient(135deg,var(--surface-2)_0_14px,var(--surface-3)_14px_15px)]',
        className
      )}
    >
      <div>
        <Icon id={icon} className="mx-auto mb-2 block h-[34px] w-[34px] [stroke-width:1.4]" />
        {label}
      </div>
    </div>
  );
}

/* ---------- small shared pieces ---------- */
export function Honest({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cx('flex items-center gap-2.5 font-display text-[15.5px] font-bold leading-[normal] text-ink', className)}>
      <Icon id="shield" className="text-grass" />
      {children}
    </p>
  );
}
export const ROWX = 'flex items-center gap-3';

/** Thin line between stacked rows (old `.divide`). */
export const DIVIDE = '[&>*+*]:border-x-0 [&>*+*]:border-b-0 [&>*+*]:border-t [&>*+*]:border-solid [&>*+*]:border-line';
/** Row with a label on the left and a value on the right. */
export const KV = 'flex justify-between gap-3 py-[7px] text-[14.5px] [&_b]:font-bold [&_b]:tabular-nums [&_b]:text-gold-text';
