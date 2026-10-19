// Section 10 · How we work: 5 steps, the 3D scroll journey, and engagement models.
// JS hooks (features/home/scripts/home.js): .jstep, #jStage, #jSay, #rail a (gets class "on"), #clock2

import type { ReactNode } from 'react';
import {
  ArrowLink, BTN_ICON, Btn, Card, Eyebrow, GRID, H2, Icon, Intro, LIST, Lead, Li, Pill, ROWX, SMALL, Section, Split, Tile, cx, type Tone,
} from '@/components/ui';
import { SAY, VillageStage } from '@/components/three/VillageStage';

const STEPS: { icon: string; tone: Tone; title: string; text: string }[] = [
  { icon: 'bulb', tone: 'gold', title: 'Share Your Idea', text: 'Tell us what you want to build or solve.' },
  { icon: 'chat', tone: 'grass', title: 'AI Interview', text: 'We ask smart questions to understand your needs.' },
  { icon: 'checksq', tone: 'gold', title: 'Get a Plan', text: 'Receive the best solution, tech stack and cost estimate.' },
  { icon: 'code', tone: 'grass', title: 'Development', text: 'Track progress, give feedback and manage changes.' },
  { icon: 'rocket', tone: 'clay', title: 'Launch & Beyond', text: 'Go live with full ownership and support.' },
];

const STEPS13 = ['I have an idea', 'AI requirement interview', 'Solution recommendation', 'Requirement & risk check', 'Cost & timeline', 'Project proposal', 'Approve', 'Development: progress, feedback, approvals', 'Change management', 'Testing / UAT', 'Launch readiness', 'Handover', 'Post-launch care'];

const JOURNEY: { tag: string; title: string; text: string; when: [string, string] }[] = [
  { tag: 'Discuss & Plan', title: 'We ask the questions you didn’t think of.', text: 'A free call. We find hidden requirements, flag risks early, and turn your idea into a blueprint.', when: ['Day 1–3', 'Written scope and price'] },
  { tag: 'Design', title: 'See it before anything is built.', text: 'Clickable screens you can comment on directly. Nothing gets coded until you approve the look.', when: ['Week 1–2', 'You approve each screen'] },
  { tag: 'Develop', title: 'Floor by floor, and you can watch.', text: 'Every feature is one floor of your product. A demo every Thursday and a live progress page.', when: ['Week 2+', 'Update every Thursday'] },
  { tag: 'Test', title: 'Checked on real phones and slow networks.', text: 'Cheap Android phones, 3G data, bKash and SMS live. Your team tests too, and signs off a checklist.', when: ['Before launch', 'You sign the checklist'] },
  { tag: 'Launch', title: 'Live, and everything is in your name.', text: 'Domain, hosting, code and accounts belong to you from day one, with a manual you can actually use.', when: ['Launch day', 'We stay on call'] },
  { tag: 'Support & Grow', title: 'Then we stay near, and help it grow.', text: 'Same team, same time zone. Monitoring, backups and new features when you’re ready for them.', when: ['After launch', 'Monthly care plan'] },
];

const RAIL: [string, string][] = [['#journey', 'Idea'], ['#j1', 'Plan'], ['#j2', 'Design'], ['#j3', 'Develop'], ['#j4', 'Test'], ['#j5', 'Launch'], ['#j6', 'Grow']];

const PLANS: { icon: string; tone: Tone; title: string; best: string; points: string[]; from: string; feat?: boolean }[] = [
  { icon: 'flag', tone: 'ink', title: 'Fixed-Scope Project', best: 'Best for a clear first version.', points: ['Fixed price and timeline', 'Milestone payments', 'Change Impact before every change'], from: 'From [PRICE]' },
  { icon: 'users', tone: 'gold', title: 'Dedicated Team', best: 'Best for growing products.', points: ['Your own developers, designer and PM', 'Monthly plan, scale up or down', 'Weekly demos and reports'], from: 'From [PRICE] / month', feat: true },
  { icon: 'heart', tone: 'grass', title: 'Care Plan', best: 'Best after launch.', points: ['Monitoring, backups and updates', 'Bug fixes within agreed time', 'Small improvements every month'], from: 'From [PRICE] / month' },
];

