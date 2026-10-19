import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageHeader from '@/components/shared/PageHeader';
import ComingSoon from '@/components/shared/ComingSoon';
import { INDUSTRIES, getIndustry } from '@/content/industries';

type Props = { params: { slug: string } };

// Pre-build one page per item in src/content/industries.ts
export function generateStaticParams() {
  return INDUSTRIES.map((x) => ({ slug: x.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const item = getIndustry(params.slug);
  return { title: item ? item.title : 'Not found' };
}

export default function Page({ params }: Props) {
  const item = getIndustry(params.slug);
  if (!item) notFound();
  return (
    <main>
      <PageHeader eyebrow="Industry" title={item.title} />
      <ComingSoon plan={['Industry problems', 'Ready-made modules', 'Compliance and local needs', 'Case studies', 'Start a project']} />
    </main>
  );
}
