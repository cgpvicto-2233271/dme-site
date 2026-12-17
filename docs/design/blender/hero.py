"""Hero DME : le blason en volume dans une nuit rouge.

blender -b -P hero.py -- --mode still|anim --out <dossier> [--w 1920 --h 1080 --samples 160]
"""
import bpy, math, os, random, re, sys
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
def arg(name, default):
    return argv[argv.index(name) + 1] if name in argv else default

MODE = arg("--mode", "still")
OUT = arg("--out", os.path.dirname(__file__))
W = int(arg("--w", "1920"))
H = int(arg("--h", "1080"))
SAMPLES = int(arg("--samples", "160"))
FRAMES = int(arg("--frames", "144"))
ICI = os.path.dirname(os.path.abspath(__file__))
random.seed(7)

# ── Scene vide ────────────────────────────────────────────────────────────
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

# ── Lecture des SVG potrace (M, C, L, Z en absolu) ────────────────────────
def lire_svg(chemin):
    txt = open(chemin, encoding="utf8").read()
    d = " ".join(re.findall(r'\sd="([^"]+)"', txt))
    jetons = re.findall(r"[MCLZmclz]|-?\d*\.?\d+(?:e-?\d+)?", d)
    sous, courant, i, cmd = [], None, 0, None
    while i < len(jetons):
        t = jetons[i]
        if t in "MCLZmclz":
            cmd = t; i += 1
            if cmd in "Zz":
                if courant: sous.append(courant); courant = None
                continue
        if cmd in "Mm":
            p = (float(jetons[i]), float(jetons[i + 1])); i += 2
            if courant: sous.append(courant)
            courant = [{"co": p, "l": p, "r": p}]
            cmd = "L"  # coordonnees suivantes implicites = lignes
        elif cmd in "Ll":
            p = (float(jetons[i]), float(jetons[i + 1])); i += 2
            courant.append({"co": p, "l": p, "r": p})
        elif cmd in "Cc":
            c1 = (float(jetons[i]), float(jetons[i + 1]))
            c2 = (float(jetons[i + 2]), float(jetons[i + 3]))
            p = (float(jetons[i + 4]), float(jetons[i + 5])); i += 6
            courant[-1]["r"] = c1
            courant.append({"co": p, "l": c2, "r": p})
    if courant: sous.append(courant)
    return sous

TAILLE = 1600.0
ECHELLE = 2.2 / TAILLE
def vers3d(p, z=0.0):
    return Vector(((p[0] - TAILLE / 2) * ECHELLE, -(p[1] - TAILLE / 2) * ECHELLE, z))

def courbe(nom, chemin, extrude, bevel, z):
    data = bpy.data.curves.new(nom, "CURVE")
    data.dimensions = "2D"
    data.fill_mode = "BOTH"
    data.extrude = extrude
    data.bevel_depth = bevel
    data.bevel_resolution = 4
    data.resolution_u = 24
    for sp in lire_svg(chemin):
        if len(sp) > 1 and Vector(sp[0]["co"]) == Vector(sp[-1]["co"]):
            sp[0]["l"] = sp[-1]["l"]; sp.pop()
        if len(sp) < 3: continue
        s = data.splines.new("BEZIER")
        s.bezier_points.add(len(sp) - 1)
        for bp, pt in zip(s.bezier_points, sp):
            bp.co = vers3d(pt["co"]); bp.handle_left = vers3d(pt["l"]); bp.handle_right = vers3d(pt["r"])
            bp.handle_left_type = bp.handle_right_type = "FREE"
        s.use_cyclic_u = True
    obj = bpy.data.objects.new(nom, data)
    obj.location.z = z
    # La courbe est tracee dans XY ; le blason se tient debout face a la camera (-Y).
    scene.collection.objects.link(obj)
    return obj

# ── Materiaux ─────────────────────────────────────────────────────────────
def mat(nom, couleur, metal, rugo, coat=0.0, emission=None, force=0.0):
    m = bpy.data.materials.new(nom)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*couleur, 1)
    b.inputs["Metallic"].default_value = metal
    b.inputs["Roughness"].default_value = rugo
    if "Coat Weight" in b.inputs: b.inputs["Coat Weight"].default_value = coat
    if emission:
        b.inputs["Emission Color"].default_value = (*emission, 1)
        b.inputs["Emission Strength"].default_value = force
    return m

LAQUE = mat("laque", (0.0, 0.0, 0.0), 0.0, 0.5, coat=0.0)
b = LAQUE.node_tree.nodes["Principled BSDF"]
if "Specular IOR Level" in b.inputs: b.inputs["Specular IOR Level"].default_value = 0.12
ROUGE = mat("rouge", (0.62, 0.012, 0.025), 1.0, 0.2, coat=0.6)
CHROME = mat("chrome", (0.95, 0.95, 0.97), 1.0, 0.11)
OBSIDIENNE = mat("obsidienne", (0.008, 0.007, 0.007), 0.2, 0.22, coat=0.8)
BRAISE = mat("braise", (0.05, 0.0, 0.0), 0.0, 0.4, emission=(1.0, 0.06, 0.04), force=2.2)

