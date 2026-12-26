import { add, cross, frameAt, local, scale, sub, tangent, unit } from '../math.js';
import { beam, box, hull, tier } from './mesh.js';
import { boulderFaces, boulderPoints } from './vexora-boulder.js';
import { shadow, surface } from '../worlds/terrain.js';

const iron = [.29,.35,.36];
const zinc = [.42,.49,.48];
const rust = [.57,.34,.23];
const cedar = [.40,.285,.22];
const trim = [.72,.58,.43];
const coal = [.15,.17,.18];
const stone = [.49,.42,.37];
const amber = [.98,.67,.32];

export function atSite(scene, n, facing, assetScale = 1) {
  const origin = surface(n, scene);
  const forward = facing ? unit(tangent(scale(facing, -1), n)) : frameAt(n)[1];
  const right = cross(forward, n);
  const axes = [right, forward, n];
  const { mesh } = scene;
  return {
    origin, axes, mesh, assetScale,
    point: (x, y, z) => local(origin, axes, x * assetScale, y * assetScale, z * assetScale),
    block: (x,y,z,width,length,height,...args) => box(mesh, origin, axes,
      x*assetScale,y*assetScale,z*assetScale,width*assetScale,length*assetScale,height*assetScale,...args),
    round: (x, y, low, high, base, top, sides, tint, tilt) =>
      tier(mesh, local(origin, axes, x*assetScale, y*assetScale, 0), axes,
        low*assetScale,high*assetScale,base*assetScale,top*assetScale,sides,tint,
        tilt === undefined ? undefined : tilt*assetScale),
    bar: (from, to, width, tint) => beam(mesh, local(origin, axes, ...from.map(value => value*assetScale)),
      local(origin, axes, ...to.map(value => value*assetScale)), width*assetScale, tint),
    footprint(width, length, x = 0, y = 0) {
      const center = unit(local(origin, axes, x*assetScale, y*assetScale, 0));
      const east = unit(tangent(right, center));
      scene.obstacles.push({ n: center, footprint: [east, cross(center, east),
        width * assetScale / 2, length * assetScale / 2] });
      shadow(scene.shadows, center, width * assetScale * .81, length * assetScale * .79, .48, [.15,-.08], scene);
    }
  };
}

function gable(site, x, y, z, width, depth, rise, tint) {
  width *= site.assetScale;
  depth *= site.assetScale;
  rise *= site.assetScale;
  x *= site.assetScale;
  y *= site.assetScale;
  z *= site.assetScale;
  const a = width / 2;
  const b = depth / 2;
  const eave = -rise * .24;
  const points = [[-a,-b,eave],[a,-b,eave],[a,b,eave],[-a,b,eave],[0,-b,rise],[0,b,rise]];
  hull(site.mesh, site.point(x,y,z-eave), site.axes, points,
    [[0,1,2,3],[0,1,4],[2,3,5],[0,3,5,4],[1,2,5,4]], tint);
}

function window(site, x, y, z, width, height, lit) {
  site.block(x,y,z,width + .12,.09,height + .13,cedar);
  site.block(x,y-.053,z,width,.035,height,lit ? amber : iron,lit ? .83 : .12);
  site.block(x,y-.08,z,.036,.033,height,cedar);
  site.block(x,y-.08,z,width,.033,.038,cedar);
}

function lightPool(scene, n, size) {
  shadow(scene.shadows, n, size, size * .86, .27, [.02,-.16], scene, [.94,.56,.26]);
}

export function frontHouse(scene, n, facing, style) {
  const site = atSite(scene, n, facing, 1.15);
  const { block, point } = site;
  const width = style % 3 === 0 ? 2.24 : 1.94;
  const height = style % 3 === 0 ? 1.83 : 1.55;
  const depth = 1.60;
  const front = -depth / 2;
  const walls = [[.67,.48,.34],[.58,.55,.45],[.40,.47,.46],[.63,.39,.29]];
  const roofing = [iron,rust,coal,cedar][style % 4];
  site.footprint(width, depth + .57, 0, -.21);
  block(0,0,-.11,width + .14,depth + .12,.52,stone);
  block(0,0,height/2,width,depth,height,walls[style % 4]);
  gable(site,0,0,height,width+.24,depth+.26,.47,roofing);
  block(0,front-.29,.09,width+.12,.57,.21,cedar);
  block(0,front-.25,1.38,width+.18,.66,.11,roofing);
  for (const side of [-1,1]) {
    block(side * (width/2-.10),front-.50,.72,.09,.09,1.36,trim);
    window(site,side * width*.30,front-.04,.89,.31,.42,(style+side)%3 !== 0);
    block(side * (width/2-.05),front-.018,height*.55,.078,.045,height*.90,trim);
  }
  block(0,front-.039,.57,.42,.074,1.13,coal);
  block(.155,front-.086,.58,.04,.028,.055,amber,.55);
  if (style % 2 === 0) {
    block(0,front-.03,height-.06,width+.09,.17,.44,cedar);
    block(0,front-.128,height-.06,width*.70,.035,.19,trim);
    block(0,front-.153,height-.06,width*.38,.04,.045,rust);
  }
  lightPool(scene, unit(point(0,front-.58,0)), 1.1);
}

