import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/shared/PageHeader';
import { CARD, GRID, LIFT, Section, cx } from '@/components/ui';
import { CASE_STUDIES } from '@/content/work';

export const metadata: Metadata = { title: 'Work' };

export default function Page() {
  return (
    <main>
      <PageHeader
        eyebrow="Our work"
        title="Real projects. Real impact."
        lead="How we turn ideas into working products that create real business value."
      />
      <Section>
        <div className={GRID.g3}>
          {CASE_STUDIES.map((x) => (
            <Link key={x.slug} href={`/work/${x.slug}`} className={cx(CARD, LIFT, 'no-underline')}>
              <h2 className="text-[20px]">{x.name}</h2>
              <p className="text-[14.5px] text-muted">{x.summary}</p>
            </Link>
          ))}
        </div>
      </Section>
    </main>
  );
}
