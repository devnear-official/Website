import type { Metadata } from 'next';
import AppPlaceholder from '@/components/shared/AppPlaceholder';

export const metadata: Metadata = { title: 'Inquiries' };

export default function Page() {
  return (
    <AppPlaceholder
      title={'Inquiries'}
      plan={[
        'Planner submissions (POST /api/inquiries)',
        'Contact messages (POST /api/contact)',
        'Status: new / called / proposal / won / lost',
      ]}
    />
  );
}
