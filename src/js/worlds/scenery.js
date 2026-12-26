import { add, bearing, blend, cross, distance, frameAt, local, random, scale, tangent, TAU, unit, UP } from '../math.js';
import { amber, beam, bevel, box, cream, hull, mint, navy, outward, tier } from '../geometry/mesh.js';
import { shadow, surface, trailDistance } from './terrain.js';
import { riftDirection, riftTrack } from './rift.js';

function landingMarkers(scene) {
  const n = scene.landing;
  const origin = surface(n, scene);
  const axes = frameAt(n);
  const paint = [.53,.77,.63];
  for (const side of [-1, 1]) {
    for (const end of [-1, 1]) {
      box(scene.mesh, origin, axes, side * 1.14, end * 1.19, .023, .52, .09, .035, paint, .19);
      box(scene.mesh, origin, axes, side * 1.36, end * .99, .023, .09, .39, .035, paint, .19);
    }
  }
}

function addRock(scene, n, width, height, tint, angle, solid = true) {
  const origin = surface(n, scene);
  const [a, b] = frameAt(n);
  const x = add(scale(a, Math.cos(angle)), scale(b, Math.sin(angle)));
  const axes = [x, cross(n, x), n];
  const points = [
    [-.53,-.37,-.11],[.22,-.51,-.11],[.52,-.10,-.11],
    [.38,.39,-.11],[-.38,.48,-.11],[-.28,-.18,.72],
    [.14,-.32,1],[.32,.18,.60],[-.15,.31,.84]
  ].map(([x,y,z]) => [x * width, y * width, z * height]);
  hull(scene.mesh, origin, axes, points,
    [[4,3,2,1,0],[0,1,6,5],[1,2,7,6],[2,3,7],[3,4,8,7],[4,0,5,8],[5,6,7,8]], tint);
  shadow(scene.shadows, n, width * .74, width * .68, .33, [.06, -.08], scene);
  if (solid) scene.obstacles.push({ n, size: width * .46 });
}

function addMarker(scene, n, angled = false) {
  const origin = surface(n, scene);
  const axes = frameAt(n);
  box(scene.mesh, origin, axes, 0, 0, .23, .13, .15, .51, navy);
  box(scene.mesh, origin, axes, 0, 0, .52, .20, .18, .13, amber, .24);
  if (angled) box(scene.mesh, origin, axes, 0, -.012, .60, .23, .20, .035, cream);
}

function decorateVexora(scene) {
  const rng = random(4025);
  const tints = [[.27,.43,.45],[.32,.51,.50],[.58,.40,.31],[.66,.45,.32]];
  for (let i = 0; i < 98; i++) {
    const n = randomDirection(rng);
    const size = .25 + rng() * .73;
    const angle = rng() * TAU;
    if (distance(n, UP) < 1.8 || distance(n, scene.ship) < 2.25 ||
        distance(n, scene.landmark) < 1.72 || distance(n, scene.resident.n) < 1.05 ||
        distance(n, scene.shelves[0][0]) < 1.45 || distance(n, scene.shelves[1][0]) < 1.35 ||
        trailDistance(n, scene) < 1.04 || scene.loot.some(item => distance(n, item.n) < .91)) continue;
    addRock(scene, n, size, size * (.45 + rng() * .55), tints[i % 4], angle, size > .44);
  }
  addRock(scene, bearing(-5.9, -4.4), 1.23, .95, tints[0], .64);
  addRock(scene, bearing(-6.8, -3.9), .55, .48, tints[1], 1.25);
  addRock(scene, bearing(.68, -4.15), 1.11, .86, tints[1], 2.18);
  addRock(scene, bearing(1.57, -4.86), .65, .54, tints[0], .2);
  for (const n of [bearing(2.85,-3.83), bearing(4.07,-3.42), bearing(-4.8,-5.75),
    bearing(-5.55,-4.35), bearing(-3.05,-5.9), bearing(3.15,-8.8,-4.5)]) addMarker(scene, n, true);
}

function randomDirection(rng) {
  const z = rng() * 2 - 1;
  const angle = rng() * TAU;
  const ring = Math.sqrt(1 - z*z);
  return [Math.cos(angle) * ring, Math.sin(angle) * ring, z];
}

