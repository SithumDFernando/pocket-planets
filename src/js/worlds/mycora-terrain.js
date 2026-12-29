import { groveSites } from './mycora-groves.js?v=mycora-20261229b';
import { streamBank, watershedColor, watershedHeight } from './mycora-watersheds.js?v=mycora-20261229c';
import { blend, clamp, distance, dot, frameAt, mix, scale, smooth } from '../math.js?v=mycora-20261229b';
import { crown, lake, mycoraDirection, mycoraRadius, regions, regionWeights, sites, spring, tarn, watershedScale } from './mycora-layout.js?v=mycora-20261229b';

const bankStone = [.49,.51,.49];
const [azure, highlands] = regions.slice(2,4).map(region => region.n);
const azureFrame = frameAt(azure);
const highlandFrame = frameAt(highlands);

const meters = (a,b) => distance(a,b,mycoraRadius);

// Long landforms give the stretches between the six landmarks their own profiles.
const landforms = [
  { at: [28,-8], size: [8,4.8], rise: 2.18, stone: [.64,.56,.37] },
  { at: [-45,41], size: [5.8,7.8], rise: -1.76, stone: [.35,.44,.30] },
  { at: [108,40], size: [6.6,3.4], rise: 1.43, stone: [.43,.56,.50] },
  { at: [155,-36], size: [8.8,4.5], rise: 3.18, stone: [.52,.53,.44] },
  { at: [-119,-62], size: [7.4,4.2], rise: -1.88, stone: [.34,.40,.48] },
  { at: [-130,49], size: [5.5,3.3], rise: 2.7, stone: [.53,.46,.43] },
  { at: [99,-34], size: [9.1,5.1], rise: 3.63, stone: [.43,.49,.53] },
  { at: [158,15], size: [4.4,7.5], rise: 3.08, stone: [.44,.46,.46] },
  { at: [-57,-17], size: [6.7,9.3], rise: 2.97, stone: [.38,.44,.48] },
  { at: [12,-48], size: [7.5,4.1], rise: 2.72, stone: [.58,.48,.40] },
  { at: [68,61], size: [8.5,5.9], rise: 2.61, stone: [.46,.55,.48] }
].map(({at, ...feature}) => ({...feature, frame: frameAt(mycoraDirection(...at))}));

const groveGround = {
  bloom: [.66,.70,.32], copper: [.58,.52,.25], fern: [.24,.46,.20],
  water: [.26,.51,.37], spore: [.29,.30,.43], petal: [.49,.41,.33]
};

function groveFloor(n,color,path) {
  let strength = 0;
  let tint = color;
  const [x,y,z] = n;
  const irregularity = .008*Math.sin(42*x-30*y)*Math.sin(39*z+32*x);
  for (const grove of groveSites) {
    const weight = smooth(.963,.993,dot(n,grove.n)+irregularity);
    if (weight > strength) {
      strength = weight;
      tint = groveGround[grove.palette];
    }
  }
  return blend(color,tint,strength*.62*(1-path));
}

function landformEdge(n, feature) {
  const [right,forward,up] = feature.frame;
  if (dot(n,up) < .91) return 2;
  const [width,length] = feature.size;
  const x = dot(n,right)*mycoraRadius/width;
  const y = dot(n,forward)*mycoraRadius/length;
  return Math.hypot(x,y + .22*Math.sin(2.4*x));
}

function coordinates(n, [right, forward, up]) {
  const depth = dot(n,up);
  return [dot(n,right)*mycoraRadius/(depth*watershedScale), dot(n,forward)*mycoraRadius/(depth*watershedScale)];
}

export function basinEdge(x, y) {
  return Math.hypot((x + .17*Math.sin(1.6*y))/lake.width, (y + .19*Math.sin(1.5*x))/lake.length);
}

export function inletX(y) {
  return .84 + .31*Math.sin((-y-1.6)*.96);
}

export const inletProfile = [
  [-3.36,.721,.26],[-3.05,.71,.19],[-2.71,.66,.21],[-2.44,.54,.22],
  [-2.21,.32,.25],[-1.96,.16,.29],[-1.63,-.27,.34],[-1.36,-.38,.39]
];

function inletHeight(y) {
  const next = inletProfile.findIndex(([north]) => north >= y);
  if (next <= 0) return inletProfile[next === 0 ? 0 : inletProfile.length-1][1];
  const [from,high] = inletProfile[next-1], [to,low] = inletProfile[next];
  return mix(high,low,(y-from)/(to-from));
}

function softenPool(n, height, pool) {
  const reach = meters(n,pool.n);
  return mix(height,pool.level-.16,1-smooth(pool.length*.67*watershedScale,pool.width*1.34*watershedScale,reach));
}

