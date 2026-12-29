import { add, blend, cross, local, random, RIGHT, scale, smooth, TAU, unit } from '../math.js?v=mycora-20261229a';
import { beam, bevel, box, MODEL_AXES, outward, pointed, tier } from '../geometry/mesh.js?v=mycora-20261229a';

const ARCHIVE_CELL = .68;
const archiveRows = [
  [6,9],[6,9],[6,9],[5,9],[4,8],[3,7],[3,6],[3,6],[3,7],[4,8],[4,10],
  [3,11],[2,12],[1,13],[1,14],[1,14],[1,14],[2,14],[2,13],[3,13],[3,12],[4,12],[5,11]
];
export const archiveExit = [.18,-6.73];
const archiveGateY = archiveExit[1] - .37;
export const archiveConsole = [1.18,6.06];
const archiveLamps = [[-2.35,2.0],[2.8,3.45],[-2.88,5.15],[2.83,5.84]];
const archiveBenches = [[-2.43,2.55],[2.62,2.55],[-2.43,4.03],[2.62,4.03]];
const archiveTrail = [[.53,-5.25],[-.70,-3.81],[-1.76,-2.47],[-1.88,-1.10],[-1.22,.32],
  [-.35,1.74],[.17,3.00],[.50,4.39],[.76,5.08]];
export const archiveDepth = unit([0,-.58,.815]);
export const archiveUp = cross(archiveDepth,RIGHT);
export const archiveSky = { sky: ['#1c2a30','#131d23','#0a111b'] };
const archiveStone = [.43,.40,.35];
const archiveLight = [.42,.92,.83];
let archiveRoom = null;

export function caveFloor(x,y) {
  return -.84 * smooth(-6.95,-1.72,y) - .31 * smooth(-.8,2.6,y) + .065*Math.sin(x*.8 + y*.39);
}

function caveHasFloor(col,row) {
  return row >= 0 && row < archiveRows.length &&
    col >= archiveRows[row][0] && col <= archiveRows[row][1];
}

function caveCoordinates(col,row) {
  const x = (col-8)*ARCHIVE_CELL;
  const y = (row-11)*ARCHIVE_CELL;
  return [x,y,caveFloor(x,y)];
}

export function cavePoint(x,y,height = 0) {
  return [x,y,caveFloor(x,y) + height];
}

export function caveTile(x,y) {
  return caveHasFloor(Math.floor(x/ARCHIVE_CELL+8),Math.floor(y/ARCHIVE_CELL+11));
}

export function caveCanStand(x,y) {
  const r = .19;
  if (!caveTile(x-r,y-r) || !caveTile(x-r,y+r) || !caveTile(x+r,y-r) || !caveTile(x+r,y+r)) return false;
  if (Math.hypot(x-archiveConsole[0],y-archiveConsole[1]) <= .83) return false;
  if (archiveLamps.some(([a,b]) => Math.hypot(x-a,y-b) < .41)) return false;
  if (archiveBenches.some(([a,b]) => Math.hypot(x-a,y-b) < .60)) return false;
  return [-1,1].every(side => Math.hypot(x-archiveExit[0]-side*.74,y-archiveGateY) >= .35);
}

function caveQuad(mesh,a,b,c,d,inside,tint,unlit = 0) {
  outward(mesh,a,b,c,inside,tint,1,unlit);
  outward(mesh,a,c,d,inside,tint,1,unlit);
}

function caveWall(mesh,a,b,dx,dy,rng) {
  const mid = blend(a,b,.5);
  const edgeHeight = ([x,y]) => {
    const strata = .5+.5*Math.sin(x*2.1+y*1.73+.4);
    return dy < 0 ? .40+strata*.12 : dy > 0 ? 1.78+strata*.38 : .87+strata*.39;
  };
  const height = edgeHeight(a);
  const heightB = edgeHeight(b);
  const topA = add(a,[dx*.17,dy*.17,height]);
  const topB = add(b,[dx*.17,dy*.17,heightB]);
  const outerA = add(a,[dx*.45,dy*.45,height*.52]);
  const outerB = add(b,[dx*.45,dy*.45,heightB*.62]);
  const below = [mid[0],mid[1],mid[2]-.5];
  const outside = [mid[0]+dx*.21,mid[1]+dy*.21,mid[2]+height*.4];
  const tint = blend([.30,.32,.33],[.48,.44,.36],rng()*.9);
  const seam = add(blend(a,b,.57),[dx*.085,dy*.085,height*.51]);
  outward(mesh,a,b,seam,outside,scale(tint,.82));
  outward(mesh,b,topB,seam,outside,scale(tint,1.06));
  outward(mesh,topB,topA,seam,outside,tint);
  outward(mesh,topA,a,seam,outside,scale(tint,.93));
  caveQuad(mesh,topA,topB,outerB,outerA,below,scale(tint,1.05));
  const baseA = add(a,[dx*.37,dy*.37,-.64]);
  const baseB = add(b,[dx*.37,dy*.37,-.64]);
  caveQuad(mesh,outerA,outerB,baseB,baseA,mid,scale(tint,.54));
  const skirtA = add(a,[dx*.83,dy*.83,-.79]);
  const skirtB = add(b,[dx*.83,dy*.83,-.79]);
  caveQuad(mesh,baseA,baseB,skirtB,skirtA,below,scale(tint,.31));
}

function archiveGate(mesh, x,y) {
  const origin = cavePoint(x,y);
  for (const side of [-1,1]) {
    box(mesh,origin,MODEL_AXES,side*.74,0,.65,.23,.44,1.34,archiveStone);
    box(mesh,origin,MODEL_AXES,side*.74,.248,.70,.115,.05,.40,archiveLight,.72);
    box(mesh,origin,MODEL_AXES,side*.74,0,.16,.35,.56,.31,[.36,.38,.35]);
  }
  box(mesh,origin,MODEL_AXES,0,0,1.34,1.72,.37,.22,[.54,.48,.38]);
}

