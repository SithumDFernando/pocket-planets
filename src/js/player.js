import { add, cross, damp, distance, dot, frameAt, mix, RADIUS, RIGHT, scale, sub, tangent, TAU, unit, UP } from './math.js?v=mycora-20261229b';
import { HULL_RADIUS } from './geometry/ship.js?v=mycora-20261229b';
import { caveCanStand, cavePoint, caveTile } from './worlds/archive.js?v=mycora-20261229b';
import { riftCrossing, riftIsOpen } from './worlds/rift.js?v=mycora-20261229b';
import { groundRadius, surface } from './worlds/terrain.js?v=mycora-20261229c';

export const FOOTPRINT_LIFE = 2.6;
const WALK_SPEED = 4.9;
const BODY_RADIUS = .18;

export function newPlayer(n = UP) {
  const [right] = frameAt(n);
  return { n, right, previousN: n, previousRight: right,
    heading: -Math.PI / 2, phase: 0, gait: 0, vx: 0, vy: 0 };
}

function stepTo(n, dir, angle) {
  return unit(add(scale(n, Math.cos(angle)), scale(dir, Math.sin(angle))));
}

function obstacleGap(n, obstacle, radius) {
  const { n: center, size, footprint } = obstacle;
  if (!footprint) return distance(n, center, radius) - size;
  // Use the same tangent frame as the model's rectangle, on its own hemisphere.
  if (dot(n, center) < .9) return Infinity;
  const [right, forward, halfWidth, halfLength] = footprint;
  return Math.max(Math.abs(dot(n, right)) * radius - halfWidth,
    Math.abs(dot(n, forward)) * radius - halfLength);
}

export function clearSurface(n, scene, ship) {
  const radius = scene.spec.radius ?? RADIUS;
  return (!ship || distance(n, ship, radius) >= HULL_RADIUS + BODY_RADIUS) &&
    scene.obstacles.every(obstacle => obstacleGap(n, obstacle, radius) >= BODY_RADIUS);
}

function walkable(from, next, travel, baseRadius, scene, ship, time) {
  const rift = scene.rift;
  if (riftCrossing(from,next,rift) && !riftIsOpen(rift, time)) return false;
  if (Math.abs(groundRadius(next, scene) - baseRadius) > travel * 1.42) return false;
  const radius = scene.spec.radius ?? RADIUS;
  if (ship) {
    const gap = distance(next, ship, radius);
    if (gap < HULL_RADIUS + BODY_RADIUS && gap < distance(from, ship, radius)) return false;
  }
  return !scene.obstacles.some(obstacle => {
    const gap = obstacleGap(next, obstacle, radius);
    return gap < BODY_RADIUS && gap < obstacleGap(from, obstacle, radius);
  });
}

function acceleratePlayer(player, dt, input) {
  const [x,y] = input;
  const response = damp(x || y ? 19 : 26,dt);
  player.vx = mix(player.vx,x,response);
  player.vy = mix(player.vy,y,response);
}

const bootTread = [
  [[-.104,-.030],[.104,-.030],[.137,.045],[.117,.172],[.049,.224],[-.079,.206],[-.128,.116]],
  [[-.087,-.208],[.085,-.208],[.101,-.155],[.095,-.094],[-.092,-.094],[-.105,-.150]]
];

function leaveFootprint(player, scene, footprints, time, cave) {
  const n = cave ? UP : player.n;
  const right = cave ? RIGHT : player.right;
  const forward = add(scale(right,Math.cos(player.heading)),scale(cross(n,right),Math.sin(player.heading)));
  const bootRight = cross(forward,n);
  const side = player.phase < Math.PI ? -1 : 1;
  const origin = cave ? cavePoint(player.x,player.y) : surface(n, scene);
  const heel = add(origin,scale(bootRight,side*.181));
  function stampVertex([x,y]) {
    const at = add(heel,add(scale(bootRight,x),scale(forward,y)));
    if (cave) return caveTile(at[0],at[1]) ? cavePoint(at[0],at[1],.032) : null;
    const ray = unit(at);
    return scale(ray,groundRadius(ray, scene)+.023);
  }
  const shape = bootTread.map(tread => tread.map(stampVertex));
  if (shape.some(tread => tread.some(point => !point))) return;
  footprints.push({ world: scene.spec.id, cave, n, born: time, shape });
  if (footprints.length > 36) footprints.shift();
}

