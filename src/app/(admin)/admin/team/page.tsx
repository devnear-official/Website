import type { Metadata } from 'next';
import AppPlaceholder from '@/components/shared/AppPlaceholder';

export const metadata: Metadata = { title: 'Team' };

export default function Page() {
  return <AppPlaceholder title={'Team'} plan={['Members and roles']} />;
}
