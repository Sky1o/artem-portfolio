"""Run in Blender background mode with the artist's monogram scene open."""
import bpy
import struct
from pathlib import Path

scene = bpy.context.scene
obj, = [o for o in scene.objects if o.type == 'MESH' and not o.hide_render]
view = scene.camera.matrix_world.inverted()
mesh = obj.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh()
mesh.transform(view @ obj.matrix_world)
mesh.calc_loop_triangles()
print('Vertices:', len(mesh.vertices), 'triangles:', len(mesh.loop_triangles))
# Store only geometry in camera space. No scene metadata, textures or paths.
out = Path(__file__).resolve().parents[1] / 'public/media/al.bin'
with out.open('wb') as f:
    f.write(struct.pack('<I', len(mesh.vertices)))
    for v in mesh.vertices:
        f.write(struct.pack('<3f3f', *v.co, *v.normal))
    for tri in mesh.loop_triangles:
        f.write(struct.pack('<3I', *tri.vertices))
