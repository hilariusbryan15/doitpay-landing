'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import { Sticker, Doodle } from '@/components/Stickers';

const STEPS = [
  { tone: 'lime', sticker: 'phone', title: 'daftar akun', text: 'Masukkan nomor HP, verifikasi kode OTP, buat PIN, lalu verifikasi identitas dengan KTP dan foto selfie.' },
  { tone: 'sky', sticker: 'plane', title: 'kirim uang', text: 'Pilih bank tujuan, isi nomor rekening dan nominal. Cek biayanya, lalu konfirmasi dengan PIN.' },
  { tone: 'coral', sticker: 'smiley', title: 'selesai', text: 'Pantau status transaksimu di aplikasi. Waktu sampai bisa berbeda tergantung bank tujuan.' },
];

export default function Steps() {
  const root = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, InertiaPlugin);
    const mm = gsap.matchMedia(root);

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.steps .underline path', {
        strokeDashoffset: 1, duration: 1.1, stagger: 0.25, ease: 'power3.out',
        scrollTrigger: { trigger: '.steps h2', start: 'top 75%' },
      });
      gsap.utils.toArray('.step-card', root.current).forEach((card, i) => {
        gsap.from(card, {
          y: 120, rotate: i % 2 ? -14 : 14, autoAlpha: 0, duration: 1.2, ease: 'elastic.out(1, 0.6)',
          scrollTrigger: { trigger: card, start: 'top 88%' },
        });
      });
    });

    // Desktop: kartu ikut gerak kursor, lalu terlempar dan memantul kembali saat kursor pergi.
    mm.add('(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)', () => {
      const cards = gsap.utils.toArray('.step-card', root.current);
      const cleanups = cards.map((card) => {
        let last = null;
        let vx = 0;
        let vy = 0;
        const move = (e) => {
          const now = performance.now();
          if (last) {
            const dt = Math.max(now - last.t, 1) / 1000;
            vx = (e.clientX - last.x) / dt;
            vy = (e.clientY - last.y) / dt;
          }
          last = { x: e.clientX, y: e.clientY, t: now };
          const r = card.getBoundingClientRect();
          gsap.to(card, { x: (e.clientX - r.left - r.width / 2) * 0.08, y: (e.clientY - r.top - r.height / 2) * 0.08, duration: 0.4, overwrite: 'auto' });
        };
        const leave = () => {
          last = null;
          gsap.to(card, {
            inertia: {
              x: { velocity: gsap.utils.clamp(-2500, 2500, vx * 0.6), end: 0 },
              y: { velocity: gsap.utils.clamp(-2500, 2500, vy * 0.6), end: 0 },
              rotation: { velocity: gsap.utils.clamp(-400, 400, vx * 0.08), end: 0 },
              duration: { min: 0.6, max: 1.4 },
            },
            overwrite: true,
            onComplete: () => gsap.to(card, { x: 0, y: 0, rotation: 0, duration: 0.8, ease: 'elastic.out(1, 0.4)' }),
          });
          vx = vy = 0;
        };
        card.addEventListener('pointermove', move);
        card.addEventListener('pointerleave', leave);
        return () => { card.removeEventListener('pointermove', move); card.removeEventListener('pointerleave', leave); };
      });
      return () => cleanups.forEach((f) => f());
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="steps" id="cara-kerja" ref={root} aria-labelledby="steps-title">
      <div className="steps-head">
        <h2 id="steps-title">tiga langkah, <em>langsung kirim.</em></h2>
        <Doodle name="underline" className="underline draw" />
      </div>
      <ol className="steps-row">
        {STEPS.map((s, i) => (
          <li key={s.title} className={`step-card tone-${s.tone}`}>
            <span className="step-num" aria-hidden="true">{i + 1}</span>
            <Sticker name={s.sticker} className="step-sticker" />
            <h3><span className="sr-only">Langkah {i + 1}: </span>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
