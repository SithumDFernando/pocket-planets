import { dot, frameAt, mix, smooth } from '../math.js?v=mycora-20261229b';
import { mycoraDirection, mycoraRadius, offsetFrom } from './mycora-layout.js?v=mycora-20261229b';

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
