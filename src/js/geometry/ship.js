import { blend, local, RIGHT, UP } from '../math.js?v=mycora-20261229a';
import { amber, bevel, box, COMPONENTS, cream, lens, mint, navy, outward } from './mesh.js?v=mycora-20261229a';

export const HULL_RADIUS = 1.29 * 1.5;

function modelShip(powered, fueled = false) {
  const mesh = [];
  const origin = [0, 0, 0];
  const axes = [RIGHT, [0, 1, 0], UP];
  const lamp = fueled ? [.67,1,.54] : powered ? mint : [.34,.28,.21];
  const paint = powered ? cream : [.84,.74,.59];
  bevel(mesh, local(origin, axes, 0, 0, .66), axes, [1.14, 2.15, .66], paint);
  const canopy = powered ? [.20,.50,.54] : navy;
  bevel(mesh, local(origin, axes, 0, .56, .92), axes, [.85, .86, .52], canopy);
  lens(mesh, local(origin, axes, 0, .88, 1.02), axes, .64, .17, .24, canopy, .13);
  for (const side of [-1, 1]) {
    bevel(mesh, local(origin, axes, side * .73, -.27, .43), axes, [.64, 1.38, .28],
      powered ? amber : [.67,.43,.27]);
    box(mesh, origin, axes, side * .77, -.27, .23, .24, .74, .46, navy);
    box(mesh, origin, axes, side * .77, -.22, .08, .45, .68, .15, [.40,.47,.48]);
    box(mesh, origin, axes, side * .43, -.93, .64, .22, .40, .24, [.39,.48,.49]);
    box(mesh, origin, axes, side * .43, -1.15, .64, .13, .055, .10, lamp, .64);
    box(mesh, origin, axes, side * .78, -.39, .581, .125, .31, .028, lamp, .72);
  }
  box(mesh, origin, axes, 0, -.33, .988, .31, .59, .085, navy);
  if (powered) {
    box(mesh, origin, axes, 0, -.33, 1.048, .21, .37, .060, lamp, .75);
  } else {
    box(mesh, origin, axes, -.16, -.21, 1.036, .07, .29, .032, [.48,.30,.24]);
  }
  return new Float32Array(mesh);
}
const shipModels = [modelShip(false), modelShip(true), modelShip(true, true)];

export function appendModel(mesh, vertices, origin, axes, modelScale = 1) {
  const [r, f, up] = axes;
  for (let i = 0; i < vertices.length; i += COMPONENTS) {
    const x = vertices[i], y = vertices[i + 1], z = vertices[i + 2];
    const nx = vertices[i + 3], ny = vertices[i + 4], nz = vertices[i + 5];
    mesh.push(
      origin[0] + r[0]*x*modelScale + f[0]*y*modelScale + up[0]*z*modelScale,
      origin[1] + r[1]*x*modelScale + f[1]*y*modelScale + up[1]*z*modelScale,
      origin[2] + r[2]*x*modelScale + f[2]*y*modelScale + up[2]*z*modelScale,
      r[0]*nx + f[0]*ny + up[0]*nz, r[1]*nx + f[1]*ny + up[1]*nz, r[2]*nx + f[2]*ny + up[2]*nz,
      vertices[i + 6], vertices[i + 7], vertices[i + 8], vertices[i + 9], vertices[i + 10]
    );
  }
}

export function appendShip(mesh, origin, axes, powered, throttle = 0, fueled = false, time = 0) {
  const shipScale = 1.5;
  appendModel(mesh, shipModels[fueled ? 2 : Number(powered)], origin, axes, shipScale);
  if (throttle > 0) {
    for (const side of [-1, 1]) {
      const x = side * .43 * shipScale;
      const start = local(origin, axes, x, -1.16 * shipScale, .64 * shipScale);
      const reach = throttle * shipScale * (1.75 + .12 * Math.sin(time * 22 + side));
      const tip = local(start, axes, 0, -reach, -reach * .15);
      const ring = [[-.11*shipScale,0,0],[0,0,-.12*shipScale],[.11*shipScale,0,0],[0,0,.12*shipScale]].map(p => local(start, axes, ...p));
      const center = blend(start, tip, .34);
      for (let i = 0; i < ring.length; i++) {
        const tint = i % 2 ? mint : [.19,.71,.82];
        outward(mesh, ring[i], ring[(i + 1) % ring.length], tip, center, tint, 1, .92);
      }
    }
  }
}
