import { distance, random, TAU, UP } from '../math.js';
import {
  antennaTower, atSite, bench, brokenSpacecraft, dryPlant, factory, fence, frontHouse,
  garage, generator, lantern, manor, minePortal, repairTent, residentBlockout, rock,
  salvageCrane, salvageLift, shopEquipment, suppliesStall, waterTower, workbench, wreck
} from '../geometry/vexora.js';
import { clearSurface } from '../player.js';
import { trailDistance } from './terrain.js';
import { districtPoint, districts, landmarks, npcSites, outcrops, vexoraDirection } from './vexora-layout.js';

const rockTints = [[.47,.37,.32],[.44,.42,.39],[.55,.43,.34],[.38,.36,.36]];

export function decorateVexora(scene) {
  const { crash, village, workshop, industrial, basin } = districts;
  const { antenna, dryRidge, manor: estate, mine, crane, wreck: hull, territory } = landmarks;
  const at = districtPoint;
  const rng = random(scene.spec.seed + 1192);
  const fragment = (area,x,y,kind) => wreck(scene,at(area,x,y),at(area,x+.4,y-.9),kind);
  const boulder = (area,x,y,width,height,index) =>
    rock(scene,at(area,x,y),width,height,rockTints[index%4],index*1.13);
  const rail = (area,x,y,endX,endY) => fence(scene,at(area,x,y),at(area,endX,endY));
  const lamp = (area,x,y,frontY) => lantern(scene,at(area,x,y),at(area,x,frontY));

  // Crashlands. The debris lies alongside the route over the rise to the parked ship.
  for (const [x,y,kind] of [[-2.15,5.65],[-3.65,3.8],[-.45,2.95],
    [-1.65,1.42],[-.90,-1.75],[.99,-1.95],[2.77,1.63,'hull'],[4.0,2.65]]) {
    fragment(crash,x,y,kind);
  }
  repairTent(scene,at(crash,4.46,-1.5),at(crash,2.25,-.45));
  workbench(scene,at(crash,3.4,-2.90),at(crash,2.5,-.8),false);
  fragment(crash,5.65,-1.15,'barrel');
  lamp(crash,3.38,-.31,-1.7);
  boulder(crash,4.38,4.42,1.86,1.39,1);
  boulder(crash,5.44,4.88,1.13,.81,0);
  antennaTower(scene,at(antenna,.05,.99),at(antenna,-1.5,-2));
  rail(antenna,-2.15,1.62,-.96,2.25);
  lamp(antenna,-1.65,-.88,-2.3);
  for (const [x,y,width,height,index] of [[-2.9,4.2,3.02,2.35,1],[-.3,4.8,2.8,1.56,0],
    [2.37,4.27,2.43,2.63,2],[4.08,3.38,1.57,1.19,3]]) {
    boulder(dryRidge,x,y,width,height,index);
  }
  for (const [x,y] of [[-2.93,2.5],[-.75,3.15],[1.54,3.0],[4.03,2.34]]) {
    dryPlant(scene,at(dryRidge,x,y),1.48,0);
  }

  // Main street, back lanes, a market court and a quieter rear terrace.
  const houses = [
    [-4.70,2.82,0],[-1.45,2.83,0],[-4.05,-2.94,0],[-.55,-2.96,0],
    [2.85,-2.96,0],[6.2,-2.98,0],[-3.75,8.39,6],[-.55,8.46,6],
    [2.84,8.42,6],[6.12,8.39,6],[-3.85,-7.87,-5.2],[-.39,-7.88,-5.2],
    [3.14,-7.92,-5.2],[6.48,-8.11,-5.2]
  ];
  for (const [i,[x,y,street]] of houses.entries()) {
    frontHouse(scene,at(village,x,y),at(village,x,street),i);
  }
  waterTower(scene,at(village,6.35,3.74),at(village,6.35,0));
  suppliesStall(scene,at(village,3.75,3.96),at(village,3.8,0));
  bench(scene,at(village,1.10,4.23),at(village,1.1,1));
  bench(scene,at(village,-4.5,7.75),at(village,-4.5,6));
  bench(scene,at(village,-2.15,-6.15),at(village,-2.15,-5));
  for (const [x,y,street] of [[10.8,2.18,0],[10.8,-2.18,0],[-8.86,2.86,1.3],
    [-8.72,-3.12,-2],[.22,2.06,0],[4.92,-1.63,0],[8.12,7.28,6],[-6.12,7.12,6],[1.2,-6.5,-5.2]]) {
    lamp(village,x,y,street);
  }
  for (const [x,y,endX,endY] of [[9.53,2.5,11.72,2.5],[9.53,-2.67,11.72,-2.67],
    [-5.1,9.76,-1.75,9.76],[-1.75,9.76,1.6,9.76],[1.6,9.76,4.78,9.76],
    [-9.9,-3.7,-9.9,-6.03],[4.71,-9.79,7.42,-9.79]]) {
    rail(village,x,y,endX,endY);
  }
  for (const [x,y] of [[2.6,4.46],[4.79,4.18],[7.83,4.74],[10.2,-2.82],[-5.63,-7.61],[.97,8.12]]) {
    fragment(village,x,y,'barrel');
  }

  // Working yard: keep the approach open between the shed, garage and lift.
  garage(scene,at(workshop,-.02,2.53),at(workshop,-.02,-2));
  salvageLift(scene,scene.landmark,at(workshop,-2.75,-3));
  frontHouse(scene,at(workshop,4.23,2.65),at(workshop,4.23,-2),2);
  workbench(scene,at(workshop,.31,-1.16),at(workshop,.31,-4),true);
  shopEquipment(scene,at(workshop,1.99,.70),at(workshop,2.0,-2));
  lamp(workshop,-4.21,-1.27,-2.4);
  for (const [x,y,kind] of [[-3.73,2.32,'barrel'],[-3.5,1.54,'barrel'],[3.69,.81,'barrel'],
    [4.95,-.65,'hull'],[5.33,1.08],[4.88,-2.05]]) fragment(workshop,x,y,kind);
  rail(workshop,-4.21,.38,-4.21,3.96);
  rail(workshop,5.82,-.36,5.83,2.88);

  factory(scene,at(industrial,-.6,.59),at(industrial,-.6,-4));
  generator(scene,at(industrial,3.59,-2.62),at(industrial,3.59,-4.8));
  fragment(industrial,-4.65,.33,'hull');
  fragment(industrial,-4.55,2.15,'barrel');
  fragment(industrial,5.54,1.95);
  rail(industrial,-5.2,-2.83,-3.15,-2.83);
  rail(industrial,5.56,-1.79,6.37,1.43);
  lamp(industrial,2.04,-3.80,-5.5);
  manor(scene,at(estate,0,.27),at(estate,0,-4.14));
  rail(estate,-3.86,-2.96,-2.18,-2.96);
  rail(estate,1.55,-2.87,3.88,-2.87);
  lamp(estate,2.74,-3.31,-4.2);
  dryPlant(scene,at(estate,-3.59,-.85),1.48,0);
  dryPlant(scene,at(estate,3.81,1.32),1.61,0);

  // Working floor on the east side; broken ground and future territory on the south-west.
  salvageCrane(scene,at(crane),at(basin,8.2,.95));
  const delivery = atSite(scene,at(basin,7.50,1.51),at(basin,9.1,-.4));
  for (const [x,y] of [[-.77,-.57],[.77,-.57],[-.77,.57],[.77,.57]]) {
    delivery.block(x,y,.02,.36,.15,.10,[.84,.66,.43],.27);
  }
  brokenSpacecraft(scene,at(hull),at(basin,2.8,3.6));
  for (const [x,y,width,height,index] of [[-5.0,-5.9,3.5,2,0],[-6.3,-3.2,2.6,1.67,1],
    [-3.9,-7.8,2.8,1.31,2],[-6.7,-6.0,1.65,.97,3],[-9.65,1.0,3.65,2.32,2],
    [-10.4,3.95,2.40,1.30,1],[-4.40,13.4,2.30,1.54,3],[5.44,-8.74,2.32,1.36,1],
    [3.90,6.45,2.19,1.21,0],[8.95,6.85,2.5,1.57,2],[8.0,-6.35,2.0,1.28,1]]) {
    boulder(basin,x,y,width,height,index);
  }
  for (const [x,y,kind] of [[-3.28,3.7,'hull'],[3.68,-3.44,'hull'],[6.17,-2.80,'barrel'],
    [4.5,-3.60],[4.18,-5.1],[-.78,-5.77,'barrel'],[-3.36,2.2],[-.71,3.72]]) fragment(basin,x,y,kind);
  rail(territory,1.21,-1.1,2.5,-.8);
  rail(territory,2.5,-.8,2.94,.52);
  for (const [x,y,nextY] of [[-6.75,-11.7,-13],[1.0,-11.4,-13],[13.2,-9.55,-10.6],
    [14.7,-6.8,-4.0],[10.47,-.05,-1.9],[-6.82,9.42,8]]) lamp(basin,x,y,nextY);

  minePortal(scene,at(mine,0,.36),at(basin,1.94,8.1));
  boulder(mine,-2.26,1.04,2.28,1.79,3);
  boulder(mine,2.82,1.52,2.23,2.18,1);
  fragment(mine,5.75,1.9,'hull');
  fragment(mine,-2.95,-1.78,'barrel');

  for (const [, , position, variant] of npcSites) {
    if (variant !== null) residentBlockout(scene,at(position),at(position,-.6,-1.6),variant);
  }

  // Low ribs and scrub belts leave each road open and give the empty hemisphere
  // its own walks: Dry Ridge, the south gullies, and a sparse northern overlook.
  const radius = scene.spec.radius;
  const centers = Object.values(districts).map(vexoraDirection);
  const reserved = [UP, scene.ship, ...scene.loot.map(item=>item.n),
    ...npcSites.map(([, , position])=>vexoraDirection(position))];
  const open = (n, clearance) => trailDistance(n,scene) > clearance &&
    reserved.every(target=>distance(n,target,radius) > clearance) && clearSurface(n,scene,null);
  for (const [area, rocks, scrub, angle] of outcrops) {
    for (let i=0; i<rocks+scrub+6; i++) {
      const x = (i - (rocks+scrub+5)/2) * .80;
      const y = 1.1*Math.sin(i*1.48) + rng()-.5;
      const n = at(area,x*Math.cos(angle)-y*Math.sin(angle),x*Math.sin(angle)+y*Math.cos(angle));
      const size = .52 + rng()*1.48;
      if (!open(n,2.35)) continue;
      if (i < rocks) rock(scene,n,size,size*(.49+.46*rng()),rockTints[i%4],angle+i,.63<size);
      else if (i < rocks+scrub) dryPlant(scene,n,size*.86,i%3 ? 1 : 0);
      else dryPlant(scene,n,.55*size,1);
    }
  }
  // Small non-solid ground details supply texture between the authored formations.
  for (let i=0; i<370; i++) {
    const y = 2*rng()-1;
    const angle = rng()*TAU;
    const ring = Math.sqrt(1-y*y);
    const n = [ring*Math.cos(angle),y,ring*Math.sin(angle)];
    const size = .32+rng()*.55;
    if (centers.some(center=>distance(n,center,radius) < 13) || !open(n,2.25)) continue;
    if (i%3 === 0) dryPlant(scene,n,size,1);
    else rock(scene,n,size,size*.42,rockTints[i%4],angle,false);
  }
}
