// Icons come from the sprite in IconSprite.tsx: <Icon id="rocket" />
import { cx } from '@/lib/utils';

/* ---------- icons (sprite in components/ui/IconSprite.tsx) ---------- */
export function Icon({ id, className = 'h-5 w-5', style }: { id: string; className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={cx('i', className)} style={style} aria-hidden="true">
      <use href={`#${id}`} />
    </svg>
  );
}

export function Stars({ className = 'h-[15px] w-[15px]' }: { className?: string }) {
  return (
    <>
      {Array.from({ length: 5 }).map((_, k) => (
        <svg key={k} viewBox="0 0 24 24" className={cx('fill-current', className)} aria-hidden="true">
          <path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z" />
        </svg>
      ))}
    </>
  );
}
