import type { Metadata } from 'next';
import PageHeader from '@/components/shared/PageHeader';
import ComingSoon from '@/components/shared/ComingSoon';

export const metadata: Metadata = { title: 'Free tools' };

export default function Page() {
  return (
    <main>
      <PageHeader
        eyebrow={'Free tools'}
        title={'Powerful tools for smarter decisions.'}
        lead={'Plan, price and check your project before you pay. All free.'}
      />
      <ComingSoon
        plan={['AI Requirement Interview', 'Solution Advisor', 'Cost & Timeline Explorer', 'Proposal Decoder', 'Change Impact Simulator']}
      />
    </main>
  );
}
