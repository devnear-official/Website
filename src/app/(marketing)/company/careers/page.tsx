import type { Metadata } from 'next';
import PageHeader from '@/components/shared/PageHeader';
import ComingSoon from '@/components/shared/ComingSoon';

export const metadata: Metadata = { title: 'Careers' };

export default function Page() {
  return (
    <main>
      <PageHeader eyebrow={'Careers'} title={'Build useful software with us.'} lead={'Open roles at DevNear in Dhaka.'} />
      <ComingSoon plan={['Why work here', 'Open positions', 'How we hire']} />
    </main>
  );
}
