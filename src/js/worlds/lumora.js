import { cross, distance, frameAt, local, random, scale, tangent, TAU, unit } from '../math.js';
import { beam, box, cream, hull, lens, outward, tier } from '../geometry/mesh.js';
import { groundRadius, shadow, surface, trailDistance } from './terrain.js';
import { lumoraDirection as direction, lumoraHomes, lumoraPond, lumoraSites } from './lumora-layout.js';

const stone = [.91,.74,.51];
const wood = [.53,.32,.23];
const teal = [.22,.54,.50];
const water = [.22,.78,.77];
const flower = [.98,.56,.61];
const gold = [.98,.78,.35];
const roofs = [[.82,.36,.28], [.73,.48,.23], [.23,.55,.67]];
const walls = [[.99,.86,.63], [.97,.77,.57], [.93,.90,.72]];

function placeSolid(scene, n, halfWidth, halfLength, toward) {
  const origin = surface(n, scene);
  let axes = frameAt(n);
  if (toward) {
    const back = scale(unit(tangent(toward,n)), -1);
    axes = [cross(back,n), back, n];
  }
  scene.obstacles.push({ n, footprint: [...axes.slice(0,2), halfWidth, halfLength] });
  shadow(scene.shadows, n, halfWidth*1.54, halfLength*1.54, .26, [.16,-.16], scene);
  return [origin, axes];
}

function house(scene, { at, facing, size: s, style, zulu }) {
  const [o, axes] = placeSolid(scene, direction(at), s*.69, s*.63, direction(facing));
  const { mesh } = scene;
  const p = (x,y,z) => local(o,axes,x*s,y*s,z*s);
  const part = (x,y,z,w,l,h,color) => box(mesh,o,axes,x*s,y*s,z*s,w*s,l*s,h*s,color);
  part(0,0,.04,1.43,1.28,.33,stone);
  part(0,0,.55,1.25,1.13,1.02,walls[style]);
  part(0,0,.91,1.32,1.21,.13,wood);
  const peak = style === 1 ? .49 : .71;
  const section = [[-.78,-.12],[-.53,peak*.64],[0,peak],[.53,peak*.64],[.78,-.12]];
  const roof = [-.71,.71].flatMap(y => section.map(([x,z]) => scale([x,y,z],s)));
  hull(mesh,p(0,0,1.02),axes,roof,
    [[0,1,2,3,4],[5,6,7,8,9],[0,4,9,5],[0,1,6,5],[1,2,7,6],[2,3,8,7],[3,4,9,8]], roofs[style]);
  lens(mesh,p(0,-.575,.41),axes,s*.42,s*.10,s*.64,teal);
  for (const side of [-1,1]) {
    part(side*.42,-.581,.59,.26,.07,.29,cream);
    part(side*.42,-.63,.60,.18,.04,.20,[.36,.67,.65]);
    part(side*.42,-.66,.42,.29,.18,.10,wood);
    tier(mesh,p(side*.42,-.69,.47),axes,0,s*.15,s*.09,s*.025,5,side > 0 ? gold : flower);
  }
  for (const side of [-1,1]) {
    part(side*.63,.10,.58,.075,.35,.32,cream);
    part(side*.68,.10,.60,.035,.25,.22,teal);
    part(side*.70,.10,.61,.04,.034,.22,walls[style]);
  }
  part(.12,-.636,.39,.054,.039,.06,gold);
  part(.44,.31,1.44,.22,.22,.54,walls[style]);
  part(.44,.31,1.70,.28,.27,.10,roofs[style]);
  if (zulu) {
    const badge = p(0,-.74,1.27);
    const points = Array.from({length: 10}, (_,i) => {
      const angle = i * TAU / 10;
      const reach = (i % 2 ? .074 : .15) * s;
      return [Math.sin(angle)*reach,-.03,Math.cos(angle)*reach];
    });
    for (let i=0; i<points.length; i++) {
      outward(mesh,badge,local(badge,axes,...points[i]),local(badge,axes,...points[(i+1)%10]),o,gold,1,.4);
    }
  }
}

