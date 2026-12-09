/**
 * bagian.tsx — potongan gambar yang dipakai bersama oleh Fikri dan Aisyah:
 * mata (bisa berkedip), alis, mulut (bisa bicara), lengan (bisa berpose),
 * dan keringat. Semua digambar dengan SVG.
 */
import React from "react";
import { warna, ukuran } from "../theme";

export type Ekspresi = "senang" | "heran" | "berpikir" | "menunjuk" | "sedih";
export type Pose = "diam" | "melambai" | "menunjuk" | "berpikir" | "mengipas";

export const DAFTAR_EKSPRESI: Ekspresi[] = [
  "senang",
  "heran",
  "berpikir",
  "menunjuk",
  "sedih",
];

const G = warna.garis;
const T = ukuran.tebalGaris;

// ---------- Animasi idle ----------

/** Nilai 0..1 kelopak mata tertutup. Berkedip kira-kira tiap 3,5 detik. */
export const nilaiKedip = (frame: number, offset = 0): number => {
  const siklus = 105;
  const f = (frame + offset) % siklus;
  if (f < 3) return f / 3;
  if (f < 6) return 1 - (f - 3) / 3;
  return 0;
};

/** Seberapa lebar mulut terbuka saat bicara (0..1), gerak acak tapi halus. */
export const nilaiBicara = (frame: number): number => {
  const v =
    0.55 +
    0.3 * Math.sin(frame * 0.85) +
    0.25 * Math.sin(frame * 0.37 + 1.3);
  return Math.max(0.1, Math.min(1, v));
};

/** Gerak napas pelan (-1..1). */
export const napas = (frame: number, offset = 0) =>
  Math.sin((frame + offset) / 18);

// ---------- Mata ----------

export const Mata: React.FC<{
  cx: number;
  cy: number;
  kedip: number; // 0 = terbuka, 1 = tertutup
  lihatX?: number;
  lihatY?: number;
  skala?: number;
  sayu?: number; // 0..1, kelopak atas turun (lelah / demam)
}> = ({ cx, cy, kedip, lihatX = 0, lihatY = 0, skala = 1, sayu = 0 }) => {
  const rx = 13 * skala;
  const ry = 16 * skala;
  const buka = Math.max(0.08, 1 - Math.max(kedip, sayu * 0.55));
  return (
    <g transform={`translate(${cx} ${cy}) scale(1 ${buka})`}>
      <ellipse rx={rx} ry={ry} fill={warna.putih} stroke={G} strokeWidth={3} />
      <circle cx={lihatX * skala} cy={lihatY * skala} r={8 * skala} fill={G} />
      <circle
        cx={lihatX * skala + 3 * skala}
        cy={lihatY * skala - 3 * skala}
        r={2.8 * skala}
        fill={warna.putih}
      />
    </g>
  );
};

// ---------- Alis ----------

/** sudut > 0 = ujung dalam turun (serius); < 0 = ujung dalam naik (sedih). */
export const Alis: React.FC<{
  cx: number;
  cy: number;
  sisi: "kiri" | "kanan";
  naik?: number;
  sudut?: number;
  warnaAlis?: string;
}> = ({ cx, cy, sisi, naik = 0, sudut = 0, warnaAlis = G }) => {
  const r = sisi === "kiri" ? sudut : -sudut;
  return (
    <path
      d="M -13 2 Q 0 -5 13 2"
      transform={`translate(${cx} ${cy - 30 - naik}) rotate(${r})`}
      fill="none"
      stroke={warnaAlis}
      strokeWidth={5}
      strokeLinecap="round"
    />
  );
};

// ---------- Mulut ----------

export type BentukMulut = "senyum" | "tawa" | "o" | "miring" | "cemberut";

