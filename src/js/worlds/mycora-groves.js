import { mycoraDirection } from './mycora-layout.js?v=mycora-20261229b';

// Woodland stands occupy interstitial land on both hemispheres. Each has a lead silhouette
// and smaller, irregularly spaced trees and plants, with passages between stands.
export const groveSites = [
  [18,8,'fan','bloom',3.15],[25,-8,'fan','copper',2.96],[-10,-20,'fan','bloom',2.75],
  [-26,51,'twist','fern',3.25],[-55,43,'twist','fern',3.42],[-69,18,'twist','fern',3.15],
  [-44,-3,'fan','bloom',2.76],[-87,-8,'twist','fern',3.06],[-104,49,'fan','petal',2.95],
  [-131,31,'twist','petal',3.05],[-149,50,'fan','petal',2.84],[-165,-5,'twist','fern',3.21],
  [164,24,'twist','copper',2.97],[145,-35,'fan','fern',2.83],[176,-39,'bell','water',2.95],
  [102,-29,'fan','water',3.04],[125,46,'fan','water',2.87],[93,39,'bell','water',3.14],
  [53,46,'fan','fern',3.07],[31,65,'twist','bloom',2.86],[58,0,'bell','water',3.12],
  [55,-41,'fan','water',3.03],[94,-60,'bell','water',3.04],[24,-61,'fan','copper',3.08],
  [-38,-58,'bell','spore',3.12],[-64,-40,'bell','spore',3.26],[-98,-55,'bell','spore',3.39],
  [-116,-24,'bell','spore',3.12],[-135,-42,'bell','spore',3.28],[-148,-63,'bell','spore',2.94]
].map(([lon,lat,form,palette,size]) => ({ n: mycoraDirection(lon,lat),form,palette,size }));
