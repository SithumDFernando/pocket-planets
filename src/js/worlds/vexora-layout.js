import { cross, local, scale, unit } from '../math.js';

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

export const districts = {
  crash: [5, -4],
  village: [-18, -6],
  workshop: [-29, 16],
  factory: [-62, -15],
  crater: [-104, -22],
  mine: [-155, -11],
  mansion: [151, -5],
  wilderness: [76, 18]
};

const { crash, village, workshop, factory, crater, mine, mansion, wilderness } = districts;
// Each branch ends at an actual junction. Coordinates are longitude and latitude in degrees.
const eastFork = [26, -8];
const westVillage = [-30, -7];
const worksJunction = [-54, -12];
const craterOverlook = [-88, -15];
const mineApproach = [-145, -15];
const mansionTurn = [143, 3];
const dryFork = [101, 18];

const roads = [
  [[8,-7], [0,-6], village, westVillage],
  [westVillage, [-43,-9], worksJunction, [-63,-10], [-71,-11], craterOverlook],
  [westVillage, [-34,4], [-30,10], workshop],
  [craterOverlook, [-97,-11], [-110,-14], [-124,-18], mineApproach, [-157,-18]],
  [[-157,-18], [-174,-12], [172,-11], [158,-12], [145,-14]],
  [[145,-14], [140,-7], mansionTurn, [124,13], dryFork, wilderness, [53,10], eastFork, [8,-7]]
];
const tracks = [
  [worksJunction, [-56,-23], [-65,-27], [-72,-28], [-85,-27], [-92,-24], crater, [-116,-23], [-124,-18]],
  [westVillage, [-36,-25], [-56,-46], [-105,-51], [-142,-34], mineApproach],
  [workshop, [-37,15], [-46,40], [-83,58], [-149,56], [164,31], mansionTurn],
  [eastFork, [26,11], [40,25], [59,28], [67,18], wilderness],
  [dryFork, [108,2], [123,-14], [145,-14]]
];

// Index 1 is the existing drive coupler. The order and eight-bit save mask are stable.
export const vexora = {
  id: 'vexora', name: 'Vexora', label: 'Forgotten junkyard', resource: 'Salvage', pickup: 'Salvage recovered',
  seed: 852, phase: 0, relief: 1.45, radius, terrainGrid: 66, defaultZoom: 2.75, maxZoom: 5.3, direction: vexoraDirection, twilight: [.77,.80,.89], swatch: '#b97550',
  sky: ['#344852','#192630','#0d151f'],
  palette: [[.49,.36,.30],[.62,.46,.36],[.34,.29,.28],[.60,.46,.35],[.72,.58,.44]],
  ship: crash, basin: crater,
  routes: roads, tracks,
  hills: [
    [[21,-24],1.32,9], [[-8,27],1.65,10], [[-48,40],1.9,13],
    [[-80,-34],1.6,10], [[-123,7],2.1,13], [[-161,-5],2.25,8.6],
    [[158,5],1.12,9], [[111,30],2.13,12], [[62,37],1.68,11],
    [[56,-28],1.76,15], [[-177,-46],2,13], [[-30,-55],1.4,11], [[-15,68],2.07,14]
  ],
  shelves: [[[143,-4],.97,4.2,8.7], [craterOverlook,.85,2.3,6.4]],
  pads: [
    [village,.16,8,11], [workshop,.37,5.8,8.8], [factory,.19,5.9,9.2],
    [[-155,-13],.30,2.65,4.8]
  ],
  impact: ['impact', [7,-2], 4.8, 1.51, .59],
  finds: [[-7,-6], craterOverlook, [-27,10], [-69,-20],
    [-103,-22], [145,-9], [-150,-16], [73,19]]
};

export const vexoraDetails = {
  terrain: ['crater', crater, 10.1, 8.3, -.17],
  landmark: [-25.4,16],
  resident: { name: 'Rivet', at: [-26,12.7], lines: [
    'I keep the old salvage lift moving. The good parts turn up where the ground buckled around the impact.',
    'The crash site is downhill from here. See the orange wings? That’s your ship.'
  ] }
};
