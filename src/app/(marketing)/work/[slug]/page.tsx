import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageHeader from '@/components/shared/PageHeader';
import ComingSoon from '@/components/shared/ComingSoon';
import { CASE_STUDIES, getCaseStudy } from '@/content/work';

type Props = { params: { slug: string } };

// Pre-build one page per item in src/content/work.ts
export function generateStaticParams() {
  return CASE_STUDIES.map((x) => ({ slug: x.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const item = getCaseStudy(params.slug);
  return { title: item ? item.name : 'Not found' };
}

export default function Page({ params }: Props) {
  const item = getCaseStudy(params.slug);
  if (!item) notFound();
  return (
    <main>
      <PageHeader eyebrow="Case study" title={item.name} lead={item.summary} />
      <ComingSoon plan={['The challenge', 'What we built', 'Screens', 'Results', 'Client quote']} />
    </main>
  );
}
