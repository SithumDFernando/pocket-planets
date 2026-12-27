import { add, cross, frameAt, local, scale, sub, tangent, unit } from '../math.js';
import { beam, box, hull, pointed, tier } from './mesh.js';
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
  const site = atSite(scene, n, facing, 1.30);
  const { block, point } = site;
  const width = style % 3 === 0 ? 2.24 : 1.94;
  const height = style % 3 === 0 ? 1.83 : 1.55;
  const depth = style % 5 === 2 ? 1.82 : 1.60;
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
  if (style % 4 === 0) {
    block(width*.31,.41,height+.25,.23,.25,.69,stone);
    block(width*.31,.41,height+.62,.30,.30,.11,iron);
  }
  if (style % 4 === 1) {
    block(-width*.38,front-.56,.55,.48,.11,.44,iron);
    block(-width*.38,front-.63,.55,.30,.034,.19,trim);
  }
  lightPool(scene, unit(point(0,front-.58,0)), 1.1);
}

export function garage(scene, n, facing) {
  const site = atSite(scene,n,facing,1.30);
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
  const site = atSite(scene,n,facing,1.30);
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
  const site = atSite(scene,n,facing,1.30);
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
    if (size > 1.15) {
      bar([-.10*size,.05*size,.68*size],[-.23*size,.30*size,1.16*size],.067*size,bark);
      round(-.34*size,.08*size,.83*size,1.03*size,.035*size,.12*size,5,[.61,.41,.29]);
      round(.42*size,-.12*size,1.01*size,1.17*size,.080*size,.021*size,5,foliage);
    }
  } else {
    for (const a of [0,2.1,4.3]) {
      const x = Math.cos(a) * size;
      const y = Math.sin(a) * size;
      bar([0,0,-.10],[x*.44,y*.44,size*.34],.067*size,foliage);
      round(x*.43,y*.43,size*.27,size*.52,.10*size,.02,4,foliage);
    }
  }
}

export function bench(scene, n, facing) {
  const site = atSite(scene,n,facing);
  site.footprint(1.25,.43);
  for (const x of [-.47,.47]) site.block(x,0,.13,.10,.36,.35,iron);
  site.block(0,0,.31,1.27,.39,.11,trim);
  site.block(0,.18,.52,1.27,.085,.16,cedar);
}

export function waterTower(scene, n, facing) {
  const site = atSite(scene,n,facing);
  const { block, bar, round } = site;
  site.footprint(2.22,2.22);
  for (const x of [-.86,.86]) {
    for (const y of [-.86,.86]) {
      bar([x*1.2,y*1.2,-.12],[x,y,3.20],.14,cedar);
      block(x*1.2,y*1.2,.045,.33,.33,.24,stone);
    }
    bar([x,-.9,2.68],[x,.99,.39],.092,trim);
  }
  block(0,0,3.10,2.09,2.10,.24,cedar);
  round(0,0,3.19,4.33,1.13,1.08,10,zinc);
  round(0,0,4.33,4.68,1.17,.28,10,rust);
  for (const z of [3.30,4.18]) round(0,0,z,z+.075,1.16,1.16,10,iron);
  bar([.73,-.99,3.25],[.73,-.99,.46],.10,iron);
  for (const z of [.65,1.16,1.67,2.18,2.69]) block(.94,-1.0,z,.40,.075,.05,trim);
  block(-.78,-.95,2.42,.20,.17,.16,amber,.77);
}

export function suppliesStall(scene, n, facing, layout = 0) {
  const site = atSite(scene,n,facing);
  const { block, bar } = site;
  site.footprint(1.95,1.12);
  const cloth = [[trim,rust],[[.46,.62,.60],coal],[[.75,.57,.40],cedar]][layout];
  for (const x of [-.86,.86]) {
    for (const y of [-.46,.5]) bar([x,y,-.10],[x,y,y<0 ? 1.55 : 1.83],.085,cedar);
  }
  for (const [i,x] of [-.79,-.47,-.15,.17,.49,.81].entries()) {
    hull(site.mesh,site.point(x,0,1.68),site.axes,
      [[-.16,-.69,-.17],[.16,-.69,-.17],[.16,.65,.19],[-.16,.65,.19]],
      [[0,1,2,3],[3,2,1,0]],cloth[i%2]);
    block(x,-.69,1.48,.322,.045,.14,cloth[i%2]);
  }
  block(0,.01,.66,1.91,.64,.15,cedar);
  block(0,.05,.37,1.66,.51,.55,cedar);
  block(-.47,.04,.82,.48,.36,.19,trim);
  block(.49,.08,.82,.37,.31,.18,zinc);
}

