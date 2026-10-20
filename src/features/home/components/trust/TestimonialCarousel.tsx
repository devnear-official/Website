'use client';
// Testimonial card with previous/next, dots and a project panel for clients without a quote.
// All slides are stacked in one grid cell, so the card keeps the height of the longest quote (no layout shift).

import { Icon, Stars, cx } from '@/components/ui';
import { TRUST_CLIENTS, type TrustClient, type TrustSlide } from '@/content/trust';

const CLIENT = Object.fromEntries(TRUST_CLIENTS.map((c) => [c.id, c])) as Record<string, TrustClient>;
const initials = (s: string) => s.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
const ROUND = 'inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-solid border-line-2 bg-surface text-ink transition-colors hover:border-gold focus-visible:border-gold disabled:cursor-default disabled:opacity-40';

type Props = {
  slides: TrustSlide[];
  activeId: string | null;
  infoClient: TrustClient | null;
  onGo: (id: string) => void;
  onStep: (dir: 1 | -1) => void;
  onHold: (held: boolean) => void;
};

export default function TestimonialCarousel({ slides, activeId, infoClient, onGo, onStep, onHold }: Props) {
  const index = slides.findIndex((s) => s.id === activeId);
  const showInfo = !!infoClient;
  return (
    <section
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      className="relative rounded-[24px] border border-solid border-line bg-surface p-6 shadow-card max-sm:p-5"
      onPointerEnter={() => onHold(true)}
      onPointerLeave={() => onHold(false)}
      onFocus={() => onHold(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) onHold(false); }}
    >
      <div className="grid" aria-live="polite">
        {slides.map((s, i) => {
          const on = !showInfo && s.id === activeId;
          const client = CLIENT[s.clientId];
          return (
            <figure
              key={s.id}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
              aria-hidden={!on}
              className={cx(
                'col-start-1 row-start-1 m-0 flex flex-col gap-4 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none',
                on ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0'
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">
                  {client.name}{client.industry ? ` · ${client.industry}` : ''}
                </span>
                {s.verified && s.rating && s.source ? (
                  <a href={s.source.url} target="_blank" rel="noreferrer" tabIndex={on ? undefined : -1} className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-grass-ink">
                    <span className="flex gap-0.5 text-[#F5A623]" aria-label={`${s.rating} out of 5`}><Stars /></span>
                    {s.source.label}
                  </a>
                ) : !s.verified ? (
                  <span className="rounded-full border border-dashed border-line-2 px-2.5 py-0.5 text-[11.5px] font-semibold text-muted" title="Replace with a real, approved client quote before launch">
                    Example
                  </span>
                ) : null}
              </div>
              <blockquote className="m-0 flex-1 font-display text-[clamp(17px,1.35vw,20px)] font-semibold leading-[1.45] tracking-[-0.01em] text-ink">
                <span aria-hidden="true" className="mr-1 text-gold">“</span>
                {s.quote}
                <span aria-hidden="true" className="ml-0.5 text-gold">”</span>
              </blockquote>
              <figcaption className="flex items-center gap-3">
                <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-grass-soft font-display text-[14px] font-extrabold text-grass-ink">
                  {initials(s.reviewer)}
                </span>
                <span className="min-w-0">
                  <b className="block text-[14.5px] text-ink">{s.reviewer}</b>
                  <small className="block text-[13px] text-muted">
                    {[s.role, client.name].filter(Boolean).join(', ')}{s.project ? ` · ${s.project}` : ''}
                  </small>
                </span>
                {s.evidenceUrl ? (
                  <a href={s.evidenceUrl} tabIndex={on ? undefined : -1} className="ml-auto inline-flex items-center gap-1.5 whitespace-nowrap text-[13px] font-semibold text-grass-ink no-underline max-sm:hidden">
                    View project <Icon id="arrow" className="h-3.5 w-3.5" />
                  </a>
                ) : null}
              </figcaption>
            </figure>
          );
        })}

        {/* a client with no published quote: show the project instead of inventing one */}
        <div
          aria-hidden={!showInfo}
          className={cx(
            'col-start-1 row-start-1 flex flex-col justify-center gap-3 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none',
            showInfo ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0'
          )}
        >
          {infoClient ? (
            <>
              <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">
                {infoClient.name}{infoClient.industry ? ` · ${infoClient.industry}` : ''}
              </span>
              <p className="font-display text-[19px] font-semibold leading-[1.45] text-ink">{infoClient.summary}</p>
              <p className="text-[13.5px] text-muted">No published testimonial from this client yet.</p>
              {infoClient.caseStudyUrl ? (
                <a href={infoClient.caseStudyUrl} tabIndex={showInfo ? undefined : -1} className="inline-flex items-center gap-1.5 self-start text-[14px] font-semibold text-grass-ink no-underline">
                  View the project <Icon id="arrow" className="h-4 w-4" />
                </a>
              ) : null}
            </>
          ) : null}
        </div>
      </div>

      <div className="mt-5 flex items-center gap-3 border-0 border-t border-solid border-line pt-4">
        <button type="button" className={ROUND} aria-label="Previous testimonial" onClick={() => onStep(-1)} disabled={slides.length < 2 && !showInfo}>
          <Icon id="arrow" className="h-[18px] w-[18px] rotate-180" />
        </button>
        <div className="flex flex-1 items-center justify-center gap-1" role="group" aria-label="Choose a testimonial">
          {slides.map((s, i) => {
            const on = !showInfo && i === index;
            return (
              <button
                key={s.id}
                type="button"
                aria-label={`Testimonial ${i + 1} of ${slides.length}: ${s.reviewer}, ${CLIENT[s.clientId].name}`}
                aria-current={on ? 'true' : undefined}
                onClick={() => onGo(s.id)}
                className="group/dot flex h-11 w-8 cursor-pointer items-center justify-center border-0 bg-transparent p-0"
              >
                <span className={cx('block h-2 rounded-full transition-[width,background-color] duration-300', on ? 'w-6 bg-gold' : 'w-2 bg-line-2 group-hover/dot:bg-muted')} />
              </button>
            );
          })}
        </div>
        <span className="font-mono text-[12px] text-muted tabular-nums" aria-hidden="true">
          {showInfo ? '—' : String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
        </span>
        <button type="button" className={ROUND} aria-label="Next testimonial" onClick={() => onStep(1)} disabled={slides.length < 2 && !showInfo}>
          <Icon id="arrow" className="h-[18px] w-[18px]" />
        </button>
      </div>
    </section>
  );
}
