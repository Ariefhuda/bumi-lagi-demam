/**
 * rig.tsx — "tulang" gambar gaya v2.
 *
 * Teknik yang dipakai supaya tidak kaku seperti template:
 * - Tungkai (lengan/kaki) digambar sebagai satu bentuk menyatu:
 *   semua garis tepi dulu, lalu semua isi → sendi tidak kelihatan.
 * - Lebar tungkai mengecil ke ujung (pangkal tebal, pergelangan tipis).
 * - Bayangan cel-shading 1 tingkat di sisi yang jauh dari cahaya.
 * - Tangan punya jari (santai, buka, tunjuk, kepal, pegang).
 * - Mata: iris cokelat, dua kilau, garis bulu mata tebal di kelopak atas.
 * - Mulut bicara memakai "viseme" (bentuk A, E, O, U, M) yang berganti
 *   tiap 3 frame, seperti animasi tangan (animating on threes).
 *
 * Cahaya utama datang dari KANAN ATAS untuk semua karakter.
 */
import React, { useId } from "react";
import { random } from "remotion";
import { warna } from "../../theme";

export const GARIS = "#2E211B";
export const TEBAL = 5;

export type P = [number, number];

/** Vektor arah untuk sudut (0 = ke bawah, positif = searah jarum jam). */
export const arah = (a: number): P => {
  const r = (a * Math.PI) / 180;
  return [-Math.sin(r), Math.cos(r)];
};
export const maju = (p: P, a: number, l: number): P => {
  const d = arah(a);
  return [p[0] + d[0] * l, p[1] + d[1] * l];
};
const garisP = (a: P, b: P) => `M ${a[0]} ${a[1]} L ${b[0]} ${b[1]}`;

// ------------------------------------------------------------------
// Tungkai menyatu
// ------------------------------------------------------------------

export type Ruas = { dari: P; ke: P; lebar: number; warna: string; bayang?: string };

/**
 * Gambar beberapa ruas sebagai SATU bentuk: pass garis tepi, pass isi,
 * lalu pass bayangan (digeser ke sisi gelap).
 * sisiBayang: 1 = bayangan di kiri arah tungkai, -1 = di kanan.
 */
export const Tungkai: React.FC<{ ruas: Ruas[]; sisiBayang?: 1 | -1; tebalGaris?: number }> = ({
  ruas,
  sisiBayang = 1,
  tebalGaris = TEBAL,
}) => (
  <g strokeLinecap="round" strokeLinejoin="round" fill="none">
    {ruas.map((r, i) => (
      <path key={`o${i}`} d={garisP(r.dari, r.ke)} stroke={GARIS} strokeWidth={r.lebar + tebalGaris * 2} />
    ))}
    {ruas.map((r, i) => (
      <path key={`i${i}`} d={garisP(r.dari, r.ke)} stroke={r.warna} strokeWidth={r.lebar} />
    ))}
    {ruas.map((r, i) => {
      if (!r.bayang) return null;
      const dx = r.ke[0] - r.dari[0];
      const dy = r.ke[1] - r.dari[1];
      const L = Math.hypot(dx, dy) || 1;
      // normal ke samping
      const nx = (-dy / L) * r.lebar * 0.27 * sisiBayang;
      const ny = (dx / L) * r.lebar * 0.27 * sisiBayang;
      return (
        <path
          key={`b${i}`}
          d={garisP([r.dari[0] + nx, r.dari[1] + ny], [r.ke[0] + nx, r.ke[1] + ny])}
          stroke={r.bayang}
          strokeWidth={r.lebar * 0.42}
        />
      );
    })}
  </g>
);

// ------------------------------------------------------------------
// Tangan
// ------------------------------------------------------------------

export type JenisTangan = "santai" | "buka" | "tunjuk" | "kepal" | "pegang";

const Kapsul: React.FC<{ a: P; b: P; w: number; c: string }> = ({ a, b, w, c }) => (
  <>
    <path d={garisP(a, b)} stroke={GARIS} strokeWidth={w + 7} strokeLinecap="round" />
    <path d={garisP(a, b)} stroke={c} strokeWidth={w} strokeLinecap="round" />
  </>
);

/**
 * Tangan digambar di koordinat lokal: pergelangan di (0,0), jari ke arah +y.
 * `cermin` membalik ibu jari ke sisi lain.
 */
