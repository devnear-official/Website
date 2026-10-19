import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/shared/PageHeader';
import { CARD, GRID, LIFT, Section, cx } from '@/components/ui';
import { AUDIENCES } from '@/content/industries';

export const metadata: Metadata = { title: 'Solutions' };

export default function Page() {
  return (
    <main>
      <PageHeader
        eyebrow="Solutions"
        title="Built for where your business is today."
        lead="Whether you’re testing an idea or running a busy organization, we start where you are."
      />
      <Section>
        <div className={GRID.g3}>
          {AUDIENCES.map((x) => (
            <Link key={x.slug} href={`/solutions/${x.slug}`} className={cx(CARD, LIFT, 'no-underline')}>
              <h2 className="text-[20px]">{x.title}</h2>
              <p className="text-[14.5px] text-muted">{x.text}</p>
            </Link>
          ))}
        </div>
      </Section>
    </main>
  );
}
