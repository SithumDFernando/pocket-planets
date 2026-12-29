import { drawMycoraMotion } from './worlds/mycora-motion.js?v=mycora-20261229e';
import { add, blend, cross, dot, frameAt, mix, random, RADIUS, RIGHT, scale, smooth, sub, tangent, TAU, unit, UP } from './math.js?v=mycora-20261229b';
import { drawGuide, drawLoot, drawResident, drawRift, drawZulu, drawZuluSuit, glowRing, pickupGlow } from './geometry/actors.js?v=mycora-20261229e';
import { COMPONENTS, MODEL_AXES, triangle } from './geometry/mesh.js?v=mycora-20261229b';
import { appendModel, appendShip } from './geometry/ship.js?v=mycora-20261229b';
import { FOOTPRINT_LIFE } from './player.js?v=mycora-20261229e';
import { CRUISE_END, DEPART_END, FLIGHT_END } from './scenes.js?v=mycora-20261229e';
import { archiveConsole, archiveDepth, archiveSky, archiveUp, caveFloor, cavePoint, getArchiveRoom } from './worlds/archive.js?v=mycora-20261229b';
import { shadow, surface } from './worlds/terrain.js?v=mycora-20261229e';

const neutralTint = [1,1,1];
const transitSky = { sky: ['#25374b','#121e34','#090e1e'] };

const footprintTints = {
  vexora: [.12,.071,.046], mycora: [.06,.15,.11], aethron: [.20,.13,.08],
  cryon: [.20,.41,.57], nexaris: [.12,.08,.27], lumora: [.11,.22,.10],
  archive: [.095,.108,.12]
};

function drawFootprints(mesh, footprints, world, time, depth, cave = false) {
  const tint = footprintTints[cave ? 'archive' : world];
  while (footprints.length && time-footprints[0].born >= FOOTPRINT_LIFE) footprints.shift();
  for (const mark of footprints) {
    if (mark.world !== world || mark.cave !== cave || (!cave && dot(mark.n,depth) < .055)) continue;
    const opacity = .61*(1-smooth(.40,FOOTPRINT_LIFE,time-mark.born));
    for (const tread of mark.shape) {
      for (let i=1;i<tread.length-1;i++) triangle(mesh,tread[0],tread[i],tread[i+1],tint,opacity,1);
    }
  }
}