# ── Le blason : trois couches extrudees, en escalier ──────────────────────
blason = bpy.data.objects.new("blason", None)
scene.collection.objects.link(blason)
couches = [
    ("silhouette", LAQUE, 0.07, 0.012, 0.0),
    ("rouge", ROUGE, 0.06, 0.010, 0.09),
    ("argent", CHROME, 0.07, 0.012, 0.17),
]
for nom, m, ext, bev, z in couches:
    o = courbe(nom, os.path.join(ICI, f"{nom}.svg"), ext, bev, z)
    o.data.materials.append(m)
    o.parent = blason
blason.rotation_euler = (math.radians(90), 0, 0)  # debout, face a -Y

# ── Eclats d'obsidienne autour et derriere ────────────────────────────────
def eclat(i):
    bpy.ops.mesh.primitive_cube_add(size=1)
    o = bpy.context.active_object
    o.name = f"eclat_{i}"
    for v in o.data.vertices:
        v.co += Vector((random.uniform(-.25, .25), random.uniform(-.25, .25), random.uniform(-.25, .25)))
    ang = random.uniform(0, math.tau)
    rayon = random.uniform(1.8, 6.5)
    o.location = (math.cos(ang) * rayon, random.uniform(0.6, 9.0), math.sin(ang) * rayon * 0.62)
    s = random.uniform(0.12, 0.7)
    o.scale = (s * random.uniform(0.3, 1.6), s * random.uniform(0.05, 0.25), s * random.uniform(0.4, 2.2))
    o.rotation_euler = [random.uniform(0, math.tau) for _ in range(3)]
    mod = o.modifiers.new("biseau", "BEVEL"); mod.width = 0.01; mod.segments = 2
    o.data.materials.append(OBSIDIENNE)
    return o

eclats = [eclat(i) for i in range(90)]

# ── Monde : noir pour la camera, ville pour les reflets du chrome ─────────
monde = bpy.data.worlds.new("nuit"); scene.world = monde
monde.use_nodes = True
nt = monde.node_tree; nt.nodes.clear()
sortie = nt.nodes.new("ShaderNodeOutputWorld")
env = nt.nodes.new("ShaderNodeTexEnvironment")
hdr = None
for nom in ("studio.exr", "city.exr", "interior.exr"):
    for racine in (bpy.utils.system_resource("DATAFILES"),):
        p = os.path.join(racine, "studiolights", "world", nom)
        if os.path.exists(p): hdr = p; break
    if hdr: break
fond = nt.nodes.new("ShaderNodeBackground")
fond.inputs["Strength"].default_value = 0.6
if hdr:
    env.image = bpy.data.images.load(hdr)
    nt.links.new(env.outputs["Color"], fond.inputs["Color"])
noir = nt.nodes.new("ShaderNodeBackground"); noir.inputs["Color"].default_value = (0, 0, 0, 1)
chemin = nt.nodes.new("ShaderNodeLightPath")
mix = nt.nodes.new("ShaderNodeMixShader")
nt.links.new(chemin.outputs["Is Camera Ray"], mix.inputs["Fac"])
nt.links.new(fond.outputs["Background"], mix.inputs[1])
nt.links.new(noir.outputs["Background"], mix.inputs[2])
nt.links.new(mix.outputs["Shader"], sortie.inputs["Surface"])
# Brume : les faisceaux deviennent visibles.
vol = nt.nodes.new("ShaderNodeVolumePrincipled")
vol.inputs["Density"].default_value = 0.0055
vol.inputs["Anisotropy"].default_value = 0.35
nt.links.new(vol.outputs["Volume"], sortie.inputs["Volume"])

# ── Lumieres ──────────────────────────────────────────────────────────────
def lampe(nom, type_, loc, rot, couleur, energie, taille=1.0, cone=None):
    l = bpy.data.lights.new(nom, type_)
    l.color = couleur; l.energy = energie
    if type_ == "AREA": l.size = taille
    if type_ == "SPOT": l.spot_size = math.radians(cone or 30); l.spot_blend = 0.6; l.shadow_soft_size = 0.2
    o = bpy.data.objects.new(nom, l); o.location = loc; o.rotation_euler = [math.radians(a) for a in rot]
    scene.collection.objects.link(o)
    return o

lampe("contre_g", "AREA", (-2.6, 1.8, 1.2), (90, 0, -135), (1.0, 0.05, 0.05), 260, 1.6)
lampe("contre_d", "AREA", (2.6, 1.8, 0.2), (90, 0, 135), (1.0, 0.06, 0.04), 260, 1.6)
lampe("zenith", "SPOT", (0.0, 0.9, 6.5), (0, 0, 0), (1.0, 0.93, 0.86), 3200, cone=20)
lampe("face", "AREA", (1.2, -4.2, 2.2), (64, 0, 16), (1.0, 0.97, 0.94), 90, 3.0)
lampe("sol_rouge", "AREA", (0.0, 1.5, -3.0), (180, 0, 0), (1.0, 0.04, 0.03), 120, 4.0)

