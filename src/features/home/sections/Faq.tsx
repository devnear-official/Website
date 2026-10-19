// FAQ (kept from the earlier design). Data: src/content/faq.ts

import { ArrowLink, Icon, Intro, Section, Split } from '@/components/ui';
import { FAQS } from '@/content/faq';

export default function Faq() {
  return (
    <Section id="faq" band>
      <Split
        intro={
          <Intro eyebrow="FAQ" title="Questions, answered." lead="Still unsure? Ask us anything on a free call.">
            <ArrowLink href="#start">Ask a question</ArrowLink>
          </Intro>
        }
      >
        <div className="flex flex-col gap-1.5">
          {FAQS.map((f, i) => (
            <details key={f.q} open={i === 0} className="group border-0 border-b border-solid border-line py-4">
              <summary className="flex cursor-pointer list-none items-center gap-3.5 font-body text-[16px] font-semibold leading-[normal] text-ink [&::-webkit-details-marker]:hidden">
                <span className="flex-1">{f.q}</span>
                <Icon id="chevd" className="text-muted transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className="mt-2.5 max-w-[62ch] text-[15px] text-body">{f.a}</p>
            </details>
          ))}
        </div>
      </Split>
    </Section>
  );
}
