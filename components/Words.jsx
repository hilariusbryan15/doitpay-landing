'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sticker, Doodle } from '@/components/Stickers';

// Kalimat raksasa yang bergeser ke samping saat di-scroll; huruf dan stiker memantul masuk.
const PARTS = [
  { text: 'kirim' }, { sticker: 'plane' }, { text: 'uang ke' }, { sticker: 'bank' },
  { text: 'mana aja,' }, { sticker: 'heart' }, { text: 'kapan aja.' }, { sticker: 'smiley' },
];

export default function Words() {
  const root = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const track = root.current.querySelector('.words-track');
      const distance = () => track.scrollWidth - window.innerWidth * 0.6;

      const slide = gsap.fromTo(track, { x: () => window.innerWidth * 0.9 }, {
        x: () => -distance(), ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${distance() * 1.1}`, pin: '.words-pin', scrub: 0.5, invalidateOnRefresh: true },
      });

      gsap.utils.toArray('.words-track .ch, .words-track .sticker', root.current).forEach((el) => {
        const sticker = el.classList.contains('sticker');
        gsap.from(el, {
          yPercent: gsap.utils.random(-140, 140) * (sticker ? 1.4 : 1),
          rotate: gsap.utils.random(-40, 40),
          scale: sticker ? 0 : 1,
          duration: sticker ? 1.4 : 1.1,
          ease: 'elastic.out(1, 0.4)',
          scrollTrigger: { trigger: el, containerAnimation: slide, start: 'left 92%', toggleActions: 'play none none reverse' },
        });
      });

      gsap.from('.words .curl path', {
        strokeDashoffset: 1, ease: 'none',
        scrollTrigger: { trigger: '.words .curl', containerAnimation: slide, start: 'left 90%', end: 'right 40%', scrub: true },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="words" ref={root} aria-label="Kirim uang ke mana aja, kapan aja">
      <div className="words-pin">
        <p className="words-track" aria-hidden="true">
          {PARTS.map((p, i) =>
            p.sticker ? <Sticker key={i} name={p.sticker} className="words-sticker" /> : (
              <span key={i} className="word">
                {[...p.text].map((c, j) => <span key={j} className="ch">{c === ' ' ? ' ' : c}</span>)}
              </span>
            ),
          )}
          <Doodle name="curl" className="curl draw" />
        </p>
        <p className="words-note">Satu aplikasi untuk kirim ke 100+ bank dan e-wallet, terima pembayaran QRIS, dan isi saldo.</p>
      </div>
    </section>
  );
}