function highlandRelief(x, y, road) {
  const hill = Math.hypot((x-.48)/4.45,(y+2.0)/3.65);
  const summit = Math.hypot((x-1.35)/2.25,(y+2.56)/1.85);
  const shelf = .91*(1-smooth(.55,1.12,hill)) + .78*(1-smooth(.56,1.08,summit));
  const worn = 1 - smooth(.61,1.24,road);
  const abrupt = 1.07*(1-smooth(.76,.94,hill)) + .77*(1-smooth(.70,.91,summit));
  const hollow = Math.hypot((x-.01)/.57,(y-.56)/1.05);
  return .96*(1-smooth(.08,1.53,hill)) + mix(abrupt,shelf,worn)
    - .41*(1-smooth(.3,1.12,hollow))*(1-worn);
}

export function mycoraHeight(n, road) {
  const [x,y,z] = n;
  const roughness = mix(.24,1,smooth(.33,1.22,road));
  let height = .54*Math.sin(7*x + 2*y)*Math.cos(6*z - y) + .41*Math.cos(7*y - x + 4*z)
    + roughness*.20*Math.sin(14*x - 9*z)*Math.cos(14*y + 4*z)
    + .38 * Math.sin(11*y + 6*z) * Math.sin(10*x - 5*z);
  for (const feature of landforms) {
    const edge = landformEdge(n,feature);
    const crest = 1-smooth(.16,1.12,edge);
    const ledge = 1-smooth(.53,.86,edge);
    height += feature.rise * mix(crest,crest*.59+ledge*.41,smooth(.55,1.90,road));
  }
  if (dot(n,azure) > .79) {
    const [east,north] = coordinates(n,azureFrame);
    const edge = basinEdge(east,north);
    const influence = 1-smooth(.98,1.51,edge);
    const bed = mix(-.91,.31,smooth(.62,1.11,edge));
    height = mix(height,bed,influence);
    height += .37*(1-smooth(.50,2.65,Math.hypot(east-1.15,north+3.6)));
    height = softenPool(n,height,spring);
    const inlet = (1-smooth(.28,.95,Math.abs(east-inletX(north)))) *
      smooth(-3.86,-3.4,north)*(1-smooth(-1.42,-1.02,north));
    height = mix(height,Math.min(height,inletHeight(north)-.12),inlet);
  }
  if (dot(n,highlands) > .78) {
    const [east,north] = coordinates(n,highlandFrame);
    height += highlandRelief(east,north,road);
    height = softenPool(n,height,tarn);
  }
  height = watershedHeight(n,height);
  height -= .32*streamBank(n)*smooth(.30,1.45,road);
  height += .45*(1-smooth(.28,2.05,meters(n,crown)));
  const clearing = meters(n,sites['M06-clearing']);
  height = mix(height,.14,1-smooth(.30,1.75,clearing));
  return mix(height,.15,1-smooth(1.52,2.85,meters(n,sites['M01-landing'])));
}

export function mycoraColor(n, road, variation) {
  const [x,y,z] = n;
  const weights = regionWeights(n);
  const dapple = .48 + .16*Math.sin(39*x - 30*y)*Math.cos(41*z + 16*x) + .27*Math.sin(15*x+8*z)*Math.cos(13*y-7*z) + .22*Math.cos(27*z+11*y);
  const path = 1 - smooth(.36,.97 + .11*Math.sin(18*x + 19*y),road);
  const color = [0,0,0];
  for (const [i, region] of regions.entries()) {
    if (!weights[i]) continue;
    const tint = blend(blend(region.soil,region.light,clamp(dapple,0,1)),region.path,path*.86);
    for (let j=0; j<3; j++) color[j] += tint[j]*weights[i];
  }
  let result = watershedColor(n,groveFloor(n,color,path),path);
  for (const feature of landforms) {
    const edge = landformEdge(n,feature);
    const exposure = (1-smooth(.06,.20,Math.abs(edge-.74))) * (1-path);
    if (exposure) result = blend(result,feature.stone,exposure*.59);
  }
  if (dot(n,azure) > .88) {
    const [east,north] = coordinates(n,azureFrame);
    const edge = basinEdge(east,north);
    const shore = smooth(.47,.83,edge)*(1-smooth(.97,1.19,edge));
    result = blend(result,[.51,.59,.43],shore*.65*(1-path));
  }
  if (dot(n,highlands) > .84) {
    const [east,north] = coordinates(n,highlandFrame);
    const hill = Math.hypot((east-.48)/4.45,(north+2.0)/3.65);
    const summit = Math.hypot((east-1.35)/2.25,(north+2.56)/1.85);
    const faces = Math.max(1-smooth(.03,.13,Math.abs(hill-.85)),
      1-smooth(.035,.16,Math.abs(summit-.81)));
    result = blend(result,bankStone,faces*.90*(1-path));
  }
  result = blend(result,[.27,.44,.37],streamBank(n)*.58*(1-path));
  const heartwood = meters(n,sites['M06-ancient-tree']);
  const petalMoss = blend([.31,.28,.37],[.53,.37,.43],clamp(dapple,0,1));
  result = blend(result,petalMoss,(1-smooth(2.0,6.4,heartwood))*.73*(1-path*.82));
  const landing = 1-smooth(1.47,2.37,meters(n,sites['M01-landing']));
  return scale(blend(result,[.60,.63,.35],landing*.84),variation);
}
