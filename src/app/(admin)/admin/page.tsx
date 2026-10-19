import type { Metadata } from 'next';
import AppPlaceholder from '@/components/shared/AppPlaceholder';

export const metadata: Metadata = { title: 'Dashboard' };

export default function Page() {
  return <AppPlaceholder title={'Dashboard'} plan={['New inquiries', 'Projects by stage', 'Slots this month', 'Overdue approvals']} />;
}
