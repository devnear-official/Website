// Section 9 · Reviews. Replace [4.9] and [count] with real numbers before launch.

import { ArrowLink, BIG, Card, GRID, Head, SMALL, Section, Stars, cx } from '@/components/ui';

const QUOTES = [
  { initials: 'RA', name: 'Rafi Ahmed', role: 'Founder, SikkhaPro', text: 'DevNear made the whole process so easy. I didn’t have to understand technical stuff, and still got exactly what I needed!' },
  { initials: 'NJ', name: 'Nusrat Jahan', role: 'CEO, ShopEase', text: 'Their team is professional, responsive and genuinely cares. We felt supported every step of the way.' },
];

export default function Reviews() {
  return (
    <Section id="reviews" band>
      <Head eyebrow="Clients" title="What Our Clients Say" lead="Real people. Real results." />
      <div className={GRID.g3}>
        <Card className="!gap-2.5 justify-center">
          <span className={SMALL}>Average rating</span>
          <b className={cx(BIG, '!text-[44px]')}>[4.9]</b>
          <span className="flex gap-0.5 text-[#F5A623]"><Stars /></span>
          <span className={SMALL}>From [count] reviews on Google and Facebook</span>
          <ArrowLink href="#reviews">Read all reviews</ArrowLink>
        </Card>
        {QUOTES.map((q) => (
          <Card key={q.name} className="!gap-[18px]">
            <span className="h-[22px] [font-family:Georgia,serif] text-[56px] font-extrabold leading-[0.5] text-gold">“</span>
            <p className="flex-1 text-[16px] leading-[1.65] text-ink">{q.text}</p>
            <div className="flex items-center gap-3">
              <span className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-grass-soft font-extrabold text-grass-ink">{q.initials}</span>
              <span>
                <b className="block text-[14.5px] text-ink">{q.name}</b>
                <small className="text-[13px] text-muted">{q.role}</small>
              </span>
              <span className="ml-auto flex gap-0.5 text-[#F5A623]" aria-label="5 stars"><Stars /></span>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
