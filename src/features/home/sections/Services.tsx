// Section 6 · Services + the AI & automation terminal demo.
// JS hooks (lib/site.js): #aiChips button[data-k], #aiName, #aiList

import { ArrowLink, Card, GRID, H2, H4, Head, Eyebrow, Lead, Pill, SMALL, Section, Tile, cx, type Tone } from '@/components/ui';
import { SERVICES } from '@/content/services';

const AI_CARDS: { icon: string; tone: Tone; title: string; text: string }[] = [
  { icon: 'robot', tone: 'gold', title: 'AI Agents', text: 'Handle tasks end to end, around the clock.' },
  { icon: 'chat', tone: 'grass', title: 'Chatbots', text: 'Answer customers in Bangla or English.' },
  { icon: 'zap', tone: 'clay', title: 'Workflow Automation', text: 'Reminders, reports and hand-offs on autopilot.' },
  { icon: 'chart', tone: 'ink', title: 'Smart Analytics', text: 'See what’s selling, who’s late, what’s next.' },
];

const AI_CHIPS: [string, string][] = [['coach', 'Coaching center'], ['food', 'Restaurant'], ['clinic', 'Clinic'], ['shop', 'Online shop']];

export default function Services() {
  return (
    <>
      <Section id="services">
        <Head
          eyebrow="Services"
          title="What Can We Build For You?"
          lead="Websites, apps, AI and business software — built for how people in Bangladesh actually pay and use them."
          aside={<ArrowLink href="#start">Discuss your project</ArrowLink>}
        />
        <div className={GRID.g3}>
          {SERVICES.map((s) => (
            <Card key={s.title} lift className="!gap-3.5">
              <Tile icon={s.icon} tone={s.tone} />
              <h3 className="text-[19px]">{s.title}</h3>
              <p className="text-[14.5px] text-muted">{s.text}</p>
              <div className="flex flex-wrap gap-1.5">{s.tags.map((t) => <Pill key={t}>{t}</Pill>)}</div>
              <ArrowLink href={s.slug === 'ai-automation' ? '#ai' : '#start'} className="mt-auto pt-1.5">{s.cta}</ArrowLink>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="ai" band wrapClassName="grid grid-cols-2 items-stretch gap-6 max-md:grid-cols-1">
        <div className="flex flex-col justify-center gap-[18px]">
          <Eyebrow>AI &amp; automation</Eyebrow>
          <H2>Make Your Business Smarter.</H2>
          <Lead>From AI assistants to automated workflows, we turn repetitive work into intelligent systems.</Lead>
          <div className={cx(GRID.g2, '!gap-3')}>
            {AI_CARDS.map((c) => (
              <Card key={c.title} as="div" className="!gap-2 !p-[18px]">
                <Tile icon={c.icon} tone={c.tone} />
                <b className={H4}>{c.title}</b>
                <span className={SMALL}>{c.text}</span>
              </Card>
            ))}
          </div>
        </div>

        <div
          aria-live="polite"
          className="flex min-w-0 flex-col gap-3.5 rounded-[22px] bg-[#121A15] p-[22px] [font-family:ui-monospace,'SFMono-Regular',Menlo,monospace] text-[14px] leading-[1.7] text-[#D8E6DC] shadow-float night:border night:border-solid night:border-line night:bg-[#070B14]"
        >
          <div className="flex gap-1.5">{[0, 1, 2].map((k) => <i key={k} className="h-2.5 w-2.5 rounded-full bg-[#3A463E]" />)}</div>
          <div>
            <span className="text-[#FFC247]">const</span> team = <span className="text-[#9BE3B4]">&quot;near&quot;</span>;<br />
            <span className="text-[#7E8B82]">// what can AI automate in your business?</span>
          </div>
          <div id="aiChips" className="flex flex-wrap gap-1.5 font-body">
            {AI_CHIPS.map(([k, label], i) => (
              <button
                key={k}
                type="button"
                data-k={k}
                aria-pressed={i === 0 ? 'true' : 'false'}
                className="cursor-pointer rounded-full border border-solid border-[#33413A] bg-transparent px-3 py-1.5 font-body text-[13px] font-medium leading-[normal] text-[#D8E6DC] aria-pressed:border-[#FFC247] aria-pressed:bg-[#FFC247] aria-pressed:text-[#1E1404]"
              >
                {label}
              </button>
            ))}
          </div>
          <div>
            <span className="text-[#FFC247]">ship</span>(<span className="text-[#9BE3B4]" id="aiName">&quot;coaching center&quot;</span>) <span className="text-[#9BE3B4]">✓</span>
          </div>
          <ol id="aiList" className="m-0 flex flex-col gap-1.5 pl-5 [&>li]:font-body [&>li]:text-[14.5px] [&>li]:text-[#EEF3EF]">
            <li>Fee reminders by SMS before each due date</li>
            <li>Attendance summary to guardians every Friday</li>
            <li>Chatbot that answers admission questions at night</li>
          </ol>
        </div>
      </Section>
    </>
  );
}
