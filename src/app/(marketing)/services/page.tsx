import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/shared/PageHeader';
import { CARD, GRID, LIFT, Section, cx } from '@/components/ui';
import { SERVICES } from '@/content/services';

export const metadata: Metadata = { title: 'Services' };

export default function Page() {
  return (
    <main>
      <PageHeader
        eyebrow="Services"
        title="What can we build for you?"
        lead="Websites, apps, AI and business software — built for how people in Bangladesh pay and use them."
      />
      <Section>
        <div className={GRID.g3}>
          {SERVICES.map((x) => (
            <Link key={x.slug} href={`/services/${x.slug}`} className={cx(CARD, LIFT, 'no-underline')}>
              <h2 className="text-[20px]">{x.title}</h2>
              <p className="text-[14.5px] text-muted">{x.text}</p>
            </Link>
          ))}
        </div>
      </Section>
    </main>
  );
}
