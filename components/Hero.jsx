import { WAITLIST_URL } from '@/lib/savings';
import TransferCard from '@/components/TransferCard';

const POINTS = ['Kuota transfer gratis tiap bulan', 'Ke 100+ bank dan e-wallet', 'Biaya terlihat sebelum kirim'];

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="pill pill-on-blue">Segera hadir di Android dan iOS</p>
          <h1>
            Transfer gratis ke{' '}
            <span className="circled">
              100+ bank
              <svg className="loop" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">
                <path pathLength="1" d="M262 20C214 4 96 2 42 20C-6 36 2 76 66 89C142 104 262 92 290 63C312 38 262 12 150 12" />
              </svg>
            </span>
          </h1>
          <p className="hero-sub">Kirim uang ke rekening bank dan e-wallet mana pun tanpa biaya admin selama kuota bulananmu masih ada.</p>
          <div className="hero-actions">
            <a className="btn btn-lilac" href={WAITLIST_URL}>Daftar waitlist</a>
            <a className="link-on-blue" href="#cara-kerja">Lihat cara kerja</a>
          </div>
          <ul className="checks on-blue">
            {POINTS.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </div>
        <TransferCard />
      </div>
    </section>
  );
}
