import { add, dot, RADIUS, scale, smooth, unit, UP } from '../math.js?v=mycora-20261229b';

export function makeRift(feature) {
  const near = scale(feature.b,dot(feature.b,UP) >= 0 ? 1 : -1);
  const rift = { n: feature.n, side: feature.a, near, stationAt: null,
    crossed: false, recovered: false, secured: false };
  rift.entry = riftDirection(rift,0,1.67);
  rift.core = riftDirection(rift,0,-2.48);
  return rift;
}

export function riftDirection(rift, side, along) {
  return unit(add(rift.n,add(scale(rift.side,side/RADIUS),scale(rift.near,along/RADIUS))));
}

export function riftTrack(n,rift) {
  if (!rift || dot(rift.n,n) < .90) return 0;
  const side = Math.abs(dot(n,rift.side)*RADIUS);
  const along = Math.abs(dot(n,rift.near)*RADIUS);
  return (1-smooth(.85,1.92,side))*(1-smooth(2.03,3.55,along));
}

export function riftCrossing(from,next,rift) {
  return rift && dot(rift.n,next) > .94 &&
    dot(from,rift.near) >= 0 && dot(next,rift.near) < 0 &&
    Math.abs(dot(next,rift.side)*RADIUS) < .99;
}

export const STORM_SECONDS = 7;
const CALM_SECONDS = 9;
export const WEATHER_CYCLE = STORM_SECONDS + CALM_SECONDS;

export function weatherPhase(rift, time) {
  if (rift.stationAt === null) return 0;
  return Math.max(0,time-rift.stationAt)%WEATHER_CYCLE;
}

export function riftIsOpen(rift, time) {
  return rift.crossed || (rift.stationAt !== null && weatherPhase(rift, time) >= STORM_SECONDS);
}
