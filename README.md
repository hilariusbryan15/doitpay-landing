# Doitpay landing (prototipe)

    npm install
    npm run dev    # http://localhost:3000
    npm test
    npm run build  # hasil statis di out/

Halaman: beranda, /kebijakan-privasi/, /syarat-ketentuan/, /kontak/. Beranda berisi hero dengan simulasi transfer, logo bank, "Kenapa Doitpay", 3 langkah, untuk siapa, simulasi hemat, keamanan, FAQ, dan ajakan waitlist.

## Desain
- Gaya minimalis mengacu pada weav.com dan teak.io: blok biru, grid bergaris, potongan tampilan aplikasi.
- Hero berisi simulasi transfer (`components/TransferCard.jsx`); tidak ada uang yang dikirim.
- Huruf: Switzer 400, 500, 700 dari Fontshare (ITF Free Font License), di `public/fonts/`.
- Versi bold sebelumnya tersimpan di git: `git checkout bold-version`.

## Wajib dikonfirmasi sebelum rilis
- Kuota transfer gratis per bulan (`FREE_QUOTA` di `lib/savings.js`, sekarang angka contoh).
- Status izin Bank Indonesia (placeholder di `components/Security.jsx`).
- QRIS dan top-up saldo tersedia saat rilis.
- Biaya admin pembanding Rp6.500 dan klaim "100+ bank".

- Email: semua halaman dan form Kontak memakai support@doitpay.co (`lib/site.js`).
- Nomor telepon dan klaim "24 jam" di halaman Kontak.
- Teks hukum di `content/` disalin dari situs lama per Desember 2026.
- Klaim enkripsi, autentikasi dua faktor, dan anti-fraud 24/7 (ada di situs lama, tidak ada di Syarat & Ketentuan).
- Isi langkah "Kirim uang" dan "Selesai" (ditulis baru) sesuai alur aplikasi.
