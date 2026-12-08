'use client';

import { useState } from 'react';
import { savings, rupiah, FREE_QUOTA, ADMIN_FEE } from '@/lib/savings';

export default function Savings() {
  const [transfers, setTransfers] = useState(5);
  const { free, paid, month, year } = savings(transfers);

  return (
    <section className="save" aria-labelledby="save-title">
      <div className="save-card" data-reveal>
        <div className="save-copy">
          <p className="pill">Simulasi hemat</p>
          <h2 id="save-title">Biaya adminmu bisa jadi kopi</h2>
          <p>Anggap satu transfer antar bank kena {rupiah(ADMIN_FEE)}, kurang lebih seharga secangkir kopi.</p>
          <label htmlFor="transfers">Berapa kali kamu transfer dalam sebulan?</label>
          <div className="slider">
            <input id="transfers" type="range" min="1" max="50" value={transfers}
              onChange={(e) => setTransfers(Number(e.target.value))} />
            <output htmlFor="transfers">{transfers}×</output>
          </div>
        </div>

        <div className="save-result">
          <ul className="cups" aria-label={`${free} cangkir kopi per bulan`}>
            {Array.from({ length: FREE_QUOTA }, (_, i) => (
              <li key={i} className={i < free ? 'full' : ''}>
                <svg viewBox="0 0 40 40" aria-hidden="true">
                  <path className="mug" d="M7 14h22v13a8 8 0 0 1-8 8h-6a8 8 0 0 1-8-8z" />
                  <path className="handle" d="M29 18h2a5 5 0 0 1 0 10h-2" />
                </svg>
              </li>
            ))}
          </ul>
          <div aria-live="polite">
            <p className="muted">Hemat per bulan</p>
            <p className="total">{rupiah(month)}</p>
            <p>atau <b>{rupiah(year)}</b> setahun</p>
            {paid > 0 && <p className="over">{paid} transfer di luar kuota tetap kena biaya, yang tampil sebelum kamu kirim.</p>}
          </div>
          <p className="todo">Angka contoh: kuota {FREE_QUOTA}× per bulan. Kuota final belum ditetapkan.</p>
        </div>
      </div>
    </section>
  );
}
