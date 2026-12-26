# 3D Model Swap Slot (`public/assets/models/`)

By default, JHANVERSE builds its virtual desk procedurally inside React Three Fiber (`components/desk/`) so the site stays fast, self-contained, and easy to study directly in TypeScript.

When you are ready to replace any procedural desk object with a custom `.glb` / `.gltf` asset:

1. Optimize the model (compress textures and keep triangle count modest for web performance).
2. Place the file in this folder, for example `public/assets/models/boxing-gloves.glb`.
3. Set `modelUrl: "/assets/models/boxing-gloves.glb"` on the matching object entry inside `data/deskConfig.ts`.
4. Update that prop component (for example `components/desk/BoxingGloves.tsx`) to load the file with Drei's `useGLTF(modelUrl)` wrapped in `<Suspense>` while keeping the existing procedural mesh as fallback.
