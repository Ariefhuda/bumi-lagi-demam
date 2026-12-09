/**
 * Lembar karakter (Fase 2): menampilkan semua ekspresi, pose, dan kondisi
 * karakter dalam satu layar, untuk dicek sebelum animasi dibuat.
 */
import React from "react";
import { AbsoluteFill } from "remotion";
import { Fikri } from "../characters/Fikri";
import { Aisyah } from "../characters/Aisyah";
import { Bumi } from "../characters/Bumi";
import { GasCloud } from "../characters/GasCloud";
import { DAFTAR_EKSPRESI } from "../characters/bagian";
import { Termometer } from "../components/Termometer";
import { LatarPolos } from "../components/Background";
import { FONT, warna } from "../theme";

const Judul: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      position: "absolute",
      top: 30,
      width: "100%",
      textAlign: "center",
      fontFamily: FONT,
      fontWeight: 800,
      fontSize: 64,
      color: warna.teks,
    }}
  >
    {children}
  </div>
);

const Label: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      fontFamily: FONT,
      fontWeight: 700,
      fontSize: 36,
      color: warna.teks,
      background: "#FFFFFF",
      border: `4px solid ${warna.garis}`,
      borderRadius: 999,
      padding: "4px 24px 0",
      marginTop: 22,
    }}
  >
    {children}
  </div>
);

const Baris: React.FC<{ children: React.ReactNode; top?: number }> = ({ children, top = 140 }) => (
  <div
    style={{
      position: "absolute",
      top,
      left: 0,
      right: 0,
      display: "flex",
      justifyContent: "space-evenly",
      alignItems: "flex-end",
    }}
  >
    {children}
  </div>
);

const Sel: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
    {children}
    <Label>{label}</Label>
  </div>
);

export const LembarEkspresi: React.FC<{ tokoh: "Fikri" | "Aisyah" }> = ({ tokoh }) => {
  const K = tokoh === "Fikri" ? Fikri : Aisyah;
  return (
    <AbsoluteFill>
      <LatarPolos />
      <Judul>{tokoh} — 5 ekspresi</Judul>
      <Baris top={170}>
        {DAFTAR_EKSPRESI.map((e) => (
          <Sel key={e} label={e}>
            <K ekspresi={e} tinggi={700} offsetKedip={40} />
          </Sel>
        ))}
      </Baris>
    </AbsoluteFill>
  );
};

export const LembarPose: React.FC = () => (
  <AbsoluteFill>
    <LatarPolos />
    <Judul>Pose & gerak (melambai, mengipas, bicara)</Judul>
    <Baris top={170}>
      <Sel label="Fikri melambai">
        <Fikri ekspresi="senang" pose="melambai" tinggi={680} />
      </Sel>
      <Sel label="Fikri kepanasan">
        <Fikri ekspresi="sedih" pose="mengipas" berkeringat tinggi={680} />
      </Sel>
      <Sel label="Fikri bicara">
        <Fikri ekspresi="heran" bicara tinggi={680} />
      </Sel>
      <Sel label="Aisyah melambai">
        <Aisyah ekspresi="senang" pose="melambai" tinggi={680} />
      </Sel>
      <Sel label="Aisyah menjelaskan">
        <Aisyah ekspresi="menunjuk" bicara tinggi={680} />
      </Sel>
    </Baris>
  </AbsoluteFill>
);

export const LembarBumi: React.FC = () => (
  <AbsoluteFill>
    <LatarPolos />
    <Judul>Bumi, selimut gas, awan gas karbon, termometer</Judul>
    <Baris top={150}>
      <Sel label="beku (tanpa selimut)">
        <Bumi kondisi="beku" ukuranPx={400} />
      </Sel>
      <Sel label="nyaman (selimut pas)">
        <Bumi kondisi="nyaman" selimut={0.15} ukuranPx={400} />
      </Sel>
      <Sel label="demam (selimut tebal)">
        <Bumi kondisi="demam" selimut={1} ukuranPx={400} />
      </Sel>
      <Sel label="sembuh">
        <Bumi kondisi="sembuh" selimut={0.15} ukuranPx={400} />
      </Sel>
    </Baris>
    <Baris top={680}>
      <Sel label="awan gas karbon">
        <div style={{ display: "flex", gap: 20, alignItems: "flex-end" }}>
          <GasCloud ukuranPx={170} label="CO₂" />
          <GasCloud ukuranPx={120} offset={30} ekspresi="senang" />
          <GasCloud ukuranPx={90} offset={60} />
        </div>
      </Sel>
      <Sel label="termometer: dingin → panas">
        <div style={{ display: "flex", gap: 40, alignItems: "flex-end" }}>
          <Termometer nilai={0.1} tinggi={240} />
          <Termometer nilai={0.5} tinggi={240} />
          <Termometer nilai={0.95} tinggi={240} />
        </div>
      </Sel>
    </Baris>
  </AbsoluteFill>
);

/** Palet warna untuk dicek (dan dipakai juga di Blender). */
export const LembarPalet: React.FC = () => {
  const entri = Object.entries(warna);
  return (
    <AbsoluteFill>
      <LatarPolos />
      <Judul>Palet warna (theme.ts)</Judul>
      <div
        style={{
          position: "absolute",
          top: 150,
          left: 60,
          right: 60,
          display: "grid",
          gridTemplateColumns: "repeat(10, 1fr)",
          gap: 18,
        }}
      >
        {entri.map(([nama, hex]) => (
          <div key={nama} style={{ display: "flex", flexDirection: "column", alignItems: "center", fontFamily: FONT, fontSize: 22, color: warna.teks }}>
            <div style={{ width: 110, height: 64, background: hex, border: `4px solid ${warna.garis}`, borderRadius: 16 }} />
            <b>{nama}</b>
            <span>{hex}</span>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
