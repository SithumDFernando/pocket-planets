import { lumoraDetails } from '../worlds/lumora-layout.js?v=mycora-20261229b';
import { add, blend, cross, distance, dot, frameAt, local, RIGHT, scale, smooth, sub, tangent, TAU, unit, UP } from '../math.js?v=mycora-20261229b';
import { amber, beam, bevel, box, cream, hull, lens, mint, MODEL_AXES, navy, pointed, tier, triangle } from './mesh.js?v=mycora-20261229b';
import { appendModel } from './ship.js?v=mycora-20261229b';
import { groundRadius, shadow, surface } from '../worlds/terrain.js?v=mycora-20261229b';
import { riftDirection, riftIsOpen } from '../worlds/rift.js?v=mycora-20261229b';
import { COUPLER, CROWN_SPORE, worlds } from '../worlds/definitions.js?v=mycora-20261229b';

export function drawRift(scene, mesh, glows, view, time) {
  const { rift } = scene;
  if (!rift || dot(rift.n,view.depth) < -.11) return;
  const open = riftIsOpen(rift, time);
  const tint = open ? [.51,1,.62] : [1,.51,.32];
  const tips = [];
  for (const side of [-1,1]) {
    const n = riftDirection(rift,side*.88,0);
    const o = add(surface(n,scene),scale(n,.60));
    tips.push(o);
    box(mesh,o,frameAt(n),0,0,.04,.18,.19,.14,tint,.87);
    pickupGlow(glows,o,.36,tint,.28, view);
  }
  if (!open) beam(mesh,tips[0],tips[1],.075,tint,.87);
  if (rift.recovered || dot(rift.core,view.depth) < .04) return;
  const axes = frameAt(rift.core);
  const o = add(surface(rift.core,scene),scale(rift.core,.51));
  const coreTint = rift.crossed ? [.52,.97,1] : [.38,.61,.72];
  pointed(mesh,o,axes,.31,-.32,.43,coreTint,.63,6);
  pickupGlow(glows,o,.75,coreTint,rift.crossed ? .45 : .20, view);
}

function modelPickup(kind) {
  const mesh = [];
  const o = [0,0,0];
  const axes = MODEL_AXES;
  switch (kind) {
    case 'vexora':
    case 'coupler': {
      const special = kind === 'coupler';
      const width = special ? .88 : .67;
      bevel(mesh,o,axes,[width,.48,.47],[.82,.52,.28]);
      box(mesh,o,axes,0,0,.22,width*.69,.33,.066,navy);
      box(mesh,o,axes,0,0,.266,width*.47,.23,.05,special ? mint : [1,.80,.44],.78);
      if (special) box(mesh,o,axes,0,.239,-.02,width*.57,.045,.16,[.68,.75,.64],.30);
      break;
    }
    case 'mycora':
    case 'crown': {
      const crown = kind === 'crown';
      const tint = crown ? [.87,1,.47] : [.58,.89,.45];
      pointed(mesh,o,axes,crown ? .32 : .23,-.23,crown ? .53 : .39,tint,.58,6);
      for (let i=0;i<3;i++) {
        const angle=i*TAU/3;
        const center=[.24*Math.cos(angle),.24*Math.sin(angle),-.105];
        pointed(mesh,center,axes,.148,-.13,.18,crown ? [1,.55,.68] : [.31,.73,.52],.54,4);
      }
      break;
    }
    case 'aethron':
      bevel(mesh,o,axes,[.56,.28,.73],[.38,.46,.57]);
      for (const side of [-1,1]) {
        box(mesh,o,axes,0,side*.146,.06,.28,.036,.075,[.56,.93,.94],.76);
        box(mesh,o,axes,-.089,side*.146,-.125,.10,.038,.16,[.56,.93,.94],.76);
      }
      break;
    case 'cryon':
      pointed(mesh,[0,0,-.10],axes,.26,-.24,.59,[.58,.86,1],.56,5,.18);
      pointed(mesh,[-.23,-.09,-.15],axes,.137,-.16,.29,[.79,.81,1],.56,4,-.08);
      break;
    case 'nexaris': {
      const r = .355;
      const p = t => [Math.cos(t)*r,0,Math.sin(t)*r];
      for (let i=0;i<6;i++) beam(mesh,p(i*TAU/6),p((i+1)*TAU/6),.081,[.80,.57,.97],.71);
      pointed(mesh,o,axes,.125,-.18,.22,[1,.78,.61],.85,4);
      break;
    }
    case 'lumora':
      for (let i=0;i<5;i++) {
        const t=i*TAU/5;
        const petal=[.267*Math.cos(t),.267*Math.sin(t),-.02];
        pointed(mesh,petal,axes,.18,-.09,.22,[1,.54,.65],.52,5);
      }
      pointed(mesh,o,axes,.166,-.18,.31,[1,.85,.49],.69,6);
      break;
  }
  return new Float32Array(mesh);
}

