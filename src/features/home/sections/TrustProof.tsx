// Section 4 · Trust & Proof — four trust cards (flower), a testimonial carousel and a client rail,
// all driven by one shared selection. Data: src/content/trust.ts. Components: ../components/trust/.

import { ArrowLink, Eyebrow, H2, Lead } from '@/components/ui';
import TrustExperience from '../components/trust/TrustExperience';

export default function TrustProof() {
  return (
    <section id="trust" aria-labelledby="trust-title" className="overflow-hidden border-0 border-t border-solid border-line bg-bg py-12 transition-colors duration-[600ms] max-md:py-[88px] max-sm:py-[72px]">
      <TrustExperience>
        <div className="flex flex-col gap-4">
          <Eyebrow>Trust &amp; proof</Eyebrow>
          <H2 className="!text-[clamp(30px,2.5vw,38px)]"><span id="trust-title">Trusted by growing businesses across Bangladesh.</span></H2>
          <Lead>Real partnerships. Clear ownership. Proof you can check before you sign anything.</Lead>
          <p className="flex items-center gap-2.5 text-[14px] text-body"><span className="h-px w-5 shrink-0 bg-gold" />Ask us for client references — we’ll connect you.</p>
          <ArrowLink href="#start" className="mt-1">Ask for references</ArrowLink>
        </div>
      </TrustExperience>
    </section>
  );
}