function surfacePatch(scene, n, rings, colors) {
  const axes = frameAt(n);
  const { radius } = scene.spec;
  const center = scale(n, radius);
  const sectors = 32;
  const point = (r,i) => {
    const angle = i * TAU / sectors;
    const ray = unit(local(center,axes,r*Math.cos(angle),r*Math.sin(angle),0));
    return scale(ray,groundRadius(ray,scene)+.025);
  };
  for (let j=1; j<rings.length; j++) {
    for (let i=0; i<sectors; i++) {
      const [inner,outer] = rings.slice(j-1,j+1);
      const color = colors[j-1];
      const a = point(inner,i), b = point(outer,i), c = point(outer,i+1);
      outward(scene.mesh,a,b,c,[0,0,0],color);
      if (inner) outward(scene.mesh,a,c,point(inner,i+1),[0,0,0],color);
    }
  }
}

function arrivalAndPlaza(scene) {
  const pad = scene.landing;
  surfacePatch(scene,pad,[0,.9,1.8,2.25,2.41,2.57,2.76],[teal,teal,teal,cream,teal,stone]);
  const padOrigin = surface(pad,scene);
  const padAxes = frameAt(pad);
  for (const x of [-.56,.56]) box(scene.mesh,padOrigin,padAxes,x,0,.037,.16,1.66,.027,cream,.30);
  box(scene.mesh,padOrigin,padAxes,0,0,.037,1.09,.16,.027,cream,.30);
  for (const side of [-1,1]) {
    box(scene.mesh,padOrigin,padAxes,1.85*side,0,.037,.16,.33,.027,gold,.32);
  }
  const n = direction(lumoraSites.plaza);
  surfacePatch(scene,n,[0,1,1.98,2.19,2.39,2.65],
    [stone,stone,[.83,.53,.34],cream,stone]);
  const o = surface(n,scene);
  const axes = frameAt(n);
  scene.obstacles.push({ n, size: .92 });
  const { mesh } = scene;
  tier(mesh,o,axes,-.07,.22,.93,.86,12,stone);
  tier(mesh,o,axes,.22,.33,.86,.85,12,cream);
  tier(mesh,o,axes,.33,.345,.70,.70,12,water);
  tier(mesh,o,axes,.30,.77,.24,.31,8,stone);
  tier(mesh,o,axes,.75,.89,.44,.33,8,cream);
  tier(mesh,o,axes,.89,.91,.31,.31,8,water);
  for (const side of [-1,1]) {
    const at = direction([side*2.53,5.87]);
    const [seat, frame] = placeSolid(scene,at,.58,.22,n);
    box(mesh,seat,frame,0,0,.27,1.18,.43,.10,wood);
    for (const x of [-.44,.44]) box(mesh,seat,frame,x,0,.11,.13,.31,.29,stone);
  }
}

function greenhouse(scene) {
  const n = scene.landmark;
  const [o, axes] = placeSolid(scene,n,2.55,2.16,direction([18.5,5.4]));
  const { mesh } = scene;
  const sectors = 10;
  const levels = [[1,.45],[.98,1.26],[.79,2.28],[.45,2.97],[.16,3.25]];
  const p = ([r,z],i) => {
    const angle = (i+.5) * TAU / sectors;
    return local(o,axes,Math.sin(angle)*2.55*r,Math.cos(angle)*2.12*r,z);
  };
  box(mesh,o,axes,0,0,.07,5.16,4.37,.37,stone);
  for (let j=1; j<levels.length; j++) {
    for (let i=0; i<sectors; i++) {
      const a = p(levels[j-1],i), b = p(levels[j-1],i+1);
      const c = p(levels[j],i+1), d = p(levels[j],i);
      const glass = (i+j)%3 ? [.35,.75,.69] : [.53,.85,.73];
      outward(mesh,a,b,c,o,glass,1,.30);
      outward(mesh,a,c,d,o,glass,1,.30);
      beam(mesh,a,d,.075,cream);
      beam(mesh,c,d,.075,cream);
      if (j === 1) beam(mesh,a,b,.10,cream);
    }
  }
  tier(mesh,o,axes,3.22,3.42,.46,.32,10,cream);
  tier(mesh,o,axes,3.41,3.70,.24,.025,8,gold);
  box(mesh,o,axes,0,-2.06,.97,1.03,.34,1.58,cream);
  lens(mesh,local(o,axes,0,-2.26,.91),axes,.75,.15,1.20,teal);
  box(mesh,o,axes,0,-2.26,.12,1.29,.48,.20,stone);
}

