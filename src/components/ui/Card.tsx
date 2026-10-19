// Surfaces: Card, Inner, Tile, Pill, CardHead, placeholder image.
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from '@/lib/utils';
import { Icon } from './Icon';
import { TONE, type Tone } from './tones';

/* ---------- surfaces ---------- */
export const CARD =
  'relative flex min-w-0 flex-col gap-5 rounded-[22px] border border-solid border-line bg-surface bg-[linear-gradient(180deg,var(--sheen),transparent_45%)] p-7 shadow-card transition-[transform,box-shadow,border-color,background-color] duration-[250ms]';
export const LIFT = 'hover:-translate-y-[3px] hover:border-line-2 hover:shadow-lift';

type CardProps = { lift?: boolean; as?: 'article' | 'div'; className?: string; children: ReactNode } & Omit<ComponentPropsWithoutRef<'article'>, 'className'>;
export function Card({ lift, as: Tag = 'article', className, children, ...rest }: CardProps) {
  return <Tag className={cx(CARD, lift && LIFT, className)} {...rest}>{children}</Tag>;
}

export const INNER = 'flex min-w-0 flex-col gap-3 rounded-[14px] border border-solid border-line bg-surface-2 p-[18px]';
export function Inner({ className, children, ...rest }: { className?: string; children: ReactNode } & Omit<ComponentPropsWithoutRef<'div'>, 'className'>) {
  return <div className={cx(INNER, className)} {...rest}>{children}</div>;
}

export function Tile({ icon, tone = 'gold', className, iconClassName = 'h-[22px] w-[22px]' }: { icon: string; tone?: Tone; className?: string; iconClassName?: string }) {
  return (
    <span className={cx('inline-flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[14px] shadow-[inset_0_-2px_0_rgba(0,0,0,.06)]', TONE[tone], className)}>
      <Icon id={icon} className={iconClassName} />
    </span>
  );
}

export function Pill({ tone, children, className, id }: { tone?: Tone; children: ReactNode; className?: string; id?: string }) {
  return (
    <span id={id} className={cx('inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-[11px] py-[5px] text-[12.5px] font-semibold', tone ? TONE[tone] : 'bg-surface-3 text-body', className)}>
      {children}
    </span>
  );
}

/** Card header: small number label, title, sub text and an optional element on the right. */
export function CardHead({ num, title, sub, aside, titleClassName = 'text-[21px]' }: { num?: ReactNode; title: ReactNode; sub?: ReactNode; aside?: ReactNode; titleClassName?: string }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3.5">
      <div className="flex flex-col gap-1.5">
        {num ? <Fnum>{num}</Fnum> : null}
        <h3 className={cx('font-bold', titleClassName)}>{title}</h3>
        {sub ? <p className="text-[14.5px] text-muted">{sub}</p> : null}
      </div>
      {aside}
    </div>
  );
}

export function Fnum({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cx('font-body text-[11.5px] font-bold leading-[normal] tracking-[0.14em] text-gold-text', className)}>{children}</span>;
}
