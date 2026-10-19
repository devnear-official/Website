// Section 11 · Project clarity: requirement interview, risk radar, cost explorer, proposal decoder,
// change impact and scope preview. JS hooks: #costChk input[data-p], #costRange, #costWeeks, form.ask

import type { ReactNode } from 'react';
import {
  BIG, BTN_ICON, Btn, Card, CardHead, DIVIDE, Dot, GRID, H4, Head, INNER, Icon, Inner, KV, LI, LIST, Li, Pill, ROWX, SMALL,
  Section, Tile, cx,
} from '@/components/ui';

const Q_NUM = 'flex h-7 w-7 items-center justify-center rounded-[9px] bg-surface-3 text-[13px] font-bold text-ink';
const OPT = 'inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-solid px-3 py-1.5 text-[13px] font-medium';

function O({ on, children }: { on?: boolean; children: ReactNode }) {
  return (
    <span className={cx(OPT, on ? 'border-grass bg-grass-soft text-grass-ink' : 'border-line-2 bg-surface text-body')}>
      {on ? <Icon id="check" className="h-[13px] w-[13px] [stroke-width:3]" /> : null}
      {children}
    </span>
  );
}

function Q({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[28px_minmax(0,1fr)] gap-3">
      <span className={Q_NUM}>{n}</span>
      <div className="flex flex-col gap-2">
        <b className={H4}>{title}</b>
        {children}
      </div>
    </div>
  );
}

function Bot({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-end gap-[9px]">
      <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[10px] bg-gold font-game text-[14px] leading-[normal] text-gold-ink">N</span>
      <p className="rounded-[14px_14px_14px_4px] border border-solid border-line bg-surface px-[13px] py-[9px] text-[14px] text-ink">{children}</p>
    </div>
  );
}
function Me({ children }: { children: ReactNode }) {
  return <p className="self-end rounded-[14px_14px_4px_14px] bg-grass px-[13px] py-[9px] text-[14px] text-white night:text-[#07170E]">{children}</p>;
}

function Risk({ tone, text, label }: { tone: 'ok' | 'warn' | 'risk'; text: string; label: string }) {
  const c = { ok: 'text-grass-ink', warn: 'text-gold-text', risk: 'text-clay-text' }[tone];
  return (
    <div className="flex items-center gap-[11px] py-[11px] text-[14px] text-body">
      <Dot tone={tone} />
      <span className="flex-1">{text}</span>
      <em className={cx('text-[12px] font-bold not-italic', c)}>{label}</em>
    </div>
  );
}

/** "Included / Not included" pair of boxes. */
function InOut({ inTitle, ins, outTitle, outs }: { inTitle: string; ins: string[]; outTitle: string; outs: string[] }) {
  return (
    <div className={cx(GRID.g2, '!gap-3.5')}>
      <Inner>
        <b className={cx(H4, '!text-grass-ink')}>{inTitle}</b>
        <ul className={LIST}>{ins.map((x) => <Li key={x}>{x}</Li>)}</ul>
      </Inner>
      <Inner>
        <b className={cx(H4, '!text-clay-text')}>{outTitle}</b>
        <ul className={LIST}>{outs.map((x) => <Li key={x} x>{x}</Li>)}</ul>
      </Inner>
    </div>
  );
}

const COST: [string, string, boolean][] = [
  ['10000', 'User login', true], ['15000', 'Admin dashboard', true], ['22000', 'Payment', true],
  ['8000', 'SMS', true], ['30000', 'AI chatbot', true], ['20000', 'Delivery API', false],
];

