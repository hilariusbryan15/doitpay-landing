import { WAITLIST_URL } from '@/lib/savings';

export default function SiteHeader() {
  return (
    <header className="nav">
      <a href="/" className="nav-logo"><img src="/assets/logo.png" alt="Doitpay, ke beranda" width="106" height="38" /></a>
      <nav className="nav-links" aria-label="Bagian halaman">
        <a href="/#kenapa">Kenapa Doitpay</a>
        <a href="/#cara-kerja">Cara kerja</a>
        <a href="/#keamanan">Keamanan</a>
        <a href="/#faq">FAQ</a>
      </nav>
      <a className="btn btn-small" href={WAITLIST_URL} data-cursor="daftar!">Daftar waitlist</a>
    </header>
  );
}