export const Mulut: React.FC<{
  cx: number;
  cy: number;
  bentuk: BentukMulut;
  bicara?: number; // >0 = sedang bicara (lebar bukaan)
  skala?: number;
}> = ({ cx, cy, bentuk, bicara = 0, skala = 1 }) => {
  const t = `translate(${cx} ${cy}) scale(${skala})`;
  if (bicara > 0) {
    // mulut bicara: lonjong terbuka, tetap tersenyum di sudutnya
    const ry = 3 + 13 * bicara;
    return (
      <g transform={t}>
        <path
          d={`M -17 0 Q 0 ${ry * 2.1} 17 0 Q 0 ${-ry * 0.35} -17 0 Z`}
          fill={warna.mulutDalam}
          stroke={G}
          strokeWidth={3.5}
          strokeLinejoin="round"
        />
        {bicara > 0.45 ? (
          <ellipse cx={0} cy={ry * 0.9} rx={8} ry={ry * 0.35} fill={warna.lidah} />
        ) : null}
      </g>
    );
  }
  switch (bentuk) {
    case "senyum":
      return (
        <path
          d="M -20 -2 Q 0 18 20 -2"
          transform={t}
          fill="none"
          stroke={G}
          strokeWidth={T}
          strokeLinecap="round"
        />
      );
    case "tawa":
      return (
        <g transform={t}>
          <path
            d="M -23 -4 Q 0 30 23 -4 Z"
            fill={warna.mulutDalam}
            stroke={G}
            strokeWidth={4}
            strokeLinejoin="round"
          />
          <path d="M -10 12 Q 0 5 10 12 Q 0 20 -10 12 Z" fill={warna.lidah} />
        </g>
      );
    case "o":
      return (
        <ellipse
          cx={cx}
          cy={cy + 4}
          rx={8 * skala}
          ry={11 * skala}
          fill={warna.mulutDalam}
          stroke={G}
          strokeWidth={3.5}
        />
      );
    case "miring":
      return (
        <path
          d="M -13 4 Q 2 -1 15 -5"
          transform={t}
          fill="none"
          stroke={G}
          strokeWidth={T}
          strokeLinecap="round"
        />
      );
    case "cemberut":
      return (
        <path
          d="M -17 8 Q 0 -6 17 8"
          transform={t}
          fill="none"
          stroke={G}
          strokeWidth={T}
          strokeLinecap="round"
        />
      );
  }
};

// ---------- Pengaturan wajah per ekspresi ----------

export type SetelanWajah = {
  alisKiri: { naik: number; sudut: number };
  alisKanan: { naik: number; sudut: number };
  mulut: BentukMulut;
  lihat: [number, number];
  skalaMata: number;
};

export const setelanWajah: Record<Ekspresi, SetelanWajah> = {
  senang: {
    alisKiri: { naik: 3, sudut: -4 },
    alisKanan: { naik: 3, sudut: -4 },
    mulut: "tawa",
    lihat: [0, 1],
    skalaMata: 1,
  },
  heran: {
    alisKiri: { naik: 10, sudut: -6 },
    alisKanan: { naik: 14, sudut: -10 },
    mulut: "o",
    lihat: [0, 0],
    skalaMata: 1.15,
  },
  berpikir: {
    alisKiri: { naik: 9, sudut: -8 },
    alisKanan: { naik: 0, sudut: 10 },
    mulut: "miring",
    lihat: [4, -5],
    skalaMata: 1,
  },
  menunjuk: {
    alisKiri: { naik: 6, sudut: 0 },
    alisKanan: { naik: 6, sudut: 0 },
    mulut: "senyum",
    lihat: [4, 0],
    skalaMata: 1.05,
  },
  sedih: {
    alisKiri: { naik: 4, sudut: -16 },
    alisKanan: { naik: 4, sudut: -16 },
    mulut: "cemberut",
    lihat: [0, 4],
    skalaMata: 0.95,
  },
};

/** Pose bawaan dari ekspresi (bisa ditimpa lewat prop `pose`). */
export const poseDariEkspresi = (e: Ekspresi): Pose =>
  e === "menunjuk" ? "menunjuk" : e === "berpikir" ? "berpikir" : "diam";

// ---------- Lengan ----------

export type Tangan = "kepal" | "tunjuk" | "buka";

/**
 * Lengan dua ruas. Sudut 0 = lurus ke bawah, positif = berputar searah jarum
 * jam (ke kiri layar). `sudutBawah` relatif terhadap lengan atas.
 */
