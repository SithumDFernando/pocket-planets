// Each destination owns its routes, terrain profile, props and collectibles.
export const worlds = [
  {
    id: 'vexora', name: 'Vexora', label: 'Forgotten junkyard', resource: 'Salvage', pickup: 'Salvage recovered',
    seed: 852, phase: 0, relief: 1, swatch: '#b97550',
    sky: ['#253a49','#172432','#0c121d'], glow: '#6fa7ab',
    palette: [[.55,.37,.30],[.76,.47,.32],[.23,.43,.45],[.68,.48,.37],[.86,.65,.44]],
    basin: [1.3,-13,1.6], ship: [3.45,-2.3],
    hills: [[[-7,2],1.2,3.8],[[6,-9,4],1.3,4], [[-6,-9,-2],.95,4.2],
      [[4,2,-9],1.25,5],[[3,8,3],.85,4.5],[[-5,5,-10],.95,4.4]],
    shelves: [[[-3.8,-5.45],1.37,1.13,3.75],[[2,-8.6,-5.15],.83,.96,3.45]],
    routes: [[[3.9,-3],[1.75,-.92],[0,0],[-2.35,-.8],[-4.8,-2.25],[-5.1,-4.1],
      [-4.5,-5.25],[-3.8,-5.45],[-3.05,-6.55],[-2.1,-8.8],[2.8,-10,4]],
      [[2.8,-10,4],[3.55,-9,-1],[2,-8.6,-5.15],[-2.8,-6.5,-8],[-7,-.5,-7],[-8,4,-2]]],
    finds: [[-2.05,-.90],[-3.75,-5.90],[5.8,-7.5,6],[2,-12,1.4],[2,-8.6,-5.15],
      [-5.4,-3.2,-10],[-6.8,4.5,-4],[2.6,7,4]]
  },
  {
    id: 'mycora', name: 'Mycora', label: 'Living forest', resource: 'Spores', pickup: 'Spore collected',
    seed: 1573, phase: -.9, relief: 1.22, swatch: '#3c916a',
    sky: ['#21483e','#112b2c','#0b1720'], glow: '#5ab78c',
    palette: [[.23,.45,.34],[.41,.67,.43],[.12,.36,.38],[.40,.62,.44],[.66,.77,.46]],
    basin: [-2,-11,0], landing: [2.95,-2.15], disembark: [1.35,-.90], guide: [-1.02,-1.32],
    hills: [[[-5,-4],1.25,4],[[6,-2],1.28,4],[[4,-7,-6],1.32,5],
      [[-6,6,0],1.55,5],[[0,4,-9],1.1,4.9]],
    shelves: [[[2.2,-5.6],.95,.93,3.8],[[-6,-6,-5],.76,.78,3.7],[[-3.22,-6.1],1.52,.92,4.05]],
    routes: [[[0,0],[.7,-2.2],[2.2,-5.6],[5.7,-7,4],[4,-10,-1],[1,-8,-7],[-6,-6,-5],[-8,-2,1]],
      [[.7,-2.2],[-1.55,-2.55],[-3.38,-3.35],[-3.85,-4.8],[-3.22,-6.1],[-3,-7.55,6],[-5,-9,3]]],
    finds: [[.65,-2.1],[-3.18,-6.28],[2.2,-5.6],[-3.53,-4.35],[5.75,-7.12,4],
      [4.12,-9.8,-1],[1,-8,-7],[-6,-6,-5]]
  },
  {
    id: 'aethron', name: 'Aethron', label: 'Ancient ruins', resource: 'Relics', pickup: 'Relic collected',
    seed: 3071, phase: 1.8, relief: .78, swatch: '#d4a66d',
    sky: ['#453a3d','#242932','#111623'], glow: '#e6aa79',
    palette: [[.62,.45,.31],[.82,.63,.42],[.34,.48,.48],[.74,.61,.44],[.94,.77,.51]],
    basin: [-5,-8,-2], landing: [4.0,-.7], disembark: [2.33,.04],
    hills: [[[5,-7],1.18,4.6],[[-7,-2],1.26,4.5],[[7,0,-5],1.53,5],
      [[4,7,2],.94,4.9],[[-4,5,-8],1.4,4.9]],
    shelves: [[[0,-5.8],1.3,1.78,4.55],[[6,-6,-5],.90,1.1,3.8]],
    routes: [[[0,0],[0,-2.8],[0,-5.8],[-.1,-8.3,5],[2,-10,0],[6,-6,-5],[8,-3,-5]],
      [[0,-2.8],[-3.6,-2.7],[-5.7,-3.5],[-8,-5,0]],[[2,-10,0],[-3,-8,-7],[-6,-2,-8]]],
    finds: [[0,-2.15],[0,-6.2],[-5.7,-3.5],[5.5,-7.5,5],[6,-6,-5],
      [-3,-8,-7],[-6,-2,-8],[2,8,2]]
  },
  {
    id: 'cryon', name: 'Cryon', label: 'Frozen silence', resource: 'Shards', pickup: 'Shard collected',
    seed: 5017, phase: 3.2, relief: 1.32, swatch: '#93d9ef',
    sky: ['#29455c','#142a43','#0b1427'], glow: '#88cfff',
    palette: [[.43,.67,.79],[.78,.90,.96],[.19,.38,.59],[.63,.81,.89],[.82,.99,1]],
    basin: [0,-13,0], landing: [3.40,.30], disembark: [1.65,.87], hills: [[[-4.9,-4],1.46,4],[[6,-5],1.34,4.9],[[6,-8,-3],1.7,5],
      [[-5,3,-8],1.48,4.8],[[4,6,3],1.29,4], [[-6,-8,1],1.1,3.9]],
    shelves: [[[-2.7,-4.8],1.15,.95,3.85],[[2,-7,-6],.85,1.12,3.6]],
    routes: [[[0,0],[-1.7,-1.8],[-2.7,-4.8],[-1.1,-8.5,6],[1.5,-10,0],[2,-7,-6],[6,-4,-7]],
      [[-1.7,-1.8],[2.9,-2.7],[4.5,-5.6],[6,-8,1]]],
    finds: [[-1.55,-1.7],[-2.7,-4.8],[4.5,-5.6],[-1.1,-8.5,6],[2,-7,-6],
      [6,-4,-7],[-6,0,-8],[.5,8,4]]
  },
  {
    id: 'nexaris', name: 'Nexaris', label: 'Anomaly', resource: 'Echoes', pickup: 'Echo collected',
    seed: 6857, phase: -2.7, relief: 1.47, swatch: '#a379e2',
    sky: ['#433051','#251d39','#100e23'], glow: '#ba82eb',
    palette: [[.36,.27,.53],[.56,.40,.68],[.26,.27,.45],[.62,.42,.69],[.85,.58,.83]],
    basin: [2,-9,1], landing: [-2.65,1.60], disembark: [-1.03,.78], hills: [[[5,-2],1.61,4.3],[[-5,-7],1.37,5],[[6,-8,-5],1.52,4.8],
      [[-8,2,1],1.04,4.1],[[1,6,-8],1.53,4.7]],
    shelves: [[[-3.4,-5.7],1.32,.95,4.3],[[2,-8,-6],1,.9,3.8]],
    routes: [[[0,0],[-1.8,-1],[-3.6,-3.3],[-3.4,-5.7],[-.5,-9,4],[.1,-10,-1],[2,-8,-6],[7,-2,-7]],
      [[0,0],[2.3,-1.7],[3.9,-4.5],[4.5,-7.2,4]]],
    finds: [[-1.7,-1.1],[-3.4,-5.7],[3.9,-4.5],[-.5,-9,4],[2,-8,-6],
      [7,-2,-7],[-6,-4,-8],[-3,6,5]]
  },
  {
    id: 'lumora', name: 'Lumora', label: 'Home gardens', resource: 'Blooms', pickup: 'Bloom collected',
    seed: 8111, phase: .9, relief: .72, swatch: '#92bd70',
    sky: ['#3b4b51','#223648','#10182b'], glow: '#badd9b',
    palette: [[.40,.59,.34],[.58,.73,.40],[.24,.46,.39],[.54,.68,.41],[.89,.76,.54]],
    basin: [-4,-10,0], landing: [-2.95,.38], disembark: [-1.23,.56], hills: [[[5,-5],1.1,4],[[-6,-4],1.04,4],[[7,-8,-4],1.15,4.8],
      [[3,6,-4],1.35,5], [[-5,5,0],.86,4]],
    shelves: [[[1.8,-5.6],.81,1.68,4.2],[[-5,-6,-5],.8,1.07,3.8]],
    routes: [[[0,0],[.3,-2.3],[1.8,-5.6],[4,-8,5],[5,-10,0],[1,-9,-6],[-5,-6,-5],[-8,-.3,-4]],
      [[.3,-2.3],[-2.9,-2.6],[-4,-5.1],[-6.5,-7,1]]],
    finds: [[.2,-2.1],[1.8,-5.6],[-4,-5.1],[4,-8,5],[1,-9,-6],
      [-5,-6,-5],[-8,-.3,-4],[4,7,3]]
  }
];

