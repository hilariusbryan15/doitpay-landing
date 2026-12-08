'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const SCRIBBLE = 'M-40 120 C200 -40 380 260 160 300 S-20 520 300 460 S760 80 820 300 S420 640 220 760 S520 980 860 700 S1100 400 1040 980';
const COLORS = ['var(--blue)', 'var(--violet)', 'var(--lime)', 'var(--coral)'];

// Efek desktop: gelembung kursor, transisi coretan saat logo diklik, dan judul tab.
export default function SiteFx() {
  const bubble = useRef(null);
  const scribble = useRef(null);

  useEffect(() => {
    const title = document.title;
    const onVis = () => { document.title = document.hidden ? 'Psst, transfer gratis nih 👋' : title; };
    document.addEventListener('visibilitychange', onVis);

    const mm = gsap.matchMedia();

    mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const el = bubble.current;
      const label = el.querySelector('span');
      const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3' });
      gsap.set(el, { scale: 0, autoAlpha: 0 });

      const move = (e) => { xTo(e.clientX); yTo(e.clientY); };
      const over = (e) => {
        const t = e.target.closest('a, button, summary, input[type=range], [data-cursor]');
        if (!t) return;
        label.textContent = t.dataset.cursor || (t.matches('input') ? 'geser' : t.matches('summary') ? 'buka' : 'klik');
        gsap.to(el, { scale: 1, autoAlpha: 1, rotate: 0, duration: 1.1, ease: 'elastic.out(1, 0.45)', overwrite: true });
      };
      const out = (e) => {
        const t = e.target.closest('a, button, summary, input[type=range], [data-cursor]');
        if (t && !t.contains(e.relatedTarget)) gsap.to(el, { scale: 0, autoAlpha: 0, rotate: -30, duration: 0.25, ease: 'sine.inOut', overwrite: true });
      };
      window.addEventListener('pointermove', move);
      document.addEventListener('pointerover', over);
      document.addEventListener('pointerout', out);
      return () => {
        window.removeEventListener('pointermove', move);
        document.removeEventListener('pointerover', over);
        document.removeEventListener('pointerout', out);
      };
    });

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const svg = scribble.current;
      const path = svg.querySelector('path');
      const logo = document.querySelector('.nav-logo');
      const click = (e) => {
        if (location.pathname !== '/') return;
        e.preventDefault();
        if (gsap.isTweening(path)) return;
        path.style.stroke = COLORS[Math.floor(Math.random() * COLORS.length)];
        gsap.timeline()
          .set(svg, { autoAlpha: 1 })
          .fromTo(path, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.7, ease: 'power2.in' })
          .to(logo, { rotate: 8, duration: 0.08, repeat: 5, yoyo: true, ease: 'steps(1)' }, 0)
          .add(() => { window.scrollTo({ top: 0, behavior: 'instant' }); history.replaceState(null, '', '/'); })
          .to(path, { strokeDashoffset: -1, duration: 0.7, ease: 'power2.out', delay: 0.1 })
          .set(svg, { autoAlpha: 0 })
          .set(logo, { rotate: 0 });
      };
      logo?.addEventListener('click', click);
      return () => logo?.removeEventListener('click', click);
    });

    return () => { mm.revert(); document.removeEventListener('visibilitychange', onVis); };
  }, []);

  return (
    <>
      <div className="cursor-bubble" ref={bubble} aria-hidden="true"><span>klik</span></div>
      <svg className="scribble" ref={scribble} viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
        <path d={SCRIBBLE} pathLength="1" />
      </svg>
    </>
  );
}