const pickupColors = {
  vexora: [1,.69,.32], mycora: [.50,1,.57], aethron: [.39,.88,1],
  cryon: [.62,.79,1], nexaris: [.84,.52,1], lumora: [1,.61,.65],
  coupler: [.40,.94,.83], crown: [.73,1,.44]
};
const pickupModels = Object.fromEntries(Object.keys(pickupColors).map(kind => [kind,modelPickup(kind)]));
export const glowRing = Array.from({ length: 14 }, (_, i) => [Math.cos(i*TAU/14), Math.sin(i*TAU/14)]);

export function pickupGlow(mesh, origin, radius, tint, opacity, view) {
  const axes = [view.right, view.up, view.depth];
  const inner = glowRing.map(([x,y]) => local(origin,axes,x*radius*.40,y*radius*.40,0));
  const outer = glowRing.map(([x,y]) => local(origin,axes,x*radius,y*radius,0));
  const fade = opacity * .44;
  for (let i=0;i<glowRing.length;i++) {
    const j = (i+1)%glowRing.length;
    triangle(mesh,origin,inner[i],inner[j],tint,[opacity,fade,fade],1);
    triangle(mesh,inner[i],outer[i],outer[j],tint,[fade,0,0],1);
    triangle(mesh,inner[i],outer[j],inner[j],tint,[fade,0,fade],1);
  }
}

export function drawLoot(scene, mesh, shadows, glows, view, time, reducedMotion) {
  const { loot, ship, guide, spec } = scene;
  for (const [index, item] of loot.entries()) {
    const visibility = smooth(.04, .24, dot(item.n, view.depth));
    if (item.taken || visibility === 0) continue;
    const phase = time * 2.7 + item.n[0] * 5;
    const bob = reducedMotion ? 0 : .10 * Math.sin(phase);
    const origin = add(item.ground, scale(item.n, (.59 + bob) * visibility));
    const angle = reducedMotion ? .6 : time * .83 + item.n[1] * 3;
    const x = add(scale(item.axes[0], Math.cos(angle)), scale(item.axes[1], Math.sin(angle)));
    const axes = [x, cross(item.n, x), item.n].map(axis => scale(axis,visibility));
    const kind = ship && index === COUPLER ? 'coupler' : guide && index === CROWN_SPORE ? 'crown' : spec.id;
    appendModel(mesh,pickupModels[kind],origin,axes);
    const special = kind === 'coupler' || kind === 'crown';
    const pulse = reducedMotion ? .94 : .92 + .08 * Math.sin(phase);
    const scan = scene.scanEnds > time;
    pickupGlow(glows,origin,(scan ? 1.18 : special ? .82 : .66)*visibility,pickupColors[kind],
      (scan ? .63 : .49)*visibility*pulse, view);
    shadow(shadows,item.n,special ? .54 : .42,special ? .49 : .37,.27 * visibility, [0, 0], scene);
  }
}

