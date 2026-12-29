import { add, blend, dot, frameAt, local, random, scale, smooth, sub, TAU, unit } from '../math.js?v=mycora-20261229b';
import { COMPONENTS, outward, pointed, staticMeshBuilder, triangle } from '../geometry/mesh.js?v=mycora-20261229b';
import { pickupGlow } from '../geometry/actors.js?v=mycora-20261229e';
import { leafTints, limb } from '../geometry/mycora.js?v=mycora-20261229e';
import { offsetFrom, sites } from './mycora-layout.js?v=mycora-20261229b';
import { surface } from './terrain.js?v=mycora-20261229e';

const waterLight = [.57,.94,.88];

export function addMycoraMotes(scene) {
  const rng = random(scene.spec.seed+408);
  scene.motes = [];
  for (const [site, count, tint, span] of [
    ['M05-clearing',16,[.49,.91,1],4.1],
    ['M06-clearing',19,[1,.63,.36],3.7],
    ['M01-flower-arch',14,[1,.80,.38],3.1],
    ['M02-root-arch',9,[.74,.94,.52],2.25]
  ]) {
    for (let i=0; i<count; i++) {
      const angle = rng()*TAU;
      const reach = Math.sqrt(rng())*span;
      const n = offsetFrom(sites[site],Math.cos(angle)*reach,Math.sin(angle)*reach);
      scene.motes.push({ n, ground: surface(n,scene), axes: frameAt(n), tint,
        height: .38+rng()*1.25, phase: rng()*TAU, size: .033+rng()*.075 });
    }
  }
}

// Bake the decorative stem and crown once, then bend vertices by their distance
// from the fixed base. Colliders and surrounding foliage stay in the static batch.
export function addWindPlant(scene,n,origin,height,amplitude,build) {
  const builder = staticMeshBuilder();
  const light = build(builder);
  const vertices = builder.finish();
  const response = new Float32Array(vertices.length/COMPONENTS);
  const axes = frameAt(n);
  let radius = 0;
  for (let i=0; i<vertices.length; i+=COMPONENTS) {
    const relative = sub(vertices.subarray(i,i+3),origin);
    radius = Math.max(radius,Math.hypot(...relative));
    response[i/COMPONENTS] = height
      ? smooth(0,height,dot(relative,n))
      : Math.min(1.15,Math.hypot(dot(relative,axes[0]),dot(relative,axes[1])));
  }
  scene.mycoraMotion.wind.push({n,axes,origin,height,amplitude,light,vertices,response,
    extent:radius*(1+amplitude)+1.2});
}

function drawWindPlant(mesh,glows,plant,view,time,reduced) {
  const {n,axes,origin,height,amplitude,light,vertices,response} = plant;
  const phase = n[0]*5 + n[1]*2.3;
  const t = time*1.74 + phase;
  const gust = reduced ? 0 : amplitude*(Math.sin(t)+.28*Math.sin(t*.51-phase));
  const drift = reduced ? 0 : amplitude*.39*Math.cos(t*.86+phase);
  const [x,y] = axes;
  const shift = add(scale(x,gust),scale(y,drift));
  // A mounted flower pivots its petals about the branch without moving its center.
  const lift = height ? [0,0,0] : scale(n,gust*.91);
  for (let i=0; i<vertices.length; i+=COMPONENTS) {
    const px = vertices[i], py = vertices[i+1], pz = vertices[i+2];
    const weight = response[i/COMPONENTS];
    const edge = height ? 0 : (px-origin[0])*x[0]+(py-origin[1])*x[1]+(pz-origin[2])*x[2];
    mesh.push(px+shift[0]*weight+lift[0]*edge,py+shift[1]*weight+lift[1]*edge,pz+shift[2]*weight+lift[2]*edge,
      vertices[i+3],vertices[i+4],vertices[i+5],vertices[i+6],vertices[i+7],vertices[i+8],vertices[i+9],vertices[i+10]);
  }
  if (light) {
    const tip = add(light.at,scale(shift,smooth(0,height,dot(sub(light.at,origin),n))));
    pickupGlow(glows,add(tip,scale(view.depth,.11)),light.radius,light.tint,.34,view);
  }
}

