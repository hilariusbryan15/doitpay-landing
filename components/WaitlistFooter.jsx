import { WAITLIST_URL, ADMIN_FEE, rupiah } from '@/lib/savings';
import { LEGAL, BUSINESS_URL, SUPPORT_EMAIL, PHONE } from '@/lib/site';

const PRODUCT = [['/#kenapa', 'Kenapa Doitpay'], ['/#cara-kerja', 'Cara kerja'], ['/#keamanan', 'Keamanan'], ['/#faq', 'FAQ']];

export default function WaitlistFooter() {
  return (
    <>
      <section className="cta" aria-labelledby="cta-title">
        <div className="cta-inner">
          <h2 id="cta-title">Masih bayar {rupiah(ADMIN_FEE)} tiap transfer?</h2>
          <p>Gabung waitlist dan jadi yang pertama mencoba Doitpay.</p>
          <a className="btn btn-lilac" href={WAITLIST_URL}>Daftar waitlist</a>
        </div>
      </section>

      <footer className="foot">
        <div className="foot-top">
          <div className="foot-brand">
            <img src="/assets/logo.png" alt="Doitpay" width="106" height="38" />
            <p>Transfer antar bank dan terima pembayaran dari satu aplikasi.</p>
          </div>
          <nav aria-label="Produk">
            <h2>Produk</h2>
            {PRODUCT.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
            <a href={BUSINESS_URL}>Untuk bisnis</a>
          </nav>
          <nav aria-label="Legal">
            <h2>Legal</h2>
            {LEGAL.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <div>
            <h2>Kontak</h2>
            <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
            <a href={PHONE.href}>{PHONE.label}</a>
            <address>Ruko Grand Niaga Mas Blok B No. 105, Jl. Orchard Boulevard, Batam Center, Belian, Batam Kota, Batam, Kepulauan Riau 29431</address>
          </div>
        </div>
        <div className="foot-bottom">
          <p>© 2026 Doitpay</p>
          <p>PT Indoraya Sehati Remittance</p>
        </div>
      </footer>
    </>
  );
}
