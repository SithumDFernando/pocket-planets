import { clamp, frameAt, local, scale, tangent, TAU, unit, UP } from './math.js?v=mycora-20261229b';
import { clearSurface, newPlayer } from './player.js?v=mycora-20261229e';
import { shipLocation, worlds } from './worlds/definitions.js?v=mycora-20261229b';
import { weatherPhase, WEATHER_CYCLE } from './worlds/rift.js?v=mycora-20261229b';

const SAVE_KEY = 'zulu.micro-planet.journey';
const SAVE_VERSION = 1;
const SAVABLE_SHIP_STATES = Object.keys(shipLocation);

function restoredDirection(n, scene, ship) {
  const { radius } = scene.spec;
  if (!radius || clearSurface(n, scene, ship)) return n;
  // A v1 position can now be under scenery. Find the nearest clear ground around it.
  const axes = frameAt(n);
  const origin = scale(n, radius);
  for (let gap = .5; gap <= 6; gap += .5) {
    for (let i = 0; i < 16; i++) {
      const angle = i * TAU / 16;
      const candidate = unit(local(origin, axes, gap * Math.cos(angle), gap * Math.sin(angle), 0));
      if (clearSurface(candidate, scene, ship)) return candidate;
    }
  }
  return UP;
}

export function restoreWorldState(scene, data, time, ship) {
  if (!data || typeof data !== 'object') return;
  const usableVector = vector => Array.isArray(vector) && vector.length === 3 &&
    vector.every(Number.isFinite) && Math.hypot(...vector) >= .5 && Math.hypot(...vector) <= 1.5;
  if (usableVector(data.n)) {
    const n = restoredDirection(unit(data.n), scene, ship);
    const player = newPlayer(n);
    if (usableVector(data.right)) {
      const right = tangent(data.right,n);
      if (Math.hypot(...right) > .3) player.right = player.previousRight = unit(right);
    }
    if (Number.isFinite(data.heading)) player.heading = data.heading % TAU;
    scene.player = player;
  }
  const mask = Number.isInteger(data.picked) ? data.picked : 0;
  scene.recovered = 0;
  for (const [index,item] of scene.loot.entries()) {
    item.taken = mask >= 0 && Boolean(mask & (1 << index));
    if (item.taken) scene.recovered++;
  }
  if (scene.guide) scene.guide.met = data.met === true;
  if (scene.archive) {
    scene.archive.clue = data.clue === true;
    scene.archive.restored = data.antenna === true;
  }
  scene.scanner = data.scanner === true;
  scene.gateAligned = data.gate === true;
  scene.home = data.home === true;
  if (scene.rift) {
    scene.rift.stationAt = Number.isFinite(data.weather) ? time-clamp(data.weather,0,WEATHER_CYCLE) : null;
    scene.rift.crossed = data.crossed === true;
    scene.rift.recovered = data.core === true;
    scene.rift.secured = data.secured === true;
  }
}

export function worldSaveState(scene, time) {
  const { player, loot, guide, archive } = scene;
  return {
    n: player.n, right: player.right, heading: player.heading,
    picked: loot.reduce((mask,item,index) => item.taken ? mask | (1 << index) : mask,0),
    met: Boolean(guide?.met), clue: Boolean(archive?.clue), antenna: Boolean(archive?.restored),
    scanner: scene.scanner, gate: scene.gateAligned, home: scene.home,
    ...(scene.rift ? {
      weather: scene.rift.stationAt === null ? null : weatherPhase(scene.rift, time),
      crossed: scene.rift.crossed, core: scene.rift.recovered, secured: scene.rift.secured
    } : {})
  };
}

export function createSaveStore() {
  let storageAvailable = true;
  let lastSaved = '';

  function readSave() {
    let raw;
    try {
      raw = localStorage.getItem(SAVE_KEY);
    } catch {
      storageAvailable = false;
      return null;
    }
    if (!raw || raw.length > 20000) return null;
    try {
      const saved = JSON.parse(raw);
      if (saved?.version !== SAVE_VERSION || !worlds.some(spec => spec.id === saved.world) ||
          !SAVABLE_SHIP_STATES.includes(saved.ship) || !saved.worlds || typeof saved.worlds !== 'object') return null;
      lastSaved = raw;
      return saved;
    } catch {
      return null;
    }
  }

  function writeSave(snapshot) {
    if (!storageAvailable) return;
    const data = JSON.stringify({ version: SAVE_VERSION, ...snapshot });
    if (data === lastSaved) return;
    try {
      localStorage.setItem(SAVE_KEY,data);
      lastSaved = data;
    } catch {
      storageAvailable = false;
    }
  }

  return { readSave, writeSave, get available() { return storageAvailable; } };
}
