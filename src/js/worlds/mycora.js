import { addMycoraMotes } from './mycora-motion.js?v=mycora-20261229a';
import { add, blend, cross, distance, frameAt, local, mix, random, scale, smooth, sub,
  tangent, TAU, unit, UP } from '../math.js?v=mycora-20261229a';
import { outward, pointed, triangle } from '../geometry/mesh.js?v=mycora-20261229a';
import { bark, blossom, fern, leaves, leafTints, limb, lobe, mushroom, stone, treeCrown } from '../geometry/mycora.js?v=mycora-20261229a';
import { azurePoint, bridge, elderArchApproach, highlandPoint, lake, meadowPoint, mycoraDirection, mycoraRadius, offsetFrom, pinkCaps,
  regions, regionWeights, sites, spring, tarn, watershedScale } from './mycora-layout.js?v=mycora-20261229a';
import { inletProfile, inletX } from './mycora-terrain.js?v=mycora-20261229a';
import { groundRadius, shadow, surface, trailDistance } from './terrain.js?v=mycora-20261229a';

const [, forest, , highlands, fungi, heart] = regions.map(region => region.n);
const glow = [1,.70,.36];
const water = [.14,.71,.72];
const foam = [.63,.94,.88];

const meters = (a,b) => distance(a,b,mycoraRadius);

const above = (scene,n,lift) => scale(n,groundRadius(n,scene)+lift);

function tree(scene,n,size,variant,ancient = false, compact = false) {
  const o = surface(n,scene), axes = frameAt(n), {mesh} = scene;
  const p = (x,y,z) => local(o,axes,x*size,y*size,z*size);
  limb(mesh,[p(0,0,-.17),p(-.09,.03,.27),p(-.025,.02,.67),p(.13,-.03,1.35)],
    [size*.29,size*.21,size*.16,size*.061],bark,7);
  treeCrown(mesh,o,axes,size,variant,ancient,compact);
  scene.obstacles.push({ n, size: size*.26 });
  shadow(scene.shadows,n,size*1.03,size*.77,ancient ? .49 : .39,[.20,-.26],scene);
  const count = ancient ? 8 : compact ? 3 : 5;
  for (let i=0; i<count; i++) {
    const angle = TAU*(i+.28)/count+variant*.86;
    const ray = (reach, twist) => offsetFrom(n,size*reach*Math.cos(angle+twist),size*reach*Math.sin(angle+twist));
    const root = [p(0,0,.37),above(scene,ray(.37,.15),size*.22),
      above(scene,ray(.66,-.13),size*.09),above(scene,ray(1.02,.025),-.024)];
    limb(mesh,root,[size*.16,size*.105,size*.061,size*.008],scale(bark,.93+(i%3)*.11));
    if (ancient && i%2 === 0) {
      const vein = root.slice(0,-1).map((point,j) => add(point,scale(unit(point),size*[.14,.10,.062][j])));
      limb(mesh,vein,[.031,.023,.009],glow,4,.83);
      const rise = p(.15*Math.cos(angle),.15*Math.sin(angle),.70);
      limb(mesh,[vein[0],rise,p(.17*Math.cos(angle)+.03,.12*Math.sin(angle),1.03)],
        [.029,.022,.006],glow,4,.84);
    }
  }
}

function arch(scene,n,heading,flower) {
  const across = unit(cross(unit(tangent(heading,n)),n));
  const along = cross(n,across);
  const nodes = [];
  for (let i=0; i<=8; i++) {
    const a = i*Math.PI/8;
    const w = Math.cos(a)*(flower ? 1.32 : 1.41);
    const ray = unit(local(scale(n,mycoraRadius),[across,along,n],w,.13*Math.sin(2*a),0));
    nodes.push(above(scene,ray,2.12*Math.sin(a)-.06));
    if (i === 0 || i === 8) scene.obstacles.push({n: ray,size: .20});
  }
  limb(scene.mesh,nodes,[.24,.205,.177,.143,.132,.152,.189,.23,.26],flower ? [.35,.45,.16] : bark,7);
  const vein = nodes.map(node => add(node,scale(along,.12)));
  limb(scene.mesh,vein,[.05,.074,.056,.052,.043,.047,.046,.058,.047],leafTints[1]);
  if (flower) {
    for (const [i,size,variant] of [[1,.39,2],[2,.37,1],[4,1.39,0],[5,.43,1],[7,.42,0]]) {
      const o = add(nodes[i],scale(n,.14));
      const normal = unit(add(n,scale(along,-.58)));
      blossom(scene.mesh,o,frameAt(normal),size,variant,false);
    }
  } else {
    for (const [i,v] of [[2,2],[4,1],[6,3]]) leaves(scene.mesh,nodes[i],frameAt(n),.64,v);
  }
}

