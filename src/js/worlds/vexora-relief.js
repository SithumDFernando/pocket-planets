import { clamp, dot, mix, smooth, sub } from '../math.js?v=mycora-20261229b';
import { districtFrame, districtOffsets, districts, vexoraDirection } from './vexora-layout.js?v=mycora-20261229b';

// Each spine joins shoulders, summits and low saddles in surface coordinates.
const spines = [
  [[[53,14],1.3,5.8], [[66,6],3.1,6.8], [[76,3],3.5,6.7], [[84,2],.85,5.6],
    [[95,7],3.9,7.2], [[108,9],3.0,6.8], [[120,2],1.7,5.9], [[127,-5],.65,5.0]],
  [[[62,-27],.85,5.0], [[72,-35],2.25,6.8], [[86,-38],1.25,6.3],
    [[99,-39],.75,5.7], [[110,-35],2.8,6.4], [[126,-27],1.86,5.9]],
  [[[-92,-63],1.00,5.3], [[-101,-54],2.65,6.4], [[-114,-48],2.9,6.7],
    [[-125,-51],.85,5.4], [[-137,-49],3.25,7.3], [[-150,-39],2.6,6.0], [[-158,-31],.85,5.5]],
  [[[43,-67],.72,5.3], [[65,-71],2.38,6.5], [[91,-73],2.75,6.8],
    [[114,-73],1.29,6.0], [[138,-65],2.28,5.9], [[154,-59],.72,4.7]]
];

const segments = spines.flatMap(spine => spine.slice(1).map(([end,high,outer],i) => {
  const [start,low,inner] = spine[i];
  const a = vexoraDirection(start);
  const delta = sub(vexoraDirection(end),a);
  return {a,delta,length:dot(delta,delta),low,high,inner,outer};
}));

export function ridgeHeight(n, radius) {
  let height = 0;
  for (const {a,delta,length,low,high,inner,outer} of segments) {
    if (dot(n,a) < .78) continue;
    const [x,y,z] = sub(n,a);
    const t = clamp((x*delta[0]+y*delta[1]+z*delta[2])/length,0,1);
    const gap = radius * Math.hypot(x-t*delta[0],y-t*delta[1],z-t*delta[2]);
    const flank = 1-smooth(.35,mix(inner,outer,t),gap);
    const crest = mix(low,high,t);
    height = Math.max(height,crest*flank);
  }
  return height;
}

const crashFrame = districtFrame(districts.crash);

export function impactBowl(n) {
  if (dot(n,crashFrame.n) < .93) return [0,0,0];
  const [x,y] = districtOffsets(n,crashFrame);
  const radius = Math.hypot((x+.17*y)/4.5,(y-.10*x)/3.65);
  const floor = 1-smooth(.39,.94,radius);
  const rim = (1-smooth(.09,.31,Math.abs(radius-.93))) * smooth(-3.6,1.75,x);
  return [-.82*floor+.74*rim,floor,rim];
}
