import type { Metadata } from 'next';
import PageHeader from '@/components/shared/PageHeader';
import ComingSoon from '@/components/shared/ComingSoon';

export const metadata: Metadata = { title: 'Pricing' };

export default function Page() {
  return (
    <main>
      <PageHeader
        eyebrow={'Pricing'}
        title={'Pick the way that fits you.'}
        lead={'Fixed-scope projects, dedicated teams and care plans.'}
      />
      <ComingSoon plan={['Three engagement models', 'What every project includes', 'Cost Explorer', 'Pricing FAQ']} />
    </main>
  );
}
