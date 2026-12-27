import { cross, dot, local, scale, unit } from '../math.js';

const degrees = Math.PI / 180;
const radius = 34;

export function vexoraDirection([longitude, latitude]) {
  const lon = longitude * degrees;
  const lat = latitude * degrees;
  return [Math.sin(lon) * Math.cos(lat), Math.sin(lat), Math.cos(lon) * Math.cos(lat)];
}

export function districtPoint(site, x = 0, y = 0) {
  const n = vexoraDirection(site);
  const lon = site[0] * degrees;
  const east = [Math.cos(lon), 0, -Math.sin(lon)];
  return unit(local(scale(n, radius), [east, cross(n, east), n], x, y, 0));
}

export function siteCoordinates(site, x, y) {
  const [east, up, north] = districtPoint(site, x, y);
  return [Math.atan2(east,north) / degrees, Math.asin(up) / degrees];
}

export const districts = {
  crash: [5,-8],
  village: [-43,29],
  workshop: [-65,-31],
  industrial: [-126,24],
  basin: [155,-25]
};

const { crash, village, workshop, industrial, basin } = districts;
const at = siteCoordinates;
export const landmarks = {
  antenna: [24,21],
  dryRidge: [44,31],
  manor: at(industrial,-9,7),
  mine: at(basin,2,12),
  crane: at(basin,6,3),
  wreck: at(basin,1,.3),
  territory: at(basin,-4,-5)
};
const { antenna, dryRidge, manor, mine } = landmarks;

// Each material has a regional weight and blends into adjacent ground. The outpost
// occupies a smaller catchment, with a compact hardpack pad inside it.
export const regionMaterials = [
  [crash, .00, [.65,.48,.35], [.36,.31,.29], [.76,.62,.47]],
  [village, .22, [.68,.55,.42], [.51,.36,.31], [.76,.64,.51]],
  [workshop, -.095, [.55,.49,.41], [.35,.38,.36], [.65,.58,.48]],
  [industrial, .067, [.53,.35,.28], [.31,.31,.34], [.66,.46,.35]],
  [basin, -.083, [.50,.38,.33], [.32,.25,.25], [.65,.54,.44]]
].map(([site,bias,soil,rock,path]) => ({ n: vexoraDirection(site), bias, soil, rock, path }));

export function regionScore(n, region) {
  return dot(n, region.n) + region.bias;
}

const crashGate = at(crash,-2.5,.05);
const villageGate = at(village,12,0);
const villageWest = at(village,-12,0);
const yardGate = at(workshop,0,-4.7);
const worksGate = at(industrial,0,-4.9);
const ramp = at(basin,13,-4.8);
const mineEntry = at(basin,-1.2,8.65);
const antennaApproach = at(antenna,0,-1.7);
const bypass = [[146,-47], at(basin,-7,-13), at(basin,1,-13), at(basin,10,-10), ramp];

export const roads = [
  [[0,0],at(crash,-1.4,3.1),crashGate,[-12,-4],[-20,6],at(village,15,-5),at(village,15,0),villageGate,villageWest],
  [at(village,-7,-8.2),at(village,-7,6.0),at(village,9,6.0),at(village,9,-5.2),at(village,-7,-5.2)],
  [villageWest,[-66,33],[-88,35],[-110,28],[-111,16],at(industrial,7,-5.5),worksGate,at(industrial,-10,-4.5)],
  [at(village,-7,-8.2),[-53,11],[-57,-10],[-52,-20],at(workshop,7.45,-3.9),yardGate],
  [yardGate,[-66,-42],[-51,-48],[-29,-47],[-12,-37],[-5,-24],crashGate],
  [worksGate,[-132,1],[-153,-15],[-173,-27],[171.5,-39.2],ramp,at(basin,9,-2),at(basin,7,.4)]
];

export const tracks = [
  [at(crash,-1.4,3.1),[11,10],[14,19],antennaApproach,[34,24],dryRidge,[63,34],[88,29],[113,15],at(basin,-8.1,14),at(basin,-7.7,11.5),at(basin,-3.7,9.7),mineEntry],
  [at(crash,3.1,-4.0),[22,-26],[52,-39],[81,-48],[116,-51],...bypass],
  [yardGate,[-87,-53],[-116,-60],[-151,-53],[170,-40.3],[171.5,-39.2]],
  [at(industrial,-10,-4.5),at(industrial,-12,2),at(industrial,-9,3.65),at(industrial,-15.5,2.6),[-155,37],[-150,42],[-178,52],[155,39],at(basin,-8.1,14),at(basin,-7.7,11.5),at(basin,-3.7,9.7),mineEntry],
  [mineEntry,at(basin,-3.5,9.5),at(basin,-6,8),at(basin,-7,5),at(basin,-5,2),at(basin,-2.1,-.55)],
  [mineEntry,at(basin,2.0,8.15),at(basin,5.1,8.55),at(basin,8.75,9.85),at(basin,12,7),at(basin,14,2),ramp],
  [at(village,9,6),[-14,54],[37,63],[72,62]],
  [[52,-39],[37,-23],[38,-5],[48,7],dryRidge]
];

