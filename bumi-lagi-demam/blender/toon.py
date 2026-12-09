"""
toon.py — perkakas bersama untuk semua shot Blender "Bumi Lagi Demam!".

Gaya: kartun 3D dengan shading toon 2 tingkat (terang + bayangan bernuansa
ungu-biru), garis tepi hitam-cokelat (teknik "inverted hull"), dan warna
yang sama persis dengan src/theme.ts.

Semua bentuk dibuat dari kode (tanpa aset/tekstur dari internet).
"""
import math
import bmesh
import bpy
from mathutils import Vector

# ---- Palet (sama dengan src/theme.ts) ----
PALET = {
    "garis": "#2E211B",
    "kulit": "#EDB98F",
    "pipi": "#F5938B",
    "mulutDalam": "#8E3B3B",
    "lidah": "#F27D7D",
    "seragam": "#3DAA63",
    "seragamTua": "#257A45",
    "celana": "#2E5E43",
    "peci": "#FFFFFF",
    "putih": "#FFFFFF",
    "rambut": "#3A2A22",
    "jilbab": "#A7DDF5",
    "sepatu": "#3A3A48",
    "laut": "#3FA9E6",
    "darat": "#6CCB5F",
    "panas": "#F0533F",
    "es": "#E6F6FF",
    "langit": "#8ED6FF",
    "rumput": "#8BD670",
    "daun": "#5CC26B",
    "daunTua": "#3E9E50",
    "batang": "#9A6B47",
    "selimutTipis": "#A8DEFF",
    "selimutTebal": "#C98B80",
    "keringat": "#8FD8FF",
    "kompres": "#DDF3FF",
    "matahari": "#FFD23F",
}


def linear(hex_):
    """Ubah warna hex sRGB menjadi RGBA linear (yang dipakai node Blender)."""
    h = hex_.lstrip("#")
    out = []
    for i in (0, 2, 4):
        c = int(h[i : i + 2], 16) / 255
        out.append(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4)
    return (*out, 1.0)


def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    s.render.engine = "BLENDER_EEVEE"
    s.view_settings.view_transform = "Standard"  # warna keluar persis seperti palet
    s.view_settings.look = "None"
    s.render.resolution_x = 1920
    s.render.resolution_y = 1080
    s.render.fps = 30
    s.eevee.taa_render_samples = 16
    return s


# ------------------------------------------------------------------
# Bahan
# ------------------------------------------------------------------

_cache = {}


def _socket(node, name, tipe=None):
    for s in node.inputs:
        if s.name == name and (tipe is None or s.type == tipe):
            return s
    raise KeyError(name)


def bahan_toon(nama, warna_hex=None, bayang=(0.60, 0.58, 0.76), terang=1.0, warna_node=None):
    """
    Bahan toon: Diffuse → Shader to RGB → ColorRamp (tangga) × warna dasar → Emission.
    `bayang` = pengali warna di area gelap (diberi nuansa ungu-biru, bukan hitam).
    `warna_node` = fungsi (nodes, links) -> socket warna, untuk warna bertekstur.
    """
    if nama in _cache:
        return _cache[nama]
    m = bpy.data.materials.new(nama)
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    N, L = nt.nodes, nt.links
    out = N.new("ShaderNodeOutputMaterial")
    dif = N.new("ShaderNodeBsdfDiffuse")
    dif.inputs["Color"].default_value = (1, 1, 1, 1)
    s2r = N.new("ShaderNodeShaderToRGB")
    ramp = N.new("ShaderNodeValToRGB")
    ramp.color_ramp.interpolation = "CONSTANT"
    e = ramp.color_ramp.elements
    e[0].position = 0.0
    e[0].color = (*bayang, 1)
    e[1].position = 0.52  # batas terang/bayangan (makin besar, bayangan makin luas)
    e[1].color = (terang, terang, terang, 1)
    hl = e.new(1.6)  # kilau tipis di bagian yang paling terkena matahari
    hl.color = (terang * 1.07, terang * 1.07, terang * 1.07, 1)
    mix = N.new("ShaderNodeMix")
    mix.data_type = "RGBA"
    mix.blend_type = "MULTIPLY"
    _socket(mix, "Factor").default_value = 1.0
    if warna_node:
        L.new(warna_node(N, L), _socket(mix, "B", "RGBA"))
    else:
        _socket(mix, "B", "RGBA").default_value = linear(warna_hex)
    em = N.new("ShaderNodeEmission")
    L.new(dif.outputs[0], s2r.inputs[0])
    L.new(s2r.outputs["Color"], ramp.inputs["Fac"])
    L.new(ramp.outputs["Color"], _socket(mix, "A", "RGBA"))
    L.new(mix.outputs[2], em.inputs["Color"])
    L.new(em.outputs[0], out.inputs["Surface"])
    _cache[nama] = m
    return m


