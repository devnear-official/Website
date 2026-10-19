import type { Metadata } from 'next';
import AppPlaceholder from '@/components/shared/AppPlaceholder';

export const metadata: Metadata = { title: 'Settings' };

export default function Page() {
  return <AppPlaceholder title={'Settings'} plan={['Slots per month', 'Pricing ranges for the Cost Explorer', 'Email and SMS settings']} />;
}
