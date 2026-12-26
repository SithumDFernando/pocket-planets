import { blend, dot, frameAt, local, scale, smooth, tangent, TAU, unit } from '../math.js';

const definitions = [
  { kind: 'lake', at: [0,-32,22], width: 12, length: 8, color: [.89,.76,.49] },
  { kind: 'orchard', at: [-30,-12,10], width: 13, length: 10, color: [.65,.76,.29] },
  { kind: 'fields', at: [32,-8,9], width: 12, length: 11, color: [.68,.77,.34] },
  { kind: 'woods', at: [0,32,8], width: 16, length: 11, color: [.30,.57,.32] },
  { kind: 'ridge', at: [-30,12,-24], width: 15, length: 11, color: [.60,.64,.45] },
  { kind: 'flowers', at: [21,23,-22], width: 14, length: 11, color: [.72,.64,.43] },
  { kind: 'lake', at: [4,-4,-34], width: 13, length: 9, color: [.89,.76,.49] },
  { kind: 'hamlet', at: [14,-30,-17], width: 13, length: 10, color: [.55,.73,.37] }
];

export const lumoraRegions = definitions.map(region => {
  const n = unit(region.at);
  const axes = frameAt(n);
  return { ...region, n, axes };
});

export function regionRay(region, x, y) {
  return unit(local(scale(region.n,32),region.axes,x,y,0));
}

export function regionProfile(n, region) {
  if (dot(n,region.n) < .86) return null;
  const x = dot(n,region.axes[0])*32;
  const y = dot(n,region.axes[1])*32;
  const u = x/region.width;
  const v = y/region.length;
  const inlet = region.kind === 'lake' ? .13*Math.sin(4*u+1.7*v) + .06*Math.cos(6*v-2*u) : 0;
  const shape = Math.hypot(u,v)/(1+inlet);
  return shape < 1.14 ? {x,y,shape} : null;
}

export function regionalHeight(n, height) {
  for (const region of lumoraRegions) {
    const profile = regionProfile(n,region);
    if (!profile) continue;
    const { x,y,shape } = profile;
    const edge = 1 - smooth(.70,1.14,shape);
    switch (region.kind) {
      case 'lake': {
        const shore = smooth(.64,.88,shape);
        const floor = -.84 + 1.24*shore;
        height += (floor-height)*edge;
        break;
      }
      case 'ridge':
        height += 3.4*(1-smooth(.13,1.03,shape)) + .47*Math.cos(x*.5)*edge;
        break;
      case 'fields':
        height += (.44 + .36*Math.tanh(1.25*y/region.length))*edge;
        break;
      default:
        height += .32*edge;
    }
  }
  return height;
}

export function regionalColor(n, color) {
  for (const region of lumoraRegions) {
    const profile = regionProfile(n,region);
    if (!profile) continue;
    const { x,y,shape } = profile;
    const edge = 1 - smooth(.58,1.1,shape);
    let tint = region.color;
    if (region.kind === 'lake') {
      color = blend(color,tint,smooth(.58,.76,shape)*(1-smooth(.90,1.08,shape))*.94);
      continue;
    }
    if (region.kind === 'ridge') {
      tint = blend([.53,.57,.43],[.66,.64,.56],.5+.5*Math.sin(x*.6+y*.3));
    }
    if (region.kind === 'flowers') {
      tint = blend([.49,.66,.32],[.77,.47,.66],smooth(-.35,.6,Math.sin(x*.85+y*.29)));
    }
    color = blend(color,tint,edge*.84);
  }
  return color;
}

// The routes meet a path around each district, leaving the landscape in its center intact.
export function regionalRoutes(homeGates) {
  const entries = lumoraRegions.map(() => []);
  function gate(index, target) {
    const region = lumoraRegions[index];
    const forward = unit(tangent(target,region.n));
    const angle = Math.atan2(dot(forward,region.axes[1]),dot(forward,region.axes[0]));
    entries[index].push(angle);
    return ringPoint(region,angle);
  }
  function ringPoint(region, angle) {
    const curve = 1 + .085*Math.sin(3*angle+.4) + .045*Math.cos(5*angle);
    return regionRay(region,curve*Math.cos(angle)*(region.width+1.25),
      curve*Math.sin(angle)*(region.length+1.25));
  }
  const routes = [[0,1],[0,2],[0,7],[1,3],[1,4],[2,3],[2,5],[2,7],[3,4],[3,5],[4,6],[5,6],[6,7]]
    .map(([a,b]) => [gate(a,lumoraRegions[b].n),gate(b,lumoraRegions[a].n)]);
  for (const [index, at] of homeGates) routes.push([at,gate(index,unit(at))]);
  for (const [index, region] of lumoraRegions.entries()) {
    const angles = entries[index].concat(Array.from({length:16},(_,i) => i*TAU/16))
      .map(angle => (angle+TAU)%TAU).sort((a,b) => a-b)
      .filter((angle,i,all) => !i || angle-all[i-1] > .00001);
    routes.push(angles.concat(angles[0]).map(angle => ringPoint(region,angle)));
  }
  const connectors = definitions.length;
  return routes.map((route,index) => {
    if (index >= routes.length-connectors) return route;
    const [a,b] = route;
    const mid = unit(blend(unit(a),unit(b),.5));
    const [right,forward] = frameAt(mid);
    const bend = index%2 ? 2.7 : -2.4;
    return [a,unit(local(scale(mid,32),[right,forward,mid],bend,.8,0)),b];
  });
}
