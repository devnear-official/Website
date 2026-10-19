import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageHeader from '@/components/shared/PageHeader';
import ComingSoon from '@/components/shared/ComingSoon';
import { ARTICLES, getArticle } from '@/content/insights';

type Props = { params: { slug: string } };

// Pre-build one page per item in src/content/insights.ts
export function generateStaticParams() {
  return ARTICLES.map((x) => ({ slug: x.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const item = getArticle(params.slug);
  return { title: item ? item.title : 'Not found' };
}

export default function Page({ params }: Props) {
  const item = getArticle(params.slug);
  if (!item) notFound();
  return (
    <main>
      <PageHeader eyebrow="Article" title={item.title} />
      <ComingSoon plan={['Article body (MDX or CMS)', 'Author and date', 'Related articles', 'Call to action']} />
    </main>
  );
}