function drawHeartgrove(glows,heart,view,time,reduced) {
  const {n,crown,veins,companions=[]} = heart;
  const facing = dot(n,view.depth);
  const visibility = facing < -.27 ? 0 : smooth(-.27,.21,facing);
  const breath = reduced ? .90 : .86+.14*Math.sin(time*1.55);
  if (visibility > 0) {
    pickupGlow(glows,add(crown,scale(view.depth,.75)),4.95,[1,.27,.53],visibility*.56*breath,view);
    pickupGlow(glows,add(crown,scale(view.depth,1.10)),2.65,[1,.48,.28],visibility*.35*breath,view);
    for (const [i,vein] of veins.entries()) {
      const last = vein.length-1;
      const t = reduced ? last*.63 : ((time*.46+i*.207)%1)*last;
      const j = Math.floor(t);
      const point = blend(vein[j],vein[j+1],t-j);
      const clear = add(point,add(scale(n,.12),scale(view.depth,.16)));
      pickupGlow(glows,clear,.82,[1,.57,.20],visibility*.49,view);
    }
  }
  // The two neighboring pink crowns echo the landmark's aura at a lower
  // intensity, so the grove reads as a living cluster without hiding its path.
  for (const [i,tree] of companions.entries()) {
    const facing = dot(tree.n,view.depth);
    if (facing < -.27) continue;
    const visible = smooth(-.27,.21,facing);
    const pulse = reduced ? .90 : .86+.14*Math.sin(time*1.55+i*1.7+.8);
    pickupGlow(glows,add(tree.crown,scale(view.depth,.42)),3.55,tree.tint,visible*.53*pulse,view);
    pickupGlow(glows,add(tree.crown,scale(view.depth,.72)),1.85,[1,.40,.42],visible*.35*pulse,view);
    for (const [j,root] of tree.roots.entries()) {
      const point = root[root.length-1];
      const shimmer = reduced ? .30 : .22+.12*(.5+.5*Math.sin(time*1.2+i*1.8+j*1.3));
      pickupGlow(glows,add(point,scale(view.depth,.1)),.48,tree.tint,visible*shimmer,view);
    }
  }
}

export function addWaterGlints(scene, rows, link) {
  // Keep each short course on the water triangles already generated for it.
  const stride = link ? 28 : 24;
  for (let start=0; start+2<rows.length; start+=stride) {
    const section = rows.slice(start,start+stride+1);
    const middle = section[Math.floor(section.length/2)][1];
    const lanes = section.map(([,left,right]) => [left,right]);
    scene.mycoraMotion.water.push({ n: unit(middle), lanes, count: link ? 2 : 3,
      phase: start*.043+middle[0]*.067, speed: link ? .40 : .61 });
  }
}

function drawWaterGlints(mesh, course, time) {
  const {lanes,count,phase,speed} = course;
  const last = lanes.length-1;
  const point = (t,side) => {
    const index = Math.min(last-1,Math.floor(t));
    const a = blend(...lanes[index],side);
    const b = blend(...lanes[index+1],side);
    const p = blend(a,b,t-index);
    return add(p,scale(unit(p),.032));
  };
  for (let i=0; i<count; i++) {
    const progress = ((time*speed+phase+i/count)%1+1)%1;
    const opacity = .68*smooth(0,.16,progress)*(1-smooth(.75,1,progress));
    const head = point(progress*last,.24+i*.26);
    const tail = Math.max(0,progress*last-2.35);
    outward(mesh,point(tail,.18+i*.26),point(tail,.35+i*.26),head,[0,0,0],waterLight,[0,.17*opacity,opacity],1);
  }
}

function drawFoam(mesh, {origin,axes,width}, time, reduced) {
  for (let wave=0; wave<3; wave++) {
    const phase = reduced ? .20+wave*.24 : (time*.81+wave/3)%1;
    const reach = .20+.78*phase;
    const opacity = .75*(1-phase)*smooth(0,.20,phase);
    const arc = (i,edge) => {
      const angle = (i/8-.5)*2.46;
      return local(origin,axes,Math.sin(angle)*width*(.47+.51*phase+edge),
        Math.cos(angle)*reach*(1+edge),0);
    };
    for (let i=0; i<8; i++) {
      const a = arc(i,0), b = arc(i+1,0), c = arc(i+1,.10), d = arc(i,.10);
      const fade = opacity*Math.sin(Math.PI*(i+.5)/8);
      outward(mesh,a,b,c,[0,0,0],waterLight,[fade,fade,0],1);
      outward(mesh,a,c,d,[0,0,0],waterLight,[fade,0,0],1);
    }
  }
}

