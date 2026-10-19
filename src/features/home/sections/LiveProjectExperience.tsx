// Section 12 · Live project experience: client dashboard, live projects, launch & beyond.

import type { ReactNode } from 'react';
import {
  ArrowLink, BTN, BTN_ICON, Btn, Card, CardHead, DIVIDE, Dot, GRID, H4, Head, Honest, Icon, Inner, Intro, LI, LIST, Ph, Pill,
  ROWX, SMALL, Section, Split, Tick, cx,
} from '@/components/ui';

function Prog({ pct, className, barClassName }: { pct: number; className?: string; barClassName?: string }) {
  return (
    <div className={cx('h-2 overflow-hidden rounded-[4px] bg-surface-3', className)}>
      <i className={cx('block h-full rounded-[4px] bg-gold', barClassName)} style={{ width: `${pct}%` }} />
    </div>
  );
}

function KanCol({ dot, title, titleClassName, children }: { dot: ReactNode; title: string; titleClassName?: string; children: ReactNode }) {
  return (
    <Inner className="!gap-2 !p-3.5">
      <span className={cx('flex items-center gap-[7px] font-body text-[13.5px] font-bold leading-[normal] text-ink', titleClassName)}>{dot}{title}</span>
      {children}
    </Inner>
  );
}
const KT = 'flex items-start gap-2 text-[13.5px] text-body';
const Done = ({ children }: { children: ReactNode }) => (
  <span className={KT}><Icon id="check" className="mt-[3px] h-[15px] w-[15px] text-grass [stroke-width:2.8]" />{children}</span>
);
const Todo = ({ color, children }: { color: string; children: ReactNode }) => (
  <span className={KT}><span className="mx-[3px] mt-[5px] h-[9px] w-[9px] shrink-0 rounded-full border-2 border-solid border-current" style={{ color }} />{children}</span>
);

function Approval({ title, meta, children }: { title: string; meta: string; children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-[14px] border border-solid border-line bg-surface-2 px-4 py-3.5">
      <div className="flex-[1_1_150px]">
        <b className="block text-[14.5px] text-ink">{title}</b>
        <small className="text-[12.5px] text-muted">{meta}</small>
      </div>
      {children}
    </div>
  );
}

const PROJECTS: [string, string, string, number][] = [
  ['[Project name] · Coaching management', 'Education · Dhaka', 'Develop · week 4 of 7', 64],
  ['[Project name] · Pharmacy stock & sales', 'Healthcare · Chattogram', 'Design · screens in review', 28],
  ['[Project name] · Restaurant ordering app', 'Food · Sylhet', 'Test · on real phones', 86],
  ['[Project name] · NGO field reporting', 'Organization · Rajshahi', 'Support & grow', 100],
];

const ASSETS = ['Domain', 'Hosting', 'Git repository', 'Database', 'Analytics', 'Payment gateway', 'Business email'];
const READY = ['Website tested', 'Mobile tested', 'SSL active', 'Domain connected', 'Forms tested', 'Payment tested', 'Analytics connected', 'Backup configured', 'Admin access verified', 'Ownership verified'];
const MANUAL = ['How to log in', 'How to manage content', 'Where your domain is', 'Where your hosting is', 'How backups work', 'What to do in an outage', 'Emergency contacts', 'How to request changes'];
const HEALTH: [string, string][] = [['Website', 'Online'], ['Performance', 'Good'], ['SSL', 'Active'], ['Backup', '4h ago'], ['Errors', 'None'], ['Domain', 'Renews in 84 days']];
const NEED: [string, string, string][] = [['bug', 'Report a bug', 'text-clay'], ['plus', 'Request a feature', 'text-grass'], ['wrench', 'Request maintenance', 'text-gold-text']];

const ROW_LINE = 'border-0 border-b border-solid border-line';
const SMALL_CARD = '!gap-3.5 !p-6';

