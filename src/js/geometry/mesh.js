import { blend, cross, dot, local, RIGHT, sub, tangent, TAU, unit, UP } from '../math.js?v=mycora-20261229b';

export const COMPONENTS = 11;

// Static scenery can grow into typed chunks instead of keeping a large boxed
// number array while it builds. Each push appends one complete packed vertex.
export function staticMeshBuilder() {
  const chunkLength = COMPONENTS * 16384;
  const chunks = [];
  let chunk = null;
  let cursor = chunkLength;
  return {
    push(...vertex) {
      if (cursor === chunkLength) {
        chunk = new Float32Array(chunkLength);
        chunks.push(chunk);
        cursor = 0;
      }
      chunk.set(vertex,cursor);
      cursor += COMPONENTS;
    },
    finish() {
      if (!chunks.length) return new Float32Array(0);
      const tail = chunks.pop().subarray(0,cursor);
      const mesh = new Float32Array(chunks.length*chunkLength+tail.length);
      for (const [i,part] of chunks.entries()) mesh.set(part,i*chunkLength);
      mesh.set(tail,chunks.length*chunkLength);
      return mesh;
    }
  };
}

export function triangle(mesh, a, b, c, color, alpha = 1, unlit = 0) {
  const normal = unit(cross(sub(b, a), sub(c, a)));
  for (const [i, v] of [a, b, c].entries()) {
    mesh.push(...v, ...normal, ...(Array.isArray(color[0]) ? color[i] : color), Array.isArray(alpha) ? alpha[i] : alpha, unlit);
  }
}
export function outward(mesh, a, b, c, origin, color, alpha, unlit) {
  if (dot(cross(sub(b, a), sub(c, a)), sub(a, origin)) < 0) {
    triangle(mesh, a, c, b, Array.isArray(color[0]) ? [color[0], color[2], color[1]] : color, Array.isArray(alpha) ? [alpha[0], alpha[2], alpha[1]] : alpha, unlit);
  } else {
    triangle(mesh, a, b, c, color, alpha, unlit);
  }
}
export const cream = [0.95, 0.86, 0.67];
export const amber = [0.93, 0.57, 0.24];
export const navy = [0.12, 0.23, 0.28];
export const mint = [0.53, 1.0, 0.87];
export function hull(mesh, origin, axes, points, polygons, color, unlit = 0) {
  const vertices = points.map(p => local(origin, axes, ...p));
  for (const indices of polygons) {
    for (let i = 1; i < indices.length - 1; i++) {
      outward(mesh, vertices[indices[0]], vertices[indices[i]], vertices[indices[i + 1]], origin, color, 1, unlit);
    }
  }
}
export function box(mesh, origin, axes, x, y, z, width, length, height, color, unlit = 0) {
  const points = [];
  for (const k of [-1, 1]) {
    for (const [i, j] of [[-1,-1],[1,-1],[1,1],[-1,1]]) {
      points.push([i * width / 2, j * length / 2, k * height / 2]);
    }
  }
  hull(mesh, local(origin, axes, x, y, z), axes, points,
    [[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]], color, unlit);
}
export function bevel(mesh, origin, axes, dims, color, unlit = 0) {
  const [width, length, height] = dims;
  const rim = [[-.64,-1],[.64,-1],[1,-.64],[1,.64],[.64,1],[-.64,1],[-1,.64],[-1,-.64]];
  const points = [[-.5,.72],[-.29,1],[.29,1],[.5,.72]].flatMap(([z,s]) =>
    rim.map(([x,y]) => [x * width * .5 * s, y * length * .5 * s, z * height]));
  const polygons = [rim.map((_, i) => i), rim.map((_, i) => i + 24)];
  for (let ring = 0; ring < 3; ring++) {
    for (let i = 0; i < 8; i++) {
      const a = ring * 8 + i;
      const b = ring * 8 + (i + 1) % 8;
      polygons.push([a, b, b + 8, a + 8]);
    }
  }
  hull(mesh, origin, axes, points, polygons, color, unlit);
}
export function lens(mesh, origin, axes, width, depth, height, color, unlit = 0) {
  // Beveled front shell in X/Z with a gently domed face.
  const [a, b] = [width / 2, height / 2];
  const rim = [[-a*.65,-b],[a*.65,-b],[a,-b*.58],[a,b*.58],
               [a*.65,b],[-a*.65,b],[-a,b*.58],[-a,-b*.58]];
  const points = rim.map(([x,z]) => [x, -depth * .35, z])
    .concat(rim.map(([x,z]) => [x * .86, depth * .5, z * .83]));
  hull(mesh, origin, axes, points, [
    rim.map((_, i) => i), rim.map((_, i) => i + 8),
    ...rim.map((_, i) => [i, (i + 1) % 8, (i + 1) % 8 + 8, i + 8])
  ], color, unlit);
}

export function tier(mesh, origin, axes, low, high, base, top, sides, color, tilt = 0) {
  const middle = (low + high) / 2;
  const positions = [];
  for (const [z, radius, offset] of [[low, base, -tilt / 2], [high, top, tilt / 2]]) {
    for (let j = 0; j < sides; j++) {
      const angle = j * TAU / sides;
      positions.push([Math.cos(angle) * radius + offset, Math.sin(angle) * radius, z - middle]);
    }
  }
  const ring = Array.from({ length: sides }, (_, i) => i);
  hull(mesh, local(origin, axes, tilt / 2, 0, middle), axes, positions,
    [ring, ring.map(i => i + sides), ...ring.map(i => {
      const next = (i + 1) % sides;
      return [i, next, next + sides, i + sides];
    })], color);
}

export function beam(mesh, start, end, width, tint, unlit = 0) {
  const delta = sub(end,start);
  const up = unit(delta);
  const right = unit(tangent(Math.abs(up[0]) < .85 ? RIGHT : [0,1,0], up));
  box(mesh, blend(start,end,.5), [right,cross(up,right),up],
    0, 0, 0, width, width, Math.hypot(...delta) + width * .32, tint, unlit);
}

export const MODEL_AXES = [RIGHT, [0,1,0], UP];

export function pointed(mesh, origin, axes, width, bottom, top, tint, unlit = .40, sides = 5, lean = 0) {
  const points = [[lean,0,top],[0,0,bottom]];
  const faces = [];
  for (let i=0; i<sides; i++) {
    const angle = i * TAU / sides;
    points.push([width*Math.cos(angle), width*Math.sin(angle), 0]);
    faces.push([0,i+2,(i+1)%sides+2],[1,(i+1)%sides+2,i+2]);
  }
  hull(mesh,origin,axes,points,faces,tint,unlit);
}
