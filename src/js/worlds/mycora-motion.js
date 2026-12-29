import { dot, frameAt, local, random, scale, TAU } from '../math.js?v=mycora-20261229a';
import { triangle } from '../geometry/mesh.js?v=mycora-20261229a';
import { offsetFrom, sites } from './mycora-layout.js?v=mycora-20261229a';
import { surface } from './terrain.js?v=mycora-20261229a';

export function addMycoraMotes(scene) {
  const rng = random(scene.spec.seed+408);
  scene.motes = [];
  for (const [site, count, tint, span] of [
    ['M05-clearing',20,[.49,.91,1],4.1],
    ['M06-clearing',12,[1,.65,.77],2.9]
  ]) {
    for (let i=0; i<count; i++) {
      const angle = rng()*TAU;
      const reach = Math.sqrt(rng())*span;
      const n = offsetFrom(sites[site],Math.cos(angle)*reach,Math.sin(angle)*reach);
      scene.motes.push({ n, ground: surface(n,scene), axes: frameAt(n), tint,
        height: .38+rng()*1.25, phase: rng()*TAU, size: .032+rng()*.044 });
    }
  }
}

export function drawMycoraMotes(mesh, motes, view, time) {
  const screen = [view.right,view.up,view.depth];
  for (const {n,ground,axes,tint,height,phase,size} of motes) {
    if (dot(n,view.depth) < .11) continue;
    const t = time*.69 + phase;
    const center = local(ground,axes,.22*Math.sin(t),.15*Math.cos(t*.84),height+.22*Math.sin(t*.82));
    const vertices = [[-1,0],[0,1],[1,0],[0,-1]].map(([x,y]) =>
      local(center,screen,x*size,y*size,0));
    const bright = scale(tint,.75+.23*Math.sin(t*1.5));
    for (let i=0; i<4; i++) {
      triangle(mesh,center,vertices[(i+1)%4],vertices[i],bright,[.58,0,0],1);
    }
  }
}
