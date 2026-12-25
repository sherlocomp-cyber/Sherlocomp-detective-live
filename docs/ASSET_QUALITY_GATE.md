# Sherlocomp Detective LIVE — Asset Quality Gate

Dokumen ini menjadi gerbang penerimaan aset sebelum PNG dipakai sebagai aset produksi Phaser. Lembar konsep dan hasil crop otomatis tidak otomatis dianggap aset final.

## 1. Identitas karakter

- Sherloco harus konsisten dengan desain maskot/brand yang disetujui: bentuk wajah, warna, pakaian, topi, dan proporsi tidak berubah antarpose.
- Detektif wanita harus mempertahankan identitas visual yang sama pada seluruh pose, termasuk hijab hitam.
- Setiap tersangka harus tetap mudah dikenali dari siluet, warna utama, rambut/penutup kepala, dan aksesori.
- Jangan mengganti identitas karakter ketika membuat pose bicara, berpikir, terkejut, atau menunjuk.

## 2. Persyaratan file gambar

- Format PNG RGBA dengan alpha transparan sungguhan; bukan latar kotak-kotak yang dirasterkan.
- Tidak ada latar putih/hitam, halo warna, fringe, garis potong, atau bagian tubuh terpotong.
- Kanvas konsisten antarpose karakter yang sama. Titik kaki/baseline dan skala visual harus stabil.
- Resolusi cukup untuk tampilan 9:16 pada ukuran panggung target; jangan memperbesar crop kecil hingga pecah.
- Area kosong di sekeliling karakter secukupnya untuk menghindari clipping, tetapi tidak berlebihan.
- Nama file huruf kecil, ASCII, tanpa spasi; gunakan ID stabil.

## 3. Paket pose minimum

Untuk setiap karakter utama:

| State | Kebutuhan |
|---|---|
| idle | pose netral, mulut REST |
| listening | kepala/arah pandang memperhatikan pembicara |
| talking | mulut dapat berubah tanpa mengubah identitas atau posisi tubuh |
| thinking | gestur berpikir yang terbaca jelas |
| investigating | memeriksa bukti / kaca pembesar |
| pointing | menunjuk objek atau papan bukti |
| surprised | reaksi terkejut yang terbaca pada ukuran kecil |
| reveal | pose pengungkapan / kesimpulan |

Jika karakter menggunakan sistem mulut terpisah, siapkan bentuk: `REST`, `A`, `E`, `I`, `O`, `U`, `MBP`, `FV`, dan `L`. Jangan mengandalkan satu gambar `-talk` sebagai pengganti seluruh viseme.

## 4. Pivot dan konsistensi animasi

- Karakter berdiri: pivot di tengah bawah, sejajar dengan baseline kaki.
- Pose yang berganti harus memiliki ukuran kanvas dan pivot yang sama.
- Pergantian pose tidak boleh menyebabkan karakter meloncat, membesar, mengecil, atau bergeser.
- Animasi idle, blink, dan talking harus dihentikan ketika actor dihancurkan atau scene ditutup.
- Animasi fokus tersangka harus memiliki satu tween aktif per actor; pembaruan state tidak boleh menumpuk tween identik.
- Urutan mulut harus deterministik dan mengikuti durasi dialog, bukan memilih bentuk acak tanpa pola.

## 5. Pemeriksaan visual sebelum merge

Periksa setiap aset pada latar terang dan gelap, serta pada skala tampilan aktual 9:16:

- [ ] Alpha transparan benar-benar berfungsi.
- [ ] Tidak ada fringe/halo di tepi karakter.
- [ ] Tidak ada bagian tubuh, rambut, hijab, topi, atau aksesori terpotong.
- [ ] Proporsi wajah dan pakaian konsisten antarpose.
- [ ] Baseline kaki dan pivot tidak berubah.
- [ ] Detail tetap terbaca pada layar ponsel.
- [ ] Tidak ada teks, watermark, panel, atau karakter lain yang ikut terpotong ke dalam file.
- [ ] File dan ID cocok dengan manifest serta loader game.

## 6. Aturan penerimaan

Aset hanya boleh menggantikan fallback setelah:

1. Lolos pemeriksaan teknis PNG dan dimensi.
2. Lolos pemeriksaan visual pada latar terang/gelap.
3. Memiliki nama file dan entri manifest yang benar.
4. Berhasil dimuat di Phaser tanpa error.
5. Diuji pada ukuran panggung 9:16 dan tidak menggeser layout.

Aset yang gagal harus disimpan di area konsep/karantina, bukan menimpa aset yang sudah dipakai. Perubahan besar pada identitas karakter harus mendapat persetujuan pemilik proyek.

## 7. Catatan audit kode saat ini (25 Desember 2026)

> Status: temuan `Actor.ts` dan `StageScene.ts` di bawah **sudah diperbaiki** di `main`.

- `Actor.ts`: placeholder menggunakan bentuk mulut acak setiap 110 ms. Ganti dengan urutan viseme deterministik yang berulang dan berakhir di REST. Timer blink rekursif perlu disimpan dan dihentikan saat actor dihancurkan.
- `Actor.ts`: tween idle perlu disimpan/dihentikan saat actor dihancurkan; `hush()` harus tetap idempotent.
- `StageScene.ts`: tween skala fokus tersangka dibuat pada setiap `sync()`. Simpan fokus sebelumnya dan hanya animasikan saat nilai fokus berubah; kill tween lama sebelum membuat tween baru.
- `StageScene.ts`: pertahankan fallback vector/PNG agar aplikasi tetap berjalan ketika satu aset belum tersedia.
- Belum ada bukti CI untuk commit terbaru `28dceb0b1ae30772a13862dd81473097a8860e2c`; workflow push yang diperiksa belum mengembalikan run. Jangan menyatakan build terbaru lolos sebelum menjalankan build/test.

## 8. Checklist rilis aset

- [ ] Manifest diperbarui.
- [ ] Validator teknis dijalankan.
- [ ] Pemeriksaan visual disetujui.
- [ ] `npm test` lulus.
- [ ] `npm run build` lulus.
- [ ] OBS Window Capture dan performa diuji pada PC target.
- [ ] Catatan perubahan dan handoff diperbarui.
