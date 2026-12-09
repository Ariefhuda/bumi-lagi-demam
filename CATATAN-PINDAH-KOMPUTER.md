# Catatan pindah komputer — "Bumi Lagi Demam!"

## Isi repo
- `bumi-lagi-demam/` — project utama (Remotion). `src/script.ts` = sumber kebenaran naskah & durasi.
  - `blender/` — skrip Blender (toon.py, karakter.py, sampel_3d.py) untuk shot 3D.
  - `assets/arab/` — placeholder teks Arab (diisi sendiri setelah dicek, jangan dari ingatan).
- `sampel-animation-studio/` — sampel gaya "paper" (garis pensil bergetar) yang sedang dinilai.
  - `engine/video/chars.js` sudah dimodifikasi (tangan, sepatu, siku, gerakan `lambai/tunjuk/kaget/pikir/jelaskan`);
    aslinya di `chars.asli.js`.
- `PROMPT_Claude_Code_Bumi_Lagi_Demam.md` — brief lengkap lomba.

Folder `out/` dan `node_modules/` TIDAK ikut (bisa dibuat ulang).

## Posisi terakhir
- Fase 1 (naskah) dan Fase 2 (karakter) sudah disetujui; gaya visual sedang diganti.
- Sampel animation-studio v2 (tangan & sepatu diperbaiki) menunggu persetujuan → lalu Fase 3 (storyboard 13 scene).

## Menyiapkan di komputer baru
Butuh: Node 22+, Git, Google Chrome, (opsional) Blender 5.x.

```powershell
cd bumi-lagi-demam
npm install
npm run naskah
```

Render sampel animation-studio (ffmpeg diambil dari Remotion setelah `npm install` di atas):
```powershell
cd sampel-animation-studio
$env:CHROME_PATH = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$env:PATH = "$PWD\..\bumi-lagi-demam\node_modules\@remotion\compositor-win32-x64-msvc;$env:PATH"
node engine/render.js video
```

Blender (headless):
```powershell
blender -b --factory-startup --python bumi-lagi-demam/blender/sampel_3d.py -- still
```