export function repairTent(scene, n, facing) {
  const site = atSite(scene,n,facing);
  const { block, bar } = site;
  site.footprint(1.78,1.68);
  block(0,.03,-.04,1.81,1.68,.20,cedar);
  gable(site,0,0,.07,1.84,1.67,1.11,[.55,.49,.38]);
  bar([-.84,-.86,.045],[0,-.86,1.46],.065,trim);
  bar([.84,-.86,.045],[0,-.86,1.46],.065,trim);
  block(0,-.84,.33,.38,.047,.64,coal);
}

export function workbench(scene, n, facing, equipment) {
  const site = atSite(scene,n,facing);
  const { block, bar, round } = site;
  site.footprint(1.56,.71);
  for (const x of [-.67,.67]) block(x,0,.31,.16,.60,.77,cedar);
  block(0,0,.69,1.62,.72,.11,trim);
  if (equipment) {
    // Closed toolbox, wrench and driver on the bench. The scanner sits on its rack.
    block(-.49,-.03,.86,.49,.32,.22,rust);
    block(-.49,-.03,1.00,.20,.10,.07,iron);
    bar([-.10,-.10,.77],[.26,.14,.77],.063,zinc);
    block(.27,.15,.78,.14,.093,.073,zinc);
    bar([.23,-.21,.77],[.55,-.12,.77],.047,iron);
    block(.48,-.14,.77,.18,.08,.08,amber);
    block(0,.31,.99,1.48,.085,.51,cedar);
    block(.50,.23,1.01,.33,.12,.24,iron);
    block(.50,.155,1.04,.21,.035,.13,[.38,.76,.68],.44);
    for (const x of [-.53,-.33,-.12]) block(x,.24,1.02,.06,.12,.30,zinc);
  } else {
    round(.49,0,.74,.92,.12,.12,6,iron);
    block(-.31,.02,.80,.66,.44,.12,zinc);
  }
}

export function shopEquipment(scene, n, facing) {
  const site = atSite(scene,n,facing);
  site.footprint(1.11,.57);
  site.block(-.29,0,.16,.54,.51,.46,coal);
  site.block(-.29,0,.33,.55,.53,.10,amber);
  for (const x of [-.45,-.12]) site.block(x,-.02,.41,.073,.07,.085,zinc);
  site.round(.35,0,-.05,.06,.27,.27,8,cedar);
  site.round(.35,0,.06,.39,.19,.19,8,iron);
  site.round(.35,0,.39,.46,.26,.26,8,cedar);
}

export function generator(scene, n, facing) {
  const site = atSite(scene,n,facing);
  const { block, bar, round } = site;
  site.footprint(2.4,1.64);
  block(0,0,-.04,2.49,1.71,.23,stone);
  block(0,0,.48,2.22,1.46,.88,iron);
  round(-.55,.05,.85,1.65,.49,.49,8,rust);
  round(-.55,.05,1.65,1.80,.46,.30,8,zinc);
  bar([-.5,.05,1.76],[.49,.05,1.76],.18,rust);
  bar([.49,.05,1.76],[.49,.05,1.21],.18,rust);
  block(.49,.06,1.01,.66,.77,.37,zinc);
  block(.41,-.75,.60,1.03,.12,.49,coal);
  for (const x of [.13,.34,.55,.76]) block(x,-.82,.62,.11,.033,.10,rust);
  block(.40,-.82,.77,.25,.034,.055,[.32,.70,.62],.62);
  for (const x of [-.94,-.73,-.52,-.31]) block(x,-.75,.51,.062,.07,.48,zinc);
}

export function antennaTower(scene, n, facing) {
  const site = atSite(scene,n,facing);
  const { block, bar } = site;
  site.footprint(1.91,1.65);
  block(0,0,-.05,1.83,1.62,.24,stone);
  for (const x of [-.74,.74]) {
    bar([x,0,.05],[x*.47,0,3.0],.13,iron);
    bar([x,.50,.03],[x*.45,0,2.7],.093,rust);
    bar([x,0,.17],[-x*.65,0,2.02],.087,zinc);
  }
  bar([0,0,2.70],[0,0,4.02],.24,rust);
  const ring = [[0,.43,3.63]];
  for (let i=0; i<8; i++) {
    const angle = i * Math.PI / 4;
    ring.push([Math.cos(angle)*1.24,-.24 + Math.sin(angle)*.47,3.79 + Math.sin(angle)*.99]);
  }
  const segments = ring.slice(1).map((_,i) => [0,i+1,(i+1)%8+1]);
  hull(site.mesh,site.point(0,0,3.57),site.axes,
    ring.map(([x,y,z]) => [x,y,z-3.57]),segments.concat(segments.map(([a,b,c]) => [a,c,b])),zinc);
  bar([0,.43,3.63],[0,-.70,3.96],.10,iron);
  block(0,-.77,3.98,.17,.21,.17,amber,.85);
  block(.61,-.52,.49,.57,.37,.71,iron);
  block(.60,-.715,.61,.35,.035,.21,[.36,.72,.65],.61);
}

