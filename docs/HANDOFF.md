# HANDOFF: baca ini dulu

Untuk AI atau developer yang melanjutkan proyek ini. Keadaan per **25 Desember 2026**.
Balas pengguna dalam **Bahasa Indonesia**.

## Urutan baca
1. File ini.
2. [MASTER-HANDOFF.md](MASTER-HANDOFF.md): spesifikasi induk (keputusan di dalamnya dipertahankan).
3. [ARCHITECTURE.md](ARCHITECTURE.md), [ROADMAP.md](ROADMAP.md), [SETUP-GUIDE.md](SETUP-GUIDE.md).
4. [../upload/README.md](../upload/README.md): cara perubahan dimasukkan.

## Status
- Phase 1 (Visual Prototype) ada di `main` (PR #1).
- Dicek 25 Des 2026: 7 tes game, 3 tes skrip upload, dan build lolos.
- Phase 1 **belum dinyatakan selesai**: OBS capture dan 30 FPS di PC target belum diuji.
  Di lingkungan tanpa GPU terukur hanya sekitar 4-5 FPS, jadi belum bisa disimpulkan.
- Phase 2 **dimulai**: inti Game Engine di `server/engine/` (fase, validasi perintah, cooldown,
  voting, reveal, skor) dan server Socket.IO di `server/`, beserta tesnya. Belum tersambung ke tampilan.
- Phase 3-6 belum dikerjakan. Belum ada database, TikTok connector, atau audio.

## Aturan memasukkan perubahan (dari pemilik, berlaku untuk semua AI)
1. **Masukkan langsung** (commit dan push) semua yang bisa dimasukkan.
2. **Kalau ukurannya besar** sehingga tidak bisa di-push, buat **zip** untuk diunggah pemilik ke
   `upload/` di branch `main`.
3. Aturan ini disimpan di repo agar semua AI bisa membacanya. Ubah hanya atas permintaan pemilik.

Sebelum push: ambil `main` terbaru, jalankan tes dan build, jangan force push.
AI yang tidak punya akses tulis ke repo menyerahkan zip.

### Kalau memakai zip
- Struktur zip = struktur repo, hanya file yang berubah. File bernama sama ditimpa utuh.
- Unggah lewat web GitHub maksimal 25 MB per file; bila lebih, pecah menjadi beberapa zip.
  Sertakan file yang saling bergantung dalam satu zip.
- Zip tidak bisa menghapus file, dan tidak bisa mengubah `.github/` atau `scripts/`.
- File akar yang dikenali: `README.md`, `AGENTS.md`, `CLAUDE.md`, `package.json`,
  `package-lock.json`, `.gitignore`.
- Mengubah dependensi: sertakan `package.json` dan `package-lock.json`.

## Menjalankan
```bash
npm install
npm run dev
npm test && npm run build
npm run server   # butuh server/private/case-001.json, contoh: server/case-secret.example.json
cd scripts && python3 -m unittest
```

## Peta kode
| Lokasi | Isi |
|---|---|
| `apps/game/src/state/` | parser perintah, logika **demo**, sinkron jendela output, tes |
| `apps/game/src/game/` | Phaser: layout, scene, karakter |
| `apps/game/src/ui/` | panel Simulation Mode, pembungkus canvas |
| `apps/game/src/assets/characters/` | PNG karakter hasil potong dari `assets/concept-sheets/` (`scripts/cut_sprites.py`); `../scene/` berisi logo, kucing, latar |
| `server/engine/` | Game Engine Phase 2 (murni, tanpa jaringan) |
| `cases/case-001/public.json` | data publik kasus |
| `scripts/apply_zip.py`, `.github/workflows/proses-upload.yml` | pemroses upload |

## Aturan penting
- Kerjakan berurutan per phase; uji dulu sebelum mengklaim selesai.
- Solusi kasus tidak boleh ada di frontend.
- Jangan menaruh token, stream key, atau secret di repo.
- Game Engine tidak boleh bergantung pada TikTok; semua harus bisa diuji di Simulation Mode.

## Belum diputuskan (tanyakan ke pemilik)
- Pelaku dan solusi Kasus 001. Judul "Berlian yang Hilang", nama Raka/Sinta/Bima, dan alibi
  hanya contoh buatan AI, belum disetujui.
- Aset sekarang berasal dari lembar konsep (referensi), belum final: belum ada mulut/ekspresi terpisah,
  latar kantor beresolusi rendah. Potongan dan pilihan tersangka belum disetujui pemilik.
- Voting: prototipe memakai suara pertama.

## Langkah berikutnya
1. Pemilik menguji di PC: `npm run dev`, demo otomatis, OBS Window Capture, cek FPS.
2. Perbaiki temuan, lalu tandai Phase 1 selesai di ROADMAP.
3. Sambungkan tampilan dan Simulation Mode ke server (`socket.io-client`): panel operator mengirim
   `chat`, `advance`, `auto`, `reset` dengan token; jendela output hanya menerima `state`.
   State publik belum memuat teks balon ucapan dan feed chat, tambahkan di server dulu.
   Setelah itu hapus `state/demo.ts`.

## Catatan branch
`develop` dan `feature/visual-prototype` tertinggal dari `main`; mulai dari `main`.
`tmp/uji-upload` hanya sisa uji dan boleh dihapus.
