import type { Metadata } from 'next';
import AppShell from '@/components/layout/AppShell';
import { ADMIN_NAV } from '@/config/routes';

export const metadata: Metadata = { title: { default: 'Admin', template: '%s · Admin' }, robots: { index: false } };

// DevNear team area — protected by src/middleware.ts once auth is switched on.
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell area="Admin" nav={ADMIN_NAV}>
      {children}
    </AppShell>
  );
}
