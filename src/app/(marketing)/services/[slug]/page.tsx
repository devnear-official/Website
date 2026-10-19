import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageHeader from '@/components/shared/PageHeader';
import ComingSoon from '@/components/shared/ComingSoon';
import { SERVICES, getService } from '@/content/services';

type Props = { params: { slug: string } };

// Pre-build one page per item in src/content/services.ts
export function generateStaticParams() {
  return SERVICES.map((x) => ({ slug: x.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const item = getService(params.slug);
  return { title: item ? item.title : 'Not found' };
}

export default function Page({ params }: Props) {
  const item = getService(params.slug);
  if (!item) notFound();
  return (
    <main>
      <PageHeader eyebrow="Service" title={item.title} lead={item.text} />
      <ComingSoon
        plan={[
          'Problems this solves',
          'What we build',
          'Tech we use',
          'Related case studies',
          'Pricing and timeline',
          'FAQ + start a project',
        ]}
      />
    </main>
  );
}
