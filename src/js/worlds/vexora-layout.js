import { cross, dot, local, scale } from '../math.js?v=mycora-20261229b';

const degrees = Math.PI / 180;
const radius = 28;

export function vexoraDirection([longitude, latitude]) {
  const lon = longitude * degrees;
  const lat = latitude * degrees;
  return [Math.sin(lon) * Math.cos(lat), Math.sin(lat), Math.cos(lon) * Math.cos(lat)];
}

export function districtFrame(site) {
  const n = vexoraDirection(site);
  const lon = site[0] * degrees;
  const east = [Math.cos(lon),0,-Math.sin(lon)];
  return { n, east, north: cross(n,east) };
}

const layoutReferenceRadius = 34;

export function districtPoint(site, x = 0, y = 0) {
  const { n, east, north } = districtFrame(site);
  // Preserve the east/north spacing of the authored 34-unit district plans.
  // The shorter sphere changes the radial coordinate and the travel between
  // anchors, leaving local paths, footprints and the village lots full-size.
  const projection = layoutReferenceRadius / Math.hypot(layoutReferenceRadius,x,y);
  const u = x * projection, v = y * projection;
  const height = Math.sqrt(radius*radius-u*u-v*v);
  return scale(local(scale(n,height),[east,north,n],u,v,0),1/radius);
}

export function districtOffsets(point, { east, north }) {
  const u = dot(point,east)*radius, v = dot(point,north)*radius;
  const projection = Math.sqrt(layoutReferenceRadius*layoutReferenceRadius-u*u-v*v)/layoutReferenceRadius;
  return [u/projection,v/projection];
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
  manor: at(industrial,-12,8.5),
  mine: at(basin,2,12),
  crane: at(basin,7.7,3.9),
  wreck: at(basin,.75,-1.75),
  territory: at(basin,-4,-5)
};
const { antenna, dryRidge, manor, mine } = landmarks;

// Each material has a regional weight and blends into adjacent ground. The outpost
// occupies a smaller catchment, with a compact hardpack pad inside it.
export const regionMaterials = [
  [crash, .00, [.65,.48,.35], [.36,.31,.29], [.76,.62,.47]],
  [village, .22, [.64,.49,.37], [.46,.39,.35], [.74,.60,.46]],
  [workshop, -.095, [.42,.47,.46], [.29,.35,.36], [.54,.57,.53]],
  [industrial, .067, [.64,.36,.25], [.40,.26,.23], [.68,.46,.34]],
  [basin, -.083, [.59,.50,.41], [.43,.38,.34], [.70,.60,.47]]
].map(([site,bias,soil,rock,path]) => ({ n: vexoraDirection(site), bias, soil, rock, path }));

export function regionScore(n, region) {
  return dot(n, region.n) + region.bias;
}

// Lots step uphill around the market and turn toward different lanes and yards.
const villageLots = [
  [-15,7,-14.7,4.0,7,.51], [-11.9,4.6,-10.8,1.4,0,.38],
  [-16.5,-.8,-16,2.7,3,.16], [-12.6,-4.8,-9,-4.9,5,.17],
  [-6.7,-8.9,-4.9,-6.2,2,.12], [-2.7,-10.5,-2.5,-6.9,6,.18],
  [5.3,-5.35,5.9,-2.3,4,.20], [14.0,3.9,12.0,1.6,1,.36],
  [11.9,8.3,8.7,6.8,9,.57], [9.6,12.9,6.6,11.4,11,.79],
  [1.8,10.4,2.2,7.0,13,.69], [-1.25,14.1,-4.5,11.5,8,.96],
  [-8.4,10.1,-6.3,12.7,10,.68], [-13.6,16.1,-12.7,12.8,12,1.06]
];
const inVillage = ([x,y]) => at(village,x,y);
export const villageHouses = villageLots.map(([x,y,frontX,frontY,style]) =>
  [inVillage([x,y]),inVillage([frontX,frontY]),style]);

const crashGate = at(crash,-2.5,.05);
const marketJunction = [1,-1.2];
const southJunction = [-7,.7];
const villageStreet = [[19,-4.8],[15.8,-2.1],[12.2,-1.65],[8.7,-.35],[4.4,-.85],
  marketJunction,[-3.6,-.1],southJunction,[-12,.8],[-17.2,3.4]];
