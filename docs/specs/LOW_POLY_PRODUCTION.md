# Low-poly assets and mobile rendering

Pocket Planets currently uses native browser JavaScript modules and a small custom WebGL renderer. Keep this production path dependency-free at runtime unless an approved architecture change establishes otherwise.

## Choose an authoring method per asset

- Use existing native geometry helpers or original procedural meshes for repeated scenery, simple low-poly props, terrain and assets that need integrated placement or collision. This keeps gameplay geometry editable, batched and available without network requests.
- Use Sculta as an optional offline modeling and export tool for discrete hero props. Keep its scripts, tool dependencies, GLB exports and studio previews under `tools/assets/`; review the source and generated preview, then verify the export. Sculta did not generate the current Vexora planet.
- Blender is also an optional offline authoring tool for custom meshes, UVs, texture baking, vertex colors, levels of detail and export preparation. It is not required to run or render the current game. If Blender-created GLB or other files are integrated, document provenance and size, include them in the local runtime, and verify orientation, scale, materials, draw cost, mobile loading and any matching collider.
- Do not add a full 3D engine, imported-asset runtime or rendering feature just to improve a model. First check whether the current renderer can represent the required effect and whether the whole game benefits at mobile scale.

## Current rendering capabilities and limits

- The renderer uploads authored world meshes into WebGL buffers and draws solid, material-colored triangles with vertex normals and a directional light term. It supports translucent geometry, scene glows and generated contact shadows. The sky and star field are painted on a 2D canvas.
- The current pipeline does not provide physically based materials, texture maps, baked lightmaps, shadow maps, ambient occlusion, reflections or an advanced post-processing stack. A Blender model can carry authoring work, but those effects only appear if the runtime renderer supports and consumes the required data.
- For a stylized mobile look, prefer a coherent palette, low-poly silhouettes, vertex/material color, carefully placed lights and baked or hand-authored vertex shading over high-resolution textures. Texture and lightmap support is possible as a deliberate renderer project, with memory and bandwidth budgets, but is not an automatic benefit of using Blender.
- A restrained scene-specific Fresnel rim tint can strengthen the silhouette against the sky using existing normals and view direction. Keep it subtle, skip it on unlit effects, and compare at gameplay scale before applying it broadly.
- Readable geometry and intentional negative space matter. Asset count alone does not create a convincing place; region composition, scale, routes and lighting matter more.

## Export and performance checks

- Keep source assets reproducible and commit editable source with generated deliverables when repository guidance requires it. Do not fetch or include models with unclear license or provenance.
- Match model axes and units to the target runtime. Check pivots, normals, winding, material assignments, triangle count, file bytes and bounds. Define gameplay collision independently where the imported render mesh is too costly or irregular.
- Use a few reusable, well-composed materials. Avoid unique large textures on small mobile props. Consider shared geometry, merged/batched static scenery, simpler collision and detail that can be removed at distance before increasing mesh or texture budgets.
- Review at the actual portrait gameplay scale, then check whole-planet framing. Test on a physical low-end phone before claiming a frame-rate or memory result; desktop software-rendered browser checks do not establish device performance.
