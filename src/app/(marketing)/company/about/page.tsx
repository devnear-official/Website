import type { Metadata } from 'next';
import PageHeader from '@/components/shared/PageHeader';
import ComingSoon from '@/components/shared/ComingSoon';

export const metadata: Metadata = { title: 'About' };

export default function Page() {
  return (
    <main>
      <PageHeader
        eyebrow={'About'}
        title={'A Dhaka team building software for real businesses.'}
        lead={'Software, mobile and AI — from your first idea to long after launch.'}
      />
      <ComingSoon plan={['Our story', 'What makes DevNear different', 'Numbers (projects, clients, years)', 'Office and contact']} />
    </main>
  );
}