function modelSedge() {
  const mesh = [];
  const origin = [0, 0, 0];
  const axes = [RIGHT, [0, 1, 0], UP];
  const skin = [.57,.78,.52];
  const coat = [.32,.57,.43];
  const cap = [.88,.51,.60];
  // A broad mushroom cap and a warm face distinguish Sedge from Zulu at planet scale.
  bevel(mesh, [0,0,.44], axes, [.61,.44,.52], coat);
  addSedgeCap(mesh, axes, cap);
  lens(mesh, [0,.211,1.02], axes, .60, .21, .39, skin, .21);
  box(mesh, origin, axes, 0, .312, .92, .112, .035, .027, [.22,.36,.26], .55);
  box(mesh, origin, axes, 0, .226, .53, .22, .035, .24, [.83,.72,.49], .24);
  for (const side of [-1, 1]) {
    bevel(mesh, [side*.18,.06,.105], axes, [.23,.29,.18], [.52,.66,.39]);
    bevel(mesh, [side*.36,.04,.47], axes, [.19,.18,.35], skin);
    box(mesh, origin, axes, side*.125, .323, 1.061, .070, .034, .107, navy, .72);
    box(mesh, origin, axes, side*.143, .343, 1.085, .024, .010, .035, cream, .8);
    box(mesh, origin, axes, side*.28, .255, .976, .075, .036, .044, cap, .30);
  }
  return new Float32Array(mesh);
}

function addSedgeCap(mesh, axes, cap) {
  const stem = [0,-.015,1.04];
  bevel(mesh, stem, axes, [.65,.51,.57], [.55,.73,.47]);
  tier(mesh, stem, axes, .14, .30, .31, .53, 8, [.83,.69,.60]);
  tier(mesh, stem, axes, .30, .49, .532, .36, 8, cap, -.06);
  tier(mesh, stem, axes, .49, .56, .35, .14, 8, blend(cap, cream, .22), -.09);
  for (const [x,y] of [[-.27,.17],[.12,.31],[.29,-.06]]) {
    box(mesh, stem, axes, x, y, .483, .091, .080, .035, [.99,.80,.67], .24);
  }
}

const sedgeModel = modelSedge();

export function drawGuide(scene, mesh, shadows, view, time, reducedMotion) {
  if (!scene.guide) return;
  const { n } = scene.guide;
  if (dot(n, view.depth) < -.14) return;
  const viewer = tangent(view.depth, n);
  const visitor = tangent(scene.player.n, n);
  const attention = (1 - smooth(1.4, 3.8, distance(scene.player.n, n, scene.spec.radius))) * .32;
  const facing = dot(viewer,viewer) > .0001 ? unit(viewer) : scale(frameAt(n)[1], -1);
  const forward = unit(blend(facing, unit(visitor), attention));
  const axes = [cross(forward, n), forward, n];
  const lift = reducedMotion ? 0 : .026 * (1 + Math.sin(time * 2.65));
  const origin = scale(n, groundRadius(n, scene) + lift);
  appendModel(mesh, sedgeModel, origin, axes);
  shadow(shadows, n, .57, .40, .49, [.05,-.07], scene);
}