function place(scene, n, radius, shade, opacity = .42) {
  if (radius) scene.obstacles.push({ n, size: radius });
  if (shade) shadow(scene.shadows, n, shade, shade * .8, opacity, [.07,-.1], scene);
  return [surface(n, scene), frameAt(n)];
}

function fungus(scene, n, size, tone = 0, capTint) {
  const [origin, axes] = place(scene, n, size > .7 ? size * .22 : 0, size * .81);
  const caps = [[.87,.52,.38],[.65,.39,.66],[.80,.72,.40]];
  const cap = capTint || caps[tone % caps.length];
  const mesh = scene.mesh;
  tier(mesh, origin, axes, -.16, size * .99, size * .19, size * .105, 6, [.62,.66,.48], .09 * size);
  tier(mesh, origin, axes, size * .78, size * 1.01, size * .32, size * .71, 8, [.72,.63,.48]);
  tier(mesh, origin, axes, size * 1.014, size * 1.28, size * .72, size * .52, 8, cap);
  tier(mesh, origin, axes, size * 1.282, size * 1.40, size * .516, size * .15, 8, blend(cap, cream, .23));
  for (const [x,y] of [[-.36,.10],[.18,.30],[.31,-.22]]) {
    box(mesh, origin, axes, x*size, y*size, 1.32*size, .09*size, .09*size, .06*size,
      blend(cap, cream, .6), .16);
  }
}

const templeStone = [.73,.63,.46];
const patina = [.24,.49,.48];
function column(mesh, origin, axes, x, y, height, size) {
  box(mesh, origin, axes, x, y, .04, size * 1.46, size * 1.46, .27, templeStone);
  box(mesh, origin, axes, x, y, height * .49, size, size, height * .98, templeStone);
  box(mesh, origin, axes, x, y, height * .70, size * 1.09, size * 1.09, .10, patina);
  box(mesh, origin, axes, x, y, height, size * 1.30, size * 1.30, .17, templeStone);
}

function arch(scene, n) {
  const [origin, axes] = place(scene, n, 0, 1.6);
  for (const side of [-1, 1]) {
    const x = side * .91;
    column(scene.mesh, origin, axes, x, 0, 1.52, .60);
    scene.obstacles.push({ n: unit(local(origin, axes, x, 0, 0)), size: .44 });
  }
  box(scene.mesh, origin, axes, 0, 0, 1.77, 2.66, .68, .35, templeStone);
  box(scene.mesh, origin, axes, 0, 0, 1.98, 2.23, .58, .10, patina);
  box(scene.mesh, origin, axes, 0, -.36, 1.78, .26, .05, .21, [.81,.70,.48], .25);
}

function ruin(scene, n, size, variant) {
  const [origin, axes] = place(scene, n, size * .39, size * .7);
  const height = size * (variant % 3 === 0 ? .88 : 1.56);
  column(scene.mesh, origin, axes, 0, 0, height, size * .68);
}

function crystal(mesh, origin, axes, x, y, height, width, color, lean = .21) {
  const start = local(origin, axes, x, y, -.15);
  const tip = local(start, axes, height * lean, 0, height);
  const ring = [];
  const shoulder = [];
  for (let i = 0; i < 5; i++) {
    const angle = i * TAU / 5;
    const dx = Math.cos(angle) * width;
    const dy = Math.sin(angle) * width;
    ring.push(local(start, axes, dx*.8, dy*.8, 0));
    shoulder.push(local(start, axes, dx + height * lean * .68, dy, height * .68));
  }
  const center = local(start, axes, height * lean * .48, 0, height * .53);
  for (let i = 0; i < 5; i++) {
    const j = (i + 1) % 5;
    const facet = scale(color, [1.08,.78,1,.86,1.13][i]);
    outward(mesh, ring[i], ring[j], shoulder[j], center, facet);
    outward(mesh, ring[i], shoulder[j], shoulder[i], center, facet);
    outward(mesh, shoulder[i], shoulder[j], tip, center, blend(facet, cream, .10));
  }
}

function crystalGarden(scene, n, size, variant) {
  const [origin, axes] = place(scene, n, size * .38, size * .64);
  const tints = [[.47,.81,.98],[.27,.60,.93],[.48,.54,.87]];
  const col = tints[variant % tints.length];
  crystal(scene.mesh, origin, axes, 0, 0, size * 1.34, size * .31, col);
  crystal(scene.mesh, origin, axes, -size * .26, .13, size * .91, size * .22, col, -.36);
  crystal(scene.mesh, origin, axes, size *.22, -.23, size * .67, size * .18, col, .35);
}

