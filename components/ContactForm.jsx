'use client';

import { useState } from 'react';
import { SUPPORT_EMAIL } from '@/lib/site';

// Sama seperti situs lama: form membuka aplikasi email pengunjung dengan pesan yang sudah terisi.
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = data.get('name').trim();
    const subject = `Pesan dari ${name} (via Doitpay Kontak)`;
    const body = `Nama: ${name}\nNomor telepon: ${data.get('phone').trim()}\n\nPesan:\n${data.get('message').trim()}`;
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <h2>Kirim pesan</h2>
      <label htmlFor="name">Nama lengkap</label>
      <input id="name" name="name" autoComplete="name" required />
      <label htmlFor="phone">Nomor telepon <span>(opsional)</span></label>
      <input id="phone" name="phone" type="tel" autoComplete="tel" />
      <label htmlFor="message">Pesan</label>
      <textarea id="message" name="message" rows="6" required />
      <button className="btn" type="submit">Buka di aplikasi email</button>
      <p className="form-note" aria-live="polite">
        {sent ? 'Pesanmu sudah disiapkan di aplikasi email. Tekan kirim di sana.' : 'Pesanmu akan disiapkan di aplikasi email di perangkatmu.'}
      </p>
    </form>
  );
}
