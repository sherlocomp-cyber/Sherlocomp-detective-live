# Setup

1. Pasang Node.js 22 LTS, lalu di folder proyek: `npm install` dan `npm run dev`.
2. Buka alamat lokal yang muncul. Kiri: layar game. Kanan: panel Simulation Mode.

## Capture dengan OBS
1. Di panel, klik **Buka jendela output** (izinkan popup). Jendela ini tanpa panel.
2. OBS: Settings > Video, set Base dan Output ke 1080x1920.
3. Tambah sumber **Window Capture**, pilih jendela output, potong (Alt+seret) bilah judul.
4. Perbesar jendela setinggi layar agar gambar tajam.

Jangan minimalkan jendela mana pun saat siaran; browser memperlambat jendela yang tersembunyi.
OBS **Browser Source belum didukung**: kontrol dan output masih disinkronkan di dalam satu browser.

## Mengganti placeholder karakter
Unggah `sherloco.png`, `holmes.png`, `a.png`, `b.png`, atau `c.png` (transparan) di dalam zip
ke folder `upload/`; lihat [panduan upload](../upload/README.md). Titik pivot: tengah bawah.
PNG tunggal belum punya animasi mulut/kedip; itu butuh aset berlapis atau sprite sheet.

## Troubleshooting
- Popup diblokir: izinkan popup untuk localhost.
- Jendela output kosong/tidak berubah: pastikan jendela kontrol tetap terbuka.