function rock(scene,n,size,variant,solid = true) {
  const axes = frameAt(n), o = above(scene,n,size*.10);
  lobe(scene.mesh,o,axes,size*.59,size*.44,size*.52,scale(stone,.84+(variant%4)*.075),variant*.59,0,5);
  if (variant%3) {
    lobe(scene.mesh,local(o,axes,-size*.08,.02,size*.40),axes,size*.43,size*.33,size*.14,
      leafTints[variant%3],variant*.59,0,5);
  }
  if (solid) scene.obstacles.push({ n, size: size*.37 });
}

function radialWater(scene,pool,point,sides,rings) {
  const {width,length,level} = pool;
  const pos = (r,i,lift = 0) => {
    const angle = i*TAU/sides;
    const stretch = r/rings*(1+.05*Math.sin(3*angle)+.02*Math.cos(5*angle));
    return scale(point(width*stretch*Math.cos(angle),length*stretch*Math.sin(angle)),mycoraRadius+level+lift);
  };
  for (let r=1; r<=rings; r++) {
    for (let i=0; i<sides; i++) {
      const a=pos(r-1,i), b=pos(r,i), c=pos(r,i+1);
      const tint = blend([.09,.52,.60],water,smooth(.25,1.06,r/rings)*.83 + .10*Math.sin(r*2+i*3));
      outward(scene.mesh,a,b,c,[0,0,0],tint,1,.58);
      if (r>1) outward(scene.mesh,a,c,pos(r-1,i+1),[0,0,0],scale(tint,1.065),1,.58);
      if (r>1 && (i*7+r*5)%13 === 0) {
        const [a,b,c] = [pos(r-.48,i+.11,.013),pos(r-.48,i+.90,.013),pos(r-.38,i+.47,.013)];
        outward(scene.mesh,a,b,c,[0,0,0],blend(tint,foam,.53),1,.80);
      }
    }
  }
}

function ribbon(scene, stations) {
  const samples = stations.flatMap(([n,width,level],i) => {
    if (i === stations.length-1) return [[n,width,level]];
    const [end,nextWidth,nextLevel] = stations[i+1];
    const steps = Math.ceil(meters(n,end)/.115);
    return Array.from({ length: steps }, (_,j) => {
      const t = j/steps;
      return [unit(blend(n,end,t)),mix(width,nextWidth,t),
        Number.isFinite(level) && Number.isFinite(nextLevel) ? mix(level,nextLevel,t) : level];
    });
  });
  const rows = samples.map(([n,width,level],i) => {
    const along = tangent(sub(samples[Math.min(samples.length-1,i+1)][0],samples[Math.max(0,i-1)][0]),n);
    const across = unit(cross(along,n));
    return [-1,-.37,.34,1].map(band => {
      const ray = unit(add(scale(n,mycoraRadius),scale(across,width*band)));
      const height = level ?? groundRadius(ray,scene)-mycoraRadius+.034;
      return scale(ray,mycoraRadius+height);
    });
  });
  for (let i=1; i<rows.length; i++) {
    for (let j=0; j<3; j++) {
      const [a,b] = rows[i-1].slice(j,j+2), [d,c] = rows[i].slice(j,j+2);
      const tint = blend(water,foam,j === 1 ? .12 : .44+.14*Math.sin(i*4+j));
      // Use the downhill-facing side for the steeper parts of a cascade.
      triangle(scene.mesh,a,b,c,tint,1,.69);
      triangle(scene.mesh,a,c,d,tint,1,.69);
      triangle(scene.mesh,a,c,b,tint,1,.64);
      triangle(scene.mesh,a,d,c,tint,1,.64);
    }
  }
}

