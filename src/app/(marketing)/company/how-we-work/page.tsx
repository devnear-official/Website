import type { Metadata } from 'next';
import PageHeader from '@/components/shared/PageHeader';
import ComingSoon from '@/components/shared/ComingSoon';

export const metadata: Metadata = { title: 'How we work' };

export default function Page() {
  return (
    <main>
      <PageHeader
        eyebrow={'How we work'}
        title={'A simple, transparent journey.'}
        lead={'From idea to a live product, with you in control at every step.'}
      />
      <ComingSoon
        plan={['The 7-stop journey (3D)', 'Full 13-step process', 'Engagement models and pricing', 'Client dashboard and approvals']}
      />
    </main>
  );
}
