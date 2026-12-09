# PROMPT UNTUK CLAUDE CODE — "Bumi Lagi Demam! Kenapa Bumi Makin Gerah?"

> Cara pakai: buat folder kosong (misal `bumi-lagi-demam`), buka di Claude Code, lalu copy-paste semua isi di bawah garis ini sebagai pesan pertama.

---

Kamu akan membantu saya membuat **video animasi pembelajaran untuk siswa Madrasah Ibtidaiyah (MI)** untuk lomba *Media Pembelajaran Digital MI — PGMI Fest 2K26 (HMJ PGMI FITK UIN Sumatera Utara Medan)*. Animasi dibuat dengan **Remotion** (React). Narasi, musik, dan efek suara akan saya tambahkan sendiri di **CapCut**. Sebagian visual mungkin saya rapikan di **Canva**, jadi aset karakter dan latar juga harus diekspor terpisah.

## 0. Persiapan

1. Pasang Remotion Agent Skills dulu, lalu pakai skill-nya selama mengerjakan project ini:
   `npx skills add remotion-dev/skills`
   (kalau gagal: `claude plugin marketplace add remotion-dev/claude-code-plugin` lalu `claude plugin install remotion@remotion`)
2. Buat project Remotion baru di folder ini (template blank, TypeScript).
3. Cek Node.js ≥ 18. Kalau ada yang gagal dipasang, berhenti dan jelaskan ke saya.

### 0b. Persiapan Blender (untuk 2 shot 3D, lihat bagian 7)

Saya sudah memasang **Blender 4.2 LTS atau lebih baru** di laptop. Siapkan koneksi Claude Code ↔ Blender:

1. Cek `uv` sudah terpasang (`uv --version`). Kalau belum, minta saya memasangnya dengan installer resmi dari astral.sh (**bukan** `pip install uv`).
2. Tambahkan MCP server Blender ke Claude Code:
   `claude mcp add blender uvx mcp-for-blender`
3. Pasang add-on-nya ke Blender:
   `uvx mcp-for-blender install-addon`
   Lalu minta saya membuka Blender → Edit → Preferences → Add-ons → aktifkan **"Interface: MCP for Blender"**. Kalau perlu, saya buka sidebar (tombol N) di viewport → tab MCP for Blender → Start MCP Server.
4. Pasang skill pendamping supaya kamu tahu idiom dan jebakan bpy:
   - `npx skills add nousresearch/hermes-agent --skill blender-mcp --agent claude-code` (cara memakai MCP Blender + resep bpy)
   - `npx -y skills add alivirgo/Major-AI-Skills --skill blender --agent claude-code` (render headless lewat CLI `blender -b`)
   Baca isi SKILL.md keduanya dulu sebelum dipakai, dan beri tahu saya kalau ada perintah yang mencurigakan.
5. Restart Claude Code, jalankan `/mcp`, dan pastikan server `blender` terhubung. Uji dengan membuat satu kubus lalu ambil screenshot viewport. Kalau gagal, berhenti dan jelaskan.

Kalau Blender bermasalah atau render terlalu lama di laptop saya, **jangan paksakan**. Buat versi 2D shot tersebut di Remotion saja.

## 1. Ketentuan lomba (WAJIB dipenuhi)

- Dirancang untuk mendukung pembelajaran siswa MI, satu materi sesuai kurikulum dan kelas.
- Video **memuat: tujuan pembelajaran, penyajian materi, ilustrasi animasi, dan penguatan konsep**.
- Bahasa, visual, dan tingkat kesulitan sesuai perkembangan siswa MI.
- Semua gambar, karakter, dan elemen digital **bebas masalah hak cipta**. Gambar semuanya sendiri di kode, jangan ambil dari internet.
- Format **MP4**, resolusi minimal 720p (kita pakai 1080p), **durasi 3–7 menit** (target kita ±6 menit 15 detik).
- Nama file akhir: `nama_kelas_stambuk.mp4` (nanti saya isi sendiri; pakai placeholder `NAMA_KELAS_STAMBUK.mp4`).