export function salvageCrane(scene, n, facing) {
  const site = atSite(scene,n,facing);
  const { block, bar, round } = site;
  site.footprint(1.65,1.7);
  block(0,0,-.06,1.8,1.84,.29,stone);
  round(0,0,.05,.55,.77,.68,8,iron);
  for (const x of [-.23,.23]) {
    bar([x,.16,.47],[x,.16,3.69],.18,rust);
    bar([x,.79,3.63],[x,-2.49,3.63],.15,trim);
    bar([x,.72,4.02],[x,-2.37,4.02],.11,rust);
    bar([x,.65,3.65],[x,-.72,4.02],.068,rust);
    bar([x,-.72,4.02],[x,-2.35,3.65],.068,rust);
  }
  block(0,.62,3.58,.86,.69,.40,coal);
  block(0,-1.86,3.55,.55,.32,.24,iron);
  bar([0,-1.86,3.51],[0,-1.86,1.65],.051,iron);
  bar([0,-1.86,1.65],[.24,-1.86,1.48],.084,zinc);
  bar([.24,-1.86,1.48],[.28,-1.86,1.67],.084,zinc);
  block(.36,-.29,1.23,.42,.39,.59,iron);
  block(.36,-.50,1.35,.25,.036,.18,amber,.51);
}

export function brokenSpacecraft(scene, n, facing) {
  const site = atSite(scene,n,facing);
  const { block, bar, round } = site;
  site.footprint(2.55,4.37);
  const crossSection = [[-1.02,.28],[-1.21,.69],[-.64,1.30],[.49,1.32],[1.12,.79],[.96,.25]];
  const points = crossSection.map(([x,z]) => [x,-1.93,z])
    .concat(crossSection.map(([x,z],i) => [x*1.09,1.46 + (i%2 ? .18 : -.18),z*1.23]));
  hull(site.mesh,site.origin,site.axes,points,[
    [0,1,2,3,4,5], [0,1,7,6], [1,2,8,7], [3,4,10,9], [4,5,11,10], [5,0,6,11]
  ],[.51,.51,.47]);
  hull(site.mesh,site.origin,site.axes,[
    [-.66,-1.92,.96],[.62,-1.92,.95],[.72,-.65,1.36],[-.65,-.58,1.39]
  ],[[0,1,2,3]],iron,.13);
  for (const x of [-.79,.66]) {
    bar([x,-.55,1.03],[x*.95,1.62,.85],.14,zinc);
    round(x,1.81,-.13,.44,.34,.39,7,iron);
  }
  hull(site.mesh,site.origin,site.axes,[
    [-1,-.6,.60],[-2.88,1.13,.14],[-2.13,1.86,.10],[-.88,1.30,.61],
    [-1,-.6,.48],[-2.88,1.13,.02],[-2.13,1.86,-.04],[-.88,1.30,.49]
  ],[[0,1,2,3],[1,5,6,2],[0,4,5,1],[2,6,7,3]],rust);
  site.footprint(1.29,1.42,-1.88,1.13);
  block(.16,.36,.54,.63,1.15,.52,coal);
}

export function residentBlockout(scene, n, facing, variant) {
  const site = atSite(scene,n,facing);
  const { block, bar, round } = site;
  const size = [1.04,.95,1.12,.87][variant];
  const coat = [[.61,.36,.26],[.31,.54,.52],[.59,.52,.36],[.49,.38,.57]][variant];
  const skin = [[.51,.68,.61],[.68,.56,.43],[.50,.60,.63],[.67,.58,.40]][variant];
  for (const x of [-.11,.11]) {
    block(x,-.045,.09*size,.16,.26,.23*size,coal);
    bar([x,0,.14],[x*.75,0,.49*size],.13,coat);
    bar([x*1.85,0,.43*size],[x*1.56,0,.72*size],.11,coat);
  }
  round(0,0,.34*size,.77*size,.18,.21,6,coat);
  round(0,0,.73*size,1.13*size,.21,.15,7,skin);
  block(0,-.18,1.00*size,.23,.08,.09,iron);
  if (variant%2 === 0) {
    round(0,0,1.07*size,1.12*size,.29,.27,7,cedar);
    round(0,0,1.12*size,1.24*size,.19,.14,7,coat);
  } else {
    block(0,.17,.65*size,.25,.18,.36,trim);
  }
  shadow(scene.shadows,n,.30,.29,.43,[.03,0],scene);
}