const JSTEP = 'jstep flex min-h-[82vh] flex-col justify-center gap-3.5 py-10 first:min-h-[60vh] first:justify-start first:pt-2 max-md:min-h-[70svh] max-md:first:min-h-[70svh] max-md:first:justify-center';

function JTag({ n, children }: { n: number; children: ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2.5 font-game text-[15px] leading-[normal] tracking-[0.03em] text-grass-ink">
      <i className="inline-flex h-[30px] w-[30px] items-center justify-center rounded-[10px] bg-gold not-italic text-gold-ink shadow-[0_2px_0_var(--gold-deep)]">{n}</i>
      {children}
    </div>
  );
}

function When({ when }: { when: [string, string] }) {
  return (
    <div className="flex flex-wrap gap-2">
      <Pill tone="gold">{when[0]}</Pill>
      <Pill>{when[1]}</Pill>
    </div>
  );
}

export default function HowWeWork() {
  return (
    <>
      <Section id="how">
        <Split intro={<Intro eyebrow="Our process" title="How It Works" lead="A simple, transparent journey — from your idea to a live product."><ArrowLink href="#journey">Watch it in 3D</ArrowLink></Intro>}>
          <div>
            <ol className="relative m-0 grid list-none grid-cols-5 gap-3.5 p-0 max-xl:grid-cols-3 max-sm:grid-cols-1">
              {STEPS.map((s, i) => (
                <li
                  key={s.title}
                  className="relative flex flex-col gap-2.5 rounded-[20px] border border-solid border-line bg-surface px-[18px] py-[22px] shadow-card after:absolute after:-right-3 after:top-11 after:z-[1] after:h-2.5 after:w-2.5 after:rotate-45 after:border-0 after:border-r-2 after:border-t-2 after:border-solid after:border-line-2 after:content-[''] last:after:hidden max-xl:after:hidden"
                >
                  <Tile icon={s.icon} tone={s.tone} />
                  <span className="font-body text-[12.5px] font-bold leading-[normal] text-muted">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="text-[17px]">{s.title}</h3>
                  <p className="text-[14px] text-muted">{s.text}</p>
                </li>
              ))}
            </ol>
            <details className="group mt-7">
              <summary className="inline-flex cursor-pointer list-none items-center gap-2 font-semibold text-grass-ink [&::-webkit-details-marker]:hidden">
                See the full 13-step process <Icon id="chevd" className="transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <ol className="m-0 mt-[18px] grid list-none grid-cols-[repeat(auto-fill,minmax(min(230px,100%),1fr))] gap-2.5 p-0 [counter-reset:s]">
                {STEPS13.map((s) => (
                  <li
                    key={s}
                    className="flex items-center gap-3 rounded-xl border border-solid border-line bg-surface px-[13px] py-[11px] text-[14px] text-ink [counter-increment:s] before:flex before:h-[26px] before:w-[26px] before:shrink-0 before:items-center before:justify-center before:rounded-full before:bg-gold-soft before:text-[12px] before:font-bold before:text-gold-text before:content-[counter(s)]"
                  >
                    {s}
                  </li>
                ))}
              </ol>
            </details>
          </div>
        </Split>
      </Section>

      <Section id="journey" band wrapClassName="grid grid-cols-[minmax(0,470px)_minmax(0,1fr)] gap-12 max-md:flex max-md:flex-col max-md:gap-0">
        <div className="flex flex-col">
          <div className={JSTEP} data-i="0">
            <Eyebrow>From first idea to long-term support</Eyebrow>
            <H2>Watch your idea become a real product.</H2>
            <Lead className="!text-[16.5px]">Meet Neer, our builder. Scroll, and follow Neer through the seven stops every DevNear project takes — on a little island that keeps your local time.</Lead>
            <JTag n={1}>Tell Us Your Idea</JTag>
            <Lead className="!text-[16.5px]">In your own words, Bangla or English. No technical terms needed.</Lead>
            <When when={['Day 1', '5 minutes of your time']} />
          </div>
          {JOURNEY.map((j, k) => (
            <div key={j.tag} className={JSTEP} data-i={k + 1}>
              <JTag n={k + 2}>{j.tag}</JTag>
              <h3 className="text-[clamp(26px,2.8vw,34px)] font-extrabold leading-[1.12]">{j.title}</h3>
              <Lead className="!text-[16.5px]">{j.text}</Lead>
              <When when={j.when} />
              {k === JOURNEY.length - 1 ? (
                <Btn href="#start" className="mt-2 self-start">Start your own journey <Icon id="arrow" className={BTN_ICON} /></Btn>
              ) : null}
            </div>
          ))}
        </div>

        <div className="relative max-md:sticky max-md:top-[72px] max-md:z-[5] max-md:order-first max-md:-mx-6 max-md:h-[46svh] max-md:bg-bg max-md:px-3 max-md:py-2 max-sm:-mx-4">
          <VillageStage
            id="jStage"
            view="journey"
            clockId="clock2"
            clockClassName="max-sm:hidden"
            className="!sticky top-24 h-[calc(100vh-120px)] min-h-[460px] max-md:!relative max-md:top-0 max-md:h-full max-md:min-h-0"
          >
            <p id="jSay" className={cx(SAY, 'bottom-[74px] left-[18px] max-md:bottom-[66px] max-md:px-[11px] max-md:py-2 max-md:text-[13px] max-sm:bottom-auto max-sm:top-3 max-sm:max-w-[62%]')}>
              <b>Neer</b>Tell me your idea. I’ll carry it all the way.
            </p>
            <nav
              id="rail"
              aria-label="Journey stops"
              className="absolute bottom-3 left-3 right-3 z-[2] flex gap-1 overflow-x-auto rounded-2xl border border-solid border-[rgba(0,0,0,.06)] bg-[rgba(255,255,255,.86)] p-[5px] backdrop-blur-[8px] [scrollbar-width:none] night:border-[rgba(255,255,255,.08)] night:bg-[rgba(14,18,36,.8)] [&::-webkit-scrollbar]:hidden"
            >
              {RAIL.map(([href, label]) => (
                <a
                  key={label}
                  href={href}
                  className="shrink-0 grow basis-auto whitespace-nowrap rounded-[11px] px-2.5 py-2 text-center font-game text-[14px] leading-[normal] tracking-[0.02em] text-[#5D675F] no-underline night:text-[#A5ABBD] [&.on]:bg-gold [&.on]:text-gold-ink night:[&.on]:text-gold-ink"
                >
                  {label}
                </a>
              ))}
            </nav>
          </VillageStage>
        </div>
      </Section>

      <Section id="pricing">
        <Split intro={<Intro eyebrow="How we work" title="Pick the way that fits you." lead="Clear terms from day one. Whichever model you choose, you own the code and accounts." />}>
          <div className={GRID.g3}>
            {PLANS.map((p) => (
              <Card
                key={p.title}
                className={cx('!gap-4', p.feat && '!border-2 !border-gold !shadow-feat')}
              >
                {p.feat ? (
                  <div className={cx(ROWX, 'justify-between')}>
                    <Tile icon={p.icon} tone={p.tone} />
                    <Pill tone="gold">Most chosen</Pill>
                  </div>
                ) : (
                  <Tile icon={p.icon} tone={p.tone} />
                )}
                <h3 className="text-[20px]">{p.title}</h3>
                <p className={SMALL}>{p.best}</p>
                <ul className={LIST}>{p.points.map((x) => <Li key={x}>{x}</Li>)}</ul>
                <p className="mt-auto font-display text-[20px] font-extrabold leading-[normal] text-ink">{p.from}</p>
                {p.feat ? (
                  <Btn href="#start">Talk to Us <Icon id="arrow" className={BTN_ICON} /></Btn>
                ) : (
                  <Btn href="#start" variant="ghost">Talk to Us</Btn>
                )}
              </Card>
            ))}
          </div>
        </Split>
      </Section>
    </>
  );
}
