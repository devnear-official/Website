import type { Metadata } from 'next';
import AppPlaceholder from '@/components/shared/AppPlaceholder';

export const metadata: Metadata = { title: 'Clients' };

export default function Page() {
  return <AppPlaceholder title={'Clients'} plan={['Client list', 'Contacts and projects']} />;
}