export function supplyCrate(scene, n, facing, stacked = false) {
  const site = atSite(scene,n,facing);
  site.footprint(.85,.64);
  site.block(0,0,.23,.85,.64,.54,cedar);
  for (const x of [-.32,.32]) site.block(x,0,.23,.071,.66,.55,trim);
  if (stacked) {
    site.block(-.07,.04,.66,.64,.49,.36,[.46,.51,.45]);
    site.block(-.07,-.21,.66,.30,.025,.11,iron);
  }
}

export function tireStack(scene, n, count = 2) {
  const site = atSite(scene,n);
  const rings = Array.from({length:10},(_,i) => i);
  for (let level=0; level<count; level++) {
    const points = [];
    for (const [r,z] of [[.43,0],[.46,.14],[.32,.20],[.22,.16]]) {
      for (const i of rings) {
        const a = i * Math.PI / 5;
        points.push([r*Math.cos(a),r*Math.sin(a),z+level*.175-.016]);
      }
    }
    const faces = [];
    for (let ring=0; ring<3; ring++) {
      for (const i of rings) {
        const a = ring*10+i, b = ring*10+(i+1)%10;
        faces.push([a,b,b+10,a+10]);
      }
    }
    hull(site.mesh,site.origin,site.axes,points,faces,coal);
  }
  site.footprint(.82,.82);
}

export function serviceIsland(scene, n, facing) {
  const site = atSite(scene,n,facing);
  const { block, bar } = site;
  site.footprint(2.38,1.24);
  block(0,0,.02,2.4,1.27,.20,stone);
  for (const [i,x] of [-.64,.57].entries()) {
    block(x,.10,.54,.46,.43,1.10,i ? rust : iron);
    block(x,-.14,.80,.30,.063,.30,coal);
    block(x,-.177,.83,.23,.027,.14,[.52,.58,.47]);
    block(x,.11,1.16,.57,.51,.17,trim);
    bar([x+.23,.13,.82],[x+.38,-.02,.33],.065,coal);
    bar([x+.38,-.02,.33],[x+.30,-.21,.22],.065,coal);
    bar([x+.30,-.21,.22],[x+.25,-.25,.64],.065,coal);
  }
  bar([-1.17,.48,.06],[-1.17,.48,2.37],.11,iron);
  block(-.74,.48,2.12,.86,.095,.32,rust);
  block(-.74,.42,2.12,.59,.026,.085,trim);
}

export function roadsideSign(scene, n, facing, style) {
  const site = atSite(scene,n,facing);
  site.footprint(.15,.15);
  site.block(0,0,.55,.11,.14,1.19,cedar);
  site.block(.12,-.03,1.06,.81,.115,.25,style ? iron : rust);
  site.block(.11,-.098,1.09,.48,.025,.055,trim,.16);
  site.block(-.22,-.10,1.07,.08,.027,.12,amber,.38);
}

export function dryTree(scene, n, facing, size) {
  const site = atSite(scene,n,facing,size);
  const { bar } = site;
  const trunk = [.38,.30,.26];
  scene.obstacles.push({n,size:.20*size});
  shadow(scene.shadows,n,.66*size,.52*size,.30,[.18,-.10],scene);
  bar([-.02,0,-.19],[.12,.15,1.66],.17,trunk);
  bar([.11,.07,.94],[-.48,.24,1.75],.100,trunk);
  bar([.12,.13,1.3],[.65,.04,1.86],.082,trunk);
  bar([.10,.13,1.44],[.03,.36,2.13],.073,trunk);
  const leaves = [[.58,.44,.32],[.53,.50,.35],[.65,.48,.31]];
  for (const [i,[x,y,z,r]] of [[-.52,.16,1.76,.37],[.63,.04,1.89,.29],[.03,.36,2.13,.34]].entries()) {
    pointed(site.mesh,site.point(x,y,z),site.axes,r*size,-.12*size,.24*size,leaves[i],.07,5,.07*size);
  }
}

