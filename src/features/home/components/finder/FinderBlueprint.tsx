'use client';
// Left-hand panel of the Problem → Solution section: what we'd build for the selected problem,
// plus the "Do I actually need an app?" advisor (anchor #f05, linked from the nav and footer).

import { Icon, cx } from '@/components/ui';
import { FINDER_PROBLEMS, FINDER_SITUATIONS, FINDER_TECH, type FinderProblem } from '@/content/finder';

export default function FinderBlueprint({
  problem, situation, onSituation,
}: { problem: FinderProblem; situation: number; onSituation: (i: number) => void }) {
  const num = String(FINDER_PROBLEMS.indexOf(problem) + 1).padStart(2, '0');
  const pick = FINDER_SITUATIONS[situation].pick;

  return (
    <div className="flex flex-col gap-3.5 rounded-[22px] border border-solid border-[#26332B] bg-[rgba(23,33,27,.86)] p-[22px] shadow-[0_40px_80px_-40px_rgba(0,0,0,.9)] max-sm:p-[18px]">
      {/* what we'd build — re-animates whenever the problem changes */}
      <div key={problem.id} aria-live="polite" className="flex animate-rise-in flex-col gap-3.5 motion-reduce:animate-none">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[11.5px] font-semibold tracking-[0.1em] text-[#8A978D]">WE’D BUILD · {num} / 06</span>
          <span className="rounded-full bg-[rgba(143,211,166,.14)] px-[11px] py-[5px] text-[12.5px] font-semibold text-[#8FD3A6]">{problem.fit}</span>
        </div>
        <h3 className="m-0 font-display text-[28px] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#F5F2E9] max-sm:text-[24px]">{problem.solution}</h3>
        <ul className="m-0 grid list-none grid-cols-2 gap-x-4 gap-y-2 p-0 max-sm:grid-cols-1">
          {problem.features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-[14px] leading-[1.4] text-[#DCE3DA]">
              <span className="mt-0.5 flex h-[17px] w-[17px] flex-none items-center justify-center rounded-full bg-[#23894D] text-white">
                <Icon id="check" className="h-2.5 w-2.5" />
              </span>
              {f}
            </li>
          ))}
        </ul>
      </div>

      <div className="h-px bg-[#26332B]" />

      <fieldset id="f05" className="m-0 flex scroll-mt-28 flex-col gap-3 border-0 p-0">
        <legend className="mb-3 flex w-full items-baseline justify-between p-0">
          <b className="font-display text-[16px] text-[#F5F2E9]">Do I actually need an app?</b>
          <span className="text-[12.5px] text-[#8A978D]">Your situation</span>
        </legend>
        <div className="flex flex-wrap gap-[7px]">
          {FINDER_SITUATIONS.map((s, i) => (
            <label key={s.label} className="cursor-pointer">
              <input type="radio" name="finder-situation" className="peer sr" checked={situation === i} onChange={() => onSituation(i)} />
              <span className="inline-flex min-h-[38px] items-center rounded-full border-[1.5px] border-solid border-[#2E3D33] px-[13px] text-[12.5px] font-semibold text-[#C9D2CA] transition-colors duration-200 hover:border-gold peer-checked:border-gold peer-checked:bg-[rgba(255,182,39,.14)] peer-checked:text-[#FFD27A] peer-focus-visible:outline peer-focus-visible:outline-[2.5px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold">
                {s.label}
              </span>
            </label>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2.5 max-sm:grid-cols-1">
          {FINDER_TECH.map((t) => {
            const on = t.id === pick;
            return (
              <div
                key={t.id}
                className={cx(
                  'flex flex-col gap-1 rounded-[14px] border-[1.5px] border-solid px-[13px] py-3 transition-[background-color,border-color,opacity] duration-300',
                  on ? 'border-[#8FD3A6] bg-[rgba(143,211,166,.1)]' : 'border-[#26332B] opacity-[.55]'
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <b className={cx('text-[14px]', on ? 'text-[#F5F2E9]' : 'text-[#AEB9B0]')}>{t.name}</b>
                  {on && <span className="rounded-full bg-[#8FD3A6] px-[7px] py-0.5 text-[10.5px] font-bold text-[#0E1511]">Our pick</span>}
                </div>
                <span className="text-[12px] text-[#8A978D]">{t.when}</span>
                <span className="text-[12.5px] leading-[1.5] text-[#C9D2CA]">{t.points.join(' · ')}</span>
              </div>
            );
          })}
        </div>
      </fieldset>

      <span className="inline-flex items-center gap-[7px] text-[13px] text-[#8FD3A6]">
        <Icon id="shield" className="h-[15px] w-[15px]" />We won’t sell you technology you don’t need.
      </span>
    </div>
  );
}
