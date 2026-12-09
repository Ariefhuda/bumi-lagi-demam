/**
 * Fikri — siswa kelas 4 MI: peci putih, seragam hijau, suka bertanya.
 *
 * Contoh pakai:
 *   <Fikri ekspresi="heran" tinggi={600} bicara />
 *   <Fikri ekspresi="senang" pose="melambai" />
 *   <Fikri ekspresi="sedih" pose="mengipas" berkeringat />
 */
import React from "react";
import { useCurrentFrame } from "remotion";
import { warna, ukuran } from "../theme";
import {
  Alis,
  Ekspresi,
  Keringat,
  KipasBuku,
  Lengan,
  Mata,
  Mulut,
  Pipi,
  Pose,
  napas,
  nilaiBicara,
  nilaiKedip,
  poseDariEkspresi,
  setelanWajah,
  sudutPose,
} from "./bagian";

export type PropsKarakter = {
  ekspresi?: Ekspresi;
  pose?: Pose;
  bicara?: boolean;
  berkeringat?: boolean;
  /** Tinggi gambar dalam piksel. Lebar mengikuti (rasio 300:560). */
  tinggi?: number;
  /** Geser jadwal kedip supaya dua karakter tidak berkedip bersamaan. */
  offsetKedip?: number;
  /** Hadap ke kiri (dicerminkan). */
  hadapKiri?: boolean;
  style?: React.CSSProperties;
};

const G = warna.garis;
const T = ukuran.tebalGaris;

export const Fikri: React.FC<PropsKarakter> = ({
  ekspresi = "senang",
  pose,
  bicara = false,
  berkeringat = false,
  tinggi = 560,
  offsetKedip = 0,
  hadapKiri = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const w = setelanWajah[ekspresi];
  const p = sudutPose(pose ?? poseDariEkspresi(ekspresi), frame);
  const kedip = nilaiKedip(frame, offsetKedip);
  const n = napas(frame, offsetKedip);
  const buka = bicara ? nilaiBicara(frame) : 0;

  return (
    <svg
      viewBox="0 0 300 560"
      width={(tinggi * 300) / 560}
      height={tinggi}
      style={{ overflow: "visible", ...style }}
    >
      <g transform={hadapKiri ? "translate(300 0) scale(-1 1)" : undefined}>
        {/* bayangan di tanah */}
        <ellipse cx={150} cy={528} rx={86} ry={12} fill="#000" opacity={0.12} />

        {/* kaki: celana + sepatu */}
        <rect x={108} y={380} width={40} height={128} rx={14} fill={warna.celana} stroke={G} strokeWidth={T} />
        <rect x={152} y={380} width={40} height={128} rx={14} fill={warna.celana} stroke={G} strokeWidth={T} />
        <ellipse cx={124} cy={514} rx={28} ry={14} fill={warna.sepatu} stroke={G} strokeWidth={T} />
        <ellipse cx={176} cy={514} rx={28} ry={14} fill={warna.sepatu} stroke={G} strokeWidth={T} />

        {/* badan atas ikut bernapas */}
        <g transform={`translate(0 ${n * 1.6})`}>
          {/* leher */}
          <rect x={134} y={208} width={32} height={34} rx={10} fill={warna.kulitBayang} stroke={G} strokeWidth={T} />
          {/* baju */}
          <path
            d="M 94 256 Q 94 232 122 230 L 178 230 Q 206 232 206 256 L 212 398 Q 150 412 88 398 Z"
            fill={warna.seragam}
            stroke={G}
            strokeWidth={T}
            strokeLinejoin="round"
          />
          {/* kerah */}
          <path d="M 124 231 L 150 262 L 134 266 L 116 238 Z" fill={warna.seragamTua} stroke={G} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 176 231 L 150 262 L 166 266 L 184 238 Z" fill={warna.seragamTua} stroke={G} strokeWidth={4} strokeLinejoin="round" />
          {/* kancing */}
          {[290, 320, 350, 380].map((y) => (
            <circle key={y} cx={150} cy={y} r={4} fill={warna.krem} stroke={G} strokeWidth={2} />
          ))}
          {/* saku + lencana */}
          <rect x={162} y={280} width={30} height={30} rx={5} fill="none" stroke={warna.seragamTua} strokeWidth={4} />
          <circle cx={177} cy={274} r={7} fill={warna.matahari} stroke={G} strokeWidth={2.5} />

          {/* kepala */}
          <g transform={`translate(0 ${n * 0.8})`}>
            <circle cx={72} cy={160} r={16} fill={warna.kulit} stroke={G} strokeWidth={T} />
            <circle cx={228} cy={160} r={16} fill={warna.kulit} stroke={G} strokeWidth={T} />
            <circle cx={150} cy={150} r={78} fill={warna.kulit} stroke={G} strokeWidth={T} />
            {/* rambut di pelipis */}
            <path d="M 78 128 Q 80 150 86 160 L 92 126 Z" fill={warna.rambut} />
            <path d="M 222 128 Q 220 150 214 160 L 208 126 Z" fill={warna.rambut} />
            {/* peci putih */}
            <path
              d="M 80 130 L 86 84 Q 150 62 214 84 L 220 130 Q 150 114 80 130 Z"
              fill={warna.peci}
              stroke={G}
              strokeWidth={T}
              strokeLinejoin="round"
            />
            <path d="M 84 116 Q 150 100 216 116" fill="none" stroke="#DDE6EA" strokeWidth={6} />

            <Alis cx={122} cy={158} sisi="kiri" {...w.alisKiri} />
            <Alis cx={178} cy={158} sisi="kanan" {...w.alisKanan} />
            <Mata cx={122} cy={158} kedip={kedip} lihatX={w.lihat[0]} lihatY={w.lihat[1]} skala={w.skalaMata} />
            <Mata cx={178} cy={158} kedip={kedip} lihatX={w.lihat[0]} lihatY={w.lihat[1]} skala={w.skalaMata} />
            <Pipi cx={100} cy={188} />
            <Pipi cx={200} cy={188} />
            {/* hidung */}
            <path d="M 146 176 Q 152 184 158 178" fill="none" stroke={G} strokeWidth={3.5} strokeLinecap="round" />
            <Mulut cx={150} cy={203} bentuk={w.mulut} bicara={buka} />
            {berkeringat ? <Keringat frame={frame} titik={[[86, 140], [214, 150], [200, 118]]} /> : null}
          </g>

          {/* lengan (lengan pendek: atas hijau, bawah kulit) */}
          <Lengan
            x={98}
            y={250}
            sudutAtas={p.kiri[0]}
            sudutBawah={p.kiri[1]}
            warnaLenganAtas={warna.seragam}
            warnaLenganBawah={warna.kulit}
            tangan={p.tanganKiri}
            pegang={pose === "mengipas" ? <KipasBuku /> : null}
          />
          <Lengan
            x={202}
            y={250}
            sudutAtas={p.kanan[0]}
            sudutBawah={p.kanan[1]}
            warnaLenganAtas={warna.seragam}
            warnaLenganBawah={warna.kulit}
            tangan={p.tanganKanan}
          />
        </g>
      </g>
    </svg>
  );
};