function archiveTerminal(mesh, online) {
  const [x,y] = archiveConsole;
  const o = cavePoint(x,y);
  const color = online ? [.66,1,.62] : [.45,.66,.68];
  bevel(mesh,local(o,MODEL_AXES,0,.055,.24),MODEL_AXES,[1.52,1.24,.50],[.48,.42,.34]);
  bevel(mesh,local(o,MODEL_AXES,0,.09,.62),MODEL_AXES,[.93,.76,.69],[.35,.40,.38]);
  box(mesh,o,MODEL_AXES,0,-.307,.73,.60,.08,.33,[.12,.23,.28]);
  box(mesh,o,MODEL_AXES,0,-.358,.78,.38,.037,.116,color,.75);
  box(mesh,o,MODEL_AXES,0,-.358,.683,.29,.037,.038,color,.57);
  for (const side of [-1,1]) {
    const root = local(o,MODEL_AXES,side*.49,.27,.92);
    const top = local(o,MODEL_AXES,side*.63,.27,1.47);
    beam(mesh,root,top,.10,[.54,.50,.39]);
    pointed(mesh,top,MODEL_AXES,.125,-.08,.19,color,online ? .88 : .42,5);
  }
}

export function getArchiveRoom() {
  if (archiveRoom) return archiveRoom;
  const mesh = [];
  const lights = [];
  const rng = random(7324);
  for (const [row,[first,last]] of archiveRows.entries()) {
    for (let col=first;col<=last;col++) {
      const a = caveCoordinates(col,row), b = caveCoordinates(col+1,row);
      const c = caveCoordinates(col+1,row+1), d = caveCoordinates(col,row+1);
      const below = add(blend(a,c,.5),[0,0,-.40]);
      const [x,y] = blend(a,c,.5);
      const mineral = .5+.5*Math.sin(x*.95+y*.71)*Math.cos(x*.76-y*.19);
      const lampDistance = Math.min(...archiveTrail.map(([u,v]) => Math.hypot(x-u,y-v)));
      const lamp = (1-smooth(.12,1.05,lampDistance))*.42;
      const amberStone = y > 1.45 ? [.49,.43,.35] : [.42,.38,.35];
      const color = blend([.26,.30,.34],amberStone,mineral*.81);
      const tint = scale(blend(color,[.37,.56,.51],lamp),.93+.12*rng());
      if ((row+col)%2) {
        outward(mesh,a,b,c,below,scale(tint,.96));
        outward(mesh,a,c,d,below,tint);
      } else {
        outward(mesh,a,b,d,below,tint);
        outward(mesh,b,c,d,below,scale(tint,.96));
      }
      if (!caveHasFloor(col-1,row)) caveWall(mesh,a,d,-1,0,rng);
      if (!caveHasFloor(col+1,row)) caveWall(mesh,b,c,1,0,rng);
      if (!caveHasFloor(col,row-1)) caveWall(mesh,a,b,0,-1,rng);
      if (!caveHasFloor(col,row+1)) caveWall(mesh,c,d,0,1,rng);
    }
  }
  for (const [x,y] of archiveTrail) {
    const o = cavePoint(x,y,.027);
    box(mesh,o,MODEL_AXES,0,0,0,.59,.33,.057,[.38,.48,.42]);
    box(mesh,o,MODEL_AXES,0,0,.031,.39,.040,.019,archiveLight,.88);
    box(mesh,o,MODEL_AXES,0,.07,.030,.21,.033,.019,archiveLight,.72);
    lights.push({ at: cavePoint(x,y,.071), radius: .39, opacity: .27, tint: archiveLight });
  }
  for (const [x,y] of archiveLamps) {
    const o = cavePoint(x,y);
    tier(mesh,o,MODEL_AXES,-.02,.27,.29,.22,5,[.46,.48,.42]);
    pointed(mesh,add(o,[0,0,.47]),MODEL_AXES,.24,-.24,.28,[.39,.78,.76],.61,6,.074);
    lights.push({ at: add(o,[0,0,.59]), radius: .55, opacity: .34, tint: archiveLight });
  }
  for (const [x,y] of archiveBenches) {
    const o = cavePoint(x,y);
    box(mesh,o,MODEL_AXES,0,0,.16,.83,.85,.32,[.51,.45,.36]);
    for (const sign of [-1,1]) box(mesh,o,MODEL_AXES,0,sign*.24,.35,.64,.067,.28,[.41,.42,.36]);
  }
  const consoleRing = t => cavePoint(archiveConsole[0]+1.32*Math.cos(t),
    archiveConsole[1]+1.13*Math.sin(t),.022);
  for (let i=0;i<8;i++) {
    beam(mesh,consoleRing(i*TAU/8+.07),consoleRing((i+1)*TAU/8-.07),.048,[.42,.56,.51],.42);
  }
  archiveGate(mesh,archiveExit[0],archiveGateY);
  for (const side of [-1,1]) {
    lights.push({ at: cavePoint(archiveExit[0]+side*.74,archiveGateY+.25,.7),
      radius: .40, opacity: .28, tint: archiveLight });
  }
  archiveRoom = { mesh: new Float32Array(mesh), shadows: new Float32Array(0), lights,
    terminals: [false,true].map(online => {
      const model = [];
      archiveTerminal(model,online);
      return new Float32Array(model);
    }), player: null };
  return archiveRoom;
}