export default function LiveProjectExperience() {
  return (
    <>
      <Section id="client">
        <Split
          intro={
            <Intro eyebrow="The client experience" title="Work Together. Move Faster." lead="Stay informed, give feedback, and stay in control — all in one place. No more chasing updates on WhatsApp.">
              <ArrowLink href="#client">Explore client dashboard</ArrowLink>
            </Intro>
          }
        >
          <div className="flex min-w-0 flex-col gap-5">
            <Card>
              <CardHead title="Live Project Dashboard" sub="Real progress — not just a percentage bar." aside={<ArrowLink href="#client">Open dashboard</ArrowLink>} />
              <div className={cx(ROWX, 'flex-wrap !gap-5')}>
                <div className="relative h-[104px] w-[104px] shrink-0">
                  <svg viewBox="0 0 104 104" aria-hidden="true" className="h-full w-full -rotate-90">
                    <circle cx="52" cy="52" r="42" fill="none" stroke="var(--surface-3)" strokeWidth="11" />
                    <circle cx="52" cy="52" r="42" fill="none" stroke="var(--gold)" strokeWidth="11" strokeLinecap="round" strokeDasharray="169 264" />
                  </svg>
                  <b className="absolute inset-0 flex items-center justify-center font-display text-[22px] font-extrabold leading-[normal] text-ink">64%</b>
                </div>
                <div className="flex flex-[1_1_200px] flex-col gap-2">
                  <b className={cx(H4, '!text-[20px]')}>SikkhaPro</b>
                  <span className={SMALL}>64% built · 14 of 22 tasks</span>
                  <Prog pct={64} className="max-w-[260px]" />
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2.5 max-md:grid-cols-2 max-sm:grid-cols-1">
                <KanCol dot={<Dot tone="ok" />} title="Completed">
                  <Done>Authentication</Done><Done>Tutor profiles</Done><Done>Guardian dashboard</Done>
                </KanCol>
                <KanCol dot={<Dot tone="warn" />} title="In Progress">
                  <Todo color="var(--gold)">Attendance</Todo><Todo color="var(--gold)">Payment integration</Todo>
                </KanCol>
                <KanCol dot={<Dot tone="risk" />} title="Waiting for You" titleClassName="!text-clay-text">
                  <Todo color="var(--clay)">Payment gateway credentials</Todo>
                </KanCol>
                <KanCol dot={<Dot tone="muted" />} title="Next">
                  <Todo color="var(--muted)">Testing</Todo><Todo color="var(--muted)">Launch prep</Todo>
                </KanCol>
              </div>
              <div className="flex flex-wrap items-center gap-3 rounded-[14px] border border-solid border-line bg-surface-2 px-4 py-3 text-[14px] text-ink">
                <Pill tone="gold">Latest update</Pill>
                <span className="flex-1">Guardian dashboard connected with backend.</span>
                <span className={SMALL}>2 hours ago</span>
              </div>
            </Card>

            <div className={GRID.g2}>
              <Card>
                <CardHead title="Feedback on Screens" sub="Click the spot, leave a comment — it becomes a tracked change." />
                <div className="overflow-hidden rounded-[14px] border border-solid border-line bg-[#F7F8FA]">
                  <div className="flex items-center gap-[5px] bg-[#E8EBEF] px-3 py-2 text-[11.5px] text-[#5B6470]">
                    {[0, 1, 2].map((k) => <i key={k} className="h-2 w-2 rounded-full bg-[#C9CED6]" />)}
                    <span className="ml-2">demo.sikkhapro.com/checkout</span>
                  </div>
                  <div className="flex flex-col gap-2.5 p-[18px]">
                    <div className="h-2.5 w-[45%] rounded-[4px] bg-[#DDE1E7]" />
                    <div className="flex gap-2.5"><div className="h-[54px] flex-1 rounded-lg bg-[#E6E9EE]" /><div className="h-[54px] flex-1 rounded-lg bg-[#E6E9EE]" /></div>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="rounded-[7px] bg-[#1D2530] px-3.5 py-2 text-[12px] font-semibold text-white">Checkout</span>
                      <span className="relative rounded-[7px] border-2 border-dashed border-[#E39A10] px-3.5 py-2 text-[12px] font-semibold text-[#9A6100]">
                        Apply coupon
                        <span className="absolute -right-[15px] -top-[15px] flex h-7 w-7 items-center justify-center rounded-full bg-[#FFB627] text-[12px] font-extrabold text-[#1E1404] shadow-[0_0_0_4px_rgba(255,182,39,.3)]">27</span>
                      </span>
                    </div>
                    <p className="max-w-[230px] self-end rounded-[10px] bg-[#15201A] px-3 py-[9px] text-[12.5px] text-white">
                      <small className="block text-[11px] text-[#A9B5AD]">Rafi · on this spot</small>Move this button beside Checkout.
                    </p>
                  </div>
                </div>
                <Inner className="!gap-1">
                  <div className={ROWX}><Pill tone="gold">Change #27</Pill><span className={SMALL}>UI adjustment</span></div>
                  <div className={DIVIDE}>
                    {[
                      ['Pending', 'Created from your comment · 10:02 AM', true],
                      ['In progress', 'Developer started · 11:30 AM', true],
                      ['Ready for review', 'Check it on the demo', false],
                    ].map(([t, s, done]) => (
                      <div key={t as string} className="flex items-start gap-3 py-2.5">
                        {done ? <Tick /> : <span className="h-[18px] w-[18px] shrink-0 rounded-full border-2 border-solid border-gold" />}
                        <span>
                          <b className="block text-[14px] text-ink">{t}</b>
                          <small className="text-[12.5px] text-muted">{s}</small>
                        </span>
                      </div>
                    ))}
                  </div>
                </Inner>
              </Card>

              <Card>
                <CardHead title="Client Approval Center" sub="Every decision in one place, with a timestamp." />
                <Approval title="Homepage design" meta="Approved by you · 12 Sep, 4:15 PM">
                  <Pill tone="grass"><Icon id="check" className="h-3.5 w-3.5 [stroke-width:3]" />Approved</Pill>
                </Approval>
                <Approval title="Payment flow" meta="Sent for review · 3 Oct, 11:00 AM">
                  <div className="flex items-center gap-3">
                    <Btn href="#client" variant="green" sm>Approve</Btn>
                    <a href="#client" className="text-[13px] text-body">Request change</a>
                  </div>
                </Approval>
                <Approval title="Final release" meta="After testing / UAT">
                  <Pill>Pending</Pill>
                </Approval>
              </Card>
            </div>
          </div>
        </Split>
      </Section>

      <Section id="live" band>
        <Head
          eyebrow="Live projects"
          title="What we’re building right now"
          lead="We keep the number small so every client gets the same team from start to finish."
          aside={<span className={SMALL}>Last updated [DATE]</span>}
        />
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] items-stretch gap-6 max-md:grid-cols-1">
          <div className="relative flex flex-col gap-3.5 overflow-hidden rounded-3xl bg-[linear-gradient(160deg,var(--gold)_0%,#FFD36E_100%)] p-8 text-gold-ink shadow-float">
            <span className="font-body text-[11.5px] font-bold leading-[normal] tracking-[0.14em] text-[#5A3D00]">THIS MONTH</span>
            <h3 className="text-[30px] leading-[1.1] !text-gold-ink">Accepting 2 new projects.</h3>
            <p className="text-[#4A3505]">Book a free call to hold a slot. We’ll tell you honestly if we’re not the right fit.</p>
            <div className="mt-1.5 flex gap-2.5" aria-label="4 of 6 slots taken">
              {[1, 1, 1, 1, 0, 0].map((t, k) => (
                <i key={k} className={cx('h-11 w-11 rounded-xl', t ? 'bg-[rgba(30,20,4,.85)]' : 'border-2 border-dashed border-[rgba(30,20,4,.4)]')} />
              ))}
            </div>
            <a href="#start" className={cx(BTN, 'self-start bg-gold-ink text-[#FFE3A3] shadow-[0_3px_0_#000]')}>
              Reserve a slot <Icon id="arrow" className={BTN_ICON} />
            </a>
          </div>
          <Card className="!gap-0">
            {PROJECTS.map(([name, where, stage, pct], k) => (
              <div
                key={name}
                className={cx('grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_120px] items-center gap-3.5 px-1 py-4 max-sm:grid-cols-1', k < PROJECTS.length - 1 && ROW_LINE)}
              >
                <div>
                  <b className="block text-[15px] text-ink">{name}</b>
                  <small className="text-[12.5px] text-muted">{where}</small>
                </div>
                <div className="text-[13px] text-body">{stage}</div>
                <Prog pct={pct} barClassName={pct === 100 ? '!bg-grass' : undefined} />
              </div>
            ))}
          </Card>
        </div>
      </Section>

      <Section id="launch">
        <Head
          eyebrow="Launch & beyond"
          title="We don’t disappear after delivery."
          lead="You own everything, launch with a checklist, get a manual you’ll actually use — and we stay near."
        />
        <div className={GRID.g4}>
          <Card className={SMALL_CARD}>
            <CardHead title="Ownership Center" sub="Your digital assets. Passwords are never shown here." titleClassName="text-[18px]" />
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-[13.5px] [&_td:last-child]:text-right [&_td]:border-0 [&_td]:border-b [&_td]:border-solid [&_td]:border-line [&_td]:px-1 [&_td]:py-[9px] [&_td]:text-body [&_th:last-child]:text-right [&_th]:border-0 [&_th]:border-b [&_th]:border-solid [&_th]:border-line [&_th]:px-1 [&_th]:py-2 [&_th]:text-left [&_th]:text-[12px] [&_th]:font-semibold [&_th]:text-muted">
                <thead><tr><th>Asset</th><th>Owner</th><th>Access</th></tr></thead>
                <tbody>
                  {ASSETS.map((a) => (
                    <tr key={a}><td>{a}</td><td>Client</td><td><Icon id="check" className="h-4 w-4 text-grass [stroke-width:2.8]" /></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Honest className="!text-[13.5px]">Your business. Your accounts. Your code.</Honest>
          </Card>

          <Card className={SMALL_CARD}>
            <CardHead title="Launch Readiness Center" sub="Everything ready? Let’s check." titleClassName="text-[18px]" />
            <ul className={LIST}>{READY.map((r) => <li key={r} className={LI}><Tick />{r}</li>)}</ul>
            <Btn href="#start" variant="green" className="mt-auto w-full">Ready to Launch <Icon id="arrow" className={BTN_ICON} /></Btn>
          </Card>

          <Card className={SMALL_CARD}>
            <CardHead title="Living Handover" sub="Your project manual — online, always up to date." titleClassName="text-[18px]" />
            <Ph icon="book" label="[Photo: hands holding a tablet with the project manual]" className="h-[110px]" />
            <nav aria-label="Manual chapters">
              {MANUAL.map((m) => (
                <a key={m} href="#launch" className={cx(ROW_LINE, 'flex items-center gap-2.5 py-[9px] text-[14px] text-body no-underline')}>
                  <span className="flex-1">{m}</span>
                  <Icon id="chev" className="h-[15px] w-[15px] text-muted" />
                </a>
              ))}
            </nav>
            <div className={cx(ROWX, '!gap-[18px]')}>
              <ArrowLink href="#launch" className="!text-[14px]">View handover guide</ArrowLink>
              <a href="#launch" className="inline-flex items-center gap-[7px] text-[14px] font-semibold text-grass-ink no-underline">PDF</a>
            </div>
          </Card>

          <Card className={SMALL_CARD}>
            <CardHead title="After Launch Health" sub="Keep your product healthy." titleClassName="text-[18px]" />
            <div>
              {HEALTH.map(([k, v]) => (
                <div key={k} className={cx(ROW_LINE, 'flex items-center gap-2.5 py-[9px] text-[14px]')}>
                  <Dot tone="ok" />
                  <span className="flex-1">{k}</span>
                  <b className="text-[13.5px] font-semibold text-grass-ink">{v}</b>
                </div>
              ))}
            </div>
            <span className={cx(SMALL, 'font-semibold')}>Need something?</span>
            <div className="flex flex-col gap-2">
              {NEED.map(([icon, label, color]) => (
                <a key={label} href="#start" className="flex items-center gap-2.5 rounded-xl border border-solid border-line bg-surface-2 px-3 py-2.5 text-[14px] font-semibold text-ink no-underline">
                  <Icon id={icon} className={color} />
                  <span className="flex-1">{label}</span>
                  <Icon id="chev" className="h-[15px] w-[15px] text-muted" />
                </a>
              ))}
            </div>
          </Card>
        </div>
      </Section>
    </>
  );
}
