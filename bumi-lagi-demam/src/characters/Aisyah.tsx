/**
 * Aisyah — siswi kelas 4 MI: jilbab biru muda, seragam hijau, suka menjelaskan.
 * Props sama dengan Fikri (lihat PropsKarakter di Fikri.tsx).
 */
import React from "react";
import { useCurrentFrame } from "remotion";
import { warna, ukuran } from "../theme";
import {
  Alis,
  Keringat,
  KipasBuku,
  Lengan,
  Mata,
  Mulut,
  Pipi,
  napas,
  nilaiBicara,
  nilaiKedip,
  poseDariEkspresi,
  setelanWajah,
  sudutPose,
} from "./bagian";
import type { PropsKarakter } from "./Fikri";

const G = warna.garis;
const T = ukuran.tebalGaris;

export const Aisyah: React.FC<PropsKarakter> = ({
  ekspresi = "senang",
  pose,
  bicara = false,
  berkeringat = false,
  tinggi = 560,
  offsetKedip = 47,
  hadapKiri = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const w = setelanWajah[ekspresi];
  const p = sudutPose(pose ?? poseDariEkspresi(ekspresi), frame);
  const kedip = nilaiKedip(frame, offsetKedip);
  const n = napas(frame, offsetKedip);
  const buka = bicara ? nilaiBicara(frame + 11) : 0;

  return (
    <svg
      viewBox="0 0 300 560"
      width={(tinggi * 300) / 560}
      height={tinggi}
      style={{ overflow: "visible", ...style }}
    >
      <g transform={hadapKiri ? "translate(300 0) scale(-1 1)" : undefined}>
        <ellipse cx={150} cy={528} rx={86} ry={12} fill="#000" opacity={0.12} />

        {/* sepatu + rok panjang */}
        <ellipse cx={124} cy={514} rx={26} ry={13} fill={warna.sepatu} stroke={G} strokeWidth={T} />
        <ellipse cx={176} cy={514} rx={26} ry={13} fill={warna.sepatu} stroke={G} strokeWidth={T} />
        <path
          d="M 100 370 L 200 370 L 220 502 Q 150 512 80 502 Z"
          fill={warna.celana}
          stroke={G}
          strokeWidth={T}
          strokeLinejoin="round"
        />

        <g transform={`translate(0 ${n * 1.6})`}>
          {/* baju panjang (tunik) hijau */}
          <path
            d="M 96 262 Q 96 244 120 242 L 180 242 Q 204 244 204 262 L 214 420 Q 150 432 86 420 Z"
            fill={warna.seragam}
            stroke={G}
            strokeWidth={T}
            strokeLinejoin="round"
          />
          {[330, 360, 390].map((y) => (
            <circle key={y} cx={150} cy={y} r={4} fill={warna.krem} stroke={G} strokeWidth={2} />
          ))}

          <g transform={`translate(0 ${n * 0.8})`}>
            {/* jilbab biru muda: menutup kepala, leher, dan bahu */}
            <path
              d="M 62 176 Q 56 60 150 56 Q 244 60 238 176 Q 246 236 236 290 Q 150 326 64 290 Q 54 236 62 176 Z"
              fill={warna.jilbab}
              stroke={G}
              strokeWidth={T}
              strokeLinejoin="round"
            />
            {/* lipatan jilbab */}
            <path d="M 96 282 Q 110 300 128 306" fill="none" stroke={warna.jilbabTua} strokeWidth={5} strokeLinecap="round" />
            <path d="M 204 282 Q 190 300 172 306" fill="none" stroke={warna.jilbabTua} strokeWidth={5} strokeLinecap="round" />
            {/* wajah */}
            <ellipse cx={150} cy={165} rx={66} ry={72} fill={warna.kulit} stroke={warna.jilbabTua} strokeWidth={8} />
            <ellipse cx={150} cy={165} rx={70} ry={76} fill="none" stroke={G} strokeWidth={3} />

            <Alis cx={124} cy={166} sisi="kiri" {...w.alisKiri} />
            <Alis cx={176} cy={166} sisi="kanan" {...w.alisKanan} />
            <Mata cx={124} cy={166} kedip={kedip} lihatX={w.lihat[0]} lihatY={w.lihat[1]} skala={w.skalaMata} />
            <Mata cx={176} cy={166} kedip={kedip} lihatX={w.lihat[0]} lihatY={w.lihat[1]} skala={w.skalaMata} />
            {/* bulu mata */}
            {kedip < 0.5 ? (
              <g stroke={G} strokeWidth={3} strokeLinecap="round">
                <path d="M 110 154 L 104 149" />
                <path d="M 190 154 L 196 149" />
              </g>
            ) : null}
            <Pipi cx={104} cy={194} />
            <Pipi cx={196} cy={194} />
            <path d="M 146 184 Q 152 191 158 185" fill="none" stroke={G} strokeWidth={3.5} strokeLinecap="round" />
            <Mulut cx={150} cy={208} bentuk={w.mulut} bicara={buka} skala={0.9} />
            {berkeringat ? <Keringat frame={frame} titik={[[96, 150], [204, 156]]} /> : null}
          </g>

          {/* lengan panjang: atas dan bawah hijau */}
          <Lengan
            x={100}
            y={266}
            sudutAtas={p.kiri[0]}
            sudutBawah={p.kiri[1]}
            warnaLenganAtas={warna.seragam}
            warnaLenganBawah={warna.seragam}
            tangan={p.tanganKiri}
            pegang={pose === "mengipas" ? <KipasBuku /> : null}
          />
          <Lengan
            x={200}
            y={266}
            sudutAtas={p.kanan[0]}
            sudutBawah={p.kanan[1]}
            warnaLenganAtas={warna.seragam}
            warnaLenganBawah={warna.seragam}
            tangan={p.tanganKanan}
          />
        </g>
      </g>
    </svg>
  );
};