def bande(nom, loc, rot, l, h, energie, couleur=(1, 0.97, 0.94)):
    o = lampe(nom, "AREA", loc, rot, couleur, energie)
    o.data.shape = "RECTANGLE"; o.data.size = l; o.data.size_y = h
    return o

bande("bande_g", (-2.2, -3.2, 2.4), (58, 0, -34), 0.25, 3.2, 380)
bande("bande_d", (2.4, -3.0, 1.0), (75, 0, 38), 0.2, 3.6, 300)
bande("bande_haut", (0.0, -2.4, 3.2), (38, 0, 0), 3.0, 0.18, 260)
# Panneau derriere la camera : la face plate du chrome s'y reflete.
dos = bande("dos", (0.0, -9.5, 1.4), (84, 0, 0), 5.0, 1.6, 900)

# ── Camera ────────────────────────────────────────────────────────────────
cam_data = bpy.data.cameras.new("cam"); cam_data.lens = 55
cam_data.dof.use_dof = True; cam_data.dof.aperture_fstop = 2.2
cam = bpy.data.objects.new("cam", cam_data); scene.collection.objects.link(cam); scene.camera = cam
cible = bpy.data.objects.new("cible", None); scene.collection.objects.link(cible); cible.location = (0, 0.15, -0.2)
cam_data.dof.focus_object = cible
trk = cam.constraints.new("TRACK_TO"); trk.target = cible; trk.track_axis = "TRACK_NEGATIVE_Z"; trk.up_axis = "UP_Y"
cam.location = (0.0, -7.6, 0.2)

# ── Animation : boucle parfaite (le blason oscille, la camera derive, les eclats tournent) ──
if MODE == "anim":
    scene.frame_start, scene.frame_end = 1, FRAMES
    for f in range(1, FRAMES + 2, 6):
        t = (f - 1) / FRAMES * math.tau
        blason.rotation_euler = (math.radians(90) + math.sin(t) * 0.05, 0, math.sin(t) * math.radians(14))
        blason.keyframe_insert("rotation_euler", frame=f)
        cam.location = (math.sin(t) * 0.6, -7.6 + math.cos(t) * 0.15, 0.2 + math.sin(t * 2) * 0.08)
        cam.keyframe_insert("location", frame=f)
    for o in eclats:
        a0 = o.rotation_euler.copy(); vit = random.uniform(0.2, 0.7)
        for f in (1, FRAMES + 1):
            k = (f - 1) / FRAMES
            o.rotation_euler = (a0.x + k * math.tau * vit * random.choice((-1, 1)) * 0 + k * math.tau, a0.y, a0.z)
            o.keyframe_insert("rotation_euler", frame=f)
    # Interpolation lineaire pour les eclats (boucle sans a-coup).
    for o in eclats:
        if o.animation_data and o.animation_data.action:
            for fc in getattr(o.animation_data.action, "fcurves", []):
                for kp in fc.keyframe_points: kp.interpolation = "LINEAR"
else:
    blason.rotation_euler = (math.radians(90), 0, math.radians(-12))

# ── Rendu ─────────────────────────────────────────────────────────────────
r = scene.render
r.engine = "CYCLES"
r.resolution_x, r.resolution_y, r.resolution_percentage = W, H, 100
scene.cycles.samples = SAMPLES
scene.cycles.use_denoising = True
scene.cycles.volume_step_rate = 2.0
try:
    prefs = bpy.context.preferences.addons["cycles"].preferences
    for type_ in ("OPTIX", "CUDA"):
        try:
            prefs.compute_device_type = type_; prefs.get_devices()
            if any(d.type == type_ for d in prefs.devices):
                for d in prefs.devices: d.use = d.type == type_
                scene.cycles.device = "GPU"; print("GPU:", type_); break
        except Exception as e:
            print("device", type_, e)
except Exception as e:
    print("prefs", e)
try:
    scene.view_settings.view_transform = "AgX"
    for look in ("AgX - Punchy", "Punchy", "AgX - High Contrast", "High Contrast"):
        try: scene.view_settings.look = look; break
        except Exception: pass
except Exception as e:
    print("vue", e)

bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, "hero.blend"))
if MODE == "still":
    r.filepath = os.path.join(OUT, f"hero_{W}x{H}.png")
    r.image_settings.file_format = "PNG"
    bpy.ops.render.render(write_still=True)
else:
    r.filepath = os.path.join(OUT, "frames", "f_")
    r.image_settings.file_format = "PNG"
    bpy.ops.render.render(animation=True)
print("HDR", hdr)
print("FINI")
