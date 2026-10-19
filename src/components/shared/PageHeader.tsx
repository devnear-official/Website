// Top block for inner pages: eyebrow, title, lead and optional actions.
import type { ReactNode } from 'react';
import { Eyebrow, Lead, WRAP, cx } from '@/components/ui';

export default function PageHeader({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="bg-[image:var(--hero-glow)] pb-14 pt-16 max-sm:pt-10">
      <div className={cx(WRAP, 'flex max-w-[1240px] flex-col gap-4')}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="max-w-[20ch] text-[clamp(36px,4.6vw,56px)] font-extrabold leading-[1.05] tracking-[-0.035em]">{title}</h1>
        {lead ? <Lead className="!text-[18px]">{lead}</Lead> : null}
        {children ? <div className="mt-2 flex flex-wrap gap-3">{children}</div> : null}
      </div>
    </header>
  );
}
