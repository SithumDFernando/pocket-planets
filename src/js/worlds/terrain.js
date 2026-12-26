import { add, bearing, blend, clamp, cross, distance, dot, frameAt, local, mix, random, RADIUS, scale, smooth, sub, TAU, unit } from '../math.js';
import { outward, triangle } from '../geometry/mesh.js';
import { riftTrack } from './rift.js';

const GRID = 36;

export function makeTerrainFeature([kind, position, width, length, rotation]) {
  const n = bearing(...position);
  const [right, forward] = frameAt(n);
  const a = add(scale(right, Math.cos(rotation)), scale(forward, Math.sin(rotation)));
  return { kind, n, a, b: cross(n,a), width, length };
}

function terrainFeature(n, feature) {
  if (dot(n, feature.n) < .73) return null;
  const x = dot(n, feature.a) * RADIUS / feature.width;
  const y = dot(n, feature.b) * RADIUS / feature.length;
  const r = Math.hypot(x,y);
  if (r > 1.2) return null;
  const edge = 1 - smooth(.74, 1.2, r);
  switch (feature.kind) {
    case 'crater': {
      const floor = 1 - smooth(.45,.80,r);
      const rim = 1 - smooth(.08,.29,Math.abs(r - .83 + .11 * x - .06 * y));
      return [-1.08*floor + .72*rim, [.35,.27,.25], floor*.78];
    }
    case 'hollow': {
      const bend = Math.abs(x - .3 * Math.sin(y * 3.6));
      const bed = edge * (1 - smooth(.18,.63,bend));
      const bank = edge * (1 - smooth(.10,.40,Math.abs(bend - .57)));
      return [-.92*bed + .52*bank, [.10,.38,.35], bed*.94];
    }
    case 'mesa': {
      const square = Math.max(Math.abs(x), Math.abs(y)*.91);
      const low = 1 - smooth(.75,1.08,square);
      const mid = 1 - smooth(.45,.70,square);
      const high = 1 - smooth(.18,.41,square);
      const band = low - mid;
      return [.55*low + .53*mid + .55*high, [.76,.52,.31], band*.68];
    }
    case 'glacier': {
      const bend = Math.abs(y - .24 * Math.sin(4*x));
      const crevasse = edge * (1 - smooth(.11,.34,bend));
      const snow = edge * smooth(.24,.55,bend);
      return [-.99*crevasse + .56*snow, blend([.77,.93,.98],[.13,.46,.72],crevasse), Math.max(crevasse*.94,snow*.62)];
    }
    case 'fault': {
      const seam = x + .21 * Math.sin(6*y) + .15*y;
      const shelf = 2*smooth(-.29,.29,seam) - 1;
      const vein = edge * (1 - smooth(.07,.25,Math.abs(seam)));
      return [edge * shelf * 1.22, blend([.26,.22,.50],[.78,.45,.86],vein), Math.max(edge*.66,vein*.92)];
    }
    case 'gardens': {
      const terrace = .27 * (1-smooth(.76,1.04,r)) + .37 * (1-smooth(.48,.64,r)) + .44 * (1-smooth(.23,.38,r));
      const rows = .5+.5*Math.cos(r*26 + x*3.1);
      return [terrace, blend([.31,.57,.33],[.76,.76,.44], rows), edge*.75];
    }
  }
  return null;
}

export function routeSegments(routes) {
  return routes.map(route => route.map(point => bearing(...point))).flatMap(points =>
    points.slice(1).map((end, i) => {
      const start = points[i];
      const delta = sub(end, start);
      return { start, delta, lengthSquared: dot(delta, delta) };
    }));
}

export function trailDistance(n, scene) {
  let nearest = 2;
  for (const { start, delta, lengthSquared } of scene.trails) {
    const startOffset = sub(n, start);
    const t = clamp(dot(startOffset, delta) / lengthSquared, 0, 1);
    const offset = sub(startOffset, scale(delta, t));
    nearest = Math.min(nearest, dot(offset, offset));
  }
  return Math.sqrt(nearest) * RADIUS;
}

function plateau(n, center, flatRadius, outerRadius) {
  return 1 - smooth(flatRadius, outerRadius, distance(n, center));
}

export function landscape(n, scene) {
  const { phase, relief } = scene.spec;
  const [x, y, z] = n;
  const wear = (Math.sin(17 * x + 7 * z + phase) * Math.cos(14 * y - 2 * x)
             + .35 * Math.sin(26 * z + 9 * y + phase)) * .13;
  const channel = plateau(n, scene.basin, .4, 5);
  let h = (.26 * Math.sin(5 * x + 2 * y + phase) * Math.cos(5.2 * z - y)
        + .25 * Math.cos(6 * y - x + 3 * z + phase) - .38 * channel) * relief;
  for (const [center, rise, width] of scene.hills) h += rise * plateau(n, center, .2, width);
  const road = trailDistance(n, scene);
  h += wear * mix(.25, 1, smooth(.3, 1.25, road));
  const feature = terrainFeature(n, scene.feature);
  if (feature) h += feature[0] * mix(.45,1,smooth(.37,1.4,road));
  for (const [i, [center, height, flat, width]] of scene.shelves.entries()) {
    // The marked route opens up the steep bank into a walkable ramp.
    const ramp = scene.ship && i === 0 ? mix(width, 2.48, smooth(.48, 1.25, road)) : width;
    h = mix(h, height, plateau(n, center, flat, ramp));
  }
  const crossing = riftTrack(n,scene.rift);
  if (crossing) h = mix(h,.31,crossing);
  if (Number.isFinite(scene.landmarkHeight)) {
    h = mix(h, scene.landmarkHeight, plateau(n, scene.landmark, .86, 1.86));
  }
  if (Number.isFinite(scene.archive?.height)) {
    h = mix(h, scene.archive.height, plateau(n,scene.archive.n,.61,1.27));
  }
  const padSite = scene.ship || scene.landing;
  return padSite ? mix(h, .15, plateau(n, padSite, scene.ship ? 1.42 : 1.53, 2.85)) : h;
}

