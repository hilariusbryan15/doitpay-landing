'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sticker, Doodle } from '@/components/Stickers';

const CARDS = [
  { tone: 'blue', sticker: 'burst', title: 'kuota transfer gratis', items: ['Ke 100+ bank dan e-wallet', 'Kuota baru tiap bulan', 'Tanpa biaya admin selama kuota ada'] },
  { tone: 'lime', sticker: 'coin', title: 'biaya & status jelas', items: ['Biaya tampil sebelum kirim', 'Status transaksi secara langsung', 'Riwayat transaksi di aplikasi'] },
  { tone: 'violet', sticker: 'qr', title: 'terima lewat QRIS', items: ['Dari bank dan e-wallet yang mendukung QRIS', 'Masuk ke saldo Doitpay'] },
  { tone: 'lilac', sticker: 'phone', title: 'top-up saldo', items: ['Isi saldo lewat metode pembayaran yang tersedia di aplikasi'] },
  { tone: 'coral', sticker: 'heart', title: 'pribadi & usaha', items: ['Kirim ke keluarga dan teman', 'Bayar supplier', 'Terima bayaran dari klien'] },
];
const TILT = [4, -5, 5, -8, 5];

export default function Why() {
  const root = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.why .underline path', {
        strokeDashoffset: 1, duration: 1.1, stagger: 0.25, ease: 'power3.out',
        scrollTrigger: { trigger: '.why h2', start: 'top 75%' },
      });
    });

    // Desktop: kartu menyebar saat disorot, kartu yang disorot membesar (pegas elastis).
    mm.add('(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)', () => {
      const cards = gsap.utils.toArray('.why-card', root.current);
      const spread = (active) => cards.forEach((c, i) => {
        const d = active === null ? 0 : i - active;
        gsap.to(c, {
          x: d === 0 ? 0 : Math.sign(d) * (130 - Math.min(Math.abs(d), 3) * 25),
          rotate: active === i ? 0 : TILT[i], scale: active === i ? 1.08 : 1,
          duration: 1.1, ease: 'elastic.out(1, 0.5)', overwrite: true,
        });
      });
      const handlers = cards.map((c, i) => {
        const on = () => spread(i);
        c.addEventListener('pointerenter', on);
        c.addEventListener('focusin', on);
        return on;
      });
      const deck = root.current.querySelector('.why-deck');
      const off = () => spread(null);
      deck.addEventListener('pointerleave', off);
      deck.addEventListener('focusout', off);

      gsap.from(cards, {
        y: 160, rotate: (i) => TILT[i] * 3, autoAlpha: 0, stagger: 0.08, duration: 1.2, ease: 'elastic.out(1, 0.6)',
        scrollTrigger: { trigger: deck, start: 'top 80%' },
      });
      return () => {
        cards.forEach((c, i) => { c.removeEventListener('pointerenter', handlers[i]); c.removeEventListener('focusin', handlers[i]); });
        deck.removeEventListener('pointerleave', off);
        deck.removeEventListener('focusout', off);
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="why" id="kenapa" ref={root} aria-labelledby="why-title">
      <div className="why-head">
        <h2 id="why-title">kenapa pakai <em>doitpay?</em></h2>
        <Doodle name="underline" className="underline draw" />
      </div>
      <ul className="why-deck">
        {CARDS.map((card, i) => (
          <li key={card.title} className={`why-card tone-${card.tone}`} style={{ '--i': i, '--tilt': `${TILT[i]}deg` }}>
            <Sticker name={card.sticker} className="card-sticker" />
            <h3>{card.title}</h3>
            <Doodle name="squiggle" className="card-line" />
            <ul>
              {card.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
