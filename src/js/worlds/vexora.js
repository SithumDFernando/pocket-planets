import { distance, mix, random, scale, TAU, UP } from '../math.js?v=mycora-20261229b';
import {
  antennaTower, atSite, bench, brokenSpacecraft, dryPlant, dryTree, factory, fence, frontHouse,
  garage, generator, lantern, manor, minePortal, pipeBridge, repairTent, retainingWall, roadsideSign, rock,
  salvageCrane, salvageEngine, salvageLift, serviceIsland, shopEquipment, suppliesStall, supplyCrate, tankBattery, timberGate, tireStack, waterTower, workbench, wreck, yardTrough
} from '../geometry/vexora.js?v=mycora-20261229e';
import { clearSurface } from '../player.js?v=mycora-20261229e';
import { outward } from '../geometry/mesh.js?v=mycora-20261229b';
import { groundRadius, trailDistance } from './terrain.js?v=mycora-20261229e';
import { drainage } from './vexora-drainage.js?v=mycora-20261229b';
import { districtPoint, districts, landmarks, npcSites, outcrops, vexoraDirection, villageHouses } from './vexora-layout.js?v=mycora-20261229b';

const rockTints = [[.47,.37,.32],[.44,.42,.39],[.55,.43,.34],[.38,.36,.36]];

function drawDrainage(scene) {
  const silts = [[.265,.325,.313],[.30,.375,.35],[.335,.395,.365]];
  for (const {site,stations} of drainage) {
    const banks = stations.map(([x,y],i) => {
      const [ax,ay] = stations[Math.max(0,i-1)];
      const [bx,by] = stations[Math.min(stations.length-1,i+1)];
      const span = Math.hypot(bx-ax,by-ay);
      return [(ay-by)/span,(bx-ax)/span];
    });
    function ripple(x,y,nx,ny,width,side) {
      const ray = districtPoint(site,x+nx*width*side,y+ny*width*side);
      return scale(ray,groundRadius(ray,scene)+.043);
    }
    for (let i=1; i<stations.length; i++) {
      const [ax,ay,aw] = stations[i-1];
      const [bx,by,bw] = stations[i];
      const divisions = Math.ceil(Math.hypot(bx-ax,by-ay)/.30);
      const [nx,ny]=banks[i-1], [mx,my]=banks[i];
      let previous;
      for (let j=0; j<=divisions; j++) {
        const t = j/divisions;
        const x = mix(ax,bx,t), y = mix(ay,by,t), width = mix(aw,bw,t);
        const row = [-1,.15,1].map(side => ripple(x,y,mix(nx,mx,t),mix(ny,my,t),width,side));
        if (previous) {
          for (let band=0;band<2;band++) {
            const tint = silts[(i+j+band)%3];
            if (j>1 || aw>0) outward(scene.mesh,previous[band],previous[band+1],row[band],[0,0,0],tint,1,.26);
            if (j<divisions || bw>0) outward(scene.mesh,row[band],previous[band+1],row[band+1],[0,0,0],tint,1,.26);
          }
        }
        previous=row;
      }
    }
  }
}

