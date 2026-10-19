import type { Metadata } from 'next';
import AppPlaceholder from '@/components/shared/AppPlaceholder';

export const metadata: Metadata = { title: 'Updates' };

export default function Page() {
  return <AppPlaceholder title={'Updates'} plan={['Weekly Thursday updates', 'Demo links']} />;
}
