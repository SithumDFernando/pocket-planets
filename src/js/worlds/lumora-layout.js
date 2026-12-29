import { unit } from '../math.js?v=mycora-20261229a';
import {
  backRidge, farMeadow, farmMill, globePoint, lighthouseSite, lumoraRadius as radius,
  orchard, outerPasture, regionRay, regions, southMeadow, woodlandGlade
} from './lumora-regions.js?v=mycora-20261229a';

export const lumoraDirection = position =>
  position.length === 2 ? regionRay([0,0,1],...position) : unit(position);

export const lumoraSites = {
  landing: [-3.4,-2.3], arrival: [-1.5,-1.1], plaza: [0,5.8],
  grove: [-12,3.8], pond: [10,3.9], terraces: [10.8,11.9],
  greenhouse: globePoint(59,26)
};
const { landing, arrival, plaza, grove, pond, terraces, greenhouse } = lumoraSites;
const at = globePoint;
const farm = (x,y) => regionRay(regions.farm,x,y);
const landingGate = [-.2,.25];
const villageLane = [2.6,8.7];
const westBank = regionRay(lumoraDirection(pond),-6.2,0);
const eastBank = regionRay(lumoraDirection(pond),6.2,0);
const terraceJunction = [12.9,15.1];
const shoreFork = at(49,7);
const farmJunction = farm(.1,0);
const farmLane = farm(1.2,-7.2);
const farSaddle = at(163,15);
const woodlandGate = at(-57,12);
const glasshouse = (x,y) => regionRay(greenhouse,x,y);
const gardenGate = glasshouse(-6.5,-6.1);
export const greenhouseApproach = glasshouse(0,-6.1);
export const greenhouseScale = 2;

export const lumoraHomes = [
  { at: [-5.2,4.6], facing: plaza, size: 2.9, style: 0 },
  { at: [-3.5,12.5], facing: [-2,7.6], size: 2.48, style: 1 },
  { at: [1.9,14.7], facing: villageLane, size: 2.76, style: 2 },
  { at: [5.7,8.9], facing: villageLane, size: 2.52, style: 0 },
  { at: [-10.1,12.7], facing: [-9.5,7.8], size: 3.5, style: 2, zulu: true }
];
export const farmShed = { at: farm(7,-5), facing: farmLane, size: 2.4, style: 1 };

export const gardenBeds = [[8.7,11.5],[10.8,11.9],[13,12.6],[15.2,13.2]];
const orchardPath = regionRay(orchard,-1,2);
const ridgePath = regionRay(lighthouseSite,3.2,-3.5);
const plazaEntry = [-.5,4.5];
const plazaWest = [-1.55,6.5];
const southLane = at(15,-38);
const upperPass = at(111,38);

