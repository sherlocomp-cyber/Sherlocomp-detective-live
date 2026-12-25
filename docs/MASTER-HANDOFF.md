# MASTER HANDOFF v1.0

> Teks ini diekstrak dari MASTER-HANDOFF.pdf. Bila ada perbedaan tata letak, PDF yang berlaku.

```text
                                  SHERLOCOMP
                                 DETECTIVE LIVE

                               MASTER PROJECT HANDOFF DOCUMENT
    Spesifikasi produk, desain, arsitektur teknis, gameplay, dan roadmap implementasi




 IDENTITAS PROYEK                           KEPUTUSAN

 Versi dokumen                              1.0

 Status                                     Pre-Development / Technical Specification

 Platform target                            Windows PC + TikTok LIVE

 Gaya visual                                Cartoon 2D

 Mode permainan                             Interactive Chat-Based Investigation

 Bahasa utama                               Bahasa Indonesia

 Tagline                                    Think Like a Detective. Solve Together.




Prinsip utama: penonton bukan hanya menonton. Mereka menjadi detektif yang ikut mencari bukti,
menginterogasi tersangka, menyusun deduksi, melakukan voting, dan bersaing dalam leaderboard.




Dokumen ini menjadi acuan induk untuk developer, Claude, ChatGPT, dan AI coding agent lain. Keputusan yang sudah ditetapkan harus
dipertahankan kecuali ada perubahan yang disetujui secara eksplisit.
SHERLOCOMP DETECTIVE LIVE




     DAFTAR ISI
 ●     1. Ringkasan Eksekutif dan Visi Produk
 ●     2. Keputusan Produk yang Sudah Ditetapkan
 ●     3. Dunia Permainan dan Lokasi
 ●     4. Identitas Visual dan Aset Karakter
 ●     5. Rancangan Layar LIVE
 ●     6. Gameplay dan Alur Episode
 ●     7. Sistem Interaksi Komentar TikTok
 ●     8. Game Engine dan Case Engine
 ●     9. XP, Level, dan Leaderboard
 ●     10. Database dan Model Data
 ●     11. Arsitektur dan Stack Teknologi
 ●     12. TikTok Connector dan Integrasi Streaming
 ●     13. Admin Dashboard
 ●     14. Audio System
 ●     15. Keamanan, Privasi, dan Ketahanan Sistem
 ●     16. Struktur Repository GitHub
 ●     17. Roadmap Implementasi
 ●     18. Kriteria Pengujian dan Penerimaan
 ●     19. Aturan Kerja Developer dan AI Agent
 ●     20. Prioritas MVP dan Instruksi Mulai
 ●     Appendix A. Contoh Case Data
 ●     Appendix B. Checklist Milestone



     Catatan status: seluruh fitur dalam dokumen ini adalah rancangan dan target. Tidak ada fitur yang dianggap
     selesai sebelum diimplementasikan dan diuji.




SHERLOCOMP DETECTIVE LIVE | MASTER HANDOFF v1.0                                                       Halaman 2 dari 18
SHERLOCOMP DETECTIVE LIVE




     1. RINGKASAN EKSEKUTIF DAN VISI PRODUK
     Nama produk: Sherlocomp Detective LIVE

     Deskripsi: game show investigasi misteri interaktif bergaya cartoon 2D yang ditayangkan melalui TikTok LIVE.
     Komentar penonton diproses sebagai perintah permainan dan menghasilkan perubahan visual, pembukaan petunjuk,
     interogasi, voting, serta pembaruan skor.

     Visi
     Membangun dunia investigasi Sherlocomp yang membuat penonton merasa menjadi anggota Detective Agency.
     Setiap LIVE adalah episode baru dari serial misteri yang memiliki cerita, karakter, petunjuk, tersangka, solusi, dan
     kompetisi.

     Tujuan produk
 ●     Membangun identitas LIVE yang khas untuk brand Sherlocomp.
 ●     Meningkatkan keterlibatan dan retensi penonton melalui investigasi bersama.
 ●     Mendorong penonton kembali melalui XP, level, ranking, dan episode berseri.
 ●     Menyediakan sistem modular agar kasus baru dapat ditambahkan tanpa mengubah source code inti.
 ●     Menyediakan Simulation Mode sehingga pengembangan dan pengujian tidak bergantung pada TikTok LIVE.

     Pernyataan produk: Every Comment Is a Clue. Every Viewer Is a Detective.


     2. KEPUTUSAN PRODUK YANG SUDAH DITETAPKAN
      Komponen                           Keputusan

      Brand / aplikasi                   Sherlocomp / Sherlocomp Detective LIVE

      Platform siaran                    TikTok LIVE

      Platform development               Windows PC

      Visual                             Cartoon 2D

      Rasio layar                        9:16

      Resolusi desain                    1080 × 1920

      Frontend                           React + TypeScript

      2D rendering                       Phaser 3

      Backend                            Node.js

      Realtime                           Socket.IO

      Database MVP                       SQLite

      Database lanjutan                  Supabase bila diperlukan

      Streaming                          TikTok LIVE Studio atau OBS

      Mode uji                           Simulation Mode

      Mode produksi                      TikTok LIVE Integration

      Bahasa                             Bahasa Indonesia


     Keputusan arsitektur penting: Game Engine harus independen dari TikTok Connector. Aplikasi harus dapat
     dimainkan dan diuji sepenuhnya dalam Simulation Mode tanpa koneksi TikTok.




SHERLOCOMP DETECTIVE LIVE | MASTER HANDOFF v1.0                                                                  Halaman 3 dari 18
SHERLOCOMP DETECTIVE LIVE




     3. DUNIA PERMAINAN DAN LOKASI
     Nama dunia permainan: SHERLOCOMP DETECTIVE AGENCY. Dunia terdiri dari lokasi yang menjadi latar dan
     konteks setiap fase investigasi.

      Lokasi                        Fungsi

      Detective HQ                  Lobby, registrasi detektif, pembukaan LIVE, pengumuman kasus, dan ranking.

      Crime Scene                   Lokasi kejadian, pencarian objek, pembukaan petunjuk, dan investigasi visual.

      Interrogation Room            Dialog tersangka, pemeriksaan alibi, dan penemuan kontradiksi.

      Evidence Lab                  Analisis bukti, penghubungan petunjuk, dan pengujian teori.

      Court of Deduction            Voting akhir, penentuan pelaku, pengungkapan solusi, dan pengumuman pemenang.

     Lokasi dapat ditambahkan sebagai scene baru. Perpindahan scene dikendalikan Game Engine dan dapat dipicu
     otomatis maupun oleh operator.


     4. IDENTITAS VISUAL DAN ASET KARAKTER
     4.1 Karakter utama
      Karakter                   Peran dan fungsi

      Sherloco                   Detektif utama dan presenter. Membuka LIVE, membacakan kasus, memandu investigasi, bereaksi
                                 terhadap komentar, dan mengungkap solusi.

      Holmes Assistant           Partner detektif wanita. Membacakan informasi, menginterogasi tersangka, menjelaskan petunjuk, dan
                                 memberi respons.

      SherloCat                  Maskot. Muncul pada pencapaian, gift, kejutan, dan momen hiburan.

      Suspect Collection         Kumpulan tersangka dengan profil, alibi, rahasia, dialog, hubungan, dan kontradiksi yang berbeda.


     4.2 Target aset karakter
      Jenis aset                                           Target per karakter utama

      Pose utama                                           8–12 pose

      Variasi mulut / viseme                               10–12 bentuk

      Ekspresi mata                                        5 variasi

      Ekspresi alis                                        5 variasi

      Arah kepala                                          3 arah

      Animasi idle                                         3–5 animasi

      Animasi khusus                                       5–8 animasi

     Ekspresi dan aksi yang dibutuhkan: berbicara, berkedip, berpikir, curiga, terkejut, senang, serius, menunjuk bukti,
     berjalan, membaca dokumen, dan merayakan kemenangan.

     4.3 Standar produksi aset
 ●     Gunakan PNG transparan untuk karakter dan objek yang perlu dipisahkan dari background.
 ●     Pisahkan layer kepala, mata, alis, mulut, badan, tangan, dan aksesori bila diperlukan.
 ●     Gunakan sprite sheet untuk animasi yang lebih efisien.




SHERLOCOMP DETECTIVE LIVE | MASTER HANDOFF v1.0                                                                           Halaman 4 dari 18
SHERLOCOMP DETECTIVE LIVE




 ●     Pertahankan proporsi, warna, pakaian, dan ciri visual karakter antarpose.
 ●     Gunakan penamaan file konsisten dan dokumentasikan titik pivot/anchor.
 ●     Karakter Sherloco dan Holmes Assistant harus menjadi aset reusable lintas episode.

     Catatan: desain karakter wanita mengikuti arah aset detektif wanita Sherlocomp yang telah direncanakan.
     Jika ada gambar referensi final/logo, gunakan sebagai sumber konsistensi visual saat produksi aset.


     5. RANCANGAN LAYAR LIVE
     5.1 Standar tampilan
      Parameter                               Spesifikasi

      Rasio                                   9:16

      Resolusi desain                         1080 × 1920

      Orientasi                               Vertikal / portrait

      Target tampilan                         Layar HP

      Capture                                 OBS Browser Source atau jendela aplikasi


     5.2 Pembagian ruang layar
      Area                        Alokasi tinggi        Konten

      Header                      9%                    Logo, live indicator, nomor dan judul kasus.

      Evidence Board              24%                   Petunjuk, status bukti, koneksi antarpetunjuk.

      Karakter dan lokasi         27%                   Sherloco, partner, tersangka, dan latar scene.

      Aktivitas chat              17%                   Komentar terpilih, event investigasi, notifikasi XP.

      Leaderboard                 15%                   Top detectives dan skor.

      Instruksi command           8%                    Petunjuk singkat perintah komentar.


     5.3 Komponen UI
 ●     Logo Sherlocomp dan indikator LIVE.
 ●     Judul, nomor kasus, timer, dan progress episode.
 ●     Evidence Board dengan status bukti terkunci/terbuka.
 ●     Suspect Panel dan karakter animasi.
 ●     Investigation Activity Feed.
 ●     Top Detectives / Leaderboard.
 ●     Command Instruction yang berubah sesuai fase.
 ●     Notifikasi XP, pencapaian, dan pergantian fase.

     5.4 Animasi wajib
 ●     Sherloco berbicara dan berganti ekspresi.
 ●     Karakter berkedip dan bergerak saat idle.
 ●     Evidence Board terbuka ketika petunjuk ditemukan.
 ●     Bukti muncul dengan animasi dan dapat dihubungkan garis visual.




SHERLOCOMP DETECTIVE LIVE | MASTER HANDOFF v1.0                                                                Halaman 5 dari 18
SHERLOCOMP DETECTIVE LIVE




 ●     Tersangka bereaksi ketika diinterogasi.
 ●     Efek voting, reveal pelaku, kemenangan, dan transisi scene.
 ●     SherloCat muncul saat pencapaian atau event khusus.

     Area UI harus aman dari kemungkinan tertutup elemen TikTok LIVE. Uji tampilan melalui preview dan siaran
     privat/terbatas sebelum produksi.


     6. GAMEPLAY DAN ALUR EPISODE
     6.1 Fase permainan
      Uruta        Fase                  Tujuan
      n

      1            Lobby                 Menampilkan identitas LIVE dan mengundang penonton bergabung.

      2            Registration          Mendaftarkan penonton sebagai detektif.

      3            Case Introduction     Mengenalkan kejadian dan konteks misteri.

      4            Investigation         Mencari serta membuka petunjuk.

      5            Interrogation         Memeriksa tersangka dan alibi.

      6            Evidence Analysis     Menghubungkan fakta dan menguji teori.

      7            Deduction             Menyusun dugaan berdasarkan bukti.

      8            Voting                Memilih tersangka.

      9            Final Reveal          Mengungkap pelaku dan alasan logis.

      10           Ranking               Menghitung skor dan mengumumkan pemenang.

      11           Episode End           Menutup episode dan menyiapkan kasus berikutnya.


     6.2 Durasi target episode
      Segmen                                                                                Durasi target

      Pembukaan dan registrasi                                                              3 menit

      Pengenalan kasus                                                                      4 menit

      Pencarian bukti                                                                       8 menit

      Interogasi                                                                            8 menit

      Analisis dan deduksi                                                                  7 menit

      Voting                                                                                3 menit

      Final reveal                                                                          5 menit

      Ranking dan penutup                                                                   2 menit

      TOTAL                                                                                 40 menit

     Durasi merupakan panduan awal dan dapat diubah berdasarkan jumlah penonton, kompleksitas kasus, serta ritme
     LIVE.




SHERLOCOMP DETECTIVE LIVE | MASTER HANDOFF v1.0                                                             Halaman 6 dari 18
SHERLOCOMP DETECTIVE LIVE




     7. SISTEM INTERAKSI KOMENTAR TIKTOK
     7.1 Command awal
      Command               Fungsi                                                Kondisi

      MULAI                 Bergabung sebagai detektif                            Lobby / Registration

      1                     Periksa TKP                                           Investigation

      2                     Interogasi tersangka A                                Interrogation

      3                     Interogasi tersangka B                                Interrogation

      4                     Interogasi tersangka C                                Interrogation

      5                     Analisis bukti                                        Evidence Analysis

      A/B/C                 Memilih tersangka                                     Voting

      ALIBI                 Mengajukan teori                                      Deduction

      BANTU                 Menampilkan panduan                                   Semua fase


     7.2 Aturan pemrosesan
 ●     Command harus sesuai dengan fase permainan aktif.
 ●     Komentar yang tidak sesuai fase diabaikan atau diberi respons bantuan tanpa poin.
 ●     Gunakan ID pengguna platform jika tersedia; username bukan identitas permanen.
 ●     Batasi satu aksi bernilai poin per kesempatan sesuai aturan command.
 ●     Voting memakai satu suara per pengguna; kebijakan suara pertama atau terakhir ditetapkan per episode.
 ●     Komentar duplikat dan event duplikat tidak boleh menghasilkan poin berulang.
 ●     Command memiliki jendela waktu dan dapat ditutup otomatis saat fase selesai.

     7.3 Anti-spam dan validasi
 ●     Cooldown per pengguna.
 ●     Rate limit global.
 ●     Deduplikasi event berdasarkan ID event jika tersedia.
 ●     Validasi pengguna, command, dan fase.
 ●     Event logging untuk audit skor.
 ●     Filter perintah tidak dikenal dan spam.
 ●     Antrean event untuk menangani lonjakan komentar.

     7.4 Alur event
              TikTok LIVE event
              -> TikTok Connector
              -> Event Normalizer
              -> Command Parser
              -> User / Phase Validator
              -> Game Engine
              -> Scoring Engine
              -> Leaderboard Engine
              -> Socket.IO broadcast
              -> Phaser Renderer




SHERLOCOMP DETECTIVE LIVE | MASTER HANDOFF v1.0                                                           Halaman 7 dari 18
SHERLOCOMP DETECTIVE LIVE




     7.5 Mode koneksi
      Mode                             Perilaku

      Simulation Mode                  Komentar simulasi dikirim melalui panel uji. Semua gameplay dapat diuji tanpa TikTok.

      TikTok LIVE Mode                 Event komentar aktual diterima melalui adapter connector, divalidasi, lalu diteruskan ke game engine.

     Simulation Mode adalah persyaratan MVP, bukan fitur tambahan. Jangan menunda pengembangan game
     karena akses TikTok Connector belum siap.


     8. GAME ENGINE DAN CASE ENGINE
     8.1 Tanggung jawab Game Engine
 ●     Mengelola state dan fase permainan.
 ●     Mengaktifkan atau menonaktifkan command.
 ●     Mengatur timer dan kondisi transisi.
 ●     Menerima aksi valid dari connector atau Simulation Mode.
 ●     Mengirim event visual ke renderer.
 ●     Mengatur hasil voting dan penyelesaian episode.

     8.2 Case Engine
     Kasus disimpan sebagai data terstruktur terpisah dari source code. Menambah episode baru tidak boleh
     mengharuskan perubahan pada logika inti.

      Data kasus                 Isi

      Case ID dan metadata       ID unik, judul, episode, tingkat kesulitan, durasi.

      Premis                     Cerita pembuka, lokasi, objek/korban, kondisi awal.

      Suspect profiles           Nama, hubungan, motivasi, alibi, rahasia, dialog.

      Evidence                   ID bukti, deskripsi, lokasi, fase pembukaan, relevansi.

      Interrogation              Pertanyaan, jawaban, syarat membuka informasi, kontradiksi.

      Deduction                  Hubungan antarpetunjuk dan aturan kesimpulan.

      Solution                   Pelaku dan penjelasan final; hanya disimpan di backend.

      Scoring                    Poin, bonus, penalti bila digunakan.


     8.3 Konsistensi misteri
 ●     Semua petunjuk harus konsisten dengan solusi.
 ●     Pelaku harus dapat ditemukan melalui deduksi yang masuk akal.
 ●     Jangan membuat jawaban benar bergantung pada tebakan acak.
 ●     Alibi dan dialog tersangka tidak boleh berubah secara kontradiktif tanpa alasan cerita.
 ●     Penjelasan reveal harus menunjukkan hubungan bukti dengan kesimpulan.




SHERLOCOMP DETECTIVE LIVE | MASTER HANDOFF v1.0                                                                                Halaman 8 dari 18
SHERLOCOMP DETECTIVE LIVE




  9. XP, LEVEL, DAN LEADERBOARD
  9.1 Skema poin awal
    Aktivitas                                                                               XP target

    Menemukan petunjuk                                                                      10

    Analisis benar                                                                          25

    Menemukan kontradiksi                                                                   30

    Tebakan pelaku benar                                                                    100

    Memecahkan kasus pertama                                                                150


  9.2 Jenis ranking
    Ranking                             Aturan

    Episode Ranking                     Reset setelah satu kasus selesai.

    Daily Ranking                       Akumulasi semua episode pada hari tersebut.

    Permanent Ranking                   Akumulasi pengalaman sepanjang musim.


  9.3 Level detektif
    Level            Nama                                                             Total XP

    1                Rookie                                                           0

    2                Observer                                                         100

    3                Investigator                                                     300

    4                Analyst                                                          700

    5                Master Detective                                                 1.500

    6                Sherlock Elite                                                   3.000

    7                Grand Detective                                                  6.000

  Poin lebih banyak diberikan untuk analisis yang benar daripada frekuensi komentar. Seluruh perhitungan skor
  dilakukan di backend dan memiliki jejak audit.




SHERLOCOMP DETECTIVE LIVE | MASTER HANDOFF v1.0                                                          Halaman 9 dari 18
SHERLOCOMP DETECTIVE LIVE




     10. DATABASE DAN MODEL DATA
      Tabel                        Fungsi / data inti

      users                        ID platform, username terkini, waktu pertama terlihat.

      detective_profiles           XP, level, reputasi, tanggal registrasi.

      cases                        Metadata dan status kasus.

      evidence                     Petunjuk dan aturan pembukaannya.

      suspects                     Profil, alibi, rahasia, dialog.

      live_sessions                Sesi LIVE, kasus aktif, waktu mulai/selesai.

      player_actions               Aksi, command, event ID, timestamp, hasil validasi.

      scores                       Skor pengguna per episode dan agregat.

      leaderboard                  Ranking episode, harian, dan permanen; dapat dihitung dari data skor.


     Aturan penyimpanan
 ●     Gunakan ID unik platform sebagai kunci pemain jika tersedia.
 ●     Simpan data pribadi seminimal mungkin.
 ●     Gunakan timestamp standar dan zona waktu yang jelas.
 ●     Gunakan transaksi database untuk pembaruan skor.
 ●     Tambahkan unique constraint atau idempotency key untuk mencegah event ganda.
 ●     Solusi kasus dan data rahasia tersangka hanya tersedia di backend.
 ●     Siapkan backup database dan prosedur pemulihan.

     SQLite sesuai untuk MVP lokal/satu mesin. Migrasi ke Supabase dipertimbangkan ketika dibutuhkan sinkronisasi
     terpusat, akses lintas perangkat, atau deployment server.


     11. ARSITEKTUR DAN STACK TEKNOLOGI
      Lapisan                 Teknologi rekomendasi                      Tanggung jawab

      Frontend                React + TypeScript                         UI, panel, state tampilan.

      2D renderer             Phaser 3                                   Scene, sprite, animasi, efek.

      Backend                 Node.js                                    Logika aplikasi dan API.

      Realtime                Socket.IO                                  Distribusi event ke layar.

      Database MVP            SQLite                                     Profil, kasus, skor, sesi.

      Database lanjutan       Supabase                                   Penyimpanan terpusat bila dibutuhkan.

      Audio                   Web Audio API                              Musik, efek, volume, transisi.

      Streaming               TikTok LIVE Studio / OBS                   Capture dan penayangan.




SHERLOCOMP DETECTIVE LIVE | MASTER HANDOFF v1.0                                                                  Halaman 10 dari 18
SHERLOCOMP DETECTIVE LIVE




     11.1 Arsitektur logis
             TIKTOK LIVE
             -> TikTok Connector
             -> Event Normalizer
             -> Command Validator
             -> Game Engine
             -> Scoring Engine
             -> Leaderboard Engine
             -> Socket.IO
             -> Phaser Renderer
             -> OBS / TikTok LIVE Studio

     Admin Dashboard berkomunikasi dengan backend melalui API atau Socket.IO yang terautentikasi. Renderer hanya
     menerima state dan event yang memang boleh ditampilkan.

     11.2 Prinsip modular
 ●     Game Engine tidak boleh mengimpor library TikTok secara langsung.
 ●     Connector menerjemahkan event platform ke format internal yang stabil.
 ●     Renderer tidak menjadi sumber kebenaran skor atau solusi.
 ●     Case data dipisahkan dari source code.
 ●     Admin, game renderer, dan backend dipisahkan sebagai aplikasi/modul.
 ●     Semua event penting mempunyai tipe dan skema yang terdokumentasi.


     12. TIKTOK CONNECTOR DAN INTEGRASI
     STREAMING
     12.1 Dua kebutuhan yang berbeda
     Menayangkan game ke TikTok dan membaca komentar TikTok adalah dua masalah teknis yang berbeda. LIVE
     Studio/OBS menangani output siaran. Pembacaan komentar memerlukan konektor event yang kompatibel dan dapat
     diandalkan.

     12.2 Adapter connector
 ●     Adapter menerima event dari sumber TikTok yang dipilih.
 ●     Normalisasi event ke format internal: comment, gift, like, connection status.
 ●     Command parser dan validator bekerja setelah normalisasi.
 ●     Reconnect otomatis dengan backoff.
 ●     Antrean event sementara dan logging.
 ●     Status koneksi terlihat di Admin Dashboard.
 ●     Connector dapat diganti tanpa membongkar Game Engine.

     Peringatan integrasi: ketersediaan API publik dan akses event TikTok dapat berbeda menurut akun, wilayah,
     dan kebijakan platform. Library Webcast tidak resmi berisiko berubah atau berhenti bekerja. Validasi legalitas,
     ketentuan platform, dan stabilitas connector sebelum produksi. Jangan menyimpan kredensial atau stream
     key di frontend.

     12.3 Fallback
     Jika TikTok Connector gagal, operator dapat beralih ke Simulation Mode untuk pengujian. Pada produksi, sistem
     harus menampilkan status koneksi dan memberi operator pilihan pause agar komentar tidak diproses secara salah.




SHERLOCOMP DETECTIVE LIVE | MASTER HANDOFF v1.0                                                          Halaman 11 dari 18
SHERLOCOMP DETECTIVE LIVE




     13. ADMIN DASHBOARD
      Fitur                             Fungsi

      Start / Stop Game                 Memulai dan menghentikan sesi.

      Pause / Resume                    Menghentikan sementara gameplay.

      Select Case                       Memilih kasus.

      Next / Previous Phase             Mengendalikan fase.

      Reveal / Hide Evidence            Membuka atau menyembunyikan bukti.

      Open / Close Voting               Mengelola periode voting.

      Reveal Culprit                    Menjalankan pengungkapan solusi.

      Reset Episode                     Mengulang sesi dengan validasi.

      Manage Players                    Melihat atau mengelola peserta.

      Audio Control                     Mengatur musik dan efek suara.

      Character Control                 Memicu ekspresi atau animasi.

      Connection Status                 Memantau connector dan realtime.

      Simulation Mode                   Mengirim komentar simulasi.

      Emergency Pause                   Menghentikan pemrosesan aksi segera.

     Dashboard operator tidak boleh terlihat pada output LIVE. Aksesnya harus dilindungi dan dipisahkan dari tampilan
     publik.


     14. AUDIO SYSTEM
      Audio                                  Penggunaan

      Detective Theme                        Pembukaan LIVE dan identitas acara.

      Suspense Loop                          Investigasi dan momen tegang.

      Investigation Ambience                 Latar ruang investigasi.

      Footsteps                              Pergerakan karakter.

      Evidence Found                         Petunjuk ditemukan.

      Interrogation Sound                    Transisi interogasi.

      Correct Deduction                      Jawaban benar.

      Wrong Deduction                        Jawaban salah.

      Case Solved                            Kasus selesai.

      Leaderboard Victory                    Pengumuman pemenang.

 ●     Master volume, music volume, dan sound effect volume.
 ●     Mute dan kontrol fade in/out.
 ●     Audio event queue agar efek tidak bertumpuk berlebihan.
 ●     Gunakan musik dan efek original atau berlisensi.




SHERLOCOMP DETECTIVE LIVE | MASTER HANDOFF v1.0                                                             Halaman 12 dari 18
SHERLOCOMP DETECTIVE LIVE




     15. KEAMANAN, PRIVASI, DAN KETAHANAN SISTEM
 ●    Stream key, token, dan kredensial tidak pernah dikirim ke frontend atau repository.
 ●    Gunakan environment variables dan file rahasia lokal yang masuk .gitignore.
 ●    Batasi akses admin dengan autentikasi.
 ●    Validasi semua event di backend; jangan percaya input dari browser.
 ●    Jangan mengirim solusi kasus ke client sebelum reveal.
 ●    Batasi data penonton yang disimpan.
 ●    Tambahkan rate limit, deduplikasi, dan audit log.
 ●    Siapkan backup dan pemulihan database.
 ●    Pastikan connector mengikuti ketentuan platform dan tidak meminta kredensial secara tidak aman.
 ●    Tambahkan emergency pause untuk menghentikan pemrosesan komentar.


     16. STRUKTUR REPOSITORY GITHUB
            sherlocomp-detective-live/
            ■■■ apps/
            ■ ■■■ game/
            ■ ■■■ admin/
            ■ ■■■ overlay/
            ■■■ server/
            ■ ■■■ connectors/tiktok/
            ■ ■■■ game-engine/
            ■ ■■■ case-engine/
            ■ ■■■ scoring/
            ■ ■■■ leaderboard/
            ■ ■■■ websocket/
            ■ ■■■ database/
            ■■■ assets/
            ■ ■■■ characters/
            ■ ■■■ backgrounds/
            ■ ■■■ evidence/
            ■ ■■■ animations/
            ■ ■■■ audio/
            ■ ■■■ ui/
            ■■■ cases/
            ■ ■■■ case-001/
            ■ ■■■ case-002/
            ■ ■■■ case-003/
            ■■■ shared/
            ■ ■■■ types/
            ■ ■■■ constants/
            ■■■ docs/
            ■ ■■■ MASTER-HANDOFF.md
            ■ ■■■ ARCHITECTURE.md
            ■ ■■■ ROADMAP.md
            ■ ■■■ CHANGELOG.md
            ■ ■■■ SETUP-GUIDE.md
            ■■■ README.md
            ■■■ package.json
            ■■■ .gitignore


     16.1 Git workflow
 ●    main: versi stabil yang sudah diuji.
 ●    develop: integrasi pekerjaan yang sedang berjalan.
 ●    feature/*: satu fitur atau milestone per branch.
 ●    Setiap perubahan harus melalui review dan pengujian sebelum merge ke main.
 ●    Commit harus deskriptif dan kecil agar mudah ditelusuri.




SHERLOCOMP DETECTIVE LIVE | MASTER HANDOFF v1.0                                                         Halaman 13 dari 18
SHERLOCOMP DETECTIVE LIVE




 ●     Gunakan GitHub Issues untuk bug dan task; gunakan milestone untuk Phase 1–6.

     Rekomendasi pengerjaan: GitHub sebagai pusat repository dan dokumentasi; GitHub Desktop untuk commit/push; VS
     Code untuk development; Claude dan ChatGPT sebagai AI coding/review assistant. Jalankan game dan backend
     secara lokal saat development.

     16.2 Contoh branch
              main
              develop
              feature/visual-prototype
              feature/game-engine
              feature/leaderboard
              feature/tiktok-connector
              feature/admin-dashboard
              feature/production-hardening


     16.3 File dokumentasi wajib
 ●     README.md: cara install dan menjalankan proyek.
 ●     MASTER-HANDOFF.md: spesifikasi induk ini.
 ●     ARCHITECTURE.md: diagram dan batas tanggung jawab modul.
 ●     ROADMAP.md: milestone dan status pekerjaan.
 ●     CHANGELOG.md: catatan perubahan.
 ●     SETUP-GUIDE.md: setup PC, environment, dan troubleshooting.


     17. ROADMAP IMPLEMENTASI
      Phase                   Pekerjaan utama                                         Output / exit criteria

      1. Visual Prototype     Setup proyek, layout 9:16, kantor detektif, karakter,   Aplikasi lokal terlihat seperti game LIVE dan bisa
                              animasi, evidence board, tersangka, chat simulasi,      dicapture OBS.
                              leaderboard visual.

      2. Game Engine          State machine, fase, Case Engine, Suspect Engine,       Satu kasus bisa dimainkan dari awal sampai akhir
                              Evidence Engine, voting, reveal, command simulasi.      tanpa TikTok.

      3. Player &             Registrasi, profil, XP, level, ranking                  Progres pemain tersimpan dan skor dapat diaudit.
      Leaderboard             episode/harian/permanen, anti-duplikasi.

      4. TikTok Integration   Connector, event listener, normalizer, parser,          Komentar LIVE dapat mengendalikan game melalui
                              reconnect, queue, rate limit, monitoring.               adapter yang diuji.

      5. Admin Dashboard      Kontrol fase, kasus, audio, karakter, pemain,           Operator mengelola sesi tanpa mengubah output
                              emergency pause.                                        publik.

      6. Production Ready     Integrasi streaming, optimasi, tes 60 menit, simulasi   Sistem siap diuji pada LIVE sesungguhnya.
                              100–500 komentar, backup, dokumentasi.

     Urutan wajib: Phase 1 → Phase 2 → Phase 3 → Phase 4 → Phase 5 → Phase 6. TikTok Connector tidak boleh
     menjadi penghambat pembangunan Visual Prototype dan Game Engine.




SHERLOCOMP DETECTIVE LIVE | MASTER HANDOFF v1.0                                                                              Halaman 14 dari 18
SHERLOCOMP DETECTIVE LIVE




     18. KRITERIA PENGUJIAN DAN PENERIMAAN
      Parameter                          Target

      Resolusi desain                    1080 × 1920

      Rasio                              9:16

      Animasi                            30 FPS stabil pada perangkat target

      Respons command                    P95 < 1 detik setelah event diterima, pada kondisi uji yang ditetapkan

      Duplikasi skor                     Tidak terjadi pada pengujian deduplikasi

      Pergantian fase                    Tanpa restart aplikasi

      Reconnect                          Otomatis dan status terlihat

      Database                           Data tetap ada setelah aplikasi ditutup

      Simulation Mode                    Berfungsi penuh tanpa TikTok

      Stability test                     60 menit tanpa crash pada konfigurasi uji

      Load simulation                    100–500 komentar simulasi untuk menguji antrean dan rate limit

     Semua angka merupakan target pengujian, bukan hasil yang sudah dicapai. Catat perangkat, versi aplikasi, jumlah
     event, latensi, dan log ketika melakukan benchmark.


     19. ATURAN KERJA DEVELOPER DAN AI CODING
     AGENT
 ●     Mulai dari Phase 1; jangan langsung mengerjakan semua fitur.
 ●     Selesaikan, jalankan, dan uji setiap milestone sebelum lanjut.
 ●     Jangan menghapus fitur yang sudah berfungsi tanpa alasan dan persetujuan.
 ●     Jangan mengganti stack utama tanpa persetujuan.
 ●     Pisahkan game logic, connector, database, dan rendering.
 ●     Semua fitur interaktif harus dapat diuji di Simulation Mode.
 ●     Jangan menyimpan solusi kasus di frontend.
 ●     Jangan menaruh secret, token, atau stream key di repository.
 ●     Gunakan Git branch dan commit checkpoint.
 ●     Perbarui README, CHANGELOG, dan ROADMAP setelah perubahan penting.
 ●     Jangan mengklaim fitur selesai sebelum benar-benar dijalankan dan diuji.
 ●     Jika ada keputusan yang belum jelas, catat sebagai open question; jangan menebak diam-diam.




SHERLOCOMP DETECTIVE LIVE | MASTER HANDOFF v1.0                                                                   Halaman 15 dari 18
SHERLOCOMP DETECTIVE LIVE




     Format laporan setiap milestone
     Bagian                          Isi laporan

     Ringkasan                       Apa yang dibangun dan alasan teknis.

     File berubah                    Daftar file dibuat/diubah/dihapus.

     Cara menjalankan                Command dan prasyarat.

     Pengujian                       Langkah uji dan hasil aktual.

     Keterbatasan                    Bug, risiko, atau fitur yang belum selesai.

     Git checkpoint                  Branch, commit hash, dan status push.



     20. PRIORITAS MVP DAN INSTRUKSI MULAI
     20.1 Fitur MVP
     Fitur                                                                         Target MVP

     Dunia kantor detektif 2D                                                      Wajib

     Sherloco dan Holmes Assistant                                                 Wajib

     Animasi idle dan berbicara                                                    Wajib

     Evidence Board                                                                Wajib

     Tiga tersangka                                                                Wajib

     Satu kasus lengkap                                                            Wajib

     Chat Simulation                                                               Wajib

     Voting                                                                        Wajib

     XP dan leaderboard                                                            Wajib

     Admin Dashboard dasar                                                         Wajib

     TikTok Connector                                                              Setelah Simulation Mode dan game
                                                                                   engine stabil


     20.2 Target hasil pertama
 ●    Aplikasi dapat dijalankan lokal di PC.
 ●    Tampilan vertikal Sherlocomp tersedia.
 ●    Kantor detektif menjadi background utama.
 ●    Sherloco dan Holmes Assistant tampil sebagai karakter.
 ●    Karakter dapat berbicara menggunakan variasi mulut.
 ●    Evidence Board tampil dan dapat berubah.
 ●    Tiga tersangka dapat ditampilkan.
 ●    Chat simulasi dapat mengirim command.
 ●    Leaderboard visual tampil.
 ●    Output dapat ditangkap melalui OBS.




SHERLOCOMP DETECTIVE LIVE | MASTER HANDOFF v1.0                                                           Halaman 16 dari 18
SHERLOCOMP DETECTIVE LIVE




  20.3 Instruksi pertama untuk AI coding agent
  Baca dokumen MASTER HANDOFF ini secara menyeluruh. Implementasikan hanya PHASE 1 — VISUAL
  PROTOTYPE. Jangan mengimplementasikan TikTok Connector, sistem ranking permanen, atau backend
  kompleks sebelum fondasi visual selesai. Bangun aplikasi modular React + TypeScript + Phaser 3 dengan
  layout 1080 × 1920, kantor detektif, karakter placeholder yang dapat diganti aset final, animasi idle/talking
  sederhana, evidence board, tiga tersangka, chat simulation, dan leaderboard visual. Pastikan aplikasi dapat
  dijalankan lokal dan output dapat dicapture OBS. Setelah selesai, laporkan file yang berubah, cara
  menjalankan, hasil pengujian aktual, keterbatasan, dan commit checkpoint. Jangan mengklaim fitur selesai
  tanpa pengujian.


  APPENDIX A. CONTOH CASE DATA
           {
           "case_id": "CASE-001",
           "title": "The Missing Diamond",
           "language": "id-ID",
           "difficulty": "beginner",
           "suspects": ["A", "B", "C"],
           "evidence": [
           {"id": "E1", "title": "Jejak di dekat jendela"},
           {"id": "E2", "title": "Jam dinding"},
           {"id": "E3", "title": "Kunci cadangan"},
           {"id": "E4", "title": "Catatan kolektor"},
           {"id": "E5", "title": "Bekas debu pada meja"}
           ],
           "phases": [
           "lobby",
           "registration",
           "introduction",
           "investigation",
           "interrogation",
           "analysis",
           "deduction",
           "voting",
           "reveal",
           "ranking",
           "end"
           ],
           "scoring_enabled": true
           }

  Contoh ini hanya kerangka struktur. Detail pelaku, alibi, bukti, dan solusi harus dirancang secara konsisten sebelum
  kasus dinyatakan siap dimainkan. Data solusi hanya berada di backend.




SHERLOCOMP DETECTIVE LIVE | MASTER HANDOFF v1.0                                                            Halaman 17 dari 18
SHERLOCOMP DETECTIVE LIVE




  APPENDIX B. CHECKLIST MILESTONE
    Checklist Phase 1                                                                          Status awal

    Repository dan struktur proyek dibuat                                                      Belum

    React + TypeScript berjalan                                                                Belum

    Phaser terintegrasi                                                                        Belum

    Layout 9:16 selesai                                                                        Belum

    Background Detective HQ tersedia                                                           Belum

    Sherloco dan partner tampil                                                                Belum

    Animasi idle/talking berfungsi                                                             Belum

    Evidence Board tampil                                                                      Belum

    Tiga tersangka tampil                                                                      Belum

    Chat Simulation berfungsi                                                                  Belum

    Leaderboard visual tampil                                                                  Belum

    OBS capture diuji                                                                          Belum

    Dokumentasi setup diperbarui                                                               Belum




  FINAL PROJECT DIRECTIVE
  Bangun Sherlocomp Detective LIVE sebagai game show investigasi misteri interaktif berbasis cartoon 2D
  untuk TikTok LIVE. Penonton harus merasa menjadi detektif dalam dunia investigasi. Jangan menjadikan aplikasi
  sekadar overlay berisi teks dan angka. Bangun dunia dengan karakter hidup, animasi, cerita misteri, lokasi, barang
  bukti, tersangka, interogasi, deduksi, voting, ranking, dan progres pemain.

  Mulai dari Visual Prototype, lanjutkan ke Game Engine, Player & Leaderboard, TikTok Integration, Admin Dashboard,
  dan Production Ready. Prioritas mutlak: kualitas visual, kestabilan sistem, interaksi real-time, keamanan, dan
  kemudahan menambahkan kasus baru.


  Dokumen: Sherlocomp Detective LIVE — Master Project Handoff v1.0
  Status: Ready for Phase 1 Development
  Catatan: spesifikasi ini adalah baseline proyek; perubahan harus dicatat secara eksplisit.




SHERLOCOMP DETECTIVE LIVE | MASTER HANDOFF v1.0                                                              Halaman 18 dari 18
```