const villageWest = inVillage(villageStreet.at(-1));
const villageSouth = [southJunction,[-8.7,-4.7],[-10.1,-8.1],[-9.2,-12.5]];
const villageHill = [marketJunction,[-.7,2.4],[-2.4,5.9],[-4.4,9.9],
  [-6.5,13.2],[-10.8,13.3],[-14.4,12.8]];
const yardGate = at(workshop,0,-4.7);
const worksGate = at(industrial,0,-4.9);
const ramp = at(basin,13,-4.8);
const mineEntry = at(basin,-1.2,8.65);
const antennaApproach = at(antenna,0,-1.7);
const bypass = [[146,-47], at(basin,-7,-13), at(basin,1,-13), at(basin,10,-10), ramp];

export const roads = [
  [[0,0],at(crash,-1.4,3.1),crashGate,[-12,-4],at(village,23,-9.5),...villageStreet.map(inVillage)],
  villageHill.map(inVillage),
  [villageWest,at(village,-21,6),[-93,36],at(industrial,13.75,5.75),at(industrial,13,-3.2),at(industrial,10,-6.3),at(industrial,7,-5.5),worksGate,at(industrial,-10,-4.5)],
  [...villageSouth.map(inVillage),[-54,-10.4],at(workshop,9.66,5.85),at(workshop,10.75,-.25),at(workshop,7.45,-3.9),yardGate],
  [yardGate,[-66,-42],[-51,-48],[-29,-47],[-12,-37],[-5,-24],crashGate],
  [worksGate,[-132,1],[-153,-15],[-173,-30],[171.5,-39.2],ramp,at(basin,11.85,-3.68),at(basin,11.95,-.67),at(basin,9,-2),at(basin,7,.4)]
];

export const tracks = [
  [at(crash,-1.4,3.1),[11,10],[14,19],antennaApproach,[34,24],dryRidge,[63,34],[88,29],[113,15],at(basin,-8.1,14),at(basin,-7.7,11.5),at(basin,-3.7,9.7),mineEntry],
  [at(crash,3.1,-4.0),[22,-26],[52,-39],[81,-48],[116,-51],...bypass],
  [yardGate,[-87,-53],[-116,-60],[-151,-53],[170,-40.3],[171.5,-39.2]],
  [at(industrial,-10,-4.5),at(industrial,-14,1.35),at(industrial,-12,5.2),at(industrial,-19.5,4.75),at(industrial,-21.5,12.8),[-165,49],[-178,52],[155,39],at(basin,-8.1,14),at(basin,-7.7,11.5),at(basin,-3.7,9.7),mineEntry],
  [mineEntry,at(basin,-3.5,9.5),at(basin,-6,8),at(basin,-7,5),at(basin,-5,2),at(basin,-2.1,-.55)],
  [mineEntry,at(basin,2,8.15),at(basin,5.1,8.55),at(basin,8.75,9.85),at(basin,12,7),at(basin,14,2),ramp],
  [[8.7,-.35],[10.15,3.5],[7.9,6.8],[6.25,10.9],[4.55,15.4]].map(inVillage).concat([[-14,57],[37,63],[72,62]]),
  [[52,-39],[37,-23],[38,-5],[48,7],dryRidge],
  [[-8.7,-4.7],[-3.2,-6.35],[2.7,-7.1],[8.55,-9.25],[13.2,-9.6],[16.6,-7.8],[19,-4.8]].map(inVillage),
  [[-14.4,12.8],[-18.7,13.6],[-22.4,12.8],[-25.9,10.5],[-21,6]].map(inVillage),
  [at(basin,-5,2),at(basin,-1,2.6),at(basin,3.8,1.9),at(basin,7,.4)],
  [at(basin,12,7),at(basin,14.28,6.98),at(basin,15.6,6.82)],
  [[88,29],[86,17],[84,3],[86,-8],[90,-18],[87,-29],[81,-48]],
  [[90,-18],[100,-22],[108,-26],[111,-35],[116,-51]],
  [[-116,-60],[-123,-54],[-126,-49],[-124,-42],[-118,-37],[-111,-33]],
  [[116,-51],[109,-61],[107,-67],[114,-71],[125,-74]]
];

