// Sidebar layout shared by the client portal and the admin area.
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Icon } from '@/components/ui';
import { LogoMark } from './LogoMark';

export default function AppShell({ area, nav, children }: { area: string; nav: [string, string, string][]; children: ReactNode }) {
  return (
    <div className="grid min-h-screen grid-cols-[240px_minmax(0,1fr)] max-md:grid-cols-1">
      <aside className="flex flex-col gap-6 border-0 border-r border-solid border-line bg-surface p-5 max-md:border-b max-md:border-r-0">
        <Link href="/" className="flex items-center gap-2.5 text-ink no-underline">
          <LogoMark />
          <b className="font-mono text-[17px] font-bold tracking-[-0.04em]">devnear_</b>
        </Link>
        <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-muted">{area}</span>
        <nav className="flex flex-col gap-1 max-md:flex-row max-md:flex-wrap">
          {nav.map(([label, href, icon]) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-[14.5px] font-medium text-body no-underline hover:bg-surface-2 hover:text-ink"
            >
              <Icon id={icon} className="h-[18px] w-[18px]" />
              {label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="p-8 max-sm:p-4">{children}</main>
    </div>
  );
}
