import type { Metadata } from 'next';
import PageHeader from '@/components/shared/PageHeader';
import ComingSoon from '@/components/shared/ComingSoon';

export const metadata: Metadata = { title: 'Terms of Service' };

export default function Page() {
  return (
    <main>
      <PageHeader eyebrow={'Legal'} title={'Terms of Service'} lead={'The terms for using devnear.com and our services.'} />
      <ComingSoon plan={['Use of the site', 'Project agreements', 'Liability', 'Contact']} />
    </main>
  );
}
