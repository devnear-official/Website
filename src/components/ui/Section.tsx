// Page layout primitives: Section, Head (section header), Split (sticky intro + content), grids.
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from '@/lib/utils';
import { Eyebrow, H2, Lead } from './text';

/* ---------- layout ---------- */
export const WRAP = 'mx-auto max-w-[1240px] px-6 max-sm:px-4';
export const GRID = {
  g2: 'grid gap-5 grid-cols-2 max-md:grid-cols-1',
  g3: 'grid gap-5 grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1',
  g4: 'grid gap-5 grid-cols-4 max-md:grid-cols-2 max-sm:grid-cols-1',
  g5: 'grid gap-5 grid-cols-5 max-xl:grid-cols-3 max-sm:grid-cols-1',
};

export function Section({
  id, band, className, wrap = true, wrapClassName, children,
}: { id?: string; band?: boolean; className?: string; wrap?: boolean; wrapClassName?: string; children: ReactNode }) {
  return (
    <section
      id={id}
      className={cx(
        'border-0 border-t border-solid border-line py-[104px] transition-colors duration-[600ms] max-sm:py-[72px]',
        band && 'bg-band',
        className
      )}
    >
      {wrap ? <div className={cx(WRAP, wrapClassName)}>{children}</div> : children}
    </section>
  );
}


/** Centered-left section header with an optional element on the right. */
export function Head({ eyebrow, title, lead, aside }: { eyebrow: ReactNode; title: ReactNode; lead?: ReactNode; aside?: ReactNode }) {
  return (
    <div data-reveal className="mb-10 flex flex-wrap items-end justify-between gap-5">
      <div className="flex max-w-[640px] flex-col gap-3.5">
        <Eyebrow>{eyebrow}</Eyebrow>
        <H2>{title}</H2>
        {lead ? <Lead>{lead}</Lead> : null}
      </div>
      {aside}
    </div>
  );
}

/** Two-column layout: sticky intro on the left, content on the right. */
export function Split({ intro, children, className }: { intro: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={cx('grid grid-cols-[minmax(0,330px)_minmax(0,1fr)] items-start gap-14 max-md:grid-cols-1', className)}>
      <div className="sticky top-[110px] flex flex-col gap-4 max-md:static">{intro}</div>
      {children}
    </div>
  );
}

export function Intro({ eyebrow, title, lead, children }: { eyebrow: ReactNode; title: ReactNode; lead?: ReactNode; children?: ReactNode }) {
  return (
    <>
      <Eyebrow>{eyebrow}</Eyebrow>
      <H2>{title}</H2>
      {lead ? <Lead>{lead}</Lead> : null}
      {children}
    </>
  );
}
