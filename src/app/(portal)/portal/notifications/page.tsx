import type { Metadata } from 'next';
import AppPlaceholder from '@/components/shared/AppPlaceholder';

export const metadata: Metadata = { title: 'Notifications' };

export default function Page() {
  return <AppPlaceholder title={'Notifications'} plan={['Approvals needed', 'Change request updates']} />;
}
