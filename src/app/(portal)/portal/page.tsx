import type { Metadata } from 'next';
import AppPlaceholder from '@/components/shared/AppPlaceholder';

export const metadata: Metadata = { title: 'Overview' };

export default function Page() {
  return (
    <AppPlaceholder
      title={'Overview'}
      plan={['Active project progress (donut + tasks)', 'Waiting for you', 'Latest update', 'Upcoming milestones']}
    />
  );
}
