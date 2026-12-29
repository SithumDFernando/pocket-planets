import { add, blend, cross, frameAt, local, scale, sub, TAU, unit } from '../math.js?v=mycora-20261229a';
import { outward, pointed, triangle } from './mesh.js?v=mycora-20261229a';

export const bark = [.39,.24,.15];
export const leafTints = [[.38,.61,.21],[.60,.76,.26],[.18,.49,.29],[.31,.64,.34]];
export const petalTints = [[1,.40,.62],[1,.64,.29],[.76,.51,1],[1,.88,.59],[.51,.80,.99]];
export const capTints = [[.60,.25,.82],[.33,.39,.91],[.80,.34,.78],[.24,.68,.81]];
export const stone = [.45,.49,.50];
const gold = [1,.77,.28];

const ring = (sides, rotate = 0) => Array.from({length: sides}, (_, i) => {
  const a = (i+rotate)*TAU/sides;
  return [Math.cos(a),Math.sin(a)];
});

// A continuous faceted taper shared by branches, stems, roots and arch ribs.
export function limb(mesh, points, radii, tint, sides = 5, unlit = 0) {
  const outline = ring(sides,.2);
  const frames = points.map((point,i) => {
    const axis = unit(sub(points[Math.min(points.length-1,i+1)], points[Math.max(0,i-1)]));
    return frameAt(axis);
  });
  const rows = points.map((point,i) => outline.map(([x,y]) =>
    local(point,frames[i],x*radii[i],y*radii[i],0)));
  for (let i=1; i<rows.length; i++) {
    const center = blend(points[i-1],points[i],.5);
    for (let j=0; j<sides; j++) {
      const k = (j+1)%sides;
      const color = scale(tint,[.85,.96,1.13,1.03,.91,1.05,1.09][j%sides]);
      outward(mesh,rows[i-1][j],rows[i-1][k],rows[i][k],center,color,1,unlit);
      outward(mesh,rows[i-1][j],rows[i][k],rows[i][j],center,color,1,unlit);
    }
  }
}

export function lobe(mesh, o, axes, w, l, h, tint, twist = 0, unlit = 0, sides = 7) {
  const shape = ring(sides,twist);
  const levels = [[-.68,.62],[-.13,1],[.52,.81],[.92,.24]].map(([z,r],band) =>
    shape.map(([x,y],i) => {
      const ripple = 1+.12*Math.sin(i*3.7 + band*.84 + twist);
      return local(o,axes,w*x*r*ripple+h*.17*z,l*y*r*ripple,h*(z+.10*Math.cos(i*4.3)));
    }));
  const bottom = local(o,axes,0,0,-.79*h), tip = local(o,axes,.18*h,0,.99*h);
  for (let i=0; i<sides; i++) {
    const j = (i+1)%sides;
    outward(mesh,bottom,levels[0][i],levels[0][j],o,scale(tint,.66),1,unlit);
    for (let k=0; k<levels.length-1; k++) {
      const tone = scale(tint,[.78,.94,1.08][k]*(i%2 ? .93 : 1.04));
      outward(mesh,levels[k][i],levels[k][j],levels[k+1][j],o,tone,1,unlit);
      outward(mesh,levels[k][i],levels[k+1][j],levels[k+1][i],o,scale(tone,.94),1,unlit);
    }
    outward(mesh,levels[3][i],levels[3][j],tip,o,scale(tint,1.08),1,unlit);
  }
}

function blade(mesh, o, axes, angle, length, width, rise, tint, unlit = 0, droop = .24) {
  const [x,y] = [Math.cos(angle),Math.sin(angle)];
  const p = (r,w,h) => local(o,axes,length*(x*r-y*w),length*(y*r+x*w),length*h);
  const a = p(0,0,0), c = p(.48,0,rise), e = p(1,0,rise-droop);
  const b = p(.53,-width,rise*.70), d = p(.53,width,rise*.72);
  for (const [u,v,w,color] of [[a,b,c,tint],[b,e,c,tint],[a,c,d,scale(tint,.81)],[c,e,d,scale(tint,.91)]]) {
    triangle(mesh,u,v,w,color,1,unlit);
    triangle(mesh,u,w,v,scale(color,.84),1,unlit);
  }
}

export function leaves(mesh, o, axes, size, variant) {
  const count = variant%3 === 0 ? 6 : 5;
  for (let i=0; i<count; i++) {
    const reach = size*(.55 + .37*Math.sin(1.6+i*2.3)**2);
    blade(mesh,o,axes,i*TAU/count+variant*.63,reach,.22,.43+.16*Math.cos(i*2.2),
      leafTints[(variant+i%2)%leafTints.length]);
  }
}

