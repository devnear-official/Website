// Section 5 · Problem → Solution — dark "card wall" layout.
// Left: headline, CTA, live blueprint + "Do I actually need an app?" (#f05).
// Right: drifting wall of problem cards and free-tool cards (#tools).
// Data: src/content/finder.ts · Components: ../components/finder/* · Planner hand-off: `dn:solplan` in scripts/home.js.

import SolutionFinder from '../components/finder/SolutionFinder';

export default function ProblemSolutionFinder() {
  return (
    <section
      id="finder"
      aria-labelledby="finder-title"
      className="relative overflow-hidden border-0 border-t border-solid border-[#1C2721] bg-[#0E1511] bg-[radial-gradient(900px_600px_at_12%_8%,#16261C_0%,rgba(14,21,17,0)_70%)] py-20 text-[#C9D2CA] max-sm:py-[72px]"
    >
      <SolutionFinder
        intro={
          <>
            <span className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-[#8FD3A6]">
              <span className="h-[7px] w-[7px] rounded-full bg-gold" />Problem to solution
            </span>
            <h2 id="finder-title" className="m-0 font-display text-[clamp(36px,3.7vw,52px)] font-extrabold uppercase leading-[1.02] tracking-[-0.02em] text-[#F5F2E9]">
              Tell us the problem. <span className="text-gold">We’ll show</span> the solution.
            </h2>
            <p className="m-0 max-w-[500px] text-[16.5px] leading-[1.6] text-[#AEB9B0]">
              Pick what’s slowing your business down and see what we’d build, before you talk to anyone. Hover any card to see the fix.
            </p>
          </>
        }
      />
    </section>
  );
}
