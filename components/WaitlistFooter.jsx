'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WAITLIST_URL, ADMIN_FEE, rupiah } from '@/lib/savings';
import { LEGAL, BUSINESS_URL, SUPPORT_EMAIL, PHONE } from '@/lib/site';
import { Sticker } from '@/components/Stickers';

const FOOT_STICKERS = [
  ['burst', 4, -14], ['heart', 20, 10], ['coin', 36, -8], ['smiley', 55, 12], ['plane', 72, -10], ['coffee', 88, 8],
];

export default function WaitlistFooter() {
  const root = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.giant', {
        yPercent: 50, ease: 'none',
        scrollTrigger: { trigger: '.giant-wrap', start: 'top bottom', end: 'bottom bottom', scrub: 0.4 },
      });
      gsap.from('.foot-sticker', {
        scale: 0, yPercent: 80, duration: 1, stagger: 0.07, ease: 'back.out(2.2)',
        scrollTrigger: { trigger: '.giant-wrap', start: 'top 85%' },
      });
    });

    // Desktop: stiker terdorong oleh sapuan kursor yang cepat, lalu memantul kembali.
    mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const wrap = root.current.querySelector('.giant-wrap');
      const stickers = gsap.utils.toArray('.foot-sticker', wrap);
      let last = null;
      const move = (e) => {
        const now = performance.now();
        if (last) {
          const dt = Math.max(now - last.t, 1);
          const speed = Math.hypot(e.clientX - last.x, e.clientY - last.y) / dt;
          if (speed > 0.6) {
            stickers.forEach((s) => {
              const r = s.getBoundingClientRect();
              const dx = r.left + r.width / 2 - e.clientX;
              const dy = r.top + r.height / 2 - e.clientY;
              const dist = Math.hypot(dx, dy);
              if (dist < 160) {
                const push = Math.min(speed, 4) * 40 * (1 - dist / 160);
                gsap.timeline({ overwrite: true })
                  .to(s, { x: (dx / dist) * push, y: (dy / dist) * push, rotate: `+=${dx > 0 ? 20 : -20}`, duration: 0.25, ease: 'power2.out' })
                  .to(s, { x: 0, y: 0, rotate: s.dataset.rotate, duration: 1.2, ease: 'elastic.out(1, 0.35)' });
              }
            });
          }
        }
        last = { x: e.clientX, y: e.clientY, t: now };
      };
      wrap.addEventListener('pointermove', move);
      return () => wrap.removeEventListener('pointermove', move);
    });

    return () => mm.revert();
  }, []);

  return (
    <footer className="foot" ref={root}>
      <div className="join">
        <h2>masih bayar {rupiah(ADMIN_FEE)} <em>tiap transfer?</em></h2>
        <p>Gabung waitlist dan jadi yang pertama mencoba Doitpay.</p>
        <a className="btn btn-lime btn-big" href={WAITLIST_URL} data-cursor="daftar!">Daftar waitlist</a>
      </div>

      <div className="foot-cols">
        <div>
          <p className="pill">legal</p>
          <nav aria-label="Informasi">
            {LEGAL.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
            <a href={BUSINESS_URL}>Untuk bisnis</a>
          </nav>
        </div>
        <div>
          <p className="pill">kontak</p>
          <a className="foot-big" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
          <a className="foot-big" href={PHONE.href}>{PHONE.label}</a>
        </div>
        <div>
          <p className="pill">kantor</p>
          <address>
            PT Indoraya Sehati Remittance<br />
            Ruko Grand Niaga Mas Blok B No. 105, Jl. Orchard Boulevard, Batam Center, Belian, Batam Kota, Batam, Kepulauan Riau 29431
          </address>
        </div>
      </div>

      <div className="giant-wrap">
        <img className="giant" src="/assets/logo_white.png" alt="Doitpay" width="532" height="192" />
        {FOOT_STICKERS.map(([name, left, rot]) => (
          <span key={name} className="foot-sticker" data-rotate={rot} style={{ left: `${left}%`, transform: `rotate(${rot}deg)` }}>
            <Sticker name={name} />
          </span>
        ))}
        <p className="copy">© 2026 Doitpay</p>
      </div>
    </footer>
  );
}