function lily(scene,n,size,variant) {
  const o = scale(n,mycoraRadius+lake.level+.038), axes = frameAt(n);
  const tint = leafTints[variant%2];
  const angle = i => variant*.81 + (i/11*TAU)*.92;
  const point = i => local(o,axes,Math.cos(angle(i))*size,Math.sin(angle(i))*size*.85,0);
  for (let i=0; i<11; i++) {
    outward(scene.mesh,o,point(i),point(i+1),[0,0,0],scale(tint,i%2 ? .91 : 1.06),1,.27);
  }
  if (variant%3 !== 1) blossom(scene.mesh,local(o,axes,size*.13,-size*.09,.04),axes,size*.72,variant+2,false);
}

function shore(scene) {
  radialWater(scene,lake,azurePoint,36,10);
  radialWater(scene,spring,(x,y) => offsetFrom(spring.n,x*watershedScale,y*watershedScale),16,4);
  radialWater(scene,tarn,(x,y) => offsetFrom(tarn.n,x*watershedScale,y*watershedScale),18,4);
  ribbon(scene,inletProfile.map(([y,z,width]) => [azurePoint(inletX(y),y),width*1.15,z]));
  const outflow = [[.18,-1.62,.12],[.12,-1.21,.16],[.06,-.84,.20],[.01,-.36,.18],[.01,.24,.20],
    [.01,.66,.19],[-.25,.83,.21],[-.55,1.03,.23,.84],[-.85,1.25,.30,.37],[-1.23,1.39,.30,.311]];
  ribbon(scene,outflow.map(([x,y,width,z]) => [highlandPoint(x,y),width,z]));

  const pads = [[-1.77,-.44,.33],[-1.42,.13,.27],[-.94,.71,.54],[-.40,.91,.21],
    [.47,.13,.64],[.96,.28,.30],[1.36,.14,.42],[1.68,-.54,.24],[-.44,-1.12,.25],[.23,-1.29,.33]];
  for (const [i,[x,y,size]] of pads.entries()) lily(scene,azurePoint(x,y),size,i);
  // The deeper center is reserved for aquatic gameplay. Its shallow fringe is walkable.
  scene.obstacles.push({n: lake.n,size: 1.61*watershedScale});
  for (const [i,[x,y,s]] of [[-2.9,-.93,.46],[-2.47,-1.65,.47],[-1.76,-2.12,.70],
    [-1.24,-2.49,.50],[-.20,-2.9,.58],[.47,-2.51,.57],[1.52,-2.60,.86],
    [1.72,-2.01,.66],[2.28,-1.73,.73],[2.71,-1.03,.55],[3.06,.57,.50],[1.85,1.87,.46],
    [-1.51,1.57,.33],[-2.53,.87,.47]].entries()) {
    rock(scene,azurePoint(x,y),s,i,false);
  }
  for (const [x,y] of [[-2.38,-.72],[-1.67,-1.37],[2.20,-.48],[1.66,1.48],[-.91,1.79],[-2.03,.95],[.5,1.90]]) {
    const n = azurePoint(x,y), o = above(scene,n,-.04), axes = frameAt(n);
    for (let i=0; i<5; i++) {
      const a = local(o,axes,(i-2)*.079,.07*Math.sin(i*4),0);
      const tip = local(a,axes,.075*Math.cos(i*4),.035,.39+.15*Math.sin(i*8)**2);
      limb(scene.mesh,[a,tip],[.023,.013],leafTints[i%3]);
      if (i%2) pointed(scene.mesh,tip,axes,.046,-.09,.087,[.88,.58,.26],.18,5);
    }
  }
}