function anomaly(scene, n, size, variant) {
  const floating = variant % 3 === 0;
  const [origin, axes] = place(scene, n, floating ? 0 : size * .34, size * .78, floating ? .24 : .43);
  const mesh = scene.mesh;
  const dark = [.29,.22,.49];
  const lavender = [.82,.56,.92];
  if (floating) {
    const pivot = local(origin, axes, .10, 0, 1.84 + size * .46);
    const points = [[0,0,size*.79],[0,0,-size*.39],[size*.51,0,0],
      [0,size*.44,0],[-size*.51,0,0],[0,-size*.44,0]];
    hull(mesh, pivot, axes, points, [[0,2,3],[0,3,4],[0,4,5],[0,5,2]], [.50,.34,.68]);
    hull(mesh, pivot, axes, points, [[1,2,3],[1,3,4],[1,4,5],[1,5,2]], dark);
    bevel(mesh, local(pivot, axes, 0, 0, .04), axes, [size*1.08,size*.92,.065], lavender, .44);
  } else {
    tier(mesh, origin, axes, -.15, size * 1.12, size * .39, size * .22, 5, dark, size * .16);
    tier(mesh, origin, axes, size * 1.04, size * 1.18, size * .31, size * .25, 5, lavender);
    tier(mesh, origin, axes, size * 1.17, size * 1.56, size * .25, .012, 5, [.54,.38,.66], size * .29);
  }
}

function gardenTree(scene, n, size, variant) {
  const [origin, axes] = place(scene, n, size * .16, size * .66);
  const colors = [[.93,.55,.63],[.75,.73,.42],[.40,.67,.44]];
  const tint = colors[variant % colors.length];
  tier(scene.mesh, origin, axes, -.15, size * .96, size * .125, size * .075, 5, [.43,.32,.23]);
  bevel(scene.mesh, local(origin, axes, .07, 0, size * 1.02), axes, [size*1.09,size*.87,size*.88], tint);
  bevel(scene.mesh, local(origin, axes, -size*.30, .10, size*.88), axes,
    [size*.52,size*.51,size*.51], scale(tint,.84));
}

function house(scene, n, size, variant) {
  const [origin, axes] = place(scene, n, size * .53, size * .92);
  const warmWhite = [.89,.81,.62];
  const roof = variant === 0 ? [.74,.44,.39] : [.32,.57,.55];
  const mesh = scene.mesh;
  box(mesh, origin, axes, 0, 0, size*.36, size*.94, size*.85, size*.93, warmWhite);
  const roofPoints = [[-.56,-.49,0],[.56,-.49,0],[.56,.49,0],[-.56,.49,0],[0,-.49,.42],[0,.49,.42]]
    .map(p => scale(p, size));
  // Give the roof hull a center inside the gable for consistent culling.
  hull(mesh, local(origin, axes, 0, 0, size*.94), axes,
    roofPoints.map(([x,y,z]) => [x, y, z - size*.1]),
    [[0,1,2,3],[0,1,4],[2,3,5],[0,3,5,4],[1,2,5,4]], roof);
  box(mesh, origin, axes, 0, -size*.44, size*.23, size*.24, .08, size*.42, navy);
  box(mesh, origin, axes, size*.28, -size*.44, size*.54, size*.15, .07, size*.18, [.58,.77,.69], .2);
}

function salvageLift(scene) {
  const mesh = scene.mesh;
  const [origin, axes] = place(scene, scene.landmark, 1.27, 1.20);
  const p = (x,y,z) => local(origin, axes, x,y,z);
  const iron = [.33,.38,.40];
  const orange = [.91,.55,.25];
  box(mesh, origin, axes, 0, .1, .39, 2.08, 1.34, .93, iron);
  box(mesh, origin, axes, 0, -.58, .41, 1.0, .12, .72, [.19,.23,.24]);
  box(mesh, origin, axes, -.12, .05, .92, 2.24, 1.49, .18, [.65,.50,.33]);
  for (const side of [-1,1]) {
    box(mesh, origin, axes, side*.83, -.67, .49, .23,.12,.88, orange);
    beam(mesh, p(side*.86,.45,.12), p(side*.86,.45,1.92), .20, iron);
    beam(mesh, p(side*.86,-.25,1.01), p(side*.86,.45,1.65), .12, orange);
  }
  beam(mesh, p(-1.24,.45,1.91), p(1.63,.45,1.91), .25, orange);
  beam(mesh, p(1.44,.45,1.84),p(1.44,.45,.98),.072,iron);
  box(mesh, origin, axes, 1.44,.45,.89,.36,.31,.24,iron);
  box(mesh, origin, axes, 0,-.66,.74,.62,.045,.08,mint,.36);
}

