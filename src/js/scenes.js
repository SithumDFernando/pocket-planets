import { staticMeshBuilder } from './geometry/mesh.js?v=mycora-20261229b';
import { bearing, cross, distance, dot, frameAt, smooth, TAU } from './math.js?v=mycora-20261229b';
import { advanceArchivePlayer, advancePlayer, newPlayer } from './player.js?v=mycora-20261229e';
import { restoreWorldState, worldSaveState } from './save.js?v=mycora-20261229e';
import { archiveConsole, archiveExit, caveCanStand, getArchiveRoom } from './worlds/archive.js?v=mycora-20261229b';
import { COUPLER, CROWN_SPORE, shipLocation, worldDetails, worlds } from './worlds/definitions.js?v=mycora-20261229b';
import { makeRift, STORM_SECONDS, weatherPhase } from './worlds/rift.js?v=mycora-20261229b';
import { decorate } from './worlds/scenery.js?v=mycora-20261229e';
import { buildTerrain, landscape, makeTerrainFeature, routeSegments, surface } from './worlds/terrain.js?v=mycora-20261229e';

export const DEPART_END = 1.82;
export const CRUISE_END = 3.44;
export const FLIGHT_END = 5.22;

export function createJourney({ ui, input, clock, reducedMotion, saveGame, resetTiming, refreshSky }) {
  const scenes = new Map();
  let savedWorldStates = {};
  let shipStatus = 'damaged';
  function getScene(spec) {
    if (scenes.has(spec.id)) return scenes.get(spec.id);
    const details = worldDetails[spec.id];
    const direction = spec.direction || (position => bearing(...position));
    const mesh = spec.id === 'mycora' ? staticMeshBuilder() : [];
    const scene = {
      feature: details.terrain ? makeTerrainFeature(details.terrain, direction) : null,
      landmark: direction(details.landmark),
      scanner: false, scanEnds: 0, gateAligned: false, home: false,
      archive: details.archiveEntrance ? { n: direction(details.archiveEntrance), clue: false, restored: false } : null,
      resident: { ...details.resident, n: direction(details.resident.at) },
      neighbors: (details.neighbors ?? []).map(neighbor => ({ ...neighbor, n: direction(neighbor.at) })),
      spec, ship: spec.ship ? direction(spec.ship) : null, basin: direction(spec.basin),
      landing: spec.landing ? direction(spec.landing) : null,
      disembark: spec.disembark ? direction(spec.disembark) : null,
      guide: spec.guide ? { n: direction(spec.guide), met: false } : null,
      trails: routeSegments(spec.routes, direction, spec.tracks, spec.radius),
      impact: spec.impact ? makeTerrainFeature(spec.impact, direction) : null,
      pads: (spec.pads || []).map(([position, ...profile]) => [direction(position), ...profile]),
      hills: spec.hills.map(([position, ...profile]) => [direction(position), ...profile]),
      shelves: spec.shelves.map(([position, ...profile]) => [direction(position), ...profile]),
      vertices: [], mesh, shadows: [], obstacles: [], loot: [],
      recovered: 0, player: newPlayer()
    };
    if (spec.id === 'cryon') scene.rift = makeRift(scene.feature);
    scene.landmarkHeight = landscape(scene.landmark, scene);
    if (scene.archive) scene.archive.height = landscape(scene.archive.n, scene);
    buildTerrain(scene);
    scene.loot = spec.finds.map(position => {
      const n = direction(position);
      return { n, ground: surface(n, scene), axes: frameAt(n), taken: false };
    });
    decorate(scene);
    scene.mesh = Array.isArray(mesh) ? new Float32Array(mesh) : mesh.finish();
    scene.shadows = new Float32Array(scene.shadows);
    restoreWorldState(scene, savedWorldStates[spec.id], clock.time, parkedShip(scene));
    scenes.set(spec.id, scene);
    return scene;
  }
  let activeScene = getScene(worlds[0]);
  let fueledAt = null;
  let flight = null;
  function parkedShip(scene = activeScene) {
    return shipLocation[shipStatus] === scene.spec.id ? scene.ship || scene.landing : null;
  }
  const ARCHIVE_CROSSFADE = .21;
  let insideArchive = false;
  let archiveTransition = null;
  let exteriorZoom = null;

  function setArchiveMode(inside) {
    if (inside === insideArchive) return;
    input.clearInput();
    if (inside) {
      const room = getArchiveRoom();
      const x = .14, y = -5.90;
      room.player = { x, y, oldX: x, oldY: y, vx: 0, vy: 0, heading: -Math.PI/2, phase: 0, gait: 0 };
      exteriorZoom = [input.zoom, input.targetZoom];
      insideArchive = true;
      input.snapZoom(1);
      input.setZoom(1);
    } else {
      insideArchive = false;
      input.snapZoom(exteriorZoom[0]);
      input.setZoom(exteriorZoom[1]);
      exteriorZoom = null;
    }
    ui.setArchiveMode(inside, activeScene.spec);
    contextTarget = null;
    if (inside) updateArchiveAction();
    else updateContextAction();
    syncObjective();
    ui.say('',0);
    refreshSky();
    clock.accumulator = 0;
  }

  function crossArchiveDoor(inside) {
    if (archiveTransition || !activeScene.archive) return;
    input.clearInput();
    if (reducedMotion.matches) {
      setArchiveMode(inside);
      saveGame();
      return;
    }
    archiveTransition = { inside, elapsed: 0, switched: false };
    ui.setArchiveTransition(true);
    clock.accumulator = 0;
  }

  function updateArchiveTransition(dt) {
    const transition = archiveTransition;
    transition.elapsed += dt;
    if (!transition.switched && transition.elapsed >= ARCHIVE_CROSSFADE) {
      setArchiveMode(transition.inside);
      transition.switched = true;
    }
    if (transition.elapsed >= ARCHIVE_CROSSFADE * 2) {
      ui.setVeilOpacity('0');
      archiveTransition = null;
      ui.setArchiveTransition(false);
      saveGame();
      return;
    }
    const phase = Math.min(transition.elapsed, ARCHIVE_CROSSFADE * 2 - transition.elapsed);
    ui.setVeilOpacity(String(smooth(0,ARCHIVE_CROSSFADE,phase)));
  }

  function caveGap(player, target) {
    return Math.hypot(player.x-target[0],player.y-target[1]);
  }

  function updateArchiveAction() {
    const { player } = getArchiveRoom();
    const atExit = caveGap(player,archiveExit) < (contextTarget === 'cave-exit' ? 1.56 : 1.38);
    const atConsole = caveGap(player,archiveConsole) < (contextTarget === 'terminal' ? 1.83 : 1.66);
    contextTarget = atExit ? 'cave-exit' : atConsole ? 'terminal' : null;
    ui.setContextButton(Boolean(contextTarget), atExit ? 'Return to surface' : activeScene.archive.restored ? 'Inspect terminal' : 'Restore antenna');
  }

  function useArchiveAction() {
    if (contextTarget === 'cave-exit') {
      crossArchiveDoor(false);
    } else if (contextTarget === 'terminal') {
      if (activeScene.archive.restored) {
        ui.say('Antenna online. Home signal acquired.',3.4);
      } else {
        activeScene.archive.restored = true;
        syncObjective();
        updateArchiveAction();
        ui.say('Antenna restored. Home signal acquired! The route leads to Cryon.',5);
        saveGame();
      }
    }
  }

  const HOLD_AT_SHIP = 2.28;
  const LEAVE_SHIP = 2.48;
  const footprints = [];
  const GUIDE_RANGE = 1.9;
  const GUIDE_LEAVE = 2.12;
  const FUEL_FILL_SECONDS = 1.34;
  const SPORE_CLUE = 'Look for two pink caps beside the pale trail. Take the path between them uphill to find the crown spore.';
  let contextTarget = null;
  function nextFlight() {
    if (!parkedShip()) return null;
    if (shipStatus === 'repaired') return worlds[1];
    if (shipStatus === 'landed' && fuelFraction() === 1) return worlds[2];
    if (shipStatus === 'aethron' && activeScene.archive.restored) return worlds[3];
    if (shipStatus === 'cryon' && activeScene.rift.secured) return worlds[4];
    if (shipStatus === 'nexaris' && activeScene.gateAligned) return worlds[5];
    return null;
  }

  function reportProgress(text) {
    syncObjective();
    updateContextAction();
    syncForecast();
    ui.say(text,4.5);
    saveGame();
  }

  function useLandmark() {
    const scene = activeScene;
    const {rift} = scene;
    if (rift) {
      if (rift.stationAt !== null) {
        const phase = weatherPhase(rift, clock.time);
        const calm = phase >= STORM_SECONDS;
        ui.say(rift.crossed ? 'Crossing clear. The rift lights mark the route back.'
          : calm ? 'Calm window open. Cross at the marked bridge.' : 'A gust is passing. Wait for the bridge lights to turn green.',4);
      } else if (!scene.recovered) {
        ui.say('Bring one ice shard to power the weather station.');
      } else {
        rift.stationAt = clock.time;
        reportProgress('Station online. Follow the forecast to the glacial bridge.');
      }
    } else if (scene.gateAligned) {
      ui.say('The gateway is aligned with Lumora.');
    } else if (shipStatus !== 'nexaris') {
      ui.say('The gate needs the power core carried by the ship from Cryon.');
    } else {
      scene.gateAligned = true;
      reportProgress('Gateway aligned. Return to the ship to launch home.');
    }
  }

  function talkToResident() {
    const scene = activeScene;
    const {name,lines} = scene.resident;
    if (scene.ship) {
      const scanner = scene.scanner ? ['Tap Scan to get a bearing on the nearest salvage.'] : [
        ...lines,'Take this scanner. Tap Scan to get a bearing on a salvage part the wreckage is hiding.'
      ];
      ui.openDialogue(name,scanner,() => {
        scene.scanner = true;
        syncObjective();
      });
    } else if (scene.archive?.restored) {
      ui.openDialogue(name,['You caught a fragment of home. The antenna found the next safe landing on Cryon. Bring the ship there.']);
    } else if (scene.archive) {
      ui.openDialogue(name,lines,() => { scene.archive.clue = true; syncObjective(); });
    } else if (scene.spec.id === 'lumora' && shipStatus === 'lumora') {
      ui.openDialogue(name,scene.home ? ['I’m glad you’re home, Zulu. The gardens are yours to explore.'] : [
        'Zulu? I heard your signal. I kept the greenhouse lights on until I saw your ship.',
        'Welcome home. You made it, Zulu.'
      ],() => {
        if (!scene.home) {
          scene.home = true;
          syncObjective();
          ui.say('Journey complete. Zulu is home.',6);
        }
      });
    } else {
      ui.openDialogue(name,lines);
    }
  }

  function lootHint(scene) {
    const nearby = scene.loot.filter(item => !item.taken).reduce((nearest,item) =>
      !nearest || dot(item.n,scene.player.n) > dot(nearest.n,scene.player.n) ? item : nearest,null);
    return nearby?.n;
  }

  function directionHint(target) {
    const {n,right} = activeScene.player;
    if (!target || distance(target,n,activeScene.spec.radius)<1.65) return '';
    const dx = dot(target,right);
    const dy = dot(target,cross(n,right));
    if (Math.hypot(dx,dy) < .02) return ' Walk around the planet to look for it.';
    const names = ['right','up-right','up','up-left','left','down-left','down','down-right'];
    return ` Head ${names[(Math.round(Math.atan2(dy,dx)*4/Math.PI)+8)%8]}.`;
  }

  function showHint() {
    if (flight || archiveTransition || ui.dialogOpen) return;
    const scene = activeScene;
    const {ship,guide,archive,rift,resident,loot,recovered} = scene;
    const dock = parkedShip();
    let hint = '', target;
    if (ship) {
      if (!dock) hint = 'Use Worlds to catch up with your ship.';
      else if (nextFlight() || recovered === loot.length) {
        hint = 'Return to the orange-winged ship.';
        target = dock;
      } else {
        target = lootHint(scene);
        if (scene.scanner) {
          scene.scanEnds = clock.time+6;
          hint = 'Scanner ping on the nearest salvage.';
        } else {
          hint = 'Look for amber salvage lights. Rivet can lend you a scanner.';
        }
      }
    } else if (guide) {
      if (nextFlight() || recovered === loot.length) {
        hint = dock ? 'Return to the ship at the landing site.' : 'Use Worlds to find your ship.';
        target = dock;
      } else if (!guide.met) {
        hint = 'Sedge waits next to the landing site.';
        target = guide.n;
      } else {
        hint = SPORE_CLUE;
        if (loot[CROWN_SPORE].taken) target = lootHint(scene);
      }
    } else if (archive) {
      if (insideArchive) hint = archive.restored ? 'Follow the turquoise floor lights back to the door.' : 'Follow the turquoise lights deeper into the archive.';
      else if (archive.restored && dock) { hint = 'The signal charts a landing on Cryon. Return to the ship.'; target = dock; }
      else if (archive.clue || archive.restored) { hint = 'Find the two turquoise lights downhill from the temple.'; target = archive.n; }
      else { hint = 'Tala is next to the pale path near the old stone road.'; target = resident.n; }
    } else if (rift) {
      if (rift.secured || rift.recovered) { hint = 'Bring the power core back to the ship.'; target = dock; }
      else if (rift.crossed) { hint = 'The power core is just beyond the glacial bridge.'; target = rift.core; }
      else if (rift.stationAt !== null) { hint = 'Cross the marked bridge when the lamps turn green.'; target = rift.entry; }
      else if (recovered) { hint = 'Bring a shard to the white weather station.'; target = scene.landmark; }
      else { hint = 'Pick up a blue ice shard to power the station.'; target = lootHint(scene); }
    } else if (scene.spec.id === 'nexaris') {
      if (scene.gateAligned) { hint = 'Return to the ship and launch for Lumora.'; target = dock; }
      else { hint = 'Look for the broken purple ring above the fault.'; target = scene.landmark; }
    } else if (scene.spec.id === 'lumora') {
      hint = scene.home ? 'You’re home. The gardens are open to explore.' : 'Follow the warm path from the landing pad to Mira at the plaza.';
      target = scene.home ? null : resident.n;
    }
    if (hint) ui.say(hint+directionHint(target),5.5);
  }
  function syncObjective() {
    const scene = activeScene;
    const { ship, guide, archive, rift, loot, recovered } = scene;
    const dock = parkedShip();
    let text = '';
    if (ship) {
      if (!dock) text = `The ship is on ${worlds.find(world => world.id === shipLocation[shipStatus]).name}.`;
      else if (shipStatus === 'repaired') text = 'Ready to launch to Mycora.';
      else if (recovered === loot.length) text = 'Return to the ship for repairs.';
      else if (recovered === loot.length - 1 && !loot[COUPLER].taken) text = 'Find the coupler on the lookout.';
      else text = 'Recover eight ship parts.';
    } else if (archive) {
      if (insideArchive) {
        text = archive.restored ? 'Follow the lights back to the entrance.' : 'Follow the lights to the terminal.';
        ui.setArchiveStatus(archive.restored);
      } else {
        text = archive.restored ? dock ? 'Return to the ship and launch to Cryon.' : 'Antenna restored.'
          : archive.clue ? 'Find the door below the temple.' : 'Ask Tala about the archive.';
      }
    } else if (guide) {
      if (worlds.slice(2).some(spec => spec.id === shipStatus)) text = `The ship is on ${worlds.find(spec => spec.id === shipStatus).name}.`;
      else if (fueledAt !== null) text = 'Ready to launch to Aethron.';
      else if (recovered === loot.length) text = parkedShip() ? 'Return to the ship to refuel.' : 'Fly here from Vexora to refuel.';
      else if (!guide.met) text = 'Meet Sedge near the landing site.';
      else if (recovered === loot.length - 1 && !loot[CROWN_SPORE].taken) text = 'Find the crown spore above the pink caps.';
      else text = 'Gather eight fuel spores.';
    } else if (rift) {
      if (rift.secured) text = dock ? 'Launch to Nexaris.' : 'Cryon’s power core is secured.';
      else if (rift.recovered) text = 'Bring the power core to the ship.';
      else if (rift.crossed) text = 'Recover the power core across the bridge.';
      else if (rift.stationAt !== null) text = 'Cross the bridge during a calm window.';
      else text = recovered ? 'Power the weather station with a shard.' : 'Collect an ice shard for the station.';
    } else if (scene.spec.id === 'nexaris') {
      text = scene.gateAligned ? 'The route to Lumora is open.' : 'Align the broken gate.';
    } else if (scene.spec.id === 'lumora') {
      text = scene.home ? 'Journey complete.' : 'Find Mira at the plaza.';
    }
    ui.setObjective(text, ship && scene.scanner && dock && recovered < loot.length);
  }

  function syncCount() {
    const { recovered, loot } = activeScene;
    ui.setCount(recovered, loot.length);
    syncObjective();
  }

  function fuelFraction() {
    if (fueledAt === null) return 0;
    return reducedMotion.matches ? 1 : smooth(0,FUEL_FILL_SECONDS,clock.time-fueledAt);
  }

  function syncFuelGauge() {
    const visible = activeScene.spec.id === 'mycora' && shipStatus === 'landed';
    ui.setFuelGauge(visible, visible ? fuelFraction() : 0);
  }
  function talkToGuide() {
    const met = () => {
      activeScene.guide.met = true;
      syncObjective();
    };
    if (worlds.slice(2).some(spec => spec.id === shipStatus)) {
      ui.openDialogue('Sedge', ['The spores took you farther than I’d ever imagined. Travel safely, Zulu.'], met);
    } else if (fueledAt !== null) {
      ui.openDialogue('Sedge', ['A full tank! The forest has enough spores for both of us. Safe travels, Zulu.'], met);
    } else if (activeScene.guide.met) {
      ui.openDialogue('Sedge', [SPORE_CLUE], met);
    } else {
      ui.openDialogue('Sedge', [
        'I’m Sedge. Your ship can run on glow spores. Gather eight and bring them back to the landing site.',
        SPORE_CLUE
      ], met);
    }
  }
  function useContextAction(fromKeyboard) {
    if (flight || archiveTransition || ui.dialogOpen || !ui.actionAvailable) return;
    if (insideArchive) {
      useArchiveAction();
      return;
    }
    if (contextTarget === 'archive') {
      crossArchiveDoor(true);
      return;
    }
    if (contextTarget === 'guide') {
      talkToGuide();
      return;
    }
    if (contextTarget === 'resident') {
      talkToResident();
      return;
    }
    if (activeScene.neighbors.includes(contextTarget)) {
      ui.openDialogue(contextTarget.name,contextTarget.lines);
      return;
    }
    if (contextTarget === 'landmark') {
      useLandmark();
      return;
    }
    if (contextTarget === 'core') {
      activeScene.rift.recovered = true;
      reportProgress('Power core recovered. Return to the ship.');
      return;
    }
    if (contextTarget !== 'ship' || !parkedShip()) return;
    const { loot, recovered } = activeScene;
    const missing = loot.length - recovered;
    const next = nextFlight();
    if (next) {
      beginFlight(next,fromKeyboard);
      return;
    }
    if (shipStatus === 'landed') {
      if (fueledAt !== null) return;
      else if (missing) ui.say(`The ship needs ${missing} more fuel ${missing === 1 ? 'spore' : 'spores'}.`, 3.3);
      else {
        fueledAt = clock.time;
        syncFuelGauge();
        syncObjective();
        updateContextAction();
        ui.say('Spores loaded. Ship refueled!', 4);
        saveGame();
      }
    } else if (shipStatus === 'aethron') {
      ui.say('Look for Tala near the old road. The archive antenna can locate the next landing.',4);
    } else if (shipStatus === 'cryon') {
      if (activeScene.rift.recovered) {
        activeScene.rift.secured = true;
        reportProgress('Power core fitted. Ready for Nexaris.');
      } else ui.say('The ship needs the power core across the glacial rift.');
    } else if (shipStatus === 'nexaris') {
      ui.say('Align the gate to find the way to Lumora.');
    } else if (shipStatus === 'lumora') {
      ui.say('You made it home. Mira is at the plaza.');
    } else if (missing === 0) {
      shipStatus = 'repaired';
      syncObjective();
      updateContextAction();
      ui.say('Coupler fitted. Ship online.', 3.5);
      saveGame();
    } else {
      ui.say(`Ship damaged. Find ${missing} more ${missing === 1 ? 'part' : 'parts'}.`, 3.3);
    }
  }

  function updateContextAction() {
    const ship = parkedShip();
    const scene = activeScene;
    const { guide, resident, player, recovered, loot, archive,rift } = scene;
    const candidates = [
      ['ship', ship, HOLD_AT_SHIP, LEAVE_SHIP],
      ['guide', guide?.n, GUIDE_RANGE, GUIDE_LEAVE],
      ['resident', resident.n, GUIDE_RANGE, GUIDE_LEAVE],
      ...scene.neighbors.map(neighbor => [neighbor, neighbor.n, GUIDE_RANGE, GUIDE_LEAVE]),
      ['archive', archive?.n, 2.02, 2.22],
      ['landmark', rift || scene.spec.id === 'nexaris' ? scene.landmark : null, 2.18, 2.37],
      ['core', rift?.crossed && !rift.recovered ? rift.core : null, 1.18, 1.34]
    ];
    const previous = contextTarget;
    contextTarget = null;
    let nearest = Infinity;
    for (const [target, n, range, leave] of candidates) {
      if (!n) continue;
      const gap = distance(n,player.n,scene.spec.radius);
      if (gap < nearest && gap < (target === previous ? leave : range)) {
        nearest = gap;
        contextTarget = target;
      }
    }
    const refuel = contextTarget === 'ship' && shipStatus === 'landed' && fueledAt === null && recovered === loot.length;
    const filling = contextTarget === 'ship' && shipStatus === 'landed' && fueledAt !== null && fuelFraction() < 1;
    const next = contextTarget === 'ship' ? nextFlight() : null;
    let text = 'Inspect ship';
    if (contextTarget === 'archive') text = 'Enter archive';
    else if (contextTarget === 'guide') text = 'Talk to Sedge';
    else if (contextTarget === 'resident') text = (resident.observe ? 'Observe ' : 'Talk to ') + resident.name;
    else if (scene.neighbors.includes(contextTarget)) text = 'Talk to ' + contextTarget.name;
    else if (contextTarget === 'landmark') {
      text = rift ? rift.stationAt !== null ? 'Check forecast' : 'Power station'
        : scene.gateAligned || shipStatus !== 'nexaris' ? 'Inspect gate' : 'Align gate';
    } else if (contextTarget === 'core') text = 'Recover core';
    else if (refuel) text = 'Refuel ship';
    else if (filling) text = 'Refueling…';
    else if (next) text = `Launch to ${next.name}`;
    else if (shipStatus === 'cryon' && rift?.recovered) text = 'Fit power core';
    else if (shipStatus === 'damaged' && recovered === loot.length) text = 'Repair ship';
    ui.setContextButton(Boolean(contextTarget), text,contextTarget !== 'ship' || refuel || Boolean(next),filling);
  }
  function updateInteractions(dt) {
    const scene = activeScene;
    let collected = false;
    for (const [index, item] of scene.loot.entries()) {
      if (item.taken || distance(item.n, scene.player.n, scene.spec.radius) >= .72) continue;
      item.taken = true;
      scene.recovered++;
      collected = true;
      syncCount();
      if (scene.recovered === scene.loot.length) {
        if (scene.ship) ui.say('All parts recovered. Return to the ship.');
        else if (scene.guide) ui.say(parkedShip() ? 'All fuel spores gathered. Return to the ship.' : 'All fuel spores gathered.');
        else ui.say(`All ${scene.spec.resource.toLowerCase()} collected on ${scene.spec.name}.`);
      } else if (scene.ship && index === COUPLER) {
        ui.say('Drive coupler recovered.');
      } else if (scene.guide && index === CROWN_SPORE) {
        ui.say('Crown spore collected.');
      } else {
        ui.say(scene.spec.pickup + ' +1');
      }
    }
    updateContextAction();
    syncFuelGauge();
    syncForecast();
    if (collected) saveGame();
    ui.updateMessage(dt);
  }
  function activateWorld(scene) {
    input.clearInput();
    const previousDefault = activeScene.spec.defaultZoom ?? 1;
    activeScene = scene;
    const { player, spec } = scene;
    const defaultZoom = spec.defaultZoom ?? 1;
    if (defaultZoom !== previousDefault) {
      input.setZoom(input.targetZoom * defaultZoom / previousDefault);
      input.snapZoom();
    }
    player.previousN = player.n;
    player.previousRight = player.right;
    player.gait = 0;
    ui.showWorldName(spec);
    contextTarget = null;
    updateContextAction();
    syncCount();
    syncFuelGauge();
    syncForecast();
    ui.say('', 0);
    refreshSky();
    resetTiming();
  }

  function showWorld(spec) {
    if (flight || archiveTransition) return;
    if (insideArchive) setArchiveMode(false);
    if (spec !== activeScene.spec) activateWorld(getScene(spec));
  }

  // The ship follows the story route. The picker also allows direct playtest visits.

  function beginFlight(spec,fromKeyboard) {
    input.clearInput();
    saveGame();
    const destination = getScene(spec);
    flight = {
      from: activeScene, departureSite: parkedShip(), destination, n: destination.disembark,
      elapsed: 0, shot: 'departure', startZoom: input.zoom,
      arrivalZoom: Math.max(1, input.targetZoom / (activeScene.spec.defaultZoom ?? 1))
    };
    if (reducedMotion.matches) {
      finishFlight();
      return;
    }
    ui.showDeparture(activeScene.spec.name, fromKeyboard);
    resetTiming();
  }

  function finishFlight() {
    if (!flight) return;
    const { destination, n } = flight;
    flight = null;
    shipStatus = destination.spec.id === 'mycora' ? 'landed' : destination.spec.id;
    fueledAt = null;
    destination.player = newPlayer(n);
    activateWorld(destination);
    ui.hideFlight();
    ui.say(`Landed on ${destination.spec.name}.`,4);
    saveGame();
  }

  function updateFlight(dt) {
    flight.elapsed += dt;
    const t = flight.elapsed;
    if (t >= FLIGHT_END) {
      finishFlight();
      return;
    }
    const shot = t < DEPART_END ? 'departure' : t < CRUISE_END ? 'cruise' : 'arrival';
    if (shot !== flight.shot) {
      flight.shot = shot;
      const name = flight.destination.spec.name;
      ui.setFlightStage(shot === 'cruise' ? `En route to ${name}` : `Landing on ${name}`);
      refreshSky();
    }
    const cut = Math.min(Math.abs(t - DEPART_END), Math.abs(t - CRUISE_END));
    ui.setVeilOpacity(String(1 - smooth(0, .19, cut)));
  }

  function resetCurrentWorld() {
    if (flight || archiveTransition || insideArchive) return;
    input.clearInput();
    if (activeScene.ship && parkedShip()) shipStatus = 'damaged';
    if (activeScene.guide && parkedShip()) fueledAt = null;
    for (let i=footprints.length-1;i>=0;i--) {
      if (footprints[i].world === activeScene.spec.id) footprints.splice(i,1);
    }
    resetWorldProgress(activeScene);
    activateWorld(activeScene);
    saveGame();
    ui.say(activeScene.spec.name + ' reset');
  }

  function restoreSession(save) {
    ui.setJoystickSide(save.rightHanded === true);
    savedWorldStates = Object.fromEntries(worlds
      .filter(spec => save.worlds[spec.id] && typeof save.worlds[spec.id] === 'object')
      .map(spec => [spec.id,save.worlds[spec.id]]));
    shipStatus = save.ship;
    for (const scene of scenes.values()) {
      restoreWorldState(scene, savedWorldStates[scene.spec.id], clock.time, parkedShip(scene));
    }
    if (shipStatus === 'landed' && save.refueled === true) fueledAt = clock.time-FUEL_FILL_SECONDS;
    const spec = worlds.find(world => world.id === save.world);
    activateWorld(getScene(spec));
    const surfaceZoom = Number.isFinite(save.surfaceZoom) ? save.surfaceZoom : 1;
    const zoom = (spec.id === 'vexora' ? save.vexoraZoom : undefined) ??
      surfaceZoom * (spec.defaultZoom ?? 1);
    input.setZoom(Number.isFinite(zoom) ? zoom : spec.defaultZoom ?? 1);
    input.snapZoom();
    if (activeScene.archive && save.cave && Number.isFinite(save.cave.x) && Number.isFinite(save.cave.y) &&
        caveCanStand(save.cave.x,save.cave.y)) {
      setArchiveMode(true);
      const { x,y,heading } = save.cave;
      const player = getArchiveRoom().player;
      Object.assign(player,{ x,y,oldX: x,oldY: y });
      if (Number.isFinite(heading)) player.heading = heading % TAU;
      input.setZoom(Number.isFinite(save.zoom) ? save.zoom : 1);
      input.snapZoom();
      updateArchiveAction();
    }
  }

  function resetWorldProgress(scene) {
    scene.player = newPlayer();
    scene.recovered = 0;
    for (const item of scene.loot) item.taken = false;
    if (scene.guide) scene.guide.met = false;
    if (scene.archive) Object.assign(scene.archive,{ clue: false,restored: false });
    scene.scanner = scene.gateAligned = scene.home = false;
    scene.scanEnds = 0;
    if (scene.rift) Object.assign(scene.rift,{ stationAt: null,crossed: false,recovered: false,secured: false });
  }

  function restartJourney() {
    if (insideArchive) setArchiveMode(false);
    input.clearInput();
    savedWorldStates = {};
    footprints.length = 0;
    for (const scene of scenes.values()) resetWorldProgress(scene);
    shipStatus = 'damaged';
    fueledAt = null;
    activateWorld(getScene(worlds[0]));
    input.setZoom(activeScene.spec.defaultZoom ?? 1);
    input.snapZoom();
  }

  function syncForecast() {
    ui.setForecast(activeScene.rift, insideArchive, clock.time);
  }

  function step(dt) {
    const direction = input.inputVector();
    if (insideArchive) {
      advanceArchivePlayer(dt, getArchiveRoom().player, activeScene, clock.time, direction, footprints);
    } else {
      advancePlayer(dt, activeScene, parkedShip(), clock.time, direction, footprints, onRiftCrossed);
    }
  }

  function onRiftCrossed() {
    syncObjective();
    ui.say('Across the rift. Recover the power core.');
    saveGame();
  }

  function update(dt) {
    if (insideArchive) {
      updateArchiveAction();
      ui.updateMessage(dt);
    } else {
      updateInteractions(dt);
    }
  }

  function stopPlayer() {
    const player = insideArchive ? getArchiveRoom().player : activeScene.player;
    player.vx = player.vy = 0;
  }

  function saveSnapshot() {
    const worldStates = {};
    for (const spec of worlds) {
      const scene = scenes.get(spec.id);
      if (scene) worldStates[spec.id] = worldSaveState(scene, clock.time);
      else if (savedWorldStates[spec.id]) worldStates[spec.id] = savedWorldStates[spec.id];
    }
    const cave = insideArchive ? getArchiveRoom().player : null;
    return {
      world: activeScene.spec.id,
      ship: shipStatus,
      refueled: shipStatus === 'landed' && fueledAt !== null,
      rightHanded: input.rightHanded,
      zoom: input.targetZoom,
      surfaceZoom: insideArchive ? exteriorZoom[1] : input.targetZoom / (activeScene.spec.defaultZoom ?? 1),
      ...(activeScene.spec.id === 'vexora' ? { vexoraZoom: input.targetZoom } : {}),
      cave: cave ? { x: cave.x,y: cave.y,heading: cave.heading } : null,
      worlds: worldStates
    };
  }

  function warmNextWorld() {
    if (!worlds.some(spec => !scenes.has(spec.id))) return;
    const warm = () => {
      const spec = worlds.find(world => !scenes.has(world.id));
      if (spec && !flight && !input.isActive && !document.hidden) getScene(spec);
      if (spec) setTimeout(warmNextWorld, 320);
    };
    if ('requestIdleCallback' in window) requestIdleCallback(warm);
    else setTimeout(warm, 160);
  }

  return {
    step, update, updateFlight, updateArchiveTransition, stopPlayer, parkedShip, warmNextWorld,
    showWorld, showHint, useContextAction, finishFlight, resetCurrentWorld, restartJourney,
    saveSnapshot, restoreSession, footprints,
    get activeScene() { return activeScene; },
    get insideArchive() { return insideArchive; },
    get archiveTransition() { return archiveTransition; },
    get flight() { return flight; },
    get inTransit() { return Boolean(flight || archiveTransition); },
    get shipStatus() { return shipStatus; },
    get fueled() { return fueledAt !== null; }
  };
}
