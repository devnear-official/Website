// HTML snippets for the 5-question project planner (rendered by features/home/scripts/home.js).
// Class strings come from the UI kit so the planner matches the React components exactly.

import { BTN_ICON, btnClass } from '@/components/ui/Button';
import { INNER } from '@/components/ui/Card';
import { CCOPT, OPTS } from '@/components/ui/form';
import { GRID } from '@/components/ui/Section';
import { EYEBROW, H4, LI, LI_ICON, LIST, SMALL } from '@/components/ui/text';
import { cx } from '@/lib/utils';

export const esc = (s: unknown) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] as string);

export const T = {
  small: SMALL,
  /** keep "opts": the planner script finds option groups by this class */
  opts: cx('opts', OPTS),
  eyebrow: EYEBROW,
  textarea:
    'min-h-[104px] w-full resize-y rounded-[14px] border-[1.5px] border-solid border-line-2 bg-surface-2 px-3.5 py-3 font-body text-[15.5px] leading-[1.5] text-ink focus:border-gold focus:outline-none',
  price: 'font-display text-[clamp(28px,4vw,40px)] font-extrabold leading-[normal] tracking-[-0.02em] text-ink tabular-nums',
  rec: 'rounded-xl bg-gold-soft px-3.5 py-[11px] text-[14.5px] text-ink',
  done: 'rounded-xl border-[1.5px] border-solid border-grass bg-grass-soft px-3.5 py-3 text-[14.5px] text-ink',
  copy: 'min-h-11 cursor-pointer rounded-xl border-[1.5px] border-dashed border-line-2 bg-surface px-[13px] font-body text-[13.5px] font-semibold leading-[normal] text-ink',
  grid2: cx(GRID.g2, '!gap-2.5'),
  inner: INNER,
  h4: H4,
  list: LIST,
  ctas: 'flex flex-wrap gap-3',
  btnGold: btnClass('gold'),
  btnIcon: BTN_ICON,
};

/** One list row with a green tick (or a red cross when x = true). */
export const li = (text: string, x?: boolean) =>
  `<li class="${LI}"><svg class="i ${LI_ICON} ${x ? 'text-clay' : 'text-grass'}" aria-hidden="true"><use href="#${x ? 'x' : 'check'}"/></svg><span>${esc(text)}</span></li>`;

/** One choice chip. "ccopt" stays in the class list: the planner script looks for it. */
export const opt = (on: boolean, id: string, label: string, sub?: string) =>
  `<button type="button" class="${CCOPT}" data-v="${esc(id)}" aria-pressed="${on}">${esc(label)}${sub ? ` <small>${esc(sub)}</small>` : ''}</button>`;