function animateWalking(player, dt, walked) {
  if (Math.hypot(player.vx,player.vy) > .013) {
    const target = Math.atan2(player.vy,player.vx);
    const difference = Math.atan2(Math.sin(target-player.heading),Math.cos(target-player.heading));
    player.heading += difference*damp(18,dt);
  } else {
    player.vx = player.vy = 0;
  }
  player.gait = mix(player.gait,walked,damp(15,dt));
  if (player.gait > .001) {
    const previousFoot = player.phase < Math.PI;
    player.phase = (player.phase + dt*15.3*player.gait) % TAU;
    return walked > .14 && previousFoot !== (player.phase < Math.PI);
  }
  return false;
}

export function advancePlayer(dt, scene, ship, time, input, footprints, onRiftCrossed) {
  const { player } = scene;
  const { n, right } = player;
  player.previousN = n;
  player.previousRight = right;
  acceleratePlayer(player, dt, input);
  const speed = Math.hypot(player.vx, player.vy);
  let walked = 0;

  if (speed > .013) {
    const north = cross(n, right);
    const first = [player.vx, player.vy];
    const second = [player.vx, 0];
    const third = [0, player.vy];
    const options = Math.abs(first[0]) >= Math.abs(first[1]) ? [first, second, third] : [first, third, second];
    const baseRadius = groundRadius(n, scene);
    for (const [dx, dy] of options) {
      const power = Math.hypot(dx, dy);
      if (power <= .013) continue;
      const dir = scale(add(scale(right, dx), scale(north, dy)), 1 / power);
      const travel = WALK_SPEED * dt * power;
      let angle = travel / baseRadius;
      let next = stepTo(n, dir, angle);
      if (!walkable(n, next, travel, baseRadius, scene, ship, time)) continue;
      const rise = groundRadius(next, scene) - baseRadius;
      angle *= travel / Math.hypot(travel, rise);
      next = stepTo(n, dir, angle);
      if (!walkable(n, next, angle * baseRadius, baseRadius, scene, ship, time)) continue;
      // Rotate the frame by the same arc as the player. It stays continuous at the poles.
      const arcTangent = sub(scale(dir, Math.cos(angle)), scale(n, Math.sin(angle)));
      player.right = unit(tangent(add(right, scale(sub(arcTangent, dir), dot(dir, right))), next));
      player.n = next;
      const rift = scene.rift;
      if (riftCrossing(n,next,rift) && riftIsOpen(rift, time) && !rift.crossed) {
        rift.crossed = true;
        onRiftCrossed();
      }
      walked = power;
      break;
    }
  }
  if (animateWalking(player, dt, walked)) leaveFootprint(player, scene, footprints, time, false);
}

export function advanceArchivePlayer(dt, player, scene, time, input, footprints) {
  const { x,y } = player;
  player.oldX = x;
  player.oldY = y;
  acceleratePlayer(player, dt, input);
  const dx = player.vx * dt * 4.1;
  const dy = player.vy * dt * 4.1;
  let walked = 0;
  if (Math.hypot(player.vx,player.vy) > .013) {
    if (caveCanStand(x+dx,y+dy)) {
      player.x += dx;
      player.y += dy;
    } else if (Math.abs(dx) > Math.abs(dy)) {
      if (caveCanStand(x+dx,y)) player.x += dx;
      else if (caveCanStand(x,y+dy)) player.y += dy;
    } else {
      if (caveCanStand(x,y+dy)) player.y += dy;
      else if (caveCanStand(x+dx,y)) player.x += dx;
    }
    walked = Math.hypot(player.x-x,player.y-y) / (dt*4.1);
  }
  if (animateWalking(player, dt, walked)) leaveFootprint(player, scene, footprints, time, true);
}
