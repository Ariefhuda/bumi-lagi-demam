/**
 * theme.ts — palet warna, font, dan ukuran yang dipakai di SEMUA scene.
 * Ganti warna di sini, semua karakter dan latar ikut berubah.
 * (Palet yang sama dipakai untuk shot Blender supaya 3D menyatu dengan 2D.)
 */
import { loadFont } from "@remotion/google-fonts/Baloo2";

const { fontFamily } = loadFont("normal", {
  weights: ["500", "700", "800"],
  subsets: ["latin"],
});

export const FONT = fontFamily;

export const warna = {
  // garis tepi semua gambar (cokelat tua, lebih lembut dari hitam)
  garis: "#3A2A22",
  teks: "#2B2D42",
  putih: "#FFFFFF",
  krem: "#FFF6E5",

  // langit & cahaya
  langit: "#8ED6FF",
  langitBawah: "#D9F2FF",
  langitTerik: "#FFE7A8",
  matahari: "#FFD23F",
  matahariSinar: "#FFE98A",
  awan: "#FFFFFF",

  // alam
  daun: "#5CC26B",
  daunTua: "#3E9E50",
  batang: "#9A6B47",
  tanah: "#C9A27A",
  rumput: "#8BD670",
  jalan: "#7D828C",
  jalanGaris: "#F4F1E8",
  trotoar: "#D8CFC0",

  // karakter
  kulit: "#EDB98F",
  kulitBayang: "#D89D72",
  pipi: "#F5938B",
  rambut: "#3A2A22",
  mulutDalam: "#8E3B3B",
  lidah: "#F27D7D",
  seragam: "#3DAA63", // hijau seragam MI
  seragamTua: "#257A45",
  celana: "#2E5E43",
  peci: "#FFFFFF",
  jilbab: "#A7DDF5", // biru muda
  jilbabTua: "#72C2E6",
  sepatu: "#3A3A48",

  // Bumi
  laut: "#3FA9E6",
  lautTua: "#2A86C2",
  darat: "#6CCB5F",
  daratTua: "#4CA845",
  es: "#E6F6FF",

  // panas & gas
  panas: "#F0533F", // panah panas / demam
  oranye: "#FF9F43",
  sinar: "#FFC93C", // panah sinar matahari
  gas: "#A7AFB8",
  gasTua: "#7C858F",
  selimutTipis: "#A8DEFF",
  selimutSedang: "#BFC7D1",
  selimutTebal: "#C98B80",

  // umpan balik kuis
  benar: "#38B56A",
  salah: "#E8574A",
  kuning: "#FFD23F",
  ungu: "#8E7CF0",
};

export const ukuran = {
  tebalGaris: 5,
  teksJudul: 120,
  teksBesar: 72,
  teksSedang: 54,
  teksKecil: 40,
  judulPojok: 34,
};