function pond(scene) {
  const { n, a, b } = scene.feature;
  const { radius } = scene.spec;
  const { width, length, waterLevel } = lumoraPond;
  const { mesh } = scene;
  const base = scale(n,radius);
  const ray = (x,y) => unit(local(base,[a,b,n],x,y,0));
  const point = (x,y,z = waterLevel) => scale(ray(x,y),radius+z);
  // The water stays inside the basin. The higher banks and causeway occlude its edges.
  const rings = 9, sectors = 28;
  const ringPoint = (ring,index) => {
    const angle = index * TAU / sectors;
    const reach = ring / rings * .96;
    return point(width * reach * Math.cos(angle),length * reach * Math.sin(angle));
  };
  for (let ring=1; ring<=rings; ring++) {
    for (let i=0; i<sectors; i++) {
      const a = ringPoint(ring-1,i), b = ringPoint(ring,i), c = ringPoint(ring,i+1);
      const tint = scale(water,.98 + .04*Math.cos(ring*.65+i*.44));
      outward(mesh,a,b,c,[0,0,0],tint,1,.42);
      if (ring > 1) outward(mesh,a,c,ringPoint(ring-1,i+1),[0,0,0],tint,1,.42);
    }
  }
  for (const [x,y,w] of [[-2.8,-2.8,1.08],[.8,-2.9,1.4],[2.4,-2.1,.78],
    [-2.4,2.6,.92],[.6,2.7,1.23],[2.8,1.9,.76]]) {
    outward(mesh,point(x-w/2,y,waterLevel+.022),point(x+w/2,y,waterLevel+.022),
      point(x+w*.26,y+.10,waterLevel+.022),[0,0,0],[.65,.94,.85],1,.75);
  }
  for (const side of [-1,1]) {
    let previous;
    for (const x of [-4.8,-2.4,0,2.4,4.8]) {
      const post = ray(x,side*.73);
      const o = surface(post,scene);
      const frame = frameAt(post);
      scene.obstacles.push({n: post, size: .095});
      box(mesh,o,frame,0,0,.29,.17,.17,.68,wood);
      box(mesh,o,frame,0,0,.63,.22,.21,.10,cream);
      const top = local(o,frame,0,0,.49);
      if (previous) beam(mesh,previous,top,.085,wood);
      previous = top;
    }
  }
}

function tree(scene, n, size, variant) {
  const o = surface(n,scene);
  const axes = frameAt(n);
  const { mesh } = scene;
  const bright = [[.50,.74,.27],[.26,.63,.37],[.91,.56,.60]][variant];
  const shade = scale(bright,.78);
  scene.obstacles.push({n, size: size*.23});
  shadow(scene.shadows,n,size*.59,size*.45,.20,[.12,-.16],scene);
  tier(mesh,o,axes,-.17,size*.78,size*.14,size*.085,5,wood,size*.10);
  tier(mesh,o,axes,size*.50,size*.88,size*.27,size*.54,7,shade);
  tier(mesh,o,axes,size*.88,size*1.37,size*.54,size*.36,7,bright,size*.15);
  tier(mesh,local(o,axes,size*.075,0,0),axes,size*1.37,size*(variant === 1 ? 1.96 : 1.63),
    size*.36,size*.065,7,scale(bright,1.05),size*.20);
}

