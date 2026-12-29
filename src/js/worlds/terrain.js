import { mycoraColor, mycoraHeight } from './mycora-terrain.js?v=lumora-20261227b';
import { regionalColor, regionalHeight } from './lumora-regions.js?v=lumora-20261227b';
import { drainageWeight } from './vexora-drainage.js?v=lumora-20261227b';
import { impactBowl, ridgeHeight } from './vexora-relief.js?v=lumora-20261227b';
import { districts, regionMaterials, regionScore, vexoraDirection } from './vexora-layout.js?v=lumora-20261227b';
import { add, bearing, blend, clamp, cross, distance, dot, frameAt, local, mix, random, RADIUS, scale, smooth, sub, TAU, unit } from '../math.js?v=lumora-20261227b';
import { outward, triangle } from '../geometry/mesh.js?v=lumora-20261227b';
import { riftTrack } from './rift.js?v=lumora-20261227b';

const GRID = 36;

const defaultDirection = position => bearing(...position);

export function makeTerrainFeature([kind, position, width, length, rotation], direction = defaultDirection) {
  const n = direction(position);
  const [right, forward] = frameAt(n);
  const a = add(scale(right, Math.cos(rotation)), scale(forward, Math.sin(rotation)));
  return { kind, n, a, b: cross(n,a), width, length };
}