export const Lengan: React.FC<{
  x: number;
  y: number;
  sudutAtas: number;
  sudutBawah: number;
  warnaLenganAtas: string;
  warnaLenganBawah: string;
  tangan?: Tangan;
  pegang?: React.ReactNode; // benda di tangan (misal kipas)
}> = ({
  x,
  y,
  sudutAtas,
  sudutBawah,
  warnaLenganAtas,
  warnaLenganBawah,
  tangan = "kepal",
  pegang,
}) => {
  return (
    <g transform={`translate(${x} ${y}) rotate(${sudutAtas})`}>
      <rect
        x={-17}
        y={-10}
        width={34}
        height={80}
        rx={17}
        fill={warnaLenganAtas}
        stroke={G}
        strokeWidth={T}
      />
      <g transform={`translate(0 62) rotate(${sudutBawah})`}>
        <rect
          x={-15}
          y={-8}
          width={30}
          height={70}
          rx={15}
          fill={warnaLenganBawah}
          stroke={G}
          strokeWidth={T}
        />
        <g transform="translate(0 66)">
          {pegang}
          {tangan === "tunjuk" ? (
            <rect
              x={-6}
              y={4}
              width={12}
              height={32}
              rx={6}
              fill={warna.kulit}
              stroke={G}
              strokeWidth={4}
            />
          ) : null}
          <circle
            r={tangan === "buka" ? 19 : 17}
            fill={warna.kulit}
            stroke={G}
            strokeWidth={T}
          />
          {tangan === "buka" ? (
            <path
              d="M -8 10 L -8 18 M 0 12 L 0 20 M 8 10 L 8 18"
              stroke={G}
              strokeWidth={3}
              strokeLinecap="round"
            />
          ) : null}
        </g>
      </g>
    </g>
  );
};

/** Sudut lengan [atas, bawah] untuk tiap pose. kiri = lengan di sisi kiri layar. */
export const sudutPose = (
  pose: Pose,
  frame: number,
): {
  kiri: [number, number];
  kanan: [number, number];
  tanganKanan: Tangan;
  tanganKiri: Tangan;
} => {
  const goyang = Math.sin(frame / 5);
  switch (pose) {
    case "melambai":
      return {
        kiri: [12, -8],
        kanan: [-110, -55 + goyang * 18],
        tanganKiri: "kepal",
        tanganKanan: "buka",
      };
    case "menunjuk":
      return {
        kiri: [12, -8],
        kanan: [-95, -8],
        tanganKiri: "kepal",
        tanganKanan: "tunjuk",
      };
    case "berpikir":
      return {
        kiri: [12, -8],
        kanan: [22, 140],
        tanganKiri: "kepal",
        tanganKanan: "kepal",
      };
    case "mengipas":
      return {
        kiri: [-30, 175 + goyang * 18],
        kanan: [-12, 8],
        tanganKiri: "kepal",
        tanganKanan: "kepal",
      };
    case "diam":
    default:
      return {
        kiri: [12, -8],
        kanan: [-12, 8],
        tanganKiri: "kepal",
        tanganKanan: "kepal",
      };
  }
};

/** Kipas dari buku tulis, dipegang saat pose "mengipas". */
export const KipasBuku: React.FC = () => (
  <g transform="rotate(180) translate(-4 -6)">
    <rect
      x={-30}
      y={-70}
      width={60}
      height={80}
      rx={6}
      fill={warna.krem}
      stroke={G}
      strokeWidth={4}
    />
    <path
      d="M -20 -52 H 20 M -20 -38 H 20 M -20 -24 H 14"
      stroke={warna.jilbabTua}
      strokeWidth={3}
      strokeLinecap="round"
    />
  </g>
);

// ---------- Keringat ----------

/** Tetes keringat yang jatuh berulang di sekitar titik (x, y). */
export const Keringat: React.FC<{
  frame: number;
  titik: Array<[number, number]>;
  skala?: number;
}> = ({ frame, titik, skala = 1 }) => (
  <g>
    {titik.map(([x, y], i) => {
      const siklus = 50;
      const f = (frame + i * 19) % siklus;
      const turun = (f / siklus) * 34 * skala;
      const opa = f < 8 ? f / 8 : 1 - Math.max(0, (f - 34) / 16);
      return (
        <path
          key={i}
          d="M 0 -12 Q 9 2 0 8 Q -9 2 0 -12 Z"
          transform={`translate(${x} ${y + turun}) scale(${skala})`}
          fill="#8FD8FF"
          stroke={G}
          strokeWidth={2.5}
          opacity={opa}
        />
      );
    })}
  </g>
);

export const Pipi: React.FC<{ cx: number; cy: number; r?: number; opa?: number }> = ({
  cx,
  cy,
  r = 12,
  opa = 0.55,
}) => <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.65} fill={warna.pipi} opacity={opa} />;
