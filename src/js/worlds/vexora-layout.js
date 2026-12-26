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
  crash: [5, -8],
  village: [-40, 32],
  workshop: [-85, -32],
  factory: [-130, 32],
  crater: [175, -32],
  mine: [130, 32],
  mansion: [85, -32],
  wilderness: [40, 32]
};

const { crash, village, workshop, factory, crater, mine, mansion, wilderness } = districts;
const eastFork = [24, -15];
const westVillage = [-56, 37];
const worksJunction = [-103, -38];
const craterOverlook = [-177, -23];
const mineApproach = [151, -20];
const mansionTurn = [107, 36];
const dryFork = [54, -35];

const roads = [
  [[9,-10], [0,-8], [-17,2], village, westVillage],
  [westVillage, [-70,42], worksJunction, [-115,-7], factory],
  [westVillage, [-60,12], [-73,-35], workshop],
  [worksJunction, [-111,-45], [-121,-7], factory],
  [factory, [-154,42], craterOverlook, [-176,7], crater],
  [crater, [-177,-49], [155,-43], mineApproach, mine],
  [mine, mansionTurn, [98,12], mansion],
  [mansion, dryFork, wilderness, [31,39], eastFork, [10,2], crash]
];
const tracks = [
  [worksJunction, [-106,-49], [-119,-51], [-133,-42], [-143,-14], craterOverlook],
  [westVillage, [-65,49], [-87,53], [-112,47], factory],
  [workshop, [-73,-49], [-55,-55], [-17,-54], [21,-39], eastFork],
  [factory, [-148,8], [-166,-27], crater],
  [craterOverlook, [-166,48], [163,53], [142,48], mansionTurn],
  [mine, [117,48], [101,54], [77,48], dryFork],
  [wilderness, [35,15], [22,-14], eastFork]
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
    [[-20,-31],1.32,9], [[-14,48],1.65,10], [[-64,53],1.9,13],
    [[-70,-48],1.6,10], [[-112,1],2.1,13], [[-164,-48],2.25,8.6],
    [[155,49],1.12,9], [[105,54],2.13,12], [[55,53],1.68,11],
    [[51,-50],1.76,15], [[-174,-54],2,13], [[-30,-56],1.4,11], [[-12,67],2.07,14]
  ],
  shelves: [[mansion,.97,4.2,8.7], [craterOverlook,.85,2.3,6.4]],
  pads: [
    [village,.16,8,11], [workshop,.37,5.8,8.8], [factory,.19,5.9,9.2],
    [mine,.30,2.65,4.8]
  ],
  impact: ['impact', [7,-6], 4.8, 1.51, .59],
  finds: [[-8,-11], craterOverlook, [-77,-28], [-135,38],
    [177,-32], [130,39], [85,-43], [43,24]]
};

export const vexoraDetails = {
  terrain: ['crater', crater, 10.1, 8.3, -.17],
  landmark: [-87.5,-32],
  resident: { name: 'Rivet', at: [-82,-30], lines: [
    'I keep the old salvage lift moving. The good parts turn up where the ground buckled around the impact.',
    'The crash site is downhill from here. See the orange wings? That’s your ship.'
  ] }
};
