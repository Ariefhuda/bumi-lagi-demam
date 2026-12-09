/**
 * script.ts — SATU-SATUNYA sumber kebenaran untuk naskah dan durasi.
 *
 * Mau mengubah kalimat narasi, teks layar, atau durasi scene? Ubah di sini saja.
 * Komponen scene, subtitle.srt, naskah_narasi.md, dan timing.md semuanya
 * dibaca/dihitung dari file ini (jalankan `npm run naskah` untuk membuat ulang
 * naskah_narasi.md dan subtitle.srt).
 *
 * Aturan waktu:
 * - Kecepatan baca narasi: 130 kata/menit (KATA_PER_MENIT).
 * - Tiap baris dialog mulai setelah baris sebelumnya selesai + `jeda` detik.
 * - Baris pertama tiap scene mulai pada detik `mulaiDialog` (default 1 detik).
 * - Transisi antarscene 15 frame. Mulai scene di video akhir = jumlah durasi
 *   scene-scene sebelumnya (transisi tidak memotong durasi total).
 */

// ===== Pengaturan umum =====
export const FPS = 30;
export const LEBAR = 1920;
export const TINGGI = 1080;
export const KATA_PER_MENIT = 130;
export const FRAME_TRANSISI = 15;
export const JEDA_DEFAULT = 0.6; // detik jeda antar kalimat
export const DURASI_HITUNG_MUNDUR = 5; // detik, untuk kuis

export type Tokoh = "Fikri" | "Aisyah" | "Bumi" | "Berdua";

export type BarisDialog = {
  tokoh: Tokoh;
  teks: string;
  /** Jeda (detik) sebelum baris ini dimulai. Default JEDA_DEFAULT. */
  jeda?: number;
};

export type Scene = {
  id: string; // dipakai untuk nama file scene_XX.mp4
  nomor: number;
  judul: string; // judul kecil di pojok layar (segmenting)
  durasiDetik: number;
  /** Kata kunci di layar, maks. 6–8 kata per baris (prinsip Mayer). */
  teksLayar: string[];
  /** Catatan visual untuk animator (tidak tampil di video). */
  visual: string;
  /** Detik saat baris dialog pertama dimulai. Default 1. */
  mulaiDialog?: number;
  dialog: BarisDialog[];
};

export const JUDUL_VIDEO = "Bumi Lagi Demam!";
export const SUBJUDUL_VIDEO = "Kenapa Bumi Makin Gerah?";

