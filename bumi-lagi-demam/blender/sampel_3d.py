"""
sampel_3d.py — klip sampel 4 detik untuk menilai gaya 3D.

Jalankan (dari folder project):
  "C:/Program Files/Blender Foundation/Blender 5.2/blender.exe" -b --factory-startup \
      --python blender/sampel_3d.py -- [still|preview|full]

Isi: Fikri menyapa (antisipasi → angkat tangan dengan overshoot → melambai
dengan gerak susulan, berkedip, bicara), Bumi jatuh masuk dengan
squash & stretch lalu demam (selimut menebal & memerah), kamera mendorong pelan.
"""
import math
import os
import sys

import bpy

sys.path.append(os.path.dirname(os.path.abspath(__file__)))
from toon import PALET, bahan_toon, elips, kosong, kunci, kunci_rot_y, linear, reset_scene, silinder  # noqa: E402
from karakter import buat_bumi, buat_fikri, buat_selimut  # noqa: E402

AKAR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODE = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else "still"

s = reset_scene()
s.frame_start, s.frame_end = 1, 120

# ---------------- dunia & cahaya ----------------
w = bpy.data.worlds.new("Langit")
s.world = w
w.use_nodes = True
nt = w.node_tree
nt.nodes.clear()
bg_kamera = nt.nodes.new("ShaderNodeBackground")
bg_kamera.inputs["Color"].default_value = linear(PALET["langit"])
bg_cahaya = nt.nodes.new("ShaderNodeBackground")
bg_cahaya.inputs["Color"].default_value = (1, 1, 1, 1)
bg_cahaya.inputs["Strength"].default_value = 0.35
lp = nt.nodes.new("ShaderNodeLightPath")
mx = nt.nodes.new("ShaderNodeMixShader")
o = nt.nodes.new("ShaderNodeOutputWorld")
nt.links.new(lp.outputs["Is Camera Ray"], mx.inputs["Fac"])
nt.links.new(bg_cahaya.outputs[0], mx.inputs[1])
nt.links.new(bg_kamera.outputs[0], mx.inputs[2])
nt.links.new(mx.outputs[0], o.inputs["Surface"])

target = kosong("Target", (0.5, 0, 1.0))
sun_d = bpy.data.lights.new("Matahari", "SUN")
sun_d.energy = 3.0
sun_d.angle = math.radians(2)
sun = bpy.data.objects.new("Matahari", sun_d)
s.collection.objects.link(sun)
sun.location = (5, -5, 7)
c = sun.constraints.new("TRACK_TO")
c.target = target
c.track_axis = "TRACK_NEGATIVE_Z"
c.up_axis = "UP_Y"

# ---------------- latar sederhana berlapis ----------------
tanah = bahan_toon("Tanah", PALET["rumput"])
elips("Tanah", (0, 4, -2.0), (14, 10, 2.0), tanah, garis=0, seg=96)
bukit = bahan_toon("Bukit", "#A6DE8F", bayang=(0.75, 0.8, 0.9))
elips("Bukit1", (-5, 14, -1.5), (7, 3, 3.2), bukit, garis=0.02)
elips("Bukit2", (6, 16, -1.8), (9, 3, 3.6), bukit, garis=0.02)
daun = bahan_toon("Daun", PALET["daun"])
batang = bahan_toon("Batang", PALET["batang"])
for i, (x, y, sk) in enumerate(((-3.6, 3.5, 1.0), (3.9, 4.5, 1.2), (-1.8, 7.5, 0.8), (2.4, 9, 0.9))):
    silinder(f"Batang{i}", (x, y, 0.7 * sk), 0.12 * sk, 0.09 * sk, 1.4 * sk, batang, bevel=0.02)
    for j, (dx, dz, r) in enumerate(((0, 1.75, 0.75), (-0.5, 1.4, 0.55), (0.5, 1.45, 0.6))):
        elips(f"Daun{i}_{j}", (x + dx * sk, y, dz * sk), (r * sk, r * sk, r * 0.9 * sk), daun, garis=0.015)
awan = bahan_toon("Awan", "#FFFFFF", bayang=(0.82, 0.86, 0.96))
for i, (x, z) in enumerate(((-4.5, 4.2), (3.5, 4.8))):
    for j, (dx, dz, r) in enumerate(((0, 0, 0.6), (0.6, 0.15, 0.75), (1.25, 0, 0.55))):
        elips(f"Awan{i}_{j}", (x + dx, 15, z + dz), (r, r * 0.6, r * 0.8), awan, garis=0.02)

