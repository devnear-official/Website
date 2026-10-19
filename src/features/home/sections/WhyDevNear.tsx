// Section 8 · Why DevNear + Built for Bangladesh.

import type { ReactNode } from 'react';
import { Eyebrow, H2, Intro, Lead, Ph, Section, Split, Tile, type Tone } from '@/components/ui';
import { FeatureCards } from '../components/FeatureCards';

const WHY: { icon: string; tone: Tone; title: string; text: string }[] = [
  { icon: 'route', tone: 'gold', title: 'End-to-End Support', text: 'From idea to launch.' },
  { icon: 'eye', tone: 'grass', title: 'Transparent Process', text: 'No hidden costs or surprises.' },
  { icon: 'users', tone: 'clay', title: 'Expert Developers', text: 'Skilled, experienced, reliable.' },
  { icon: 'shield', tone: 'ink', title: 'Full Ownership', text: 'Your data, your code, your assets.' },
  { icon: 'target', tone: 'gold', title: 'Honest Advice', text: 'We won’t sell you technology you don’t need.' },
  { icon: 'chat', tone: 'grass', title: 'No Jargon', text: 'Updates in plain language.' },
];

const BD: { icon: string; tone: Tone; title: string; text: ReactNode }[] = [
  { icon: 'card', tone: 'gold', title: 'Local payments, ready', text: 'bKash, Nagad, Rocket and SSLCOMMERZ integrations we’ve done before — not learned on your project.' },
  { icon: 'lang', tone: 'grass', title: 'Bangla + English', text: <>Interfaces, receipts and SMS in <span className="bn">বাংলা</span> where your users need it, with proper Bangla fonts.</> },
  { icon: 'sms', tone: 'clay', title: 'SMS & OTP that deliver', text: 'Local SMS gateways for OTP, fee reminders and order updates.' },
  { icon: 'wifi', tone: 'ink', title: 'Works on slow networks', text: 'Light pages and offline-friendly apps for users on mobile data.' },
  { icon: 'chat', tone: 'gold', title: 'Updates in your language', text: 'Talk to your team in Bangla. Weekly summaries on WhatsApp or Messenger.' },
  { icon: 'clock', tone: 'grass', title: 'Bangladesh business hours', text: 'Real people, same time zone, quick replies when something breaks.' },
];

export default function WhyDevNear() {
  return (
    <>
      <Section id="why" band>
        <div className="grid grid-cols-2 items-center gap-12 max-md:grid-cols-1">
          <div className="flex flex-col gap-[18px]">
            <Eyebrow>Why DevNear</Eyebrow>
            <H2>More than a service. Your long-term technology partner.</H2>
            <Lead>You don’t have to become a software expert just to build software.</Lead>
            <div className="mt-2.5 grid grid-cols-2 gap-[22px] max-sm:grid-cols-1">
              {WHY.map((w) => (
                <div key={w.title} className="flex gap-3.5">
                  <Tile icon={w.icon} tone={w.tone} />
                  <p>
                    <b className="block font-display text-[15.5px] font-bold leading-[normal] text-ink">{w.title}</b>
                    <span className="text-[14px] text-muted">{w.text}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
          <Ph icon="users" label="[Photo: the DevNear team working together at a laptop]" className="h-[440px] !rounded-[26px]" />
        </div>
      </Section>

      <Section id="bd">
        <Split
          intro={
            <Intro
              eyebrow="Built for Bangladesh"
              title="Made for how your customers actually pay and use software here."
              lead="Global quality, local reality. The details that decide whether your product works in Bangladesh."
            />
          }
        >
          <FeatureCards items={BD} />
        </Split>
      </Section>
    </>
  );
}
