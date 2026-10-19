'use client';
// Holds the one shared selection for the Trust & Proof section, so the client rail and the carousel always agree.
// State: the active testimonial id, or (for a client without a testimonial) that client's id.
// Every control calls select/go/step here; nothing else keeps its own copy of the selection.

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { TRUST_AUTOPLAY_MS, TRUST_CLIENTS, TRUST_SLIDES } from '@/content/trust';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import ClientLogoMarquee from './ClientLogoMarquee';
import TestimonialCarousel from './TestimonialCarousel';
import TrustFlowerCards from './TrustFlowerCards';

type Sel = { kind: 'slide'; id: string } | { kind: 'client'; id: string };

export function useTrustSelection() {
  const [sel, setSel] = useState<Sel | null>(TRUST_SLIDES[0] ? { kind: 'slide', id: TRUST_SLIDES[0].id } : null);

  const activeSlideId = sel?.kind === 'slide' ? sel.id : null;
  const infoClientId = sel?.kind === 'client' ? sel.id : null;
  const activeClientId = useMemo(
    () => (sel?.kind === 'client' ? sel.id : TRUST_SLIDES.find((s) => s.id === activeSlideId)?.clientId ?? null),
    [sel, activeSlideId]
  );

  const go = useCallback((id: string) => setSel({ kind: 'slide', id }), []);

  const step = useCallback((dir: 1 | -1) => {
    setSel((cur) => {
      const n = TRUST_SLIDES.length;
      if (!n) return cur;
      if (!cur || cur.kind === 'client') {
        // from a client panel, step to the nearest testimonial in rail order
        const order = TRUST_CLIENTS.map((c) => c.id);
        const from = cur ? order.indexOf(cur.id) : -1;
        const pick = dir === 1
          ? TRUST_SLIDES.find((s) => order.indexOf(s.clientId) > from) ?? TRUST_SLIDES[0]
          : [...TRUST_SLIDES].reverse().find((s) => order.indexOf(s.clientId) < from) ?? TRUST_SLIDES[n - 1];
        return { kind: 'slide', id: pick.id };
      }
      const i = TRUST_SLIDES.findIndex((s) => s.id === cur.id);
      return { kind: 'slide', id: TRUST_SLIDES[(i + dir + n) % n].id };
    });
  }, []);

  const selectClient = useCallback((clientId: string) => {
    setSel((cur) => {
      const own = TRUST_SLIDES.filter((s) => s.clientId === clientId);
      if (!own.length) return { kind: 'client', id: clientId };
      // clicking the active client again moves through that client's own testimonials
      if (cur?.kind === 'slide') {
        const at = own.findIndex((s) => s.id === cur.id);
        if (at >= 0) return { kind: 'slide', id: own[(at + 1) % own.length].id };
      }
      return { kind: 'slide', id: own[0].id };
    });
  }, []);

  return { activeSlideId, infoClientId, activeClientId, go, step, selectClient };
}

/** `children` = the intro column (rendered on the server). */
export default function TrustExperience({ children }: { children?: React.ReactNode }) {
  const { activeSlideId, infoClientId, activeClientId, go, step, selectClient } = useTrustSelection();
  const reduce = useReducedMotion();
  const [held, setHeld] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  // only advance while the section is visible
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // one timer at a time: restarts whenever the selection or pause state changes
  useEffect(() => {
    if (reduce || held || !onScreen || TRUST_SLIDES.length < 2) return;
    const t = window.setTimeout(() => step(1), TRUST_AUTOPLAY_MS);
    return () => window.clearTimeout(t);
  }, [activeSlideId, infoClientId, reduce, held, onScreen, step]);

  const infoClient = infoClientId ? TRUST_CLIENTS.find((c) => c.id === infoClientId) ?? null : null;

  return (
    <div ref={box} className="flex flex-col gap-9 max-md:gap-10">
      <div className="mx-auto grid w-full max-w-[1320px] grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)_minmax(0,1fr)] items-center gap-10 px-6 max-xl:grid-cols-2 max-xl:gap-8 max-md:grid-cols-1 max-md:gap-10 max-sm:px-4 [&>*:first-child]:max-xl:col-span-2 [&>*:first-child]:max-md:col-span-1">
        {children}
        <TrustFlowerCards />
        <div className="min-w-0">
          <TestimonialCarousel
            slides={TRUST_SLIDES}
            activeId={activeSlideId}
            infoClient={infoClient}
            onGo={go}
            onStep={step}
            onHold={setHeld}
          />
        </div>
      </div>
      <ClientLogoMarquee clients={TRUST_CLIENTS} activeClientId={activeClientId} onSelect={selectClient} reduce={reduce} />
    </div>
  );
}