## 2. Spesifikasi video

| Item | Nilai |
|---|---|
| Judul | **Bumi Lagi Demam! Kenapa Bumi Makin Gerah?** |
| Mapel / Kelas | IPAS / Kelas 4 MI (Fase B), Kurikulum Merdeka |
| Materi | Bab 4 Iklim dan Perubahannya: Efek Rumah Kaca dan Gas Karbon di Sekitarku |
| Tujuan pembelajaran | Peserta didik dapat (1) menjelaskan secara sederhana apa itu efek rumah kaca, (2) menyebutkan kegiatan sehari-hari yang menghasilkan gas karbon, dan (3) menentukan aksi kecil untuk menjaga bumi. Video juga menumbuhkan rasa cinta kepada lingkungan sebagai ciptaan Allah Swt. dan kesadaran peran manusia sebagai khalifah yang merawat bumi. |
| Durasi | ±6:15 |
| Format | 1920×1080, 30 fps, H.264 MP4 |
| Audio | Tidak ada (video bisu), timing mengikuti naskah narasi |
| Gaya visual | Kartun 2D *flat vector*, warna cerah dan hangat, garis membulat, ramah anak |
| Font | Satu font rounded sans (misal "Baloo 2" atau "Nunito" via @remotion/google-fonts), ukuran besar |

## 3. Prinsip desain (ini yang dinilai juri)

- **Prinsip multimedia Mayer**: gambar dan teks muncul bersamaan dengan bagian narasi yang membahasnya. Teks di layar hanya kata kunci (maks. 6–8 kata). Tidak ada dekorasi yang mengganggu.
- **Signaling**: panah, highlight, zoom, atau lingkaran berdenyut untuk menunjuk hal penting.
- **Segmenting**: satu konsep per scene, dengan judul kecil di pojok.
- **Analogi konkret** untuk konsep abstrak: gas rumah kaca = **selimut** yang menyelimuti Bumi; terlalu banyak gas = selimut makin tebal = Bumi kegerahan dan "demam".
- **Luruskan miskonsepsi**: efek rumah kaca alami itu **penting** (tanpa itu Bumi terlalu dingin untuk ditinggali). Masalahnya adalah **kelebihan** gas rumah kaca akibat kegiatan manusia.
- **Interaktif**: 2 kuis jeda dengan hitung mundur 5 detik dan tulisan "Pause dulu ya!" sebelum jawaban muncul.
- **Nilai Islam menyatu dengan cerita**: ayat dan hadits sebagai kartu (nama surah/ayat + arti bahasa Indonesia). **Jangan** menulis teks Arab dari ingatan. Buat placeholder `[TEKS ARAB ...]` di `assets/arab/` supaya saya isi sendiri setelah dicek.
- **Kearifan lokal**: latar madrasah dan kota Medan (siang terik, jalanan ramai kendaraan, pohon tropis).
- Gerakan halus (spring/easing), tanpa kedip cepat atau flash.

## 4. Karakter (SVG di kode, konsisten di semua scene)

- **Fikri**: siswa laki-laki kelas 4 MI, peci putih, seragam hijau, ingin tahu, sering bertanya.
- **Aisyah**: siswi kelas 4 MI, jilbab biru muda, seragam hijau, suka menjelaskan.
- **Bumi**: maskot bola Bumi yang lucu dan punya wajah. Saat "demam": pipi merah, keringat, termometer di mulut, kompres di kepala. Saat sembuh: tersenyum segar. Ekspresinya berubah mengikuti cerita.
- **Selimut gas**: lapisan transparan di sekeliling Bumi yang bisa menipis dan menebal; partikel gas karbon digambarkan sebagai awan abu-abu kecil yang lucu (bukan menyeramkan).
- Setiap karakter = komponen React dengan props pose dan ekspresi (`senang`, `heran`, `berpikir`, `menunjuk`, `sedih`), plus animasi idle (kedip, bernapas, mulut bergerak saat bicara).

