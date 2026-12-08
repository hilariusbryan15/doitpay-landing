'use client';

import { useState } from 'react';
import { savings, rupiah, FREE_QUOTA, ADMIN_FEE, WAITLIST_URL } from '@/lib/savings';
import { Sticker } from '@/components/Stickers';

export default function Savings() {
  const [transfers, setTransfers] = useState(5);
  const { free, paid, month, year } = savings(transfers);

  return (
    <section className="save" aria-labelledby="save-title">
      <div className="save-panel">
        <div className="save-copy">
          <h2 id="save-title">biaya adminmu bisa jadi <em>kopi.</em></h2>
          <p>Anggap satu transfer antar bank kena {rupiah(ADMIN_FEE)}, seharga secangkir kopi.</p>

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
              <li key={i} className={i < free ? 'full' : ''}><Sticker name="coffee" /></li>
            ))}
          </ul>
          <div aria-live="polite">
            <p className="total">{rupiah(month)}</p>
            <p>hemat per bulan, atau <b>{rupiah(year)}</b> setahun.</p>
            {paid > 0 && <p className="over">{paid} transfer di luar kuota tetap kena biaya, yang tampil sebelum kamu kirim.</p>}
          </div>
          <p className="todo">Angka contoh: kuota {FREE_QUOTA}× per bulan. Kuota final belum ditetapkan.</p>
          <a className="btn" href={WAITLIST_URL} data-cursor="daftar!">Daftar waitlist</a>
        </div>
      </div>
    </section>
  );
}
