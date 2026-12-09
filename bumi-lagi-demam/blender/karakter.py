"""
karakter.py — Fikri dan Bumi versi 3D (toon), dibuat seluruhnya dari kode.

Kamera melihat ke arah +Y, jadi "depan" karakter = -Y, kanan layar = +X.
Setiap fungsi mengembalikan dict berisi sendi (empty) untuk dianimasikan.
"""
import math
from toon import PALET, bahan_datar, bahan_toon, elips, kosong, linear, silinder


def _depan(rx, ry, rz, x, z):
    """Koordinat y permukaan depan elipsoid (pusat 0) pada (x, z)."""
    v = 1 - (x / rx) ** 2 - (z / rz) ** 2
    return -ry * math.sqrt(max(v, 0.0))


# ------------------------------------------------------------------
# FIKRI
# ------------------------------------------------------------------


def buat_fikri(loc=(0, 0, 0)):
    kulit = bahan_toon("Kulit", PALET["kulit"])
    seragam = bahan_toon("Seragam", PALET["seragam"])
    seragam_tua = bahan_toon("SeragamTua", PALET["seragamTua"])
    celana = bahan_toon("Celana", PALET["celana"])
    peci = bahan_toon("Peci", PALET["peci"], bayang=(0.80, 0.82, 0.92))
    rambut = bahan_toon("Rambut", PALET["rambut"], bayang=(0.7, 0.7, 0.8))
    sepatu = bahan_toon("Sepatu", PALET["sepatu"])
    hitam = bahan_datar("MataHitam", PALET["garis"])
    putih = bahan_datar("Putih", "#FFFFFF")
    pipi = bahan_datar("Pipi", PALET["pipi"])
    mulut = bahan_toon("MulutDalam", PALET["mulutDalam"])
    lidah = bahan_datar("Lidah", PALET["lidah"])

    J = {}
    root = kosong("Fikri", loc)
    J["root"] = root
    pinggul = kosong("Fikri_pinggul", (0, 0, 0.52), root)
    J["pinggul"] = pinggul

    # --- kaki (ikut root, bukan pinggul, supaya kaki tetap menapak) ---
    for s, nama in ((-1, "kiri"), (1, "kanan")):
        elips(f"Fikri_celana_{nama}", (0.12 * s, 0, 0.30), (0.115, 0.115, 0.22), celana, root)
        elips(f"Fikri_sepatu_{nama}", (0.13 * s, -0.05, 0.065), (0.12, 0.17, 0.075), sepatu, root)

    # --- badan ---
    TR = (0.29, 0.235, 0.355)
    elips("Fikri_badan", (0, 0, 0.24), TR, seragam, pinggul)
    elips("Fikri_kerah", (0, -0.03, 0.53), (0.19, 0.16, 0.06), seragam_tua, pinggul)
    for i, z in enumerate((0.40, 0.27, 0.14)):
        y = _depan(TR[0], TR[1], TR[2], 0, z - 0.24)
        elips(f"Fikri_kancing{i}", (0, y - 0.005, z), (0.022, 0.012, 0.022), putih, pinggul, garis=0.006)
    # saku + lencana
    y = _depan(TR[0], TR[1], TR[2], -0.14, 0.12)
    elips("Fikri_lencana", (-0.14, y - 0.004, 0.36), (0.03, 0.01, 0.03), bahan_toon("Lencana", PALET["matahari"]), pinggul, garis=0.006)

    # --- kepala ---
    leher = kosong("Fikri_leher", (0, 0, 0.56), pinggul)
    J["kepala"] = leher
    HR = (0.42, 0.39, 0.40)
    HZ = 0.36
    elips("Fikri_kepala", (0, 0, HZ), HR, kulit, leher)
    elips("Fikri_rambut", (0, 0.07, HZ + 0.12), (0.43, 0.38, 0.26), rambut, leher)
    silinder("Fikri_peci", (0, 0.03, HZ + 0.30), 0.345, 0.33, 0.21, peci, leher, rot=(-8, 0, 0), bevel=0.035)
    for s in (-1, 1):
        elips(f"Fikri_telinga{s}", (0.405 * s, 0.03, HZ - 0.01), (0.07, 0.05, 0.09), kulit, leher)

    # mata (ditaruh di permukaan depan kepala)
    J["mata"] = []
    for s in (-1, 1):
        x, z = 0.145 * s, 0.03
        y = _depan(*HR, x, z)
        pv = kosong(f"Fikri_mataPivot{s}", (x, y + 0.012, HZ + z), leher)
        elips(f"Fikri_mata{s}", (0, 0, 0), (0.058, 0.03, 0.088), hitam, pv, garis=0)
        elips(f"Fikri_kilau{s}", (0.018, -0.028, 0.03), (0.022, 0.01, 0.024), putih, pv, garis=0)
        elips(f"Fikri_kilauKecil{s}", (-0.02, -0.028, -0.035), (0.01, 0.006, 0.01), putih, pv, garis=0)
        J["mata"].append(pv)
        # alis
        al = kosong(f"Fikri_alisPivot{s}", (x, _depan(*HR, x, 0.15) - 0.005, HZ + 0.15), leher, rot=(0, 7 * s, 0))
        elips(f"Fikri_alis{s}", (0, 0, 0), (0.06, 0.018, 0.017), hitam, al, garis=0)
        J[f"alis{s}"] = al
        # pipi merona
        xp, zp = 0.25 * s, -0.08
        elips(f"Fikri_pipi{s}", (xp, _depan(*HR, xp, zp) + 0.005, HZ + zp), (0.065, 0.02, 0.04), pipi, leher, rot=(0, 0, 30 * s), garis=0)
    elips("Fikri_hidung", (0, _depan(*HR, 0, -0.04) - 0.005, HZ - 0.04), (0.035, 0.03, 0.03), kulit, leher, garis=0.006)
    mp = kosong("Fikri_mulutPivot", (0, _depan(*HR, 0, -0.14) + 0.012, HZ - 0.14), leher)
    elips("Fikri_mulut", (0, 0, 0), (0.085, 0.03, 0.05), mulut, mp, garis=0.006)
    elips("Fikri_lidah", (0, -0.012, -0.022), (0.045, 0.02, 0.022), lidah, mp, garis=0)
    J["mulut"] = mp

    # --- lengan: bahu → siku → tangan (empty sebagai sendi) ---
    for s, nama in ((-1, "kiri"), (1, "kanan")):
        bahu = kosong(f"Fikri_bahu_{nama}", (0.30 * s, 0, 0.43), pinggul)
        elips(f"Fikri_lengan_baju_{nama}", (0, 0, -0.08), (0.088, 0.088, 0.11), seragam, bahu)
        elips(f"Fikri_lenganAtas_{nama}", (0, 0, -0.16), (0.078, 0.078, 0.16), kulit, bahu)
        siku = kosong(f"Fikri_siku_{nama}", (0, 0, -0.28), bahu)
        elips(f"Fikri_lenganBawah_{nama}", (0, 0, -0.12), (0.074, 0.074, 0.15), kulit, siku)
        tangan = kosong(f"Fikri_tangan_{nama}", (0, 0, -0.27), siku)
        elips(f"Fikri_telapak_{nama}", (0, 0, -0.04), (0.088, 0.07, 0.095), kulit, tangan)
        elips(f"Fikri_jempol_{nama}", (-0.055 * s, -0.03, 0.0), (0.03, 0.03, 0.045), kulit, tangan, rot=(0, 30 * s, 0))
        J[f"bahu_{nama}"] = bahu
        J[f"siku_{nama}"] = siku
        J[f"tangan_{nama}"] = tangan
    return J


