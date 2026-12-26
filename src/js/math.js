export const TAU = 2 * Math.PI;
export const RADIUS = 10;
export const UP = [0, 0, 1];
export const RIGHT = [1, 0, 0];
export const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const scale = (v, k) => [v[0] * k, v[1] * k, v[2] * k];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const unit = v => scale(v, 1 / (Math.hypot(...v) || 1));
export const mix = (a, b, t) => a + (b - a) * t;
export const blend = (a, b, t) => add(scale(a, 1 - t), scale(b, t));
export const tangent = (v, n) => sub(v, scale(n, dot(v, n)));
export const clamp = (v, low, high) => Math.min(high, Math.max(low, v));
export const smooth = (low, high, x) => {
  const t = clamp((x - low) / (high - low), 0, 1);
  return t * t * (3 - 2 * t);
};
export const damp = (rate, dt) => 1 - Math.exp(-rate * dt);
export const bearing = (x, y, z = RADIUS) => unit([x, y, z]);
export const distance = (a, b, radius = RADIUS) => radius * Math.hypot(...sub(a, b));
export function random(seed) {
  return () => {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
export function frameAt(n) {
  const a = unit(tangent(Math.abs(n[0]) < .89 ? RIGHT : [0, 1, 0], n));
  return [a, cross(n, a), n];
}
export function local(origin, axes, x, y, z) {
  return add(origin, add(scale(axes[0], x), add(scale(axes[1], y), scale(axes[2], z))));
}
