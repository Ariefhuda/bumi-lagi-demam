/**
 * Latar (1920×1080), semua digambar sendiri dengan SVG:
 * - LatarMadrasah   : halaman madrasah, pagi cerah
 * - LatarJalanMedan : jalan kota Medan siang terik, ruko, pohon tropis, lalu lintas
 * - LatarPolos      : latar lembut untuk scene penjelasan/kuis
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FONT, warna, ukuran } from "../theme";

const G = warna.garis;
const T = ukuran.tebalGaris;

// ---------- elemen kecil ----------

export const Matahari: React.FC<{ x: number; y: number; r?: number; terik?: boolean }> = ({
  x,
  y,
  r = 100,
  terik = false,
}) => {
  const frame = useCurrentFrame();
  const sinar = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <g transform={`translate(${x} ${y})`}>
      {terik ? <circle r={r * 2.2} fill={warna.matahariSinar} opacity={0.35} /> : null}
      <g transform={`rotate(${frame * 0.25})`}>
        {sinar.map((a) => (
          <path
            key={a}
            d={`M ${-r * 0.16} ${-r * 1.15} L 0 ${-r * (terik ? 1.7 : 1.5)} L ${r * 0.16} ${-r * 1.15} Z`}
            transform={`rotate(${a})`}
            fill={warna.matahari}
            stroke={G}
            strokeWidth={4}
            strokeLinejoin="round"
          />
        ))}
      </g>
      <circle r={r} fill={warna.matahari} stroke={G} strokeWidth={T} />
      <circle cx={-r * 0.3} cy={-r * 0.3} r={r * 0.25} fill="#FFFFFF" opacity={0.35} />
    </g>
  );
};

export const Awan: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[
      [0, 0, 50],
      [55, -20, 60],
      [115, 0, 48],
      [55, 15, 50],
    ].map(([cx, cy, r], i) => (
      <circle key={`g${i}`} cx={cx} cy={cy} r={r} fill={G} stroke={G} strokeWidth={8} />
    ))}
    {[
      [0, 0, 50],
      [55, -20, 60],
      [115, 0, 48],
      [55, 15, 50],
    ].map(([cx, cy, r], i) => (
      <circle key={`i${i}`} cx={cx} cy={cy} r={r} fill={warna.awan} />
    ))}
  </g>
);

export const PohonBulat: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const frame = useCurrentFrame();
  const goyang = Math.sin(frame / 30 + x) * 1.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -22 0 L -16 -170 L 16 -170 L 22 0 Z" fill={warna.batang} stroke={G} strokeWidth={T} strokeLinejoin="round" />
      <g transform={`rotate(${goyang} 0 -170)`}>
        {[
          [-80, -210, 80],
          [0, -270, 100],
          [85, -210, 80],
          [0, -190, 85],
        ].map(([cx, cy, r], i) => (
          <circle key={`g${i}`} cx={cx} cy={cy} r={r} fill={G} stroke={G} strokeWidth={10} />
        ))}
        {[
          [-80, -210, 80],
          [0, -270, 100],
          [85, -210, 80],
          [0, -190, 85],
        ].map(([cx, cy, r], i) => (
          <circle key={`i${i}`} cx={cx} cy={cy} r={r} fill={i === 1 ? warna.daun : warna.daunTua} />
        ))}
        <circle cx={-30} cy={-300} r={30} fill="#FFFFFF" opacity={0.15} />
      </g>
    </g>
  );
};

export const PohonKelapa: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const frame = useCurrentFrame();
  const goyang = Math.sin(frame / 25 + x) * 3;
  const daun = [-70, -35, 0, 35, 70, 110, -110];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -16 0 Q -30 -180 20 -360 L 44 -356 Q 0 -180 16 0 Z" fill={warna.batang} stroke={G} strokeWidth={T} strokeLinejoin="round" />
      <g transform={`translate(32 -360) rotate(${goyang})`}>
        {daun.map((a) => (
          <path
            key={a}
            d="M 0 0 Q 70 -40 160 10 Q 80 0 0 12 Z"
            transform={`rotate(${a - 90 + (a < 0 ? -10 : 10)}) scale(1 1)`}
            fill={warna.daun}
            stroke={G}
            strokeWidth={4}
            strokeLinejoin="round"
          />
        ))}
        <circle cx={-10} cy={14} r={14} fill="#8B5A2B" stroke={G} strokeWidth={4} />
        <circle cx={12} cy={16} r={14} fill="#8B5A2B" stroke={G} strokeWidth={4} />
      </g>
    </g>
  );
};

// ---------- kendaraan ----------

export const Mobil: React.FC<{ x: number; y: number; w?: string; s?: number; hadapKiri?: boolean }> = ({
  x,
  y,
  w = "#F2C14E",
  s = 1,
  hadapKiri = false,
}) => {
  const frame = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${hadapKiri ? -s : s} ${s})`}>
      <path d="M -150 -20 L -150 -70 Q -150 -84 -136 -86 L -90 -88 L -60 -140 L 70 -140 L 110 -88 L 140 -84 Q 156 -80 156 -64 L 156 -20 Z" fill={w} stroke={G} strokeWidth={T} strokeLinejoin="round" />
      <path d="M -48 -128 L 0 -128 L 0 -92 L -72 -92 Z" fill="#BFE7FF" stroke={G} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 12 -128 L 64 -128 L 92 -92 L 12 -92 Z" fill="#BFE7FF" stroke={G} strokeWidth={4} strokeLinejoin="round" />
      {[-90, 95].map((cx) => (
        <g key={cx} transform={`translate(${cx} -16) rotate(${frame * 8})`}>
          <circle r={30} fill="#3A3A48" stroke={G} strokeWidth={T} />
          <circle r={12} fill="#C8CCD4" />
          <path d="M -12 0 H 12" stroke={G} strokeWidth={3} />
        </g>
      ))}
      <circle cx={148} cy={-66} r={8} fill={warna.matahariSinar} stroke={G} strokeWidth={3} />
    </g>
  );
};

/** Becak motor khas Medan: sepeda motor dengan kabin penumpang di samping. */
export const BecakMotor: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const frame = useCurrentFrame();
  const roda = (cx: number, r: number) => (
    <g transform={`translate(${cx} -${r}) rotate(${frame * 9})`}>
      <circle r={r} fill="#3A3A48" stroke={G} strokeWidth={T} />
      <circle r={r * 0.4} fill="#C8CCD4" />
      <path d={`M ${-r * 0.4} 0 H ${r * 0.4}`} stroke={G} strokeWidth={3} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* kabin penumpang (di belakang/samping) */}
      <path d="M -190 -40 L -190 -170 Q -190 -190 -170 -190 L -60 -190 Q -40 -190 -40 -170 L -40 -40 Z" fill="#E8574A" stroke={G} strokeWidth={T} strokeLinejoin="round" />
      <path d="M -175 -175 L -55 -175 L -55 -110 L -175 -110 Z" fill="#BFE7FF" stroke={G} strokeWidth={4} />
      <path d="M -200 -190 Q -115 -225 -30 -190 Z" fill="#257A45" stroke={G} strokeWidth={4} strokeLinejoin="round" />
      {roda(-150, 26)}
      {/* sepeda motor */}
      <path d="M -40 -60 L 30 -60 L 60 -100 L 100 -100 L 120 -60 L 150 -60 L 150 -40 L -40 -40 Z" fill="#3D7BD9" stroke={G} strokeWidth={T} strokeLinejoin="round" />
      <path d="M 100 -100 L 92 -140 M 80 -140 L 106 -140" stroke={G} strokeWidth={6} strokeLinecap="round" />
      {/* pengemudi sederhana */}
      <circle cx={40} cy={-150} r={22} fill={warna.kulit} stroke={G} strokeWidth={4} />
      <path d="M 16 -158 Q 40 -186 64 -158 Z" fill="#F2C14E" stroke={G} strokeWidth={4} />
      <rect x={22} y={-130} width={36} height={60} rx={12} fill="#F28C38" stroke={G} strokeWidth={4} />
      {roda(-10, 28)}
      {roda(130, 28)}
    </g>
  );
};

