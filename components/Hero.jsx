'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { WAITLIST_URL } from '@/lib/savings';
import { Sticker, Doodle } from '@/components/Stickers';

export default function Hero() {
  const root = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);
    const mm = gsap.matchMedia(root);

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Satu momen pembuka: judul naik, lingkaran tergambar, stiker meletup.
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.hero-title .w', { yPercent: 70, rotate: 6, autoAlpha: 0, duration: 0.9, stagger: 0.08 })
        .from('.hero .loop path', { strokeDashoffset: 1, duration: 0.9, ease: 'power2.inOut' }, '-=0.3')
        .from('.hero-burst', { scale: 0, rotate: -120, duration: 1.2, ease: 'elastic.out(1, 0.45)' }, '-=0.6')
        .from('.hero-sub, .hero-cta', { y: 20, autoAlpha: 0, duration: 0.6, stagger: 0.08 }, '-=0.9');

      gsap.to('.hero-burst', { rotate: 360, duration: 24, repeat: -1, ease: 'none' });

      // Scroll: pesawat kertas terbang dari pengirim ke penerima.
      gsap.timeline({
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true },
      })
        .from('.hero .arrow path', { strokeDashoffset: 1, duration: 1, ease: 'none' }, 0)
        .to('.hero-plane', {
          duration: 1, ease: 'none',
          motionPath: { path: '#hero-path', align: '#hero-path', alignOrigin: [0.5, 0.5], autoRotate: 20 },
        }, 0)
        .from('.note-send', { y: 30, rotate: -12, autoAlpha: 0, duration: 0.15, ease: 'back.out(2)' }, 0.02)
        .from('.note-receive', { y: 30, rotate: 12, autoAlpha: 0, duration: 0.15, ease: 'back.out(2)' }, 0.85)
        .to('.hero-photos', { scale: 0.94, duration: 0.3 }, 1);
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero-sticky">
        <div className="hero-panel">
          <div className="hero-photos">
            <figure>
              <img src="/assets/hero1.webp" alt="Pengirim memegang ponsel" />
              <figcaption className="note note-send"><b>Transfer berhasil</b><span>−Rp20.000</span></figcaption>
            </figure>
            <figure>
              <img src="/assets/hero2.webp" alt="Penerima tersenyum melihat ponsel" />
              <figcaption className="note note-receive"><b>Uang diterima</b><span className="in">+Rp20.000</span></figcaption>
            </figure>
          </div>
          <Doodle name="arrow" className="arrow draw" id="hero-path" />
          <Sticker name="plane" className="hero-plane" />

          <div className="hero-copy">
            <h1 className="hero-title">
              <span className="line"><span className="w">transfer</span> <span className="w"><em>gratis</em></span> <span className="w">ke</span></span>{' '}
              <span className="line">
                <span className="w circled">
                  100+ bank
                  <svg className="loop" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">
                    <path pathLength="1" d="M262 20C214 4 96 2 42 20C-6 36 2 76 66 89C142 104 262 92 290 63C312 38 262 12 150 12" />
                  </svg>
                </span>
              </span>
            </h1>
            <div className="hero-side">
              <p className="hero-sub">Kuota transfer gratis tiap bulan ke bank dan e-wallet. Biayanya selalu terlihat sebelum kamu kirim.</p>
              <a className="btn btn-lime hero-cta" href={WAITLIST_URL} data-cursor="daftar!">Daftar waitlist</a>
            </div>
          </div>
          <Sticker name="burst" className="hero-burst" />
        </div>
      </div>
    </section>
  );
}
