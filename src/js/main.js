import { createInput } from './input.js?v=mycora-20261229b';
import { clamp } from './math.js?v=mycora-20261229b';
import { createRenderer } from './renderer.js?v=mycora-20261229e';
import { createSaveStore } from './save.js?v=mycora-20261229e';
import { createJourney } from './scenes.js?v=mycora-20261229e';
import { createUI } from './ui.js?v=live-title';

const STEP = 1 / 120;

function startGame() {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const clock = { time: 0, accumulator: 0 };
  const saveStore = createSaveStore();
  let input;
  let journey;
  let renderer;
  let running = false;
  let frameId = 0;
  let last = 0;
  let lastAutosave = 0;

  const ui = createUI({
    getJourney: () => journey,
    getInput: () => input,
    saveStore, saveGame,
    resetFrameTime: () => { last = 0; }
  });
  const { game, world, sky } = ui;
  const titleScreen = document.getElementById('title-screen');
  const gl = world.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false });
  if (!gl) {
    ui.showTitleError();
    return;
  }

  input = createInput({
    game,
    pad: document.getElementById('pad'),
    knob: document.getElementById('knob'),
    fit: document.getElementById('fit'),
    inArchive: () => journey.insideArchive,
    surfaceZoomLimit: () => journey?.activeScene.spec.maxZoom,
    stopPlayer: () => journey.stopPlayer(),
    pointerBlocked: () => journey.inTransit || ui.sessionOpen,
    keyboardBlocked: () => ui.titleOpen || journey.inTransit || ui.dialogOpen,
    onAction: () => journey.useContextAction(true),
    onViewRotate: (dx,dy) => renderer.rotateFreeView(dx,dy)
  });

  try {
    journey = createJourney({
      ui, input, clock, reducedMotion, saveGame, resetTiming,
      refreshSky: () => renderer.paintCurrentSky()
    });
    input.setZoom(journey.activeScene.spec.defaultZoom ?? 1);
    input.snapZoom();
    renderer = createRenderer({ gl, world, sky, journey, input, clock, reducedMotion });
    document.getElementById('free-view').addEventListener('click', event => {
      const enabled = event.currentTarget.getAttribute('aria-pressed') !== 'true';
      event.currentTarget.setAttribute('aria-pressed',String(enabled));
      event.currentTarget.setAttribute('aria-label',enabled ? 'Disable free view' : 'Enable free view');
      event.currentTarget.title = enabled ? 'Disable free view' : 'Enable free view';
      input.setFreeView(enabled);
      renderer.setFreeView(enabled);
    });
    startRenderer();
    ui.initializeSession();
    titleScreen.classList.remove('is-loading');
    setTimeout(journey.warmNextWorld, 500);
  } catch (problem) {
    ui.showTitleError();
    console.error(problem);
    return;
  }

  function saveGame() {
    if (!saveStore.available || ui.resumePending || journey.inTransit) return;
    saveStore.writeSave(journey.saveSnapshot());
  }

  function resetTiming() {
    last = 0;
    clock.accumulator = 0;
  }

  function tick(now) {
    if (!running) return;
    if (ui.titleOpen || ui.dialogOpen) {
      last = 0;
      frameId = requestAnimationFrame(tick);
      return;
    }
    const dt = last ? clamp((now - last) / 1000, 0, .065) : 0;
    last = now;
    clock.time += dt;
    renderer.tunePixelBudget(dt);
    input.updateZoom(dt, reducedMotion.matches);
    if (journey.flight) {
      journey.updateFlight(dt);
      if (journey.flight) renderer.renderFlight();
      else renderer.render(0);
    } else if (journey.archiveTransition) {
      journey.updateArchiveTransition(dt);
      if (journey.insideArchive) renderer.renderArchive(0);
      else renderer.render(0);
    } else {
      clock.accumulator += dt;
      while (clock.accumulator >= STEP) {
        journey.step(STEP);
        clock.accumulator -= STEP;
      }
      journey.update(dt);
      const interpolation = clock.accumulator / STEP;
      if (journey.insideArchive) renderer.renderArchive(interpolation);
      else renderer.render(interpolation);
    }
    if (clock.time - lastAutosave >= 1.25) {
      lastAutosave = clock.time;
      saveGame();
    }
    frameId = requestAnimationFrame(tick);
  }

  function startRenderer() {
    renderer.initRenderer();
    renderer.resize();
    ui.hideGraphicsError();
    running = true;
    resetTiming();
    frameId = requestAnimationFrame(tick);
  }

  world.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    running = false;
    cancelAnimationFrame(frameId);
    input.clearInput();
    ui.showGraphicsPaused();
  });
  world.addEventListener('webglcontextrestored', startRenderer);
  document.addEventListener('visibilitychange', () => {
    resetTiming();
    if (document.hidden) saveGame();
  });
  window.addEventListener('pagehide', saveGame);
  window.addEventListener('resize', renderer.resize);
}

startGame();
