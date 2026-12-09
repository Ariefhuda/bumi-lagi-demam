/**
 * Bumi — maskot bola Bumi yang punya wajah.
 *
 * kondisi:
 *   "beku"    → tanpa selimut gas: kebiruan, menggigil, ada es
 *   "nyaman"  → selimut pas: tersenyum tenang
 *   "demam"   → selimut terlalu tebal: pipi merah, keringat, termometer, kompres
 *   "sembuh"  → sehat kembali: tersenyum lebar, berbinar
 *
 * selimut: ketebalan selimut gas 0..1 (undefined = tidak digambar).
 *   0 = tipis bening biru, 1 = tebal abu-abu kemerahan.
 */
import React, { useId } from "react";
import { interpolateColors, useCurrentFrame } from "remotion";
import { warna, ukuran } from "../theme";
import { Alis, Mata, Mulut, Pipi, nilaiBicara, nilaiKedip } from "./bagian";

export type KondisiBumi = "beku" | "nyaman" | "demam" | "sembuh";

const G = warna.garis;
const T = ukuran.tebalGaris;
const CX = 260;
const CY = 260;
const R = 150;

// Pulau-pulau buatan sendiri (bukan peta asli) — bentuk membulat yang lucu.
const DARATAN = [
  // kiri atas
  "M 128 170 Q 150 128 200 126 Q 238 124 246 150 Q 252 176 220 186 Q 190 194 170 210 Q 140 222 126 200 Q 118 186 128 170 Z",
  // kanan
  "M 362 200 Q 392 196 404 230 Q 414 270 398 300 Q 384 320 368 304 Q 352 284 358 256 Q 344 224 362 200 Z",
  // kiri bawah
  "M 140 330 Q 166 318 196 334 Q 220 352 206 378 Q 188 398 160 386 Q 128 370 130 350 Q 130 338 140 330 Z",
  // kanan bawah
  "M 296 372 Q 322 356 346 368 Q 362 382 346 398 Q 322 414 300 404 Q 284 390 296 372 Z",
  // pulau kecil kanan atas
  "M 320 140 Q 340 128 358 142 Q 368 158 350 166 Q 330 172 320 156 Z",
]

/** Selimut gas di sekeliling Bumi (lingkaran tembus pandang). */
export const SelimutGas: React.FC<{ ketebalan: number; frame: number }> = ({
  ketebalan,
  frame,
}) => {
  const k = Math.max(0, Math.min(1, ketebalan));
  const tebal = 14 + k * 70;
  const w = interpolateColors(k, [0, 0.5, 1], [
    warna.selimutTipis,
    warna.selimutSedang,
    warna.selimutTebal,
  ]);
  const opa = 0.38 + 0.32 * k;
  const r = R + 8 + tebal / 2;
  // tepi luar bergelombang pelan, seperti kain selimut
  const titik: string[] = [];
  const rl = R + 8 + tebal;
  for (let i = 0; i <= 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    const rr = rl + Math.sin(a * 8 + frame / 12) * (3 + k * 4);
    titik.push(`${CX + Math.cos(a) * rr},${CY + Math.sin(a) * rr}`);
  }
  return (
    <g>
      <circle cx={CX} cy={CY} r={r} fill="none" stroke={w} strokeWidth={tebal} opacity={opa} />
      <polygon
        points={titik.join(" ")}
        fill="none"
        stroke={w}
        strokeWidth={4}
        strokeDasharray="14 10"
        strokeLinecap="round"
        opacity={0.9}
      />
    </g>
  );
};

