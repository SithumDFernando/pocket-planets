import { blend, clamp, cross, distance, dot, frameAt, mix, smooth, sub, unit } from '../math.js?v=mycora-20261229b';
import { lake, mycoraDirection, mycoraRadius, offsetFrom, tarn } from './mycora-layout.js?v=mycora-20261229b';

// The profiles are in surface units. The mesh and terrain sample the same basin and inlet.
export const watersheds = [
  { at: [33,-24], width: 6.3, length: 4.4, level: -.52, seed: 1, tint: [.12,.79,.73] },
  { at: [-21,53], width: 5.0, length: 3.8, level: -.66, seed: 3, tint: [.22,.79,.64] },
  { at: [145,32], width: 7.1, length: 5.1, level: -.62, seed: 5, tint: [.11,.71,.85] },
  { at: [123,-22], width: 3.9, length: 4.0, level: -.20, seed: 7, tint: [.18,.77,.80] },
  { at: [-145,-17], width: 5.3, length: 4.5, level: -.78, seed: 9, tint: [.31,.68,.92] },
  { at: [73,-52], width: 6.3, length: 4.7, level: -.36, seed: 11, tint: [.15,.75,.72] }
].map(({at,...profile}) => {
  const n = mycoraDirection(...at);
  return {...profile, n, axes: frameAt(n)};
});

export function watershedPoint(basin,x,y) {
  return offsetFrom(basin.n,x,y);
}

export function shoreScale(basin,angle) {
  return 1 + .12*Math.sin(angle*3 + basin.seed) + .065*Math.cos(angle*5 - basin.seed);
}

function basinCoordinates(n,basin) {
  const [right,forward] = basin.axes;
  const d = mycoraRadius/dot(n,basin.n);
  return [dot(n,right)*d,dot(n,forward)*d];
}

export function watershedEdge(basin,x,y) {
  const u = x/basin.width, v = y/basin.length;
  return Math.hypot(u,v)/shoreScale(basin,Math.atan2(v,u));
}

export function watershedInlet(basin,t) {
  const x = .72 + 1.1*Math.sin(t*3.4+basin.seed*.43);
  const y = basin.length*(.60+.58*t)+2.75*t;
  const lip = .37*t + .72*smooth(.48,.72,t) + .50*smooth(.77,1,t);
  return { x, y, level: basin.level+lip, width: mix(.74,.32,t) };
}

export function watershedHeight(n,height) {
  for (const basin of watersheds) {
    if (dot(n,basin.n) < .89) continue;
    const [x,y] = basinCoordinates(n,basin);
    const edge = watershedEdge(basin,x,y);
    const bed = basin.level + mix(-.94,.78,smooth(.57,1.16,edge));
    height = mix(height,bed,1-smooth(1.04,1.36,edge));

    const start = basin.length*.60;
    const end = basin.length*1.18+2.75;
    if (y < start-.2 || y > end+1) continue;
    const t = (y-start)/(end-start);
    const creek = watershedInlet(basin,Math.max(0,Math.min(t,1)));
    const offset = Math.abs(x-creek.x);
    const channel = (1-smooth(creek.width*.62,creek.width+1,offset)) *
      smooth(-.08,.10,t)*(1-smooth(.97,1.15,t));
    const bank = creek.level+mix(-.22,.94,smooth(.35,1.4,offset));
    height = mix(height,bank,channel);
  }
  return height;
}

export function watershedColor(n,color,trail) {
  for (const basin of watersheds) {
    if (dot(n,basin.n) < .94) continue;
    const [x,y] = basinCoordinates(n,basin);
    const edge = watershedEdge(basin,x,y);
    const bank = smooth(.76,.91,edge)*(1-smooth(1.02,1.22,edge));
    if (bank) return color.map((value,i) => mix(value,[.45,.56,.46][i],bank*.82*(1-trail)));
  }
  return color;
}

// Each link runs into both wet beds. The inlet cascades remain local tributaries.
const [meadowPool, northPool, eastPool, ridgePool, sporePool, southPool] = watersheds;
export const waterLinks = [
  [lake, meadowPool, [[58,-2]], .65],
  [meadowPool, southPool, [[40,-42]], .62],
  [southPool, ridgePool, [[99,-51]], .67],
  [ridgePool, tarn, [[136,-28]], .57],
  [tarn, eastPool, [[166,9],[154,19]], .64],
  [eastPool, northPool, [[109,55],[65,70],[12,67]], .69],
  [northPool, sporePool, [[-65,65],[-112,54],[-144,17]], .62]
].map(([from,to,bends,width], link) => {
  const anchors = [from.n,...bends.map(point => mycoraDirection(...point)),to.n];
  const points = [anchors[0]];
  for (let i=1; i<anchors.length; i++) {
    const start = anchors[i-1], end = anchors[i];
    const side = unit(cross(start,end));
    const steps = Math.ceil(distance(start,end,mycoraRadius)/2.5);
    for (let j=1; j<=steps; j++) {
      const t = j/steps;
      const turn = Math.sin(Math.PI*t)*(.63*Math.sin(t*7+link)+.47);
      points.push(unit(blend(blend(start,end,t),side,turn*.04)));
    }
  }
  return points.map((n,i) => [n,width*(1+.15*Math.sin(i*1.32+link))]);
});

const channels = waterLinks.flatMap(points => points.slice(1).map(([end,endWidth],i) => {
  const [start,width] = points[i];
  const delta = sub(end,start);
  return { start, delta, invLength: 1/dot(delta,delta), width, endWidth };
}));

export function streamBank(n) {
  let bed = 0;
  for (const {start,delta,invLength,width,endWidth} of channels) {
    if (dot(n,start) < .984) continue;
    const dx = n[0]-start[0], dy = n[1]-start[1], dz = n[2]-start[2];
    const t = clamp((dx*delta[0]+dy*delta[1]+dz*delta[2])*invLength,0,1);
    const gap = Math.hypot(dx-t*delta[0],dy-t*delta[1],dz-t*delta[2])*mycoraRadius;
    const reach = mix(width,endWidth,t);
    bed = Math.max(bed,1-smooth(reach*.5,reach+1.04,gap));
  }
  return bed;
}