function drawFlower(mesh, {o,axes,phase,size,tint}, time, reduced) {
  const breeze = reduced ? 0 : Math.sin(time*1.38+phase)+.31*Math.sin(time*2.2+phase);
  const tip = local(o,axes,size*(.15+.37*breeze),size*(.14+.09*breeze),size*1.17);
  const elbow = local(o,axes,size*(.08+.14*breeze),size*.05,size*.54);
  limb(mesh,[o,elbow,tip],[size*.033,size*.025,size*.017],leafTints[2],4);
  for (let i=0; i<5; i++) {
    const a = i*TAU/5+phase;
    const p = (r,w,h) => local(tip,axes,size*(r*Math.cos(a)-w*Math.sin(a)),
      size*(r*Math.sin(a)+w*Math.cos(a)),size*h);
    const left = p(.32,-.14,.07), right = p(.32,.14,.07), edge = p(.56,0,.18);
    outward(mesh,tip,left,edge,[0,0,0],tint,1,.24);
    outward(mesh,tip,edge,right,[0,0,0],scale(tint,.80),1,.24);
  }
  pointed(mesh,tip,axes,size*.10,-size*.01,size*.085,[1,.84,.32],.56,6);
}

function drawReeds(mesh, {o,axes,phase}, time, reduced) {
  const breeze = reduced ? 0 : Math.sin(time*1.58+phase);
  for (let i=0; i<5; i++) {
    const a = local(o,axes,(i-2)*.079,.07*Math.sin(i*4),0);
    const tip = local(a,axes,.075*Math.cos(i*4)+breeze*(.17+i*.023),.085*breeze,.57+.17*Math.sin(i*8)**2);
    limb(mesh,[a,tip],[.023,.013],leafTints[i%3],4);
    if (i%2) pointed(mesh,tip,axes,.046,-.09,.087,[.88,.58,.26],.18,5);
  }
}

function drawMotes(mesh, motes, view, time) {
  const screen = [view.right,view.up,view.depth];
  for (const {n,ground,axes,tint,height,phase,size} of motes) {
    if (dot(n,view.depth) < .11) continue;
    const t = time*.69 + phase;
    const center = local(ground,axes,.25*Math.sin(t),.16*Math.cos(t*.84),height+.22*Math.sin(t*.82));
    const vertices = [[-1,0],[0,1],[1,0],[0,-1]].map(([x,y]) =>
      local(center,screen,x*size,y*size,0));
    const bright = scale(tint,.75+.23*Math.sin(t*1.5));
    for (let i=0; i<4; i++) {
      triangle(mesh,center,vertices[(i+1)%4],vertices[i],bright,[.53,0,0],1);
    }
  }
}

function windPlantVisible(plant,view) {
  if (dot(plant.n,view.depth) < -.10) return false;
  if (!view.bounds) return true;
  const [left,right,bottom,top] = view.bounds;
  const x = dot(plant.origin,view.right), y = dot(plant.origin,view.up);
  const r = plant.extent;
  return x+r >= left && x-r <= right && y+r >= bottom && y-r <= top;
}

export function drawMycoraMotion(solid,glow,scene,view,time,reduced) {
  const {water,foam,reeds,flowers,gills,wind,heart} = scene.mycoraMotion;
  drawHeartgrove(glow,heart,view,time,reduced);
  for (const plant of wind) {
    if (windPlantVisible(plant,view)) drawWindPlant(solid,glow,plant,view,time,reduced);
  }
  if (!reduced) {
    for (const course of water) {
      if (dot(course.n,view.depth) > .16) drawWaterGlints(glow,course,time);
    }
    drawMotes(glow,scene.motes,view,time);
  }
  for (const patch of foam) {
    if (dot(patch.n,view.depth) > .10) drawFoam(glow,patch,time,reduced);
  }
  for (const patch of reeds) {
    if (dot(patch.n,view.depth) > .12) drawReeds(solid,patch,time,reduced);
  }
  for (const flower of flowers) {
    if (dot(flower.n,view.depth) > .12) drawFlower(solid,flower,time,reduced);
  }
  if (!reduced) {
    for (const {n,vertices,phase,tint} of gills) {
      if (dot(n,view.depth) < .12) continue;
      const pulse = .12+.19*(.5+.5*Math.sin(time*1.20+phase));
      for (const [a,b,c] of vertices) triangle(glow,a,b,c,tint,[0,pulse,.07],1);
    }
  }
}
