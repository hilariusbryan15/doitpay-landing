import ContactForm from '@/components/ContactForm';
import { SUPPORT_EMAIL, PHONE } from '@/lib/site';

export const metadata = { title: 'Kontak', alternates: { canonical: '/kontak/' } };

export default function Page() {
  return (
    <div className="contact">
      <div className="contact-info">
        <h1>Hubungi kami</h1>
        <p>Ada pertanyaan, masukan, atau kendala transaksi? Tulis ke kami atau telepon.</p>
        <dl>
          <div>
            <dt>Email</dt>
            <dd><a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a></dd>
          </div>
          <div>
            <dt>Telepon, 24 jam</dt>
            <dd><a href={PHONE.href}>{PHONE.label}</a></dd>
          </div>
        </dl>
        <address>
          PT Indoraya Sehati Remittance<br />
          Ruko Grand Niaga Mas Blok B No. 105, Jl. Orchard Boulevard, Batam Center, Belian, Batam Kota, Batam, Kepulauan Riau 29431
        </address>
      </div>
      <ContactForm />
    </div>
  );
}