function canopyHouse(scene) {
  const mesh = scene.mesh;
  const [origin, axes] = place(scene, scene.landmark, 1.04, 1.37);
  const bark = [.37,.28,.25];
  const straw = [.69,.55,.37];
  const roof = [.31,.66,.61];
  const p = (x,y,z) => local(origin,axes,x,y,z);
  for (const x of [-.59,.59]) {
    for (const y of [-.46,.46]) {
      beam(mesh,p(x*1.13,y*1.13,-.14),p(x,y,.80),.15,bark);
    }
  }
  box(mesh, origin, axes, 0,0,.48,1.60,1.32,.17,straw);
  box(mesh, origin, axes, 0,.06,.89,1.27,.98,.75,straw);
  box(mesh, origin, axes, 0,-.45,.82,.39,.08,.56,bark);
  tier(mesh, origin, axes, 1.15,1.47,.57,.96,8,[.61,.50,.39]);
  tier(mesh, origin, axes, 1.47,1.82,.96,.45,8,roof);
  tier(mesh, origin, axes, 1.82,1.92,.45,.10,8,[.48,.81,.69]);
  for (let i=0; i<3; i++) box(mesh, origin, axes, 0,-.73-.16*i,.35-.12*i,.53,.20,.08,bark);
}

function archiveTemple(scene) {
  const mesh = scene.mesh;
  const [origin, axes] = place(scene, scene.landmark, 1.34, 1.45);
  const stone = [.75,.60,.42];
  const teal = [.24,.62,.61];
  const dark = [.36,.35,.28];
  const strata = [[2.52,1.92,.19],[2.18,1.63,.51],[1.82,1.34,.84],[1.43,1.10,1.17]];
  for (const [width,length,z] of strata) {
    box(mesh,origin,axes,0,0,z,width,length,.39,stone);
    box(mesh,origin,axes,0,-length*.501,z+.15,width*.91,.045,.075,dark);
  }
  for (const side of [-1,1]) {
    box(mesh,origin,axes,side*.5,-.39,1.64,.22,.22,.60,stone);
  }
  box(mesh,origin,axes,0,0,1.96,1.36,1.11,.22,dark);
  tier(mesh, origin, axes, 2.04,2.44,.44,.06,6,teal,.08);
  box(mesh,origin,axes,0,-.55,1.28,.37,.07,.39,teal,.43);
}

function buildArchiveEntrance(scene) {
  const mesh = scene.mesh;
  const [o, axes] = place(scene,scene.archive.n,.78,.98);
  const [stone, dark] = [[.61,.52,.39],[.12,.19,.21]];
  box(mesh,o,axes,0,.05,.69,1.28,.43,1.40,stone);
  box(mesh,o,axes,0,-.182,.70,.86,.036,1.20,dark);
  box(mesh,o,axes,0,-.12,1.37,1.66,.59,.29,stone);
  box(mesh,o,axes,0,-.356,.08,1.38,.56,.19,[.54,.48,.39]);
  for (const side of [-1,1]) {
    box(mesh,o,axes,side*.59,-.18,.67,.28,.49,1.28,stone);
    box(mesh,o,axes,side*.59,-.446,.78,.109,.052,.34,[.44,.95,.87],.86);
  }
}

