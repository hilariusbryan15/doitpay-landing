'use client';

import { useState } from 'react';
import { Sticker, Doodle } from '@/components/Stickers';

const BANKS = [
  ['bca', 'BCA'], ['bni', 'BNI'], ['mandiri', 'Mandiri'],
  ['bsi', 'BSI'], ['danamon', 'Danamon'], ['agi', 'Artha Graha'],
];
const TONES = ['lilac', 'white', 'lime', 'sky', 'white', 'lilac', 'lime', 'white', 'sky'];
// Kolom kedua mulai dari bank yang berbeda agar dua logo yang sama tidak sejajar.
const COLUMNS = [BANKS, [...BANKS.slice(3), ...BANKS.slice(0, 3)]];

export default function Banks() {
  const [paused, setPaused] = useState(false);

  return (
    <section className={`banks${paused ? ' paused' : ''}`} aria-labelledby="banks-title">
      <div className="banks-copy">
        <svg className="blob" viewBox="0 0 200 200" aria-hidden="true">
          <path d="M44 32C78 2 150 10 176 52s10 110-34 130-112 8-130-42S10 62 44 32Z" />
        </svg>
        <h2 id="banks-title">terhubung ke <em>100+ bank</em> dan e-wallet</h2>
        <p>Termasuk BCA, BNI, Mandiri, BRI, BSI, Danamon, dan CIMB Niaga.</p>
        <Doodle name="arrow" className="banks-arrow" />
        <button type="button" className="pause" onClick={() => setPaused(!paused)}>
          {paused ? 'Jalankan logo' : 'Jeda logo'}
        </button>
      </div>

      <div className="banks-cols">
        {COLUMNS.map((col, c) => (
          <div key={c} className={`banks-col col-${c}`}>
            {/* Dua salinan supaya putarannya mulus; salinan kedua disembunyikan dari pembaca layar. */}
            {[false, true].map((copy) => (
              <ul key={String(copy)} aria-hidden={copy || c === 1 || undefined}>
                {col.map(([file, name], i) => (
                  <li key={file} className={`tile tone-${TONES[(i + c * 2) % TONES.length]}`}>
                    <img src={`/assets/${file}-logo.webp`} alt={copy || c === 1 ? '' : name} />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ))}
        <Sticker name="badge" className="banks-badge" />
      </div>
    </section>
  );
}