# ------------------------------------------------------------------
# BUMI
# ------------------------------------------------------------------


def _warna_bumi(N, L):
    """Laut + daratan dari noise prosedural (bukan peta asli, bukan tekstur internet)."""
    tc = N.new("ShaderNodeTexCoord")
    noise = N.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 1.6
    noise.inputs["Detail"].default_value = 2.0
    noise.inputs["Roughness"].default_value = 0.45
    ramp = N.new("ShaderNodeValToRGB")
    ramp.color_ramp.interpolation = "CONSTANT"
    e = ramp.color_ramp.elements
    e[0].position = 0.0
    e[0].color = linear(PALET["laut"])
    e[1].position = 0.56
    e[1].color = linear(PALET["darat"])
    L.new(tc.outputs["Object"], noise.inputs["Vector"])
    L.new(noise.outputs["Fac"], ramp.inputs["Fac"])
    return ramp.outputs["Color"]


def buat_bumi(loc=(0, 0, 0), r=0.75):
    bumi = bahan_toon("Bumi", warna_node=_warna_bumi, bayang=(0.55, 0.58, 0.82))
    hitam = bahan_datar("MataHitam", PALET["garis"])
    putih = bahan_datar("Putih", "#FFFFFF")
    pipi = bahan_datar("PipiDemam", "#F0645A")
    mulut = bahan_toon("MulutDalam", PALET["mulutDalam"])
    kaca = bahan_toon("Termometer", "#FFFFFF", bayang=(0.8, 0.82, 0.92))
    merah = bahan_toon("Merah", PALET["panas"])
    kompres = bahan_toon("Kompres", PALET["kompres"], bayang=(0.75, 0.82, 0.95))
    keringat = bahan_toon("Keringat", PALET["keringat"], bayang=(0.75, 0.85, 1.0))

    J = {}
    root = kosong("Bumi", loc)
    J["root"] = root
    badan = kosong("Bumi_badan", (0, 0, 0), root)  # untuk squash & stretch
    J["badan"] = badan
    bola = elips("Bumi_bola", (0, 0, 0), (r, r, r), bumi, badan, garis=0.016, seg=64)
    J["bola"] = bola

    R = (r, r, r)
    J["mata"] = []
    for s in (-1, 1):
        x, z = 0.26 * r * s, 0.10 * r
        pv = kosong(f"Bumi_mataPivot{s}", (x, _depan(*R, x, z) + 0.015, z), badan)
        elips(f"Bumi_mata{s}", (0, 0, 0), (0.075, 0.03, 0.105), hitam, pv, garis=0)
        elips(f"Bumi_kilau{s}", (0.024, -0.03, 0.035), (0.028, 0.01, 0.03), putih, pv, garis=0)
        J["mata"].append(pv)
        # alis sedih (ujung dalam naik)
        az = 0.33 * r
        al = kosong(f"Bumi_alisPivot{s}", (x, _depan(*R, x, az) - 0.005, az), badan, rot=(0, 18 * s, 0))
        elips(f"Bumi_alis{s}", (0, 0, 0), (0.07, 0.02, 0.018), hitam, al, garis=0)
        xp, zp = 0.47 * r * s, -0.12 * r
        elips(f"Bumi_pipi{s}", (xp, _depan(*R, xp, zp) + 0.005, zp), (0.10, 0.02, 0.06), pipi, badan, rot=(0, 0, 28 * s), garis=0)
    mz = -0.27 * r
    mp = kosong("Bumi_mulutPivot", (-0.06, _depan(*R, -0.06, mz) + 0.01, mz), badan)
    elips("Bumi_mulut", (0, 0, 0), (0.07, 0.03, 0.035), mulut, mp, garis=0.006)
    J["mulut"] = mp

    # termometer di mulut (miring ke kanan atas), punya pivot sendiri untuk "goyang susulan"
    tp = kosong("Bumi_termoPivot", (-0.06, _depan(*R, -0.06, mz) - 0.01, mz), badan, rot=(0, 62, 0))
    silinder("Bumi_termo", (0, -0.03, 0.24), 0.03, 0.03, 0.46, kaca, tp, bevel=0.014, garis=0.008)
    elips("Bumi_termoBulb", (0, -0.03, 0.03), (0.042, 0.042, 0.05), merah, tp, garis=0.008)
    silinder("Bumi_termoIsi", (0, -0.062, 0.16), 0.013, 0.013, 0.24, merah, tp, bevel=0, garis=0)
    J["termo"] = tp

    # kompres di dahi
    kp = kosong("Bumi_kompresPivot", (0, _depan(*R, 0, 0.62 * r) + 0.03, 0.62 * r), badan, rot=(-35, 6, 0))
    elips("Bumi_kompres", (0, 0, 0), (0.36, 0.16, 0.07), kompres, kp, garis=0.012)
    J["kompres"] = kp

    # tetes keringat
    J["keringat"] = []
    for i, (x, z) in enumerate(((-0.72, 0.25), (0.74, 0.15), (-0.6, -0.3))):
        k = elips(f"Bumi_keringat{i}", (x * r, _depan(*R, x * r * 0.97, z * r) - 0.02, z * r), (0.04, 0.03, 0.06), keringat, badan, garis=0.006)
        J["keringat"].append(k)
    return J


