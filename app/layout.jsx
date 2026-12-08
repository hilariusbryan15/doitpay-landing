import './globals.css';
import SiteHeader from '@/components/SiteHeader';
import WaitlistFooter from '@/components/WaitlistFooter';
import SiteFx from '@/components/SiteFx';
import { SITE_URL } from '@/lib/site';

const description = 'Kuota transfer antar bank gratis tiap bulan ke 100+ bank. Biaya terlihat sebelum kamu kirim.';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Doitpay - Transfer gratis ke 100+ bank', template: '%s - Doitpay' },
  description,
  openGraph: { siteName: 'Doitpay', locale: 'id_ID', type: 'website', description },
  twitter: { card: 'summary_large_image' },
};
export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#f4f2fd' };

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <a className="skip" href="#isi">Langsung ke isi</a>
        <SiteHeader />
        <main id="isi">{children}</main>
        <WaitlistFooter />
        <SiteFx />
      </body>
    </html>
  );
}
