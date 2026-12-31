// Section 17 · Final CTA banner + contact + the 5-question project planner.
// The planner (#cc, #ccBody, #ccStep, #ccBar, #ccBack, #ccNext) is driven by features/home/scripts/home.js;
// its step templates live in features/project-inquiry/planner-ui.js.

import { BTN_ICON, Btn, Eyebrow, H2, Icon, Lead, SMALL, Section, Tile, WRAP, btnClass, cx, type Tone } from '@/components/ui';
import { site, whatsappHref } from '@/config/site';

const CONTACT: { icon: string; tone: Tone; label: string; value: string; href: string; external?: boolean }[] = [
  { icon: 'mail', tone: 'gold', label: 'Email', value: site.email, href: `mailto:${site.email}` },
  { icon: 'wa', tone: 'grass', label: 'WhatsApp', value: site.whatsapp, href: whatsappHref('Hi DevNear! I’d like to talk about a project.'), external: true },
  { icon: 'pin', tone: 'ink', label: 'Office', value: site.address, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`, external: true },
];

export default function FinalCtaContact() {
  return (
    <>
      <section className="border-0 border-t border-solid border-line pt-[104px]">
        <div className={WRAP}>
          <div className="relative isolate overflow-hidden rounded-[30px] bg-[linear-gradient(180deg,#F6B24A_0%,#F08B4B_55%,#C9584A_100%)] p-16 text-white shadow-float night:bg-[linear-gradient(180deg,#141841_0%,#2B2659_60%,#4B3263_100%)] max-md:px-7 max-md:py-11">
            <span aria-hidden="true" className="absolute right-[12%] top-[18%] z-[-1] h-[110px] w-[110px] rounded-full bg-[radial-gradient(circle,#FFF4CF_0_45%,rgba(255,244,207,.35)_46%_62%,transparent_63%)]" />
            <svg className="absolute bottom-0 left-0 right-0 z-[-1] h-[55%] w-full" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 170 C180 90 320 120 470 160 S760 110 900 140 1110 120 1200 100 V300 H0z" fill="rgba(255,255,255,.12)" />
              <path d="M0 230 C160 170 360 190 520 220 S860 180 1000 205 1140 200 1200 190 V300 H0z" fill="rgba(0,0,0,.12)" />
            </svg>
            <h2 className="max-w-[17ch] text-[clamp(30px,4vw,48px)] leading-[1.08] !text-white">You don’t have to become a software expert just to build software.</h2>
            <p className="mt-3.5 max-w-[46ch] text-[18px] text-[rgba(255,255,255,.9)]">Have an idea? Let’s build it together. Start with a free 30-minute call — in Bangla or English.</p>
            <div className="mt-[26px] flex flex-wrap gap-3">
              <Btn href="#start" className="!shadow-[0_3px_0_#9A6100]">Start Your Project <Icon id="arrow" className={BTN_ICON} /></Btn>
              <a href="#start" className={btnClass('ghost', false, '!border-[rgba(255,255,255,.5)] !bg-[rgba(255,255,255,.14)] !text-white')}>
                <Icon id="cal" className={BTN_ICON} />Book a Free Call
              </a>
            </div>
          </div>
        </div>
      </section>

      <Section id="start" wrapClassName="grid grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] items-start gap-10 max-md:grid-cols-1">
        <div className="flex flex-col gap-[18px]">
          <Eyebrow>Start a project</Eyebrow>
          <H2>Have an Idea? Let’s Build It.</H2>
          <Lead>Tell us what you’re trying to build. Five plain questions, an instant price range, then a real person helps you find the right technology.</Lead>
          <div className="mt-1.5 flex flex-col gap-3">
            {CONTACT.map((c) => (
              <a
                key={c.label}
                href={c.href}
                {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="flex items-center gap-3.5 rounded-2xl border border-solid border-line bg-surface px-4 py-3.5 no-underline transition-colors hover:border-gold"
              >
                <Tile icon={c.icon} tone={c.tone} />
                <span className="min-w-0">
                  <small className="text-[12.5px] text-muted">{c.label}</small>
                  <b className="block break-words text-[15px] text-ink">{c.value}</b>
                </span>
              </a>
            ))}
          </div>
          <p className={SMALL}>Replies within 2 hours on Bangladesh business days.</p>
        </div>

        <div id="cc" className="overflow-hidden rounded-[26px] border-2 border-solid border-ink bg-surface shadow-[8px_8px_0_var(--ink)] max-sm:shadow-[5px_5px_0_var(--ink)]">
          <div className="flex items-center gap-3.5 border-0 border-b border-solid border-line px-[22px] py-4">
            <span id="ccStep" className="whitespace-nowrap font-game text-[14px] leading-[normal] tracking-[0.02em] text-muted">Step 1 of 5</span>
            <div className="h-2.5 flex-1 overflow-hidden rounded-[5px] bg-surface-3">
              <i id="ccBar" className="block h-full w-1/5 rounded-[5px] bg-gold transition-[width] duration-[400ms]" />
            </div>
          </div>
          <div id="ccBody" className="flex min-h-[280px] flex-col gap-3.5 px-[22px] py-6 [&_h3]:text-[24px]">
            <h3>What are you trying to achieve?</h3>
            <p className={SMALL}>Describe it like you’d tell a friend.</p>
          </div>
          <div className="flex justify-between gap-2.5 px-[22px] pb-[22px]">
            <button className={btnClass('ghost', true)} id="ccBack" type="button" disabled>Back</button>
            <button className={btnClass('gold', true)} id="ccNext" type="button">Next</button>
          </div>
        </div>
      </Section>
    </>
  );
}
