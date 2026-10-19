import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageHeader from '@/components/shared/PageHeader';
import ComingSoon from '@/components/shared/ComingSoon';
import { AUDIENCES, getAudience } from '@/content/industries';

type Props = { params: { slug: string } };

// Pre-build one page per item in src/content/industries.ts
export function generateStaticParams() {
  return AUDIENCES.map((x) => ({ slug: x.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const item = getAudience(params.slug);
  return { title: item ? item.title : 'Not found' };
}

export default function Page({ params }: Props) {
  const item = getAudience(params.slug);
  if (!item) notFound();
  return (
    <main>
      <PageHeader eyebrow="Solution" title={item.title} lead={item.text} />
      <ComingSoon plan={['Typical problems', 'What we usually build', 'MVP → Product → Scale', 'Case studies', 'Start a project']} />
    </main>
  );
}
