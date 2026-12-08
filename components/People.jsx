export default function People() {
  return (
    <section className="people" aria-labelledby="people-title">
      <div className="split-head" data-reveal>
        <div>
          <p className="pill">Untuk siapa</p>
          <h2 id="people-title">Untuk kebutuhan pribadi dan usaha</h2>
        </div>
        <p>Dari kirim uang ke keluarga sampai bayar supplier dan terima bayaran dari klien.</p>
      </div>
      <div className="people-row">
        <figure data-reveal>
          <div className="photo">
            <img src="/assets/hero1.webp" alt="Pria tersenyum melihat ponsel" loading="lazy" />
            <div className="float-ui" aria-hidden="true">
              <span className="dot dot-out">↑</span>
              <p><b>Transfer berhasil</b><span>−Rp20.000 ke BCA</span></p>
            </div>
          </div>
          <figcaption><h3>Pengguna pribadi</h3><p>Kirim ke keluarga dan teman, atau bayar kebutuhan harian.</p></figcaption>
        </figure>
        <figure data-reveal>
          <div className="photo">
            <img src="/assets/hero2.webp" alt="Perempuan tersenyum sambil memegang kopi" loading="lazy" />
            <div className="float-ui" aria-hidden="true">
              <span className="dot dot-in">↓</span>
              <p><b>Uang diterima</b><span>+Rp20.000 dari klien</span></p>
            </div>
          </div>
          <figcaption><h3>Freelancer dan usaha</h3><p>Terima bayaran dari klien dan kirim dana ke supplier.</p></figcaption>
        </figure>
      </div>
    </section>
  );
}