export function fern(mesh, o, axes, size, variant) {
  for (let i=0; i<5; i++) {
    const a = i*TAU/5+variant;
    const [x,y] = [Math.cos(a),Math.sin(a)];
    const color = leafTints[(variant+i%2)%leafTints.length];
    for (let row=1; row<=3; row++) {
      const reach = row*.21;
      const base = local(o,axes,x*reach*size,y*reach*size,size*Math.sin(reach*2.6)*.43);
      for (const side of [-1,1]) {
        blade(mesh,base,axes,a+side*.83,size*(.40-row*.058),.23,.25,color,0,.12);
      }
    }
    blade(mesh,local(o,axes,x*size*.65,y*size*.65,size*.43),axes,a,.28*size,.17,.12,color);
  }
}

export function blossom(mesh, o, axes, size, variant, stem = true) {
  const tint = petalTints[variant%petalTints.length];
  const top = stem ? local(o,axes,size*.20,0,size*1.16) : o;
  if (stem) {
    limb(mesh,[local(o,axes,0,0,-.08),local(o,axes,size*.06,0,size*.53),top],
      [size*.085,size*.063,size*.040],leafTints[2],5);
    leaves(mesh,o,axes,size*.79,variant);
  }
  const count = 5 + variant%2;
  for (let i=0; i<count; i++) {
    const a = i*TAU/count+variant*.83;
    blade(mesh,top,axes,a,size*(.69+.11*Math.sin(i*2.9)),.31,.29,tint,.16,-.04);
  }
  pointed(mesh,local(top,axes,0,0,.058*size),axes,.17*size,-.064*size,.105*size,gold,.57,7);
}

export function mushroom(mesh, o, axes, size, variant, customTint) {
  const tint = customTint ?? capTints[variant%capTints.length];
  const gill = customTint ? [1,.69,.77] : [[.45,.97,1],[.55,.85,1],[.92,.49,1],[.32,1,.91]][variant%4];
  const height = size*(.97 + .33*(variant%3));
  const at = (x,y,z) => local(o,axes,size*x,size*y,z);
  const neck = at(.16,.08,height);
  limb(mesh,[at(-.05,0,-.10),at(-.05,.04,height*.46),neck],
    [size*.17,size*.146,size*.107],blend(tint,[.77,.74,.82],.67),6);
  const sides = 10;
  const capRadius = size*(.77 + .11*(variant%2));
  const capHeight = size*[.44,.26,.61][variant%3];
  const [a,b,c] = [[1,0],[.78,.63],[.31,1]].map(([r,z]) =>
    ring(sides,variant*.35).map(([x,y]) => local(neck,axes,x*capRadius*r,y*capRadius*r,
      capHeight*z + size*(x*.155+y*.063)*r)));
  const peak = local(neck,axes,size*.06,0,capHeight*1.08);
  for (let i=0; i<sides; i++) {
    const j = (i+1)%sides;
    triangle(mesh,neck,a[j],a[i],scale(gill,i%2 ? .71 : 1),1,.71);
    outward(mesh,a[i],a[j],b[j],neck,scale(tint,i%2 ? .84 : .94),1,.20);
    outward(mesh,a[i],b[j],b[i],neck,tint,1,.20);
    outward(mesh,b[i],b[j],c[j],neck,scale(tint,1.13),1,.28);
    outward(mesh,b[i],c[j],c[i],neck,tint,1,.22);
    outward(mesh,c[i],c[j],peak,neck,scale(tint,1.05),1,.22);
    if (i%3 === 0 && size > .52) {
      const center = blend(blend(b[i],c[j],.45),c[i],.26);
      const spot = [b[i],c[j],c[i]].map(p => add(blend(center,p,.24),scale(axes[2],.009)));
      outward(mesh,...spot,neck,blend(gill,tint,.22),1,.71);
    }
  }
}

export function treeCrown(mesh, o, axes, size, variant, ancient, compact) {
  const palette = ancient ? [[.87,.34,.58],[1,.59,.70],[.79,.46,.86]]
    : [[.27,.51,.22],[.51,.68,.22],[.68,.76,.30],[.29,.58,.34]];
  const tint = i => palette[(i+variant)%palette.length];
  for (let i=0; i<5; i++) {
    const angle = TAU*i/5+variant*.77;
    const [x,y] = [Math.cos(angle),Math.sin(angle)];
    const shoulder = local(o,axes,size*x*.30,size*y*.24,size*(.98 + .11*Math.sin(i*2.1)));
    const end = local(o,axes,size*x*.70,size*y*.57,size*(1.37 + .15*Math.cos(i*2.1)));
    limb(mesh,[local(o,axes,0,0,size*.61),shoulder,end],[size*.16,size*.105,size*.044],bark,5);
    lobe(mesh,end,axes,size*(.56+.08*Math.cos(i)),size*.47,size*.30,tint(i),i+.3,ancient ? .10 : 0);
    if (!compact) {
      lobe(mesh,local(end,axes,x*.24*size,y*.18*size,.07*size),axes,size*.35,size*.30,size*.19,
        tint(i+1),i+.64);
    }
  }
  lobe(mesh,local(o,axes,-.12*size,.15*size,1.62*size),axes,.57*size,.51*size,.40*size,
    tint(1),variant+.2,ancient ? .10 : 0);
}
