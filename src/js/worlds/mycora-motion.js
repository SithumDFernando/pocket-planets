import { add, blend, dot, frameAt, local, random, scale, smooth, TAU, unit } from '../math.js?v=mycora-20261229b';
import { outward, pointed, triangle } from '../geometry/mesh.js?v=mycora-20261229b';
import { leafTints, limb } from '../geometry/mycora.js?v=mycora-20261229d';
import { offsetFrom, sites } from './mycora-layout.js?v=mycora-20261229b';
import { surface } from './terrain.js?v=mycora-20261229c';

const waterLight = [.57,.94,.88];

export function addMycoraMotes(scene) {
  const rng = random(scene.spec.seed+408);
  scene.motes = [];
  for (const [site, count, tint, span] of [
    ['M05-clearing',16,[.49,.91,1],4.1],
    ['M06-clearing',10,[1,.65,.77],2.9],
    ['M01-flower-arch',14,[1,.80,.38],3.1],
    ['M02-root-arch',9,[.74,.94,.52],2.25]
  ]) {
    for (let i=0; i<count; i++) {
      const angle = rng()*TAU;
      const reach = Math.sqrt(rng())*span;
      const n = offsetFrom(sites[site],Math.cos(angle)*reach,Math.sin(angle)*reach);
      scene.motes.push({ n, ground: surface(n,scene), axes: frameAt(n), tint,
        height: .38+rng()*1.25, phase: rng()*TAU, size: .028+rng()*.041 });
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
  const tip = local(o,axes,size*(.18+.14*breeze),size*.14,size*.93);
  const elbow = local(o,axes,size*(.08+.05*breeze),size*.05,size*.47);
  limb(mesh,[o,elbow,tip],[size*.033,size*.025,size*.017],leafTints[2],4);
  for (let i=0; i<5; i++) {
    const a = i*TAU/5+phase;
    const p = (r,w,h) => local(tip,axes,size*(r*Math.cos(a)-w*Math.sin(a)),
      size*(r*Math.sin(a)+w*Math.cos(a)),size*h);
    const left = p(.29,-.09,.06), right = p(.29,.09,.06), edge = p(.45,0,.14);
    outward(mesh,tip,left,edge,[0,0,0],tint,1,.24);
    outward(mesh,tip,edge,right,[0,0,0],scale(tint,.80),1,.24);
  }
  pointed(mesh,tip,axes,size*.10,-size*.01,size*.085,[1,.84,.32],.56,6);
}

function drawReeds(mesh, {o,axes,phase}, time, reduced) {
  const breeze = reduced ? 0 : Math.sin(time*1.58+phase);
  for (let i=0; i<5; i++) {
    const a = local(o,axes,(i-2)*.079,.07*Math.sin(i*4),0);
    const tip = local(a,axes,.075*Math.cos(i*4)+breeze*(.080+i*.013),.035,.39+.15*Math.sin(i*8)**2);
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

export function drawMycoraMotion(solid,glow,scene,view,time,reduced) {
  const {water,foam,reeds,flowers,gills} = scene.mycoraMotion;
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
