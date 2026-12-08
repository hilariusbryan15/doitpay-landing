const FAQ = [
  ['Apa itu Doitpay?', 'Aplikasi pembayaran digital untuk transfer antar bank, menerima pembayaran QRIS, dan top-up saldo.'],
  ['Apakah transfernya benar-benar gratis?', 'Gratis selama kuota bulananmu masih ada. Jumlah kuota dan nilai maksimum per transaksi tampil di aplikasi dan bisa berubah dengan pemberitahuan. Di luar kuota, biayanya tampil sebelum kamu kirim.'],
  ['Bank apa saja yang didukung?', 'Lebih dari 100 bank dan e-wallet, termasuk BCA, BNI, Mandiri, BRI, BSI, Danamon, dan CIMB Niaga.'],
  ['Siapa yang bisa daftar?', 'Warga negara Indonesia berusia minimal 18 tahun dengan nomor HP Indonesia aktif atas nama sendiri.'],
  ['Apakah perlu verifikasi identitas (KYC)?', 'Ya. Siapkan KTP dan foto selfie. Kamu bisa bertransaksi setelah verifikasimu disetujui.'],
];

export default function Faq() {
  return (
    <section className="faq" id="faq" aria-labelledby="faq-title">
      <div data-reveal>
        <p className="pill">FAQ</p>
        <h2 id="faq-title">Pertanyaan umum</h2>
      </div>
      <div className="faq-list" data-reveal>
        {FAQ.map(([q, a]) => (
          <details key={q} name="faq">
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