function meadow(scene, n, size, tint) {
  const o = surface(n,scene);
  const axes = frameAt(n);
  const { mesh } = scene;
  tier(mesh,o,axes,-.12,size*.34,size*.60,size*.35,5,[.33,.58,.24]);
  for (const [x,y,z] of [[-.26,.09,.42],[.24,.17,.36],[.04,-.28,.38]]) {
    tier(mesh,local(o,axes,x*size,y*size,z*size),axes,-.13*size,.15*size,
      .15*size,.08*size,5,tint);
  }
}

function gardens(scene) {
  const { mesh } = scene;
  const crops = [[.50,.79,.35],[.75,.52,.73],[.96,.69,.34]];
  for (const [x,y] of [[8.2,10.15],[10.2,11.0],[12.45,12.5],[14.65,13.9]]) {
    for (let column=-1; column<=1; column++) {
      for (let row=-2; row<=2; row++) {
        const n = direction([x+column*.47,y+row*.47]);
        const o = surface(n,scene);
        const axes = frameAt(n);
        box(mesh,o,axes,0,0,-.038,.49,.50,.17,wood);
        tier(mesh,o,axes,.02,.25,.13,.21,5,crops[column+1]);
        tier(mesh,o,axes,.25,.40,.21,.05,5,crops[column+1]);
      }
    }
  }
  for (const [x,y] of [[-8.4,10.2],[-8.5,10.8],[-8.6,11.4],[-2.45,-.3],
    [-2.16,.06],[1.2,1.5],[1.5,2],[2.64,5.1],[2.75,5.7],[-3.04,3.86],
    [16.8,6.96],[16.6,7.53],[20.4,8.8],[20.4,9.34]]) {
    meadow(scene,direction([x,y]),.56,(x+y)%2 > 1 ? flower : gold);
  }
}

export function decorateLumora(scene) {
  arrivalAndPlaza(scene);
  for (const entry of lumoraHomes) house(scene,entry);
  greenhouse(scene);
  pond(scene);
  gardens(scene);
  const rng = random(scene.spec.seed+743);
  const nearby = [
    [-7.7,2.7],[-8.8,4.1],[-10,3.2],[-11.8,1.4],[-13.6,1.5],[-14.6,2.9],[-14.2,6.5],
    [-13.1,7.8],[-11.65,8.6],[-9.1,12.9],[-6.5,13.2],[-1.7,11.9],[-2.7,3.2],
    [2.7,-1],[-6.4,-3.5],[5.1,1.1],[6.6,-.6],[11.8,-.84],[14.9,1.5],
    [-5,-6.4],[-3.1,-7.6],[-5.8,-9.2],[.8,-5.8],[3.6,-4.2],[5.2,-6.5],
    [6.6,-8.3],[9.3,-8.8],[11.5,-6.7],[14.8,-6],[15.8,-7.3],
    [17.2,1.8],[18.25,3],[21.1,5.6],[22.4,8.3],[14.1,8.55],[8.1,8.5]
  ];
  for (const [i, at] of nearby.entries()) {
    const n = direction(at);
    tree(scene,n,.94+rng()*.74,i%3);
    const [x,y] = at;
    meadow(scene,direction([x+.67,y-.86]),.57,i%2 ? flower : gold);
  }
  // Loose stands across the far side give the scenic trail a distinct rhythm.
  for (let i=0; i<136; i++) {
    const z = rng()*2-1;
    const angle = rng()*TAU;
    const ring = Math.sqrt(1-z*z);
    const n = [ring*Math.cos(angle),ring*Math.sin(angle),z];
    if (distance(n,direction([2,5]),scene.spec.radius) < 21 || trailDistance(n,scene) < 1.48) continue;
    if (scene.loot.some(item => distance(item.n,n,scene.spec.radius) < 1.1)) continue;
    const size = .55+rng()*.83;
    tree(scene,n,size,Math.floor(rng()*3));
    const companion = unit(local(surface(n,scene),frameAt(n),size*1.18,-size*.77,0));
    meadow(scene,companion,size*.42,i%2 ? gold : flower);
  }
}