## 5. Daftar scene dan naskah

Simpan seluruh naskah di **satu file data** (`src/script.ts`): id scene, durasi (detik), narasi, teks layar. Komponen scene membaca durasi dari file ini.

| # | Scene | Waktu | Isi visual | Narasi (draf, boleh dirapikan) |
|---|---|---|---|---|
| 1 | Pembuka | 0:00–0:20 | Judul "Bumi Lagi Demam!" muncul, Fikri dan Aisyah melambai di depan madrasah | "Assalamu'alaikum, teman-teman! Aku Fikri, ini Aisyah. Hari ini kita mau menjenguk teman kita yang sedang sakit… namanya Bumi!" |
| 2 | Pemantik | 0:20–0:50 | Siang terik di Medan, Fikri berkeringat sambil mengipas. Maskot Bumi muncul dengan termometer dan kompres | Fikri: "Aduh, gerahnya! Kok makin hari makin panas ya?" Aisyah: "Bukan cuma kita yang kepanasan, Fik. Bumi juga lagi demam!" |
| 3 | Tujuan | 0:50–1:05 | Kartu 3 tujuan dengan ikon (selimut, asap, tangan menanam) | "Setelah menonton, kalian bisa menjelaskan efek rumah kaca, menyebutkan kegiatan yang menghasilkan gas karbon, dan memilih aksi kecil untuk menjaga Bumi." |
| 4 | Apa itu efek rumah kaca | 1:05–1:50 | Analogi mobil diparkir di bawah matahari: kaca tertutup, dalamnya panas. Lalu ke Bumi: sinar matahari masuk (panah kuning), panas memantul dan sebagian tertahan selimut gas (panah merah) | "Pernah masuk mobil yang lama diparkir di bawah matahari? Panas, kan? Panas matahari masuk, tapi susah keluar. Bumi juga punya 'selimut' dari gas-gas di udara yang menahan panas. Inilah **efek rumah kaca**." |
| 5 | Penguatan konsep: efek rumah kaca itu perlu | 1:50–2:20 | Perbandingan 3 Bumi: tanpa selimut (beku, menggigil), selimut pas (nyaman, tersenyum), selimut tebal (demam) | "Eits, efek rumah kaca itu sebenarnya penting! Tanpa selimut ini, Bumi akan sangat dingin. Masalahnya, kalau selimutnya terlalu tebal, Bumi jadi kegerahan dan demam." |
| 6 | Kuis 1 | 2:20–2:40 | Benar atau Salah: "Efek rumah kaca selalu buruk bagi Bumi." Hitung mundur, lalu jawaban **SALAH** menyala | "Benar atau salah? Pause dulu ya!" |
| 7 | Gas karbon di sekitarku | 2:40–3:30 | 4 kegiatan muncul bergantian, masing-masing mengeluarkan awan gas abu-abu kecil yang terbang ke selimut sehingga makin tebal: kendaraan bermotor, membakar sampah, lampu dan listrik yang tidak dimatikan, pohon ditebang | "Selimut Bumi menebal karena gas karbon. Dari mana asalnya? Asap kendaraan, membakar sampah, memakai listrik berlebihan, dan menebang pohon. Pohon itu justru menyerap gas karbon!" |
| 8 | Dampak | 3:30–4:05 | Termometer naik, es kutub mencair, cuaca tidak menentu (kemarau panjang dan banjir), hewan kepanasan | "Kalau Bumi demam, suhu makin panas, es di kutub mencair, dan cuaca jadi kacau: ada kemarau panjang, ada banjir." |
| 9 | Kita khalifah di Bumi | 4:05–4:35 | Kartu QS Al-Baqarah: 30 (manusia sebagai khalifah) dan QS Ar-Rum: 41 (kerusakan di darat dan laut karena perbuatan manusia). Fikri dan Aisyah merenung | Aisyah: "Allah menciptakan Bumi untuk kita, dan menjadikan manusia sebagai khalifah, penjaga Bumi. Allah juga mengingatkan bahwa kerusakan di darat dan laut terjadi karena perbuatan manusia." |
| 10 | Kuis 2 | 4:35–4:55 | "Mana yang TIDAK menghasilkan gas karbon? A. Naik motor ke warung dekat rumah B. Bersepeda ke sekolah C. Membakar sampah." Hitung mundur, jawaban **B** menyala | "Ayo pilih! Pause dulu ya!" |
| 11 | Aksi kecil | 4:55–5:35 | Fikri dan Aisyah melakukan aksi satu per satu; setiap aksi membuat selimut menipis dan termometer Bumi turun: matikan lampu, jalan kaki atau bersepeda, tidak membakar sampah, membawa botol minum sendiri, menanam pohon + kartu hadits menanam pohon bernilai sedekah | "Kita bisa bantu Bumi sembuh dengan aksi kecil: matikan lampu, jalan kaki atau bersepeda, jangan bakar sampah, bawa botol minum sendiri, dan tanam pohon. Rasulullah ﷺ bersabda, menanam pohon itu bernilai sedekah!" |
| 12 | Rangkuman | 5:35–5:55 | Bumi sudah sembuh dan tersenyum. 3 poin rangkuman muncul satu per satu | "Jadi: efek rumah kaca itu selimut Bumi. Gas karbon membuatnya terlalu tebal. Aksi kecil kita bisa menyembuhkan Bumi." |
| 13 | Refleksi & penutup | 5:55–6:15 | Pertanyaan refleksi "Aksi kecil apa yang akan kamu lakukan hari ini?", salam, kredit tim | "Ayo jadi khalifah penjaga Bumi! Wassalamu'alaikum!" Kredit: nama tim, prodi, kampus, sumber materi (Buku Siswa IPAS Kelas IV Kurikulum Merdeka, Bab 4) |