export function createRenderer({ gl, world, sky, journey, input, clock, reducedMotion }) {
  const vertexSource = `
    attribute vec3 aPosition;
    attribute vec3 aNormal;
    attribute vec3 aTint;
    attribute float aAlpha;
    attribute float aUnlit;
    uniform vec3 uRight;
    uniform vec3 uUp;
    uniform vec3 uDepth;
    uniform vec3 uLight;
    uniform vec3 uTerrainTint;
    uniform vec3 uRimTint;
    uniform float uDepthRange;
    uniform vec2 uScale;
    uniform vec2 uOffset;
    varying mediump vec4 vColor;
    void main() {
      gl_Position = vec4(dot(aPosition, uRight) * uScale.x + uOffset.x,
                         dot(aPosition, uUp) * uScale.y + uOffset.y,
                         -dot(aPosition, uDepth) / uDepthRange, 1.0);
      float key = max(0.0, dot(uLight, aNormal));
      float fill = max(0.0, dot(uDepth, aNormal));
      vec3 lighting = vec3(.45, .52, .59) + vec3(.63, .55, .44) * key + .12 * fill;
      vec3 tint = mix(aTint * lighting * uTerrainTint, aTint, aUnlit);
      float rim = 1.0 - abs(dot(uDepth, aNormal));
      tint += uRimTint * rim * rim * (1.0 - aUnlit);
      vColor = vec4(tint, aAlpha);
    }
  `;
  const fragmentSource = `
    precision mediump float;
    varying mediump vec4 vColor;
    void main() { gl_FragColor = vColor; }
  `;
  const animatedMesh = [];
  const animatedGlows = [];
  const animatedShadows = [];
  let upload = new Float32Array(65536);
  const bufferCapacity = new Map();
  const view = { width: 1, height: 1, radius: 1, y: 1, depth: UP, dpr: 1 };
  let gpu;
  let freeView = false;
  let orbitYaw = 0;
  let orbitPitch = 0;
  function shader(type, source) {
    const result = gl.createShader(type);
    gl.shaderSource(result, source);
    gl.compileShader(result);
    if (!gl.getShaderParameter(result, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(result));
    return result;
  }

  function makeDynamicBuffer() {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, upload.byteLength, gl.DYNAMIC_DRAW);
    bufferCapacity.set(buffer,upload.length);
    return buffer;
  }

  function uploadScene(scene) {
    if (gpu.scene === scene) return;
    for (const [buffer, geometry] of [[gpu.terrain, scene.mesh], [gpu.shadows, scene.shadows]]) {
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, geometry, gl.STATIC_DRAW);
    }
    gpu.scene = scene;
  }

  function initRenderer() {
    bufferCapacity.clear();
    const program = gl.createProgram();
    const vertex = shader(gl.VERTEX_SHADER, vertexSource);
    const fragment = shader(gl.FRAGMENT_SHADER, fragmentSource);
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    const attributes = ['aPosition', 'aNormal', 'aTint', 'aAlpha', 'aUnlit'].map(
      (name, i) => ({ index: gl.getAttribLocation(program, name), size: i < 3 ? 3 : 1, offset: [0,3,6,9,10][i] * 4 })
    );
    for (const { index } of attributes) gl.enableVertexAttribArray(index);
    const uniforms = {};
    for (const name of ['Right', 'Up', 'Depth', 'Light', 'TerrainTint', 'RimTint', 'DepthRange', 'Scale', 'Offset']) {
      uniforms[name] = gl.getUniformLocation(program, 'u' + name);
    }
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.enable(gl.CULL_FACE);
    gl.clearColor(0, 0, 0, 0);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gpu = { attributes, uniforms, terrain: gl.createBuffer(), shadows: gl.createBuffer(),
      animation: makeDynamicBuffer(), softShadows: makeDynamicBuffer(), glows: makeDynamicBuffer() };
  }

  const skyContext = sky.getContext('2d');
  const starRandom = random(8302);
  const stars = Array.from({ length: 151 }, () => [starRandom(), starRandom(), starRandom()]);
  function paintCurrentSky() {
    const { insideArchive, flight, activeScene } = journey;
    const spec = insideArchive ? archiveSky : !flight ? activeScene.spec : flight.shot === 'cruise' ? transitSky
      : flight.shot === 'arrival' ? flight.destination.spec : flight.from.spec;
    paintSky(view.dpr, spec);
  }

  function paintSky(dpr, spec) {
    if (!skyContext) return;
    const { width, height, y, radius } = view;
    const ctx = skyContext;
    const cx = width / 2;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const skyGlow = ctx.createRadialGradient(cx, y * .84, 0, cx, y * .98, Math.max(width, height) * .72);
    const [center, middle, edge] = spec.sky;
    skyGlow.addColorStop(0, center);
    skyGlow.addColorStop(.53, middle);
    skyGlow.addColorStop(1, edge);
    ctx.fillStyle = skyGlow;
    ctx.fillRect(0, 0, width, height);
    if (spec === archiveSky) return;
    for (const [x, sy, brightness] of stars) {
      ctx.fillStyle = `rgba(192,220,219,${.16 + brightness * .61})`;
      ctx.beginPath();
      ctx.arc(x * width, sy * height, .31 + brightness * .63, 0, TAU);
      ctx.fill();
    }
    const glow = spec.glow;
    if (!glow) return;
    const halo = ctx.createRadialGradient(cx, y, radius * .83, cx, y, radius * 1.18);
    halo.addColorStop(0, glow + '00');
    halo.addColorStop(.47, glow + '57');
    halo.addColorStop(.67, glow + '19');
    halo.addColorStop(1, glow + '00');
    ctx.fillStyle = halo;
    ctx.fillRect(cx - radius * 1.18, y - radius * 1.18, radius * 2.36, radius * 2.36);
  }

  // Lower the pixel budget during sustained slow animation; restore detail when it is affordable.
  const pixelScales = [1,.83,.69];
  let pixelTier = 0;
  let slowTime = 0;
  let fastTime = 0;

  function tunePixelBudget(dt) {
    if (!dt || document.hidden || journey.inTransit) return;
    slowTime = dt > .026 ? slowTime+dt : Math.max(0,slowTime-dt*2);
    fastTime = dt < .019 ? fastTime+dt : 0;
    if (slowTime >= 3 && pixelTier < pixelScales.length-1) {
      pixelTier++;
      slowTime = fastTime = 0;
      resize();
    } else if (fastTime >= 8 && pixelTier > 0) {
      pixelTier--;
      slowTime = fastTime = 0;
      resize();
    }
  }

  function resize() {
    const { clientWidth: width, clientHeight: height } = world;
    if (!width || !height) return;
    const dpr = Math.min(devicePixelRatio || 1, 1.75, Math.sqrt(1850000 / (width * height)))*pixelScales[pixelTier];
    const drawingWidth = Math.round(width * dpr);
    const drawingHeight = Math.round(height * dpr);
    world.width = sky.width = drawingWidth;
    world.height = sky.height = drawingHeight;
    const landscape = width / height > 1.2;
    view.width = width;
    view.height = height;
    view.dpr = dpr;
    view.y = height * (landscape ? .50 : .505);
    view.radius = Math.min(width * .432, height * (landscape ? .415 : .327));
    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    paintCurrentSky();
  }

  function drawBuffer(buffer, mesh, dynamic = false) {
    if (!mesh.length) return;
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    if (dynamic) {
      if (upload.length < mesh.length) {
        upload = new Float32Array(2 ** Math.ceil(Math.log2(mesh.length)));
      }
      if (bufferCapacity.get(buffer) < mesh.length) {
        gl.bufferData(gl.ARRAY_BUFFER,upload.byteLength,gl.DYNAMIC_DRAW);
        bufferCapacity.set(buffer,upload.length);
      }
      upload.set(mesh);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, upload.subarray(0, mesh.length));
    }
    for (const { index, size, offset } of gpu.attributes) {
      gl.vertexAttribPointer(index, size, gl.FLOAT, false, COMPONENTS * 4, offset);
    }
    gl.drawArrays(gl.TRIANGLES, 0, mesh.length / COMPONENTS);
  }

  function setCamera(right, up, depth, pixelsPerUnit, centerY, centerX = view.width*.5, depthRange = 17) {
    const light = unit(add(scale(right, -.55), add(scale(up, .70), scale(depth, .65))));
    view.depth = depth;
    view.right = right;
    view.up = up;
    view.bounds = [-centerX/pixelsPerUnit,(view.width-centerX)/pixelsPerUnit,
      (centerY-view.height)/pixelsPerUnit,centerY/pixelsPerUnit];
    const uniforms = gpu.uniforms;
    gl.uniform3fv(uniforms.Right, right);
    gl.uniform3fv(uniforms.Up, up);
    gl.uniform3fv(uniforms.Depth, depth);
    gl.uniform3fv(uniforms.Light, light);
    gl.uniform1f(uniforms.DepthRange, depthRange);
    const size = pixelsPerUnit * 2;
    gl.uniform2f(uniforms.Scale, size / view.width, size / view.height);
    gl.uniform2f(uniforms.Offset,2*centerX/view.width-1,1-2*centerY/view.height);
  }

  function planetCamera(scene, n, right, magnification) {
    const north = cross(n, right);
    const tilt = scene.spec.defaultZoom ? .74 : .80;
    const depth = unit(add(scale(n, tilt), scale(north, -Math.sqrt(1 - tilt * tilt))));
    const up = cross(depth, right);
    // Keep the camera's surface anchor still when the planet is enlarged.
    const radius = scene.spec.radius ?? RADIUS;
    const pixels = view.radius / radius;
    const groundY = dot(surface(n, scene), up) * pixels;
    const frameOffset = scene.spec.defaultZoom
      ? view.height * .064 * smooth(1, scene.spec.defaultZoom, magnification)
      : 0;
    setCamera(right, up, depth, pixels * magnification, view.y + groundY * (magnification - 1) + frameOffset,
      view.width * .5, radius + (scene.spec.cameraPadding ?? 7));
  }

  function rotateAround(vector, axis, angle) {
    const cosine = Math.cos(angle);
    const sine = Math.sin(angle);
    return add(add(scale(vector,cosine),scale(cross(axis,vector),sine)),
      scale(axis,dot(axis,vector)*(1-cosine)));
  }

  function freePlanetCamera(scene,n,right,magnification) {
    const north = cross(n,right);
    const tilt = scene.spec.defaultZoom ? .74 : .80;
    let depth = unit(add(scale(n,tilt),scale(north,-Math.sqrt(1-tilt*tilt))));
    let up = cross(depth,right);
    right = unit(rotateAround(right,up,orbitYaw));
    depth = unit(rotateAround(depth,up,orbitYaw));
    up = cross(depth,right);
    depth = unit(rotateAround(depth,right,orbitPitch));
    up = unit(rotateAround(up,right,orbitPitch));
    const radius = scene.spec.radius ?? RADIUS;
    setCamera(right,up,depth,view.radius/radius*magnification,view.y,view.width*.5,radius + (scene.spec.cameraPadding ?? 7));
  }

  function drawBatches(scene) {
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    if (scene) {
      uploadScene(scene);
      gl.uniform3fv(gpu.uniforms.TerrainTint, scene.spec.twilight ?? neutralTint);
      gl.uniform3fv(gpu.uniforms.RimTint, scene.spec.id === 'vexora' ? [.11,.047,.023] : [0,0,0]);
      drawBuffer(gpu.terrain, scene.mesh);
    }
    gl.uniform3fv(gpu.uniforms.TerrainTint, neutralTint);
    gl.uniform3fv(gpu.uniforms.RimTint, [0,0,0]);
    gl.enable(gl.BLEND);
    gl.depthMask(false);
    if (scene) drawBuffer(gpu.shadows, scene.shadows);
    drawBuffer(gpu.softShadows, animatedShadows, true);
    if (animatedGlows.length) {
      gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      drawBuffer(gpu.glows, animatedGlows, true);
      gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    }
    gl.depthMask(true);
    gl.disable(gl.BLEND);
    drawBuffer(gpu.animation, animatedMesh, true);
  }

  function render(interpolation) {
    const { activeScene } = journey;
    const { player } = activeScene;
    const n = unit(blend(player.previousN, player.n, interpolation));
    const right = unit(tangent(blend(player.previousRight, player.right, interpolation), n));
    if (freeView) freePlanetCamera(activeScene,n,right,input.zoom);
    else planetCamera(activeScene, n, right, input.zoom);
    animatedMesh.length = animatedShadows.length = animatedGlows.length = 0;
    drawFootprints(animatedShadows, journey.footprints, activeScene.spec.id, clock.time, view.depth);
    drawLoot(activeScene, animatedMesh, animatedShadows, animatedGlows, view, clock.time, reducedMotion.matches);
    drawZulu(activeScene, animatedMesh, animatedShadows, n, right);
    drawGuide(activeScene, animatedMesh, animatedShadows, view, clock.time, reducedMotion.matches);
    drawResident(activeScene, animatedMesh, animatedShadows, view, clock.time, reducedMotion.matches);
    drawRift(activeScene, animatedMesh, animatedGlows, view, clock.time);
    if (activeScene.mycoraMotion) {
      drawMycoraMotion(animatedMesh,animatedGlows,activeScene,view,clock.time,reducedMotion.matches);
    }
    for (const light of activeScene.mycoraLights ?? []) {
      if (dot(light.n,view.depth) < .12) continue;
      const pulse = reducedMotion.matches ? .85 : .85+.15*Math.sin(clock.time*1.3+light.at[0]*.85);
      pickupGlow(animatedGlows,add(light.at,scale(view.depth,.07)),light.size*.67,light.tint,.49*pulse,view);
    }
    const ship = journey.parkedShip();
    if (ship && dot(ship, view.depth) > -.19) {
      appendShip(animatedMesh, surface(ship, activeScene), frameAt(ship), journey.shipStatus !== 'damaged', 0, journey.fueled);
      shadow(animatedShadows, ship, 2.20, 2.25, .56, [.12,-.15], activeScene);
    }
    drawBatches(activeScene);
  }

  function archiveContactShadow(mesh,x,y) {
    const ground = cavePoint(x+.05,y-.05,.018);
    const ring = glowRing.map(([a,b]) => cavePoint(ground[0]+a*.48,ground[1]+b*.35,.018));
    for (let i=0;i<ring.length;i++) {
      triangle(mesh,ground,ring[i],ring[(i+1)%ring.length],[.028,.037,.046],[.60,0,0],1);
    }
  }

  function renderArchive(interpolation) {
    const room = getArchiveRoom();
    const { player } = room;
    const x = mix(player.oldX,player.x,interpolation);
    const y = mix(player.oldY,player.y,interpolation);
    const position = cavePoint(x,y);
    const pixels = Math.min(view.width/7.42,view.height/8.25)*input.zoom;
    const cameraX = view.width*.5-x*pixels;
    const cameraY = view.height*.54 + dot(position,archiveUp)*pixels;
    setCamera(RIGHT,archiveUp,archiveDepth,pixels,cameraY,cameraX);
    animatedMesh.length = animatedShadows.length = animatedGlows.length = 0;
    for (const light of room.lights) {
      if (Math.abs(light.at[0]-x) <= 7 && Math.abs(light.at[1]-y) <= 10) {
        pickupGlow(animatedGlows,light.at,light.radius,light.tint,light.opacity,view);
      }
    }
    const online = journey.activeScene.archive.restored;
    appendModel(animatedMesh,room.terminals[Number(online)],[0,0,0],MODEL_AXES);
    if (online) {
      const light = cavePoint(archiveConsole[0],archiveConsole[1]-.36,.79);
      pickupGlow(animatedGlows,light,.73,[.61,1,.58],.49,view);
    }
    drawFootprints(animatedShadows, journey.footprints, journey.activeScene.spec.id, clock.time, view.depth, true);
    archiveContactShadow(animatedShadows,x,y);
    drawZuluSuit(animatedMesh,position,UP,RIGHT,player,foot => caveFloor(foot[0],foot[1])-foot[2]);
    drawBatches(room);
  }

  function pitchedShip(n, pitch) {
    const [right, forward] = frameAt(n);
    const c = Math.cos(pitch), s = Math.sin(pitch);
    return [right, add(scale(forward, c), scale(n, s)), sub(scale(n, c), scale(forward, s))];
  }

  function renderFlight() {
    const { from, departureSite, destination, shot, elapsed, n: landingPlayer, startZoom, arrivalZoom } = journey.flight;
    animatedMesh.length = animatedShadows.length = animatedGlows.length = 0;
    if (shot === 'cruise') {
      const p = (elapsed - DEPART_END) / (CRUISE_END - DEPART_END);
      const move = smooth(0, 1, p);
      const forward = unit([.72, .54 + .21 * p, .27 + .08 * Math.sin(p * Math.PI)]);
      const r = unit(cross(forward, UP));
      const axes = [r, forward, cross(r, forward)];
      const origin = [mix(-1.67, 1.73, move), mix(-1.02, 1.12, move), 0];
      setCamera(RIGHT, [0, 1, 0], UP, Math.min(view.width, view.height) * .147, view.height * .50);
      appendShip(animatedMesh, origin, axes, true, 1.22, false, clock.time);
      drawBatches(null);
      return;
    }

    const departure = shot === 'departure';
    const scene = departure ? from : destination;
    const site = departure ? departureSite : scene.landing;
    const p = departure ? elapsed / DEPART_END : (elapsed - CRUISE_END) / (FLIGHT_END - CRUISE_END);
    const travel = smooth(.10, .94, p);
    const settle = smooth(.08, 1, p);
    const altitude = departure ? 4.2 * travel : 3.55 * (1 - travel);
    const tilt = departure ? smooth(.24, .89, p) * .82 : (1 - smooth(.06, .88, p)) * .61;
    const thrust = departure ? smooth(.02, .34, p) : 1 - smooth(.51, .93, p);
    const a = departure ? scene.player.n : site;
    const b = departure ? site : landingPlayer;
    const n = unit(blend(a, b, settle));
    const baseRight = departure ? scene.player.right : frameAt(landingPlayer)[0];
    const right = unit(tangent(baseRight, n));
    const magnification = departure ? mix(startZoom, .85, settle) : mix(.90, arrivalZoom, settle);
    planetCamera(scene, n, right, magnification);
    const origin = add(surface(site, scene), scale(site, altitude));
    appendShip(animatedMesh, origin, pitchedShip(site, tilt), true, thrust, false, clock.time);
    drawGuide(scene, animatedMesh, animatedShadows, view, clock.time, reducedMotion.matches);
    drawResident(scene, animatedMesh, animatedShadows, view, clock.time, reducedMotion.matches);
    drawRift(scene, animatedMesh, animatedGlows, view, clock.time);
    if (scene.mycoraMotion) {
      drawMycoraMotion(animatedMesh,animatedGlows,scene,view,clock.time,reducedMotion.matches);
    }
    const shade = .54 / (1 + altitude * .6);
    shadow(animatedShadows, site, 1.52 + altitude * .10, 1.45 + altitude * .09, shade, [.12,-.15], scene);
    drawBatches(scene);
  }

  return {
    initRenderer, resize, paintCurrentSky, tunePixelBudget, render, renderArchive, renderFlight,
    setFreeView(enabled) {
      freeView = enabled;
      orbitYaw = 0;
      orbitPitch = 0;
    },
    rotateFreeView(dx,dy) {
      if (!freeView) return;
      orbitYaw -= dx * .008;
      orbitPitch = Math.max(-1.48,Math.min(1.48,orbitPitch - dy * .008));
    }
  };
}
