/**
 * Komponen teks layar:
 * - JudulPojok : judul kecil scene di pojok kiri atas (segmenting)
 * - TeksKunci  : kata kunci besar dalam "pil" berwarna, muncul memantul
 */
import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, warna, ukuran } from "../theme";

export const JudulPojok: React.FC<{ nomor: number; judul: string }> = ({ nomor, judul }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 20 });
  return (
    <div
      style={{
        position: "absolute",
        left: 40,
        top: 36,
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "10px 26px 10px 12px",
        background: "rgba(255,255,255,0.92)",
        border: `4px solid ${warna.garis}`,
        borderRadius: 999,
        fontFamily: FONT,
        fontWeight: 700,
        fontSize: ukuran.judulPojok,
        color: warna.teks,
        transform: `translateX(${(1 - s) * -60}px)`,
        opacity: s,
      }}
    >
      <span
        style={{
          width: 50,
          height: 50,
          borderRadius: 999,
          background: warna.seragam,
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 800,
        }}
      >
        {nomor}
      </span>
      {judul}
    </div>
  );
};

export const TeksKunci: React.FC<{
  children: React.ReactNode;
  /** Frame (relatif Sequence) saat teks mulai muncul. */
  mulai?: number;
  warnaLatar?: string;
  warnaTeks?: string;
  besar?: number;
  style?: React.CSSProperties;
}> = ({ children, mulai = 0, warnaLatar = warna.matahari, warnaTeks = warna.teks, besar = ukuran.teksBesar, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - mulai, fps, config: { damping: 12, stiffness: 120 } });
  return (
    <div
      style={{
        position: "absolute",
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: besar,
        lineHeight: 1.1,
        color: warnaTeks,
        background: warnaLatar,
        border: `5px solid ${warna.garis}`,
        borderRadius: 32,
        padding: "14px 38px 8px",
        boxShadow: `0 8px 0 ${warna.garis}`,
        transform: `scale(${s})`,
        opacity: Math.min(1, s * 2),
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {children}
    </div>
  );
};
