'use client';
// Problem → Solution: holds the shared selection (problem + situation) for the blueprint panel and the card wall.
// "Plan this solution" fires `dn:solplan` with the planner prefill; scripts/home.js passes it to the planner (#start).

import { useEffect, useState, type ReactNode } from 'react';
import { Icon, cx } from '@/components/ui';
import { FINDER_PROBLEMS, FINDER_SITUATIONS } from '@/content/finder';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { track } from '@/lib/analytics';
import FinderBlueprint from './FinderBlueprint';
import FinderWall from './FinderWall';

/** 3 drifting columns on wide screens, 2 on laptops/tablets, swipe rails on phones (matches md/xl screens). */
function useColumns(): 0 | 2 | 3 {
  const [cols, setCols] = useState<0 | 2 | 3>(3);
  useEffect(() => {
    const md = matchMedia('(max-width: 980px)'), xl = matchMedia('(max-width: 1180px)');
    const on = () => setCols(md.matches ? 0 : xl.matches ? 2 : 3);
    on();
    md.addEventListener('change', on); xl.addEventListener('change', on);
    return () => { md.removeEventListener('change', on); xl.removeEventListener('change', on); };
  }, []);
  return cols;
}

export default function SolutionFinder({ intro }: { intro: ReactNode }) {
  const [selected, setSelected] = useState(FINDER_PROBLEMS[0].id);
  const [situation, setSituation] = useState(0);
  const reduce = useReducedMotion();
  const columns = useColumns();
  const problem = FINDER_PROBLEMS.find((p) => p.id === selected) ?? FINDER_PROBLEMS[0];
  const pick = FINDER_SITUATIONS[situation].pick;

  const select = (id: string) => { setSelected(id); track('finder_problem_select', { problem: id }); };
  const choose = (i: number) => { setSituation(i); track('finder_situation_select', { situation: i, pick: FINDER_SITUATIONS[i].pick }); };
  const plan = () => {
    // "Mobile App" advice turns into an Android app in the planner; otherwise keep the problem's own suggestion.
    const where = pick === 'app' ? 'android' : problem.plan.where;
    window.dispatchEvent(new CustomEvent('dn:solplan', { detail: { ...problem.plan, feats: problem.plan.feats.slice(), where } }));
    track('finder_plan_click', { problem: problem.id, pick });
  };

  const wallMoves = columns !== 0 && !reduce;

  return (
    <div className="mx-auto grid max-w-[1320px] grid-cols-[minmax(0,540px)_minmax(0,1fr)] grid-rows-[auto_1fr] max-md:grid-rows-none gap-x-12 gap-y-6 px-6 max-xl:grid-cols-[minmax(0,480px)_minmax(0,1fr)] max-xl:gap-x-8 max-md:grid-cols-1 max-sm:px-4">
      {/* desktop: intro + blueprint on the left, wall on the right. phones: intro → cards → blueprint */}
      <div className="relative z-[2] col-start-1 row-start-1 flex min-w-0 flex-col gap-[18px]">
        {intro}
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#start"
            onClick={plan}
            className="group inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-gold px-[26px] text-[14px] font-bold uppercase tracking-[0.06em] text-gold-ink no-underline transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-12px_rgba(255,182,39,.55)] focus-visible:outline focus-visible:outline-[2.5px] focus-visible:outline-offset-[3px] focus-visible:outline-[#F5F2E9]"
          >
            Plan this solution
            <Icon id="arrow" className="h-[18px] w-[18px] transition-transform duration-200 group-hover:translate-x-[3px]" />
          </a>
          <a
            href={columns === 0 ? '#tools' : '#features'}
            className="inline-flex min-h-[52px] items-center rounded-full border-[1.5px] border-solid border-[#2E3D33] px-5 text-[14px] font-semibold text-[#E4E9E2] no-underline transition-colors duration-200 hover:border-gold hover:text-gold"
          >
            See all free tools
          </a>
        </div>
      </div>

      <div className={cx('col-start-2 row-span-2 row-start-1 min-w-0 max-md:col-start-1 max-md:row-span-1 max-md:row-start-2', wallMoves ? 'relative min-h-[640px]' : 'relative')}>
        {wallMoves ? (
          <div className="absolute inset-x-0 -bottom-20 -top-20 max-sm:-bottom-[72px] max-sm:-top-[72px]">
            <FinderWall selected={selected} onSelect={select} columns={columns} reduce={reduce} />
          </div>
        ) : (
          <FinderWall selected={selected} onSelect={select} columns={columns} reduce={reduce} />
        )}
      </div>

      <div className="relative z-[2] col-start-1 row-start-2 min-w-0 self-start max-md:row-start-3">
        <FinderBlueprint problem={problem} situation={situation} onSituation={choose} />
      </div>
    </div>
  );
}
