import { worlds } from './worlds/definitions.js?v=mycora-20261229b';
import { STORM_SECONDS, WEATHER_CYCLE, weatherPhase } from './worlds/rift.js?v=mycora-20261229b';

export function createUI({ getJourney, getInput, saveStore, saveGame, resetFrameTime }) {
  const element = id => document.getElementById(id);
  const game = element('game');
  const titleScreen = element('title-screen');
  const world = element('world');
  const sky = element('sky');
  const action = element('action');
  const actionLabel = element('action-label');
  const objective = element('objective');
  const fuelHud = element('fuel');
  const fuelMeter = element('fuel-meter');
  const fuelLevel = element('fuel-level');
  const guideDialog = element('guide-dialog');
  const guideName = element('guide-name');
  const guideWords = element('guide-words');
  const guideNext = element('guide-next');
  const flightOverlay = element('flight-overlay');
  const sceneVeil = element('scene-veil');
  const archiveStatus = element('archive-status');
  const forecastLabel = element('forecast');
  const hintButton = element('hint');
  const count = element('count');
  const terrainLabel = element('terrain-label');
  const flightStage = element('flight-stage');
  const skipFlight = element('skip-flight');
  const worldMenu = element('world-menu');
  const worldButton = element('worlds');
  const sessionMenu = element('session-menu');
  const sessionButton = element('session-button');
  const titlePlay = element('title-play');
  const titleWorlds = element('title-worlds');
  const titleReset = element('title-reset');
  const message = element('message');
  const error = element('error');
  const segments = [...element('segments').children];
  const sessionHeading = element('session-heading');
  const sessionDetail = element('session-detail');
  const saveNote = element('save-note');
  const continueButton = element('session-continue');
  const startOverButton = element('session-start');
  const handButton = element('control-hand');

  let messageTime = 0;
  let guidePages = [];
  let guideLine = 0;
  let onLastDialogueLine = null;
  let resumePending = false;
  let confirmRestart = false;

  function showTitleError() {
    titleScreen.classList.remove('is-loading');
    const titleError = element('title-error');
    titleError.textContent = 'Pocket Planets needs WebGL to draw its worlds. Try opening the game in Chrome.';
    titleError.hidden = false;
    titlePlay.disabled = titleWorlds.disabled = titleReset.disabled = true;
  }

  function setForecast(rift, insideArchive, time) {
    forecastLabel.hidden = !rift || insideArchive;
    if (forecastLabel.hidden) return;
    const phase = weatherPhase(rift, time);
    const calm = rift.crossed || (rift.stationAt !== null && phase >= STORM_SECONDS);
    const report = rift.crossed ? 'Rift crossed' : rift.stationAt === null ? 'Station offline'
      : calm ? `Calm · ${Math.ceil(WEATHER_CYCLE-phase)}s`
      : `Gusts · ${Math.ceil(STORM_SECONDS-phase)}s`;
    if (forecastLabel.textContent !== report) forecastLabel.textContent = report;
    forecastLabel.classList.toggle('calm',calm);
  }

  function setObjective(text, scanning) {
    hintButton.hidden = !text;
    hintButton.textContent = scanning ? 'Scan' : 'Hint';
    objective.textContent = text;
    objective.hidden = !text;
  }

  function setArchiveStatus(restored) {
    archiveStatus.textContent = restored ? 'Antenna online' : 'Antenna offline';
    archiveStatus.classList.toggle('online',restored);
  }

  function setCount(recovered, total) {
    count.textContent = `${recovered} / ${total}`;
    segments.forEach((segment, i) => segment.classList.toggle('recovered', i < recovered));
  }

  function say(text, seconds = 2.65) {
    message.textContent = text;
    messageTime = seconds;
  }

  function setFuelGauge(visible, fraction) {
    if (fuelHud.hidden === visible) fuelHud.hidden = !visible;
    if (!visible) return;
    const percent = Math.round(100 * fraction);
    if (fuelMeter.value !== percent) {
      fuelMeter.value = percent;
      fuelLevel.textContent = percent + '%';
    }
  }

  function setContextButton(visible, text, green = true, disabled = false) {
    const hidden = !visible;
    if (action.hidden !== hidden) action.hidden = hidden;
    if (action.disabled !== disabled) action.disabled = disabled;
    if (hidden) return;
    if (actionLabel.textContent !== text) actionLabel.textContent = text;
    action.classList.toggle('leaf',green);
  }

  function updateMessage(dt) {
    if (messageTime > 0) {
      messageTime -= dt;
      if (messageTime <= 0) message.textContent = '';
    }
  }

  function setArchiveMode(inside, spec) {
    game.classList.toggle('in-archive',inside);
    archiveStatus.hidden = !inside;
    terrainLabel.textContent = inside ? 'Underground archive' : spec.label;
    document.title = inside ? 'Pocket Planets · Underground Archive' : 'Pocket Planets · Aethron';
  }

  function setArchiveTransition(inProgress) {
    game.classList.toggle('in-transition', inProgress);
  }

  function showWorldName(spec) {
    element('planet-name').textContent = spec.name;
    terrainLabel.textContent = spec.label;
    element('hud-label').textContent = spec.resource.toUpperCase();
    element('hud').setAttribute('aria-label', spec.resource + ' collected');
    document.title = `Pocket Planets · ${spec.name}`;
  }

  function showDeparture(name, fromKeyboard) {
    game.classList.add('in-flight');
    flightOverlay.hidden = false;
    flightStage.textContent = `Leaving ${name}`;
    sceneVeil.style.opacity = '0';
    if (fromKeyboard) skipFlight.focus({ preventScroll: true });
  }

  function hideFlight() {
    const restoreFocus = document.activeElement === skipFlight && skipFlight.matches(':focus-visible');
    sceneVeil.style.opacity = '0';
    flightOverlay.hidden = true;
    game.classList.remove('in-flight');
    if (restoreFocus) worldButton.focus({ preventScroll: true });
  }

  function setFlightStage(text) {
    flightStage.textContent = text;
  }

  function setVeilOpacity(opacity) {
    sceneVeil.style.opacity = opacity;
  }

  function showGraphicsPaused() {
    error.textContent = 'Graphics paused. Zulu will resume when the browser restores WebGL.';
    error.hidden = false;
  }

  function hideGraphicsError() {
    error.hidden = true;
  }

  function showGuideLine() {
    const lastLine = guideLine === guidePages.length - 1;
    guideWords.textContent = guidePages[guideLine];
    guideNext.textContent = lastLine ? 'Done' : 'Continue';
    if (lastLine && onLastDialogueLine) {
      onLastDialogueLine();
      onLastDialogueLine = null;
      saveGame();
    }
  }

  function openDialogue(name, pages, onLastLine = null) {
    if (guideDialog.open) return;
    getInput().clearInput();
    guideName.textContent = name;
    onLastDialogueLine = onLastLine;
    guidePages = pages;
    guideLine = 0;
    showGuideLine();
    guideDialog.showModal();
  }
  guideNext.addEventListener('click', () => {
    if (guideLine + 1 >= guidePages.length) guideDialog.close();
    else {
      guideLine++;
      showGuideLine();
    }
  });
  element('guide-close').addEventListener('click', () => guideDialog.close());

  const worldChoices = worlds.map(spec => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'world-choice';
    const swatch = document.createElement('span');
    swatch.className = 'world-swatch';
    swatch.setAttribute('aria-hidden', 'true');
    swatch.style.setProperty('--swatch', spec.swatch);
    const text = document.createElement('span');
    const name = document.createElement('strong');
    name.textContent = spec.name;
    const label = document.createElement('small');
    label.textContent = spec.label;
    const here = document.createElement('span');
    here.className = 'here';
    here.textContent = 'Here';
    here.setAttribute('aria-hidden', 'true');
    text.append(name, label);
    button.append(swatch, text, here);
    button.addEventListener('click', () => {
      const journey = getJourney();
      if (journey.inTransit) return;
      leaveTitle();
      journey.showWorld(spec);
      worldMenu.close();
      saveGame();
    });
    element('world-list').append(button);
    return button;
  });

  function openWorldMenu() {
    if (getJourney().inTransit || sessionMenu.open) return;
    getInput().clearInput();
    const current = titleSave?.world || getJourney().activeScene.spec.id;
    worldChoices.forEach((button,i) => {
      if (worlds[i].id === current) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
    worldMenu.showModal();
  }
  worldButton.addEventListener('click',openWorldMenu);
  element('close-worlds').addEventListener('click', () => worldMenu.close());

  function setJoystickSide(onRight) {
    getInput().setJoystickSide(onRight);
    handButton.textContent = onRight ? 'Joystick on the right' : 'Joystick on the left';
  }

  handButton.addEventListener('click',() => {
    getInput().clearInput();
    setJoystickSide(!getInput().rightHanded);
    saveGame();
  });

  function showSessionChoices() {
    if (confirmRestart) {
      sessionHeading.textContent = 'Start over?';
      sessionDetail.textContent = saveStore.available
        ? 'Clear this browser’s saved journey and return to Vexora.'
        : 'Clear this play session and return to Vexora.';
      saveNote.hidden = true;
      continueButton.textContent = 'Cancel';
    } else {
      sessionHeading.textContent = 'Your journey';
      const { activeScene: { spec }, insideArchive } = getJourney();
      sessionDetail.textContent = spec.name + ' · ' +
        (insideArchive ? 'Underground archive' : spec.label);
      saveNote.hidden = false;
      saveNote.textContent = saveStore.available ? 'Progress saves in this browser.'
        : 'Saving is unavailable in this browser.';
      continueButton.textContent = 'Continue';
    }
    handButton.hidden = confirmRestart;
    element('menu-to-title').hidden = confirmRestart;
    startOverButton.classList.toggle('confirm',confirmRestart);
  }

  function openSessionMenu() {
    if (sessionMenu.open || getJourney().inTransit || worldMenu.open || guideDialog.open) return;
    getInput().clearInput();
    saveGame();
    confirmRestart = false;
    showSessionChoices();
    sessionMenu.showModal();
  }

  function continueSession() {
    if (confirmRestart) {
      confirmRestart = false;
      if (!titleScreen.hidden) {
        sessionMenu.close();
        titleReset.focus();
      } else {
        showSessionChoices();
        continueButton.focus();
      }
      return;
    }
    resumePending = false;
    sessionMenu.close();
    saveGame();
  }

  sessionButton.addEventListener('click',openSessionMenu);
  continueButton.addEventListener('click',continueSession);
  startOverButton.addEventListener('click',() => {
    if (confirmRestart) {
      restartJourney();
      return;
    }
    confirmRestart = true;
    showSessionChoices();
    continueButton.focus();
  });
  sessionMenu.addEventListener('cancel',event => {
    event.preventDefault();
    continueSession();
  });

  let titleSave = null;
  let titleLiveSession = false;

  function syncTitleChoices() {
    const { activeScene, insideArchive } = getJourney();
    const available = titleLiveSession || Boolean(titleSave);
    element('title-play-label').textContent = available ? 'Continue journey' : 'Begin journey';
    const note = element('title-save');
    note.hidden = !available;
    if (available) {
      const spec = titleLiveSession ? activeScene.spec : worlds.find(world => world.id === titleSave.world);
      const cave = titleLiveSession ? insideArchive : Boolean(titleSave.cave);
      note.textContent = 'Resume on ' + spec.name + (cave ? ' · Underground archive' : '');
    }
  }

  function leaveTitle() {
    if (titleScreen.hidden) return;
    if (titleSave) getJourney().restoreSession(titleSave);
    titleSave = null;
    titleLiveSession = false;
    resumePending = false;
    titleScreen.hidden = true;
    game.inert = false;
    resetFrameTime();
  }

  function showTitle() {
    if (getJourney().inTransit) return;
    getInput().clearInput();
    saveGame();
    sessionMenu.close();
    titleLiveSession = true;
    titleSave = null;
    resumePending = true;
    game.inert = true;
    titleScreen.hidden = false;
    document.title = 'Pocket Planets';
    syncTitleChoices();
    titlePlay.focus({ preventScroll: true });
  }

  titlePlay.addEventListener('click',() => {
    leaveTitle();
    saveGame();
  });
  titleWorlds.addEventListener('click',openWorldMenu);
  titleReset.addEventListener('click',() => {
    if (!titleSave && !titleLiveSession) {
      restartJourney();
      return;
    }
    confirmRestart = true;
    showSessionChoices();
    sessionMenu.showModal();
    continueButton.focus();
  });
  element('menu-to-title').addEventListener('click',showTitle);

  function initializeSession() {
    titleSave = saveStore.readSave();
    resumePending = true;
    syncTitleChoices();
  }

  function restartJourney() {
    getJourney().restartJourney();
    resumePending = false;
    confirmRestart = false;
    titleSave = null;
    leaveTitle();
    if (sessionMenu.open) sessionMenu.close();
    saveGame();
    say('New journey started.');
  }

  const actionAvailable = () => !action.hidden && !action.disabled;
  action.addEventListener('click', event => getJourney().useContextAction(event.detail === 0));
  hintButton.addEventListener('click', () => getJourney().showHint());
  skipFlight.addEventListener('click', () => getJourney().finishFlight());
  element('reset').addEventListener('click', () => {
    if (!sessionMenu.open) getJourney().resetCurrentWorld();
  });

  return {
    game, world, sky, initializeSession, showTitleError, showGraphicsPaused, hideGraphicsError,
    showWorldName, openDialogue, say, updateMessage, setCount, setObjective, setForecast,
    setArchiveStatus, setArchiveMode, setArchiveTransition, setContextButton, setFuelGauge,
    showDeparture, hideFlight, setFlightStage, setVeilOpacity, setJoystickSide,
    get titleOpen() { return !titleScreen.hidden; },
    get sessionOpen() { return sessionMenu.open; },
    get dialogOpen() { return worldMenu.open || guideDialog.open || sessionMenu.open; },
    get actionAvailable() { return actionAvailable(); },
    get resumePending() { return resumePending; }
  };
}
