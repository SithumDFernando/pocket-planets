import { groveSites } from './mycora-groves.js?v=mycora-20261229b';
import { grovePalettes, groveTree, lanternPlant, rosette, sculptedLeaf, trapPlant } from '../geometry/mycora-flora.js?v=mycora-20261229e';
import { shoreScale, streamBank, waterLinks, watershedInlet, watershedPoint, watersheds } from './mycora-watersheds.js?v=mycora-20261229c';
import { addMycoraMotes, addWaterGlints, addWindPlant } from './mycora-motion.js?v=mycora-20261229f';
import { add, blend, cross, distance, dot, frameAt, local, mix, random, scale, smooth, sub,
  tangent, TAU, unit, UP } from '../math.js?v=mycora-20261229b';
import { outward, pointed, triangle } from '../geometry/mesh.js?v=mycora-20261229b';
import { bark, blossom, fern, leaves, leafTints, limb, lobe, mushroom, stone, treeCrown } from '../geometry/mycora.js?v=mycora-20261229e';
import { azurePoint, bridge, elderArchApproach, highlandPoint, lake, meadowPoint, mycoraDirection, mycoraRadius, offsetFrom, pinkCaps,
  regions, regionWeights, sites, spring, tarn, watershedScale } from './mycora-layout.js?v=mycora-20261229b';
import { inletProfile, inletX } from './mycora-terrain.js?v=mycora-20261229e';
import { groundRadius, shadow, surface, trailDistance } from './terrain.js?v=mycora-20261229e';

const [, forest, , highlands, fungi, heart] = regions.map(region => region.n);
const glow = [1,.70,.36];
const water = [.14,.71,.72];
const foam = [.63,.94,.88];
const azureMouth = azurePoint(inletX(-1.48),-1.48);

const meters = (a,b) => distance(a,b,mycoraRadius);

const above = (scene,n,lift) => scale(n,groundRadius(n,scene)+lift);

// Use the existing oriented footprint for the exposed, thick part of a root.
function solidRoot(scene,start,end,width) {
  const n = unit(blend(start,end,.5));
  const length = meters(unit(start),unit(end));
  const forward = unit(tangent(sub(end,start),n));
  const reach = length*.5+width;
  if ([start,end].some(point => {
    const ray = unit(point);
    return trailDistance(ray,scene) < width+.64 ||
      meters(ray,scene.landing) < width+2.90 ||
      scene.loot.some(item => meters(ray,item.n) < width+.78);
  }) || trailDistance(n,scene) < width+.64) return;
  scene.obstacles.push({n,size:reach,footprint:[cross(forward,n),forward,width,reach]});
}

function tree(scene,n,size,variant,ancient = false, compact = false) {
  const o = surface(n,scene), axes = frameAt(n), {mesh} = scene;
  const p = (x,y,z) => local(o,axes,x*size,y*size,z*size);
  if (ancient || size >= 1.55) {
    const palette = grovePalettes[ancient ? 'heart' : 'fern'];
    if (ancient) {
      addWindPlant(scene,n,o,size*1.84,.57,plant => {
        groveTree(plant,o,axes,size,variant,'heart',palette);
      });
      if (!scene.mycoraMotion.heart) scene.mycoraMotion.heart = {n,crown:p(0,0,1.74),veins:[],companions:[]};
      else scene.mycoraMotion.heart.companions.push({n,crown:p(0,0,1.74),tint:[1,.48,.68],roots:[]});
    } else groveTree(mesh,o,axes,size,variant,'twist',palette);
  } else {
    limb(mesh,[p(0,0,-.17),p(-.09,.03,.27),p(-.025,.02,.67),p(.13,-.03,1.35)],
      [size*.29,size*.21,size*.16,size*.061],bark,7);
    treeCrown(mesh,o,axes,size,variant,compact);
  }
  scene.obstacles.push({ n, size: size*.26 });
  shadow(scene.shadows,n,size*1.03,size*.77,ancient ? .49 : .39,[.20,-.26],scene);
  const count = ancient ? 8 : compact ? 3 : 5;
  for (let i=0; i<count; i++) {
    const angle = TAU*(i+.28)/count+variant*.86;
    const ray = (reach, twist) => offsetFrom(n,size*reach*Math.cos(angle+twist),size*reach*Math.sin(angle+twist));
    const root = [p(0,0,.37),above(scene,ray(.37,.15),size*.22),
      above(scene,ray(.66,-.13),size*.09),above(scene,ray(1.02,.025),-.024)];
    limb(mesh,root,[size*.16,size*.105,size*.061,size*.008],scale(bark,.93+(i%3)*.11));
    if (size >= 1.16) solidRoot(scene,root[0],root[1],size*.11);
    if (size >= 1.55) solidRoot(scene,root[1],root[2],size*.075);
    const clearing = sites['M06-clearing'];
    if (ancient) {
      const facing = dot(unit(tangent(clearing,n)),unit(tangent(unit(root[3]),n))) > .91;
      const vein = root.slice(0,-1).map((point,j) => add(point,scale(unit(point),size*[.177,.120,.075][j])));
      if (facing) {
        vein.push(above(scene,ray(.92,.01),.066));
        limb(mesh,vein,[.083,.070,.049,.033],glow,5,.96);
        for (const [j,offset] of [[0,-.32],[1,.26],[2,-.20]]) {
          const tip = ray(.95+j*.12,offset);
          const fork = above(scene,tip,.035);
          limb(mesh,[vein[j+1],fork],[.032,.010],glow,4,.93);
        }
      } else limb(mesh,vein,[.068,.052,.025],glow,5,.94);
      if (ancient) scene.mycoraMotion.heart.veins.push(vein);
      else scene.mycoraMotion.heart.companions.at(-1)?.roots.push(root);
      const rise = p(.15*Math.cos(angle),.15*Math.sin(angle),.70);
      limb(mesh,[vein[0],rise,p(.17*Math.cos(angle)+.03,.12*Math.sin(angle),1.03)],
        [.060,.042,.016],glow,5,.94);
    }
  }
}