function modelResident(id, petalTint) {
  const mesh = [];
  const axes = MODEL_AXES;
  const o = [0,0,0];
  switch (id) {
    case 'vexora': {
      const metal = [.45,.50,.48];
      const orange = [.86,.54,.30];
      bevel(mesh,[0,0,.54],axes,[.81,.63,.73],orange);
      box(mesh,o,axes,0,.305,.68,.55,.08,.24,navy);
      box(mesh,o,axes,0,.358,.68,.27,.04,.09,mint,.75);
      for (const side of [-1,1]) {
        bevel(mesh,[side*.41,0,.18],axes,[.21,.54,.26],metal);
        box(mesh,o,axes,side*.51,.03,.60,.20,.17,.36,metal);
      }
      beam(mesh,[.24,-.12,.88],[.38,-.12,1.30],.058,metal);
      box(mesh,o,axes,.38,-.12,1.32,.126,.114,.106,mint,.46);
      break;
    }
    case 'mycora': {
      const mintWing = [.49,.91,.76];
      bevel(mesh,[0,0,.73],axes,[.50,.69,.44],[.31,.58,.47]);
      lens(mesh,[0,.24,.83],axes,.33,.29,.29,[.67,.90,.61],.45);
      for (const side of [-1,1]) {
        const x=side*.38;
        const origin=[x,0,.81];
        const points=[[-.18,0,0],[.23*side,-.31,.03],[.34*side,.10,.10],[.03,.25,-.04],[0,0,.12],[0,0,-.11]];
        hull(mesh,origin,axes,points,[[0,1,2,3],[0,1,4],[1,2,4],[2,3,4],[3,0,4],
          [0,1,5],[1,2,5],[2,3,5],[3,0,5]],mintWing,.41);
        box(mesh,o,axes,side*.094,.37,.88,.045,.027,.067,navy,.64);
      }
      box(mesh,o,axes,0,-.33,.75,.24,.14,.15,[.77,1,.48],.82);
      break;
    }
    case 'aethron': {
      const clay = [.73,.52,.35];
      const fabric = [.28,.51,.49];
      tier(mesh,o,axes,-.02,.72,.40,.26,6,fabric);
      bevel(mesh,[0,0,.79],axes,[.68,.42,.46],clay);
      bevel(mesh,[0,.03,1.21],axes,[.72,.52,.55],clay);
      lens(mesh,[0,.26,1.21],axes,.56,.18,.39,[.44,.38,.29],.22);
      for (const side of [-1,1]) {
        box(mesh,o,axes,side*.123,.356,1.23,.104,.028,.054,[.53,.91,.88],.74);
        box(mesh,o,axes,side*.365,.01,.71,.174,.20,.40,clay);
      }
      beam(mesh,[.47,.11,.05],[.46,.16,1.49],.076,[.41,.33,.27]);
      pointed(mesh,[.46,.16,1.44],axes,.13,-.08,.23,[.52,.85,.82],.58,4);
      break;
    }
    case 'cryon': {
      const fuzz = [.82,.91,.96];
      bevel(mesh,[0,-.10,.32],axes,[.87,.95,.59],fuzz);
      bevel(mesh,[0,.29,.57],axes,[.62,.64,.56],[.88,.94,.98]);
      lens(mesh,[0,.54,.54],axes,.51,.22,.32,[.33,.51,.62],.2);
      for (const side of [-1,1]) {
        bevel(mesh,[side*.37,-.09,.13],axes,[.30,.35,.19],[.66,.80,.89]);
        bevel(mesh,[side*.20,.26,.81],axes,[.21,.26,.27],fuzz);
        box(mesh,o,axes,side*.11,.658,.599,.066,.025,.091,navy,.78);
      }
      box(mesh,o,axes,0,.66,.51,.078,.045,.052,[.70,.83,.92],.38);
      break;
    }
    case 'nexaris': {
      pointed(mesh,[0,0,.95],axes,.34,-.45,.56,[.83,.53,.89],.62,5,.065);
      const orbit = [[-.53,.06,.84],[.49,-.12,1.16],[.06,.37,.61]];
      for (const position of orbit) pointed(mesh,position,axes,.14,-.17,.21,[.48,.77,.93],.63,4);
      box(mesh,o,axes,0,.25,.99,.17,.067,.135,[1,.81,.70],.83);
      break;
    }
    case 'lumora': {
      const leaf = [.49,.69,.47];
      const coral = petalTint ?? [.92,.59,.61];
      bevel(mesh,[0,0,.52],axes,[.58,.43,.64],[.52,.49,.69]);
      addMiraPetals(mesh,axes,coral);
      bevel(mesh,[0,.035,1.17],axes,[.65,.51,.53],leaf);
      lens(mesh,[0,.236,1.17],axes,.49,.22,.34,[.66,.83,.55],.23);
      for (const side of [-1,1]) {
        bevel(mesh,[side*.16,.05,.13],axes,[.22,.28,.20],[.40,.55,.39]);
        bevel(mesh,[side*.33,.04,.62],axes,[.18,.18,.39],leaf);
        box(mesh,o,axes,side*.102,.35,1.205,.057,.027,.083,navy,.63);
      }
      break;
    }
  }
  return new Float32Array(mesh);
}

function addMiraPetals(mesh, axes, tint) {
  for (let i=0; i<7; i++) {
    const t = i*TAU/7;
    const center = [.42*Math.cos(t),-.053,1.22 + .41*Math.sin(t)];
    bevel(mesh,center,axes,[.36,.27,.34],tint);
  }
}

