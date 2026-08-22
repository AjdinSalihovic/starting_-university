"""
Blender Python script to convert Z-Anatomy brain models to glTF/GLB.

Usage:
  1. Download the Z-Anatomy brain model (OBJ format) from:
     https://www.gitbook.com/@z-anatomy
     or the Blender file from the Z-Anatomy GitHub repository.

  2. Open Blender (tested with 3.x and 4.x).

  3. Go to Scripting workspace, open this file, and click Run Script.
     OR run from command line:
       blender --background --python convert_z_anatomy.py -- INPUT.obj OUTPUT.glb

  4. The script will:
     - Import the OBJ (or blend) file
     - Identify brain region meshes by name
     - Rename them to match our metadata convention
     - Separate any merged meshes into individual objects
     - Decimate to ~50k-100k faces per region (adjustable)
     - Apply materials with tissue-appropriate colors
     - Export as GLB to the project's public/ directory

  5. Place the exported brain.glb in: neuroanatomy-3d/public/brain.glb

Requirements:
  - Blender 3.0+ with Python API
  - No external addons needed (all built-in)
"""

import bpy
import bmesh
import sys
import os
import json
from mathutils import Vector

# ─── Configuration ───────────────────────────────────────────────────────────

# Map Z-Anatomy / BodyParts3D mesh names to our naming convention.
# Add entries as needed for your specific model source.
# The keys are substrings to search for (case-insensitive) in object names.
REGION_MAPPING = {
    "frontal":        "Frontal_Lobe",
    "frontal_lobe":   "Frontal_Lobe",
    "parietal":       "Parietal_Lobe",
    "parietal_lobe":  "Parietal_Lobe",
    "temporal":       "Temporal_Lobe",
    "temporal_lobe":  "Temporal_Lobe",
    "occipital":      "Occipital_Lobe",
    "occipital_lobe": "Occipital_Lobe",
    "cerebellum":     "Cerebellum",
    "brain_stem":     "Brainstem",
    "brainstem":      "Brainstem",
    "midbrain":       "Midbrain",
    "mesencephalon":  "Midbrain",
    "pons":           "Pons",
    "metencephalon":  "Pons",
    "medulla":        "Medulla",
    "myelencephalon": "Medulla",
    "medulla_oblongata": "Medulla",
    "corpus_callosum": "Corpus_Callosum",
    "corpuscallosum":  "Corpus_Callosum",
    "ventricle":      "Ventricles",
    "lateral_ventricle": "Ventricles",
    "thalamus":       "Thalamus",
    "hypothalamus":   "Hypothalamus",
    "hippocampus":    "Hippocampus",
    "amygdala":       "Amygdala",
    "basal_ganglia":  "Basal_Ganglia",
    "caudate":        "Caudate_Nucleus",
    "putamen":        "Putamen",
    "insula":         "Insula",
    "olfactory":      "Olfactory_Bulb",
    "olfactory_bulb": "Olfactory_Bulb",
}

# Target face counts per region after decimation
TARGET_FACE_COUNTS = {
    "Corpus_Callosum": 15000,
    "Ventricles": 12000,
    "Midbrain": 10000,
    "Pons": 10000,
    "Medulla": 10000,
    "Brainstem": 15000,
    "Cerebellum": 40000,
    "Frontal_Lobe": 50000,
    "Parietal_Lobe": 40000,
    "Temporal_Lobe": 40000,
    "Occipital_Lobe": 30000,
}

DEFAULT_TARGET_FACES = 30000

# Tissue-like colors for regions (pinkish-gray palette)
REGION_COLORS = {
    "Frontal_Lobe":    (0.77, 0.56, 0.53),
    "Parietal_Lobe":   (0.72, 0.53, 0.48),
    "Temporal_Lobe":   (0.76, 0.57, 0.52),
    "Occipital_Lobe":  (0.66, 0.47, 0.45),
    "Cerebellum":      (0.62, 0.44, 0.44),
    "Brainstem":       (0.69, 0.50, 0.47),
    "Midbrain":        (0.72, 0.52, 0.50),
    "Pons":            (0.66, 0.46, 0.44),
    "Medulla":         (0.69, 0.52, 0.47),
    "Corpus_Callosum": (0.83, 0.63, 0.60),
    "Ventricles":      (0.44, 0.56, 0.66),
    "Thalamus":        (0.75, 0.55, 0.52),
    "Hypothalamus":    (0.73, 0.53, 0.50),
    "Hippocampus":     (0.78, 0.58, 0.54),
    "Amygdala":        (0.74, 0.52, 0.50),
    "Insula":          (0.70, 0.50, 0.48),
}