export function garage(scene, n, facing) {
  const site = atSite(scene,n,facing,1.15);
  const { block, point } = site;
  site.footprint(4.1,2.82);
  block(0,0,-.14,4.22,2.95,.55,stone);
  block(0,0,1.12,4.1,2.8,2.24,[.42,.48,.46]);
  gable(site,0,0,2.23,4.38,3.11,.61,iron);
  block(-.56,-1.43,.87,2.47,.13,1.73,coal);
  for (let i = 0; i < 7; i++) block(-.56,-1.51,.19+i*.22,2.34,.022,.042,zinc);
  window(site,1.32,-1.45,1.24,.61,.56,true);
  block(-.53,-1.52,1.93,2.88,.11,.25,rust);
  block(-.53,-1.59,1.94,1.02,.04,.058,trim);
  for (const x of [-1.91,.83]) {
    block(x,-1.51,.77,.14,.11,1.55,cedar);
    block(x,-1.61,1.69,.21,.18,.14,amber,.89);
  }
  lightPool(scene,unit(point(-.48,-2.25,0)),2);
}

export function salvageLift(scene, n, facing) {
  const site = atSite(scene,n,facing);
  const { block, bar } = site;
  site.footprint(1.63,1.18);
  block(0,0,.31,1.63,1.16,.71,iron);
  block(0,-.59,.49,.93,.043,.09,amber,.53);
  for (const side of [-1,1]) bar([side*.65,.35,.15],[side*.65,.35,1.70],.16,rust);
  bar([-.89,.35,1.70],[1.10,.35,1.70],.19,rust);
  bar([1.02,.35,1.65],[1.02,.35,.99],.052,iron);
  block(1.02,.35,.96,.25,.21,.18,iron);
}

export function factory(scene, n, facing) {
  const site = atSite(scene,n,facing,1.15);
  const { block, bar, round } = site;
  site.footprint(4.75,3.20);
  block(0,0,-.15,4.88,3.29,.62,stone);
  block(0,0,1.05,4.75,3.16,2.1,[.53,.37,.31]);
  for (const x of [-1.6,0,1.6]) {
    gable(site,x,0,2.10,1.67,3.36,.57,zinc);
    block(x,-1.61,1.61,1.24,.08,.29,coal);
    block(x,-1.63,1.82,1.40,.09,.08,rust);
  }
  block(.93,-1.63,.59,.97,.11,1.18,coal);
  bar([.47,-1.70,.13],[1.39,-1.70,1.07],.106,cedar);
  round(-1.76,.85,2.04,4.72,.41,.29,8,rust);
  round(-1.76,.85,4.62,4.85,.35,.35,8,iron);
  for (const z of [2.65,3.34,4.37]) round(-1.76,.85,z,z+.10,.40,.39,8,cedar);
  site.footprint(1.44,1.45,3.43,.35);
  round(3.43,.35,-.15,1.67,.72,.72,10,iron);
  round(3.43,.35,1.67,1.99,.72,.41,10,zinc);
  for (const z of [.21,1.48]) round(3.43,.35,z,z+.09,.742,.742,10,rust);
  bar([2,.64,1.21],[2.78,.64,1.21],.25,rust);
  bar([2.68,.64,1.21],[2.68,.64,1.64],.25,rust);
  bar([-2.22,-1.67,.45],[-2.22,-1.67,1.87],.20,iron);
  bar([-2.22,-1.67,1.87],[-1.84,-1.67,1.87],.20,iron);
}

export function manor(scene, n, facing) {
  const site = atSite(scene,n,facing,1.15);
  const { block, round } = site;
  const plaster = [.58,.51,.44];
  site.footprint(4.26,3.5,0,-.18);
  block(0,0,-.14,4.24,3.04,.65,stone);
  block(0,0,1.40,4.16,2.63,2.8,plaster);
  block(0,0,1.41,4.25,2.72,.10,trim);
  gable(site,0,0,2.80,4.46,2.96,.86,coal);
  block(1.40,-.34,1.73,1.42,1.47,3.47,[.48,.47,.43]);
  round(1.40,-.34,3.40,4.53,.99,.065,8,iron);
  block(-.47,-1.60,.105,2.73,.73,.28,stone);
  block(-.47,-1.58,1.27,2.83,.78,.16,coal);
  block(-.48,-1.36,.58,.52,.075,1.16,coal);
  for (const x of [-1.70,.77]) block(x,-1.89,.66,.14,.13,1.28,trim);
  for (const x of [-1.45,-.5,.47,1.50]) window(site,x,-1.36,2.12,.28,.57,false);
  window(site,1.4,-1.12,3.01,.25,.35,false);
  for (const x of [-1.36,.35]) window(site,x,-1.36,.77,.28,.50,false);
  block(-.47,-1.42,1.04,.43,.035,.12,cedar);
}

