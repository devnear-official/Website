// Section 5 · Problem → Solution finder + the free tools row.
// JS hooks (lib/site.js): #probChips .ccopt[data-p], #solFit, #solName, #solList, #solGo

import {
  ArrowLink, BTN_ICON, Btn, CARD, CCOPT, Card, CardHead, GRID, H4, Head, Honest, INNER, Icon, Inner, LIFT, LIST, Li,
  OPTS, Pill, RADIO_INPUT, RADIO_LABEL, SMALL, Section, Tile, cx, type Tone,
} from '@/components/ui';

const PROBLEMS: [string, string][] = [
  ['fees', 'Fees and payments are tracked on paper'],
  ['orders', 'Orders come on Facebook and get lost'],
  ['booking', 'Customers keep calling for appointments'],
  ['stock', 'Stock and sales live in Excel'],
  ['repeat', 'My team repeats the same work every day'],
  ['idea', 'I have an app idea but don’t know where to start'],
];

const SITUATIONS = ['Customers mostly use a browser', 'Daily use on phone', 'Push notifications needed', 'Camera or location needed', 'Not sure'];

const TOOLS: { href: string; icon: string; tone: Tone; title: string; text: string }[] = [
  { href: '#features', icon: 'robot', tone: 'gold', title: 'AI Requirement Interview', text: 'Uncover hidden needs with smart questions.' },
  { href: '#f05', icon: 'target', tone: 'grass', title: 'Solution Advisor', text: 'Find the right tech for your goals.' },
  { href: '#f03', icon: 'clock', tone: 'gold', title: 'Cost & Timeline Explorer', text: 'Get an estimated budget and timeline.' },
  { href: '#f04', icon: 'doc', tone: 'ink', title: 'Proposal Decoder', text: 'Understand any proposal before you pay.' },
  { href: '#f06', icon: 'refresh', tone: 'clay', title: 'Change Impact Simulator', text: 'See the effect of changes on cost and time.' },
];

export default function ProblemSolutionFinder() {
  return (
    <>
      <Section id="finder">
        <Head
          eyebrow="Problem to solution"
          title="Tell us the problem. We’ll show the solution."
          lead="Pick what’s slowing your business down and see what we’d build, before you talk to anyone."
          aside={<ArrowLink href="#tools">See all free tools</ArrowLink>}
        />
        <div className={GRID.g2}>
          <Card id="finderCard">
            <CardHead num="SOLUTION FINDER" title="What’s slowing your business down?" sub="Choose the one that sounds most like you." />
            <div className={OPTS} id="probChips" role="group" aria-label="Problems">
              {PROBLEMS.map(([k, label], i) => (
                <button key={k} type="button" className={CCOPT} data-p={k} aria-pressed={i === 0 ? 'true' : 'false'}>{label}</button>
              ))}
            </div>
            <Inner aria-live="polite" id="solBox">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className={SMALL}>We’d build</span>
                  <Pill tone="grass" id="solFit">Web app + SMS</Pill>
                </div>
                <b className={cx(H4, 'text-[20px] transition-opacity duration-[250ms]')} id="solName">Fee &amp; payment system</b>
                <ul className={cx(LIST, 'transition-opacity duration-[250ms]')} id="solList">
                  <Li>bKash and Nagad fee collection</Li>
                  <Li>Automatic receipts</Li>
                  <Li>Due reminders by SMS</Li>
                  <Li>Monthly collection report</Li>
                </ul>
            </Inner>
            <Btn href="#start" id="solGo" className="self-start">Plan this solution <Icon id="arrow" className={BTN_ICON} /></Btn>
          </Card>

          <Card id="f05">
            <CardHead num="FEATURE 01" title="Do I Actually Need an App?" sub="Get the right technology for your needs — not the most expensive one." />
            <fieldset className={cx(INNER, 'm-0')}>
              <legend className="sr">Your situation</legend>
              <b className={H4}>Your situation</b>
              {SITUATIONS.map((s, i) => (
                <label key={s} className={RADIO_LABEL}><input type="radio" name="sit" defaultChecked={i === 0} className={RADIO_INPUT} />{s}</label>
              ))}
            </fieldset>
            <div className={cx(GRID.g2, '!gap-3.5')}>
              <Inner>
                <span className={SMALL}>Mostly browser use</span>
                <Pill tone="grass" className="self-start !text-[13.5px]">Website / PWA</Pill>
                <ul className={LIST}><Li>Faster to build</Li><Li>Lower cost</Li><Li>Works on all devices</Li></ul>
              </Inner>
              <Inner>
                <span className={SMALL}>Daily phone use, alerts</span>
                <Pill tone="gold" className="self-start !text-[13.5px]">Mobile App</Pill>
                <ul className={LIST}><Li>Native feel</Li><Li>Push notifications</Li><Li>Camera &amp; location</Li></ul>
              </Inner>
            </div>
            <Honest>We won’t sell you technology you don’t need.</Honest>
          </Card>
        </div>
      </Section>

      <Section id="tools" band>
        <Head
          eyebrow="Powerful tools"
          title="Powerful Tools for Smarter Decisions"
          lead="Get the right insights, ask the right questions, and move forward with confidence. All free."
          aside={<ArrowLink href="#features">Explore all tools</ArrowLink>}
        />
        <div className={GRID.g5}>
          {TOOLS.map((t) => (
            <a key={t.title} href={t.href} className={cx(CARD, LIFT, 'group min-h-[220px] !gap-3 no-underline')}>
              <Tile icon={t.icon} tone={t.tone} />
              <h3 className="text-[17px] leading-[1.25]">{t.title}</h3>
              <p className="flex-1 text-[13.5px] text-muted">{t.text}</p>
              <span className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-full border-[1.5px] border-solid border-line-2 text-ink transition-colors duration-200 group-hover:border-gold group-hover:bg-gold group-hover:text-gold-ink">
                <Icon id="arrow" className="h-4 w-4" />
              </span>
            </a>
          ))}
        </div>
      </Section>
    </>
  );
}
