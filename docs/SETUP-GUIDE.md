# Setup

1. Pasang Node.js 22 LTS, lalu di folder proyek: `npm install`. Salin
   `server/case-secret.example.json` ke `server/private/case-001.json` dan isi. Jalankan
   `npm run server` di satu terminal dan `npm run dev` di terminal lain.
2. Buka alamat lokal yang muncul. Kiri: layar game. Kanan: panel Simulation Mode.
   Masukkan token operator yang tampil di terminal server.

## Capture dengan OBS
1. Di panel, klik **Buka jendela output** (izinkan popup). Jendela ini tanpa panel.
2. OBS: Settings > Video, set Base dan Output ke 1080x1920.
3. Tambah sumber **Window Capture**, pilih jendela output, potong (Alt+seret) bilah judul.
4. Perbesar jendela setinggi layar agar gambar tajam.

Jangan minimalkan jendela mana pun saat siaran; browser memperlambat jendela yang tersembunyi.
Alternatif: OBS **Browser Source** dengan alamat `http://localhost:5173/?view=output`
(belum diuji di OBS).

## Mengganti placeholder karakter
Unggah `sherloco.png`, `holmes.png`, `a.png`, `b.png`, atau `c.png` (transparan) di dalam zip
ke folder `upload/`; lihat [panduan upload](../upload/README.md). Titik pivot: tengah bawah.
PNG tunggal belum punya animasi mulut/kedip; itu butuh aset berlapis atau sprite sheet.

## Troubleshooting
- Popup diblokir: izinkan popup untuk localhost.
- Jendela output kosong/tidak berubah: pastikan `npm run server` masih jalan.