def log(msg):
    print(f"[Z-Anatomy Convert] {msg}")


def match_region_name(obj_name):
    """Match an object name to our region naming convention."""
    lower = obj_name.lower().replace(" ", "_").replace("-", "_")

    # Try exact matches first, then substring
    for pattern, region_name in sorted(REGION_MAPPING.items(), key=lambda x: -len(x[0])):
        if pattern in lower:
            return region_name

    return None


def decimate_mesh(obj, target_faces):
    """Decimate a mesh to target face count while preserving shape."""
    bm = bmesh.new()
    bm.from_mesh(obj.data)

    current_faces = len(bm.faces)
    if current_faces <= target_faces:
        bm.free()
        return

    ratio = target_faces / current_faces
    log(f"  Decimating {obj.name}: {current_faces} → ~{target_faces} faces (ratio: {ratio:.3f})")

    # Use bmesh dissolve for cleaner results than modifier
    bmesh.ops.dissolve_limit(
        bm,
        angle_limit=0.087,  # ~5 degrees
        delimit={"NORMAL"},
    )

    # If still too many, use un-subdivide
    new_faces = len(bm.faces)
    if new_faces > target_faces * 1.5:
        bmesh.ops.unsubdivide(bm, verts=bm.verts, iterations=1)

    bm.to_mesh(obj.data)
    bm.free()
    obj.data.update()


def apply_tissue_material(obj, region_name):
    """Apply a PBR tissue-like material to the object."""
    mat_name = f"Tissue_{region_name}"
    mat = bpy.data.materials.new(name=mat_name)
    mat.use_nodes = True

    nodes = mat.node_tree.nodes
    links = mat.node_tree.links

    # Clear default nodes
    for node in nodes:
        nodes.remove(node)

    # Principled BSDF — the PBR node
    bsdf = nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.location = (0, 0)

    # Base color — pinkish-gray tissue tone
    color = REGION_COLORS.get(region_name, (0.75, 0.55, 0.52))
    bsdf.inputs["Base Color"].default_value = (*color, 1.0)

    # Wet tissue look
    bsdf.inputs["Roughness"].default_value = 0.45
    bsdf.inputs["Metallic"].default_value = 0.0

    # Specular — input name differs between Blender versions
    for key in ("Specular IOR Level", "Specular"):
        if key in bsdf.inputs:
            bsdf.inputs[key].default_value = 0.5
            break

    # Subsurface for tissue translucency
    for key in ("Subsurface Weight", "Subsurface"):
        if key in bsdf.inputs:
            bsdf.inputs[key].default_value = 0.15
            break

    # Sheen for soft wraparound highlight
    for key in ("Sheen Weight", "Sheen"):
        if key in bsdf.inputs:
            bsdf.inputs[key].default_value = 0.3
            break

    # Output node
    output = nodes.new("ShaderNodeOutputMaterial")
    output.location = (300, 0)
    links.new(bsdf.outputs["BSDF"], output.inputs["Surface"])

    obj.data.materials.clear()
    obj.data.materials.append(mat)


def separate_by_loose_parts(obj):
    """Separate a mesh into its loose parts (if it contains multiple disconnected pieces)."""
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)

    # Check if it has multiple loose parts
    bm = bmesh.new()
    bm.from_mesh(obj.data)

    loose_verts = []
    visited = set()

    # Simple flood-fill to find connected components
    def flood(start_vert):
        component = set()
        stack = [start_vert]
        while stack:
            v = stack.pop()
            if v.index in component:
                continue
            component.add(v.index)
            for edge in v.link_edges:
                other = edge.other_vert(v)
                if other.index not in component:
                    stack.append(other)
        return component

    components = []
    for v in bm.verts:
        if v.index not in visited:
            comp = flood(v)
            visited.update(comp)
            components.append(comp)

    bm.free()

    if len(components) <= 1:
        return [obj]

    # Separate
    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.mesh.separate(type='LOOSE')

    return [o for o in bpy.context.selected_objects]


