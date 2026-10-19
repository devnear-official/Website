import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/shared/PageHeader';
import { CARD, GRID, LIFT, Section, cx } from '@/components/ui';
import { INDUSTRIES } from '@/content/industries';

export const metadata: Metadata = { title: 'Industries' };

export default function Page() {
  return (
    <main>
      <PageHeader
        eyebrow="Industries"
        title="Industries we build for."
        lead="Education, healthcare, e-commerce, fintech, logistics, real estate and NGOs."
      />
      <Section>
        <div className={GRID.g3}>
          {INDUSTRIES.map((x) => (
            <Link key={x.slug} href={`/industries/${x.slug}`} className={cx(CARD, LIFT, 'no-underline')}>
              <h2 className="text-[20px]">{x.title}</h2>
            </Link>
          ))}
        </div>
      </Section>
    </main>
  );
}
