import type { Metadata } from 'next';
import AppShell from '@/components/layout/AppShell';
import { PORTAL_NAV } from '@/config/routes';

export const metadata: Metadata = { title: { default: 'Client portal', template: '%s · Client portal' }, robots: { index: false } };

// Client portal — protected by src/middleware.ts once auth is switched on.
export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell area="Client portal" nav={PORTAL_NAV}>
      {children}
    </AppShell>
  );
}