function weatherStation(scene) {
  const mesh = scene.mesh;
  const [origin, axes] = place(scene, scene.landmark, 1.22, 1.34);
  const frost = [.84,.93,.95];
  const steel = [.29,.46,.57];
  const safety = [.88,.54,.28];
  bevel(mesh, local(origin,axes,0,0,.49), axes, [2.16,1.40,.97], frost);
  box(mesh,origin,axes,0,-.71,.58,1.18,.08,.41,steel);
  box(mesh,origin,axes,0,-.765,.54,.92,.044,.11,[.38,.81,.89],.48);
  box(mesh,origin,axes,0,0,.97,1.67,1.25,.14,safety);
  tier(mesh,origin,axes,1.02,1.58,.40,.22,8,steel,.19);
  tier(mesh,local(origin,axes,.12,0,0),axes,1.49,1.72,.23,.62,8,frost,.28);
  tier(mesh,local(origin,axes,.28,0,0),axes,1.73,1.80,.59,.28,8,steel,.09);
  box(mesh,origin,axes,-.79,.47,1.25,.09,.09,.61,steel);
  box(mesh,origin,axes,-.79,.47,1.56,.18,.16,.13,safety,.31);
}

function fractureGate(scene) {
  const mesh = scene.mesh;
  const [origin, axes] = place(scene, scene.landmark, 1.19, 1.37);
  const stone = [.27,.23,.44];
  const violet = [.78,.42,.86];
  const p = (radius,t) => local(origin,axes,Math.cos(t)*radius,
    Math.sin(t)*radius*.66,1.44 + Math.sin(t)*radius*.78);
  for (const side of [-1,1]) {
    const x = side*.68;
    box(mesh,origin,axes,x,0,.17,.73,1.18,.36,stone);
    box(mesh,origin,axes,x,0,.41,.48,.78,.31,[.41,.30,.58]);
  }
  const angles = [0,.76,1.52,2.29,3.05,3.81,4.58,5.35,TAU];
  for (let i=0; i<angles.length-1; i++) {
    if (i === 1 || i === 5) continue;
    beam(mesh,p(1.13,angles[i]),p(1.13,angles[i+1]),.29,stone);
    beam(mesh,p(.96,angles[i]+.08),p(.96,angles[i+1]-.08),.105,violet,.68);
  }
  crystal(mesh, local(origin,axes,0,.08,.85), axes, 0,0,1.10,.26,[.70,.44,.90],.22);
}

function greenhouse(scene) {
  const mesh = scene.mesh;
  const [origin, axes] = place(scene, scene.landmark, 1.22, 1.41);
  const ivory = [.89,.82,.63];
  const glass = [.37,.66,.61];
  const dark = [.21,.36,.34];
  const p = (x,y,z) => local(origin,axes,x,y,z);
  box(mesh,origin,axes,0,0,.16,2.33,1.80,.36,ivory);
  box(mesh,origin,axes,0,.04,.63,2.06,1.53,.75,glass,.14);
  const roof = [[-1.1,-.83,-.24],[1.1,-.83,-.24],[1.1,.83,-.24],[-1.1,.83,-.24],[0,-.83,.34],[0,.83,.34]];
  hull(mesh,p(0,0,1.20),axes,roof,[[0,1,2,3],[0,1,4],[2,3,5],[0,3,5,4],[1,2,5,4]],glass,.17);
  for (const side of [-1,1]) {
    for (const y of [-.82,0,.82]) {
      beam(mesh,p(side*1.06,y,.30),p(side*1.06,y,1.00),.07,ivory);
      beam(mesh,p(side*1.10,y,.97),p(0,y,1.56),.08,ivory);
    }
    beam(mesh,p(side*1.09,-.83,.95),p(side*1.09,.83,.95),.072,ivory);
  }
  beam(mesh,p(0,-.83,1.56),p(0,.83,1.56),.075,ivory);
  box(mesh,origin,axes,0,-.82,.59,.43,.10,.59,dark);
  box(mesh,origin,axes,0,-.88,.72,.28,.036,.18,[.67,.86,.66],.36);
}

const buildLandmark = {
  vexora: salvageLift, mycora: canopyHouse, aethron: archiveTemple,
  cryon: weatherStation, nexaris: fractureGate, lumora: greenhouse
};

