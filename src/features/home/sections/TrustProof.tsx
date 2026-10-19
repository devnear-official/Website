// Section 4 · Trust & Proof — client logos, proof cards and the technology marquee.

import { BIG, Card, GRID, Head, SMALL, Section, Stars, Tile, cx, type Tone } from '@/components/ui';

const PROOF: { icon: string; tone: Tone; big: React.ReactNode; small: string }[] = [
  { icon: 'globe', tone: 'gold', big: <>[4.9] <span className="inline-flex gap-0.5 text-[#F5A623]"><Stars /></span></>, small: 'Google reviews · [count] reviews' },
  { icon: 'checksq', tone: 'grass', big: '[Rating]', small: 'Clutch / Upwork profile' },
  { icon: 'shield', tone: 'clay', big: '100%', small: 'Projects with code and accounts in the client’s name' },
  { icon: 'doc', tone: 'ink', big: 'Written', small: 'Scope, price and timeline before any work starts' },
];

const TECH = ['Flutter', 'Laravel', 'Node.js', 'React', 'Next.js', 'Python', 'Firebase', 'MySQL', 'PostgreSQL', 'REST API', 'AI'];

export default function TrustProof() {
  return (
    <>
      <Section id="trust" band>
        <Head
          eyebrow="Trust & proof"
          title="Trusted by growing businesses across Bangladesh."
          lead="Real clients, real reviews and real code you own. Here’s the proof before you talk to us."
        />
        <div aria-label="Client logos" className="grid grid-cols-6 gap-3 max-md:grid-cols-3 max-sm:grid-cols-2">
          {Array.from({ length: 6 }).map((_, k) => (
            <span key={k} className="flex h-[72px] items-center justify-center rounded-2xl border border-dashed border-line-2 bg-surface font-display text-[14px] font-bold leading-[normal] text-muted">
              [Client logo]
            </span>
          ))}
        </div>
        <div className={cx(GRID.g4, 'mt-5')}>
          {PROOF.map((p) => (
            <Card key={p.small} className="!gap-2.5">
              <Tile icon={p.icon} tone={p.tone} />
              <b className={cx(BIG, 'flex flex-wrap items-center gap-2.5')}>{p.big}</b>
              <span className={SMALL}>{p.small}</span>
            </Card>
          ))}
        </div>
      </Section>

      {/* marquee (pauses for reduced-motion users) */}
      <div aria-label="Technologies we use" className="overflow-hidden border-0 border-t border-solid border-line bg-surface py-[18px]">
        <div className="flex w-max animate-marquee gap-11 motion-reduce:animate-none">
          {[...TECH, ...TECH].map((t, k) => (
            <span
              key={k}
              aria-hidden={k >= TECH.length || undefined}
              className="inline-flex items-center gap-11 whitespace-nowrap font-display text-[16px] font-bold leading-[normal] text-muted after:h-1.5 after:w-1.5 after:rounded-full after:bg-gold after:content-['']"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
