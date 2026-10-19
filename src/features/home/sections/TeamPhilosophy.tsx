// Section 15 · Team & working philosophy. Add real photos in public/images/team/.

import { Card, GRID, H4, Head, Ph, SMALL, Section, cx } from '@/components/ui';

const TEAM = ['Project lead · your main contact', 'Lead developer', 'UI/UX designer', 'QA & support'];

const PILLARS = [
  { title: 'Understand', text: 'We first understand your actual business problem.' },
  { title: 'Build', text: 'We design and develop the right digital solution.' },
  { title: 'Launch', text: 'We help you take your product from idea to reality.' },
  { title: 'Stay Near', text: 'We remain available for improvements, maintenance and growth.' },
];

// Borders between pillars: 4 across → 2×2 (≤980px) → 1 column (≤640px)
const PILLAR_BORDER = [
  '',
  'border-0 border-l border-solid border-line max-sm:border-l-0 max-sm:border-t',
  'border-0 border-l border-solid border-line max-md:border-l-0 max-md:border-t',
  'border-0 border-l border-solid border-line max-md:border-t max-sm:border-l-0',
];

export default function TeamPhilosophy() {
  return (
    <Section id="team" band>
      <Head
        eyebrow="Team & philosophy"
        title="A small team that stays with you."
        lead="The same people from first call to long after launch. Here’s who you’ll work with, and how we think."
      />
      <div className={GRID.g4}>
        {TEAM.map((role) => (
          <Card key={role} className="!gap-2 !p-3.5">
            <Ph icon="users" label="[Photo]" className="h-[180px] !rounded-[14px]" />
            <b className={cx(H4, 'px-1.5')}>[Name]</b>
            <span className={cx(SMALL, 'px-1.5')}>{role}</span>
          </Card>
        ))}
      </div>
      <div className="mt-12 grid grid-cols-4 overflow-hidden rounded-[22px] border border-solid border-line bg-surface max-md:grid-cols-2 max-sm:grid-cols-1">
        {PILLARS.map((p, k) => (
          <div key={p.title} className={cx('flex flex-col gap-1.5 p-6', PILLAR_BORDER[k], k === 3 && 'bg-gold-soft')}>
            <span className="font-game text-[14px] leading-[normal] text-gold-text">0{k + 1}</span>
            <b className="font-display text-[19px] font-extrabold leading-[normal] text-ink">{p.title}</b>
            <span className="text-[14px] text-muted">{p.text}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
