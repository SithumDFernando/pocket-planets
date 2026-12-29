import { dot, frameAt, local, scale, smooth, unit } from '../math.js?v=mycora-20261229b';

export const mycoraRadius = 25;
export const watershedScale = 1.6;

const radians = Math.PI / 180;
export function mycoraDirection(longitude, latitude) {
  const lon = longitude * radians, lat = latitude * radians;
  return [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)];
}

export function offsetFrom(n, x, y) {
  return unit(local(scale(n, mycoraRadius), frameAt(n), x, y, 0));
}

export const regions = [
  { id: 'M01', name: 'Bloomfields', coordinates: [0, -9], reach: .036, soil: [.47,.66,.23], light: [.68,.78,.31], path: [.83,.64,.35] },
  { id: 'M02', name: 'Elderwood', coordinates: [-70, 30], reach: .066, soil: [.23,.46,.21], light: [.45,.62,.26], path: [.69,.55,.31] },
  { id: 'M03', name: 'Azure Basin', coordinates: [76, 23], reach: -.039, soil: [.26,.55,.39], light: [.48,.70,.37], path: [.72,.66,.42] },
  { id: 'M04', name: 'Verdant Highlands', coordinates: [154, -12], reach: -.041, soil: [.40,.53,.24], light: [.62,.69,.30], path: [.79,.67,.40] },
  { id: 'M05', name: 'Sporewood', coordinates: [-100, -46], reach: 0, soil: [.21,.32,.34], light: [.34,.48,.42], path: [.63,.53,.54] },
  { id: 'M06', name: 'Heartgrove', coordinates: [-119, 32], soil: [.42,.48,.27], light: [.64,.64,.32], path: [.78,.61,.47] }
].map(region => ({ ...region, n: mycoraDirection(...region.coordinates) }));

const [, forest, azure, highlands, fungi, heart] = regions.map(region => region.n);
const at = mycoraDirection;
const arrivalMeadow = at(0,-3.6);
const arrival = (x,y) => offsetFrom([0,0,1],x,y);
export const meadowPoint = (x, y) => offsetFrom(arrivalMeadow, x, y);
export const azurePoint = (x, y) => offsetFrom(azure, x * watershedScale, y * watershedScale);
export const highlandPoint = (x, y) => offsetFrom(highlands, x * watershedScale, y * watershedScale);
export const heartPoint = (x, y) => offsetFrom(heart, x, y);

export function regionWeights(n) {
  const [x,y,z] = n;
  const scores = regions.slice(0,5).map(({ n: anchor, reach }, i) =>
    dot(n,anchor) + reach + .075 * Math.sin(8*x + 5*z + i*1.7) * Math.cos(7*y - 3*z + i));
  const peak = Math.max(...scores);
  const grove = smooth(.839,.939,dot(n,heart) + .012*Math.sin(13*x + 10*y));
  const weights = scores.map(score => smooth(-.22,0,score-peak));
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  return [...weights.map(weight => weight / total * (1-grove)), grove];
}

export const lake = { n: azure, width: 3.23, length: 2.52, level: -.38 };
export const spring = { n: azurePoint(1.18,-3.38), width: .65, length: .57, level: .71 };
export const tarn = { n: highlandPoint(-1.35,1.43), width: .83, length: .63, level: .30 };
export const bridge = [highlandPoint(-.87,.24), highlandPoint(-.02,.24), highlandPoint(.87,.24)];

export const sites = {
  'M01-landing': arrival(2.95,-2.15),
  'M01-flower-arch': meadowPoint(-.72,2.8),
  'M02-root-arch': at(-59,14),
  'M02-encounter': offsetFrom(forest,.65,-.86),
  'M03-shore': azurePoint(-3.36,.40),
  'M04-overlook': highlandPoint(1.3,-2.48),
  'M04-root-bridge': bridge[1],
  'M05-clearing': offsetFrom(fungi,.64,.46),
  'M06-ancient-tree': heartPoint(.5,1.36),
  'M06-clearing': heartPoint(.03,-.75)
};

export const pinkCaps = [meadowPoint(-2.04,2.73), meadowPoint(.64,2.83)];
export const crown = meadowPoint(-.94,4.24);
const landingTrail = meadowPoint(-.37,.78);
const landingApproach = arrival(1.31,-.65);
export const elderArchApproach = at(-48,16);

export const routes = {
  meadowToForest: [arrival(0,0), landingTrail, sites['M01-flower-arch'], crown, at(-22,24),
    at(-39,19), elderArchApproach, sites['M02-root-arch'], sites['M02-encounter']],
  forestToGrove: [sites['M02-encounter'], at(-83,31), at(-99,24), sites['M06-clearing']],
  groveToHighlands: [sites['M06-clearing'], at(-138,31), at(-155,15), at(-179,5),
    highlandPoint(4.5,.97), bridge[2], bridge[1], bridge[0]],
  highlandSwitchback: [bridge[0], highlandPoint(-2.67,-.28), highlandPoint(-3.45,-1.50),
    highlandPoint(-1.68,-2.35), highlandPoint(.1,-1.79), sites['M04-overlook']],
  highlandsToLake: [highlandPoint(-3.45,-1.50), at(131,1), at(115,12),
    azurePoint(3.5,-1.9), azurePoint(3.82,.02), azurePoint(2.66,2.26), azurePoint(.11,2.98),
    azurePoint(-2.49,2.18), sites['M03-shore']],
  lakeToMeadow: [sites['M03-shore'], at(48,32), at(30,17), at(13,11), arrival(0,0)],
  southernLoop: [landingTrail, arrival(-2.17,-.67), meadowPoint(-2.52,-2.1), at(-35,-27), at(-58,-31), at(-76,-44),
    sites['M05-clearing'], at(-131,-44), at(-163,-46), at(168,-34), highlandPoint(4.5,.97)],
  fungalToForest: [sites['M05-clearing'], at(-103,-25), at(-87,-9), at(-78,7), sites['M02-encounter']],
  canopyLoop: [elderArchApproach, at(-47,35), at(-59,42), sites['M02-encounter']],
  sporewoodRidge: [at(-76,-44), at(-82,-58), at(-108,-60), at(-131,-44)],
  landingApproach: [landingTrail, arrival(.61,-.32), landingApproach]
};

export const mycora = {
  id: 'mycora', name: 'Mycora', label: 'Living forest', resource: 'Spores', pickup: 'Spore collected',
  seed: 1573, radius: mycoraRadius, terrainGrid: 74, defaultZoom: 2.35, maxZoom: 5.6, cameraPadding: 10, swatch: '#77ac58',
  sky: ['#234f49','#132b3a','#0b1525'], glow: '#76ca91',
  direction: n => n,
  basin: lake.n, landing: sites['M01-landing'], disembark: landingApproach, guide: arrival(-1.02,-1.32),
  hills: [], shelves: [], routes: Object.values(routes),
  // Version 1 saves store the bit indices. The crown must stay at index 1.
  finds: [landingTrail, crown, sites['M02-encounter'], sites['M06-clearing'], sites['M03-shore'],
    sites['M04-overlook'], sites['M05-clearing'], at(-163,-46)]
};

export const mycoraDetails = {
  landmark: sites['M06-ancient-tree'],
  resident: { name: 'Wisp', at: arrival(4.8,.65), observe: true, lines: [
    'A lantern beetle drifts out of the leaf shade. Its wings brighten in short, quiet pulses.'
  ] }
};