function rootCrossing(scene) {
  const [start,,end] = bridge;
  const points = Array.from({length: 15}, (_,i) => {
    const t = i/14;
    const n = unit(blend(start,end,t));
    const side = unit(cross(tangent(sub(end,start),n),n));
    const swell = .72+.36*Math.sin(Math.PI*t);
    return [-.48,-.26,.04,.28,.46].map(width => {
      const ray = unit(add(scale(n,mycoraRadius),scale(side,width*swell + .07*Math.sin(TAU*t))));
      return above(scene,ray,.032 + .055*Math.sin(Math.PI*t)*(1-Math.abs(width)));
    });
  });
  const timber = [[.53,.34,.20],[.62,.42,.25],[.67,.47,.28],[.50,.35,.22]];
  for (let i=1; i<points.length; i++) {
    for (let j=0; j<4; j++) {
      const a=points[i-1][j], b=points[i-1][j+1], c=points[i][j+1], d=points[i][j];
      outward(scene.mesh,a,b,c,[0,0,0],timber[j]);
      outward(scene.mesh,a,c,d,[0,0,0],scale(timber[j],.95));
    }
  }
  for (const side of [0,4]) {
    const rail = points.map((row,i) => add(row[side],scale(unit(row[side]),.035+.16*Math.sin(Math.PI*i/14))));
    const lead = highlandPoint(-1.26,side === 0 ? -.41 : .80);
    const tail = highlandPoint(1.22,side === 0 ? -.37 : .74);
    limb(scene.mesh,[above(scene,lead,-.06),...rail,above(scene,tail,-.06)],
      [.014,...rail.map((_,i) => .046+.067*Math.sin(Math.PI*i/14)),.011],bark,5);
  }
}