# ---------------- karakter ----------------
F = buat_fikri((-0.75, 0, 0))
F["root"].rotation_euler = (0, 0, math.radians(18))  # menghadap sedikit ke kanan (sudut ¾)
B = buat_bumi((1.25, 0.6, 1.35), r=0.72)
selimut, warna_selimut, ramp_selimut = buat_selimut(B["badan"], r=0.72)

# ================= ANIMASI =================
# --- Fikri: napas & badan bergoyang (body bob) ---
for f in range(1, 121, 15):
    k = (f // 15) % 2
    kunci(F["pinggul"], "location", f, (0, 0, 0.52 - 0.012 * k))
    kunci(F["pinggul"], "scale", f, (1 + 0.01 * k, 1 + 0.01 * k, 1 - 0.012 * k))

# --- lengan kiri santai, sedikit ayun ---
kunci_rot_y(F["bahu_kiri"], 1, 8)
kunci_rot_y(F["siku_kiri"], 1, -6)
kunci_rot_y(F["bahu_kiri"], 60, 10)
kunci_rot_y(F["bahu_kiri"], 120, 8)

# --- lengan kanan: diam → antisipasi → angkat (overshoot) → melambai ---
bk, sk, tk = F["bahu_kanan"], F["siku_kanan"], F["tangan_kanan"]
kunci_rot_y(bk, 1, -8)
kunci_rot_y(sk, 1, 6)
kunci_rot_y(bk, 12, -2)  # antisipasi: sedikit turun/ke belakang dulu
kunci_rot_y(sk, 12, 12)
kunci_rot_y(bk, 22, -152)  # melesat naik
kunci_rot_y(sk, 24, -38)  # siku menyusul 2 frame (follow-through)
kunci_rot_y(bk, 27, -140)  # overshoot balik
kunci_rot_y(bk, 32, -146)  # mantap
ayun = [(-30, 34), (20, 42), (-30, 50), (20, 58), (-30, 66), (20, 74), (-25, 82), (15, 90), (-10, 98)]
for sudut, f in ayun:
    kunci_rot_y(sk, f, sudut)
    kunci(tk, "rotation_euler", f + 2, (0, sudut * 0.5, 0))  # tangan terlambat sedikit (overlap)
kunci_rot_y(bk, 98, -146)
kunci_rot_y(bk, 112, -40)
kunci_rot_y(sk, 112, 18)
kunci_rot_y(bk, 120, -12)
kunci_rot_y(sk, 120, 8)

# --- kepala: miring saat menyapa, angguk saat bicara ---
kp = F["kepala"]
kunci(kp, "rotation_euler", 1, (0, 0, 0))
kunci(kp, "rotation_euler", 14, (4, 0, 0))
kunci(kp, "rotation_euler", 26, (-3, 7, 6))
kunci(kp, "rotation_euler", 70, (-2, 6, 4))
kunci(kp, "rotation_euler", 84, (3, 2, 0))
kunci(kp, "rotation_euler", 96, (-2, 0, -2))
kunci(kp, "rotation_euler", 120, (0, 0, 0))

# --- kedip (3 frame tutup) ---
for m in F["mata"]:
    for f0 in (48, 102):
        kunci(m, "scale", f0, (1, 1, 1))
        kunci(m, "scale", f0 + 2, (1.1, 1, 0.08))
        kunci(m, "scale", f0 + 5, (1, 1, 1))

# --- mulut bicara (on threes) ---
import random as _r

_r.seed(4)
mp = F["mulut"]
kunci(mp, "scale", 1, (1, 1, 1))
for f in range(60, 112, 3):
    buka = _r.choice((0.35, 0.9, 1.3, 0.6, 1.1))
    lebar = _r.choice((0.85, 1.0, 1.15))
    kunci(mp, "scale", f, (lebar, 1, buka))
kunci(mp, "scale", 114, (1, 1, 1))

# --- alis naik saat menyapa ---
for s_ in (-1, 1):
    a = F[f"alis{s_}"]
    kunci(a, "location", 1, tuple(a.location))
    up = tuple(a.location)
    kunci(a, "location", 24, (up[0], up[1], up[2] + 0.035))
    kunci(a, "location", 60, (up[0], up[1], up[2] + 0.035))
    kunci(a, "location", 70, up)

# --- Bumi: jatuh masuk dengan squash & stretch ---
br, bb = B["root"], B["badan"]
kunci(br, "location", 1, (1.25, 0.6, 3.8))
kunci(bb, "scale", 1, (1, 1, 1))
kunci(bb, "scale", 12, (0.86, 0.86, 1.18))  # meregang saat jatuh cepat
kunci(br, "location", 18, (1.25, 0.6, 1.2))
kunci(bb, "scale", 18, (1.2, 1.2, 0.8))  # gepeng saat "mendarat" di udara
kunci(br, "location", 26, (1.25, 0.6, 1.45))
kunci(bb, "scale", 25, (0.94, 0.94, 1.07))
kunci(bb, "scale", 31, (1.02, 1.02, 0.98))
kunci(bb, "scale", 36, (1, 1, 1))
for i, f in enumerate(range(36, 121, 21)):
    kunci(br, "location", f, (1.25, 0.6, 1.35 + (0.06 if i % 2 else 0)))
# Bumi sedikit berputar mengikuti kamera
kunci(bb, "rotation_euler", 1, (0, 0, -20))
kunci(bb, "rotation_euler", 120, (0, 0, -12))

# termometer bergoyang menyusul (follow-through)
tp = B["termo"]
for f, a in ((18, 48), (22, 74), (27, 55), (32, 66), (38, 60), (60, 64), (80, 58), (100, 63)):
    kunci(tp, "rotation_euler", f, (0, a, 0))

# selimut menebal & memerah (demam)
kunci(selimut, "scale", 30, (1, 1, 1))
kunci(selimut, "scale", 110, (1.28, 1.28, 1.28))
warna_selimut.default_value = linear(PALET["selimutTipis"])
warna_selimut.keyframe_insert("default_value", frame=40)
warna_selimut.default_value = linear(PALET["selimutTebal"])
warna_selimut.keyframe_insert("default_value", frame=110)

# keringat menetes
for i, k in enumerate(B["keringat"]):
    x, y, z = k.location
    for rep in range(3):
        f0 = 30 + i * 9 + rep * 30
        kunci(k, "location", f0, (x, y, z))
        kunci(k, "scale", f0, (0.3, 0.3, 0.3))
        kunci(k, "scale", f0 + 6, (1, 1, 1.1))
        kunci(k, "location", f0 + 24, (x, y - 0.02, z - 0.28))
        kunci(k, "scale", f0 + 24, (0.2, 0.2, 0.2))

# kedip Bumi lesu
for m in B["mata"]:
    kunci(m, "scale", 1, (1, 1, 0.55))
    for f0 in (64, 98):
        kunci(m, "scale", f0, (1, 1, 0.55))
        kunci(m, "scale", f0 + 3, (1.05, 1, 0.07))
        kunci(m, "scale", f0 + 7, (1, 1, 0.55))

# ---------------- kamera: dorong pelan + sedikit mengorbit ----------------
cam_d = bpy.data.cameras.new("Kamera")
cam_d.lens = 40
cam = bpy.data.objects.new("Kamera", cam_d)
s.collection.objects.link(cam)
s.camera = cam
fokus = kosong("Fokus", (0.25, 0.2, 1.05))
tc = cam.constraints.new("TRACK_TO")
tc.target = fokus
tc.track_axis = "TRACK_NEGATIVE_Z"
tc.up_axis = "UP_Y"
kunci(cam, "location", 1, (-0.9, -7.4, 1.6))
kunci(cam, "location", 120, (0.35, -6.0, 1.45))
kunci(fokus, "location", 1, (0.1, 0.2, 1.1))
kunci(fokus, "location", 120, (0.3, 0.2, 1.05))

# ---------------- simpan & render ----------------
os.makedirs(os.path.join(AKAR, "blender"), exist_ok=True)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(AKAR, "blender", "sampel_3d.blend"))

keluar = os.path.join(AKAR, "out", "sampel3d")
os.makedirs(keluar, exist_ok=True)
if MODE == "still":
    for f in (30, 70):
        s.frame_set(f)
        s.render.filepath = os.path.join(keluar, f"still_{f:03d}.png")
        bpy.ops.render.render(write_still=True)
else:
    s.render.resolution_percentage = 50 if MODE == "preview" else 100
    s.render.image_settings.file_format = "PNG"
    s.render.filepath = os.path.join(keluar, "frames", "f_")
    bpy.ops.render.render(animation=True)
print("SELESAI", MODE)
