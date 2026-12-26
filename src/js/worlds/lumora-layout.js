import { bearing } from '../math.js';
import { lumoraRegions, regionRay, regionalRoutes } from './lumora-regions.js';

const radius = 32;
export const lumoraDirection = ([x, y, z = radius]) => bearing(x, y, z);

export const lumoraSites = {
  landing: [-3.4,-2.3], arrival: [-1.5,-1.1], plaza: [0,5.8],
  home: [-7.3,10.5], grove: [-12,3.8], pond: [9.7,3.9],
  terraces: [9.8,11.7], greenhouse: [18.5,8.6]
};
const { landing, arrival, plaza, home, grove, pond, terraces, greenhouse } = lumoraSites;
const landingGate = [-.2,.25];
const villageLane = [2.6,8.7];
const westBank = [3.6,3.9];
const eastBank = [16,3.9];

export const lumoraHomes = [
  { at: [-4.2,5.5], facing: plaza, size: 1.45, style: 0 },
  { at: [-3.8,9.3], facing: [-2,7.6], size: 1.24, style: 1 },
  { at: [1.0,10.4], facing: villageLane, size: 1.38, style: 2 },
  { at: [4.8,8.8], facing: villageLane, size: 1.26, style: 0 },
  { at: [5.6,12.2], facing: [3.5,11.8], size: 1.16, style: 1 },
  { at: home, facing: [-6.2,8], size: 1.75, style: 2, zulu: true }
];

export const lumora = {
  id: 'lumora', name: 'Lumora', label: 'Home gardens', resource: 'Blooms', pickup: 'Bloom collected',
  radius, terrainGrid: 58, defaultZoom: 3.35, maxZoom: 5.4, direction: lumoraDirection,
  seed: 8111, phase: .9, relief: .75, swatch: '#9bcf63',
  sky: ['#588c96','#365b75','#1b2e50'], glow: '#bdeeb1',
  palette: [[.43,.69,.29],[.68,.81,.38],[.31,.59,.37],[.61,.75,.38],[.94,.74,.47]],
  basin: [20,-15,-32], landing, disembark: arrival,
  hills: [
    [[-15,2],1.10,8], [[-13,17],1.66,10], [[9,20],1.38,8],
    [[23,12],.94,8], [[11,-11],1.16,8], [[-9,-10],.76,7],
    [[-30,15,-25],1.47,11], [[20,23,-29],1.18,10],
    [[21,-26,-9],1.12,11], [[-23,-25,-19],1.26,10]
  ],
  shelves: [
    [terraces,.63,2.2,4.3], [[12.9,13.6],1.10,1.5,3.7],
    [greenhouse,.86,3.4,5.4]
  ],
  pads: [
    [landing,.15,2.94,4.0], [plaza,.24,2.7,3.6],
    ...lumoraHomes.map(({at, size}) => [at,.28,size*.88,size*1.48])
  ],
  routes: [
    [landing, landingGate, [.45,2.8], plaza],
    [[.45,2.8], westBank, pond, eastBank, [17.8,5.1], [18.5,5.4]],
    [plaza, [1.9,7.2], villageLane, [3.5,11.8], [5.0,13.9], [6.8,14.2], [9.5,15.1],
      [14.1,15.2], [17.8,13.4], [22.8,9.8]],
    [plaza, [-2.7,7.1], [-5.3,7.7], [-6.2,8], [-9.2,8.2], [-11.5,6.6], grove],
    [grove, [-9.1,1.2], [-6.1,.18], landingGate],
    [[22.8,9.8], [23.5,4.7], [21.5,3.5], [19,4.9], [17.8,5.1]],
    ...regionalRoutes([[0,[6.3,-4.5,32]],[1,[-11.5,6.6,32]],[2,[23.5,4.7,32]],[3,[9.5,15.1,32]]])
  ],
  tracks: [
    [landingGate, [2.8,-2.2], [6.3,-4.5], [12.1,-4.5], [15.5,-2.1], eastBank]
  ],
  // Keep the eight pickup slots stable for existing saves.
  finds: [[-1.4,2], [1.8,6.7], [-6.2,8], [15.1,8.2], [9.5,15.1],
    [-11.7,4.6], regionRay(lumoraRegions[1],-.3,10.8), regionRay(lumoraRegions[6],-4,9.8)]
};

export const lumoraPond = { width: 5.6, length: 4.5, waterLevel: -.14 };
export const lumoraDetails = {
  terrain: ['pond', pond, lumoraPond.width, lumoraPond.length, 0],
  landmark: greenhouse,
  resident: { name: 'Mira', at: [.9,4.05], lines: [
    'The terrace beds are just past the pond. Take the crossing to see the greenhouse.',
    'Zulu’s house has the blue roof and the little star above the door.'
  ] }
};
