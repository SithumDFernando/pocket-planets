import { add, blend, dot, frameAt, local, scale, smooth, unit } from '../math.js?v=mycora-20261229b';

export const lumoraRadius = 25;
const radians = Math.PI / 180;

export function globePoint(longitude, latitude) {
  const lon = longitude * radians;
  const lat = latitude * radians;
  return [Math.sin(lon) * Math.cos(lat), Math.sin(lat), Math.cos(lon) * Math.cos(lat)];
}

// Preserve authored east/north spacing on the tangent plane at each anchor.
export function regionRay(anchor, x, y) {
  const height = Math.sqrt(lumoraRadius ** 2 - x ** 2 - y ** 2);
  return scale(local(scale(anchor,height),frameAt(anchor),x,y,0),1/lumoraRadius);
}

export const regions = {
  village: globePoint(-9,10),
  farm: globePoint(91,-15),
  gardens: globePoint(35,17),
  woods: globePoint(-83,3),
  highlands: globePoint(117,54)
};

const materials = [
  [regions.village, .12, [.49,.72,.32], [.65,.79,.39]],
  [regions.farm, .04, [.51,.67,.27], [.75,.79,.42]],
  [regions.gardens, -.09, [.33,.65,.37], [.65,.78,.39]],
  [regions.woods, .06, [.34,.59,.29], [.61,.75,.37]],
  [regions.highlands, .08, [.39,.58,.38], [.63,.68,.46]]
];

export const southMeadow = globePoint(-20,-49);
export const farMeadow = globePoint(-156,-32);
export const woodlandGlade = globePoint(-96,17);
export const lighthouseSite = globePoint(80,47);
export const farmMill = regionRay(regions.farm,-5.1,3.7);
export const orchard = globePoint(97,-39);
export const backRidge = globePoint(153,38);
export const outerPasture = globePoint(150,-22);

const meadowDrifts = [
  [southMeadow, [9,5], [.72,.79,.35]],
  [globePoint(-28,-65), [9,6], [.68,.76,.40]],
  [farMeadow, [10,6], [.70,.72,.47]],
  [woodlandGlade, [7,4], [.64,.76,.39]],
  [outerPasture, [8,5], [.70,.73,.34]],
  [globePoint(-158,1), [8,5], [.64,.74,.39]]
].map(([center, size, tint]) => [center,frameAt(center),size,tint]);


// A chain of summits, with lower saddles between them and grass below the rock.
const crests = [
  [globePoint(86,52), 2.9, 8.5],
  [globePoint(114,61), 4.1, 10.1],
  [globePoint(142,53), 3.5, 9.2],
  [backRidge, 2.75, 8.2],
  [globePoint(-171,25), 1.6, 7.9]
];
const pastureHills = [
  [globePoint(166,-14),1.15,9], [globePoint(-163,-12),.95,7.5],
  [globePoint(-149,-47),1.45,10], [globePoint(-20,-67),1.35,10]
];
const crestWeight = (n, center, width) =>
  1 - smooth(1.3,width,lumoraRadius * Math.sqrt(Math.max(0,2-2*dot(n,center))));

export function regionalHeight(n, height) {
  for (const [center, rise, width] of crests) height += rise * crestWeight(n,center,width);
  for (const [center, rise, width] of pastureHills) height += rise * crestWeight(n,center,width);
  return height;
}

export function regionalColor(n, color) {
  const scores = materials.map(([center,bias]) => dot(n,center) + bias);
  const peak = Math.max(...scores);
  const [x,y,z] = n;
  const grain = smooth(-.9,.85,Math.sin(19*x+10*z)*.47 + Math.cos(13*y-9*z)*.62);
  let meadow = [0,0,0];
  let total = 0;
  for (const [i,[,,shade,sun]] of materials.entries()) {
    const weight = smooth(-.37,0,scores[i]-peak);
    meadow = add(meadow,scale(blend(shade,sun,grain),weight));
    total += weight;
  }
  let result = blend(color,scale(meadow,1/total),.74);
  for (const [center,[east,north],[width,length],tint] of meadowDrifts) {
    if (dot(n,center) < .83) continue;
    const u = dot(n,east)*lumoraRadius / width;
    const v = dot(n,north)*lumoraRadius / length;
    const shape = Math.hypot(u,v+.23*Math.sin(u*3));
    result = blend(result,tint,(1-smooth(.34,1.04,shape))*(.47+grain*.30));
  }
  let rock = 0;
  for (const [center, rise, width] of crests) rock += rise * crestWeight(n,center,width);
  const bedding = .5 + .5*Math.sin(62*y+21*z+4*Math.sin(15*x));
  result = blend(result,blend([.51,.56,.47],[.69,.70,.56],bedding),
    smooth(1.45,3.5,rock)*.85);
  return result;
}