export function decorateVexora(scene) {
  const { crash, village, workshop, industrial, basin } = districts;
  const { antenna, dryRidge, manor: estate, mine, crane, wreck: hull, territory } = landmarks;
  const at = districtPoint;
  const rng = random(scene.spec.seed + 1192);
  const fragment = (area,x,y,kind) => wreck(scene,at(area,x,y),at(area,x+.4,y-.9),kind);
  const boulder = (area,x,y,width,height,index) =>
    rock(scene,at(area,x,y),width,height,rockTints[index%4],index*1.13);
  const rail = (area,x,y,endX,endY) => fence(scene,at(area,x,y),at(area,endX,endY));
  const crate = (area,x,y,stacked) => supplyCrate(scene,at(area,x,y),at(area,x-.8,y-1.5),stacked);
  const lamp = (area,x,y,frontY) => lantern(scene,at(area,x,y),at(area,x,frontY));

  // Crashlands. The debris lies alongside the route over the rise to the parked ship.
  for (const [x,y,kind] of [[-2.15,5.65],[-3.65,3.8],[-.45,2.95],
    [-1.65,1.42],[-.90,-1.75],[.99,-1.95],[3.35,1.87,'hull'],[4.5,3.45],[-4.25,6.02],[-1.7,7.64]]) {
    fragment(crash,x,y,kind);
  }
  repairTent(scene,at(crash,6.50,-1.65),at(crash,2.25,-.45));
  workbench(scene,at(crash,5.7,-3.25),at(crash,3.5,-.8),false);
  fragment(crash,7.55,-.7,'barrel');
  crate(crash,7.68,-2.32,true);
  lamp(crash,4.14,-1.28,-1.7);
  lamp(crash,8.30,-3.08,-3.8);
  rail(crash,7.62,1.05,10.64,.58);
  rock(scene,at(crash,3.85,-1.99),1.41,.63,[.58,.43,.34],.62);
  rock(scene,at(crash,3.72,1.69),1.18,.53,[.62,.47,.37],1.31);
  rock(scene,at(crash,2.87,-3.12),1.31,.55,[.55,.40,.31],1.7);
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

  // Life in the village radiates from the shared water point. Away from the
  // square, porches and back yards face the side lanes at their own angles.
  for (const [site,front,style] of villageHouses) frontHouse(scene,at(site),at(front),style);
  waterTower(scene,at(village,3.85,4.38),at(village,2.9,1.25));
  yardTrough(scene,at(village,3.33,3.08),at(village,3.4,1.17));
  for (const [i,[x,y,fx,fy]] of [[6.8,3.25,4.9,1.6],[4.0,1.63,2.4,.65],
    [1.33,5.37,1,2.4],[-3.32,2.86,-1.23,1.6],[7.9,-2.85,8.4,-.7]].entries()) {
    suppliesStall(scene,at(village,x,y),at(village,fx,fy),i%3);
  }
  for (const [x,y,fx,fy] of [[1.45,3.53,2,1.5],[-5.16,6.92,-2.4,5.2],
    [-9.2,-1.73,-7,.7],[-16.35,5.03,-16.6,3.4],[3.39,8.3,2,6.6]]) {
    bench(scene,at(village,x,y),at(village,fx,fy));
  }
  for (const [x,y,front] of [[17.9,-2.15,-3.8],[16.0,-3.84,-2.2],[11.8,.34,-1.8],[10.8,-2.67,-1.3],
    [5.44,3.45,0],[1.6,-2.64,-1],[-4.8,-1.61,.4],[-8.7,2.79,.7],[-13.8,3.16,1.4],
    [-3.95,7.4,5.7],[-4.63,12.62,10.9],[-12.4,11.21,13.3],[6.0,10.45,8.6],
    [10.93,4.65,3.8],[-6.55,-3.87,-4.4],[-11.2,-10.4,-7.8],[9.95,-7.9,-9.7]]) lamp(village,x,y,front);
  for (const [x,y,endX,endY] of [[15.35,.15,17.65,-.13],[13.91,-4.27,15.76,-4.82],
    [-13.83,-2.72,-16.25,-2.89],[-10.82,8.6,-12.34,7.61],[-9.7,15.33,-6.7,15.72],
    [11.25,11.0,13.31,10.4],[1.85,12.8,3.85,13.05],[-4.42,-11.5,-7.66,-12.16],
    [11.9,-12.62,14.71,-13.22]]) rail(village,x,y,endX,endY);
  for (const [x,y,stacked] of [[5.67,4.52,true],[.73,5.98,false],[-3.5,3.78,true],[8.43,3.18,false],
    [7.5,-3.85,false],[12.6,2.0,false],[-15.5,-2.35,true],[-12.71,15.22,false],[-8.11,-9.8,false]]) {
    crate(village,x,y,stacked);
  }
  for (const [x,y] of [[4.9,4.99],[4.63,5.55],[2.51,5.27],[-12.97,5.37],[-5.46,-9.6],[9.9,11.26]]) {
    fragment(village,x,y,'barrel');
  }
  roadsideSign(scene,at(village,17.0,.56),at(village,18.8,-4.8),0);
  roadsideSign(scene,at(village,-17.1,1.25),at(village,-19,4.9),0);
  for (const [x,y,height] of [[-.8,4.48,1.19],[-5.78,8.34,1.24],[-14.3,9.8,1.16],
    [-16.35,15.03,1.30],[7.4,13.4,1.17],[12.2,10.5,1.24],[3.5,-8.95,1.17]]) {
    dryTree(scene,at(village,x,y),at(village,x+1,y-.25),height);
  }
  for (const [x,y,width,height,index] of [[4.25,-11.47,1.6,.72,2],[8.27,-12.35,2.25,1.09,1],
    [11.8,-14.6,2.12,.9,0],[14.62,-16.25,2.35,1.22,3],[16.92,-14.82,1.9,.84,2],
    [17.9,-20.72,2.8,1.23,0],[14.8,10.25,2.35,1.48,1],[-11.5,17.34,2.7,1.33,2]]) {
    boulder(village,x,y,width,height,index);
  }
  for (const [x,y,size] of [[5.4,-11.2,.93],[7.32,-11.44,.86],[10.6,-13.7,1.02],
    [13.9,-14.45,.64],[16.8,-16.7,.85],[19.1,-18.45,1.12],[21.55,-16.5,.77]]) {
    dryPlant(scene,at(village,x,y),size,1);
  }

  // Gravel and exposed slate mark the shallow crossing between pools.
  for (const [x,y,width] of [[8.13,-9.1,.63],[8.51,-9.28,.70],[9.02,-9.59,.59]]) {
    rock(scene,at(village,x,y),width,.060,[.49,.52,.45],x,false);
  }
  for (const [x,y,height] of [[-1.8,-16.3,1.31],[-4.3,-17.15,1.5],[-.61,-18.6,1.23],
    [-3.55,-20.63,1.43],[-6.03,-19.23,1.2],[-5.46,-15.78,1.27],[.78,-16.91,1.15]]) {
    dryTree(scene,at(village,x,y),at(village,x+.4,y-.7),height);
  }
  boulder(village,-3.43,-15.85,2.54,1.32,2);
  boulder(village,-6.37,-23.8,2.30,1.17,0);
  bench(scene,at(village,-2.76,-17.38),at(village,-1.8,-16.1));

  // The timber opening marks the change from dusty trail to the slate work yard.
  timberGate(scene,at(workshop,9.7,-2.60),at(workshop,12.1,-1.15));
  for (const [x,y,endX,endY] of [[-8.28,1.28,-8.23,4.94],[-8.23,4.94,-6.58,7.1],
    [-6.58,7.1,-3.81,7.65],[6.70,1.54,7.45,3.42],[7.45,3.42,7.7,6.25],
    [1.78,-5.68,4.36,-5.52],[4.36,-5.52,6.58,-5.21]]) rail(workshop,x,y,endX,endY);
  for (const [x,y,w,h] of [[-9.15,2.41,3.12,1.98],[-8.76,6.39,3.65,1.82],[-6.58,8.23,2.45,1.46],[-4.35,9.19,2.78,1.58]]) {
    rock(scene,at(workshop,x,y),w,h,[.37,.43,.44],x);
  }
  roadsideSign(scene,at(workshop,12.82,-3.40),at(workshop,14.6,-1.7),1);
  lamp(workshop,-2.74,-4.9,-3);
  lamp(workshop,6.1,-4.95,-3.1);

  // Working yard: the lift and bench have room on either side of the garage.
  garage(scene,at(workshop,-.65,3.43),at(workshop,.25,-1.7));
  salvageLift(scene,scene.landmark,at(workshop,-2.75,-3));
  frontHouse(scene,at(workshop,5.68,4.59),at(workshop,4.95,.3),2);
  workbench(scene,at(workshop,.50,-.66),at(workshop,1.30,-4),true);
  shopEquipment(scene,at(workshop,3.70,1.25),at(workshop,3.2,-2));
  lamp(workshop,-4.21,-1.27,-2.4);
  for (const [x,y,kind] of [[-3.73,2.32,'barrel'],[-3.5,1.54,'barrel'],[3.69,.81,'barrel'],
    [4.95,-.65,'hull'],[5.33,1.08],[4.88,-2.05]]) fragment(workshop,x,y,kind);
  rail(workshop,2.8,7.08,5.93,7.37);
  tireStack(scene,at(workshop,6.16,2.37),2);
  crate(workshop,7.37,.37,true);
  crate(workshop,6.72,-.24,false);
  serviceIsland(scene,at(workshop,10.4,-7.6),at(workshop,9.4,-5.4));
  tireStack(scene,at(workshop,12.0,-7.9),3);
  tireStack(scene,at(workshop,13.08,-8.52),1);
  crate(workshop,6.5,1.75,true);
  crate(workshop,-5.1,2.45,false);
  lamp(workshop,8.77,-5.77,-4.4);
  lamp(workshop,11.89,-6.51,-4);

  // Brick and pipework define the old industrial terrace from the road.
  pipeBridge(scene,at(industrial,8.58,-5.94),at(industrial,7,-5.5));
  tankBattery(scene,at(industrial,2.95,4.69),at(industrial,3.8,2.1));
  const brick = [.48,.29,.23];
  for (const [ax,ay,bx,by] of [[-9.78,-2.49,-7.69,-2.43],[-7.69,-2.43,-5.47,-2.58],
    [-5.47,-2.58,-3.2,-2.87],[-8.97,-.40,-8.09,1.22],[-8.09,1.22,-8.27,3.37],
    [3.06,6.03,5.59,5.97],[5.59,5.97,8.2,5.78]]) {
    retainingWall(scene,at(industrial,ax,ay),at(industrial,bx,by),brick);
  }
  factory(scene,at(industrial,-.6,.59),at(industrial,-.6,-4));
  generator(scene,at(industrial,8.4,.21),at(industrial,7.15,-4.8));
  fragment(industrial,-4.65,.33,'hull');
  fragment(industrial,-4.55,2.15,'barrel');
  fragment(industrial,5.54,1.95);
  crate(industrial,-6.55,-1.57,true);
  crate(industrial,6.59,3.55,true);
  tireStack(scene,at(industrial,4.85,4.62),3);
  roadsideSign(scene,at(industrial,12.40,-6.53),at(industrial,13,-4.0),0);
  rail(industrial,9.74,2.73,10.45,4.62);
  rail(industrial,6.96,4.55,10.45,4.62);
  crate(industrial,6.6,1.47,true);
  tireStack(scene,at(industrial,8.40,-2.33),2);
  fragment(industrial,10.33,-3.05,'barrel');
  lamp(industrial,6.24,-3.09,-5.5);
  lamp(industrial,-9.73,.63,-.6);
  lamp(industrial,2.04,-3.80,-5.5);
  manor(scene,at(estate,0,.27),at(estate,0,-4.14));
  rail(estate,-3.86,-2.96,-2.18,-2.96);
  rail(estate,1.55,-2.87,3.88,-2.87);
  lamp(estate,2.74,-3.31,-4.2);
  dryPlant(scene,at(estate,-3.59,-.85),1.48,0);
  dryPlant(scene,at(estate,3.81,1.32),1.61,0);

  // Pale ledges frame the high rim. Amber markers lead down the switchback.
  for (const [x,y,w,h,turn] of [[10.15,11.15,2.8,1.62,1.5],[12.73,9.34,3.48,1.96,.9],
    [14.97,9.49,3.06,1.65,.4],[15.8,4.35,2.26,1.53,1.18],[16.3,-1.02,2.38,1.24,1.7],
    [18.3,1.2,2.68,1.48,1],[-8.78,7.12,2.55,1.37,.22]]) {
    rock(scene,at(basin,x,y),w,h,[.72,.62,.50],turn);
  }
  for (const [ax,ay,bx,by] of [[13.53,5.38,15.58,5.47],[15.58,5.47,16.76,6.04],
    [12.63,-2.79,12.69,-1.57],[12.87,-.42,11.72,1.29]]) {
    retainingWall(scene,at(basin,ax,ay),at(basin,bx,by),[.65,.57,.46]);
  }
  bench(scene,at(basin,15.77,7.8),at(basin,12.9,5.7));
  lamp(basin,15.30,5.95,7.8);
  lamp(basin,14.55,-2.42,-4.8);
  lamp(basin,10.48,-.38,-2.5);
  roadsideSign(scene,at(basin,15.02,-5.31),at(basin,14.55,-7.5),0);

  // The floor is ash-dark with ruined equipment apart from the crane's work area.
  salvageCrane(scene,at(crane),at(basin,9.5,1.35));
  const delivery = atSite(scene,at(basin,10.76,2.26),at(basin,9.1,-.4));
  for (const [x,y] of [[-.77,-.57],[.77,-.57],[-.77,.57],[.77,.57]]) {
    delivery.block(x,y,.02,.36,.15,.10,[.84,.66,.43],.27);
  }
  brokenSpacecraft(scene,at(hull),at(basin,2.42,2.3));
  salvageEngine(scene,at(basin,.7,4.84),at(basin,-.8,5.33));
  salvageEngine(scene,at(basin,2.17,-5.52),at(basin,3.4,-4.4));
  crate(basin,-2.29,5.59,true);
  crate(basin,5.3,-4.61,false);
  for (const [x,y,width,height,index] of [[-5.0,-5.9,3.5,2,0],[-6.3,-3.2,2.6,1.67,1],
    [-3.9,-7.8,2.8,1.31,2],[-6.7,-6.0,1.65,.97,3],[-9.65,1.0,3.65,2.32,2],
    [-10.4,3.95,2.40,1.30,1],[-4.40,13.4,2.30,1.54,3],[3.65,-8.9,2.32,1.36,1],
    [3.90,6.45,2.19,1.21,0],[8.95,6.85,2.5,1.57,2],[7.55,-4.35,2.0,1.28,1]]) {
    boulder(basin,x,y,width,height,index);
  }
  for (const [x,y,kind] of [[-4.25,4.45,'hull'],[3.9,-4.3,'hull'],[6.17,-2.80,'barrel'],
    [4.5,-3.60],[4.18,-5.1],[-.78,-5.77,'barrel'],[-3.36,2.2],[-.71,3.72]]) fragment(basin,x,y,kind);
  tireStack(scene,at(basin,11.90,3.12),2);
  crate(basin,10.74,4.0,true);
  lamp(basin,11.18,5.26,3.4);
  rail(territory,1.21,-1.1,2.5,-.8);
  rail(territory,2.5,-.8,2.94,.52);
  for (const [x,y,nextY] of [[-6.75,-11.7,-13],[1.0,-11.4,-13],[13.2,-9.55,-10.6],
    [14.7,-6.8,-4.0],[10.47,-.05,-1.9],[-6.82,9.42,8]]) lamp(basin,x,y,nextY);

  minePortal(scene,at(mine,0,.36),at(basin,1.94,8.1));
  boulder(mine,-2.26,1.04,2.28,1.79,3);
  boulder(mine,2.82,1.52,2.23,2.18,1);
  fragment(mine,5.75,1.9,'hull');
  fragment(mine,-2.95,-1.78,'barrel');

  drawDrainage(scene);

  // Outcrops extend the skyline along the ridge spine while leaving saddles open.
  const ridgeStone = [[.44,.36,.33],[.55,.44,.36],[.43,.42,.42]];
  for (const [i,[site,x,y,w,h,turn]] of [
    [[62,10],-1.2,1.2,3.05,1.82,.1], [[67,6],0,1,3.7,2.24,.4], [[74,4],.8,.5,3.32,1.72,.14],
    [[92,7],-.25,1.77,4.15,2.41,.6], [[99,8],.6,.7,3.4,2.06,.3], [[107,9],.5,1.1,3.15,1.72,.22],
    [[114,5],.4,1.52,3.38,1.52,.38], [[124,-1],1.3,-.6,2.65,1.36,.7],
    [[71,-35],.2,1.6,3.45,1.69,.41], [[79,-36],.8,.37,2.9,1.46,.2],
    [[111,-32],1.44,1.65,3.43,1.88,.56], [[118,-30],1.72,1.5,3.85,1.71,.58],
    [[-102,-52],.24,.75,3.86,2.13,.71], [[-113,-48],.18,1.4,3.40,1.65,.57],
    [[-135,-48],-.4,1.37,3.77,2.04,.45], [[-143,-43],.29,1.43,4.1,2.12,.84],
    [[-150,-38],.48,.65,3.38,1.98,.71],
    [[56,-69],.6,-.8,2.87,1.63,.55], [[71,-73],.4,-.9,3.54,1.89,.58],
    [[91,-73],-.6,-1.2,3.74,1.86,.90], [[103,-75],.74,-.96,2.78,1.29,.8],
    [[139,-65],1.03,-1.16,3.50,1.79,.63]
  ].entries()) {
    const n=at(site,x,y);
    if (trailDistance(n,scene)>w*.80+1.0 && clearSurface(n,scene,null)) {
      rock(scene,n,w,h,ridgeStone[i%3],turn);
    }
  }

  // Tall trees mark the hollows from the hilltops. Low scrub kept near the
  // trunks gives the groves layers while leaving walking gaps at ground level.
  for (const [area,trees] of [
    [[96,-24],[[-3.1,2.5,2.2],[-.4,3.6,1.55],[2.35,2.2,1.88],[3.4,-.15,1.38],
      [.65,-2.76,2.05],[-2.82,-2.25,1.56],[-4.5,.2,2.04],[1.4,4.85,1.1]]],
    [[102,-32],[[-3.3,.0,1.74],[-1.75,-2.7,2.22],[1.05,-3.05,1.60],[3.15,-1.1,1.94],
      [3.66,1.65,1.43],[1.45,3.3,2.16],[-1.16,2.8,1.52]]],
    [[-135,-58],[[-3.55,-1.32,1.64],[-1.32,-3.42,1.98],[1.42,-2.03,1.42],[3.85,.75,2.11],
      [1.36,2.71,1.45],[-1.55,2.9,1.87],[-4.29,1.44,1.18]]]
  ]) {
    for (const [x,y,size] of trees) {
      const n=at(area,x,y);
      if (trailDistance(n,scene)<1.45 || !clearSurface(n,scene,null)) continue;
      dryTree(scene,n,at(area,x-.74,y+.62),size);
      dryPlant(scene,at(area,x+.60,y-.46),size*.51,1);
      dryPlant(scene,at(area,x-.72,y+.18),size*.39,1);
    }
  }
  for (const [site,x,y,front] of [[[84,3],-1.2,.75,-1.5], [[90,-18],.95,.7,-1],
    [[-126,-49],-1.28,.71,-.95]]) {
    if (trailDistance(at(site,x,y),scene)>1.0) lamp(site,x,y,front);
  }

  // Low ribs and scrub belts leave each road open and give the empty hemisphere
  // its own walks: Dry Ridge, the south gullies, and a sparse northern overlook.
  for (const [area, x, y, width, height, index] of [
    [crash,-7.5,-7.8,3.35,1.81,1],[crash,-8.8,-9.1,1.88,1.05,0],
    [crash,-4.6,-12.7,2.9,1.49,2],[crash,4.1,-12.3,2.6,1.17,0],
    [crash,9.0,6.3,3.71,2.04,3],[crash,12.1,5.96,2.56,1.33,1],
    [workshop,3.2,-11.6,3.35,1.52,0],[workshop,4.8,-13,2.07,1.08,2],
    [industrial,-6.55,-9.12,3.52,1.42,3],[industrial,-8.8,-10.2,2.82,1.17,1],
    [basin,8.76,16.0,3.62,1.64,1],[basin,6.88,16.6,2.67,1.35,0],
    [[-12,-34],0,0,3.62,2.18,1], [[-12,-34],2.25,1.63,2.81,1.51,2],
    [[76,-12],0,0,3.82,2.29,3], [[76,-12],2.44,-1.16,3.02,1.79,2]
  ]) {
    if (trailDistance(at(area,x,y),scene) > width*.55+1.55) boulder(area,x,y,width,height,index);
  }
  for (const [position,size] of [[[7,-29],1.14],[[12,-34],1.35],[[7,-40],1.52],
    [[-13,-31],1.58],[[-10,-38],1.2],[[73,-8],1.36],[[79,-7],1.27]]) {
    dryTree(scene,at(position),at(position,.3,-.8),size);
  }
  const radius = scene.spec.radius;
  const centers = Object.values(districts).map(vexoraDirection);
  const reserved = [UP, scene.ship, ...scene.loot.map(item=>item.n),
    ...npcSites.map(([, , position])=>vexoraDirection(position))];
  const open = (n, clearance) => trailDistance(n,scene) > clearance &&
    reserved.every(target=>distance(n,target,radius) > clearance) && clearSurface(n,scene,null);
  for (const [area,count,spread] of [
    [[-79,47],12,5.6], [[-26,47],9,4.4], [[-4,7],8,4.6], [[19,-38],10,5.2],
    [[60,-25],9,6.5], [[85,17],8,5.1], [[116,37],9,5.2], [[-161,30],8,4.6],
    [[-101,-36],9,5.4], [[-38,-45],9,4.9], [[48,60],9,5.1], [[152,-57],10,5.4]
  ]) {
    const planted = [];
    for (let i=0;i<count*5 && planted.length<count;i++) {
      const angle = rng()*TAU;
      const gap = Math.sqrt(rng())*spread;
      const x = Math.cos(angle)*gap, y = Math.sin(angle)*gap;
      const n = at(area,x,y);
      if (!open(n,2.55) || planted.some(other=>distance(n,other,radius)<1.9)) continue;
      dryTree(scene,n,at(area,x+Math.cos(angle),y+Math.sin(angle)),.91+rng()*.61);
      planted.push(n);
      const shade = at(area,x-.58,y-.6);
      if (open(shade,2.3)) dryPlant(scene,shade,.58+rng()*.50,1);
    }
  }
  for (const [area, rocks, scrub, angle] of outcrops) {
    for (let i=0; i<rocks+scrub+6; i++) {
      const x = (i - (rocks+scrub+5)/2) * .80;
      const y = 1.1*Math.sin(i*1.48) + rng()-.5;
      const n = at(area,x*Math.cos(angle)-y*Math.sin(angle),x*Math.sin(angle)+y*Math.cos(angle));
      const size = .65 + rng()*1.84;
      if (!open(n,2.35)) continue;
      if (i < rocks) rock(scene,n,size,size*(.49+.46*rng()),rockTints[i%4],angle+i,1.16<size);
      else if (i < rocks+scrub) dryPlant(scene,n,size*.86,i%3 ? 1 : 0);
      else dryPlant(scene,n,.55*size,1);
    }
  }
  // Small non-solid ground details supply texture between the authored formations.
  for (let i=0; i<500; i++) {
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
