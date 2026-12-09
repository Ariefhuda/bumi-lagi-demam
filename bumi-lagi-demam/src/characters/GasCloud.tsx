/**
 * GasCloud — awan gas karbon kecil berwarna abu-abu. Lucu, bukan menyeramkan.
 *   <GasCloud ukuranPx={120} label="CO₂" />
 */
import React from "react";
import { useCurrentFrame } from "remotion";
import { FONT, warna } from "../theme";

const G = warna.garis;

const GUMPALAN: Array<[number, number, number]> = [
  [36, 58, 24],
  [62, 40, 30],
  [92, 54, 25],
  [64, 66, 26],
];

export const GasCloud: React.FC<{
  ukuranPx?: number;
  label?: string;
  /** Geser fase animasi supaya banyak awan tidak bergerak serempak. */
  offset?: number;
  ekspresi?: "nakal" | "senang";
  style?: React.CSSProperties;
}> = ({ ukuranPx = 120, label, offset = 0, ekspresi = "nakal", style }) => {
  const frame = useCurrentFrame() + offset;
  const goyang = Math.sin(frame / 8) * 3;
  const kedip = (frame % 80) < 4;
  return (
    <svg
      viewBox="0 0 128 100"
      width={ukuranPx}
      height={(ukuranPx * 100) / 128}
      style={{ overflow: "visible", ...style }}
    >
      <g transform={`rotate(${goyang} 64 54)`}>
        {/* garis tepi dulu (lebih tebal), lalu isi di atasnya → satu siluet */}
        {GUMPALAN.map(([x, y, r], i) => (
          <circle key={`g${i}`} cx={x} cy={y} r={r} fill={G} stroke={G} strokeWidth={9} />
        ))}
        {GUMPALAN.map(([x, y, r], i) => (
          <circle key={`i${i}`} cx={x} cy={y} r={r} fill={warna.gas} />
        ))}
        <ellipse cx={50} cy={36} rx={12} ry={7} fill="#FFFFFF" opacity={0.35} />
        {/* wajah */}
        {kedip ? (
          <path d="M 44 58 h 10 M 72 58 h 10" stroke={G} strokeWidth={4} strokeLinecap="round" />
        ) : (
          <>
            <circle cx={49} cy={58} r={5} fill={G} />
            <circle cx={77} cy={58} r={5} fill={G} />
            <circle cx={50.5} cy={56.5} r={1.6} fill="#fff" />
            <circle cx={78.5} cy={56.5} r={1.6} fill="#fff" />
          </>
        )}
        {ekspresi === "nakal" ? (
          <path d="M 54 70 Q 63 77 72 68" fill="none" stroke={G} strokeWidth={4} strokeLinecap="round" />
        ) : (
          <path d="M 53 68 Q 63 80 73 68 Z" fill={warna.mulutDalam} stroke={G} strokeWidth={3} />
        )}
        <ellipse cx={40} cy={67} rx={6} ry={4} fill={warna.pipi} opacity={0.5} />
        <ellipse cx={86} cy={67} rx={6} ry={4} fill={warna.pipi} opacity={0.5} />
      </g>
      {label ? (
        <text
          x={64}
          y={104}
          textAnchor="middle"
          fontFamily={FONT}
          fontWeight={800}
          fontSize={22}
          fill={warna.gasTua}
        >
          {label}
        </text>
      ) : null}
    </svg>
  );
};