def get_or_create_collection(name):
    """Get or create a collection."""
    if name in bpy.data.collections:
        return bpy.data.collections[name]
    coll = bpy.data.collections.new(name)
    bpy.context.scene.collection.children.link(coll)
    return coll


def process_file(input_path, output_path):
    """Main processing pipeline."""
    log(f"Processing: {input_path}")

    # Clear scene
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete()

    # Import based on file extension
    ext = os.path.splitext(input_path)[1].lower()
    if ext in (".obj", ".OBJ"):
        log("Importing OBJ...")
        bpy.ops.wm.obj_import(filepath=input_path)
    elif ext in (".blend", ".BLEND"):
        log("Opening blend file...")
        bpy.ops.wm.open_mainfile(filepath=input_path)
    elif ext in (".stl", ".STL"):
        log("Importing STL...")
        bpy.ops.wm.stl_import(filepath=input_path)
    else:
        log(f"Unsupported format: {ext}")
        return

    # Create brain collection
    brain_coll = get_or_create_collection("Brain_Regions")

    # Get all mesh objects
    mesh_objects = [obj for obj in bpy.data.objects if obj.type == 'MESH']
    log(f"Found {len(mesh_objects)} mesh objects")

    exported_count = 0
    for obj in mesh_objects:
        region_name = match_region_name(obj.name)
        if not region_name:
            log(f"  Skipping unmapped: {obj.name}")
            continue

        log(f"  Processing: {obj.name} → {region_name}")

        # Separate loose parts if needed
        parts = separate_by_loose_parts(obj)
        if len(parts) > 1:
            log(f"    Split into {len(parts)} parts")

            # Merge small parts back, keep only significant ones
            significant = []
            total_verts = sum(len(p.data.vertices) for p in parts)
            threshold = total_verts * 0.02  # 2% of total

            for part in parts:
                if len(part.data.vertices) >= threshold:
                    significant.append(part)
                else:
                    bpy.data.objects.remove(part, do_unlink=True)

            if len(significant) > 1:
                # Join significant parts
                bpy.context.view_layer.objects.active = significant[0]
                for p in significant[1:]:
                    p.select_set(True)
                bpy.ops.object.join()
                obj = significant[0]
            else:
                obj = significant[0] if significant else obj

        # Rename to convention
        obj.name = region_name
        obj.data.name = region_name

        # Decimate
        target = TARGET_FACE_COUNTS.get(region_name, DEFAULT_TARGET_FACES)
        decimate_mesh(obj, target)

        # Apply tissue material
        apply_tissue_material(obj, region_name)

        # Move to brain collection
        for coll in obj.users_collection:
            coll.objects.unlink(obj)
        brain_coll.objects.link(obj)

        exported_count += 1

    log(f"Processed {exported_count} regions")

    # Select all brain region objects for export
    bpy.ops.object.select_all(action='DESELECT')
    for obj in brain_coll.objects:
        obj.select_set(True)
    if brain_coll.objects:
        bpy.context.view_layer.objects.active = brain_coll.objects[0]

    # Export as GLB
    log(f"Exporting to: {output_path}")
    bpy.ops.export_scene.gltf(
        filepath=output_path,
        export_format='GLB',
        use_selection=True,
        export_apply=True,
        export_materials='EXPORT',
        export_cameras=False,
        export_lights=False,
    )

    log(f"Done! Model saved to: {output_path}")
    log(f"Place this file at: neuroanatomy-3d/public/brain.glb")


# ─── Entry Point ─────────────────────────────────────────────────────────────

if __name__ == "__main__":
    # Parse args from blender command line: --python script.py -- INPUT OUTPUT
    argv = sys.argv
    if "--" in argv:
        args = argv[argv.index("--") + 1:]
    else:
        args = []

    if len(args) >= 2:
        input_file = args[0]
        output_file = args[1]
    elif len(args) == 1:
        input_file = args[0]
        output_file = os.path.join(
            os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
            "public", "brain.glb"
        )
    else:
        # Default paths
        project_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        input_file = os.path.join(project_root, "assets", "brain_source.obj")
        output_file = os.path.join(project_root, "public", "brain.glb")

    process_file(input_file, output_file)
