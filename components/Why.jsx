import { FREE_QUOTA } from '@/lib/savings';

// Potongan kecil tampilan aplikasi untuk tiap fitur. Angka adalah contoh.
const used = Math.round(FREE_QUOTA * 0.3);

export default function Why() {
  return (
    <section className="why grid-bg" id="kenapa" aria-labelledby="why-title">
      <div className="split-head" data-reveal>
        <div>
          <p className="pill">Kenapa Doitpay</p>
          <h2 id="why-title">Satu aplikasi untuk kirim dan terima uang</h2>
        </div>
        <p>Transfer antar bank, terima pembayaran QRIS, dan isi saldo dari satu tempat. Semua biaya terlihat sebelum kamu konfirmasi.</p>
      </div>

      <div className="bento">
        <article className="cell wide" data-reveal>
          <div className="cell-text">
            <h3>Kuota transfer gratis</h3>
            <p>Kirim ke 100+ bank dan e-wallet tanpa biaya admin selama kuota bulananmu masih ada.</p>
          </div>
          <div className="ui ui-quota" aria-hidden="true">
            <div className="ui-row"><span>Kuota gratis bulan ini</span><b>{FREE_QUOTA - used} tersisa</b></div>
            <div className="meter"><span style={{ width: `${(used / FREE_QUOTA) * 100}%` }} /></div>
            <div className="ui-row muted"><span>{used} dari {FREE_QUOTA} terpakai</span><span>Biaya admin Rp0</span></div>
          </div>
        </article>

        <article className="cell" data-reveal>
          <div className="cell-text">
            <h3>Biaya jelas di depan</h3>
            <p>Lihat rincian biaya sebelum kamu kirim.</p>
          </div>
          <div className="ui ui-receipt" aria-hidden="true">
            <div className="ui-row"><span>Nominal</span><span>Rp250.000</span></div>
            <div className="ui-row"><span>Biaya admin</span><span className="good">Rp0</span></div>
            <div className="ui-row strong"><span>Total</span><span>Rp250.000</span></div>
          </div>
        </article>

        <article className="cell" data-reveal>
          <div className="cell-text">
            <h3>Status secara langsung</h3>
            <p>Pantau setiap transaksi sampai selesai.</p>
          </div>
          <ol className="ui ui-status" aria-hidden="true">
            <li className="ok">Diproses</li>
            <li className="ok">Dikirim ke bank tujuan</li>
            <li className="ok">Berhasil</li>
          </ol>
        </article>

        <article className="cell" data-reveal>
          <div className="cell-text">
            <h3>Terima lewat QRIS</h3>
            <p>Bayaran dari bank dan e-wallet yang mendukung QRIS masuk ke saldo Doitpay.</p>
          </div>
          <div className="ui ui-qris" aria-hidden="true">
            <svg viewBox="0 0 64 64" className="qr">
              {[[4, 4], [40, 4], [4, 40]].map(([x, y]) => (
                <g key={`${x}${y}`}><rect x={x} y={y} width="20" height="20" rx="4" /><rect x={x + 6} y={y + 6} width="8" height="8" rx="1.5" className="fill" /></g>
              ))}
              {[[30, 6], [30, 18], [42, 30], [54, 42], [30, 30], [42, 54], [54, 54], [6, 30], [18, 30]].map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="6" height="6" rx="1" className="fill" />)}
            </svg>
            <div><span className="muted">Pembayaran masuk</span><b className="good">+Rp75.000</b></div>
          </div>
        </article>

        <article className="cell" data-reveal>
          <div className="cell-text">
            <h3>Top-up saldo</h3>
            <p>Isi saldo lewat metode pembayaran yang tersedia di aplikasi.</p>
          </div>
          <div className="ui ui-balance" aria-hidden="true">
            <span className="muted">Saldo Doitpay</span>
            <b>Rp1.250.000</b>
            <span className="mini-btn">+ Top-up</span>
          </div>
        </article>
      </div>
    </section>
  );
}
