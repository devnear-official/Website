import type { Metadata } from 'next';
import AppPlaceholder from '@/components/shared/AppPlaceholder';

export const metadata: Metadata = { title: 'Messages' };

export default function Page() {
  return <AppPlaceholder title={'Messages'} plan={['Conversation with your team']} />;
}
