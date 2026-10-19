import type { Metadata } from 'next';
import AppPlaceholder from '@/components/shared/AppPlaceholder';

export const metadata: Metadata = { title: 'Deliverables' };

export default function Page() {
  return <AppPlaceholder title={'Deliverables'} plan={['Ownership center', 'Handover manual', 'Files and builds']} />;
}
