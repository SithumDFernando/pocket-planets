import { spawnSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rename, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Box3, LoadingManager, REVISION, Vector3 } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const root = fileURLToPath(new URL('.', import.meta.url));
const sculta = join(root, 'node_modules', 'sculta-3d', 'bin', 'sculta.mjs');

async function verify(glb) {
  const bytes = await readFile(glb);
  if (bytes.toString('ascii', 0, 4) !== 'glTF' || bytes.length < 20 || bytes.readUInt32LE(4) !== 2) {
    throw new Error('Expected a binary glTF 2.0 file.');
  }

  const manager = new LoadingManager().setURLModifier(url => {
    throw new Error(`Unexpected GLB resource: ${url}`);
  });
  const data = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
  const { scene } = await new GLTFLoader(manager).parseAsync(data, '');

  let meshes = 0;
  let triangles = 0;
  const materials = new Set();
  scene.traverse(object => {
    if (!object.isMesh) return;
    const { geometry, material } = object;
    const count = geometry.index?.count ?? geometry.getAttribute('position')?.count;
    if (!count || count % 3 !== 0) throw new Error(`Invalid triangles in "${object.name}".`);
    meshes++;
    triangles += count / 3;
    for (const surface of [material].flat()) materials.add(surface);
  });

  const bounds = new Box3().setFromObject(scene, true);
  if (!meshes || bounds.isEmpty() || ![...bounds.min, ...bounds.max].every(Number.isFinite)) {
    throw new Error('Expected nonempty triangle meshes with finite bounds.');
  }
  const dimensions = bounds.getSize(new Vector3()).toArray().map(axis => axis.toFixed(2)).join(' × ');
  console.log(`Three.js r${REVISION} loaded ${meshes} meshes, ${triangles} triangles and ${materials.size} materials (${dimensions} m, X × Y × Z).`);
}

async function generate(name, glb) {
  const temporary = await mkdtemp(join(root, '.build-'));
  try {
    const stagedGlb = join(temporary, `${name}.glb`);
    const stagedPng = join(temporary, `${name}.png`);
    const result = spawnSync(process.execPath, [
      sculta, 'eval', '--strict', '--scene',
      '--out', stagedGlb, '--render', stagedPng, '--size', '768', '--view', 'iso',
      join(root, 'models', `${name}.sculta`)
    ], { stdio: 'inherit' });
    if (result.error) throw result.error;
    if (result.status !== 0) throw new Error(`Sculta failed (${result.signal ?? result.status}).`);

    await verify(stagedGlb);
    await Promise.all(['exports', 'previews'].map(folder => mkdir(join(root, folder), { recursive: true })));
    await rename(stagedPng, join(root, 'previews', `${name}.png`));
    await rename(stagedGlb, glb);
  } finally {
    await rm(temporary, { recursive: true, force: true });
  }
}

const [command, name, ...extra] = process.argv.slice(2);
if (!['generate', 'verify'].includes(command) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name ?? '') || extra.length) {
  console.error('Usage: npm run generate -- <model-name> or npm run verify -- <model-name>');
  process.exitCode = 1;
} else {
  const glb = join(root, 'exports', `${name}.glb`);
  try {
    if (command === 'generate') await generate(name, glb);
    else await verify(glb);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