export function yardTrough(scene, n, facing) {
  const site = atSite(scene,n,facing);
  const { block, bar } = site;
  site.footprint(1.50,.75);
  block(0,0,.04,1.52,.79,.25,stone);
  block(0,0,.23,1.41,.69,.18,iron);
  for (const x of [-.69,.69]) block(x,0,.36,.11,.72,.22,stone);
  for (const y of [-.34,.34]) block(0,y,.36,1.46,.103,.22,stone);
  block(0,0,.336,1.27,.54,.035,[.31,.40,.38],.37);
  bar([.56,.46,.10],[.56,.46,.81],.13,rust);
  bar([.56,.46,.81],[.56,.16,.81],.086,zinc);
  block(.56,.15,.76,.098,.091,.098,iron);
}

export function timberGate(scene, n, facing) {
  const site = atSite(scene,n,facing);
  const { block } = site;
  for (const x of [-2.34,2.34]) {
    site.footprint(.52,.52,x,0);
    block(x,0,-.13,.56,.59,.65,stone);
    block(x,0,1.43,.31,.34,3.35,cedar);
    block(x,-.24,2.13,.24,.19,.32,amber,.88);
    block(x,-.237,2.34,.33,.25,.09,iron);
  }
  block(0,0,2.97,5.10,.31,.28,cedar);
  block(0,-.194,2.83,1.48,.14,.43,iron);
  for (const x of [-.48,0,.48]) block(x,-.28,2.83,.27,.036,.091,trim);
}

export function tankBattery(scene, n, facing) {
  const site = atSite(scene,n,facing);
  const { block, bar, round } = site;
  site.footprint(3.16,1.58);
  block(0,0,-.16,3.22,1.64,.66,stone);
  for (const [x,height] of [[-.82,2.78],[.81,2.18]]) {
    round(x,0,-.03,height,.70,.70,10,rust);
    round(x,0,height,height+.37,.70,.35,10,zinc);
    round(x,0,.25,.39,.73,.73,10,iron);
    round(x,0,height-.32,height-.19,.74,.74,10,iron);
    bar([x,-.68,.43],[x,-1.08,.43],.17,zinc);
    bar([x,-1.08,.43],[x,-1.08,.78],.17,zinc);
  }
  bar([-.82,.13,3.17],[.81,.13,3.17],.20,rust);
  bar([.81,.13,3.17],[.81,.13,2.49],.20,rust);
}

export function pipeBridge(scene, n, facing) {
  const site = atSite(scene,n,facing);
  const { block, bar } = site;
  for (const x of [-2.53,2.53]) {
    site.footprint(.64,.68,x,0);
    block(x,0,-.16,.65,.72,.75,stone);
    block(x,0,1.60,.27,.28,3.67,iron);
    block(x,-.21,1.30,.26,.12,.41,rust);
    bar([x,.06,2.56],[x*.76,.06,3.35],.14,iron);
  }
  block(0,0,3.47,5.4,.50,.19,iron);
  for (const [y,z,width] of [[-.17,3.78,.36],[.24,3.70,.22]]) {
    bar([-2.85,y,z],[2.9,y,z],width,rust);
    bar([-2.86,y,z],[-2.86,y,2.20],width,rust);
    for (const x of [-2.47,0,2.48]) block(x,y,z,.16,width+.048,width+.048,zinc);
  }
}

export function retainingWall(scene, a, b, tint) {
  const midpoint = unit(add(a,b));
  const site = atSite(scene,midpoint,b);
  const span = Math.hypot(...sub(surface(a,scene),surface(b,scene)));
  site.footprint(.66,span);
  site.block(0,0,-.13,.71,span,.72,stone);
  site.block(0,0,.27,.62,span,.46,tint);
  site.block(.046,-.06,.60,.56,span*.96,.24,tint);
  site.block(-.025,.04,.78,.58,span*.91,.15,stone);
}

export function salvageEngine(scene, n, facing) {
  const site = atSite(scene,n,facing);
  site.footprint(1.25,2.25);
  const points = [];
  const angles = Array.from({ length: 8 }, (_, i) => i * Math.PI/4);
  for (const [y,r,z] of [[-1.09,.53,.38],[-.76,.62,.38],[.77,.56,.49],[1.11,.47,.54]]) {
    points.push(...angles.map(angle=>[r*Math.cos(angle),y,z+r*Math.sin(angle)]));
  }
  for (let band=0; band<3; band++) {
    const faces = angles.map((_,i) => {
      const a=band*8+i, b=band*8+(i+1)%8;
      return [a,b,b+8,a+8];
    });
    hull(site.mesh,site.origin,site.axes,points,faces,[iron,zinc,rust][band]);
  }
  hull(site.mesh,site.origin,site.axes,points,[angles.map((_,i)=>i)],coal);
  site.block(-.42,-.18,.21,.20,1.53,.52,rust);
  site.bar([.43,.51,.30],[.48,1.35,.60],.15,iron);
}
