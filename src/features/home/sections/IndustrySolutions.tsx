// Section 13 · Industry & business solutions. Data: src/content/industries.ts

import Link from 'next/link';
import { Card, Fnum, GRID, Head, Icon, SMALL, Section, Tile, cx } from '@/components/ui';
import { AUDIENCES, INDUSTRIES } from '@/content/industries';

const STAGES = [
  { title: 'MVP', text: 'The smallest version that proves your idea works with real users.' },
  { title: 'Product', text: 'Polish, payments, roles and reports, so customers pay and stay.' },
  { title: 'Scale', text: 'Performance, automation and new channels as your users grow.' },
];

export default function IndustrySolutions() {
  return (
    <Section id="solutions" band>
      <Head
        eyebrow="Solutions"
        title="Built for where your business is today."
        lead="Whether you’re testing an idea or running a busy organization, we start where you are."
      />
      <div className={GRID.g4}>
        {AUDIENCES.map((a) => (
          <Card key={a.slug} lift className="!gap-3">
            <Tile icon={a.icon} tone={a.tone} />
            <h3 className="text-[18px]">{a.title}</h3>
            <p className="text-[14px] text-muted">{a.text}</p>
          </Card>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-3 overflow-hidden rounded-[22px] border border-solid border-line bg-surface shadow-card max-md:grid-cols-1">
        {STAGES.map((s, k) => (
          <div
            key={s.title}
            className={cx(
              'relative flex flex-col gap-2.5 p-[26px]',
              k > 0 && 'border-0 border-l border-solid border-line max-md:border-l-0 max-md:border-t'
            )}
          >
            <div className="flex h-[34px] items-end gap-1">
              {[12, 22, 32].map((h, i) => (
                <i key={h} className={cx('w-3 rounded-[4px_4px_2px_2px]', i <= k ? 'bg-gold' : 'bg-line-2')} style={{ height: h }} />
              ))}
            </div>
            <Fnum>STAGE {k + 1}</Fnum>
            <h3 className="text-[22px]">{s.title}</h3>
            <p className="text-[14px] text-muted">{s.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-7 flex flex-col gap-3">
        <span className={cx(SMALL, 'font-semibold')}>Industries we build for</span>
        <div className="flex flex-wrap gap-2">
          {INDUSTRIES.map((i) => (
            <Link
              key={i.slug}
              href={`/industries/${i.slug}`}
              className="inline-flex items-center gap-2 rounded-full border border-solid border-line bg-surface px-3.5 py-2 text-[13.5px] text-ink no-underline"
            >
              <Icon id={i.icon} className="h-4 w-4 text-grass" />
              {i.title}
            </Link>
          ))}
        </div>
      </div>
    </Section>
  );
}