// A cube-sphere mesh. Movement and shadows use the same triangles as the renderer.
const faceAxes = [
  [0, 1, 2, 1], [0, 1, 2, -1], [1, 0, 2, 1],
  [1, 0, 2, -1], [2, 0, 1, 1], [2, 0, 1, -1]
];
const gridWidth = GRID + 1;
function terrainColor(n, scene, rng) {
  const [x, y, z] = n;
  const { phase, palette: [soil, sedimentTint, shale, shelf, track] } = scene.spec;
  const road = trailDistance(n, scene);
  const ore = Math.sin(5 * x + 4 * z + phase) + .68 * Math.cos(6 * y - 4 * x + phase);
  const weather = smooth(-.62, .75, ore);
  const sediment = blend(soil, sedimentTint, weather * .82);
  const gully = Math.max(
    .9 * plateau(n, scene.basin, 1.4, 5.1),
    .86 * (1 - smooth(-1.40, -.46, ore + .3 * Math.sin(15 * z)))
  );
  let color = blend(sediment, shale, gully);
  const feature = terrainFeature(n, scene.feature);
  if (feature) color = blend(color, feature[1], feature[2]);
  const deck = Math.max(...scene.shelves.map(([center, , flat], i) =>
    plateau(n, center, flat + (i ? -.11 : .02), flat + .43)));
  color = blend(color, shelf, deck * .82);
  color = blend(color, track, (1 - smooth(.32, 1.02, road)) * .78);
  color = blend(color,[.51,.73,.81],riftTrack(n,scene.rift)*.66);
  return scale(color, .94 + .12 * rng());
}

export function buildTerrain(scene) {
  const rng = random(scene.spec.seed);
  for (const [axis, u, v, sign] of faceAxes) {
    const vertices = [];
    for (let j = 0; j <= GRID; j++) {
      for (let i = 0; i <= GRID; i++) {
        const p = [];
        p[axis] = sign;
        p[u] = i / GRID * 2 - 1;
        p[v] = j / GRID * 2 - 1;
        const n = unit(p);
        vertices.push(scale(n, RADIUS + landscape(n, scene)));
      }
    }
    scene.vertices.push(vertices);
    for (let j = 0; j < GRID; j++) {
      for (let i = 0; i < GRID; i++) {
        const k = j * gridWidth + i;
        const [a, b, c, d] = [vertices[k], vertices[k + 1], vertices[k + gridWidth + 1], vertices[k + gridWidth]];
        for (const [p, q, r] of [[a, b, c], [a, c, d]]) {
          outward(scene.mesh, p, q, r, [0, 0, 0], terrainColor(unit(add(p, add(q, r))), scene, rng));
        }
      }
    }
  }
}

export function groundRadius(n, scene) {
  const [x, y, z] = n.map(Math.abs);
  const axis = x >= y && x >= z ? 0 : y >= z ? 1 : 2;
  const face = axis * 2 + Number(n[axis] < 0);
  const [, u, v] = faceAxes[face];
  const gridX = (n[u] / Math.abs(n[axis]) + 1) * GRID / 2;
  const gridY = (n[v] / Math.abs(n[axis]) + 1) * GRID / 2;
  const i = clamp(Math.floor(gridX), 0, GRID - 1);
  const j = clamp(Math.floor(gridY), 0, GRID - 1);
  const k = j * gridWidth + i;
  const vertices = scene.vertices[face];
  const a = vertices[k];
  const c = vertices[k + gridWidth + 1];
  const b = vertices[gridY - j <= gridX - i ? k + 1 : k + gridWidth];
  const normal = cross(sub(b, a), sub(c, a));
  return dot(normal, a) / dot(normal, n);
}

export const surface = (n, scene) => scale(n, groundRadius(n, scene));

const shadowDirections = Array.from({ length: 12 }, (_, i) =>
  [Math.cos(i * TAU / 12), Math.sin(i * TAU / 12)]);
export function shadow(mesh, n, width, length, opacity, offset, scene) {
  const axes = frameAt(n);
  const origin = scale(n, RADIUS);
  function groundPoint(x, y) {
    const ray = unit(local(origin, axes, x + offset[0], y + offset[1], 0));
    return scale(ray, groundRadius(ray, scene) + .035);
  }
  const center = groundPoint(0, 0);
  const inner = shadowDirections.map(([x, y]) => groundPoint(x * width * .54, y * length * .54));
  const outer = shadowDirections.map(([x, y]) => groundPoint(x * width, y * length));
  const tint = [.048, .059, .072];
  for (let i = 0; i < inner.length; i++) {
    const j = (i + 1) % inner.length;
    triangle(mesh, center, inner[i], inner[j], tint, [opacity, opacity * .76, opacity * .76], 1);
    triangle(mesh, inner[i], outer[i], outer[j], tint, [opacity * .76, 0, 0], 1);
    triangle(mesh, inner[i], outer[j], inner[j], tint, [opacity * .76, 0, opacity * .76], 1);
  }
}
