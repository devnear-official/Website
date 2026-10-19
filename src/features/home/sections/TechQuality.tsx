// Section 14 · Tech & quality.

import { Card, Intro, SMALL, Section, Split, cx } from '@/components/ui';
import { FeatureCards, type FeatureItem } from '../components/FeatureCards';

const QUALITY: FeatureItem[] = [
  { icon: 'eye', tone: 'gold', title: 'Code review on every change', text: 'A second developer checks each change before it reaches your product.' },
  { icon: 'checksq', tone: 'grass', title: 'Automated testing', text: 'Key flows like login and payment are tested automatically on each release.' },
  { icon: 'shield', tone: 'clay', title: 'Security basics, always', text: 'HTTPS, role-based access, encrypted passwords and safe payment handling.' },
  { icon: 'zap', tone: 'ink', title: 'Fast on slow networks', text: 'Pages are kept light and tested on budget Android phones and 3G.' },
  { icon: 'cloud', tone: 'gold', title: 'Backups & monitoring', text: 'Daily backups and uptime alerts, so problems are caught before customers notice.' },
  { icon: 'book', tone: 'grass', title: 'Documentation', text: 'Every project ships with a manual and technical notes for the next developer.' },
];

const STACK = ['React', 'Next.js', 'Flutter', 'React Native', 'Laravel', 'Node.js', 'Python', 'PostgreSQL', 'MySQL', 'Firebase', 'AWS'];

export default function TechQuality() {
  return (
    <Section id="tech">
      <Split
        intro={
          <Intro
            eyebrow="Tech & quality"
            title="Proven technology. Checked at every step."
            lead="Modern, well-supported tools, and a quality routine that runs on every release — not just before launch."
          />
        }
      >
        <div className="flex min-w-0 flex-col gap-6">
          <FeatureCards items={QUALITY} />
          <Card as="div" className="!gap-3.5">
            <div className="flex flex-col gap-3">
              <span className={cx(SMALL, 'font-semibold')}>Technologies we use</span>
              <div className="flex flex-wrap gap-2">
                {STACK.map((t) => (
                  <span key={t} className="inline-flex items-center gap-2 rounded-[9px] border border-solid border-line bg-surface-3 px-[13px] py-[7px] text-[13px] font-semibold text-body">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </Split>
    </Section>
  );
}