export const lumora = {
  id: 'lumora', name: 'Lumora', label: 'Home gardens', resource: 'Blooms', pickup: 'Bloom collected',
  radius, terrainGrid: 58, defaultZoom: 2.75, maxZoom: 5.4, direction: lumoraDirection,
  seed: 8111, phase: .9, relief: .88, swatch: '#9bcf63',
  sky: ['#588c96','#365b75','#1b2e50'], glow: '#bdeeb1',
  palette: [[.43,.69,.29],[.68,.81,.38],[.31,.59,.37],[.61,.75,.38],[.91,.72,.48]],
  basin: southMeadow, landing, disembark: arrival,
  hills: [
    [[-14,6],.92,8], [at(-34,37),1.55,10], [at(22,46),1.65,11],
    [at(61,-7),1.48,9], [at(74,-32),1.44,9], [at(112,-22),1.49,10],
    [at(124,-57),2.05,12], [at(174,-46),1.60,10], [at(-133,-56),1.85,10],
    [at(-132,-10),1.72,10], [at(-103,47),1.83,11], [at(-85,-19),1.48,11],
    [at(-60,-49),1.02,9], [at(12,-62),1.10,10], [at(-14,-18),.72,7]
  ],
  shelves: [
    [terraces,.66,2.1,4.9], [[14.7,13.1],.98,1.9,4.4],
    [greenhouse,.91,5.5,8.4], [farmMill,.91,2.6,5.6], [lighthouseSite,1.12,2.7,5.5]
  ],
  pads: [
    [landing,.15,2.94,4.0], [plaza,.24,2.7,3.6],
    ...[...lumoraHomes,farmShed].map(({at,size}) => [at,.28,size*.88,size*1.48])
  ],
  routes: [
    [landing, landingGate, [.45,2.8], plazaEntry],
    [plazaEntry, [-1.55,5.05], plazaWest, [-2.7,7.1], [-5.3,7.8], [-9.5,7.8], [-12.7,7.1], woodlandGate,
      at(-74,15), woodlandGlade, at(-116,24), at(-144,21), farSaddle],
    [[.45,2.8], westBank, pond, eastBank, shoreFork, at(61,0), farmJunction],
    [plazaWest, [-.3,7.2], [1.9,7.2], villageLane, [3.6,12], [7.6,14.2], terraceJunction,
      glasshouse(-7,5.7), glasshouse(-7,.2), gardenGate, greenhouseApproach],
    [gardenGate, shoreFork],
    [farmJunction, farmLane, orchardPath, at(118,-48), at(133,-52), at(150,-47), at(172,-39), at(-174,-36),
      farMeadow, at(-141,-27), at(-128,-24), at(-105,-11), woodlandGlade]
  ],
  tracks: [
    [landingGate, [2.8,-2.2], [6.3,-4.5], [11.6,-4.0], [15.1,-2.4], eastBank],
    [[6.3,-4.5], southLane, southMeadow, at(-45,-39), at(-67,-24), at(-74,0), at(-74,15)],
    [[-5.3,7.8], [-9.4,5.8], grove, [-11,-.9], [-8.5,-3.4], [-6.4,-5.6], [-2.6,-6], [2.8,-2.2]],
    [greenhouseApproach, glasshouse(6.5,-6.1), glasshouse(7.1,.2), glasshouse(7.2,6.4),
      ridgePath, regionRay(lighthouseSite,3.3,.5), at(92,36), upperPass,
      at(130,41), at(150,29), farSaddle, at(151,-10), outerPasture, at(145,-34), at(150,-47)],
    [farmJunction, farm(1.3,6.6), at(98,15), at(103,28), upperPass],
    [farmLane, at(86,-42), at(65,-48), at(41,-43), southLane]
  ],
  // Existing saves still use these eight slots in the same order.
  finds: [[-1.4,2], [1.8,6.7], [-6.2,7.8], [15.1,6.6], terraceJunction,
    [-11.7,4.6], regionRay(orchard,-1.2,3.3), at(150,29)]
};

export const lumoraPond = { width: 5.6, length: 4.5, waterLevel: -.14 };
export const lumoraDetails = {
  terrain: ['pond', pond, lumoraPond.width, lumoraPond.length, 0],
  landmark: greenhouse,
  neighbors: [
    { name: 'Pip', at: [-8,-3.0], tint: [.96,.73,.40], lines: ['Welcome to Lumora! The lake path starts just beyond the landing circle.'] },
    { name: 'Fern', at: regionRay(orchard,1.4,2.8), tint: [.83,.63,.91], lines: ['The pink trees ripen first. I always save a basket for the neighbors.'] },
    { name: 'Reed', at: farm(1.55,-2.6), tint: [.93,.73,.46], lines: ['The wind has been kind to the paddies this season.'] },
    { name: 'Lark', benchSide: -1, at: regionRay(lighthouseSite,1.8,-4.1), tint: [.52,.78,.94], lines: ['On a clear evening, you can see the lake from the lighthouse path.'] },
    { name: 'Clover', at: regionRay(farMeadow,1.3,1.15), tint: [.93,.66,.47], lines: ['We put a bench here to catch the last light. Stay as long as you like.'] }
  ],
  resident: { name: 'Mira', at: [.9,4.05], lines: [
    'The terrace beds are just past the pond. Take the crossing to see the greenhouse.',
    'Zulu’s house has the blue roof and the little star above the door.'
  ] }
};
