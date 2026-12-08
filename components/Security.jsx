import { SUPPORT_EMAIL } from '@/lib/site';
import { Sticker } from '@/components/Stickers';

// Hanya klaim yang tercantum di Syarat & Ketentuan. Sisanya menunggu konfirmasi.
const ITEMS = [
  ['PIN di setiap transaksi', 'Uangmu baru terkirim setelah kamu konfirmasi dengan PIN.'],
  ['Identitas diverifikasi', 'Kode OTP saat daftar, lalu KTP dan foto selfie sebelum bisa bertransaksi.'],
  ['Kami tidak pernah minta PIN', 'Jangan berikan PIN atau OTP ke siapa pun, termasuk yang mengaku dari Doitpay.'],
  ['Ada kendala?', <>Hubungi tim kami di <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.</>],
];

export default function Security() {
  return (
    <section className="secure" id="keamanan" aria-labelledby="secure-title">
      <div className="secure-head">
        <Sticker name="shield" className="secure-sticker" />
        <h2 id="secure-title">uangmu dijaga di <em>setiap langkah.</em></h2>
      </div>
      <dl>
        {ITEMS.map(([title, text]) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
      <p className="todo">Menunggu konfirmasi: izin dan pengawasan Bank Indonesia, enkripsi, autentikasi dua faktor, pemantauan anti-fraud 24/7</p>
    </section>
  );
}
