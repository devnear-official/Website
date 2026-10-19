// Section 16 · Blog / insights. Data: src/content/insights.ts

import Link from 'next/link';
import { ArrowLink, CARD, GRID, Icon, Intro, LIFT, Pill, Section, Split, cx } from '@/components/ui';
import { ARTICLES } from '@/content/insights';

export default function Blog() {
  return (
    <Section id="insights">
      <Split
        intro={
          <Intro eyebrow="Blog" title="Learn before you build." lead="Plain-language guides for founders and business owners.">
            <ArrowLink href="/insights">All articles</ArrowLink>
          </Intro>
        }
      >
        <div className={GRID.g3}>
          {ARTICLES.map((a) => (
            <Link key={a.slug} href={`/insights/${a.slug}`} className={cx(CARD, LIFT, 'min-h-[210px] !gap-3.5 no-underline')}>
              <Pill tone={a.tone} className="self-start">{a.tag}</Pill>
              <h3 className="text-[18.5px] leading-[1.3]">{a.title}</h3>
              <span className="mt-auto flex items-center justify-between text-[13px] text-muted">
                {a.read}
                <Icon id="arrow" className="text-grass-ink" />
              </span>
            </Link>
          ))}
        </div>
      </Split>
    </Section>
  );
}