function arch(scene,n,heading,flower) {
  const across = unit(cross(unit(tangent(heading,n)),n));
  const along = cross(n,across);
  const rib = (depth,width,height) => Array.from({length:9},(_,i) => {
    const a = i*Math.PI/8;
    const w = Math.cos(a)*width;
    const ray = unit(local(scale(n,mycoraRadius),[across,along,n],w,depth+.13*Math.sin(2*a),0));
    return above(scene,ray,height*Math.sin(a)-.06);
  });
  const nodes = rib(0,flower ? 1.32 : 1.41,2.12);
  for (const foot of [nodes[0],nodes[8]]) scene.obstacles.push({n:unit(foot),size:.20});
  limb(scene.mesh,nodes,[.24,.205,.177,.143,.132,.152,.189,.23,.26],flower ? [.35,.45,.16] : bark,7);
  const vein = nodes.map(node => add(node,scale(along,.12)));
  if (!flower) {
    const back = rib(1.80,1.63,2.27);
    limb(scene.mesh,back,[.22,.165,.113,.089,.086,.094,.13,.17,.23],bark,6);
    for (const [i,side] of [[0,1],[8,-1]]) {
      const foot = back[i];
      const ray = unit(add(foot,scale(across,side*.65)));
      const root = [foot,above(scene,ray,.18),above(scene,unit(add(foot,scale(across,side*1.02))),-.045)];
      limb(scene.mesh,root,[.18,.105,.012],bark,6);
      solidRoot(scene,root[0],root[1],.14);
    }
    for (const [i,j] of [[1,2],[2,1],[3,4],[5,4],[6,7],[7,6]]) {
      const joint = blend(nodes[i],back[j],.53);
      const curved = add(joint,scale(n,(i === 3 || i === 5) ? .21 : .06));
      limb(scene.mesh,[nodes[i],curved,back[j]],[.081,.057,.039],bark,5);
      if (i%2 === 0) leaves(scene.mesh,curved,frameAt(unit(curved)),.49,i);
    }
  }
  limb(scene.mesh,vein,[.05,.074,.056,.052,.043,.047,.046,.058,.047],leafTints[1]);
  if (flower) {
    for (const [i,size,variant] of [[1,.39,2],[2,.37,1],[4,1.39,0],[5,.43,1],[7,.42,0]]) {
      const o = add(nodes[i],scale(n,.14));
      const normal = unit(add(n,scale(along,-.58)));
      if (i === 4) {
        addWindPlant(scene,n,o,0,.74,mesh => {
          blossom(mesh,o,frameAt(normal),size*1.16,variant,false);
        });
      } else blossom(scene.mesh,o,frameAt(normal),size,variant,false);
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
  const {width,length,level,tint: poolTint = water,seed} = pool;
  const pos = (r,i,lift = 0) => {
    const angle = i*TAU/sides;
    const edge = seed === undefined ? 1+.05*Math.sin(3*angle)+.02*Math.cos(5*angle) : shoreScale(pool,angle);
    const stretch = r/rings*edge;
    return scale(point(width*stretch*Math.cos(angle),length*stretch*Math.sin(angle)),mycoraRadius+level+lift);
  };
  for (let r=1; r<=rings; r++) {
    for (let i=0; i<sides; i++) {
      const a=pos(r-1,i), b=pos(r,i), c=pos(r,i+1);
      const base = blend(scale(poolTint,.59),poolTint,smooth(.16,.99,r/rings)*.94 + .09*Math.sin(r*2+i*3));
      const shallows = pool === lake ? .38*(1-smooth(.15,1.55,meters(unit(b),azureMouth))) : 0;
      const tint = blend(base,foam,shallows);
      outward(scene.mesh,a,b,c,[0,0,0],tint,1,.58);
      if (r>1) outward(scene.mesh,a,c,pos(r-1,i+1),[0,0,0],scale(tint,1.065),1,.58);
      if (r>1 && (i*7+r*5)%13 === 0) {
        const [a,b,c] = [pos(r-.48,i+.11,.013),pos(r-.48,i+.90,.013),pos(r-.38,i+.47,.013)];
        outward(scene.mesh,a,b,c,[0,0,0],blend(tint,foam,.53),1,.80);
      }
    }
  }
}

function markFords(scene,samples,rows) {
  const crossings = [];
  const roads = samples.map(([n]) => trailDistance(n,scene));
  for (let i=1; i<rows.length-1; i++) {
    const [n] = samples[i];
    const [left,,,right] = rows[i];
    if (roads[i] > .24 || roads[i] > Math.min(roads[i-1],roads[i+1]) ||
        crossings.some(point => meters(point,n) < 3) ||
        scene.loot.some(item => meters(item.n,n) < 1.10) ||
        meters(scene.landing,n) < 3.1 ||
        [left,right].some(point => trailDistance(unit(point),scene) > .82)) continue;
    crossings.push(n);
    for (let j=0; j<5; j++) {
      const ray = unit(blend(left,right,(j+.28)/4.6));
      const at = above(scene,ray,.036);
      const tint = blend([.44,.59,.58],[.72,.72,.55],j%2 ? .70 : .39);
      lobe(scene.mesh,at,frameAt(ray),.19,.15,.063,tint,i*.31+j,0,6);
    }
  }
}

function ribbon(scene, stations, stream = false) {
  const samples = stations.flatMap(([n,width,level],i) => {
    if (i === stations.length-1) return [[n,width,level]];
    const [end,nextWidth,nextLevel] = stations[i+1];
    const steps = Math.ceil(meters(n,end)/(stream ? .22 : .115));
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
  addWaterGlints(scene,rows,stream);
  if (stream) markFords(scene,samples,rows);
  for (let i=1; i<rows.length; i++) {
    for (let j=0; j<3; j++) {
      const [a,b] = rows[i-1].slice(j,j+2), [d,c] = rows[i].slice(j,j+2);
      const current = stream ? .17+.18*Math.sin(i*.67) ** 6 : .12;
      const tint = blend(water,foam,j === 1 ? current : .44+.14*Math.sin(i*4+j));
      // Use the downhill-facing side for the steeper parts of a cascade.
      triangle(scene.mesh,a,b,c,tint,1,.69);
      triangle(scene.mesh,a,c,d,tint,1,.69);
      triangle(scene.mesh,a,c,b,tint,1,.64);
      triangle(scene.mesh,a,d,c,tint,1,.64);
    }
  }
}

function lily(scene,n,size,variant,level = lake.level) {
  const o = scale(n,mycoraRadius+level+.038), axes = frameAt(n);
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
  const mouth = azureMouth;
  const intoLake = unit(tangent(sub(lake.n,mouth),mouth));
  scene.mycoraMotion.foam.push({n:mouth,origin:scale(mouth,mycoraRadius+lake.level+.036),
    axes:[cross(intoLake,mouth),intoLake,mouth],width:.72});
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
    const n = azurePoint(x,y);
    scene.mycoraMotion.reeds.push({n,o:above(scene,n,-.04),axes:frameAt(n),phase:x*.81+y});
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
    for (const [i,x] of [[3,-.55],[11,.56]]) {
      const sideY = side === 0 ? -.46 : .95;
      const n = highlandPoint(x,sideY);
      const toe = highlandPoint(x+Math.sign(x)*.41,sideY+(side === 0 ? -.46 : .48));
      const grip = [rail[i],above(scene,n,.13),above(scene,toe,-.04)];
      limb(scene.mesh,grip,[.16,.108,.017],bark,6);
      rock(scene,n,.38,i,false);
      leaves(scene.mesh,above(scene,n,.13),frameAt(n),.32,i%4);
    }
  }
}

function decorateWatersheds(scene) {
  for (const link of waterLinks) ribbon(scene,link,true);
  for (const basin of watersheds) {
    const point = (x,y) => watershedPoint(basin,x,y);
    radialWater(scene,basin,point,40,10);
    scene.obstacles.push({ n: basin.n, size: Math.min(basin.width,basin.length)*.66 });
    const inlet = Array.from({length: 12}, (_,i) => {
      const {x,y,width,level} = watershedInlet(basin,1-i/11);
      return [point(x,y),width,level+.018];
    });
    ribbon(scene,inlet);
    for (let i=0; i<14; i++) {
      const angle = i*2.39996+basin.seed;
      const [x,y] = [Math.cos(angle),Math.sin(angle)];
      const outline = shoreScale(basin,angle);
      const bank = point(x*basin.width*outline*.99,y*basin.length*outline*.99);
      const {mesh} = scene;
      const near = point(x*basin.width*outline*.74,y*basin.length*outline*.74);
      if (groundRadius(near,scene) < mycoraRadius+basin.level+.01) {
        lily(scene,near,.32+.30*Math.sin(angle*2)**2,i,basin.level);
      }
      if (trailDistance(bank,scene) < 1.35 || streamBank(bank) > .56) continue;
      if (i%3 === 1) {
        const plant = point(x*basin.width*outline*1.11,y*basin.length*outline*1.11);
        if (streamBank(plant) > .56) continue;
        if (i%2) trapPlant(mesh,surface(plant,scene),frameAt(plant),1.27,i,true);
        else rosette(mesh,surface(plant,scene),frameAt(plant),1.1,i,grovePalettes.water);
      } else {
        rock(scene,bank,.56+.53*Math.sin(angle*3)**2,i,false);
      }
    }
  }
}


const inletClearances = watersheds.flatMap(pool => [.47,1].map(t => {
  const {x,y} = watershedInlet(pool,t);
  return watershedPoint(pool,x,y);
}));

function closeToWater(n) {
  return streamBank(n) > .39 || [lake,spring,tarn].some(pool => meters(n,pool.n) < pool.width*watershedScale+.24) ||
    watersheds.some(pool => meters(n,pool.n) < Math.max(pool.width,pool.length)*1.19) ||
    inletClearances.some(point => meters(n,point) < 2.06);
}

function sceneClearance(scene) {
  const reservations = [UP,scene.guide.n,scene.resident.n,...Object.values(sites),...scene.loot.map(({n}) => n)];
  return (n,size,rim = .9,canopy = false) => trailDistance(n,scene) > rim+size*(canopy ? .82 : .23) &&
    meters(n,scene.landing) > 2.75 + size*.78 &&
    reservations.every(p => meters(n,p) > (p === sites['M06-ancient-tree'] ? 2.8 : .76) + size*.53) &&
    scene.obstacles.every(prop => meters(n,prop.n) > prop.size + size*.68) && !closeToWater(n);
}

function buttressRoots(scene,n,size,variant,palette) {
  const o = surface(n,scene), axes = frameAt(n);
  const attach = local(o,axes,0,0,size*.48);
  const rootPoint = (angle,r,h) => {
    const ray = offsetFrom(n,Math.cos(angle)*r*size,Math.sin(angle)*r*size);
    const space = Math.min(trailDistance(ray,scene),meters(ray,scene.landing)-2.65);
    return above(scene,ray,h*size*smooth(.82,1.65,space)-.055);
  };
  for (let i=0; i<6; i++) {
    const a = variant*.81+i*TAU/6;
    const knee = rootPoint(a+.13,.44,.23);
    const fork = rootPoint(a-.08,.85,.094);
    const end = rootPoint(a+.11,1.52,0);
    const timber = blend(bark,palette.leaf,i%2 ? .16 : .06);
    limb(scene.mesh,[attach,knee,fork,end],[.193,.128,.079,.009].map(v=>v*size),timber,6);
    solidRoot(scene,attach,knee,size*.136);
    solidRoot(scene,knee,fork,size*.092);
    for (const side of [-1,1]) {
      const branch = rootPoint(a+side*.32,1.13,.031);
      const tip = rootPoint(a+side*.46,1.53,0);
      limb(scene.mesh,[fork,branch,tip],[.062,.046,.004].map(v=>v*size),timber,5);
    }
    if (i%2 === 0) {
      const vein = [knee,fork,end].map((point,j)=>add(point,scale(unit(point),size*[.12,.08,.022][j])));
      limb(scene.mesh,vein,[.025,.019,.007],palette.light,4,.81);
    }
  }
}

function decorateGroves(scene,clear) {
  scene.mycoraLights = [];
  const rng = random(scene.spec.seed+5017);
  for (const [i,{n:anchor,form,palette:paletteName,size:height}] of groveSites.entries()) {
    const palette = grovePalettes[paletteName];
    for (let treeIndex=0; treeIndex<3; treeIndex++) {
      const size = height * (treeIndex ? .59+rng()*.17 : 1);
      for (let attempt=0; attempt<8; attempt++) {
        const a = rng()*TAU, r = (treeIndex ? 2.9 : .2)+rng()*4.4;
        const n = offsetFrom(anchor,Math.cos(a)*r,Math.sin(a)*r);
        if (!clear(n,size,1.24,true)) continue;
        const o = surface(n,scene);
        const axes = frameAt(n);
        const variant = i+treeIndex;
        if (treeIndex === 0 || treeIndex === 1 && i%3 === 0) {
          if (treeIndex === 0 && i%5 === 0) {
            addWindPlant(scene,n,o,size*1.72,.52,mesh => {
              groveTree(mesh,o,axes,size,variant,form,palette);
            });
          } else groveTree(scene.mesh,o,axes,size,variant,form,palette);
          buttressRoots(scene,n,size,variant,palette);
          scene.obstacles.push({ n,size:size*.25 });
          shadow(scene.shadows,n,size*1.2,size*.89,.44,[.24,-.22],scene);
        } else {
          tree(scene,n,size,variant,false,true);
        }
        break;
      }
    }
    for (let j=0; j<14; j++) {
      const a = rng()*TAU, r = 1.9+rng()*5.3;
      const n = offsetFrom(anchor,Math.cos(a)*r,Math.sin(a)*r);
      if (!clear(n,.68,.56)) continue;
      const axes = frameAt(n), o = surface(n,scene);
      const size = .59+rng()*.94;
      if (j%7 === 0) {
        const buds = lanternPlant(scene.mesh,o,axes,size,i+j,palette);
        scene.mycoraLights.push({ n, at: buds[0], tint: palette.light,size });
      } else if (j%3 === 0) {
        rosette(scene.mesh,o,axes,size,i+j,palette);
      } else {
        leaves(scene.mesh,o,axes,size,i+j);
      }
    }
  }
  // Ribbed plants mark a few trail bends and make the bioluminescence easy to find on foot.
  for (const [i,[lon,lat,name]] of [
    [-25,18,'bloom'],[-45,17,'fern'],[-76,34,'fern'],[-103,25,'petal'],[-132,28,'petal'],
    [44,31,'water'],[107,14,'water'],[146,-20,'copper'],[-131,-48,'spore'],[-97,-48,'spore'],
    [-84,-24,'spore'],[-61,-30,'fern'],[4,-12,'bloom']
  ].entries()) {
    const n = mycoraDirection(lon,lat);
    if (!clear(n,.82,.62)) continue;
    const palette = grovePalettes[name];
    const o = surface(n,scene);
    const axes = frameAt(n);
    addWindPlant(scene,n,o,1.46,.43,mesh => {
      const [at] = lanternPlant(mesh,o,axes,1.19,i,palette);
      return {at,tint:palette.light,radius:.79};
    });
  }
}

function addLandmarks(scene,clear) {
  for (const [i,[lon,lat]] of [[18,-16],[-17,-12],[12,22],[37,-35],[-33,-28],[39,51]].entries()) {
    const n = mycoraDirection(lon,lat);
    if (!clear(n,2.5,1.4)) continue;
    const o = surface(n,scene), axes = frameAt(n);
    const palette = grovePalettes[i%2 ? 'copper' : 'bloom'];
    const stem = [local(o,axes,0,0,-.11),local(o,axes,-.25,.06,.90),
      local(o,axes,-.03,-.16,1.76),local(o,axes,.53,.04,2.64)];
    addWindPlant(scene,n,o,2.64,.74,mesh => {
      limb(mesh,stem,[.19,.145,.103,.047],palette.leaf,8);
      const flower = stem[3];
      const headAxes = frameAt(unit(add(n,scale(axes[0],.43))));
      const petals = i%2 ? [1,.47,.30] : [.98,.36,.56];
      for (let j=0; j<9; j++) {
        const length = 1.56+.23*Math.sin(j*1.77+i);
        sculptedLeaf(mesh,flower,headAxes,j*TAU/9+i*.3,length,.25,.27,-.14,petals,palette.light,.31);
      }
      lobe(mesh,flower,headAxes,.38,.36,.22,[1,.83,.34],.3,.65,9);
      return {at:flower,tint:palette.light,radius:1.05};
    });
    rosette(scene.mesh,o,axes,1.83,i,palette);
    scene.obstacles.push({ n,size: .28 });
    shadow(scene.shadows,n,1.48,1.09,.40,[.24,-.20],scene);
  }

  for (const [i,[lon,lat]] of [[109,-33],[167,16],[150,-38],[79,65],[-56,-16],[-154,51],[9,-53]].entries()) {
    const center = mycoraDirection(lon,lat);
    for (let j=0; j<4; j++) {
      const a = j*2.39+i*.81, spread = j*.76;
      const n = offsetFrom(center,Math.cos(a)*spread,Math.sin(a)*spread);
      const size = 1.35 + .48*Math.sin(a*2.2) + (j === 0 ? .59 : 0);
      if (!clear(n,size,1.30)) continue;
      const axes = frameAt(n), o = above(scene,n,size*.18);
      const shale = blend(stone,[.36,.49,.48],(i%3)*.29);
      lobe(scene.mesh,o,axes,size*.76,size*.45,size*.81,shale,j*.37,0,6);
      lobe(scene.mesh,local(o,axes,-size*.11,0,size*.54),axes,size*.58,size*.37,size*.21,
        leafTints[(i+j)%leafTints.length],a*.34,0,6);
      scene.obstacles.push({ n,size:size*.49 });
      const apron = offsetFrom(n,Math.cos(a)*size*.56,Math.sin(a)*size*.49);
      rock(scene,apron,size*.57,i+j,false);
    }
  }
}

function scatter(scene) {
  const rng = random(scene.spec.seed+815);
  const clear = sceneClearance(scene);
  const decorate = (n,kind,size,i,compact = false) => {
    const o = surface(n,scene), axes = frameAt(n), {mesh} = scene;
    switch (kind) {
      case 'tree': tree(scene,n,size,i,false,compact); break;
      case 'mushroom': {
        const gill = mushroom(mesh,o,axes,size,i);
        if (size > .93 && meters(n,sites['M05-clearing']) < 10) {
          const rim = gill.rim.map(point => add(point,scale(n,-.022)));
          const neck = add(gill.neck,scale(n,-.022));
          const vertices = rim.map((p,j) => {
            const q = blend(p,rim[(j+1)%rim.length],.23);
            return [blend(neck,p,.30),blend(neck,q,.88),blend(neck,p,.92)];
          });
          scene.mycoraMotion.gills.push({n,vertices,tint:gill.tint,phase:i*1.79+n[0]});
        }
        if (size > .79) {
          scene.obstacles.push({n,size:size*.19});
          shadow(scene.shadows,n,size*.75,size*.63,.37,[.10,-.10],scene);
        }
        break;
      }
      case 'trap': trapPlant(mesh,o,axes,size,i,false); break;
      case 'flower': blossom(mesh,o,axes,size,i); break;
      case 'fern': fern(mesh,o,axes,size,i); break;
      case 'rock': rock(scene,n,size,i,size>.65); break;
      default: leaves(mesh,o,axes,size,i);
    }
  };
  const grove = (anchor,kind,points) => {
    for (const [i,[x,y,size]] of points.entries()) {
      const n = offsetFrom(anchor,x,y);
      if (clear(n,size,kind === 'tree' ? 1.14 : .72,kind === 'tree')) decorate(n,kind,size,i);
    }
  };
  grove(forest,'tree',[[-4,-1.2,1.35],[-3.3,1.35,1.7],[-2.1,2.65,1.20],[-1.6,-.15,1.40],
    [-1.75,-3.0,1.4],[.22,-2.8,1.58],[1.7,-3.55,1.18],[1.75,1.24,1.73],[4.15,1.98,1.25],[3.45,-2.7,1.25]]);
  grove(fungi,'mushroom',[[-3.4,-2.9,1.38],[-2.7,1.6,1.50],[-1.48,1.4,1.1],
    [-.86,-2.05,1.75],[1.7,-2.6,1.12],[2.27,2.28,1.83],[3.4,1.55,.87],[4.08,-.62,1.46]]);
  grove(highlands,'tree',[[-3.4,-3.01,1.13],[-1.2,-4.1,1.42],[2.68,-3.02,1.42],[3.6,.27,1.09],[.6,3.7,1.21]]);
  grove(highlands,'rock',[[-3.13,1.19,1.02],[-2.78,1.71,.86],[.48,1.52,1.06],[2.5,.32,1.02],
    [2.58,-2.5,1.18],[2.88,-1.87,.89],[2.55,-1.39,.93],[-.4,-3.62,.98],[-.91,-3.95,.86]]);
  grove(fungi,'trap',[[-4.7,-.7,1.24],[1.8,3.9,1.33],[3.8,-2.8,1.20],[-.8,-3.9,1.37]]);
  grove(mycoraDirection(-124,-54),'trap',[[-2.8,1.2,1.09],[1.1,2.2,1.3],[2.5,-1.4,1.08]]);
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
  const sampleCount = 1230;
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
      ['mushroom','fern','mushroom','trap','rock'],
      ['flower','flower','leaves','fern','flower']
    ][Math.max(0,region)];
    let kind = family[Math.floor(rng()*family.length)];
    // Clear sight lines on the path and keep tall growth in coherent clusters.
    const glade = Math.sin(n[0]*13+n[2]*5)*Math.cos(n[1]*10-n[2]*7);
    if (kind === 'tree' && glade < .22) kind = 'leaves';
    const size = kind === 'tree' ? .98+rng()*.53 : kind === 'mushroom' && glade>.13 ? .83+rng()*.58 : .31+rng()*.44;
    if (!clear(n,size,kind === 'tree' ? 1.12 : .65,kind === 'tree')) continue;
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

function addMeadowFlowers(scene) {
  const rng = random(scene.spec.seed+771);
  for (const center of [sites['M01-flower-arch'],meadowPoint(3.3,-2.5),meadowPoint(-3.3,.7)]) {
    for (let i=0; i<7; i++) {
      const a = rng()*TAU;
      const reach = 1.42+rng()*1.47;
      const n = offsetFrom(center,Math.cos(a)*reach,Math.sin(a)*reach);
      if (trailDistance(n,scene) < .75 || meters(n,scene.landing) < 3.2 || closeToWater(n)) continue;
      const size = .69+.47*rng();
      const tint = i%2 ? [1,.66,.29] : [1,.48,.63];
      scene.mycoraMotion.flowers.push({n,o:surface(n,scene),axes:frameAt(n),phase:a,size,tint});
    }
  }
}

export function decorateMycora(scene) {
  scene.mycoraMotion = { water: [], foam: [], reeds: [], flowers: [], gills: [], wind: [] };
  scene.obstacles.push({ n: scene.guide.n,size: .37 });
  arch(scene,sites['M01-flower-arch'],scene.loot[1].n,true);
  arch(scene,sites['M02-root-arch'],sub(sites['M02-encounter'],elderArchApproach),false);
  for (const [i,n] of pinkCaps.entries()) {
    mushroom(scene.mesh,surface(n,scene),frameAt(n),.78+i*.14,i,[.98,.43,.65]);
    scene.obstacles.push({n,size:.18});
  }
  tree(scene,sites['M06-ancient-tree'],2.66,1,true);
  for (const [i,offset] of [[-2.55,1.65],[2.45,1.45]]) {
    tree(scene,offsetFrom(sites['M06-ancient-tree'],offset,1.2),1.34+i*.08,12+i,true);
  }
  shore(scene);
  rootCrossing(scene);
  decorateWatersheds(scene);
  const clear = sceneClearance(scene);
  decorateGroves(scene,clear);
  addLandmarks(scene,clear);
  scatter(scene);
  addMeadowFlowers(scene);
  addMycoraMotes(scene);
}
