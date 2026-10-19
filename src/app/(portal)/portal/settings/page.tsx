import type { Metadata } from 'next';
import AppPlaceholder from '@/components/shared/AppPlaceholder';

export const metadata: Metadata = { title: 'Settings' };

export default function Page() {
  return <AppPlaceholder title={'Settings'} plan={['Profile', 'Team members', 'Notification preferences']} />;
}