function terrainFeature(n, feature, radius) {
  if (dot(n, feature.n) < .73) return null;
  const x = dot(n, feature.a) * radius / feature.width;
  const y = dot(n, feature.b) * radius / feature.length;
  const r = Math.hypot(x,y);
  if (r > 1.2) return null;
  const edge = 1 - smooth(.74, 1.2, r);
  switch (feature.kind) {
    case 'crater': {
      const lip = Math.hypot(x + .11 * y * y, y + .07 * Math.sin(4*x));
      const floor = 1 - smooth(.30,.76,lip);
      const bench = smooth(.40,.56,lip) * (1 - smooth(.66,.88,lip));
      const rim = 1 - smooth(.04,.23,Math.abs(lip - .89));
      const gaps = smooth(.12,.46,Math.abs(y + .17 * x));
      const bedding = smooth(.07,.19,Math.abs(lip-.72)) * (1 - smooth(.94,1.10,lip));
      const chalk = blend([.61,.47,.36],[.77,.66,.52],bedding);
      const ash = blend(chalk,[.265,.237,.236],floor);
      return [-2.62*floor - .52*bench + 1.20*rim*gaps, ash,
        Math.max(floor*.92,bench*.77,rim*.94,edge*.42)];
    }
    case 'impact': {
      const bend = y + .32*Math.sin(x*2.8) + .13*x*x;
      const scar = edge * (1 - smooth(.12,.82,Math.abs(bend)));
      return [-.48 * scar, [.28,.215,.198], scar * .90];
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
    case 'pond': {
      const basin = 1 - smooth(.70,1.05,r);
      const causeway = smooth(.20,.52,Math.abs(y));
      const bank = smooth(.68,.90,r) * (1 - smooth(.91,1.19,r));
      return [(-.49 * basin + .31 * bank) * causeway, [.24,.62,.48], basin * causeway * .72];
    }
  }
  return null;
}

export function routeSegments(routes, direction = defaultDirection, tracks = [], radius = RADIUS) {
  function segments(paths, width) {
    return paths.flatMap(route => {
      const corners = route.map(direction);
      const points = radius === RADIUS ? corners : [corners[0], ...corners.slice(1).flatMap((end,i) => {
        const start = corners[i];
        const count = Math.ceil(distance(start, end, radius) / 3);
        return Array.from({ length: count }, (_,j) => unit(blend(start, end, (j + 1) / count)));
      })];
      return points.slice(1).map((end, i) => {
        const start = points[i];
        const delta = sub(end, start);
        return { start, delta, lengthSquared: dot(delta, delta), width };
      });
    });
  }
  return segments(routes, 1).concat(segments(tracks, .64));
}

export function trailDistance(n, scene) {
  let nearest = 2;
  for (const { start, delta, lengthSquared, width } of scene.trails) {
    const x = n[0] - start[0];
    const y = n[1] - start[1];
    const z = n[2] - start[2];
    const t = clamp((x * delta[0] + y * delta[1] + z * delta[2]) / lengthSquared, 0, 1);
    const gap = (x - t * delta[0]) ** 2 + (y - t * delta[1]) ** 2 + (z - t * delta[2]) ** 2;
    nearest = Math.min(nearest, gap / (width * width));
  }
  return Math.sqrt(nearest) * (scene.spec.radius ?? RADIUS);
}

function plateau(n, center, flatRadius, outerRadius, radius) {
  return 1 - smooth(flatRadius, outerRadius, distance(n, center, radius));
}

export function landscape(n, scene) {
  if (scene.spec.id === 'mycora') return mycoraHeight(n, trailDistance(n,scene));
  const { phase, relief, radius = RADIUS } = scene.spec;
  const [x, y, z] = n;
  const wear = (Math.sin(17 * x + 7 * z + phase) * Math.cos(14 * y - 2 * x)
             + .35 * Math.sin(26 * z + 9 * y + phase)) * .13;
  const channel = plateau(n, scene.basin, .4, 5, radius);
  let h = (.26 * Math.sin(5 * x + 2 * y + phase) * Math.cos(5.2 * z - y)
        + .25 * Math.cos(6 * y - x + 3 * z + phase) - .38 * channel) * relief;
  for (const [center, rise, width] of scene.hills) h += rise * plateau(n, center, .2, width, radius);
  const road = trailDistance(n, scene);
  h += wear * mix(.25, 1, smooth(.3, 1.25, road));
  const feature = terrainFeature(n, scene.feature, radius);
  if (feature) h += feature[0] * mix(.45,1,smooth(.37,1.4,road));
  if (scene.impact) {
    const [bowl] = impactBowl(n);
    const scar = terrainFeature(n,scene.impact,radius)?.[0] ?? 0;
    h += bowl + scar + ridgeHeight(n,radius)*mix(.68,1,smooth(.37,1.5,road));
  }
  for (const [center, height, flat, width] of scene.shelves) {
    h = mix(h, height, plateau(n, center, flat, width, radius));
  }
  for (const [center, height, flat, width] of scene.pads) {
    h = mix(h, height, plateau(n, center, flat, width, radius));
  }
  const crossing = riftTrack(n,scene.rift);
  if (crossing) h = mix(h,.31,crossing);
  if (Number.isFinite(scene.landmarkHeight)) {
    h = mix(h, scene.landmarkHeight, plateau(n, scene.landmark, .86, 1.86, radius));
  }
  if (Number.isFinite(scene.archive?.height)) {
    h = mix(h, scene.archive.height, plateau(n,scene.archive.n,.61,1.27,radius));
  }
  if (scene.spec.id === 'lumora') h = regionalHeight(n,h);
  if (scene.spec.id === 'vexora') h -= .42 * drainageWeight(n);
  const padSite = scene.ship || scene.landing;
  return padSite ? mix(h, scene.impact ? -.76 : .15, plateau(n, padSite, scene.ship ? 1.42 : 1.53, 2.85, radius)) : h;
}

// A cube-sphere mesh. Movement and shadows use the same triangles as the renderer.
const faceAxes = [
  [0, 1, 2, 1], [0, 1, 2, -1], [1, 0, 2, 1],
  [1, 0, 2, -1], [2, 0, 1, 1], [2, 0, 1, -1]
];
const workshopGround = vexoraDirection(districts.workshop);
const factoryGround = vexoraDirection(districts.industrial);

function vexoraMaterial(n, weather, gully, wear) {
  const scores = regionMaterials.map(region => regionScore(n, region));
  const peak = Math.max(...scores);
  let color = [0,0,0];
  let weight = 0;
  for (const [index, region] of regionMaterials.entries()) {
    const share = smooth(-.22,0,scores[index] - peak);
    if (!share) continue;
    const rock = mix(.10,.77,weather) * gully;
    const ground = blend(region.soil,region.rock,rock);
    color = add(color,scale(blend(ground,region.path,wear),share));
    weight += share;
  }
  return scale(color,1/weight);
}

function terrainColor(n, scene, variation) {
  if (scene.spec.id === 'mycora') return mycoraColor(n, trailDistance(n,scene), variation);
  const [x, y, z] = n;
  const { phase, radius = RADIUS, palette: [soil, sedimentTint, shale, shelf, track] } = scene.spec;
  const road = trailDistance(n, scene);
  const ore = Math.sin(5 * x + 4 * z + phase) + .68 * Math.cos(6 * y - 4 * x + phase);
  const weather = smooth(-.62, .75, ore);
  const sediment = blend(soil, sedimentTint, weather * .82);
  const gully = Math.max(
    .9 * plateau(n, scene.basin, 1.4, 5.1, radius),
    .86 * (1 - smooth(-1.40, -.46, ore + .3 * Math.sin(15 * z)))
  );
  let color = blend(sediment, shale, gully);
  if (scene.spec.id === 'vexora') color = vexoraMaterial(n,weather,.4 + gully,0);
  const feature = terrainFeature(n, scene.feature, radius);
  if (feature) color = blend(color, feature[1], feature[2]);
  const deck = Math.max(...scene.shelves.map(([center, , flat], i) =>
    plateau(n, center, flat + (i ? -.11 : .02), flat + .43, radius)));
  color = blend(color, shelf, deck * .82);
  if (scene.impact) {
    const impact = terrainFeature(n, scene.impact, radius);
    if (impact) color = blend(color, impact[1], impact[2]);
    const striation = .5 + .5 * Math.sin(54 * x + 58 * z + 3 * Math.sin(17 * y));
    color = blend(color, shelf, striation * .16);
    const shoulder = 1 - smooth(1.72, 2.60, road);
    const wear = 1 - smooth(.78, 1.79, road);
    const roadTint = vexoraMaterial(n,weather,0,1);
    color = blend(blend(color, shelf, shoulder * .32), roadTint, wear * .77);
    const hardstand = plateau(n,workshopGround,6.8,11.8,radius);
    const ironDust = plateau(n,factoryGround,8.8,16.65,radius);
    color = blend(color,blend([.38,.43,.43],[.49,.54,.52],wear),hardstand*.74);
    color = blend(color,blend([.52,.26,.175],[.72,.44,.29],wear),ironDust*.57);
    const damp = drainageWeight(n);
    const mineral = blend([.40,.37,.29],[.29,.34,.29],weather);
    color = blend(color,mineral,damp*.79);
    const ridge = ridgeHeight(n,radius);
    const rockBand = blend([.38,.35,.34],[.58,.47,.37],striation);
    color = blend(color,rockBand,smooth(.23,2.7,ridge)*.76*(1-wear*.64));
    const [,bowl,rim] = impactBowl(n);
    color = blend(blend(color,[.29,.225,.21],bowl*.82),[.65,.51,.38],rim*.54);
  } else if (scene.spec.id === 'lumora') {
    color = regionalColor(n,color);
    const shoulder = 1 - smooth(.92, 1.78, road);
    const path = 1 - smooth(.57, 1.32, road);
    color = blend(blend(color, shelf, shoulder * .40), track, path * .94);
  } else {
    color = blend(color, track, (1 - smooth(.32, 1.02, road)) * .78);
  }
  color = blend(color,[.51,.73,.81],riftTrack(n,scene.rift)*.66);
  return scale(color, variation);
}

export function buildTerrain(scene) {
  const rng = random(scene.spec.seed);
  const { radius = RADIUS, terrainGrid = GRID } = scene.spec;
  const gridWidth = terrainGrid + 1;
  const blendVertices = scene.impact || scene.spec.id === 'mycora';
  for (const [axis, u, v, sign] of faceAxes) {
    const vertices = [];
    const colors = [];
    for (let j = 0; j <= terrainGrid; j++) {
      for (let i = 0; i <= terrainGrid; i++) {
        const p = [];
        p[axis] = sign;
        p[u] = i / terrainGrid * 2 - 1;
        p[v] = j / terrainGrid * 2 - 1;
        const n = unit(p);
        vertices.push(scale(n, radius + landscape(n, scene)));
        if (blendVertices) colors.push(terrainColor(n, scene, 1));
      }
    }
    scene.vertices.push(vertices);
    for (let j = 0; j < terrainGrid; j++) {
      for (let i = 0; i < terrainGrid; i++) {
        const k = j * gridWidth + i;
        for (const indices of [[k, k + 1, k + gridWidth + 1], [k, k + gridWidth + 1, k + gridWidth]]) {
          const [p, q, r] = indices.map(index => vertices[index]);
          const variation = scene.impact ? .976 + .048 * rng() : .94 + .12 * rng();
          const color = blendVertices ? indices.map(index => scale(colors[index], variation))
            : terrainColor(unit(add(p, add(q, r))), scene, variation);
          outward(scene.mesh, p, q, r, [0, 0, 0], color);
        }
      }
    }
  }
}

export function groundRadius(n, scene) {
  const grid = scene.spec.terrainGrid ?? GRID;
  const gridWidth = grid + 1;
  const [x, y, z] = n.map(Math.abs);
  const axis = x >= y && x >= z ? 0 : y >= z ? 1 : 2;
  const face = axis * 2 + Number(n[axis] < 0);
  const [, u, v] = faceAxes[face];
  const gridX = (n[u] / Math.abs(n[axis]) + 1) * grid / 2;
  const gridY = (n[v] / Math.abs(n[axis]) + 1) * grid / 2;
  const i = clamp(Math.floor(gridX), 0, grid - 1);
  const j = clamp(Math.floor(gridY), 0, grid - 1);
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
export function shadow(mesh, n, width, length, opacity, offset, scene, tint = [.048, .059, .072]) {
  const axes = frameAt(n);
  const origin = scale(n, scene.spec.radius ?? RADIUS);
  function groundPoint(x, y) {
    const ray = unit(local(origin, axes, x + offset[0], y + offset[1], 0));
    return scale(ray, groundRadius(ray, scene) + .035);
  }
  const center = groundPoint(0, 0);
  const inner = shadowDirections.map(([x, y]) => groundPoint(x * width * .54, y * length * .54));
  const outer = shadowDirections.map(([x, y]) => groundPoint(x * width, y * length));
  for (let i = 0; i < inner.length; i++) {
    const j = (i + 1) % inner.length;
    triangle(mesh, center, inner[i], inner[j], tint, [opacity, opacity * .76, opacity * .76], 1);
    triangle(mesh, inner[i], outer[i], outer[j], tint, [opacity * .76, 0, 0], 1);
    triangle(mesh, inner[i], outer[j], inner[j], tint, [opacity * .76, 0, opacity * .76], 1);
  }
}