export default function ProjectClarity() {
  return (
    <Section id="features" band>
      <Head
        eyebrow="Project clarity"
        title="Know exactly what you’re getting — before you pay."
        lead="Clear requirements, visible risks, honest numbers and a written scope. No surprises later."
      />
      <div className={GRID.g2}>
        {/* FEATURE 02 */}
        <Card>
          <CardHead
            num="FEATURE 02"
            title="AI Requirement Interview"
            sub="You tell us your idea. We ask the right questions. Together, we build a clear and complete requirement."
            aside={<Pill tone="gold">Step 2 of 5</Pill>}
          />
          <div className={GRID.g2}>
            <div className="flex flex-col gap-4">
              <p className={cx(SMALL, 'font-semibold !text-gold-text')}>Start in 5 simple questions</p>
              <Q n={1} title="What are you trying to achieve?">
                <p className="text-[14px] italic text-body">“I want to digitize attendance and fee collection for my coaching center.”</p>
              </Q>
              <Q n={2} title="Who will use this?">
                <div className="flex flex-wrap gap-1.5"><O on>Owner</O><O on>Teacher</O><O>Student</O><O on>Guardian</O><O>Staff</O></div>
              </Q>
              <Q n={3} title="Where will they use it?">
                <div className="flex flex-wrap gap-1.5"><O>Web</O><O>Android</O><O on>Both</O><O>Not sure</O></div>
              </Q>
              <Q n={4} title="What should they be able to do?">
                <p className="text-[14px] text-body">Mark attendance, pay fees online, get receipts — in plain words.</p>
              </Q>
            </div>
            <div className="flex flex-col gap-2.5 rounded-2xl border border-solid border-line bg-surface-2 p-4">
              <Bot>You mentioned online payments. Who receives the payment?</Bot>
              <Me>The owner.</Me>
              <Bot>Should paid / unpaid status be recorded automatically?</Bot>
              <Me>Yes.</Me>
              <Bot>Do you need a receipt after payment?</Bot>
              <Me>Yes, please.</Me>
              <form className="ask flex items-center gap-2 rounded-[14px] border-[1.5px] border-solid border-line-2 bg-surface py-[5px] pl-3.5 pr-[5px]">
                <label className="sr" htmlFor="ans">Your answer</label>
                <input id="ans" placeholder="Type your answer…" className="min-w-0 flex-1 border-0 bg-transparent font-body text-[14px] font-medium leading-[normal] text-ink outline-none" />
                <button type="submit" aria-label="Send answer" className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-[11px] border-0 bg-gold text-gold-ink">
                  <Icon id="arrow" className="h-[17px] w-[17px]" />
                </button>
              </form>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3.5 border-0 border-t border-solid border-line pt-3.5 max-sm:grid-cols-1">
            <div className="flex flex-col gap-2">
              <span className={SMALL}>What you thought</span>
              <Pill className="self-start">Fee collection system</Pill>
            </div>
            <div className="flex flex-col gap-2">
              <span className={cx(SMALL, 'font-semibold !text-grass-ink')}>What DevNear understood</span>
              <div className="flex flex-wrap gap-1.5">
                {['Fee collection', 'Online payment', 'Receipts', 'Due tracking', 'Reminders', 'Reports'].map((t) => <Pill key={t} tone="grass">{t}</Pill>)}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Btn href="#journey" sm>See How It Works <Icon id="arrow" className={BTN_ICON} /></Btn>
            <Btn href="#start" sm variant="ghost">Build My Project Plan</Btn>
          </div>
        </Card>

        {/* FEATURE 03 */}
        <Card>
          <CardHead num="FEATURE 03" title="Requirement Risk Radar" sub="See the potential risks before development starts." />
          <Inner>
            <b className={H4}>Before Development Starts</b>
            <div className={DIVIDE}>
              <Risk tone="ok" text="Requirements identified" label="Ready" />
              <Risk tone="warn" text="Payment provider not selected" label="Decide" />
              <Risk tone="risk" text="No backup / recovery plan" label="Risk" />
              <Risk tone="warn" text="User roles need clarification" label="Decide" />
              <Risk tone="risk" text="Delivery API not chosen" label="Risk" />
            </div>
          </Inner>
          <Inner>
            <b className={H4}>Things You Should Decide</b>
            <div className={DIVIDE}>
              {['Who can cancel an order?', 'What if payment succeeds but the order fails?', 'Who owns the customer data?'].map((d, i) => (
                <div key={d} className="flex items-start gap-3 py-[11px] text-[14px]">
                  <b className="w-4 font-body text-[13px] font-bold leading-[normal] text-gold-text">{i + 1}</b>
                  <span>{d}</span>
                </div>
              ))}
            </div>
          </Inner>
          <p className="flex items-center gap-3 rounded-[14px] bg-gold-soft px-4 py-3.5 text-[14.5px] font-semibold text-gold-text">
            <Icon id="alert" className="h-[26px] w-[26px]" />Be prepared. Avoid costly mistakes.
          </p>
        </Card>

        {/* FEATURE 04 */}
        <Card id="f03">
          <CardHead num="FEATURE 04" title="Project Cost Explorer" sub="Plan your budget with real numbers. Tick features to update the range." />
          <div className={cx(GRID.g2, '!gap-3.5')}>
            <fieldset className={cx(INNER, 'm-0')}>
              <legend className="sr">Select features</legend>
              <b className={H4}>Select features</b>
              <div id="costChk" className="grid grid-cols-2 gap-2.5 max-sm:grid-cols-1">
                {COST.map(([p, label, on]) => (
                  <label key={label} className="flex cursor-pointer items-center gap-[9px] text-[14px] text-body">
                    <input type="checkbox" data-p={p} defaultChecked={on} className="m-0 h-[18px] w-[18px] accent-grass" />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>
            <Inner aria-live="polite">
              <span className={SMALL}>Estimated build range</span>
              <span className={cx(BIG, 'whitespace-nowrap !text-[clamp(18px,1.7vw,22px)] !text-gold-text')} id="costRange">৳80,000 – ৳150,000</span>
              <span className={SMALL}>Estimated timeline</span>
              <span className={cx(BIG, '!text-gold-text')} id="costWeeks">3 – 8 weeks</span>
            </Inner>
          </div>
          <InOut
            inTitle="Included" ins={['Design & development', 'Testing & QA', 'Deployment', 'Source code handover']}
            outTitle="Not included" outs={['Domain & hosting fees', 'Gateway / SMS charges', 'Features added later']}
          />
          <p className={SMALL}>Key cost drivers: payment integration, multi-user system, AI features.</p>
          <Btn href="#start" className="self-start">Calculate Estimate <Icon id="arrow" className={BTN_ICON} /></Btn>
        </Card>

        {/* FEATURE 05 */}
        <Card id="f04">
          <CardHead num="FEATURE 05" title="Proposal Decoder" sub="Understand what you’re really getting — before you pay." />
          <div className="flex items-center gap-3 rounded-[14px] border-[1.5px] border-dashed border-line-2 bg-surface-2 px-3.5 py-3">
            <Tile icon="doc" tone="ink" />
            <div className="min-w-0 flex-1">
              <b className="block text-[14px] font-semibold text-ink [overflow-wrap:anywhere]">Development_Proposal.pdf</b>
              <span className={SMALL}>Analyzed just now</span>
            </div>
            <Pill tone="grass">Free</Pill>
          </div>
          <InOut
            inTitle="Included" ins={['Design & development', 'Testing & QA', 'Deployment']}
            outTitle="Missing" outs={['Backup & recovery', 'Post-launch support', 'Source code handover']}
          />
          <Inner>
            <b className={cx(H4, '!text-gold-text')}>Questions to ask</b>
            <ul className={LIST}>
              {['Is hosting included?', 'Who owns the domain?', 'How are change requests priced?', 'How many revision rounds?'].map((q) => (
                <li key={q} className={LI}><b className="w-[17px] text-center text-gold-text">?</b>{q}</li>
              ))}
            </ul>
          </Inner>
          <Btn href="#start" variant="ghost" className="self-start"><Icon id="upload" className={BTN_ICON} />Upload Proposal</Btn>
        </Card>

        {/* FEATURE 06 */}
        <Card id="f06">
          <CardHead num="FEATURE 06" title="Change Impact Simulator" sub="Add new features without surprises." />
          <Inner>
            <span className={SMALL}>New feature request</span>
            <b className={cx(H4, '!text-[19px]')}>Add: Referral System</b>
            <div className={cx(DIVIDE, 'mt-1')}>
              <div className={KV}><span>Timeline</span><b>+5 – 7 days</b></div>
              <div className={KV}><span>Estimated change</span><b>+ ৳15,000 – ৳25,000</b></div>
            </div>
            <span className={SMALL}>Affected modules</span>
            <div className="flex flex-wrap items-center gap-1.5">
              {['Users', 'Rewards', 'Admin', 'Reports'].map((m, i) => (
                <span key={m} className="contents">
                  {i ? <Icon id="chev" className="h-3.5 w-3.5 text-muted" /> : null}
                  <Pill>{m}</Pill>
                </span>
              ))}
            </div>
          </Inner>
          <div className={cx(GRID.g2, 'mt-auto !gap-3')}>
            <Btn href="#start" variant="ghost">Keep Current Scope</Btn>
            <Btn href="#start">Approve Change <Icon id="arrow" className={BTN_ICON} /></Btn>
          </div>
        </Card>

        {/* SCOPE PREVIEW */}
        <Card id="scope">
          <CardHead num="SCOPE PREVIEW" title="See your scope before you sign" sub="Every project gets a one-page scope like this. Example below." aside={<Pill>Example</Pill>} />
          <Inner>
            <div className={cx(ROWX, 'flex-wrap justify-between')}>
              <b className={H4}>Coaching center system · Scope v1</b>
              <span className={SMALL}>7 weeks</span>
            </div>
            <div className={DIVIDE}>
              {[
                ['M1 · Design & clickable screens', 'Week 1–2 · 20%'],
                ['M2 · Students, attendance, admin', 'Week 3–5 · 40%'],
                ['M3 · bKash payments & SMS', 'Week 6 · 20%'],
                ['M4 · Testing, launch & handover', 'Week 7 · 20%'],
              ].map(([m, w]) => (
                <div key={m} className={KV}><span>{m}</span><span className={SMALL}>{w}</span></div>
              ))}
            </div>
          </Inner>
          <InOut
            inTitle="You receive" ins={['Web app + admin panel', 'Source code in your Git', 'Project manual']}
            outTitle="Out of scope" outs={['Mobile app (phase 2)', 'Data entry of old records']}
          />
          <Btn href="#start" variant="ghost" className="self-start">Get my scope preview</Btn>
        </Card>
      </div>
    </Section>
  );
}
