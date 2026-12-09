/**
 * Termometer — nilai 0..1 (0 = dingin biru, 1 = panas merah).
 */
import React from "react";
import { interpolateColors } from "remotion";
import { warna, ukuran } from "../theme";

const G = warna.garis;

export const Termometer: React.FC<{
  nilai: number;
  tinggi?: number;
  style?: React.CSSProperties;
}> = ({ nilai, tinggi = 320, style }) => {
  const v = Math.max(0, Math.min(1, nilai));
  const isi = interpolateColors(v, [0, 0.5, 1], ["#5DB8F0", warna.oranye, warna.panas]);
  const tAir = 20 + v * 190; // tinggi cairan di tabung
  return (
    <svg viewBox="0 0 100 320" width={(tinggi * 100) / 320} height={tinggi} style={{ overflow: "visible", ...style }}>
      <rect x={30} y={10} width={40} height={250} rx={20} fill={warna.putih} stroke={G} strokeWidth={ukuran.tebalGaris} />
      <rect x={40} y={250 - tAir} width={20} height={tAir + 10} rx={10} fill={isi} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M 70 ${60 + i * 34} h 14`} stroke={G} strokeWidth={4} strokeLinecap="round" />
      ))}
      <circle cx={50} cy={272} r={34} fill={isi} stroke={G} strokeWidth={ukuran.tebalGaris} />
      <circle cx={40} cy={262} r={8} fill="#FFFFFF" opacity={0.5} />
    </svg>
  );
};
