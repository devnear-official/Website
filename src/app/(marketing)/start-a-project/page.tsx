import type { Metadata } from 'next';
import PageHeader from '@/components/shared/PageHeader';
import ComingSoon from '@/components/shared/ComingSoon';

export const metadata: Metadata = { title: 'Start a project' };

export default function Page() {
  return (
    <main>
      <PageHeader
        eyebrow={'Start a project'}
        title={'Have an idea? Let’s build it.'}
        lead={'Five plain questions, an instant price range, then a real person.'}
      />
      <ComingSoon plan={['5-question project planner (features/project-inquiry)', 'Book a free 30-min call', 'WhatsApp and email']} />
    </main>
  );
}