export const scenes: Scene[] = [
  {
    id: "scene_01",
    nomor: 1,
    judul: "Pembuka",
    durasiDetik: 18,
    teksLayar: ["Bumi Lagi Demam!", "Kenapa Bumi Makin Gerah?"],
    visual:
      "Halaman madrasah di Medan, pagi cerah. Judul muncul memantul. Fikri dan Aisyah melambai. Di akhir, Bumi kecil mengintip dari balik awan sambil bersin.",
    mulaiDialog: 2.5,
    dialog: [
      { tokoh: "Fikri", teks: "Assalamu'alaikum, teman-teman! Aku Fikri." },
      {
        tokoh: "Aisyah",
        teks: "Dan aku Aisyah! Hari ini kita mau menjenguk teman kita yang sedang sakit.",
      },
      { tokoh: "Fikri", teks: "Namanya... Bumi!", jeda: 1 },
    ],
  },
  {
    id: "scene_02",
    nomor: 2,
    judul: "Kok Gerah Sekali?",
    durasiDetik: 26,
    teksLayar: ["Siang terik di Medan", "Bumi juga demam!"],
    visual:
      "Jalanan Medan siang terik: matahari besar, becak motor dan mobil lewat, pohon tropis. Fikri berkeringat sambil mengipas pakai buku. Maskot Bumi muncul dengan termometer di mulut dan kompres di kepala.",
    dialog: [
      { tokoh: "Fikri", teks: "Aduh, gerahnya! Kok makin hari makin panas, ya?" },
      {
        tokoh: "Aisyah",
        teks: "Bukan cuma kita yang kepanasan, Fik. Lihat, Bumi juga sedang demam!",
        jeda: 1,
      },
      { tokoh: "Fikri", teks: "Hah? Bumi bisa demam? Kok bisa?", jeda: 1 },
      { tokoh: "Aisyah", teks: "Yuk, kita cari tahu bersama!" },
    ],
  },
  {
    id: "scene_03",
    nomor: 3,
    judul: "Tujuan Belajar",
    durasiDetik: 18,
    teksLayar: [
      "1. Menjelaskan efek rumah kaca",
      "2. Menyebutkan sumber gas karbon",
      "3. Memilih aksi kecil menjaga Bumi",
    ],
    visual:
      "Tiga kartu tujuan muncul satu per satu dengan ikon: selimut, asap, tangan menanam bibit. Kartu yang sedang dibacakan membesar sedikit (signaling).",
    mulaiDialog: 0.8,
    dialog: [
      { tokoh: "Aisyah", teks: "Setelah menonton video ini, kalian bisa:" },
      { tokoh: "Aisyah", teks: "Satu, menjelaskan apa itu efek rumah kaca." },
      {
        tokoh: "Aisyah",
        teks: "Dua, menyebutkan kegiatan yang menghasilkan gas karbon.",
      },
      { tokoh: "Aisyah", teks: "Tiga, memilih aksi kecil untuk menjaga Bumi." },
    ],
  },
  {
    id: "scene_04",
    nomor: 4,
    judul: "Apa Itu Efek Rumah Kaca?",
    durasiDetik: 42,
    teksLayar: [
      "Panas masuk, susah keluar",
      "Selimut gas menahan panas",
      "Efek Rumah Kaca",
    ],
    visual:
      "Bagian 1: mobil diparkir di bawah matahari, kaca tertutup, panah kuning masuk, panah merah memantul di dalam, termometer mobil naik. Bagian 2: pindah ke Bumi; panah kuning (sinar matahari) masuk, panah merah (panas) memantul dari permukaan, sebagian tertahan selimut gas. Bagian akhir: shot 3D-A (Blender) Bumi berputar dengan lapisan atmosfer.",
    dialog: [
      {
        tokoh: "Aisyah",
        teks: "Teman-teman, pernah masuk ke mobil yang lama diparkir di bawah terik matahari? Panas sekali, kan?",
      },
      {
        tokoh: "Fikri",
        teks: "Iya! Panas matahari bisa masuk lewat kaca, tapi susah keluar lagi.",
        jeda: 0.8,
      },
      {
        tokoh: "Aisyah",
        teks: "Bumi juga begitu. Bumi diselimuti udara yang mengandung gas-gas, misalnya gas karbon dioksida.",
        jeda: 1.5,
      },
      {
        tokoh: "Aisyah",
        teks: "Gas-gas ini seperti selimut. Ia menahan sebagian panas, supaya tidak lepas semua ke luar angkasa.",
      },
      {
        tokoh: "Aisyah",
        teks: "Peristiwa ini disebut efek rumah kaca.",
        jeda: 1,
      },
    ],
  },
  {
    id: "scene_05",
    nomor: 5,
    judul: "Selimut Bumi Itu Perlu",
    durasiDetik: 29,
    teksLayar: [
      "Tanpa selimut: Bumi membeku",
      "Selimut pas: Bumi nyaman",
      "Selimut terlalu tebal: Bumi demam",
    ],
    visual:
      "Tiga Bumi berjajar. Kiri: tanpa selimut, biru membeku, menggigil. Tengah: selimut tipis pas, tersenyum (dilingkari hijau berdenyut). Kanan: selimut tebal abu-abu, demam. Masing-masing disorot saat dibahas.",
    dialog: [
      {
        tokoh: "Fikri",
        teks: "Wah, kalau begitu efek rumah kaca itu buruk, dong?",
      },
      {
        tokoh: "Aisyah",
        teks: "Eits, tunggu dulu! Efek rumah kaca itu sebenarnya penting, lho.",
        jeda: 0.8,
      },
      {
        tokoh: "Aisyah",
        teks: "Tanpa selimut ini, Bumi akan sangat dingin dan membeku. Kalau selimutnya pas, Bumi terasa nyaman.",
      },
      {
        tokoh: "Aisyah",
        teks: "Masalahnya, kalau gasnya terlalu banyak, selimutnya jadi terlalu tebal. Bumi pun kegerahan dan demam.",
      },
    ],
  },
  {
    id: "scene_06",
    nomor: 6,
    judul: "Kuis 1",
    durasiDetik: 25,
    teksLayar: [
      "Benar atau Salah?",
      "Efek rumah kaca selalu buruk bagi Bumi.",
      "Pause dulu ya!",
      "SALAH",
    ],
    visual:
      "Kartu kuis dengan tombol BENAR dan SALAH. Hitung mundur 5-4-3-2-1 dalam lingkaran besar dengan tulisan 'Pause dulu ya!'. Lalu tombol SALAH menyala hijau dengan centang, Bumi tersenyum mengacungkan jempol.",
    mulaiDialog: 0.8,
    dialog: [
      {
        tokoh: "Fikri",
        teks: "Ayo kuis! Benar atau salah: efek rumah kaca selalu buruk bagi Bumi.",
      },
      { tokoh: "Fikri", teks: "Pause dulu ya!", jeda: 0.5 },
      {
        tokoh: "Aisyah",
        teks: "Jawabannya: SALAH! Efek rumah kaca itu perlu. Yang membuat Bumi demam adalah gas yang terlalu banyak.",
        jeda: DURASI_HITUNG_MUNDUR + 0.8,
      },
    ],
  },
  {
    id: "scene_07",
    nomor: 7,
    judul: "Gas Karbon di Sekitarku",
    durasiDetik: 45,
    teksLayar: [
      "Asap kendaraan bermotor",
      "Membakar sampah",
      "Listrik berlebihan",
      "Menebang pohon",
      "Pohon menyerap gas karbon!",
    ],
    visual:
      "Di bagian atas, Bumi dengan selimut. Empat kegiatan muncul bergantian di bawah (sepeda motor dan mobil, tumpukan sampah dibakar, kamar dengan lampu dan kipas menyala tanpa orang, pohon ditebang). Masing-masing mengeluarkan awan gas abu-abu kecil yang lucu, terbang ke atas, lalu selimut menebal satu tingkat. Di akhir, pohon utuh menyedot awan gas (panah hijau).",
    dialog: [
      {
        tokoh: "Fikri",
        teks: "Terus, dari mana gas karbon yang membuat selimut Bumi makin tebal?",
      },
      {
        tokoh: "Aisyah",
        teks: "Ternyata dari kegiatan kita sehari-hari! Pertama, asap kendaraan bermotor.",
        jeda: 0.8,
      },
      { tokoh: "Aisyah", teks: "Kedua, membakar sampah.", jeda: 1.5 },
      {
        tokoh: "Aisyah",
        teks: "Ketiga, memakai listrik berlebihan, misalnya lampu dan kipas yang lupa dimatikan. Banyak listrik dibuat dengan membakar batu bara.",
        jeda: 1.5,
      },
      { tokoh: "Aisyah", teks: "Keempat, menebang pohon.", jeda: 1.5 },
      {
        tokoh: "Fikri",
        teks: "Lho, kok menebang pohon?",
        jeda: 0.8,
      },
      {
        tokoh: "Aisyah",
        teks: "Karena pohon justru menyerap gas karbon dan menghasilkan oksigen untuk kita bernapas!",
      },
    ],
  },
  {
    id: "scene_08",
    nomor: 8,
    judul: "Kalau Bumi Demam...",
    durasiDetik: 30,
    teksLayar: [
      "Suhu makin panas",
      "Es kutub mencair",
      "Kemarau panjang dan banjir",
      "Hewan kehilangan rumah",
    ],
    visual:
      "Termometer besar naik. Shot 3D-B (Blender): bongkahan es dengan beruang kutub kartun, es menyusut dan air naik. Layar terbagi: sawah retak kering vs. jalan banjir. Orangutan dan beruang kutub kepanasan.",
    dialog: [
      {
        tokoh: "Fikri",
        teks: "Kalau Bumi terus demam, apa yang terjadi?",
      },
      { tokoh: "Aisyah", teks: "Suhu Bumi makin panas.", jeda: 0.8 },
      {
        tokoh: "Aisyah",
        teks: "Es di kutub mencair, sehingga air laut naik.",
        jeda: 1,
      },
      {
        tokoh: "Aisyah",
        teks: "Cuaca juga jadi kacau. Ada kemarau panjang, ada juga banjir.",
        jeda: 1,
      },
      {
        tokoh: "Aisyah",
        teks: "Hewan-hewan pun ikut kepanasan dan kehilangan rumahnya.",
        jeda: 1,
      },
    ],
  },
  {
    id: "scene_09",
    nomor: 9,
    judul: "Kita Khalifah di Bumi",
    durasiDetik: 30,
    teksLayar: [
      "QS. Al-Baqarah: 30",
      "Manusia sebagai khalifah di Bumi",
      "QS. Ar-Rum: 41",
      "Kerusakan karena perbuatan manusia",
    ],
    visual:
      "Kartu ayat (teks Arab dari assets/arab/ + arti). Fikri dan Aisyah duduk di serambi madrasah, merenung. Latar senja yang tenang.",
    dialog: [
      {
        tokoh: "Aisyah",
        teks: "Teman-teman, Allah menciptakan Bumi ini untuk kita.",
      },
      {
        tokoh: "Aisyah",
        teks: "Dalam surah Al-Baqarah ayat 30, Allah menjadikan manusia sebagai khalifah di Bumi. Artinya, kita bertugas menjaga dan merawatnya.",
      },
      {
        tokoh: "Aisyah",
        teks: "Dalam surah Ar-Rum ayat 41, Allah juga mengingatkan bahwa kerusakan di darat dan di laut terjadi karena perbuatan tangan manusia.",
        jeda: 1,
      },
      {
        tokoh: "Fikri",
        teks: "Berarti kita harus menjaga Bumi, ya!",
        jeda: 0.8,
      },
    ],
  },
  {
    id: "scene_10",
    nomor: 10,
    judul: "Kuis 2",
    durasiDetik: 28,
    teksLayar: [
      "Mana yang TIDAK menghasilkan gas karbon?",
      "A. Naik motor ke warung dekat rumah",
      "B. Bersepeda ke sekolah",
      "C. Membakar sampah",
      "Pause dulu ya!",
    ],
    visual:
      "Kartu kuis pilihan ganda dengan gambar kecil di tiap pilihan. Hitung mundur 5 detik. Pilihan B menyala hijau dengan centang, A dan C meredup.",
    mulaiDialog: 0.8,
    dialog: [
      {
        tokoh: "Fikri",
        teks: "Kuis kedua! Mana yang TIDAK menghasilkan gas karbon?",
      },
      {
        tokoh: "Fikri",
        teks: "A, naik motor ke warung dekat rumah. B, bersepeda ke sekolah. C, membakar sampah.",
        jeda: 0.5,
      },
      { tokoh: "Fikri", teks: "Pause dulu ya!", jeda: 0.5 },
      {
        tokoh: "Aisyah",
        teks: "Jawabannya B, bersepeda! Sepeda digerakkan tenaga kaki kita, jadi tidak ada asap.",
        jeda: DURASI_HITUNG_MUNDUR + 0.8,
      },
    ],
  },
  {
    id: "scene_11",
    nomor: 11,
    judul: "Aksi Kecil Kita",
    durasiDetik: 40,
    teksLayar: [
      "Matikan lampu",
      "Jalan kaki atau bersepeda",
      "Jangan bakar sampah",
      "Bawa botol minum sendiri",
      "Tanam pohon",
      "Menanam pohon bernilai sedekah",
    ],
    visual:
      "Fikri dan Aisyah melakukan aksi satu per satu. Setiap aksi: centang hijau muncul, selimut di pojok kanan atas menipis satu tingkat, termometer Bumi turun. Di akhir, kartu hadits menanam pohon.",
    mulaiDialog: 0.8,
    dialog: [
      {
        tokoh: "Aisyah",
        teks: "Kabar baiknya, kita bisa membantu Bumi sembuh dengan aksi kecil!",
      },
      {
        tokoh: "Fikri",
        teks: "Satu, matikan lampu dan kipas kalau tidak dipakai.",
      },
      {
        tokoh: "Aisyah",
        teks: "Dua, jalan kaki atau bersepeda kalau tempatnya dekat.",
      },
      { tokoh: "Fikri", teks: "Tiga, jangan membakar sampah." },
      {
        tokoh: "Aisyah",
        teks: "Empat, bawa botol minum sendiri supaya sampah plastik berkurang.",
      },
      { tokoh: "Fikri", teks: "Lima, tanam pohon!" },
      {
        tokoh: "Aisyah",
        teks: "Rasulullah ﷺ bersabda, pohon yang kita tanam lalu dimakan buahnya oleh makhluk lain, menjadi sedekah bagi kita.",
        jeda: 1,
      },
    ],
  },
  {
    id: "scene_12",
    nomor: 12,
    judul: "Rangkuman",
    durasiDetik: 22,
    teksLayar: [
      "Efek rumah kaca = selimut Bumi",
      "Gas karbon membuat selimut terlalu tebal",
      "Aksi kecil menyembuhkan Bumi",
    ],
    visual:
      "Bumi sudah sembuh, segar, tersenyum, selimut tipis pas. Tiga poin rangkuman muncul satu per satu dengan ikon yang sama seperti kartu tujuan (selimut, asap, tangan menanam).",
    mulaiDialog: 0.8,
    dialog: [
      { tokoh: "Aisyah", teks: "Yuk, kita ingat lagi!" },
      {
        tokoh: "Aisyah",
        teks: "Satu, efek rumah kaca itu seperti selimut Bumi.",
      },
      {
        tokoh: "Fikri",
        teks: "Dua, gas karbon dari kegiatan manusia membuat selimutnya terlalu tebal.",
      },
      {
        tokoh: "Aisyah",
        teks: "Tiga, aksi kecil kita bisa membantu Bumi sembuh.",
      },
      { tokoh: "Bumi", teks: "Terima kasih, teman-teman!", jeda: 0.8 },
    ],
  },
  {
    id: "scene_13",
    nomor: 13,
    judul: "Refleksi",
    durasiDetik: 22,
    teksLayar: [
      "Aksi kecil apa yang akan kamu lakukan hari ini?",
      "Ayo jadi khalifah penjaga Bumi!",
    ],
    visual:
      "Pertanyaan refleksi dengan ikon lampu ide dan ruang kosong untuk berpikir (3 detik hening). Fikri, Aisyah, dan Bumi melambai. Lalu kredit: nama tim, prodi, kampus, sumber materi.",
    mulaiDialog: 0.8,
    dialog: [
      {
        tokoh: "Fikri",
        teks: "Sekarang coba pikirkan: aksi kecil apa yang akan kamu lakukan hari ini?",
      },
      {
        tokoh: "Aisyah",
        teks: "Ayo jadi khalifah penjaga Bumi!",
        jeda: 3,
      },
      {
        tokoh: "Berdua",
        teks: "Wassalamu'alaikum warahmatullahi wabarakatuh!",
      },
    ],
  },
];