export const Tangan: React.FC<{
  di: P;
  sudut: number;
  jenis: JenisTangan;
  skala?: number;
  cermin?: boolean;
  kulit?: string;
  bayang?: string;
}> = ({ di, sudut, jenis, skala = 1, cermin = false, kulit = warna.kulit, bayang = warna.kulitBayang }) => {
  const sx = cermin ? -skala : skala;
  let isi: React.ReactNode;
  switch (jenis) {
    case "buka": {
      const jari: Array<[number, number]> = [
        [-26, 17],
        [-9, 20],
        [8, 20],
        [24, 16],
      ];
      isi = (
        <g>
          {/* ibu jari */}
          <Kapsul a={[10, 8]} b={[26, 2]} w={9} c={kulit} />
          {jari.map(([a, l], i) => (
            <Kapsul key={i} a={[(i - 1.5) * 5.5, 18]} b={maju([(i - 1.5) * 5.5, 18], -a * 0.9, l)} w={8} c={kulit} />
          ))}
          <ellipse cx={0} cy={14} rx={14} ry={13} fill={kulit} stroke={GARIS} strokeWidth={TEBAL - 1} />
          {/* tutup sambungan jari */}
          {jari.map(([a], i) => (
            <path key={`t${i}`} d={garisP([(i - 1.5) * 5.5, 18], maju([(i - 1.5) * 5.5, 18], -a * 0.9, 6))} stroke={kulit} strokeWidth={8} strokeLinecap="round" />
          ))}
          <path d="M -9 8 Q -2 14 -6 22" fill="none" stroke={bayang} strokeWidth={3} strokeLinecap="round" />
        </g>
      );
      break;
    }
    case "tunjuk":
      isi = (
        <g>
          <Kapsul a={[3, 18]} b={[4, 46]} w={8.5} c={kulit} />
          <path d="M -13 4 C -17 14 -15 26 -6 30 C 2 33 12 30 14 22 C 16 12 13 4 8 0 Z" fill={kulit} stroke={GARIS} strokeWidth={TEBAL - 1} strokeLinejoin="round" />
          <path d={garisP([3, 18], [3.5, 24])} stroke={kulit} strokeWidth={8.5} strokeLinecap="round" />
          <path d="M -10 20 Q -4 24 0 22 M -11 13 Q -5 17 -1 15" fill="none" stroke={bayang} strokeWidth={2.6} strokeLinecap="round" />
          <Kapsul a={[11, 10]} b={[13, 19]} w={8} c={kulit} />
        </g>
      );
      break;
    case "kepal":
      isi = (
        <g>
          <path d="M -13 2 C -18 12 -16 28 -4 31 C 6 33 15 28 15 18 C 15 8 11 2 6 0 Z" fill={kulit} stroke={GARIS} strokeWidth={TEBAL - 1} strokeLinejoin="round" />
          <path d="M -12 14 Q -4 18 4 16 M -11 22 Q -3 26 6 24" fill="none" stroke={bayang} strokeWidth={2.6} strokeLinecap="round" />
          <Kapsul a={[10, 8]} b={[11, 18]} w={8} c={kulit} />
        </g>
      );
      break;
    case "pegang":
      isi = (
        <g>
          <path d="M -13 2 C -18 12 -16 26 -4 29 C 6 31 15 26 15 16 C 15 8 11 2 6 0 Z" fill={kulit} stroke={GARIS} strokeWidth={TEBAL - 1} strokeLinejoin="round" />
          <Kapsul a={[-14, 22]} b={[-16, 30]} w={7} c={kulit} />
          <Kapsul a={[12, 8]} b={[16, 16]} w={8} c={kulit} />
        </g>
      );
      break;
    case "santai":
    default:
      isi = (
        <g>
          <Kapsul a={[9, 6]} b={[14, 18]} w={8.5} c={kulit} />
          <path d="M -12 0 C -16 12 -15 28 -7 34 C -1 38 8 36 11 28 C 14 18 13 8 9 0 Z" fill={kulit} stroke={GARIS} strokeWidth={TEBAL - 1} strokeLinejoin="round" />
          <path d="M -6 22 Q -5 30 -2 34 M 1 22 Q 2 29 4 33" fill="none" stroke={bayang} strokeWidth={2.6} strokeLinecap="round" />
        </g>
      );
  }
  return <g transform={`translate(${di[0]} ${di[1]}) rotate(${sudut}) scale(${sx} ${skala})`}>{isi}</g>;
};

