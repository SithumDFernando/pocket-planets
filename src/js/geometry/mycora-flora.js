import { add, blend, frameAt, local, scale, TAU, unit } from '../math.js?v=mycora-20261229b';
import { outward, pointed, triangle } from './mesh.js?v=mycora-20261229b';
import { bark, limb, lobe } from './mycora.js?v=mycora-20261229b';

export const grovePalettes = {
  bloom: { leaf: [.49,.73,.19], tips: [.92,.86,.27], light: [1,.53,.42] },
  copper: { leaf: [.63,.35,.16], tips: [1,.68,.31], light: [1,.69,.23] },
  fern: { leaf: [.17,.52,.30], tips: [.54,.78,.28], light: [.57,1,.46] },
  water: { leaf: [.14,.50,.43], tips: [.29,.82,.60], light: [.39,1,.90] },
  spore: { leaf: [.32,.26,.56], tips: [.64,.46,.84], light: [.63,.55,1] },
  petal: { leaf: [.48,.27,.40], tips: [.95,.57,.72], light: [1,.63,.81] }
};

// Folded six-section blade. Alternating edge widths give the longer leaves a serrated outline.
export function sculptedLeaf(mesh,o,axes,angle,length,width,rise,droop,tint,tip,unlit = 0) {
  const x = Math.cos(angle), y = Math.sin(angle);
  const rows = Array.from({length: 7}, (_,i) => {
    const t = i/6;
    const arch = Math.sin(t*Math.PI);
    const spine = rise*arch - droop*t*t;
    const reach = arch*(i%2 ? .83 : 1)*width;
    return [-1,0,1].map(side => local(o,axes,
      length*(x*t-y*reach*side),length*(y*t+x*reach*side),length*(spine-Math.abs(side)*arch*.095)));
  });
  for (let i=1; i<rows.length; i++) {
    const [a,b,c] = rows[i-1], [d,e,f] = rows[i];
    const outer = blend(tint,tip,i/6*.87);
    for (const [u,v,w,color] of [
      [a,d,e,outer],[a,e,b,scale(outer,.89)],[b,e,c,scale(outer,.73)],[c,e,f,scale(outer,.83)]
    ]) {
      triangle(mesh,u,v,w,color,1,unlit);
      triangle(mesh,u,w,v,scale(color,.72),1,unlit);
    }
  }
}

export function rosette(mesh,o,axes,size,variant,palette) {
  for (let i=0; i<7; i++) {
    const a = TAU*i/7+variant*.77;
    const long = size*(.78+.23*Math.sin(i*4.7+variant));
    sculptedLeaf(mesh,o,axes,a,long,.19,.26+.13*Math.cos(i*2),-.22,palette.leaf,palette.tips,.10);
  }
  for (let i=0; i<3; i++) {
    const a = TAU*i/3+variant*.4;
    sculptedLeaf(mesh,o,axes,a,size*.60,.23,.31,-.64,palette.tips,palette.light,.22);
  }
}

// Split stems hold translucent-looking flowers with brighter unlit ribs.
export function lanternPlant(mesh,o,axes,size,variant,palette) {
  const buds = [];
  for (let i=0; i<3; i++) {
    const a = i*TAU/3+variant*.9;
    const p = (reach,z) => local(o,axes,Math.cos(a)*reach*size,Math.sin(a)*reach*size,z*size);
    const height = 1.15+.38*Math.sin(i*2.2+variant);
    const neck = p(.32,height), top = p(.48,height+.15);
    limb(mesh,[p(0,-.06),p(.12,height*.44),neck,top],[.061,.041,.035,.022].map(r=>r*size),palette.leaf,5);
    const flowerAxes = frameAt(unit(add(axes[2],scale(unit(add(scale(axes[0],Math.cos(a)),scale(axes[1],Math.sin(a)))),.55))));
    for (let j=0; j<5; j++) {
      sculptedLeaf(mesh,top,flowerAxes,j*TAU/5+a*.15,.43*size,.25,.24,.12,palette.tips,palette.light,.62);
    }
    pointed(mesh,top,flowerAxes,.12*size,-.08*size,.26*size,palette.light,.94,7);
    buds.push(top);
  }
  return buds;
}

export function groveTree(mesh,o,axes,size,variant,form,palette) {
  const p = (x,y,z) => local(o,axes,x*size,y*size,z*size);
  const twist = variant*.71;
  const wood = blend(bark,palette.leaf,.18);
  const stem = p(.25,-.08,.93);
  const crown = p(form === 'fan' ? .65 : -.12,.05,1.51);
  const trunk = [p(0,0,-.13),p(-.14,.09,.37),p(.07,-.09,.69),stem,crown];
  limb(mesh,trunk,[.23,.20,.14,.11,.056].map(r=>r*size),wood,8);
  if (form === 'twist') {
    const braid = Array.from({length: 10}, (_,i) => {
      const t = i/9, a = twist+t*TAU*1.06;
      return p(Math.cos(a)*(.27-t*.14)+.12*Math.sin(t*4),Math.sin(a)*(.27-t*.14),t*1.4-.03);
    });
    limb(mesh,braid,braid.map((_,i)=>size*(.122-.009*i)),blend(wood,palette.tips,.18),7);
  }
  for (let i=0; i<5; i++) {
    const angle = twist+TAU*i/5;
    const [x,y] = [Math.cos(angle),Math.sin(angle)];
    const z = (form === 'bell' ? 1.32 : 1.47)+.19*Math.sin(i*2.2+twist);
    const end = p(x*.76+(form === 'fan' ? .48 : 0),y*.60,z);
    limb(mesh,[stem,p(x*.35,y*.28,z*.79),end],[.10,.077,.031].map(r=>r*size),wood,6);
    if (form === 'bell') {
      lobe(mesh,end,axes,size*.59,size*.48,size*.23,palette.tips,i*.27,.14,10);
      lobe(mesh,local(end,axes,0,0,-size*.14),axes,size*.42,size*.36,size*.071,palette.light,i*.3,.73,8);
      for (let j=0; j<3; j++) {
        const a = j*TAU/3+i*.17;
        const lip = local(end,axes,Math.cos(a)*size*.38,Math.sin(a)*size*.31,-size*.12);
        const tip = local(lip,axes,.07*size,0,-(.22+.11*j)*size);
        limb(mesh,[lip,tip],[.023*size,.012*size],palette.tips,4);
        pointed(mesh,tip,axes,.036*size,-.091*size,.045*size,palette.light,.83,5);
      }
    } else {
      lobe(mesh,end,axes,size*.50,size*.43,size*.27,blend(palette.leaf,palette.tips,.24+i*.10),i+.3,0,7);
      for (let j=0; j<3; j++) {
        sculptedLeaf(mesh,end,axes,angle+(j-1)*.7,size*(.60+.15*(j%2)),.23,.12,.26,
          palette.leaf,palette.tips,.04);
      }
    }
  }
  lobe(mesh,crown,axes,.55*size,.49*size,.36*size,palette.tips,twist,.08,9);
}
