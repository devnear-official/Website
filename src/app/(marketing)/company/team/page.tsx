import type { Metadata } from 'next';
import PageHeader from '@/components/shared/PageHeader';
import ComingSoon from '@/components/shared/ComingSoon';

export const metadata: Metadata = { title: 'Team' };

export default function Page() {
  return (
    <main>
      <PageHeader
        eyebrow={'Team'}
        title={'A small team that stays with you.'}
        lead={'The same people from first call to long after launch.'}
      />
      <ComingSoon
        plan={['Team members with photos and roles', 'Working philosophy: Understand → Build → Launch → Stay Near', 'Hiring note']}
      />
    </main>
  );
}
