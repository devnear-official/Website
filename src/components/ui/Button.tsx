// Buttons and arrow links.
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from '@/lib/utils';
import { Icon } from './Icon';

/* ---------- buttons & links ---------- */
export const BTN =
  'inline-flex min-h-12 cursor-pointer items-center justify-center gap-[9px] whitespace-nowrap rounded-[14px] border-0 px-[22px] font-body text-[15px] font-semibold leading-[normal] no-underline transition-[transform,box-shadow,background-color] duration-150';
export const BTN_V = {
  gold: 'bg-gold text-gold-ink shadow-[0_3px_0_var(--gold-deep),0_12px_22px_-12px_var(--gold-deep)] hover:-translate-y-px hover:text-gold-ink active:translate-y-0.5 active:shadow-[0_1px_0_var(--gold-deep)]',
  ghost: 'border-[1.5px] border-solid border-line-2 bg-surface text-ink hover:border-ink hover:text-ink',
  green: 'bg-grass text-white shadow-[0_3px_0_#145C33] hover:text-white night:text-[#07170E] night:shadow-[0_3px_0_#2A8C55]',
};
export const BTN_SM = '!min-h-[42px] !rounded-xl !px-4 !text-[14px]';
export const btnClass = (v: keyof typeof BTN_V = 'gold', sm?: boolean, extra?: string) => cx(BTN, BTN_V[v], sm && BTN_SM, extra);

type BtnProps = { variant?: keyof typeof BTN_V; sm?: boolean; className?: string; children: ReactNode } & Omit<ComponentPropsWithoutRef<'a'>, 'className'>;
export function Btn({ variant = 'gold', sm, className, children, ...rest }: BtnProps) {
  return <a className={btnClass(variant, sm, className)} {...rest}>{children}</a>;
}
export const BTN_ICON = 'h-[18px] w-[18px]';

export function ArrowLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} className={cx('group inline-flex items-center gap-[7px] text-[15px] font-semibold text-grass-ink no-underline', className)}>
      {children}
      <Icon id="arrow" className="h-[17px] w-[17px] transition-transform duration-200 group-hover:translate-x-[3px]" />
    </a>
  );
}
