// The box the 3D village draws into. Used by the hero and the scroll journey.
// One three.js renderer (src/lib/three/village.js) moves its canvas between stages, so keep:
//   .stage + data-view   → which camera view to use
//   .gl-host             → where the canvas is placed
//   .sky-day / .sky-night → CSS sky behind the canvas (src/styles/three.css)

import type { ReactNode } from 'react';
import { Icon } from '@/components/ui/Icon';
import { cx } from '@/lib/utils';

/** Speech bubble Neer uses on a stage. */
export const SAY =
  'absolute z-[2] max-w-[min(330px,calc(100%-36px))] rounded-[18px_18px_18px_5px] border-2 border-solid border-ink bg-surface px-3.5 py-2.5 text-[14.5px] leading-[1.45] text-ink shadow-[4px_4px_0_var(--ink)] [&_b]:block [&_b]:font-game [&_b]:text-[15px] [&_b]:font-normal [&_b]:leading-[normal] [&_b]:tracking-[0.02em] [&_b]:text-grass-ink';

const CLOCK =
  'absolute right-4 top-4 z-[2] inline-flex items-center gap-[7px] rounded-full bg-[rgba(255,255,255,.82)] px-[11px] py-1.5 text-[12.5px] font-semibold text-[#15201A] backdrop-blur-[6px] night:bg-[rgba(16,20,40,.75)] night:text-[#F5F2E9]';

export function VillageStage({
  id, view, clockId, clockClassName, className, children,
}: { id: string; view: 'hero' | 'journey'; clockId: string; clockClassName?: string; className?: string; children?: ReactNode }) {
  return (
    <div
      id={id}
      data-view={view}
      className={cx('stage relative isolate overflow-hidden rounded-[30px] border border-solid border-line bg-[#E7F2E2] shadow-float', className)}
    >
      <div className="sky sky-day" />
      <div className="sky sky-night" />
      <div className="gl-host absolute inset-0 z-[1] [&>canvas]:block [&>canvas]:h-full [&>canvas]:w-full" />
      <span id={clockId} className={cx(CLOCK, clockClassName)}>
        <Icon id="sun" className="h-[15px] w-[15px]" />
        <span>Day</span>
      </span>
      {children}
    </div>
  );
}
