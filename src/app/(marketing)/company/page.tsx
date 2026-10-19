import type { Metadata } from 'next';
import PageHeader from '@/components/shared/PageHeader';
import ComingSoon from '@/components/shared/ComingSoon';

export const metadata: Metadata = { title: 'Company' };

export default function Page() {
  return (
    <main>
      <PageHeader
        eyebrow={'Company'}
        title={'Your developers, always near.'}
        lead={'Who we are, how we work and the people you will work with.'}
      />
      <ComingSoon
        plan={['Story and mission', 'Values: honest advice, ownership, plain language', 'Links to About, How we work, Team, Careers']}
      />
    </main>
  );
}