Transisi antarscene: wipe lembut atau zoom (`@remotion/transitions`), ±15 frame. Pastikan total durasi tetap ±6:15 dan tidak lewat 7 menit.

## 6. Cara kerja: BERHENTI dan minta persetujuan saya di setiap fase

**Fase 1 — Naskah final.** Rapikan narasi supaya natural untuk anak kelas 4 (kalimat pendek, sapaan "teman-teman", tidak ada istilah sulit tanpa penjelasan). Pastikan isi sains akurat. Hitung kecepatan baca ±130 kata/menit dan sesuaikan durasi scene. Buat `naskah_narasi.md` (untuk saya rekam, beri tanda nama tokoh yang bicara) dan `subtitle.srt`. → **Tunjukkan dan tunggu persetujuan.**

**Fase 2 — Karakter dan gaya.** Buat komponen karakter dan palet warna, lalu render still (`npx remotion still`) berupa lembar karakter (semua pose dan ekspresi, termasuk Bumi demam dan sembuh) dan 1 contoh scene. → **Tunggu persetujuan.**

**Fase 3 — Storyboard.** Render 1 still per scene (frame tengah). → **Tunggu persetujuan.**

**Fase 3b — Shot Blender.** Kerjakan bagian 7: siapkan Blender (bagian 0b), buat shot 3D-A dan 3D-B, tunjukkan screenshot viewport + 1 frame render, lalu laporkan perkiraan waktu render. → **Tunggu persetujuan sebelum render penuh.**

**Fase 4 — Animasi penuh.** Bangun semua scene, cek di Remotion Studio, render preview resolusi rendah (`--scale=0.5`). → **Tunggu persetujuan.**