// Reserved cast locations for future story work. Only Rivet is instantiated.
export const npcSites = [
  ['NPC-01', 'Crash witness', at(village,14.65,.18)],
  ['NPC-02', 'Village resident', at(village,1.65,.95)],
  ['NPC-03', 'Elder', at(village,-5.60,7.04)],
  ['NPC-04', 'Supplies merchant', at(village,6.40,1.90)],
  ['NPC-05', 'Ordinary resident', at(village,-8.55,-.6)],
  ['NPC-06', 'Rivet', at(workshop,3.8,-1.95)],
  ['NPC-07', 'Mechanic assistant', at(workshop,-4.75,-2.8)],
  ['NPC-08', 'Retired industrial worker', at(industrial,7.55,-3.12)],
  ['NPC-09', 'Salvage keeper', at(basin,9.55,.3)],
  ['NPC-10', 'Travelling explorer', [31,23]]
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
  seed: 852, phase: 0, relief: 1.45, radius, terrainGrid: 66, defaultZoom: 2.29, maxZoom: 5.3, direction: vexoraDirection, twilight: [.77,.80,.89], swatch: '#b97550',
  sky: ['#344852','#192630','#0d151f'],
  palette: [[.49,.36,.30],[.62,.46,.36],[.34,.29,.28],[.60,.46,.35],[.72,.58,.44]],
  ship: crash, basin, routes: roads, tracks,
  hills: [
    [at(workshop,-9.15,1.35),1.68,5.35], [at(workshop,-7.65,7.1),2.12,5.9],
    [at(workshop,-2.15,9.3),1.62,5.45], [at(industrial,-7.85,-.1),1.12,4.6],
    [at(basin,12.55,6.18),.75,3.8],
    [at(crash,.1,3.5),.95,3.8], [[13,-20],1.2,7], [dryRidge,2.1,11], [antenna,1.65,7],
    [[34,37],1.5,8], [[17,-31],1.20,8], [[29,-12],.87,7], [[-13,20],.95,8], [[49,52],1.8,11], [[87,49],2.1,13], [[114,54],1.5,10],
    [[78,11],-.88,12], [[58,-6],1.65,11], [[75,-25],2.10,13], [[110,-37],1.35,10],
    [[91,-56],1.75,10], [[63,-60],1.6,13], [[30,-54],-.75,11], [[15,-40],1.45,11],
    [[-26,-32],1.6,10], [[-92,-22],1.9,11], [[-111,-33],-.95,12],
    [[-105,-49],1.72,13], [[-139,-57],1.4,10], [[-162,-49],1.5,9],
    [[-172,17],2.2,12], [[-150,54],1.50,11], [[-120,52],1.64,10],
    [[-88,21],1.35,11], [[-81,55],1.85,12], [[-46,59],.98,12],
    [at(village,-5,15),1.16,11], [at(village,-23,12),-.57,7.3], [[-10,49],1.55,12], [[12,64],2.12,13], [[167,38],1.42,11]
  ],
  shelves: [[at(basin,15.6,6.82),.85,1.55,4.2], [at(basin,14,2),.96,1.3,3.8], [manor,1.10,3.5,6.7], [antenna,1.57,2.0,4.1], [at(basin,-6,9),.49,1.25,4.8]],
  pads: [
    [at(crash,6.2,-1.15),.14,2.55,4.9], [at(village,2.15,1.1),.28,5.80,9.3],
    ...villageLots.map(([x,y,,,,height]) => [at(village,x,y),height,1.95,3.25]),
    [workshop,.38,7.85,11.4], [at(workshop,10.4,-7.6),.38,2,4.5],
    [industrial,.31,7.0,10.3], [at(industrial,8.1,.8),.45,2.3,4.1], [mine,.30,2.65,4.8]
  ],
  impact: ['impact', at(crash,-.7,3.05), 5.15, 1.32, 1.13],
  finds: [at(crash,-2.9,2.15), at(basin,6.95,1.4), at(workshop,3.70,-3.7),
    at(industrial,-2.05,-4.45), at(basin,-2.1,-.55), at(basin,.35,8.13),
    at(industrial,-12,5.2), at(village,-3.8,6.35)]
};

export const vexoraDetails = {
  terrain: ['crater', basin, 16.8, 13.85, -.24],
  landmark: at(workshop,-5.05,.1),
  resident: { name: 'Rivet', at: npcSites[5][2], lines: [
    'I keep the old salvage lift moving. The good parts turn up where the ground buckled around the impact.',
    'The crash site is downhill from here. See the orange wings? That’s your ship.'
  ] }
};