const rubblePoints = [
  [-.53,-.37,-.15],[.22,-.51,-.15],[.52,-.10,-.15],[.38,.39,-.15],[-.38,.48,-.15],
  [-.28,-.18,.72],[.14,-.32,1],[.32,.18,.60],[-.15,.31,.84]
];
const rubbleFaces = [[4,3,2,1,0],[0,1,6,5],[1,2,7,6],[2,3,7],[3,4,8,7],[4,0,5,8],[5,6,7,8]];

export function rock(scene, n, width, height, tint, angle, solid = true) {
  const origin = surface(n, scene);
  const [a, b] = frameAt(n);
  const x = add(scale(a, Math.cos(angle)), scale(b, Math.sin(angle)));
  const large = width >= 2.2;
  const points = (large ? boulderPoints : rubblePoints).map(([x,y,z]) => [x * width, y * width, z * height]);
  hull(scene.mesh, origin, [x, cross(n,x), n], points, large ? boulderFaces : rubbleFaces, tint);
  if (solid) {
    scene.obstacles.push({ n, size: width * .49 });
    shadow(scene.shadows,n,width*.78,width*.72,.39,[.08,-.10],scene);
  }
}

export function minePortal(scene, n, facing) {
  const site = atSite(scene,n,facing);
  const { block, point } = site;
  site.footprint(2.99,1.29,0,.15);
  rock(scene,unit(point(0,2.12,0)),4.1,2.69,[.43,.35,.30],.55);
  block(0,.04,.65,1.89,.34,1.48,coal);
  for (const side of [-1,1]) {
    block(side*1.01,0,.73,.25,.55,1.65,cedar);
    block(side*1.36,.11,.27,.44,.82,.66,stone);
    block(side*.55,-.81,.014,.064,1.16,.052,iron);
  }
  block(0,-.03,1.58,2.52,.64,.28,cedar);
  block(0,-.36,1.71,.32,.16,.16,amber,.89);
  for (const z of [.45,.72]) block(0,-.33,z,1.73,.10,.092,cedar);
  lightPool(scene,unit(point(0,-.96,0)),1.61);
}

export function lantern(scene, n, facing) {
  const site = atSite(scene,n,facing);
  const { block, point } = site;
  site.footprint(.19,.23);
  block(0,0,.72,.123,.123,1.57,cedar);
  block(0,-.14,1.43,.10,.36,.085,iron);
  block(0,-.25,1.34,.195,.19,.21,amber,.94);
  block(0,-.25,1.46,.25,.24,.069,iron);
  block(0,-.25,1.22,.22,.22,.052,iron);
  lightPool(scene,unit(point(0,-.42,0)),1.87);
}

export function fence(scene, start, end) {
  const a = atSite(scene,start);
  const b = atSite(scene,end);
  for (const post of [a,b]) post.block(0,0,.22,.11,.11,.56,cedar);
  for (const z of [.16,.39]) beam(scene.mesh,a.point(0,0,z),b.point(0,0,z),.081,trim);
  const middle = unit(add(start,end));
  const length = Math.hypot(...sub(a.origin,b.origin));
  atSite(scene,middle,end).footprint(.105,length);
}

export function wreck(scene, n, facing, kind) {
  const site = atSite(scene,n,facing);
  const { block, bar, round } = site;
  if (kind === 'hull') {
    site.footprint(1.84,2.34);
    block(0,0,.06,1.86,2.28,.41,iron);
    bar([-.68,-.94,.16],[-.57,.84,.98],.27,rust);
    bar([.71,-.86,.20],[.62,.64,.67],.23,rust);
    bar([-.57,.84,.98],[.62,.64,.67],.24,zinc);
    block(-.06,.38,.27,.76,.81,.36,coal);
    block(-.04,-.83,.29,1.54,.15,.12,rust);
  } else if (kind === 'barrel') {
    site.footprint(.55,.55);
    round(0,0,-.12,.64,.28,.28,8,rust);
    for (const z of [.09,.52]) round(0,0,z,z+.07,.30,.30,8,iron);
  } else {
    block(0,0,.035,.49,.34,.13,rust);
    bar([-.32,-.11,.035],[.31,.21,.21],.105,zinc);
  }
}

export function dryPlant(scene, n, size, variant) {
  const { bar, round } = atSite(scene,n);
  const bark = [.37,.30,.25];
  const foliage = [.53,.49,.33];
  if (variant === 0) {
    bar([0,0,-.11],[.18*size,0,1.19*size],.098*size,bark);
    bar([.09*size,0,.47*size],[-.35*size,.08*size,.92*size],.074*size,bark);
    bar([.13*size,0,.75*size],[.43*size,-.12*size,1.08*size],.057*size,bark);
  } else {
    for (const a of [0,2.1,4.3]) {
      const x = Math.cos(a) * size;
      const y = Math.sin(a) * size;
      bar([0,0,-.10],[x*.44,y*.44,size*.34],.067*size,foliage);
      round(x*.43,y*.43,size*.27,size*.52,.10*size,.02,4,foliage);
    }
  }
}
