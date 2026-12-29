import { clamp, damp, mix } from './math.js?v=mycora-20261229b';

export function createInput({ game, pad, knob, fit, inArchive, surfaceZoomLimit, stopPlayer, pointerBlocked, keyboardBlocked, onAction, onViewRotate }) {
  const directionKeys = new Map([
    ['a', [-1,0]], ['arrowleft', [-1,0]], ['d', [1,0]], ['arrowright', [1,0]],
    ['s', [0,-1]], ['arrowdown', [0,-1]], ['w', [0,1]], ['arrowup', [0,1]]
  ]);
  const keys = new Set();
  const touches = new Map();
  const MAX_ZOOM = 2.75;
  let pointer = null;
  let stickX = 0;
  let stickY = 0;
  let pinch = null;
  let freeView = false;
  let viewPointer = null;
  let viewPosition = null;
  let zoom = 1;
  let targetZoom = 1;
  function releaseStick() {
    pointer = null;
    stickX = stickY = 0;
    pad.classList.remove('active');
    knob.style.transform = '';
  }

  function setStick(event) {
    const bounds = pad.getBoundingClientRect();
    const range = bounds.width * .32;
    const x = (event.clientX - bounds.left - bounds.width / 2) / range;
    const y = (event.clientY - bounds.top - bounds.height / 2) / range;
    const raw = Math.hypot(x, y);
    const magnitude = Math.pow(clamp((raw - .10) / .90, 0, 1), 1.15);
    const ratio = raw ? magnitude / raw : 0;
    stickX = x * ratio;
    stickY = -y * ratio;
    knob.style.transform = `translate(${stickX * range}px, ${-stickY * range}px)`;
  }

  function setZoom(value) {
    targetZoom = clamp(value, 1, inArchive() ? 1.66 : surfaceZoomLimit() ?? MAX_ZOOM);
    fit.hidden = targetZoom === 1;
    game.classList.toggle('close-view', targetZoom > 1.16);
  }

  function spanBetween(first, second) {
    const a = touches.get(first);
    const b = touches.get(second);
    return Math.max(16, Math.hypot(a[0] - b[0], a[1] - b[1]));
  }

  function startPinch() {
    const [first, second] = touches.keys();
    pinch = { first, second, span: spanBetween(first, second) };
    releaseStick();
    stopPlayer();
  }

  game.addEventListener('pointerdown', event => {
    if (pointerBlocked() || event.button !== 0 || event.target.closest('button')) return;
    const id = event.pointerId;
    const isTouch = event.pointerType === 'touch';
    const onPad = pad.contains(event.target);
    if (!isTouch && (!onPad || pointer !== null || touches.size)) return;
    event.preventDefault();
    game.setPointerCapture(id);
    if (freeView) {
      if (isTouch) touches.set(id,[event.clientX,event.clientY]);
      if (touches.size > 1) {
        viewPointer = null;
        viewPosition = null;
        if (!pinch) startPinch();
      } else {
        viewPointer = id;
        viewPosition = [event.clientX,event.clientY];
      }
      return;
    }
    if (isTouch) touches.set(id, [event.clientX, event.clientY]);
    if (touches.size > 1) {
      if (!pinch) startPinch();
    } else if (onPad && pointer === null) {
      pointer = id;
      pad.classList.add('active');
      setStick(event);
    }
  });

  game.addEventListener('pointermove', event => {
    const id = event.pointerId;
    if (touches.has(id)) touches.set(id, [event.clientX, event.clientY]);
    if (freeView && pinch && (id === pinch.first || id === pinch.second)) {
      const span = spanBetween(pinch.first,pinch.second);
      setZoom(targetZoom * span / pinch.span);
      pinch.span = span;
      return;
    }
    if (freeView && id === viewPointer) {
      const dx = event.clientX - viewPosition[0];
      const dy = event.clientY - viewPosition[1];
      viewPosition = [event.clientX,event.clientY];
      onViewRotate(dx,dy);
      return;
    }
    if (pinch && (id === pinch.first || id === pinch.second)) {
      const span = spanBetween(pinch.first, pinch.second);
      setZoom(targetZoom * span / pinch.span);
      pinch.span = span;
    } else if (id === pointer) {
      setStick(event);
    }
  });

  function endPointer(event) {
    const id = event.pointerId;
    if (freeView) {
      touches.delete(id);
      if (pinch && (id === pinch.first || id === pinch.second)) pinch = null;
      if (touches.size === 1) {
        const [remaining,position] = touches.entries().next().value;
        viewPointer = remaining;
        viewPosition = position;
      } else if (!touches.size || id === viewPointer) {
        viewPointer = null;
        viewPosition = null;
      }
      return;
    }
    touches.delete(id);
    if (id === pointer) releaseStick();
    if (pinch && (id === pinch.first || id === pinch.second)) {
      pinch = null;
      if (touches.size >= 2) startPinch();
    }
  }
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    game.addEventListener(type, endPointer);
  }

  game.addEventListener('wheel', event => {
    if (pointerBlocked() || event.target.closest('button')) return;
    event.preventDefault();
    const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 420 : 1);
    setZoom(targetZoom * Math.exp(-delta * .002));
  }, { passive: false });
  fit.addEventListener('click', () => setZoom(1));

  window.addEventListener('keydown', event => {
    if (keyboardBlocked() || event.altKey || event.ctrlKey || event.metaKey) return;
    const key = event.key.toLowerCase();
    if (directionKeys.has(key)) {
      event.preventDefault();
      keys.add(key);
    }
    if (key === 'e' && !event.repeat) onAction();
  });
  window.addEventListener('keyup', event => keys.delete(event.key.toLowerCase()));

  function clearInput() {
    const held = new Set(touches.keys());
    if (pointer !== null) held.add(pointer);
    touches.clear();
    pinch = null;
    keys.clear();
    releaseStick();
    stopPlayer();
    for (const id of held) {
      if (game.hasPointerCapture(id)) game.releasePointerCapture(id);
    }
  }
  window.addEventListener('blur', clearInput);
  window.addEventListener('pagehide', clearInput);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearInput();
  });

  function inputVector() {
    if (freeView) return [0,0];
    let x = stickX;
    let y = stickY;
    let keyboardX = 0;
    let keyboardY = 0;
    for (const key of keys) {
      const dir = directionKeys.get(key);
      keyboardX += dir[0];
      keyboardY += dir[1];
    }
    x += Math.sign(keyboardX);
    y += Math.sign(keyboardY);
    const limit = Math.max(1, Math.hypot(x, y));
    return [x / limit, y / limit];
  }

  function updateZoom(dt, reducedMotion) {
    zoom = reducedMotion ? targetZoom : mix(zoom, targetZoom, damp(24, dt));
    if (Math.abs(zoom - targetZoom) < .001) zoom = targetZoom;
  }

  function setJoystickSide(onRight) {
    rightHanded = onRight;
    game.classList.toggle('right-handed', onRight);
  }

  let rightHanded = false;
  return {
    clearInput, inputVector, setZoom, updateZoom, setJoystickSide,
    setFreeView(enabled) {
      freeView = enabled;
      game.classList.toggle('free-view',enabled);
      if (enabled) clearInput();
      viewPointer = null;
      viewPosition = null;
    },
    snapZoom(value = targetZoom) { zoom = value; },
    get zoom() { return zoom; },
    get targetZoom() { return targetZoom; },
    get rightHanded() { return rightHanded; },
    get isActive() { return touches.size > 0 || pointer !== null || keys.size > 0; }
  };
}