def buat_selimut(parent, r=0.75):
    """Lapisan atmosfer tembus pandang (lebih tebal di tepi, seperti kaca)."""
    import bpy

    m = bpy.data.materials.new("Selimut")
    m.use_nodes = True
    m.surface_render_method = "BLENDED"
    nt = m.node_tree
    nt.nodes.clear()
    N, L = nt.nodes, nt.links
    out = N.new("ShaderNodeOutputMaterial")
    lw = N.new("ShaderNodeLayerWeight")
    lw.inputs["Blend"].default_value = 0.35
    ramp = N.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color = (0.03, 0.03, 0.03, 1)
    ramp.color_ramp.elements[1].position = 0.9
    ramp.color_ramp.elements[1].color = (0.85, 0.85, 0.85, 1)
    warna = N.new("ShaderNodeRGB")
    warna.outputs[0].default_value = linear(PALET["selimutTipis"])
    em = N.new("ShaderNodeEmission")
    tr = N.new("ShaderNodeBsdfTransparent")
    mix = N.new("ShaderNodeMixShader")
    L.new(lw.outputs["Facing"], ramp.inputs["Fac"])
    L.new(ramp.outputs["Color"], mix.inputs["Fac"])
    L.new(warna.outputs[0], em.inputs["Color"])
    L.new(tr.outputs[0], mix.inputs[1])
    L.new(em.outputs[0], mix.inputs[2])
    L.new(mix.outputs[0], out.inputs["Surface"])
    o = elips("Selimut", (0, 0, 0), (r * 1.12, r * 1.12, r * 1.12), m, parent, garis=0, seg=64)
    o.visible_shadow = False
    return o, warna.outputs[0], ramp
