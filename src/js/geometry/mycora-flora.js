import { add, blend, frameAt, local, scale, TAU, unit } from '../math.js?v=mycora-20261229b';
import { outward, pointed, triangle } from './mesh.js?v=mycora-20261229b';
import { bark, leaves, limb, lobe } from './mycora.js?v=mycora-20261229e';

export const grovePalettes = {
  bloom: { leaf: [.49,.73,.19], tips: [.92,.86,.27], light: [1,.53,.42] },
  copper: { leaf: [.63,.35,.16], tips: [1,.68,.31], light: [1,.69,.23] },
  fern: { leaf: [.17,.52,.30], tips: [.54,.78,.28], light: [.57,1,.46] },
  water: { leaf: [.14,.50,.43], tips: [.29,.82,.60], light: [.39,1,.90] },
  spore: { leaf: [.32,.26,.56], tips: [.64,.46,.84], light: [.63,.55,1] },
  heart: { leaf: [.75,.28,.52], tips: [1,.66,.79], light: [1,.42,.62] },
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
  const heart = form === 'heart';
  const wood = blend(bark,palette.leaf,heart ? .10 : .18);
  const stem = p(.25,-.08,.93);
  const crown = p(form === 'fan' ? .65 : -.12,.05,1.51);
  const trunk = [p(0,0,-.13),p(-.14,.09,.37),p(.07,-.09,.69),stem,crown];
  limb(mesh,trunk,[.23,.20,.14,.11,.056].map(r=>r*size),wood,8);
  if (form === 'twist' || heart) {
    const braid = Array.from({length: 10}, (_,i) => {
      const t = i/9, a = twist+t*TAU*1.06;
      return p(Math.cos(a)*(.27-t*.14)+.12*Math.sin(t*4),Math.sin(a)*(.27-t*.14),t*1.4-.03);
    });
    limb(mesh,braid,braid.map((_,i)=>size*(.122-.009*i)),blend(wood,palette.tips,.18),7);
  }
  // Two forks above each exposed scaffold limb keep the underside open.
  function fork(base, angle, length, rise, radius, depth, index) {
    const tip = local(base,axes,Math.cos(angle)*length,Math.sin(angle)*length,rise);
    limb(mesh,[base,tip],[radius,radius*.49],wood,depth ? 6 : 5);
    if (depth) {
      for (const turn of [-.62,.53]) {
        fork(tip,angle+turn,length*.70,rise*.72,radius*.52,depth-1,index+turn);
      }
      return;
    }
    const tint = blend(palette.leaf,palette.tips,.49+.28*Math.sin(index+twist));
    if (form === 'bell') {
      lobe(mesh,tip,axes,size*.27,size*.23,size*.16,tint,index,.18,7);
      const bell = local(tip,axes,0,0,-size*.21);
      limb(mesh,[tip,bell],[size*.021,.012],wood,4);
      pointed(mesh,bell,axes,.088*size,-.19*size,.027*size,palette.light,.71,6);
    } else if (form === 'fan') {
      leaves(mesh,tip,axes,size*.43,Math.abs(Math.round(index)));
      sculptedLeaf(mesh,tip,axes,angle,size*.65,.26,.16,.30,tint,palette.tips,.06);
    } else {
      const crownTip = local(tip,axes,0,0,size*.09);
      lobe(mesh,crownTip,axes,size*(heart ? .51 : .43),size*(heart ? .44 : .34),size*(heart ? .28 : .21),tint,index,heart ? .33 : 0,7);
      if (heart || Math.sin(index*4+twist) > .3) {
        const upper = local(crownTip,axes,-size*.10,size*.07,size*.22);
        lobe(mesh,upper,axes,size*.26,size*.22,size*.15,blend(tint,palette.tips,.34),index+.4,heart ? .42 : 0,6);
      }
    }
  }
  const count = form === 'fan' ? 4 : heart ? 6 : 5;
  for (let i=0; i<count; i++) {
    const angle = twist+TAU*i/count;
    const spread = form === 'fan' ? .55+.17*Math.cos(angle-twist) : .54;
    const base = i%2 ? stem : crown;
    fork(base,angle,size*spread,size*(.23+.11*Math.sin(i*2.8+twist)),size*.093,1,i);
  }
}

export function trapPlant(mesh,o,axes,size,variant,pitcher) {
  const leaf = pitcher ? [.22,.53,.25] : [.38,.63,.21];
  const rim = pitcher ? [1,.57,.29] : [.96,.37,.48];
  const throat = [.40,.13,.24];
  for (let i=0; i<3; i++) {
    const angle = variant*.73+i*TAU/3;
    const p = (r,w,z) => local(o,axes,size*(r*Math.cos(angle)-w*Math.sin(angle)),
      size*(r*Math.sin(angle)+w*Math.cos(angle)),size*z);
    sculptedLeaf(mesh,o,axes,angle+.34,size*.61,.23,.22,-.10,leaf,[.71,.76,.30]);
    if (pitcher) {
      const cup = p(.36,0,.62+i*.14);
      const neck = local(cup,axes,0,0,size*.18);
      limb(mesh,[o,p(.21,0,.32),cup],[.047,.034,.023].map(r=>r*size),leaf,5);
      lobe(mesh,cup,axes,size*.17,size*.15,size*.28,leaf,i,.10,7);
      for (let j=0; j<8; j++) {
        const lip = a => local(neck,axes,Math.cos(a)*size*.16,Math.sin(a)*size*.14,0);
        const a = lip(j*TAU/8), b = lip((j+1)*TAU/8);
        outward(mesh,a,b,neck,[0,0,0],throat,1,.24);
        limb(mesh,[a,b],[.022*size,.022*size],rim,4,.32);
      }
      sculptedLeaf(mesh,neck,axes,angle+.8,size*.33,.35,.50,-.54,rim,[1,.79,.39],.25);
    } else {
      const hinge = p(.34,0,.32);
      limb(mesh,[o,p(.18,0,.19),hinge],[.052,.040,.024].map(r=>r*size),leaf,5);
      for (const side of [-1,1]) {
        const edge = [p(.30,side*.13,.38),p(.55,side*.24,.49),p(.80,side*.10,.42)];
        outward(mesh,hinge,edge[0],edge[1],[0,0,0],throat,1,.24);
        outward(mesh,hinge,edge[1],edge[2],[0,0,0],rim,1,.34);
        limb(mesh,edge,[.029,.038,.02].map(r=>r*size),leaf,5);
        for (const [j,tooth] of edge.entries()) {
          pointed(mesh,tooth,axes,size*.043,-.012,size*(.10+.018*j),[1,.85,.55],.32,4);
        }
      }
    }
  }
}