export const worldDetails = {
  vexora: {
    terrain: ['crater', [2.1,-10.6,4.4], 3.65, 3.48, -.17],
    landmark: [6.85,-5.9,8.5],
    resident: { name: 'Rivet', at: [2.95,2.05], lines: [
      'I keep the old salvage lift moving. The good parts turn up where the ground buckled around the impact.',
      'The crash site is downhill from here. See the orange wings? That’s your ship.'
    ] }
  },
  mycora: {
    terrain: ['hollow', [2.8,-10.3,3.35], 4.5, 3.95, .45],
    landmark: [5.15,-5.8,9.8],
    resident: { name: 'Wisp', at: [4.8,.65], observe: true, lines: [
      'A lantern beetle drifts out of the leaf shade. Its wings brighten in short, quiet pulses.'
    ] }
  },
  aethron: {
    terrain: ['mesa', [3.55,-7.5,6.95], 4.2, 3.75, -.24],
    landmark: [4.8,-5.2,9.5], archiveEntrance: [3.37,-7.75,9.35],
    resident: { name: 'Tala', at: [-2.42,-.9], lines: [
      'The archive antenna can hear signals between worlds. If it hears home, it can chart the next landing on Cryon.',
      'Look downhill from the stepped temple for a door marked with two turquoise lights.'
    ] }
  },
  cryon: {
    terrain: ['glacier', [.55,-9.7,4.8], 5.85, 4.65, -.58],
    landmark: [4.85,-3.25,9.5],
    resident: { name: 'Brin', at: [-2.38,1.78], observe: true, lines: [
      'A frost pup peers up from the snow. It scoots toward the warm side of the weather station.'
    ] }
  },
  nexaris: {
    terrain: ['fault', [1.8,-8.5,5.7], 5.85, 4.45, .42],
    landmark: [.72,-5.2,9.7],
    resident: { name: 'Flux', at: [1.58,.88], observe: true, lines: [
      'Three fragments circle a glowing center. They turn in place when Zulu steps near.'
    ] }
  },
  lumora: {
    terrain: ['gardens', [-.3,-9.5,5.2], 5.1, 3.65, -.34],
    landmark: [-5.5,-3.25,9.85],
    resident: { name: 'Mira', at: [2.55,-1.25], lines: [
      'The terraces catch the light all afternoon. I take the long way through the beds to pick the ripest blooms.',
      'If you get turned around, look for the greenhouse roof. The village sits just beyond it.'
    ] }
  }
};

export const COUPLER = 1;
export const CROWN_SPORE = 1;

export const shipLocation = { damaged: 'vexora', repaired: 'vexora', landed: 'mycora', aethron: 'aethron',
  cryon: 'cryon', nexaris: 'nexaris', lumora: 'lumora' };