// ===== Kredit (diisi sendiri) =====
export const kredit = {
  tim: "[NAMA TIM / NAMA ANGGOTA]",
  prodi: "Pendidikan Guru Madrasah Ibtidaiyah (PGMI)",
  kampus: "[NAMA KAMPUS]",
  sumber: [
    "Buku Siswa IPAS Kelas IV, Kurikulum Merdeka (Kemendikbudristek)",
    "Al-Qur'an dan Terjemahannya (Kementerian Agama RI)",
  ],
  catatan: "Semua gambar dan animasi dibuat sendiri oleh tim.",
};

// ===== Fungsi bantu waktu =====

/** Hitung jumlah kata (untuk perkiraan lama bicara). */
export const hitungKata = (teks: string): number =>
  teks
    .replace(/ﷺ/g, " shallallahu alaihi wasallam ")
    .split(/\s+/)
    .filter((k) => /[\p{L}\p{N}]/u.test(k)).length;

/** Lama bicara (detik) satu baris pada KATA_PER_MENIT, minimal 1 detik. */
export const lamaBicara = (teks: string): number =>
  Math.max(1, (hitungKata(teks) / KATA_PER_MENIT) * 60);

export type BarisBerwaktu = BarisDialog & {
  mulai: number; // detik sejak awal scene
  selesai: number;
};

/** Waktu mulai/selesai tiap baris dialog dalam scene (detik, relatif scene). */
export const waktuDialog = (scene: Scene): BarisBerwaktu[] => {
  let t = scene.mulaiDialog ?? 1;
  return scene.dialog.map((baris, i) => {
    const mulai = i === 0 ? t : t + (baris.jeda ?? JEDA_DEFAULT);
    const selesai = mulai + lamaBicara(baris.teks);
    t = selesai;
    return { ...baris, mulai, selesai };
  });
};

/** Detik mulai tiap scene di video akhir. */
export const mulaiScene = (index: number): number =>
  scenes.slice(0, index).reduce((a, s) => a + s.durasiDetik, 0);

export const totalDetik = (): number =>
  scenes.reduce((a, s) => a + s.durasiDetik, 0);

export const detikKeFrame = (detik: number): number => Math.round(detik * FPS);
