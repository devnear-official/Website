// Section 7 · Featured work / case studies. Data: src/content/work.ts

import { CARD, GRID, Intro, LIFT, Ph, Pill, ROWX, SMALL, Section, Split, btnClass, cx } from '@/components/ui';
import { CASE_STUDIES } from '@/content/work';

export default function FeaturedWork() {
  return (
    <Section id="work">
      <Split
        intro={
          <Intro eyebrow="Our work" title="Real Projects. Real Impact." lead="See how we turn ideas into working products that create real business value.">
            <a className={btnClass('ghost', true, 'self-start')} href="#work">Explore All Projects</a>
          </Intro>
        }
      >
        <div className="flex min-w-0 flex-col gap-7">
          <div className={GRID.g3}>
            {CASE_STUDIES.map((c) => (
              <article key={c.slug} className={cx(CARD, LIFT, '!gap-0 overflow-hidden !p-0')}>
                <Ph
                  icon={c.icon}
                  label="[Product screenshot]"
                  className="h-[170px] !rounded-none !border-x-0 !border-b !border-t-0 !border-solid !border-line"
                />
                <div className="flex flex-1 flex-col gap-2.5 p-[22px]">
                  <div className={cx(ROWX, 'justify-between')}>
                    <h3 className="text-[18px]">{c.name}</h3>
                    <Pill tone={c.tone}>{c.industry}</Pill>
                  </div>
                  <span className={cx(SMALL, 'font-semibold')}>{c.kind}</span>
                  <p className="flex-1 text-[14px] text-body">{c.summary}</p>
                  <div className="flex gap-7 border-0 border-t border-solid border-line pt-3.5">
                    {c.metrics.map(([v, l]) => (
                      <div key={l}>
                        <b className="block font-display text-[22px] font-extrabold leading-[normal] text-ink">{v}</b>
                        <span className="text-[12.5px] text-muted">{l}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Split>
    </Section>
  );
}
