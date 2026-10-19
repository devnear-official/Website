import type { Metadata } from 'next';
import AppPlaceholder from '@/components/shared/AppPlaceholder';

export const metadata: Metadata = { title: 'Change requests' };

export default function Page() {
  return <AppPlaceholder title={'Change requests'} plan={['Impact on time and cost', 'Approve / reject']} />;
}
