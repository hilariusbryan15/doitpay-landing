import { SUPPORT_EMAIL } from '@/lib/site';

// Hanya klaim yang tercantum di Syarat & Ketentuan. Sisanya menunggu konfirmasi.
const ITEMS = [
  ['PIN di setiap transaksi', 'Uangmu baru terkirim setelah kamu konfirmasi dengan PIN.'],
  ['Identitas diverifikasi', 'Kode OTP saat daftar, lalu KTP dan foto selfie sebelum bisa bertransaksi.'],
  ['Kami tidak pernah minta PIN', 'Jangan berikan PIN atau OTP ke siapa pun, termasuk yang mengaku dari Doitpay.'],
  ['Bantuan saat ada kendala', <>Hubungi tim kami di <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.</>],
];

export default function Security() {
  return (
    <section className="secure" id="keamanan" aria-labelledby="secure-title">
      <div className="secure-card" data-reveal>
        <div>
          <p className="pill">Keamanan</p>
          <h2 id="secure-title">Uangmu dijaga di setiap langkah</h2>
          <p className="todo">Menunggu konfirmasi: izin dan pengawasan Bank Indonesia, enkripsi, autentikasi dua faktor, pemantauan anti-fraud 24/7</p>
        </div>
        <dl className="checks">
          {ITEMS.map(([title, text]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
