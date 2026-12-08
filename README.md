# Doitpay landing (prototipe)

    npm install
    npm run dev    # http://localhost:3000
    npm test
    npm run build  # hasil statis di out/

Halaman: beranda, /kebijakan-privasi/, /syarat-ketentuan/, /kontak/. Beranda berisi hero, marquee bank, "Kenapa Doitpay", 3 langkah, simulasi hemat, keamanan, FAQ, dan footer waitlist.

## Desain
- Huruf: Switzer 400–900 dan italic, dari Fontshare (ITF Free Font License, boleh untuk komersial), di `public/fonts/`.
- Stiker dan doodle digambar khusus untuk Doitpay: `components/Stickers.jsx`.
- Efek desktop (gelembung kursor, kartu terlempar, coretan saat logo diklik) mati otomatis bila pengunjung memilih reduced motion.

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
