// SAMPEL "Bumi Lagi Demam!" — gaya animation-studio (garis pensil bergetar, arsiran, kertas).
// Isi 8 detik: Fikri melambai & menyapa, Aisyah menunjuk, Bumi jatuh masuk (squash & stretch)
// lalu demam: selimut gas menebal dan memerah, termometer, kompres, keringat. Kamera mendorong pelan.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const W = G.W, H = G.H;
  const GROUND = 880;

  // ---------- warna (sama dengan palet video) ----------
  const C = {
    langit1: '#9ED9F7', langit2: '#E9F6FB', rumput: '#8BD670', rumputTua: '#5FA94E',
    dinding: '#FFF6E5', atap: '#3DAA63', atapTua: '#257A45', kayu: '#9A6B47', kaca: '#BFE7FF',
    laut: '#3FA9E6', darat: '#6CCB5F', panas: '#F0533F', kompres: '#DDF3FF', keringat: '#8FD8FF',
    selimut1: '#A8DEFF', selimut2: '#C98B80', ink: '#2A2320', kuning: '#F2B84B',
  };

  // ---------- tokoh (pakai sistem karakter animation-studio) ----------
  const FIKRI = {
    skin: '#D9A17A', hair: '#2A2320', hairStyle: 'short', headwear: 'topi', headwearColor: '#FFFFFF',
    outfit: 'shirt', shirt: '#3DAA63', collar: '#257A45', trim: '#257A45', sleeves: 'short',
    bottoms: 'pants', shorts: '#2E5E43', shoes: '#3A3A48', build: 'slim',
  };
  const AISYAH = {
    skin: '#E3B08A', hair: '#2A2320', hairStyle: 'hijab', hijab: '#A7DDF5',
    outfit: 'kameez', shirt: '#3DAA63', collar: '#257A45', trim: '#257A45', sleeves: 'long',
    bottoms: 'shalwar', shorts: '#2E5E43', shoes: '#3A3A48', build: 'slim',
  };

  // mulut bicara "on threes": berganti tiap 3 frame, deterministik
  const bicara = (t, seed) => {
    const k = Math.floor(t * 10);
    const v = U.hash ? U.hash(k, seed) : (Math.sin(k * 12.9898 + seed) * 43758.5453) % 1;
    const r = Math.abs(v) % 1;
    return r < 0.3 ? 'open' : r < 0.55 ? 'o' : r < 0.8 ? 'grin' : 'flat';
  };

  // ---------- latar: halaman madrasah ----------
  function latar(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, GROUND);
    g.addColorStop(0, C.langit1); g.addColorStop(1, C.langit2);
    ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400);
    // matahari
    G.rays(ctx, 1640, 170, { n: 14, r0: 95, r1: 150, color: C.kuning, lw: 7, alpha: 0.8, spin: t * 0.15 });
    G.ellipse(ctx, 1640, 170, 80, 80, { fill: '#FFD23F', lw: 5, seed: 2, hatch: { color: 'rgba(200,120,0,0.25)', gap: 8 } });
    // awan
    for (const [x, y, s] of [[260 + t * 8, 150, 1], [900 - t * 5, 110, 0.75]]) {
      G.poly(ctx, [[x - 90 * s, y + 30 * s], [x - 70 * s, y - 20 * s], [x - 10 * s, y - 45 * s], [x + 60 * s, y - 25 * s], [x + 95 * s, y + 25 * s]], { fill: '#FFFFFF', lw: 4, seed: 30 + s * 10 });
    }
    // bukit
    G.poly(ctx, [[-60, GROUND - 80], [420, GROUND - 170], [900, GROUND - 100], [1400, GROUND - 190], [1990, GROUND - 90], [1990, GROUND + 10], [-60, GROUND + 10]], { fill: '#A6DE8F', lw: 5, seed: 5, hatch: { color: 'rgba(40,90,30,0.15)', gap: 9 } });
    // gedung madrasah
    G.rrect(ctx, 260, 430, 820, 450, 6, { fill: C.dinding, lw: 6, seed: 11, hatch: { color: 'rgba(150,110,60,0.12)', gap: 10 } });
    G.poly(ctx, [[210, 445], [340, 320], [1000, 320], [1130, 445]], { fill: C.atap, lw: 6, seed: 12, hatch: { color: 'rgba(0,60,20,0.3)', gap: 7 } });
    G.poly(ctx, [[480, 320], [540, 255], [800, 255], [860, 320]], { fill: C.atapTua, lw: 6, seed: 13, hatch: { color: 'rgba(0,40,10,0.3)', gap: 7 } });
    // kubah + bulan sabit
    G.poly(ctx, [[600, 258], [606, 215], [630, 188], [670, 176], [710, 188], [734, 215], [740, 258]], { fill: C.kuning, lw: 5, seed: 14, hatch: { color: 'rgba(160,90,0,0.3)', gap: 7 } });
    G.line(ctx, [[670, 176], [670, 140]], { color: C.ink, lw: 5, seed: 16 });
    G.ellipse(ctx, 670, 128, 13, 13, { fill: C.kuning, lw: 4, seed: 17 });
    // papan nama di atap (tidak tertutup tokoh)
    G.rrect(ctx, 440, 350, 460, 62, 10, { fill: '#FFFFFF', lw: 5, seed: 15 });
    G.text(ctx, 'MADRASAH IBTIDAIYAH', 670, 394, { size: 34, color: C.atapTua, align: 'center', weight: 700 });
    for (const x of [320, 430, 900, 1010]) {
      G.rrect(ctx, x, 590, 70, 110, 30, { fill: C.kaca, lw: 5, seed: x, hatch: { color: 'rgba(30,90,150,0.2)', gap: 8, angle: 0.8 } });
    }
    G.rrect(ctx, 610, 640, 120, 240, 50, { fill: C.kayu, lw: 6, seed: 21, hatch: { color: 'rgba(60,30,10,0.3)', gap: 7 } });
    // pohon
    G.rrect(ctx, 1730, 600, 50, 290, 12, { fill: C.kayu, lw: 6, seed: 40 });
    G.ellipse(ctx, 1755, 540, 170, 150, { fill: '#5CC26B', lw: 6, seed: 41, hatch: { color: 'rgba(0,70,20,0.3)', gap: 8 } });
    // tanah
    G.poly(ctx, [[-60, GROUND], [1990, GROUND], [1990, H + 200], [-60, H + 200]], { fill: C.rumput, lw: 6, seed: 6, hatch: { color: 'rgba(30,90,20,0.2)', gap: 9 } });
  }

  // ---------- Bumi (dibangun dari primitif G) ----------
  function bumi(ctx, t) {
    const t0 = 0.6, tLand = 1.3;
    let x = 1390, y = 400, sx = 1, sy = 1;
    if (t < t0) return;
    if (t < tLand) {
      const u = (t - t0) / (tLand - t0);
      y = lerp(-260, 400, ease.inQuad(u)); sx = 0.86; sy = 1.18; // meregang saat jatuh
    } else {
      const a = t - tLand;
      const sq = Math.exp(-a * 6) * Math.cos(a * 14); // pegas teredam
      sx = 1 + 0.2 * sq; sy = 1 - 0.22 * sq;
      y = 400 + Math.sin(t * 2.2) * 10;
    }
    const R = 175;
    const demam = clamp((t - 2.5) / 4);
    ctx.save();
    ctx.translate(x, y);
    // selimut gas: lingkaran tembus pandang yang menebal & memerah
    const tebal = 26 + demam * 70;
    const wSel = demam < 0.5 ? C.selimut1 : C.selimut2;
    ctx.globalAlpha = 0.35 + 0.25 * demam;
    G.ellipse(ctx, 0, 0, R + 18 + tebal, R + 18 + tebal, { fill: wSel, lw: 4, seed: 70, hatch: { color: 'rgba(80,60,60,0.25)', gap: 10, angle: 0.4 } });
    ctx.globalAlpha = 1;
    ctx.scale(sx, sy);
    // bola + daratan
    G.ellipse(ctx, 0, 0, R, R, { fill: C.laut, lw: 7, seed: 71, hatch: { color: 'rgba(10,60,120,0.25)', gap: 8, angle: -0.6 } });
    G.poly(ctx, [[-130, -80], [-60, -135], [10, -110], [-10, -60], [-90, -30]], { fill: C.darat, lw: 5, seed: 72, hatch: { color: 'rgba(20,80,20,0.3)', gap: 7 } });
    G.poly(ctx, [[95, -40], [150, -10], [140, 70], [90, 60]], { fill: C.darat, lw: 5, seed: 73, hatch: { color: 'rgba(20,80,20,0.3)', gap: 7 } });
    G.poly(ctx, [[-120, 70], [-60, 60], [-50, 120], [-110, 125]], { fill: C.darat, lw: 5, seed: 74, hatch: { color: 'rgba(20,80,20,0.3)', gap: 7 } });
    if (demam > 0) { ctx.globalAlpha = 0.3 * demam; G.ellipse(ctx, 0, 0, R, R, { fill: C.panas, lw: 0, seed: 75 }); ctx.globalAlpha = 1; }
    // wajah
    const kedip = (t % 3.1) < 0.12;
    for (const s of [-1, 1]) {
      if (kedip) G.line(ctx, [[s * 55 - 20, -5], [s * 55 + 20, -5]], { color: C.ink, lw: 7, seed: 76 + s });
      else {
        G.ellipse(ctx, s * 55, -5, 19, 26 - 8 * demam, { fill: C.ink, lw: 3, seed: 77 + s });
        G.ellipse(ctx, s * 55 + 6, -14, 6, 7, { fill: '#FFFFFF', lw: 0, seed: 79 + s });
      }
      G.line(ctx, [[s * 55 - 22, -45 - 6 * s * -1 * demam], [s * 55 + 22, -45 + 6 * s * demam]], { color: C.ink, lw: 6, seed: 81 + s }); // alis sedih
      ctx.globalAlpha = 0.5 + 0.4 * demam;
      G.ellipse(ctx, s * 95, 45, 28, 17, { fill: '#F0645A', lw: 0, seed: 83 + s });
      ctx.globalAlpha = 1;
    }
    G.line(ctx, [[-30, 75], [-15, 68], [0, 75], [15, 68], [30, 75]], { color: C.ink, lw: 6, seed: 85 }); // mulut bergelombang
    if (demam > 0.05) {
      // termometer di mulut
      ctx.save(); ctx.translate(10, 72); ctx.rotate(-0.5 + Math.sin(t * 5) * 0.04);
      G.rrect(ctx, 0, -9, 120, 18, 9, { fill: '#FFFFFF', lw: 4, seed: 86 });
      G.rrect(ctx, 10, -4, 70 * demam + 10, 8, 4, { fill: C.panas, lw: 0, seed: 87 });
      G.ellipse(ctx, 0, 0, 12, 12, { fill: C.panas, lw: 4, seed: 88 });
      ctx.restore();
      // kompres di dahi
      ctx.save(); ctx.translate(0, -140); ctx.rotate(-0.08);
      G.rrect(ctx, -95, -26, 190, 52, 16, { fill: C.kompres, lw: 5, seed: 89, hatch: { color: 'rgba(60,120,170,0.3)', gap: 9 } });
      ctx.restore();
      // keringat menetes
      for (const [kx, ky, d] of [[-170, -40, 0], [165, -60, 0.6], [-150, 70, 1.1]]) {
        const p = ((t + d) % 1.4) / 1.4;
        ctx.globalAlpha = (1 - p) * demam;
        G.poly(ctx, [[kx, ky + p * 60 - 18], [kx + 12, ky + p * 60 + 6], [kx, ky + p * 60 + 14], [kx - 12, ky + p * 60 + 6]], { fill: C.keringat, lw: 3, seed: 90 + kx });
        ctx.globalAlpha = 1;
      }
    }
    ctx.restore();
  }

  // ---------- tokoh ----------
  function tokoh(ctx, t) {
    // Fikri: melambai lalu bicara
    const fikriBicara = t > 1.0 && t < 3.4;
    Ch.person(ctx, {
      x: 430, y: GROUND + 40, s: 1.08, pose: 'stand', style: FIKRI,
      gesture: t < 3.6 ? 'lambai' : t < 4.2 ? null : t < 5.6 ? 'kaget' : 'pikir',
      eyes: t > 4.2 && t < 5.5 ? 'wide' : 'normal', brows: t > 4.2 ? 'worried' : 'up',
      mouth: fikriBicara ? bicara(t, 1) : t > 4.2 ? 'o' : 'smile',
      look: t > 3.6 ? 1 : 0.2, headRot: Math.sin(t * 2) * 0.03, sweat: t > 5.5,
    });
    // Aisyah: menyapa, lalu menunjuk Bumi sambil menjelaskan
    const aisyahBicara = t > 3.8 && t < 7.4;
    Ch.person(ctx, {
      x: 800, y: GROUND + 40, s: 1.08, pose: 'stand', style: AISYAH,
      gesture: t < 3.2 ? 'lambai' : t < 5.2 ? 'tunjuk' : 'jelaskan',
      eyes: 'normal', brows: aisyahBicara ? 'up' : 'neutral',
      mouth: aisyahBicara ? bicara(t, 2) : 'smile',
      look: t > 3.2 ? 1 : -0.3, lookY: t > 3.2 ? -0.6 : 0, headRot: Math.sin(t * 1.7 + 1) * 0.03,
    });
  }

  Studio.film({
    draw(ctx, t) {
      // kamera mendorong pelan ke arah Bumi
      const z = lerp(1.0, 1.1, ease.inOutQuad(clamp(t / 8)));
      ctx.save();
      ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2 - (z - 1) * 600, -H / 2 - (z - 1) * 300);
      latar(ctx, t);
      bumi(ctx, t);
      tokoh(ctx, t);
      ctx.restore();
      G.caption(ctx, { t: 0.4, end: 3.0, text: 'Bumi Lagi Demam!', x: 140, y: 120, rot: -0.04, size: 72 }, t);
      G.caption(ctx, { t: 4.2, end: 7.8, text: 'selimut gasnya makin tebal...', x: 1080, y: 760, rot: 0.03, size: 52 }, t);
    },
    post: { paper: 0.45, vignette: 0.28, grain: 0.05 },
  });
})();
