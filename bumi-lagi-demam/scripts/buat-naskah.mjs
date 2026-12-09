// Membuat naskah_narasi.md, subtitle.srt, dan timing.md dari src/script.ts.
// Jalankan: npm run naskah   (butuh Node.js 22.18+ yang bisa membaca .ts langsung)
import { writeFileSync, mkdirSync } from "node:fs";
import {
  scenes,
  waktuDialog,
  mulaiScene,
  totalDetik,
  hitungKata,
  KATA_PER_MENIT,
  JUDUL_VIDEO,
  SUBJUDUL_VIDEO,
  kredit,
} from "../src/script.ts";

const fmtMenit = (d) => {
  const m = Math.floor(d / 60);
  const s = Math.floor(d % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
};
const fmtSrt = (d) => {
  const ms = Math.round(d * 1000);
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const r = ms % 1000;
  const p = (n, w = 2) => String(n).padStart(w, "0");
  return `${p(h)}:${p(m)}:${p(s)},${p(r, 3)}`;
};

const peringatan = [];
let md = `# Naskah Narasi — ${JUDUL_VIDEO} ${SUBJUDUL_VIDEO}\n\n`;
md += `IPAS Kelas 4 MI (Fase B) · Efek Rumah Kaca dan Gas Karbon di Sekitarku\n\n`;
md += `Total durasi: **${fmtMenit(totalDetik())}** · Kecepatan baca acuan: ${KATA_PER_MENIT} kata/menit\n\n`;
md += `Petunjuk rekam: baca dengan ceria dan pelan. Waktu di kiri = kapan kalimat dimulai di video (menit:detik). `;
md += `Rekam tiap tokoh terpisah supaya mudah digeser di CapCut.\n\n`;

let srt = "";
let nomorSrt = 1;
let totalKata = 0;
let timing = `# Timing Scene\n\n| # | Scene | Mulai | Selesai | Durasi (dtk) | Frame mulai |\n|---|---|---|---|---|---|\n`;

scenes.forEach((s, i) => {
  const awal = mulaiScene(i);
  const baris = waktuDialog(s);
  const akhirBicara = baris.length ? baris[baris.length - 1].selesai : 0;
  const sisa = s.durasiDetik - akhirBicara;
  if (sisa < 1) peringatan.push(`Scene ${s.nomor}: narasi terlalu padat (sisa ${sisa.toFixed(1)} dtk)`);

  timing += `| ${s.nomor} | ${s.judul} | ${fmtMenit(awal)} | ${fmtMenit(awal + s.durasiDetik)} | ${s.durasiDetik} | ${awal * 30} |\n`;

  md += `---\n\n## Scene ${s.nomor} — ${s.judul}  \`${fmtMenit(awal)}–${fmtMenit(awal + s.durasiDetik)}\` (${s.durasiDetik} dtk)\n\n`;
  md += `*Visual:* ${s.visual}\n\n`;
  md += `*Teks layar:* ${s.teksLayar.map((t) => `“${t}”`).join(" · ")}\n\n`;
  for (const b of baris) {
    totalKata += hitungKata(b.teks);
    md += `- \`${fmtMenit(awal + b.mulai)}\` **${b.tokoh.toUpperCase()}:** ${b.teks}\n`;
    if (b.teks.startsWith("Pause dulu")) md += `  - *(hitung mundur 5 detik, tidak ada suara / musik pelan saja)*\n`;
    srt += `${nomorSrt++}\n${fmtSrt(awal + b.mulai)} --> ${fmtSrt(awal + b.selesai)}\n${b.tokoh === "Berdua" ? "" : b.tokoh + ": "}${b.teks}\n\n`;
  }
  md += `\n*Narasi selesai di detik ${akhirBicara.toFixed(1)} dari ${s.durasiDetik} (sisa ${sisa.toFixed(1)} dtk untuk animasi).*\n\n`;
});

md += `---\n\n## Kredit\n\n- ${kredit.tim}\n- ${kredit.prodi}\n- ${kredit.kampus}\n`;
md += kredit.sumber.map((x) => `- Sumber: ${x}\n`).join("");
md += `\nTotal kata narasi: ${totalKata} (≈ ${fmtMenit((totalKata / KATA_PER_MENIT) * 60)} waktu bicara murni).\n`;

writeFileSync("naskah_narasi.md", md);
writeFileSync("subtitle.srt", srt);
mkdirSync("out", { recursive: true });
writeFileSync("out/timing.md", timing);

console.log(`Total durasi : ${fmtMenit(totalDetik())} (${totalDetik()} dtk)`);
console.log(`Total kata   : ${totalKata}`);
console.log(peringatan.length ? "PERINGATAN:\n" + peringatan.join("\n") : "Semua scene muat.");
for (const [i, s] of scenes.entries()) {
  const b = waktuDialog(s);
  console.log(`S${s.nomor}\t${s.durasiDetik}s\tbicara s/d ${b.at(-1).selesai.toFixed(1)}s\tmulai ${fmtMenit(mulaiScene(i))}`);
}