const residentModels = Object.fromEntries(worlds.map(({id}) => [id,modelResident(id)]));

const neighborModels = new Map(lumoraDetails.neighbors.map(({ name, tint }) => [name, modelResident('lumora',tint)]));

export function drawResident(scene, mesh, shadows, view, time, reducedMotion) {
  drawResidentModel(scene, scene.resident, residentModels[scene.spec.id], mesh, shadows, view, time, reducedMotion);
  for (const [index, neighbor] of scene.neighbors.entries()) {
    drawResidentModel(scene, neighbor, neighborModels.get(neighbor.name), mesh, shadows, view, time+index*.83, reducedMotion);
  }
}

function drawResidentModel(scene, resident, model, mesh, shadows, view, time, reducedMotion) {
  const { n } = resident;
  if (dot(n,view.depth) < -.12) return;
  const viewer = tangent(view.depth,n);
  const aim = dot(viewer,viewer) > .0001 ? unit(viewer) : scale(frameAt(n)[1],-1);
  const drift = reducedMotion ? 0 : .13 * Math.sin(time * 1.68 + scene.spec.phase);
  const floating = resident.observe && scene.spec.id !== 'cryon';
  const turn = floating ? drift * 2.1 : drift;
  const sideways = cross(aim,n);
  const forward = add(scale(aim,Math.cos(turn)),scale(sideways,Math.sin(turn)));
  const lift = floating ? .23 + drift : drift * .12;
  const origin = scale(n,groundRadius(n,scene) + lift);
  appendModel(mesh,model,origin,[cross(forward,n),forward,n]);
  shadow(shadows,n,.62,.46,floating ? .31 : .50,[.05,-.07],scene);
}

export function drawZulu(scene, mesh, shadows, n, right) {
  const origin = surface(n, scene);
  shadow(shadows, n, .52, .39, .57, [.06,-.06], scene);
  drawZuluSuit(mesh, origin, n, right, scene.player, footAt => {
    return dot(sub(surface(unit(footAt), scene),footAt),n);
  });
}

export function drawZuluSuit(mesh, origin, n, right, player, floorOffset) {
  const north = cross(n, right);
  const forward = add(scale(right, Math.cos(player.heading)), scale(north, Math.sin(player.heading)));
  const suitSize = 1.16;
  const axes = [cross(forward, n), forward, n].map(axis => scale(axis, suitSize));
  const stride = player.gait;
  const swing = Math.sin(player.phase) * .23 * stride;
  const bounce = Math.abs(Math.cos(player.phase)) * .055 * stride;
  bevel(mesh, local(origin, axes, 0, 0, .62 + bounce), axes, [.51,.41,.49], amber);
  box(mesh, origin, axes, 0, -.242, .66 + bounce, .38, .15, .39, navy);
  box(mesh, origin, axes, 0, -.325, .68 + bounce, .19, .03, .22, [.47,.69,.65]);
  for (const side of [-1, 1]) {
    const y = side * swing;
    const lift = Math.max(0, side * Math.cos(player.phase)) * .12 * stride;
    const footAt = local(origin, axes, side * .133, y, 0);
    const footHeight = floorOffset(footAt) / suitSize;
    box(mesh, origin, axes, side * .133, y * .54, .24 + footHeight * .55 + lift * .55,
      .16, .16, .33, navy);
    bevel(mesh, local(origin, axes, side * .133, y + .04, .115 + footHeight + lift),
      axes, [.205,.29,.20], cream);
    bevel(mesh, local(origin, axes, side * .338, -y * .63, .56 + bounce),
      axes, [.16,.20,.33], cream);
  }
  bevel(mesh, local(origin, axes, 0, 0, 1.10 + bounce), axes, [.82,.67,.67], cream);
  lens(mesh, local(origin, axes, 0, .333, 1.13 + bounce), axes, .65, .135, .44, navy, .16);
  for (const side of [-1, 1]) {
    box(mesh, origin, axes, side * .12, .401, 1.15 + bounce, .080, .024, .141, mint, .86);
    box(mesh, origin, axes, side * .406, 0, 1.08 + bounce, .048, .17, .18, amber);
  }
}
