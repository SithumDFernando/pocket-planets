import { clamp, cross, dot, mix, smooth } from '../math.js';
import { districts, vexoraDirection } from './vexora-layout.js';

// Station offsets in each local tangent plane. A zero water width breaks the
// surface at gravel crossings while keeping the eroded channel continuous.
export const drainage = [
  { site: districts.village, stations: [
    [2.8,-9.15,0,1.25], [5.5,-9.82,.49,1.56], [7.28,-9.95,.35,1.64], [8.56,-9.27,0,1.49],
    [9.5,-10.2,.62,1.79], [10.6,-12.28,.55,1.65], [12.8,-13.23,.73,1.85],
    [15.8,-14.35,.48,1.48], [17.9,-16.55,.82,1.80], [21.5,-17.9,.54,1.64], [23.3,-19.5,0,1.02]
  ] },
  { site: districts.workshop, stations: [[9.0,-9.85,0,1.4],[10.7,-10.2,.61,1.37],[12.2,-10.5,0,1.3]] },
  { site: districts.industrial, stations: [[9.2,3.35,0,1.38],[10.65,1.85,.54,1.36],[11.8,-.2,.40,1.18],[12.5,-1.4,0,1.21]] }
];

const beds = drainage.map(({site,stations}) => {
  const n = vexoraDirection(site);
  const longitude = site[0] * Math.PI / 180;
  const east = [Math.cos(longitude),0,-Math.sin(longitude)];
  const north = cross(n,east);
  const extent = Math.max(...stations.map(([x,y,,bank]) => Math.hypot(x,y)+bank));
  const segments = stations.slice(1).map(([endX,endY,endWater,endBank],i) => {
    const [x,y,water,bank] = stations[i];
    const dx = endX-x, dy = endY-y;
    return {x,y,water,bank,dx,dy,lengthSquared:dx*dx+dy*dy,endWater,endBank};
  });
  return {n,east,north,extent,segments};
});

export function drainageWeight(n, radius) {
  let weight = 0;
  for (const bed of beds) {
    const alignment = dot(n,bed.n);
    if (alignment < .74) continue;
    const x = dot(n,bed.east)*radius/alignment;
    const y = dot(n,bed.north)*radius/alignment;
    if (x*x+y*y > bed.extent*bed.extent) continue;
    for (const segment of bed.segments) {
      const tx = x-segment.x, ty = y-segment.y;
      const t = clamp((tx*segment.dx+ty*segment.dy)/segment.lengthSquared,0,1);
      const gap = Math.hypot(tx-t*segment.dx,ty-t*segment.dy);
      const bank = mix(segment.bank,segment.endBank,t);
      const water = mix(segment.water,segment.endWater,t);
      weight = Math.max(weight, (1-smooth(.2,bank,gap)) * mix(.59,1,smooth(0,.55,water)));
    }
  }
  return weight;
}
