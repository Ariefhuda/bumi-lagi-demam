/**
 * Contoh scene (Fase 2) — Scene 2 "Kok Gerah Sekali?"
 * Dipakai untuk menilai gaya visual sebelum semua scene dibuat.
 */
import React from "react";
import { AbsoluteFill } from "remotion";
import { Fikri } from "../characters/Fikri";
import { Aisyah } from "../characters/Aisyah";
import { Bumi } from "../characters/Bumi";
import { LatarJalanMedan } from "../components/Background";
import { JudulPojok, TeksKunci } from "../components/Teks";
import { warna } from "../theme";

export const ContohScene02: React.FC = () => (
  <AbsoluteFill>
    <LatarJalanMedan />
    <JudulPojok nomor={2} judul="Kok Gerah Sekali?" />
    {/* Bumi demam melayang di langit, dilingkari supaya jadi pusat perhatian */}
    <div style={{ position: "absolute", left: 1180, top: 40 }}>
      <Bumi kondisi="demam" selimut={0.9} ukuranPx={560} />
    </div>
    <div style={{ position: "absolute", left: 200, bottom: 20 }}>
      <Fikri ekspresi="sedih" pose="mengipas" berkeringat tinggi={640} />
    </div>
    <div style={{ position: "absolute", left: 620, bottom: 20 }}>
      <Aisyah ekspresi="menunjuk" bicara tinggi={640} />
    </div>
    <TeksKunci style={{ left: 1260, top: 640 }} warnaLatar={warna.panas} warnaTeks="#FFFFFF">
      Bumi juga demam!
    </TeksKunci>
  </AbsoluteFill>
);
