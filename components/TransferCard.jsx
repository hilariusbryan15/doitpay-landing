'use client';

import { useState } from 'react';
import { FREE_QUOTA, ADMIN_FEE, rupiah } from '@/lib/savings';

const BANKS = [
  ['bca', 'BCA'], ['bni', 'BNI'], ['mandiri', 'Mandiri'], ['bsi', 'BSI'], ['danamon', 'Danamon'],
];
const QUICK = [50000, 100000, 250000, 500000];
const MIN = 10000;

// Simulasi tampilan aplikasi: tidak ada uang yang dikirim.
export default function TransferCard() {
  const [bank, setBank] = useState('bca');
  const [amount, setAmount] = useState(250000);
  const [left, setLeft] = useState(FREE_QUOTA - 1);
  const [state, setState] = useState('form'); // form | sending | done
  const [sent, setSent] = useState(null);

  const fee = left > 0 ? 0 : ADMIN_FEE;
  const valid = amount >= MIN;
  const bankName = BANKS.find(([id]) => id === bank)[1];

  function send(e) {
    e.preventDefault();
    if (!valid || state !== 'form') return;
    setState('sending');
    setTimeout(() => {
      setSent({ amount, fee, bankName });
      setLeft((n) => Math.max(n - 1, 0));
      setState('done');
    }, 900);
  }

  return (
    <div className="tcard-wrap">
      <div className="tcard" aria-label="Simulasi transfer di aplikasi Doitpay" role="group">
        <div className="tcard-top">
          <p className="tcard-title">Kirim uang</p>
          <p className={`quota${left === 0 ? ' empty' : ''}`}>Kuota gratis: {left} dari {FREE_QUOTA}</p>
        </div>

        {state !== 'done' ? (
          <form onSubmit={send}>
            <fieldset className="banks-pick">
              <legend>Bank tujuan</legend>
              {BANKS.map(([id, name]) => (
                <label key={id} className={bank === id ? 'on' : ''}>
                  <input type="radio" name="bank" value={id} checked={bank === id} onChange={() => setBank(id)} />
                  <img src={`/assets/${id}-logo.webp`} alt={name} />
                </label>
              ))}
            </fieldset>

            <label className="field" htmlFor="tc-amount">
              <span>Nominal</span>
              <span className="amount">
                <span aria-hidden="true">Rp</span>
                <input id="tc-amount" inputMode="numeric" autoComplete="off"
                  value={amount ? amount.toLocaleString('id-ID') : ''}
                  onChange={(e) => setAmount(Number(e.target.value.replace(/\D/g, '').slice(0, 9)) || 0)} />
              </span>
            </label>
            <div className="chips">
              {QUICK.map((v) => (
                <button key={v} type="button" className={amount === v ? 'on' : ''} onClick={() => setAmount(v)}>
                  {v >= 1000000 ? `${v / 1000000}jt` : `${v / 1000}rb`}
                </button>
              ))}
            </div>

            <dl className="rows">
              <div><dt>Biaya admin</dt><dd>{fee === 0 ? <><s>{rupiah(ADMIN_FEE)}</s> <b>Rp0</b></> : rupiah(fee)}</dd></div>
              <div className="total"><dt>Total</dt><dd>{rupiah(amount + fee)}</dd></div>
            </dl>
            {!valid && <p className="err">Minimal transfer {rupiah(MIN)}.</p>}
            {fee > 0 && <p className="hint">Kuota gratis habis. Biaya tampil sebelum kamu kirim.</p>}

            <button className="btn btn-block" type="submit" disabled={!valid || state === 'sending'}>
              {state === 'sending' ? 'Mengirim…' : `Kirim ${rupiah(amount + fee)}`}
            </button>
          </form>
        ) : (
          <div className="done" aria-live="polite">
            <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" /><path d="M14 25l7 7 13-15" /></svg>
            <p className="done-title">Transfer berhasil</p>
            <p className="done-amount">{rupiah(sent.amount)}</p>
            <p>ke {sent.bankName}, biaya admin {sent.fee ? rupiah(sent.fee) : 'Rp0'}</p>
            <button className="btn btn-ghost btn-block" type="button" onClick={() => setState('form')}>Kirim lagi</button>
          </div>
        )}
        <p className="sim">Simulasi tampilan aplikasi. Angka kuota masih contoh.</p>
      </div>

      {state === 'done' && (
        <div className="toast" role="status">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
          <p><b>Uang diterima</b><span>+{rupiah(sent.amount)} masuk ke {sent.bankName}</span></p>
        </div>
      )}
    </div>
  );
}