// ------------------------------------------------------------------
// Mata
// ------------------------------------------------------------------

export const MataV2: React.FC<{
  cx: number;
  cy: number;
  /** 1 = mata dekat, <1 = mata jauh (lebih sempit karena sudut ¾). */
  lebarRelatif?: number;
  skala?: number;
  /** 0..1 kelopak atas menutup. */
  tutup?: number;
  /** 0..1 pipi naik menutup bawah mata (senyum lebar). */
  sipit?: number;
  lihat?: P;
  iris?: string;
  kulit?: string;
}> = ({ cx, cy, lebarRelatif = 1, skala = 1, tutup = 0, sipit = 0, lihat = [0, 0], iris = "#6B4226", kulit = warna.kulit }) => {
  const id = useId().replace(/:/g, "");
  const rx = 14 * lebarRelatif;
  const ry = 18;
  const t = Math.min(1, Math.max(0, tutup));
  const yKelopak = -ry + 2 * ry * t; // tepi kelopak atas
  const yBawah = ry - 2 * ry * sipit * 0.6;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${skala})`}>
      <defs>
        <clipPath id={`m${id}`}>
          <ellipse rx={rx} ry={ry} />
        </clipPath>
      </defs>
      <ellipse rx={rx} ry={ry} fill="#FFFFFF" />
      <g clipPath={`url(#m${id})`}>
        <circle cx={lihat[0] * lebarRelatif} cy={lihat[1] + 2} r={11.5} fill={iris} />
        <circle cx={lihat[0] * lebarRelatif} cy={lihat[1] + 2} r={6} fill={GARIS} />
        <circle cx={lihat[0] * lebarRelatif + 4} cy={lihat[1] - 3} r={4} fill="#FFFFFF" />
        <circle cx={lihat[0] * lebarRelatif - 4} cy={lihat[1] + 7} r={1.8} fill="#FFFFFF" />
        {/* kelopak atas & bawah (warna kulit) */}
        <rect x={-rx - 4} y={-ry - 4} width={rx * 2 + 8} height={yKelopak + ry + 4} fill={kulit} />
        <rect x={-rx - 4} y={yBawah} width={rx * 2 + 8} height={ry * 2} fill={kulit} />
      </g>
      {/* garis bulu mata atas: tebal, dengan ujung luar sedikit melentik */}
      {t < 0.95 ? (
        <path
          d={`M ${-rx - 1} ${yKelopak + 4 - (1 - t) * 3} Q ${-rx * 0.2} ${yKelopak - 5 * (1 - t)} ${rx + 1} ${yKelopak + 2} L ${rx + 5} ${yKelopak - 2}`}
          fill="none"
          stroke={GARIS}
          strokeWidth={4.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path d={`M ${-rx} 2 Q 0 8 ${rx + 2} 2`} fill="none" stroke={GARIS} strokeWidth={4.5} strokeLinecap="round" />
      )}
      {sipit > 0.05 ? (
        <path d={`M ${-rx + 2} ${yBawah + 1} Q 0 ${yBawah - 4} ${rx - 2} ${yBawah + 1}`} fill="none" stroke={GARIS} strokeWidth={2.5} strokeLinecap="round" />
      ) : null}
    </g>
  );
};

/** Alis meruncing (pangkal dalam tebal). sudut>0 = serius, <0 = sedih. */
export const AlisV2: React.FC<{ cx: number; cy: number; naik?: number; sudut?: number; cermin?: boolean; skala?: number }> = ({
  cx,
  cy,
  naik = 0,
  sudut = 0,
  cermin = false,
  skala = 1,
}) => (
  <path
    d="M -15 3 C -9 -5 6 -7 15 -2 C 7 -3 -6 -1 -14 7 Z"
    transform={`translate(${cx} ${cy - naik}) scale(${cermin ? -skala : skala} ${skala}) rotate(${sudut})`}
    fill={GARIS}
    stroke={GARIS}
    strokeWidth={1.5}
    strokeLinejoin="round"
  />
);

// ------------------------------------------------------------------
// Mulut
// ------------------------------------------------------------------