def bahan_datar(nama, warna_hex):
    """Warna rata tanpa bayangan (untuk mata, garis, pipi)."""
    if nama in _cache:
        return _cache[nama]
    m = bpy.data.materials.new(nama)
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = linear(warna_hex)
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    nt.links.new(em.outputs[0], out.inputs["Surface"])
    _cache[nama] = m
    return m


def bahan_garis():
    m = bahan_datar("Garis", PALET["garis"])
    m.use_backface_culling = True
    # cangkang garis tidak boleh menghalangi matahari (kalau tidak, semua jadi gelap)
    m.use_backface_culling_shadow = True
    return m


# ------------------------------------------------------------------
# Bentuk
# ------------------------------------------------------------------


def _obj_dari_bm(nama, bm, bahan, parent=None, garis=0.012, halus=True):
    me = bpy.data.meshes.new(nama)
    bm.to_mesh(me)
    bm.free()
    for p in me.polygons:
        p.use_smooth = halus
    o = bpy.data.objects.new(nama, me)
    bpy.context.scene.collection.objects.link(o)
    o.data.materials.append(bahan)
    if parent is not None:
        o.parent = parent
    if garis:
        o.data.materials.append(bahan_garis())
        mod = o.modifiers.new("Garis", "SOLIDIFY")
        mod.thickness = garis
        mod.offset = 1.0
        mod.use_flip_normals = True
        mod.material_offset = 1
        mod.use_rim = False
    return o


def elips(nama, loc, skala, bahan, parent=None, rot=(0, 0, 0), garis=0.012, seg=40):
    """Elipsoid (bola lonjong) — bentuk dasar hampir semua bagian tubuh."""
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=seg // 2, radius=1.0)
    bmesh.ops.scale(bm, vec=Vector(skala), verts=bm.verts)
    o = _obj_dari_bm(nama, bm, bahan, parent, garis)
    o.location = loc
    o.rotation_euler = [math.radians(a) for a in rot]
    return o


def silinder(nama, loc, r1, r2, tinggi, bahan, parent=None, rot=(0, 0, 0), garis=0.012, bevel=0.03):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=40, radius1=r1, radius2=r2, depth=tinggi)
    o = _obj_dari_bm(nama, bm, bahan, parent, garis=0)
    if bevel:
        b = o.modifiers.new("Bevel", "BEVEL")
        b.width = bevel
        b.segments = 4
        b.limit_method = "ANGLE"
    if garis:
        o.data.materials.append(bahan_garis())
        mod = o.modifiers.new("Garis", "SOLIDIFY")
        mod.thickness = garis
        mod.offset = 1.0
        mod.use_flip_normals = True
        mod.material_offset = 1
    o.location = loc
    o.rotation_euler = [math.radians(a) for a in rot]
    return o


def kosong(nama, loc=(0, 0, 0), parent=None, rot=(0, 0, 0)):
    """Empty = titik putar (sendi) untuk animasi."""
    o = bpy.data.objects.new(nama, None)
    bpy.context.scene.collection.objects.link(o)
    o.empty_display_size = 0.1
    if parent is not None:
        o.parent = parent
    o.location = loc
    o.rotation_euler = [math.radians(a) for a in rot]
    return o


# ------------------------------------------------------------------
# Keyframe
# ------------------------------------------------------------------


def kunci(obj, path, frame, nilai):
    """Pasang keyframe. nilai untuk rotasi dalam derajat (tuple 3)."""
    if path == "rotation_euler":
        obj.rotation_euler = [math.radians(a) for a in nilai]
    else:
        setattr(obj, path, nilai)
    obj.keyframe_insert(path, frame=frame)


def kunci_rot_y(obj, frame, derajat, x=0.0, z=0.0):
    kunci(obj, "rotation_euler", frame, (x, derajat, z))
