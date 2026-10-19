import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/shared/PageHeader';
import { CARD, GRID, LIFT, Section, cx } from '@/components/ui';
import { ARTICLES } from '@/content/insights';

export const metadata: Metadata = { title: 'Insights' };

export default function Page() {
  return (
    <main>
      <PageHeader eyebrow="Insights" title="Learn before you build." lead="Plain-language guides for founders and business owners." />
      <Section>
        <div className={GRID.g3}>
          {ARTICLES.map((x) => (
            <Link key={x.slug} href={`/insights/${x.slug}`} className={cx(CARD, LIFT, 'no-underline')}>
              <h2 className="text-[20px]">{x.title}</h2>
            </Link>
          ))}
        </div>
      </Section>
    </main>
  );
}