export const Bumi: React.FC<{
  kondisi?: KondisiBumi;
  selimut?: number;
  bicara?: boolean;
  /** Lebar & tinggi gambar (persegi) dalam piksel. */
  ukuranPx?: number;
  /** Putar daratan pelan-pelan. */
  berputar?: boolean;
  style?: React.CSSProperties;
}> = ({
  kondisi = "nyaman",
  selimut,
  bicara = false,
  ukuranPx = 520,
  berputar = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const id = useId().replace(/:/g, "");
  const kedip = nilaiKedip(frame, 23);
  const buka = bicara ? nilaiBicara(frame + 5) : 0;
  const geser = berputar ? (frame * 0.4) % 300 : 0;
  const melayang = Math.sin(frame / 22) * 6;
  const gigil = kondisi === "beku" ? Math.sin(frame * 1.3) * 2.2 : 0;

  // ---- wajah per kondisi ----
  const wajah = {
    beku: { alis: { naik: 6, sudut: -16 }, mulut: "cemberut" as const, sayu: 0, lihat: [0, 2] },
    nyaman: { alis: { naik: 3, sudut: -3 }, mulut: "senyum" as const, sayu: 0, lihat: [0, 1] },
    demam: { alis: { naik: 2, sudut: -14 }, mulut: "cemberut" as const, sayu: 1, lihat: [0, 3] },
    sembuh: { alis: { naik: 6, sudut: -5 }, mulut: "tawa" as const, sayu: 0, lihat: [0, 0] },
  }[kondisi];

  return (
    <svg
      viewBox="0 0 520 520"
      width={ukuranPx}
      height={ukuranPx}
      style={{ overflow: "visible", ...style }}
    >
      <defs>
        <clipPath id={`bola-${id}`}>
          <circle cx={CX} cy={CY} r={R} />
        </clipPath>
      </defs>
      <g transform={`translate(${gigil} ${melayang})`}>
        {/* bola Bumi */}
        <circle cx={CX} cy={CY} r={R} fill={warna.laut} />
        <g clipPath={`url(#bola-${id})`}>
          {[0, 300].map((dx) => (
            <g key={dx} transform={`translate(${dx - geser} 0)`}>
              {DARATAN.map((d, i) => (
                <path key={i} d={d} fill={warna.darat} stroke={warna.daratTua} strokeWidth={4} />
              ))}
            </g>
          ))}
          {/* kilau di kiri atas */}
          <ellipse cx={200} cy={170} rx={70} ry={40} fill="#FFFFFF" opacity={0.18} transform="rotate(-30 200 170)" />
          {/* bayangan bawah */}
          <circle cx={CX + 30} cy={CY + 40} r={R} fill="none" stroke={warna.lautTua} strokeWidth={40} opacity={0.25} />
          {/* pewarnaan sesuai kondisi */}
          {kondisi === "demam" ? <circle cx={CX} cy={CY} r={R} fill={warna.panas} opacity={0.28} /> : null}
          {kondisi === "beku" ? (
            <>
              <circle cx={CX} cy={CY} r={R} fill={warna.es} opacity={0.4} />
              {/* topi es kutub */}
              <path d="M 120 150 Q 260 60 400 150 L 400 100 L 120 100 Z" fill={warna.putih} />
            </>
          ) : null}
        </g>
        <circle cx={CX} cy={CY} r={R} fill="none" stroke={G} strokeWidth={T + 1} />

        {/* es menggantung saat beku */}
        {kondisi === "beku"
          ? [190, 225, 260, 295, 330].map((x, i) => (
              <path
                key={x}
                d={`M ${x - 10} ${398 - Math.abs(x - 260) * 0.35} L ${x} ${425 + (i % 2) * 14 - Math.abs(x - 260) * 0.3} L ${x + 10} ${398 - Math.abs(x - 260) * 0.35} Z`}
                fill={warna.es}
                stroke={G}
                strokeWidth={3}
                strokeLinejoin="round"
              />
            ))
          : null}

        {/* ---- wajah ---- */}
        <Alis cx={215} cy={245} sisi="kiri" {...wajah.alis} />
        <Alis cx={305} cy={245} sisi="kanan" {...wajah.alis} />
        <Mata cx={215} cy={245} kedip={kedip} skala={1.35} sayu={wajah.sayu} lihatX={wajah.lihat[0]} lihatY={wajah.lihat[1]} />
        <Mata cx={305} cy={245} kedip={kedip} skala={1.35} sayu={wajah.sayu} lihatX={wajah.lihat[0]} lihatY={wajah.lihat[1]} />
        <Pipi cx={190} cy={285} r={kondisi === "demam" ? 22 : 15} opa={kondisi === "demam" ? 0.9 : kondisi === "beku" ? 0.25 : 0.6} />
        <Pipi cx={330} cy={285} r={kondisi === "demam" ? 22 : 15} opa={kondisi === "demam" ? 0.9 : kondisi === "beku" ? 0.25 : 0.6} />
        {kondisi === "beku" && !bicara ? (
          // gigi gemeletuk
          <path
            d={`M 232 ${306 + Math.sin(frame * 1.3) * 2} l 8 -8 l 8 8 l 8 -8 l 8 8 l 8 -8 l 8 8 l 8 -8 l 8 8`}
            fill="none"
            stroke={G}
            strokeWidth={4}
            strokeLinejoin="round"
          />
        ) : (
          <Mulut cx={kondisi === "demam" ? 250 : 260} cy={305} bentuk={wajah.mulut} bicara={buka} skala={1.3} />
        )}

        {/* ---- aksesori demam ---- */}
        {kondisi === "demam" ? (
          <>
            {/* termometer di mulut */}
            <g transform="translate(262 302) rotate(-28)">
              <rect x={0} y={-7} width={96} height={14} rx={7} fill={warna.putih} stroke={G} strokeWidth={4} />
              <rect x={30} y={-3} width={62} height={6} rx={3} fill={warna.panas} />
              <circle cx={92} cy={0} r={11} fill={warna.panas} stroke={G} strokeWidth={4} />
            </g>
            {/* kompres di dahi */}
            <g transform="translate(260 140) rotate(-8)">
              <rect x={-80} y={-24} width={160} height={46} rx={14} fill="#DDF3FF" stroke={G} strokeWidth={T} />
              <path d="M -58 -24 V 22 M 58 -24 V 22" stroke={warna.jilbabTua} strokeWidth={5} />
            </g>
            {/* tetes keringat */}
            {[
              [128, 210],
              [392, 220],
              [140, 300],
            ].map(([x, y], i) => {
              const f = (frame + i * 17) % 48;
              return (
                <path
                  key={i}
                  d="M 0 -14 Q 11 3 0 10 Q -11 3 0 -14 Z"
                  transform={`translate(${x} ${y + (f / 48) * 36})`}
                  fill="#8FD8FF"
                  stroke={G}
                  strokeWidth={3}
                  opacity={f < 8 ? f / 8 : 1 - Math.max(0, (f - 32) / 16)}
                />
              );
            })}
            {/* garis panas bergelombang di atas kepala */}
            {[200, 260, 320].map((x, i) => (
              <path
                key={x}
                d={`M ${x} 96 q 10 -12 0 -24 q -10 -12 0 -24`}
                fill="none"
                stroke={warna.panas}
                strokeWidth={5}
                strokeLinecap="round"
                opacity={0.45 + 0.35 * Math.sin(frame / 10 + i)}
              />
            ))}
          </>
        ) : null}

        {/* ---- kilau saat sembuh ---- */}
        {kondisi === "sembuh"
          ? [
              [96, 120],
              [430, 150],
              [420, 380],
              [110, 400],
            ].map(([x, y], i) => {
              const s = 0.75 + 0.25 * Math.sin(frame / 9 + i * 1.7);
              return (
                <path
                  key={i}
                  d="M 0 -22 Q 4 -4 22 0 Q 4 4 0 22 Q -4 4 -22 0 Q -4 -4 0 -22 Z"
                  transform={`translate(${x} ${y}) scale(${s})`}
                  fill={warna.matahari}
                  stroke={G}
                  strokeWidth={3}
                />
              );
            })
          : null}

        {/* ---- butir salju saat beku ---- */}
        {kondisi === "beku"
          ? [
              [90, 160],
              [440, 200],
              [110, 360],
              [430, 350],
            ].map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y + ((frame * 0.6 + i * 30) % 40)})`} stroke={warna.putih} strokeWidth={4} strokeLinecap="round">
                <path d="M -10 0 H 10 M 0 -10 V 10 M -7 -7 L 7 7 M 7 -7 L -7 7" />
              </g>
            ))
          : null}

        {selimut !== undefined ? <SelimutGas ketebalan={selimut} frame={frame} /> : null}
      </g>
    </svg>
  );
};