**Fase 5 — Render final dan ekspor.**
- `out/NAMA_KELAS_STAMBUK.mp4` (1080p, tanpa audio)
- `out/scenes/scene_XX.mp4` per scene (untuk diedit di CapCut)
- `out/subtitle.srt`, `out/naskah_narasi.md`
- `out/timing.md`: tabel mulai dan selesai tiap scene untuk menaruh narasi di CapCut
- `out/assets/`: setiap karakter (semua ekspresi) dan latar sebagai **PNG transparan dan SVG**, supaya bisa dipakai di Canva

## 7. Bagian Blender: 2 shot 3D "wow" (opsional tapi diutamakan)

Seluruh video tetap 2D di Remotion. Blender hanya untuk **2 shot pendek** yang dirender terpisah lalu dimasukkan ke Remotion:

| Shot | Dipakai di | Durasi | Isi |
|---|---|---|---|
| **3D-A: Selimut Bumi** | Scene 4 (bagian akhir) dan Scene 5 | ±10 detik | Bumi 3D berputar pelan, kamera mengorbit. Sinar matahari (garis kuning) masuk, panas (garis merah) memantul, sebagian tertahan **lapisan atmosfer transparan** yang lalu **menebal** dan berubah warna dari biru bening ke abu-abu kemerahan. |
| **3D-B: Es kutub mencair** | Scene 8 | ±8 detik | Bongkahan es di laut, beruang kutub kartun sederhana (bentuk bulat, bukan realistis) di atasnya, es pelan-pelan menyusut dan permukaan air naik. |

Aturan Blender:
- **Gayanya harus menyatu dengan 2D**: pakai shading *toon/flat* (Emission atau Shader to RGB + Color Ramp 2–3 tingkat), outline dengan Freestyle atau Solidify terbalik, dan **palet warna yang sama** dengan `theme.ts`. Jangan realistis.
- Semua objek dibuat dari kode (bpy). Jangan memakai aset atau tekstur dari internet.
- Render pakai **EEVEE**, 1920×1080, 30 fps, sebagai **PNG sequence** (dengan alpha kalau latarnya akan diganti di Remotion). Simpan di `public/blender/shot_A/` dan `public/blender/shot_B/`.
- Simpan file `.blend` dan script Python-nya di `blender/` supaya bisa dirender ulang dengan `blender -b blender/shot_A.blend -a`.
- Kirim `execute_blender_code` dalam potongan kecil (jangan satu script raksasa) supaya tidak timeout, dan cek hasilnya dengan screenshot viewport di setiap langkah.
- Tes dulu dengan render 1 frame dan render preview resolusi 50%. Laporkan perkiraan waktu render penuh **sebelum** merender semuanya.
- Di Remotion, tampilkan shot ini dengan komponen urutan gambar (atau ubah dulu ke video dengan ffmpeg lalu pakai `<OffthreadVideo>`), dan tambahkan teks atau label 2D di atasnya.

## 8. Struktur project

```
src/
  script.ts          # semua naskah + durasi (satu sumber kebenaran)
  theme.ts           # palet warna, font, ukuran
  characters/        # Fikri.tsx, Aisyah.tsx, Bumi.tsx, GasCloud.tsx
  components/        # QuizCard, VerseCard, Thermometer, Blanket, Background, dsb.
  scenes/            # Scene01Pembuka.tsx ... Scene13Penutup.tsx
  Video.tsx          # susunan semua scene + transisi
  Root.tsx
assets/arab/         # placeholder teks Arab (diisi manual)
blender/             # shot_A.blend, shot_B.blend + script bpy
public/blender/      # hasil render PNG sequence dari Blender
```

## 9. Aturan lain

- Semua aset digambar sendiri dengan SVG/CSS. **Jangan** memakai karakter berhak cipta, logo, atau gambar dari internet.
- Kode rapi dan diberi komentar bahasa Indonesia supaya saya bisa mengubah teks, warna, dan timing sendiri.
- Kalau ada keputusan yang belum jelas, tanyakan, jangan menebak.
- Komunikasi dengan saya dalam bahasa Indonesia.

Mulai dari **Persiapan** lalu **Fase 1**.
