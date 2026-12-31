'use client';
// One place for all scroll motion on the public site:
//  - Lenis smooth wheel scrolling (mouse/trackpad devices only; touch stays native) driven by one rAF loop
//  - in-page anchor links that respect the sticky-header offset
//  - scroll progress hairline + a "scrolled" flag for the header (transform/opacity only)
//  - one IntersectionObserver for quiet fade/rise reveals (see data-reveal and .rv in styles/base.css)
// Lenis keeps the real window scroll position, so the existing scroll listeners (3D journey, hero console) keep working.
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';

const PAD = () => parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
const ctl: { lenis: Lenis | null } = { lenis: null };

export default function MotionController() {
  const bar = useRef<HTMLDivElement>(null);
  const path = usePathname();

  /* ---------- smooth scroll, progress, anchors (mounted once) ---------- */
  useEffect(() => {
    const root = document.documentElement;
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    const fine = matchMedia('(hover: hover) and (pointer: fine)');
    let lenis: Lenis | null = null;
    let tick = 0;

    const paint = (y: number) => {
      const max = root.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      const s = y > 8;
      if (root.hasAttribute('data-scrolled') !== s) root.toggleAttribute('data-scrolled', s);
    };
    const onNativeScroll = () => paint(scrollY);

    const start = () => {
      if (lenis || mq.matches || !fine.matches) return;
      lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 0.95, smoothWheel: true, anchors: false });
      ctl.lenis = lenis;
      lenis.on('scroll', ({ scroll }: { scroll: number }) => paint(scroll));
      const loop = (t: number) => { lenis?.raf(t); tick = requestAnimationFrame(loop); };
      tick = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(tick);
      lenis?.destroy(); lenis = null; ctl.lenis = null;
    };
    const sync = () => { stop(); start(); };

    start();
    addEventListener('scroll', onNativeScroll, { passive: true });
    addEventListener('resize', onNativeScroll);
    paint(scrollY);
    mq.addEventListener('change', sync);
    fine.addEventListener('change', sync);

    // The mobile drawer locks the page with body overflow:hidden; pause Lenis while it is open.
    const lock = new MutationObserver(() => {
      if (!lenis) return;
      if (document.body.style.overflow === 'hidden') lenis.stop(); else lenis.start();
    });
    lock.observe(document.body, { attributes: true, attributeFilter: ['style'] });

    // In-page anchors: glide to the target, update the URL, honour scroll-padding (sticky header), move focus.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.('a[href*="#"]') as HTMLAnchorElement | null;
      if (!a || a.target === '_blank' || a.origin !== location.origin || a.pathname !== location.pathname) return;
      const id = decodeURIComponent(a.hash.slice(1));
      const el = id ? document.getElementById(id) : null;
      if (id && !el) return;
      e.preventDefault();
      history.pushState(null, '', a.hash || location.pathname + location.search);
      if (lenis) lenis.scrollTo(el ?? 0, { offset: -PAD(), duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4) });
      else scrollTo({ top: el ? el.getBoundingClientRect().top + scrollY - PAD() : 0, behavior: mq.matches ? 'auto' : 'smooth' });
      if (el) { if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); }
    };
    document.addEventListener('click', onClick);

    return () => {
      stop(); lock.disconnect();
      removeEventListener('scroll', onNativeScroll); removeEventListener('resize', onNativeScroll);
      mq.removeEventListener('change', sync); fine.removeEventListener('change', sync);
      document.removeEventListener('click', onClick);
      root.removeAttribute('data-scrolled');
    };
  }, []);

  /* ---------- reveals (re-run on every route) ---------- */
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const timers: number[] = [];
    const targets: HTMLElement[] = [];
    const skip = (el: Element) => el.closest('#journey, [data-no-reveal], header.sticky, footer');

    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => { if (!skip(el)) targets.push(el); });
    // Grouped cards: children of the standard 2–5 column grids stagger in.
    document.querySelectorAll<HTMLElement>('main .grid.gap-5').forEach((g) => {
      if (skip(g) || g.closest('[data-reveal]')) return;
      [...g.children].slice(0, 12).forEach((c, i) => {
        if (c instanceof HTMLElement && !c.hasAttribute('data-reveal')) {
          c.style.setProperty('--rv-d', `${Math.min(i, 5) * 70}ms`);
          targets.push(c);
        }
      });
    });

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target as HTMLElement;
        io.unobserve(el);
        el.classList.add('rv-in');
        // hand the element back to its own hover/transition styles once the reveal has played
        timers.push(window.setTimeout(() => { el.classList.remove('rv', 'rv-in'); el.style.removeProperty('--rv-d'); }, 1400));
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    targets.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < innerHeight * 0.92) return; // already on screen (or above): never hide it
      el.classList.add('rv');
      io.observe(el);
    });
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
      targets.forEach((el) => el.classList.remove('rv', 'rv-in'));
    };
  }, [path]);

  // After a route change, put Lenis' internal position back to the top (Next resets native scroll itself).
  useEffect(() => { if (!location.hash) ctl.lenis?.scrollTo(0, { immediate: true, force: true }); }, [path]);

  return <div ref={bar} className="scroll-progress" aria-hidden="true" />;
}
