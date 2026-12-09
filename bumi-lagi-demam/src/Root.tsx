/**
 * Root.tsx — daftar semua komposisi Remotion.
 * Folder "Fase2" berisi lembar karakter dan contoh scene untuk pengecekan gaya.
 */
import React from "react";
import { Composition, Folder } from "remotion";
import { FPS, LEBAR, TINGGI } from "./script";
import {
  LembarBumi,
  LembarEkspresi,
  LembarPalet,
  LembarPose,
} from "./lembar/LembarKarakter";
import { ContohScene02 } from "./lembar/ContohScene02";

const umum = { durationInFrames: 150, fps: FPS, width: LEBAR, height: TINGGI };

export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="Fase2">
      <Composition id="LembarFikri" component={LembarEkspresi} defaultProps={{ tokoh: "Fikri" as const }} {...umum} />
      <Composition id="LembarAisyah" component={LembarEkspresi} defaultProps={{ tokoh: "Aisyah" as const }} {...umum} />
      <Composition id="LembarPose" component={LembarPose} {...umum} />
      <Composition id="LembarBumi" component={LembarBumi} {...umum} />
      <Composition id="LembarPalet" component={LembarPalet} {...umum} />
      <Composition id="ContohScene02" component={ContohScene02} {...umum} />
    </Folder>
  );
};
