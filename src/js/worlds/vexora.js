import { distance, random, TAU, UP } from '../math.js';
import {
  atSite, dryPlant, factory, fence, frontHouse, garage, lantern, manor, minePortal, rock, salvageLift, wreck
} from '../geometry/vexora.js';
import { clearSurface } from '../player.js';
import { trailDistance } from './terrain.js';
import { districtPoint, districts, vexoraDirection } from './vexora-layout.js';

const rockTints = [[.47,.37,.32],[.44,.42,.39],[.55,.43,.34],[.38,.36,.36]];

export function decorateVexora(scene) {
  const { crash, village, workshop, factory: works, crater, mine, mansion, wilderness } = districts;
  const at = districtPoint;
  const rng = random(scene.spec.seed + 1192);
  const fragment = (area,x,y,kind) => wreck(scene,at(area,x,y),at(area,x+.4,y-.9),kind);
  const boulder = (area,x,y,width,height,index) =>
    rock(scene,at(area,x,y),width,height,rockTints[index%4],index*1.13);
  const rail = (area,x,y,endX,endY) => fence(scene,at(area,x,y),at(area,endX,endY));
  const lamp = (area,x,y,frontY) => lantern(scene,at(area,x,y),at(area,x,frontY));

  // Crash site. The ship is still drawn by the journey so repair and takeoff use the same model.
  for (const [x,y] of [[1.67,1.38],[2.67,2.06],[.92,-1.84],[2.15,-2.22],[-1.83,.28],[-2.46,.90]]) {
    fragment(crash,x,y);
  }
  boulder(crash,3.1,3.25,1.86,1.39,1);
  boulder(crash,4.4,3.75,1.13,.81,0);

  // Six lots share a clear main street. The row nearest the player leaves room by the junction.
  for (const [i,[x,y]] of [[-4.55,2.74],[-1.05,2.85],[2.45,2.89],[-4.04,-3.50],[-.61,-3.39],[2.88,-3.22]].entries()) {
    frontHouse(scene,at(village,x,y),at(village,x,-.13),i);
  }
  lamp(village,4.62,1.57,0);
  lamp(village,-2.68,-1.51,0);
  lamp(village,-5.85,1.86,0);
  rail(village,3.77,3.70,5.68,3.70);
  rail(village,5.82,3.68,5.86,5.29);
  rail(village,-5.80,-3.41,-5.85,-5.40);

  garage(scene,at(workshop,-.46,2.12),at(workshop,-.46,-2.0));
  salvageLift(scene,scene.landmark,at(workshop,2.05,-2.1));
  lamp(workshop,-2.72,-.70,-2.4);
  for (const [x,y,kind] of [[-3.08,2.15,'barrel'],[-2.9,1.50,'barrel'],[2.55,2.28,'barrel'],
    [2.88,-1.32,'scrap'],[3.63,-.57,'scrap'],[1.88,2.81,'scrap']]) fragment(workshop,x,y,kind);
  rail(workshop,-3.63,.90,-3.64,3.52);

  factory(scene,at(works,0,-.20),at(works,.38,3.10));
  fragment(works,-3.95,-.78,'hull');
  fragment(works,-3.65,.35,'barrel');
  fragment(works,4.48,1.89,'scrap');
  rail(works,-2.44,-2.79,-.6,-2.79);
  rail(works,.62,-2.79,2.65,-2.79);
  rail(works,3.3,2.65,5.25,2.6);

  for (const [x,y,width,height,index] of [[-4.1,-3.4,2.42,1.36,0],[2.9,3.99,2.24,1.45,1],
    [-3.3,2.85,1.66,1.12,2],[4.7,-3.34,2.33,1.27,3],[5.7,-2.68,1.32,.91,0]]) {
    boulder(crater,x,y,width,height,index);
  }
  for (const [x,y,kind] of [[-2.22,-2.50,'hull'],[2.49,1.14,'hull'],[.86,-2.47,'barrel'],
    [1.57,-2.73,'scrap'],[-2.21,1.28,'barrel'],[.78,1.95,'scrap'],[.34,-1.71,'scrap']]) {
    fragment(crater,x,y,kind);
  }

  minePortal(scene,at(mine,0,-.85),at(mine,.2,-4.6));
  boulder(mine,-2.26,.72,2.28,1.79,3);
  boulder(mine,2.52,.93,2.23,2.18,1);
  fragment(mine,1.80,-5.64,'hull');
  fragment(mine,-1.88,-2.61,'barrel');
  rail(mine,-2.70,-2.14,-3.08,-.53);

  manor(scene,at(mansion,-1.85,0),at(mansion,-2.4,-4.14));
  rail(mansion,-4.31,-2.84,-2.98,-2.89);
  rail(mansion,-.81,-2.87,.92,-2.88);
  lamp(mansion,2.34,-2.64,-4);
  dryPlant(scene,at(mansion,-4.5,-1.45),1.25,0);
  dryPlant(scene,at(mansion,.86,1.48),1.59,0);

  for (const [x,y,width,height,index] of [[-2.2,2.85,3.42,2.18,1],[.1,3.85,2.53,1.76,2],
    [-3.8,3.95,1.4,.94,0],[6.22,-2.45,2.93,1.74,3],[7.17,-3.33,1.65,1.20,1]]) {
    boulder(wilderness,x,y,width,height,index);
  }
  dryPlant(scene,at(wilderness,2.6,-1.95),1.38,0);
  dryPlant(scene,at(wilderness,3.2,-1.65),.65,1);

  for (const [longitude,latitude,side] of [[-56,37,-1],[-103,-38,1],[-151,42,1],[-151,-20,1],
    [107,36,1],[54,-35,1],[24,-15,-1],[-87,-53,1],[-112,47,1]]) {
    const site = atSite(scene,at([longitude,latitude],.8,side*2.1));
    site.block(0,0,.38,.102,.12,.87,[.36,.27,.22]);
    site.block(0,0,.78,.55,.10,.22,[.62,.44,.29]);
    site.block(.14,-.064,.79,.13,.033,.087,[.92,.63,.32],.56);
  }

  // Stable scatter is sparse overall and groups around dry outcrops, leaving roads and pickups open.
  const radius = scene.spec.radius;
  const centers = Object.values(districts).map(vexoraDirection);
  for (let i = 0; i < 490; i++) {
    const y = 2*rng()-1;
    const angle = rng()*TAU;
    const ring = Math.sqrt(1-y*y);
    const n = [ring*Math.cos(angle),y,ring*Math.sin(angle)];
    const size = .38 + rng()*1.09;
    const near = n2 => distance(n,n2,radius);
    if (near(UP) < 2 || centers.some(center => near(center) < 6.9) ||
        near(scene.ship) < 5 || near(scene.resident.n) < 1.3 ||
        trailDistance(n,scene) < 2.55 || scene.loot.some(item => near(item.n) < 1.25) ||
        !clearSurface(n,scene,null)) continue;
    if (i % 5 < 3) {
      rock(scene,n,size,size*(.35 + .49*rng()),rockTints[i%4],angle,size>.67);
    } else {
      dryPlant(scene,n,size,i%9 === 0 ? 0 : 1);
    }
  }
}
