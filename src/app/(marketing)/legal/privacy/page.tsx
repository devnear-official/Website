import type { Metadata } from 'next';
import PageHeader from '@/components/shared/PageHeader';
import ComingSoon from '@/components/shared/ComingSoon';

export const metadata: Metadata = { title: 'Privacy Policy' };

export default function Page() {
  return (
    <main>
      <PageHeader eyebrow={'Legal'} title={'Privacy Policy'} lead={'How DevNear collects and uses information.'} />
      <ComingSoon plan={['What we collect', 'How we use it', 'Your rights', 'Contact']} />
    </main>
  );
}
