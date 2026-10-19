import type { Metadata } from 'next';
import AppPlaceholder from '@/components/shared/AppPlaceholder';

export const metadata: Metadata = { title: 'Projects' };

export default function Page() {
  return <AppPlaceholder title={'Projects'} plan={['All your projects with stage and progress']} />;
}
