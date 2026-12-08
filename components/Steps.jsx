const STEPS = [
  {
    title: 'Daftar akun',
    text: 'Masukkan nomor HP, verifikasi kode OTP, buat PIN, lalu verifikasi identitas dengan KTP dan foto selfie.',
    screen: (
      <>
        <p className="ph-title">Masukkan kode OTP</p>
        <div className="otp">{['4', '8', '2', '9', '', ''].map((d, i) => <span key={i} className={d ? '' : 'empty'}>{d}</span>)}</div>
        <p className="ph-muted">Dikirim ke 0812••••3456</p>
      </>
    ),
  },
  {
    title: 'Kirim uang',
    text: 'Pilih bank tujuan, isi nomor rekening dan nominal. Cek biayanya, lalu konfirmasi dengan PIN.',
    screen: (
      <>
        <p className="ph-title">Konfirmasi</p>
        <div className="ph-row"><span>Ke</span><b>BNI ••7890</b></div>
        <div className="ph-row"><span>Nominal</span><b>Rp100.000</b></div>
        <div className="ph-row"><span>Biaya</span><b className="good">Rp0</b></div>
        <div className="pin">{[1, 2, 3, 4, 5, 6].map((i) => <span key={i} className={i < 5 ? 'on' : ''} />)}</div>
      </>
    ),
  },
  {
    title: 'Selesai',
    text: 'Pantau status transaksimu di aplikasi. Waktu sampai bisa berbeda tergantung bank tujuan.',
    screen: (
      <>
        <svg className="ph-check" viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" /><path d="M14 25l7 7 13-15" /></svg>
        <p className="ph-title center">Transfer berhasil</p>
        <p className="ph-big">Rp100.000</p>
        <p className="ph-muted center">ke BNI ••7890</p>
      </>
    ),
  },
];

export default function Steps() {
  return (
    <section className="steps" id="cara-kerja" aria-labelledby="steps-title">
      <div className="split-head" data-reveal>
        <div>
          <p className="pill">Cara kerja</p>
          <h2 id="steps-title">Tiga langkah sampai uangmu terkirim</h2>
        </div>
        <p>Daftar sekali dengan nomor HP dan KTP. Setelah itu, setiap transfer cukup beberapa ketukan.</p>
      </div>
      <ol className="steps-row">
        {STEPS.map((s, i) => (
          <li key={s.title} className="step" data-reveal>
            <div className="phone" aria-hidden="true"><div className="phone-screen">{s.screen}</div></div>
            <p className="step-n">Langkah {i + 1}</p>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