function scatter(scene) {
  const rng = random(scene.spec.seed+815);
  const reservations = [UP,scene.guide.n,scene.resident.n,...Object.values(sites),...scene.loot.map(({n}) => n)];
  const clear = (n,size,rim = .90) => trailDistance(n,scene) > rim+size*.23 &&
    meters(n,scene.landing) > 2.43 + size*.29 &&
    reservations.every(p => meters(n,p) > (p === sites['M06-ancient-tree'] ? 1.55 : .65) + size*.30) &&
    scene.obstacles.every(prop => meters(n,prop.n) > prop.size + size*.58) &&
    [lake,spring,tarn].every(pool => meters(n,pool.n) > pool.width*watershedScale+.22);
  const decorate = (n,kind,size,i,compact = false) => {
    const o = surface(n,scene), axes = frameAt(n), {mesh} = scene;
    switch (kind) {
      case 'tree': tree(scene,n,size,i,false,compact); break;
      case 'mushroom':
        mushroom(mesh,o,axes,size,i);
        if (size > .79) {
          scene.obstacles.push({n,size:size*.19});
          shadow(scene.shadows,n,size*.75,size*.63,.37,[.10,-.10],scene);
        }
        break;
      case 'flower': blossom(mesh,o,axes,size,i); break;
      case 'fern': fern(mesh,o,axes,size,i); break;
      case 'rock': rock(scene,n,size,i,size>.65); break;
      default: leaves(mesh,o,axes,size,i);
    }
  };
  const grove = (anchor,kind,points) => {
    for (const [i,[x,y,size]] of points.entries()) {
      const n = offsetFrom(anchor,x,y);
      if (clear(n,size,kind === 'tree' ? 1.18 : .72)) decorate(n,kind,size,i);
    }
  };
  grove(forest,'tree',[[-4,-1.2,1.35],[-3.3,1.35,1.7],[-2.1,2.65,1.20],[-1.6,-.15,1.40],
    [-1.75,-3.0,1.4],[.22,-2.8,1.58],[1.7,-3.55,1.18],[1.75,1.24,1.73],[4.15,1.98,1.25],[3.45,-2.7,1.25]]);
  grove(fungi,'mushroom',[[-3.4,-2.9,1.38],[-2.7,1.6,1.50],[-1.48,1.4,1.1],
    [-.86,-2.05,1.75],[1.7,-2.6,1.12],[2.27,2.28,1.83],[3.4,1.55,.87],[4.08,-.62,1.46]]);
  grove(highlands,'tree',[[-3.4,-3.01,1.13],[-1.2,-4.1,1.42],[2.68,-3.02,1.42],[3.6,.27,1.09],[.6,3.7,1.21]]);
  grove(highlands,'rock',[[-3.13,1.19,1.02],[-2.78,1.71,.86],[.48,1.52,1.06],[2.5,.32,1.02],
    [2.58,-2.5,1.18],[2.88,-1.87,.89],[2.55,-1.39,.93],[-.4,-3.62,.98],[-.91,-3.95,.86]]);
  grove(heart,'flower',[[-2.6,1.5,.55],[-2.26,1.1,.37],[-2,.9,.45],[1.63,-1.8,.43],
    [1.97,-1.6,.31],[2.2,-1.3,.53],[-1.8,-.71,.42],[-2.13,-.80,.33],[2.32,1.3,.51],[2.56,1.16,.40]]);
  grove(meadowPoint(0,0),'flower',[[-3.18,1.2,1.06],[-3.79,1.48,.81],[1.78,3.2,.96],
    [3.07,1.76,1.06],[4.02,2.06,.72],[-3.1,-.4,.65],[-.38,-3.27,1.05],[.10,-3.47,.69],[3.85,-3.67,.84]]);
  grove(mycoraDirection(-53,38),'tree',[[-3,.2,1.6],[-1.7,1.1,1.33],[1.02,2.0,1.45],
    [2.5,.2,1.36],[1.6,-2.0,1.25],[-.8,-2.8,1.42]]);
  grove(mycoraDirection(-91,-58),'mushroom',[[-3,.5,1.52],[-2,1.9,.78],[-1.2,-1.45,1.05],
    [2.4,-.65,1.4],[1.58,.98,.89],[3.1,1.65,1.28]]);
  grove(mycoraDirection(139,-9),'rock',[[-2.1,1.85,1.5],[-1.4,2.2,1],[1.4,1.98,1.2],
    [2.35,-.15,1.35],[2.61,.81,.97]]);
  grove(mycoraDirection(24,14),'flower',[[-2,-1.6,1.2],[-1.2,-1.1,.75],[1.7,1.05,1.13],[2.32,1.47,.86]]);
  const sampleCount = 1390;
  for (let i=0; i<sampleCount; i++) {
    const y = 1-2*(i+.5)/sampleCount;
    const angle = i*2.399963 + rng()*.41;
    const ring = Math.sqrt(1-y*y);
    const n = [ring*Math.cos(angle),y,ring*Math.sin(angle)];
    const weights = regionWeights(n);
    for (let j=1; j<weights.length; j++) weights[j] += weights[j-1];
    const sample = rng();
    const region = weights.findIndex(weight => sample <= weight);
    const family = [
      ['flower','flower','leaves','rock','leaves'],
      ['fern','tree','leaves','tree','leaves'],
      ['leaves','rock','flower','fern','leaves'],
      ['rock','leaves','rock','tree','fern'],
      ['mushroom','fern','mushroom','leaves','rock'],
      ['flower','flower','leaves','fern','flower']
    ][Math.max(0,region)];
    let kind = family[Math.floor(rng()*family.length)];
    // Clear sight lines on the path and keep tall growth in coherent clusters.
    const glade = Math.sin(n[0]*13+n[2]*5)*Math.cos(n[1]*10-n[2]*7);
    if (kind === 'tree' && glade < .22) kind = 'leaves';
    const size = kind === 'tree' ? .98+rng()*.53 : kind === 'mushroom' && glade>.13 ? .83+rng()*.58 : .31+rng()*.44;
    if (!clear(n,size,kind === 'tree' ? 1.16 : .65)) continue;
    decorate(n,kind,size,i%12,true);
    if (kind !== 'flower' && kind !== 'mushroom') continue;
    for (let j=0; j<2; j++) {
      const a = j*2.4+angle;
      const neighbor = offsetFrom(n,Math.cos(a)*(.32+j*.15),Math.sin(a)*(.32+j*.15));
      const small = .18+rng()*.23;
      if (clear(neighbor,small,.55)) decorate(neighbor,kind,small,(i+j)%12);
    }
  }
}

export function decorateMycora(scene) {
  scene.obstacles.push({ n: scene.guide.n,size: .37 });
  arch(scene,sites['M01-flower-arch'],scene.loot[1].n,true);
  arch(scene,sites['M02-root-arch'],sub(sites['M02-encounter'],elderArchApproach),false);
  for (const [i,n] of pinkCaps.entries()) {
    mushroom(scene.mesh,surface(n,scene),frameAt(n),.78+i*.14,i,[.98,.43,.65]);
    scene.obstacles.push({n,size:.18});
  }
  tree(scene,sites['M06-ancient-tree'],2.66,1,true);
  shore(scene);
  rootCrossing(scene);
  scatter(scene);
  addMycoraMotes(scene);
}