// ---------- latar lengkap ----------

const Langit: React.FC<{ atas: string; bawah: string; id: string }> = ({ atas, bawah, id }) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={atas} />
        <stop offset="1" stopColor={bawah} />
      </linearGradient>
    </defs>
    <rect width={1920} height={1080} fill={`url(#${id})`} />
  </>
);

export const LatarMadrasah: React.FC<{ papanNama?: string }> = ({ papanNama = "MADRASAH IBTIDAIYAH" }) => {
  const frame = useCurrentFrame();
  const kibar = Math.sin(frame / 8);
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <Langit atas={warna.langit} bawah={warna.langitBawah} id="langitMadrasah" />
        <Matahari x={1700} y={160} r={80} />
        <Awan x={200 + ((frame * 0.3) % 400)} y={170} s={0.9} />
        <Awan x={1050 - ((frame * 0.2) % 300)} y={110} s={0.7} />
        {/* bukit jauh */}
        <path d="M 0 720 Q 300 560 640 680 Q 980 560 1320 690 Q 1640 590 1920 700 L 1920 1080 L 0 1080 Z" fill="#A6DE8F" />
        {/* gedung madrasah */}
        <g>
          <rect x={520} y={440} width={880} height={330} fill={warna.krem} stroke={G} strokeWidth={T} />
          {/* atap hijau bertingkat */}
          <path d="M 470 450 L 600 330 L 1320 330 L 1450 450 Z" fill={warna.seragam} stroke={G} strokeWidth={T} strokeLinejoin="round" />
          <path d="M 760 330 L 820 270 L 1100 270 L 1160 330 Z" fill={warna.seragamTua} stroke={G} strokeWidth={T} strokeLinejoin="round" />
          {/* kubah kecil di tengah */}
          <path d="M 900 270 Q 900 190 960 186 Q 1020 190 1020 270 Z" fill={warna.matahari} stroke={G} strokeWidth={T} />
          <path d="M 960 186 V 150" stroke={G} strokeWidth={5} />
          <path d="M 948 136 A 14 14 0 1 0 972 150 A 11 11 0 1 1 948 136 Z" fill={warna.matahari} stroke={G} strokeWidth={3} />
          {/* papan nama */}
          <rect x={700} y={458} width={520} height={64} rx={14} fill={warna.seragamTua} stroke={G} strokeWidth={4} />
          <text x={960} y={502} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={36} fill="#FFFFFF">
            {papanNama}
          </text>
          {/* jendela melengkung */}
          {[580, 690, 1150, 1260].map((x) => (
            <g key={x}>
              <path d={`M ${x} 700 V 590 Q ${x + 40} 540 ${x + 80} 590 V 700 Z`} fill="#BFE7FF" stroke={G} strokeWidth={T} />
              <path d={`M ${x + 40} 572 V 700 M ${x} 640 H ${x + 80}`} stroke={G} strokeWidth={3} />
            </g>
          ))}
          {/* pintu */}
          <path d="M 890 770 V 620 Q 960 560 1030 620 V 770 Z" fill="#9A6B47" stroke={G} strokeWidth={T} />
          <path d="M 960 590 V 770" stroke={G} strokeWidth={4} />
          {/* tiang */}
          {[520, 1400].map((x) => (
            <rect key={x} x={x - 12} y={440} width={24} height={330} fill="#F1E3C8" stroke={G} strokeWidth={4} />
          ))}
        </g>
        {/* tiang bendera merah putih */}
        <rect x={300} y={330} width={12} height={450} fill="#C8CCD4" stroke={G} strokeWidth={3} />
        <path d={`M 312 340 Q 360 ${330 + kibar * 10} 410 340 L 410 380 Q 360 ${370 + kibar * 10} 312 380 Z`} fill="#E8443A" stroke={G} strokeWidth={3} />
        <path d={`M 312 380 Q 360 ${370 + kibar * 10} 410 380 L 410 420 Q 360 ${410 + kibar * 10} 312 420 Z`} fill="#FFFFFF" stroke={G} strokeWidth={3} />
        {/* halaman */}
        <rect x={0} y={770} width={1920} height={310} fill={warna.rumput} />
        <path d="M 860 770 L 1060 770 L 1200 1080 L 720 1080 Z" fill="#E9D8B4" />
        <PohonBulat x={140} y={800} s={1.1} />
        <PohonKelapa x={1700} y={800} s={1} />
        {/* semak bunga */}
        {[460, 1460].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy={780} rx={90} ry={40} fill={warna.daunTua} stroke={G} strokeWidth={4} />
            {[-50, -10, 30, 60].map((d) => (
              <circle key={d} cx={x + d} cy={770 - (d % 20)} r={9} fill={d % 2 ? "#FF8FB1" : warna.matahari} stroke={G} strokeWidth={2} />
            ))}
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};

export const LatarJalanMedan: React.FC<{ lalulintas?: boolean }> = ({ lalulintas = true }) => {
  const frame = useCurrentFrame();
  const ruko = [
    { x: 40, w: 300, h: 330, c: "#F7C59F" },
    { x: 340, w: 280, h: 380, c: "#F4E1A6" },
    { x: 620, w: 320, h: 300, c: "#B8E0D2" },
    { x: 940, w: 300, h: 360, c: "#F6B8B8" },
    { x: 1240, w: 300, h: 320, c: "#D6C8F0" },
    { x: 1540, w: 340, h: 370, c: "#F7C59F" },
  ];
  const xBecak = ((frame * 5 + 1100) % 2600) - 350;
  const xMobil = 2200 - ((frame * 6.5 + 900) % 2700);
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <Langit atas="#7FCBF5" bawah={warna.langitTerik} id="langitTerik" />
        <Matahari x={760} y={170} r={100} terik />
        {/* deretan ruko */}
        {ruko.map((r, i) => {
          const atas = 600 - r.h;
          return (
            <g key={i}>
              <rect x={r.x} y={atas} width={r.w} height={r.h} fill={r.c} stroke={G} strokeWidth={T} />
              <rect x={r.x - 8} y={atas - 18} width={r.w + 16} height={24} fill="#FFFFFF" stroke={G} strokeWidth={4} />
              {[0, 1].map((k) => (
                <rect key={k} x={r.x + 40 + k * (r.w / 2 - 10)} y={atas + 40} width={r.w / 2 - 70} height={80} rx={8} fill="#BFE7FF" stroke={G} strokeWidth={4} />
              ))}
              {/* kanopi bergaris */}
              <path d={`M ${r.x} 500 L ${r.x + r.w} 500 L ${r.x + r.w - 10} 460 L ${r.x + 10} 460 Z`} fill={i % 2 ? warna.panas : warna.seragam} stroke={G} strokeWidth={4} />
              <rect x={r.x + 30} y={510} width={r.w - 60} height={90} fill="#5F6470" stroke={G} strokeWidth={4} />
            </g>
          );
        })}
        {/* trotoar belakang, jalan raya, lalu trotoar depan tempat tokoh berdiri */}
        <rect x={0} y={600} width={1920} height={30} fill={warna.trotoar} stroke={G} strokeWidth={4} />
        <rect x={0} y={630} width={1920} height={190} fill={warna.jalan} />
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x={i * 180} y={718} width={100} height={12} rx={6} fill={warna.jalanGaris} />
        ))}
        {lalulintas ? (
          <>
            <BecakMotor x={xBecak} y={712} s={0.55} />
            <Mobil x={xMobil} y={800} hadapKiri w="#F2C14E" s={0.7} />
          </>
        ) : null}
        <rect x={0} y={820} width={1920} height={260} fill={warna.trotoar} stroke={G} strokeWidth={4} />
        <rect x={0} y={820} width={1920} height={18} fill="#BDB2A0" />
        {Array.from({ length: 11 }, (_, i) => (
          <path key={i} d={`M ${i * 200 - 40} 838 L ${i * 200 - 140} 1080`} stroke="#C7BCA9" strokeWidth={4} />
        ))}
        <PohonKelapa x={1800} y={860} s={0.95} />
        <PohonKelapa x={90} y={860} s={0.85} />
        {/* udara panas bergelombang */}
        {[420, 900, 1300, 1600].map((x, i) => (
          <path
            key={x}
            d={`M ${x} 420 q 12 -18 0 -36 q -12 -18 0 -36`}
            fill="none"
            stroke={warna.oranye}
            strokeWidth={5}
            strokeLinecap="round"
            opacity={0.35 + 0.25 * Math.sin(frame / 12 + i)}
          />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

export const LatarPolos: React.FC<{ atas?: string; bawah?: string }> = ({
  atas = "#DDF3FF",
  bawah = "#FFF6E5",
}) => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${atas}, ${bawah})` }}>
    <svg viewBox="0 0 1920 1080" width="100%" height="100%">
      {Array.from({ length: 24 }, (_, i) => (
        <circle key={i} cx={(i * 337) % 1920} cy={(i * 211) % 1080} r={6 + (i % 4) * 3} fill="#FFFFFF" opacity={0.5} />
      ))}
    </svg>
  </AbsoluteFill>
);