export const npcSites = [
  ['NPC-01', 'Crash witness', at(village,10.8,1.5), 0],
  ['NPC-02', 'Village resident', at(village,1.3,2.85), 1],
  ['NPC-03', 'Elder', at(village,-5.60,6.48), 2],
  ['NPC-04', 'Supplies merchant', at(village,3.9,3.15), 3],
  ['NPC-05', 'Ordinary resident', at(village,-3.5,-5.45), 1],
  ['NPC-06', 'Rivet', at(workshop,2.36,-2.76), null],
  ['NPC-07', 'Mechanic assistant', at(workshop,-2.65,-3.0), 3],
  ['NPC-08', 'Retired industrial worker', at(industrial,5.15,-3.9), 2],
  ['NPC-09', 'Salvage keeper', at(basin,9.55,.3), 0],
  ['NPC-10', 'Travelling explorer', [31,23], 3]
];

// Optional terrain destinations and vegetation belts. Each cluster follows a local
// bank or ridge; individual plants and stones are placed along that formation.
export const outcrops = [
  [dryRidge, 4, 7, 1.1], [[52,-9], 5, 5, .45], [[17,-32], 6, 6, -.25], [[9,36], 4, 6, .44], [[37,-28], 5, 4, -.7], [[29,-12], 6, 4, -.85], [[-13,20], 4, 5, .3],
  [[74,-32], 6, 7, .45], [[96,-43], 5, 4, .1], [[118,-62], 6, 5, -.5],
  [[72,65], 6, 7, -.3], [[14,59], 6, 7, .30], [[-72,56], 5, 5, -.64],
  [[-88,19], 5, 3, .30], [[-26,-34], 5, 6, -.4], [[-51,-58], 5, 3, 1.4],
  [[-104,-24], 6, 4, .9], [[-138,-51], 5, 3, .4], [[-133,49], 5, 2, -.5],
  [[-166,20], 6, 3, .6], [[163,33], 6, 3, -.45], [[121,43], 5, 5, .6]
];

// The order and eight-bit save mask are stable. Index 1 is the drive coupler.
export const vexora = {
  id: 'vexora', name: 'Vexora', label: 'Forgotten junkyard', resource: 'Salvage', pickup: 'Salvage recovered',
  seed: 852, phase: 0, relief: 1.45, radius, terrainGrid: 66, defaultZoom: 2.75, maxZoom: 5.3, direction: vexoraDirection, twilight: [.77,.80,.89], swatch: '#b97550',
  sky: ['#344852','#192630','#0d151f'],
  palette: [[.49,.36,.30],[.62,.46,.36],[.34,.29,.28],[.60,.46,.35],[.72,.58,.44]],
  ship: crash, basin, routes: roads, tracks,
  hills: [
    [at(crash,.1,3.5),.95,3.8], [[13,-20],1.2,7], [dryRidge,2.1,11], [antenna,1.65,7],
    [[34,37],1.5,8], [[17,-31],1.20,8], [[29,-12],.87,7], [[-13,20],.95,8], [[49,52],1.8,11], [[87,49],2.1,13], [[114,54],1.5,10],
    [[78,11],-.88,12], [[58,-6],1.65,11], [[75,-25],2.10,13], [[110,-37],1.35,10],
    [[91,-56],1.75,10], [[63,-60],1.6,13], [[30,-54],-.75,11], [[15,-40],1.45,11],
    [[-26,-32],1.6,10], [[-92,-22],1.9,11], [[-111,-33],-.95,12],
    [[-105,-49],1.72,13], [[-139,-57],1.4,10], [[-162,-49],1.5,9],
    [[-172,17],2.2,12], [[-150,54],1.50,11], [[-120,52],1.64,10],
    [[-88,21],1.35,11], [[-81,55],1.85,12], [[-46,59],.98,12],
    [[-10,49],1.55,12], [[12,64],2.12,13], [[167,38],1.42,11]
  ],
  shelves: [[manor,1.10,3.5,6.7], [antenna,1.57,2.0,4.1], [at(basin,-6,9),.49,1.25,3.5]],
  pads: [
    [at(crash,3.4,-1.0),.16,2.2,3.9], [village,.24,11,15.2], [workshop,.38,6.3,9.6],
    [industrial,.31,7.0,10.3], [mine,.30,2.65,4.8]
  ],
  impact: ['impact', at(crash,-.6,2.8), 6.3, 1.10, .91],
  finds: [at(crash,-2.9,2.15), at(basin,6.95,1.4), at(workshop,3.70,-3.7),
    at(industrial,-2.05,-4.45), at(basin,-2.1,-.55), at(basin,.35,8.13),
    at(industrial,-9,3.65), at(village,-5.35,5.95)]
};

export const vexoraDetails = {
  terrain: ['crater', basin, 15.5, 13.4, -.24],
  landmark: at(workshop,-2.75,-.55),
  resident: { name: 'Rivet', at: npcSites[5][2], lines: [
    'I keep the old salvage lift moving. The good parts turn up where the ground buckled around the impact.',
    'The crash site is downhill from here. See the orange wings? That’s your ship.'
  ] }
};