const habitats = {
  mycora: { model: fungus, anchors: [[[5.05,-4.45],1.45],[[5.98,-5.25],.90],
    [[-5.25,-6.45],1.25],[[-2.8,-8,5],1.02],[[5.5,-8,-4],1.43]] },
  aethron: { model: ruin, scatter: 53, anchors: [[[-2.45,-5.05],1.04],[[2.6,-4.9],1.05],[[-2.6,-6.6],.89],
    [[2.4,-7.1],.95],[[-4.5,-3.7],1.30],[[4.7,-7.8,4],1.20]] },
  cryon: { model: crystalGarden, anchors: [[[-4.4,-4.45],1.46],[[2.25,-4.65],1.38],
    [[3.1,-5.8],.93],[[-4.1,-7.2,3],1.14],[[4,-8.3,0],1.59],[[3.2,-7,-6],1.18]] },
  nexaris: { model: anomaly, scatter: 63, anchors: [[[-5.1,-4.8],1.47],[[1,-4.8],1.65],[[2.65,-5.6],1.12],
    [[-2.9,-7.45,5],1.62],[[5.6,-5.5,4],1.38],[[-6,-5,-4],1.51]] },
  lumora: { model: gardenTree, anchors: [[[-1.9,-3.4],1.09],[[2.77,-3.55],.85],
    [[4.65,-5.3],1.10],[[-4.2,-6.25],1.14],[[6,-7.2,5],1.34],[[-4.2,-5.7,-5],1.05]] }
};

export function decorate(scene) {
  buildLandmark[scene.spec.id](scene);
  if (scene.archive) buildArchiveEntrance(scene);
  scene.obstacles.push({ n: scene.resident.n, size: .34 });
  if (scene.ship) {
    decorateVexora(scene);
    return;
  }
  const { id, seed } = scene.spec;
  if (scene.landing) landingMarkers(scene);
  if (scene.rift) addRiftCrossing(scene);
  if (scene.guide) {
    const pink = [.91,.47,.63];
    fungus(scene, bearing(-4.66,-3.24), 1.57, 0, pink);
    fungus(scene, bearing(-2.10,-3.74), 1.30, 0, pink);
    scene.obstacles.push({ n: scene.guide.n, size: .37 });
  }
  const { model, anchors, scatter = 90 } = habitats[id];
  for (const [i, [position, size]] of anchors.entries()) {
    const n = bearing(...position);
    if (distance(n, scene.landmark) > 1.65 && riftTrack(n,scene.rift) < .36 && (!scene.archive || distance(n, scene.archive.n) > 1.40)) {
      model(scene, n, size, i);
    }
  }
  if (id === 'aethron') {
    arch(scene, bearing(0,-4.7));
    arch(scene, bearing(5.8,-5.6,-4.2));
  }
  if (id === 'lumora') {
    house(scene, bearing(.30,-5.4), 1.15, 0);
    house(scene, bearing(3.55,-5.7), .88, 1);
    house(scene, bearing(2.82,-7.05), .73, 0);
  }
  const rng = random(seed + 1192);
  for (let i = 0; i < scatter; i++) {
    const n = randomDirection(rng);
    const size = .29 + rng() * .58;
    if (distance(n, UP) < 1.7 || trailDistance(n, scene) < 1.23 ||
        (scene.landing && distance(n, scene.landing) < 1.95) ||
        (scene.guide && distance(n, scene.guide.n) < 1.22) ||
        riftTrack(n,scene.rift) > .32 || (scene.rift && distance(n,scene.rift.core) < 1.15) ||
        scene.loot.some(item => distance(n, item.n) < .92) ||
        scene.obstacles.some(prop => distance(prop.n,n) < prop.size + .78)) continue;
    const variant = id === 'nexaris' ? 1 : i;
    model(scene, n, size, variant);
  }
}

function addRiftCrossing(scene) {
  const { rift, mesh } = scene;
  const steel = [.37,.54,.63];
  for (let i=-4;i<=4;i++) {
    const n = riftDirection(rift,0,i*.37);
    const origin = surface(n,scene);
    const x = unit(tangent(rift.side,n));
    const y = unit(tangent(rift.near,n));
    box(mesh,origin,[x,y,n],0,0,.024,1.68,.34,.051, i%2 ? [.64,.79,.83] : steel);
  }
  for (const side of [-1,1]) {
    const n = riftDirection(rift,side*.88,0);
    const o = surface(n,scene);
    const axes = frameAt(n);
    box(mesh,o,axes,0,0,.30,.21,.23,.59,steel);
    box(mesh,o,axes,0,0,.093,.31,.31,.17,[.75,.85,.89]);
  }
}
