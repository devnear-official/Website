import type { Metadata } from 'next';
import AppPlaceholder from '@/components/shared/AppPlaceholder';

export const metadata: Metadata = { title: 'Requirements' };

export default function Page() {
  return <AppPlaceholder title={'Requirements'} plan={['Requirement interview answers', 'Risk radar', 'Signed scope']} />;
}