export type BentukMulutV2 = "tutup" | "senyum" | "tawa" | "A" | "E" | "O" | "U" | "cemberut" | "miring";

const VISEME: BentukMulutV2[] = ["A", "E", "O", "tutup", "A", "U", "E", "A", "tutup"];

/** Bentuk mulut saat bicara, berganti tiap 3 frame (on threes). */
export const visemeBicara = (frame: number, benih: string): BentukMulutV2 => {
  const k = Math.floor(frame / 3);
  return VISEME[Math.floor(random(`${benih}-${k}`) * VISEME.length)];
};

export const MulutV2: React.FC<{ cx: number; cy: number; bentuk: BentukMulutV2; skala?: number }> = ({ cx, cy, bentuk, skala = 1 }) => {
  const dalam = warna.mulutDalam;
  const g = (d: React.ReactNode) => <g transform={`translate(${cx} ${cy}) scale(${skala})`}>{d}</g>;
  const isiMulut = (d: string, gigi = false, lidah = true) => {
    const id = `mul-${bentuk}`;
    return (
      <>
        <defs>
          <clipPath id={id}>
            <path d={d} />
          </clipPath>
        </defs>
        <path d={d} fill={dalam} />
        <g clipPath={`url(#${id})`}>
          {gigi ? <rect x={-20} y={-12} width={40} height={8} fill="#FFFFFF" /> : null}
          {lidah ? <ellipse cx={0} cy={16} rx={10} ry={7} fill={warna.lidah} /> : null}
        </g>
        <path d={d} fill="none" stroke={GARIS} strokeWidth={3.5} strokeLinejoin="round" />
      </>
    );
  };
  switch (bentuk) {
    case "tutup":
      return g(<path d="M -11 0 Q 0 4 12 -1" fill="none" stroke={GARIS} strokeWidth={4} strokeLinecap="round" />);
    case "senyum":
      return g(<path d="M -15 -4 Q -2 11 15 -5" fill="none" stroke={GARIS} strokeWidth={4.2} strokeLinecap="round" />);
    case "cemberut":
      return g(<path d="M -12 5 Q 0 -4 12 4" fill="none" stroke={GARIS} strokeWidth={4} strokeLinecap="round" />);
    case "miring":
      return g(<path d="M -10 3 Q 3 2 12 -5" fill="none" stroke={GARIS} strokeWidth={4} strokeLinecap="round" />);
    case "tawa":
      return g(isiMulut("M -17 -5 Q 0 -2 17 -6 Q 13 19 0 21 Q -13 19 -17 -5 Z", true));
    case "A":
      return g(isiMulut("M -11 -3 Q 0 -6 11 -3 Q 10 15 0 17 Q -10 15 -11 -3 Z", true));
    case "E":
      return g(isiMulut("M -15 -2 Q 0 -5 15 -2 Q 11 9 0 10 Q -11 9 -15 -2 Z", true, false));
    case "O":
      return g(isiMulut("M 0 -8 C 8 -8 9 2 8 6 C 7 12 -7 12 -8 6 C -9 2 -8 -8 0 -8 Z", false));
    case "U":
      return g(isiMulut("M 0 -5 C 5 -5 6 1 5 3 C 4 7 -4 7 -5 3 C -6 1 -5 -5 0 -5 Z", false, false));
  }
};

// ------------------------------------------------------------------
// Animasi: perpindahan pose dengan antisipasi + overshoot
// ------------------------------------------------------------------

/**
 * Nilai 0→1 untuk berpindah pose, dengan antisipasi (mundur sedikit
 * dulu) lalu pegas yang melewati target (overshoot) dan kembali.
 * `tunda` = frame keterlambatan (untuk follow-through lengan bawah).
 */
export const transisiPose = (frame: number, mulai: number, tunda = 0): number => {
  const f = frame - mulai - tunda;
  const ANT = 6;
  if (f <= 0) return 0;
  if (f < ANT) return -0.12 * Math.sin((Math.PI * f) / ANT);
  const t = (f - ANT) / 30;
  // pegas teredam: 1 - e^{-kt} cos(wt)
  return 1 - Math.exp(-5.2 * t) * Math.cos(9 * t);
};

export const campur = (a: number, b: number, t: number) => a + (b - a) * t;
