// SPDX-License-Identifier: MIT
// Mirrorwick Atelier — scenes 1–4. Each painter draws the whole plate from
// scratch; `alt` (the right-hand picture) flips exactly the ten details
// listed in `diffs`, at the coordinates the click-tester uses.

import { W, H, TAU, rng, grad, rgrad, rr, circ, ell, poly, fill, stroke, line, curve,
         shadow, glow, text, plate, stars, cloud, bird, lantern, tree, cat, person,
         awning, crate, windowLit, bunting, flower, sprig } from './paint.js';

/* ------------------------------------------------------------------ */
/* 1 · Dawn Market Square                                              */
/* ------------------------------------------------------------------ */
function drawMarket(g, alt) {
  g.fillStyle = grad(g, 0, 0, 0, H, [[0, '#7fb2e0'], [0.42, '#f6c98b'], [0.66, '#f9e3b8'], [1, '#e8c39a']]);
  g.fillRect(0, 0, W, H);
  // sun (diff: sun)
  const sunR = alt ? 21 : 30;
  glow(g, 76, 66, 92, 'rgba(255,214,120,0.75)');
  circ(g, 76, 66, sunR); fill(g, rgrad(g, 66, 56, 4, 34, [[0, '#fff6d8'], [0.7, '#ffd97a'], [1, '#ffab4a']]));
  cloud(g, 168, 52, 0.85, '#fff3e0', 0.92); cloud(g, 452, 44, 1.0, '#ffeedd', 0.9);
  cloud(g, 352, 84, 0.62, '#fff8ec', 0.8);
  bird(g, 214, 96, 0.9, '#4a5a7a'); bird(g, 246, 82, 0.7, '#4a5a7a'); bird(g, 478, 108, 0.8, '#4a5a7a');

  // rooftops behind
  const roofs = [[-10, 168, 120, '#b5654a'], [96, 182, 104, '#9a5a68'], [392, 176, 110, '#a86448'], [486, 160, 96, '#8f5a72']];
  for (const [x, y, w, c] of roofs) {
    g.fillStyle = grad(g, x, y, x, 268, [[0, '#f2ddba'], [1, '#d9b98c']]); g.fillRect(x, y, w, 268 - y);
    poly(g, [[x - 8, y], [x + w / 2, y - 42], [x + w + 8, y]]); fill(g, c);
    for (let i = 0; i < 4; i++) windowLit(g, x + 14 + i * (w - 24) / 3 - 7, y + 26, 15, 22, i % 2 === 0, '#6b4a34');
    g.fillStyle = 'rgba(120,80,50,0.5)'; g.fillRect(x + w - 26, y - 34, 13, 30);
  }
  // clock tower
  g.fillStyle = grad(g, 246, 0, 314, 0, [[0, '#e8cf9f'], [0.5, '#f7e7c2'], [1, '#cfa878']]);
  g.fillRect(248, 108, 64, 162);
  poly(g, [[240, 110], [280, 48], [320, 110]]); fill(g, grad(g, 240, 48, 320, 110, [[0, '#3f6b7a'], [1, '#274b58']]));
  line(g, 280, 48, 280, 30, '#274b58', 4); circ(g, 280, 27, 5); fill(g, '#e8b64c');
  // clock face (diff: clock — hands move from 7:05 to 9:40)
  circ(g, 280, 146, 27); fill(g, '#fff8e6'); stroke(g, '#6b4a34', 4);
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * TAU;
    line(g, 280 + Math.sin(a) * 21, 146 - Math.cos(a) * 21, 280 + Math.sin(a) * 24, 146 - Math.cos(a) * 24, '#6b4a34', 2);
  }
  const ha = alt ? (9.66 / 12) * TAU : (7.08 / 12) * TAU;
  const ma = alt ? (40 / 60) * TAU : (5 / 60) * TAU;
  line(g, 280, 146, 280 + Math.sin(ha) * 13, 146 - Math.cos(ha) * 13, '#33302e', 4);
  line(g, 280, 146, 280 + Math.sin(ma) * 19, 146 - Math.cos(ma) * 19, '#33302e', 3);
  circ(g, 280, 146, 3.4); fill(g, '#c94f4f');
  windowLit(g, 268, 196, 24, 38, true, '#6b4a34');
  rr(g, 262, 240, 36, 30, 14); fill(g, '#5a4030');

  // plaza cobbles
  g.fillStyle = grad(g, 0, 266, 0, H, [[0, '#d9b183'], [1, '#b98a5e']]); g.fillRect(0, 266, W, H - 266);
  const r = rng(41);
  for (let row = 0; row < 7; row++) {
    const y = 278 + row * 21, s = 0.7 + row * 0.16;
    for (let x = -10 + (row % 2) * 18; x < W + 20; x += 40 * s) {
      ell(g, x + r() * 6, y, 19 * s, 8.5 * s);
      fill(g, `rgba(${150 + r() * 60 | 0},${108 + r() * 40 | 0},${70 + r() * 26 | 0},0.55)`);
      stroke(g, 'rgba(90,60,36,0.35)', 1.4);
    }
  }
  // bunting across the square (diff: flag — one pennant missing)
  bunting(g, 18, 128, 246, 104, 34, ['#e4572e', '#f2a541', '#2e8b7a', '#e8e3d5', '#c94f6d'], 9, alt ? 4 : -1);
  bunting(g, 316, 104, 544, 126, 34, ['#2e8b7a', '#e8e3d5', '#e4572e', '#f2a541', '#7a5aa0'], 9);

  // left stall — fruit
  shadow(g, 104, 356, 96, 13, 0.25);
  g.fillStyle = '#7a5638'; g.fillRect(34, 238, 9, 112); g.fillRect(166, 238, 9, 112);
  rr(g, 26, 300, 158, 16, 4); fill(g, grad(g, 0, 300, 0, 316, [[0, '#a97a4c'], [1, '#7a5638']]));
  g.fillStyle = '#8a623e'; g.fillRect(34, 316, 142, 34);
  // awning (diff: awning — teal stripes turn plum)
  awning(g, 22, 204, 168, 34, '#e4572e', alt ? '#7a4a8c' : '#2e8b7a');
  // fruit crates on the counter (diff: fruit — oranges become green apples)
  const fruitCols = alt ? ['#8fce4e', '#a8e063', '#6fb83a'] : ['#ff9a3c', '#ffb35c', '#f07f24'];
  for (const [cx, cols] of [[40, fruitCols], [96, ['#d94f4f', '#ef6a6a', '#b83a3a']], [140, ['#f2d24b', '#ffe27a', '#e0b93a']]]) {
    for (let i = 0; i < 9; i++) {
      const fx = cx + 8 + (i % 3) * 15, fy = 292 - Math.floor(i / 3) * 12;
      circ(g, fx, fy, 8.5); fill(g, rgrad(g, fx - 3, fy - 3, 1, 10, [[0, '#ffffff'], [0.25, cols[1]], [1, cols[2]]]));
      ell(g, fx + 3, fy - 8, 4.5, 2.4, -0.6); fill(g, '#3e7d44');
    }
    crate(g, cx - 4, 296, 52, 22);
  }
  crate(g, 44, 350, 54, 30); crate(g, 112, 354, 48, 26, '#8a5f3a');
  person(g, 104, 300, 0.92, '#2e6b7a', '#c98a5e', 'bun', '#3a2a22');

  // right stall — bakery
  shadow(g, 456, 356, 96, 13, 0.25);
  g.fillStyle = '#7a5638'; g.fillRect(388, 238, 9, 112); g.fillRect(520, 238, 9, 112);
  rr(g, 380, 300, 158, 16, 4); fill(g, grad(g, 0, 300, 0, 316, [[0, '#a97a4c'], [1, '#7a5638']]));
  g.fillStyle = '#8a623e'; g.fillRect(388, 316, 142, 34);
  awning(g, 376, 204, 168, 34, '#c94f6d', '#f6ead2');
  // hanging sign (diff: sign — BREAD becomes CAKE)
  line(g, 428, 240, 428, 252, '#5a4030', 2); line(g, 492, 240, 492, 252, '#5a4030', 2);
  rr(g, 420, 252, 80, 30, 6); fill(g, grad(g, 0, 252, 0, 282, [[0, '#fff6e0'], [1, '#f0dcb2']]));
  stroke(g, '#8a623e', 2.5);
  text(g, alt ? 'CAKE' : 'BREAD', 460, 268, 19, '#8a4a2a');
  // loaves and croissants
  for (let i = 0; i < 4; i++) {
    ell(g, 402 + i * 34, 292, 15, 9); fill(g, rgrad(g, 398 + i * 34, 286, 2, 17, [[0, '#f6cf8e'], [1, '#c07f3e']]));
    line(g, 394 + i * 34, 288, 402 + i * 34, 293, '#a86a30', 2);
    line(g, 404 + i * 34, 287, 412 + i * 34, 292, '#a86a30', 2);
  }
  for (let i = 0; i < 3; i++) {
    g.beginPath(); g.arc(420 + i * 40, 322, 12, Math.PI * 0.15, Math.PI * 0.95);
    stroke(g, '#d99a4e', 8);
  }
  person(g, 500, 300, 0.92, '#c94f6d', '#e8b48c', 'brim', '#f2d24b');
  // lantern on the right post (diff: lantern — red turns blue)
  lantern(g, 532, 196, 17, alt ? '#4a7ad9' : '#e4572e', alt ? '#2a4a8c' : '#a83a1e');
  lantern(g, 28, 196, 17, '#f2a541', '#b8732a');

  // fountain centre
  shadow(g, 280, 384, 86, 13, 0.28);
  ell(g, 280, 372, 82, 20); fill(g, grad(g, 0, 352, 0, 392, [[0, '#9fb6c4'], [1, '#5f7d90']]));
  ell(g, 280, 364, 76, 17); fill(g, rgrad(g, 280, 360, 6, 80, [[0, '#cfeef2'], [0.7, '#7fc4d4'], [1, '#4a90a8']]));
  g.fillStyle = grad(g, 268, 0, 292, 0, [[0, '#7d99a8'], [0.5, '#b9cdd6'], [1, '#66808f']]);
  g.fillRect(270, 312, 20, 52);
  ell(g, 280, 314, 34, 10); fill(g, '#8fa9b8');
  ell(g, 280, 310, 30, 8); fill(g, '#a8d8e2');
  g.fillRect(276, 288, 8, 24);
  // finial orb (diff: orb — gold turns teal)
  circ(g, 280, 280, 10); fill(g, rgrad(g, 276, 276, 1, 12, [[0, '#ffffff'], [0.35, alt ? '#3ec6b8' : '#ffd97a'], [1, alt ? '#1e7a70' : '#c98a2a']]));
  g.strokeStyle = 'rgba(220,245,250,0.85)'; g.lineWidth = 2.6;
  for (const dx of [-30, -15, 15, 30]) {
    g.beginPath(); g.moveTo(280, 292);
    g.quadraticCurveTo(280 + dx * 1.15, 306, 280 + dx * 1.7, 360); g.stroke();
  }
  for (const dx of [-52, -26, 0, 26, 52]) {
    g.beginPath(); g.moveTo(280 + dx * 0.55, 316);
    g.quadraticCurveTo(280 + dx, 330, 280 + dx * 1.25, 362); g.stroke();
  }
  const rr2 = rng(7);
  for (let i = 0; i < 26; i++) { circ(g, 216 + rr2() * 128, 352 + rr2() * 18, 1.8); fill(g, 'rgba(255,255,255,0.8)'); }

  // shoppers and cat
  person(g, 212, 372, 1.05, '#7a5aa0', '#e8b48c', 'brim', '#e4572e');
  person(g, 352, 378, 1.0, '#2e8b7a', '#8a5a3c', 'cap', '#33415e');
  // cat (diff: cat — tail curls the other way)
  cat(g, 404, 392, 0.95, '#3a3f52', alt ? -1 : 1);
  // pigeons (diff: pigeon — one bird is gone)
  const pigeon = (x, y, s, flip) => {
    shadow(g, x, y + 2, 13 * s, 4 * s, 0.2);
    ell(g, x, y - 8 * s, 13 * s, 9 * s, -0.25 * flip); fill(g, '#8a93a8');
    ell(g, x - 2 * s, y - 10 * s, 9 * s, 6 * s, -0.4 * flip); fill(g, '#6b748c');
    circ(g, x + 12 * s * flip, y - 16 * s, 5.5 * s); fill(g, '#5a6b8c');
    poly(g, [[x + 17 * s * flip, y - 16 * s], [x + 23 * s * flip, y - 14 * s], [x + 17 * s * flip, y - 13 * s]]); fill(g, '#e8a13c');
    poly(g, [[x - 12 * s * flip, y - 10 * s], [x - 24 * s * flip, y - 4 * s], [x - 11 * s * flip, y - 3 * s]]); fill(g, '#77809a');
    circ(g, x + 13.5 * s * flip, y - 17.5 * s, 1.4 * s); fill(g, '#1c2030');
  };
  pigeon(150, 398, 1, 1); pigeon(186, 406, 0.85, -1);
  if (!alt) pigeon(118, 408, 0.8, 1);
  tree(g, 540, 330, 0.72, ['#7fb069', '#4e8d4e', '#2e6338'], 3);
  plate(g, 1, 0.10);
}

export const market = {
  id: 'market', name: 'Dawn Market Square', sub: 'First light over the stalls', tier: 'Gentle',
  accent: '#e4572e', draw: drawMarket,
  diffs: [
    { id: 'sun', x: 76, y: 66, r: 38, label: 'the sun shrank' },
    { id: 'clock', x: 280, y: 146, r: 34, label: 'the tower clock tells a different time' },
    { id: 'flag', x: 132, y: 140, r: 34, label: 'a bunting pennant is missing' },
    { id: 'awning', x: 104, y: 222, r: 46, label: 'the fruit-stall awning changed colour' },
    { id: 'lantern', x: 532, y: 196, r: 30, label: 'the lantern turned blue' },
    { id: 'fruit', x: 62, y: 290, r: 36, label: 'oranges became green apples' },
    { id: 'sign', x: 460, y: 267, r: 40, label: 'the bakery sign changed its word' },
    { id: 'orb', x: 280, y: 280, r: 30, label: 'the fountain orb turned teal' },
    { id: 'cat', x: 404, y: 372, r: 36, label: 'the cat curls its tail the other way' },
    { id: 'pigeon', x: 118, y: 398, r: 30, label: 'a pigeon flew away' },
  ],
};

/* ------------------------------------------------------------------ */
/* 2 · Lighthouse Harbour at Dusk                                      */
/* ------------------------------------------------------------------ */
function drawHarbour(g, alt) {
  g.fillStyle = grad(g, 0, 0, 0, H, [[0, '#2c3a6e'], [0.38, '#7a5a8c'], [0.58, '#e88a5c'], [0.68, '#f6b87a'], [1, '#3a6b8c']]);
  g.fillRect(0, 0, W, H);
  stars(g, 99, 70, 150);
  // moon (diff: moon — crescent flips)
  glow(g, 486, 62, 66, 'rgba(255,240,200,0.5)');
  circ(g, 486, 62, 24); fill(g, '#f7ecd0');
  circ(g, 486 + (alt ? -11 : 11), 56, 21); fill(g, '#39477a');
  cloud(g, 120, 66, 1.05, '#5a4a7e', 0.85); cloud(g, 320, 44, 0.8, '#6b558c', 0.8);
  cloud(g, 210, 112, 0.66, '#8c6390', 0.75);
  bird(g, 150, 128, 0.9, '#2c2440'); bird(g, 186, 142, 0.7, '#2c2440');
  // gull (diff: gull — one is missing)
  if (!alt) bird(g, 392, 118, 0.85, '#2c2440');
  bird(g, 428, 132, 0.65, '#2c2440');

  // distant headland + town silhouette
  poly(g, [[0, 252], [90, 214], [190, 238], [260, 252], [260, 286], [0, 286]]);
  fill(g, '#3d3a63');
  const r = rng(23);
  for (let i = 0; i < 26; i++) {
    const x = 8 + r() * 240, y = 238 + r() * 34;
    g.fillStyle = r() > 0.35 ? '#ffd97a' : '#f2a541'; g.fillRect(x, y, 4.5, 5.5);
  }
  // sea
  g.fillStyle = grad(g, 0, 272, 0, H, [[0, '#e89a6b'], [0.18, '#7a7aa8'], [0.45, '#3f6b94'], [1, '#274b6e']]);
  g.fillRect(0, 272, W, H - 272);
  const rw = rng(55);
  for (let i = 0; i < 90; i++) {
    const x = rw() * W, y = 280 + rw() * 128, len = 12 + rw() * 34;
    g.strokeStyle = `rgba(255,${190 + rw() * 50 | 0},${140 + rw() * 60 | 0},${0.14 + rw() * 0.3})`;
    g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + len, y); g.stroke();
  }
  // sun-path sparkle under the horizon glow
  for (let i = 0; i < 34; i++) {
    const y = 278 + i * 4.2, spread = 16 + i * 2.6;
    line(g, 300 - spread * rw(), y, 300 + spread * rw(), y, 'rgba(255,205,130,0.55)', 2.4);
  }

  // lighthouse rock
  poly(g, [[408, 420], [430, 316], [470, 292], [522, 300], [552, 340], [560, 420]]);
  fill(g, grad(g, 408, 292, 560, 420, [[0, '#5a5470'], [1, '#332f4a']]));
  poly(g, [[430, 316], [470, 292], [492, 330], [452, 356]]); fill(g, 'rgba(255,220,190,0.14)');
  // tower with bands (diff: stripes — red bands turn teal)
  const band = alt ? '#2e8b7a' : '#d94f4f';
  g.save();
  poly(g, [[462, 300], [470, 168], [502, 168], [510, 300]]); g.clip();
  g.fillStyle = '#f4ead6'; g.fillRect(458, 164, 56, 140);
  g.fillStyle = band;
  g.fillRect(458, 196, 56, 26); g.fillRect(458, 248, 56, 26);
  g.fillStyle = 'rgba(40,30,70,0.20)'; g.fillRect(492, 164, 22, 140);
  g.restore();
  poly(g, [[462, 300], [470, 168], [502, 168], [510, 300]]); stroke(g, 'rgba(30,24,54,0.6)', 2.5);
  windowLit(g, 480, 228, 13, 18, true, '#3a3358');
  rr(g, 478, 272, 17, 28, 7); fill(g, '#3a3358');
  // gallery + lamp (diff: beam — the light goes out / turns on)
  g.fillStyle = '#2c2848'; g.fillRect(462, 158, 48, 10);
  for (let i = 0; i < 7; i++) g.fillRect(464 + i * 7, 146, 2.6, 13);
  rr(g, 472, 122, 28, 26, 3); fill(g, alt ? '#4a4468' : '#ffe9a8');
  stroke(g, '#2c2848', 3);
  if (!alt) {
    glow(g, 486, 135, 74, 'rgba(255,226,140,0.85)');
    poly(g, [[472, 128], [238, 84], [238, 150], [472, 144]]);
    fill(g, grad(g, 472, 0, 238, 0, [[0, 'rgba(255,232,160,0.5)'], [1, 'rgba(255,232,160,0)']]));
    circ(g, 486, 135, 8); fill(g, '#fff6d8');
  }
  poly(g, [[466, 122], [486, 100], [506, 122]]); fill(g, '#2c2848');
  circ(g, 486, 97, 4); fill(g, '#e8b64c');

  // fishing boat, left (diff: sail — cream turns coral; diff: flag)
  shadow(g, 150, 352, 92, 12, 0.3);
  line(g, 150, 352, 150, 218, '#4a3826', 5);
  poly(g, [[156, 224], [156, 322], [224, 322]]);
  fill(g, grad(g, 156, 224, 224, 322, [[0, alt ? '#ff9a7a' : '#fdf3da'], [1, alt ? '#e06a4a' : '#e8d3a8']]));
  stroke(g, 'rgba(90,64,40,0.5)', 2);
  poly(g, [[144, 238], [144, 322], [88, 322]]);
  fill(g, grad(g, 88, 238, 144, 322, [[0, '#e8d3a8'], [1, '#c9ab74']]));
  stroke(g, 'rgba(90,64,40,0.5)', 2);
  // pennant (diff: flag — triangle becomes swallowtail / colour)
  poly(g, alt ? [[150, 218], [178, 224], [166, 229], [178, 234], [150, 238]] : [[150, 218], [180, 226], [150, 236]]);
  fill(g, alt ? '#2e8b7a' : '#e4572e');
  poly(g, [[66, 322], [238, 322], [216, 356], [92, 356]]);
  fill(g, grad(g, 0, 322, 0, 356, [[0, '#8c4a3a'], [1, '#5e2f26']]));
  g.fillStyle = '#f2d8a8'; g.fillRect(66, 322, 172, 7);
  for (let i = 0; i < 5; i++) { circ(g, 96 + i * 28, 341, 5.5); fill(g, '#ffd97a'); stroke(g, '#4a2c20', 2); }
  person(g, 196, 326, 0.85, '#e8b64c', '#8a5a3c', 'cap', '#d94f4f');
  crate(g, 104, 300, 40, 22, '#7a5638');
  // lantern at the stern (diff: sternlight — lit becomes dark)
  line(g, 74, 322, 74, 296, '#4a3826', 3.4);
  lantern(g, 74, 288, 11, '#f2a541', '#b8732a', !alt);
  // reflection
  g.save(); g.globalAlpha = 0.30;
  poly(g, [[92, 362], [216, 362], [204, 392], [104, 392]]); fill(g, '#8c4a3a');
  poly(g, [[156, 362], [216, 362], [200, 404], [158, 404]]); fill(g, alt ? '#e06a4a' : '#e8d3a8');
  g.restore();

  // small rowboat, centre-right
  poly(g, [[292, 366], [368, 366], [350, 388], [308, 388]]);
  fill(g, grad(g, 0, 366, 0, 388, [[0, '#2e6b7a'], [1, '#1d4652']]));
  g.fillStyle = '#e8d3a8'; g.fillRect(292, 366, 76, 6);
  person(g, 330, 368, 0.8, '#c94f6d', '#e8b48c', 'brim', alt ? '#d94f4f' : '#f6ead2'); // diff: rower's hat
  line(g, 340, 352, 382, 384, '#7a5638', 4);
  ell(g, 386, 388, 12, 5, 0.7); fill(g, '#9a6b42');

  // buoy (diff: buoy — red/white becomes yellow/black)
  shadow(g, 420, 398, 30, 7, 0.3);
  poly(g, [[402, 398], [438, 398], [430, 362], [410, 362]]);
  fill(g, alt ? '#f2c94c' : '#d94f4f');
  g.fillStyle = alt ? '#2c2848' : '#f4ead6'; g.fillRect(406, 378, 28, 10);
  circ(g, 420, 356, 7); fill(g, alt ? '#2c2848' : '#d94f4f');
  ell(g, 420, 402, 34, 7); stroke(g, 'rgba(220,240,250,0.5)', 2.4);

  // quay foreground with crates, rope, gull on post
  g.fillStyle = grad(g, 0, 392, 0, H, [[0, '#4a4266'], [1, '#2e2a48']]); g.fillRect(0, 396, 300, 24);
  crate(g, 18, 366, 46, 30, '#6e4a2c'); crate(g, 70, 374, 38, 22, '#7a5638');
  g.beginPath(); g.arc(150, 388, 17, 0, TAU); stroke(g, '#c9ab74', 5);
  g.beginPath(); g.arc(150, 388, 9, 0, TAU); stroke(g, '#a8875a', 4);
  g.fillStyle = '#3a3358'; g.fillRect(238, 348, 10, 50);
  // gull on the post (diff: postgull — beak holds a fish / empty)
  ell(g, 243, 340, 17, 10, -0.15); fill(g, '#f4f1e8');
  ell(g, 240, 338, 12, 7, -0.3); fill(g, '#c9cfdd');
  circ(g, 258, 330, 7); fill(g, '#f4f1e8');
  poly(g, [[264, 330], [276, 333], [264, 335]]); fill(g, '#f2a541');
  if (!alt) { poly(g, [[272, 334], [284, 342], [270, 344]]); fill(g, '#7fc4d4'); }
  circ(g, 260, 328, 1.8); fill(g, '#1c2030');
  line(g, 240, 349, 240, 356, '#f2a541', 2.4); line(g, 248, 349, 248, 356, '#f2a541', 2.4);
  plate(g, 2, 0.20);
}

export const harbour = {
  id: 'harbour', name: 'Lighthouse Harbour', sub: 'Dusk, and the lamp is lit', tier: 'Gentle',
  accent: '#d94f4f', draw: drawHarbour,
  diffs: [
    { id: 'moon', x: 486, y: 62, r: 34, label: 'the crescent moon flipped' },
    { id: 'gull', x: 392, y: 118, r: 28, label: 'a gull is missing from the sky' },
    { id: 'beam', x: 486, y: 135, r: 36, label: 'the lighthouse lamp went out' },
    { id: 'stripes', x: 486, y: 258, r: 38, label: 'the lighthouse bands turned teal' },
    { id: 'flag', x: 164, y: 227, r: 30, label: 'the boat pennant changed' },
    { id: 'sail', x: 184, y: 292, r: 44, label: 'the big sail turned coral' },
    { id: 'sternlight', x: 74, y: 288, r: 28, label: 'the stern lantern went dark' },
    { id: 'buoy', x: 420, y: 380, r: 36, label: 'the buoy changed its colours' },
    { id: 'postgull', x: 258, y: 336, r: 34, label: 'the gull dropped its fish' },
    { id: 'rowboat', x: 330, y: 334, r: 32, label: 'the rower’s hat turned red' },
  ],
};

/* ------------------------------------------------------------------ */
/* 3 · The Rainy Bookshop                                              */
/* ------------------------------------------------------------------ */
function drawBookshop(g, alt) {
  g.fillStyle = grad(g, 0, 0, 0, H, [[0, '#4a3a52'], [0.7, '#5e4a5a'], [1, '#3a2e42']]);
  g.fillRect(0, 0, W, H);
  // wallpaper diamonds
  g.strokeStyle = 'rgba(240,220,190,0.07)'; g.lineWidth = 1.4;
  for (let x = -H; x < W; x += 34) { line(g, x, 0, x + H, H, 'rgba(240,220,190,0.06)', 1.4); line(g, x + H, 0, x, H, 'rgba(240,220,190,0.06)', 1.4); }
  // floorboards
  g.fillStyle = grad(g, 0, 344, 0, H, [[0, '#7a5638'], [1, '#54382a']]); g.fillRect(0, 344, W, H - 344);
  for (let i = 0; i < 9; i++) line(g, i * 70 - 30, H, i * 56 + 40, 344, 'rgba(40,26,16,0.5)', 2.4);
  line(g, 0, 344, W, 344, 'rgba(30,20,14,0.7)', 3);

  // arched window with rain (diff: umbrella — passer-by outside)
  rr(g, 196, 26, 168, 252, 80); fill(g, '#2e2238');
  g.save(); rr(g, 206, 36, 148, 232, 72); g.clip();
  g.fillStyle = grad(g, 0, 36, 0, 268, [[0, '#5a6b94'], [0.6, '#7a8aae'], [1, '#4a5a7e']]);
  g.fillRect(206, 36, 148, 232);
  // rooftops outside
  poly(g, [[206, 210], [256, 168], [306, 210], [354, 178], [354, 268], [206, 268]]);
  fill(g, '#39466b');
  const rw = rng(31);
  for (let i = 0; i < 14; i++) { g.fillStyle = '#ffd97a'; g.fillRect(216 + rw() * 126, 196 + rw() * 56, 6, 8); }
  circ(g, 322, 78, 17); fill(g, '#e8ecf4'); circ(g, 330, 72, 15); fill(g, '#66779e');
  // passer-by with umbrella (diff: umbrella colour)
  person(g, 252, 262, 0.95, '#2c3550', '#c98a5e', null, '#1c2030');
  g.beginPath(); g.arc(252, 206, 40, Math.PI, 0); fill(g, alt ? '#c94f6d' : '#2e8b7a');
  for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(220 + i * 16, 206, 8, 0, Math.PI); fill(g, alt ? '#a83a56' : '#24705f'); }
  line(g, 252, 206, 252, 232, '#1c2030', 3);
  // rain streaks
  const rn = rng(77);
  g.strokeStyle = 'rgba(220,235,250,0.55)'; g.lineWidth = 1.6;
  for (let i = 0; i < 70; i++) {
    const x = 210 + rn() * 142, y = 40 + rn() * 220;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x - 4, y + 13); g.stroke();
  }
  for (let i = 0; i < 22; i++) { circ(g, 212 + rn() * 140, 44 + rn() * 216, 1.8); fill(g, 'rgba(230,242,252,0.8)'); }
  g.restore();
  line(g, 280, 36, 280, 268, '#2e2238', 7);
  line(g, 206, 150, 354, 150, '#2e2238', 7);
  rr(g, 196, 26, 168, 252, 80); stroke(g, '#241a30', 5);
  g.fillStyle = '#3a2c42'; g.fillRect(188, 274, 184, 12);
  // plant on the sill (diff: flower colour)
  poly(g, [[318, 274], [346, 274], [341, 250], [323, 250]]); fill(g, '#b5654a');
  sprig(g, 332, 252, 0.62, '#3e8d5a', 2);
  flower(g, 322, 222, 9, alt ? '#f2a541' : '#e86a92');
  flower(g, 344, 214, 8, alt ? '#f2a541' : '#e86a92');
  flower(g, 333, 204, 7.5, alt ? '#ffd97a' : '#f2a0bc');

  // bookcases left and right
  const bookcase = (x, seed, missingRow) => {
    rr(g, x, 34, 150, 312, 6); fill(g, grad(g, x, 0, x + 150, 0, [[0, '#4a3226'], [0.5, '#63452e'], [1, '#3c281e']]));
    const rb = rng(seed);
    const cols = ['#a83a3a', '#2e6b7a', '#c98a2a', '#4e7d4e', '#7a4a8c', '#b5654a', '#33415e', '#8c6a3a', '#5a8c7a', '#96424e'];
    for (let shelf = 0; shelf < 4; shelf++) {
      const sy = 52 + shelf * 74;
      g.fillStyle = '#2e1f16'; g.fillRect(x + 10, sy, 130, 58);
      let bx = x + 14, bookIdx = 0;
      while (bx < x + 128) {
        const bw = 9 + rb() * 8, bh = 40 + rb() * 15;
        const isGap = missingRow === shelf && bookIdx === 5;
        bookIdx++;
        const col = cols[(rb() * cols.length) | 0]; // consumed even for the gap: keeps both twins in sync
        if (!isGap) {
          rr(g, bx, sy + 58 - bh, bw, bh, 2);
          fill(g, grad(g, bx, 0, bx + bw, 0, [[0, col], [1, 'rgba(0,0,0,0.35)']]));
          g.fillStyle = 'rgba(246,230,190,0.75)';
          g.fillRect(bx + 2, sy + 58 - bh + 6, bw - 4, 2.4);
          g.fillRect(bx + 2, sy + 58 - bh + 12, bw - 4, 1.8);
        }
        bx += bw + 2.5;
      }
      g.fillStyle = '#54382a'; g.fillRect(x + 8, sy + 58, 134, 7);
    }
  };
  // diff: bookgap — a book is missing from the left case, second shelf
  bookcase(18, 5, alt ? 1 : -1);
  bookcase(392, 9, -1);

  // ladder against right case (diff: ladder — a rung is missing)
  g.save(); g.translate(398, 346); g.rotate(-0.16);
  g.fillStyle = '#8a623e'; g.fillRect(-26, -268, 7, 268); g.fillRect(19, -268, 7, 268);
  for (let i = 0; i < 8; i++) {
    if (alt && i === 4) continue;
    g.fillStyle = '#a97a4c'; g.fillRect(-26, -248 + i * 32, 52, 6);
  }
  g.restore();

  // hanging lamp (diff: lampshade colour)
  line(g, 280, 0, 280, 44, '#241a30', 3.4);
  glow(g, 280, 84, 96, 'rgba(255,200,110,0.55)');
  poly(g, [[248, 84], [312, 84], [296, 46], [264, 46]]);
  fill(g, grad(g, 248, 46, 312, 84, [[0, alt ? '#2e8b7a' : '#c94f4f'], [1, alt ? '#1d5a4e' : '#8c2f2f']]));
  ell(g, 280, 84, 32, 7); fill(g, '#ffe9b0');
  circ(g, 280, 90, 7); fill(g, '#fff3cf');

  // wall clock (diff: clock hands)
  circ(g, 104, 26, 0); // (keeps painter order obvious; clock drawn on case top below)
  circ(g, 466, 26, 0);

  // reading table centre
  shadow(g, 280, 392, 120, 14, 0.35);
  ell(g, 280, 388, 118, 17); fill(g, rgrad(g, 280, 384, 8, 120, [[0, '#8c4a5a'], [0.75, '#6e3547'], [1, '#4a2432']]));
  ell(g, 280, 388, 96, 13); stroke(g, 'rgba(246,220,170,0.5)', 2.4);
  rr(g, 206, 316, 148, 14, 5); fill(g, grad(g, 0, 316, 0, 330, [[0, '#8a623e'], [1, '#5e4028']]));
  g.fillStyle = '#4a3226'; g.fillRect(222, 330, 10, 52); g.fillRect(328, 330, 10, 52);
  // open book
  poly(g, [[280, 318], [238, 308], [238, 292], [280, 300]]); fill(g, '#f7ecd2');
  poly(g, [[280, 318], [322, 308], [322, 292], [280, 300]]); fill(g, '#efe0bc');
  for (let i = 0; i < 4; i++) {
    line(g, 246, 300 + i * 4.4, 272, 306 + i * 4.4, 'rgba(90,70,50,0.6)', 1.8);
    line(g, 288, 306 + i * 4.4, 314, 300 + i * 4.4, 'rgba(90,70,50,0.6)', 1.8);
  }
  // teapot with steam (diff: steam — curls vanish)
  ell(g, 342, 304, 17, 13); fill(g, rgrad(g, 336, 296, 2, 20, [[0, '#a8d8e2'], [1, '#4a90a8']]));
  poly(g, [[326, 300], [312, 292], [326, 310]]); fill(g, '#4a90a8');
  g.beginPath(); g.arc(358, 302, 9, -1.2, 1.2); stroke(g, '#4a90a8', 4);
  circ(g, 342, 290, 4.5); fill(g, '#2e6b7a');
  if (!alt) {
    curve(g, 338, 284, 330, 270, 340, 258, 'rgba(255,255,255,0.75)', 3);
    curve(g, 350, 284, 358, 272, 348, 260, 'rgba(255,255,255,0.6)', 2.6);
  }
  // stacked books + spectacles
  rr(g, 214, 300, 40, 11, 2); fill(g, '#7a4a8c');
  rr(g, 218, 289, 34, 11, 2); fill(g, '#2e6b7a');
  circ(g, 228, 284, 7); stroke(g, '#e8b64c', 2.2);
  circ(g, 244, 284, 7); stroke(g, '#e8b64c', 2.2);
  line(g, 235, 284, 237, 284, '#e8b64c', 2.2);

  // globe on stand, left (diff: globe — continent changes)
  shadow(g, 120, 392, 44, 9, 0.3);
  poly(g, [[104, 392], [136, 392], [126, 348], [114, 348]]); fill(g, '#54382a');
  g.save(); circ(g, 120, 316, 34); g.clip();
  g.fillStyle = grad(g, 86, 282, 154, 350, [[0, '#7fc4d4'], [1, '#3a7a9c']]); g.fillRect(86, 282, 68, 68);
  g.fillStyle = alt ? '#e8b64c' : '#5aa86b';
  ell(g, 106, 304, 17, 12, 0.5); g.fill();
  ell(g, 132, 330, 14, 10, -0.4); g.fill();
  ell(g, 140, 300, 9, 7, 0.3); g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 1.4;
  for (const k of [-20, 0, 20]) { g.beginPath(); g.ellipse(120, 316, Math.abs(k) + 4, 34, 0, 0, TAU); g.stroke(); }
  g.restore();
  circ(g, 120, 316, 34); stroke(g, 'rgba(40,30,50,0.55)', 2.4);
  g.beginPath(); g.arc(120, 316, 38, Math.PI * 0.15, Math.PI * 0.85); stroke(g, '#c98a2a', 3.4);

  // armchair + cat, right (diff: cat colour)
  shadow(g, 452, 394, 62, 11, 0.35);
  rr(g, 404, 300, 96, 84, 20); fill(g, grad(g, 404, 300, 500, 384, [[0, '#96424e'], [1, '#5e2a34']]));
  rr(g, 416, 316, 72, 52, 14); fill(g, '#7a3542');
  ell(g, 410, 352, 17, 30); fill(g, '#8c3a46');
  ell(g, 494, 352, 17, 30); fill(g, '#8c3a46');
  rr(g, 420, 362, 64, 22, 9); fill(g, '#a84a58');
  cat(g, 452, 366, 0.9, alt ? '#e8e3d5' : '#2e2a3a', 1, alt ? '#3a7a9c' : '#ffd97a');

  // OPEN sign on the door edge (diff: sign word)
  rr(g, 496, 120, 52, 34, 5); fill(g, '#f7ecd2'); stroke(g, '#8a623e', 2.5);
  text(g, alt ? 'SHUT' : 'OPEN', 522, 138, 16, alt ? '#a83a3a' : '#2e7d4e');
  // framed picture, left wall (diff: picture — boat becomes house)
  rr(g, 34, 356, 62, 46, 4); fill(g, '#f0dcb2'); stroke(g, '#8a623e', 4);
  g.fillStyle = '#a8d8e2'; g.fillRect(40, 362, 50, 22);
  g.fillStyle = '#5aa86b'; g.fillRect(40, 384, 50, 12);
  if (alt) {
    g.fillStyle = '#f4ead6'; g.fillRect(54, 376, 22, 16);
    poly(g, [[50, 376], [65, 364], [80, 376]]); fill(g, '#c94f4f');
  } else {
    poly(g, [[52, 388], [80, 388], [74, 396], [58, 396]]); fill(g, '#8c4a3a');
    poly(g, [[66, 368], [66, 386], [80, 386]]); fill(g, '#fdf3da');
  }
  plate(g, 3, 0.22);
}

export const bookshop = {
  id: 'bookshop', name: 'The Rainy Bookshop', sub: 'Tea, rain, and one missing book', tier: 'Moderate',
  accent: '#7a4a8c', draw: drawBookshop,
  diffs: [
    { id: 'lamp', x: 280, y: 66, r: 40, label: 'the lampshade changed colour' },
    { id: 'umbrella', x: 252, y: 196, r: 44, label: 'the umbrella outside turned pink' },
    { id: 'flower', x: 333, y: 216, r: 36, label: 'the sill flowers turned orange' },
    { id: 'bookgap', x: 92, y: 152, r: 38, label: 'a book is missing from the shelf' },
    { id: 'ladder', x: 408, y: 226, r: 40, label: 'a ladder rung is missing' },
    { id: 'sign', x: 522, y: 137, r: 36, label: 'the sign now says SHUT' },
    { id: 'steam', x: 343, y: 272, r: 32, label: 'the teapot steam vanished' },
    { id: 'globe', x: 120, y: 316, r: 42, label: 'the globe’s continents changed colour' },
    { id: 'cat', x: 452, y: 340, r: 42, label: 'the armchair cat turned white' },
    { id: 'picture', x: 65, y: 379, r: 38, label: 'the little picture changed' },
  ],
};

/* ------------------------------------------------------------------ */
/* 4 · Alpine Station                                                  */
/* ------------------------------------------------------------------ */
function drawAlpine(g, alt) {
  g.fillStyle = grad(g, 0, 0, 0, H, [[0, '#8fc3e8'], [0.5, '#cfe8f4'], [0.72, '#f2f7fa'], [1, '#e8f0f4']]);
  g.fillRect(0, 0, W, H);
  circ(g, 500, 52, 24); fill(g, rgrad(g, 492, 44, 3, 28, [[0, '#fffbe8'], [1, '#ffd97a']]));
  glow(g, 500, 52, 70, 'rgba(255,226,140,0.6)');
  cloud(g, 110, 54, 0.95, '#ffffff', 0.95); cloud(g, 330, 40, 0.75, '#ffffff', 0.9);
  bird(g, 210, 84, 0.8, '#4a6b8c'); bird(g, 244, 70, 0.65, '#4a6b8c');

  // mountain range
  const peak = (x, base, w, h, tone) => {
    poly(g, [[x - w / 2, base], [x, base - h], [x + w / 2, base]]);
    fill(g, grad(g, x - w / 2, base - h, x + w / 2, base, [[0, tone], [1, '#5a7a9c']]));
    poly(g, [[x, base - h], [x + w / 2, base], [x + w * 0.08, base]]);
    fill(g, 'rgba(40,64,96,0.28)');
    poly(g, [[x - w * 0.17, base - h * 0.68], [x, base - h], [x + w * 0.17, base - h * 0.68],
             [x + w * 0.07, base - h * 0.60], [x, base - h * 0.70], [x - w * 0.08, base - h * 0.59]]);
    fill(g, '#ffffff');
  };
  peak(96, 268, 240, 178, '#7a9cbc');
  peak(300, 268, 280, 208, '#6b8cae');
  peak(492, 268, 230, 162, '#84a8c4');
  // summit flag (diff: summit flag colour)
  line(g, 300, 60, 300, 34, '#4a3826', 3);
  poly(g, [[300, 34], [324, 40], [300, 47]]); fill(g, alt ? '#2e8b7a' : '#d94f4f');

  // pine forest band
  const pine = (x, y, s, tone) => {
    g.fillStyle = '#4a3826'; g.fillRect(x - 3 * s, y - 16 * s, 6 * s, 16 * s);
    for (let i = 0; i < 3; i++) {
      const w = (34 - i * 8) * s, ty = y - 14 * s - i * 22 * s;
      poly(g, [[x - w / 2, ty], [x, ty - 30 * s], [x + w / 2, ty]]); fill(g, tone);
      poly(g, [[x - w * 0.28, ty - 16 * s], [x, ty - 30 * s], [x + w * 0.28, ty - 16 * s]]);
      fill(g, 'rgba(255,255,255,0.75)');
    }
  };
  const rp = rng(17);
  for (let i = 0; i < 16; i++) pine(14 + i * 36 + rp() * 12, 292 + rp() * 14, 0.75 + rp() * 0.5, i % 2 ? '#2e5d4e' : '#386b58');

  // snow ground + platform
  g.fillStyle = grad(g, 0, 292, 0, H, [[0, '#f4f9fc'], [1, '#cfdde8']]); g.fillRect(0, 292, W, H - 292);
  const rs = rng(43);
  for (let i = 0; i < 60; i++) { circ(g, rs() * W, 300 + rs() * 112, 1.7); fill(g, 'rgba(255,255,255,0.95)'); }
  g.fillStyle = grad(g, 0, 348, 0, 392, [[0, '#9aa8b4'], [1, '#6e7d8c']]); g.fillRect(0, 348, W, 44);
  for (let x = 0; x < W; x += 46) line(g, x, 348, x - 14, 392, 'rgba(50,64,80,0.4)', 2.4);
  g.fillStyle = '#f2c94c'; g.fillRect(0, 352, W, 5);
  // tracks
  g.fillStyle = '#5a4a3c'; g.fillRect(0, 392, W, 28);
  for (let x = 6; x < W; x += 34) { g.fillStyle = '#4a3826'; g.fillRect(x, 396, 20, 20); }
  g.fillStyle = '#c9d4de'; g.fillRect(0, 398, W, 4); g.fillRect(0, 412, W, 4);

  // station building, left
  shadow(g, 92, 352, 92, 11, 0.22);
  g.fillStyle = grad(g, 14, 0, 172, 0, [[0, '#e8d3ae'], [1, '#c9ab7e']]); g.fillRect(16, 236, 152, 114);
  poly(g, [[4, 238], [92, 196], [180, 238]]); fill(g, '#7a4a3a');
  if (!alt) { poly(g, [[4, 238], [92, 196], [180, 238], [168, 238], [92, 206], [16, 238]]); fill(g, '#ffffff'); } // diff: roof snow
  // station sign (diff: sign word)
  rr(g, 34, 248, 116, 28, 5); fill(g, '#2c4a6e'); stroke(g, '#f2d8a8', 2.4);
  text(g, alt ? 'NORDEN' : 'ALPEN', 92, 263, 19, '#fdf3da');
  windowLit(g, 32, 290, 30, 40, !alt, '#6b4a34'); // diff: station window
  windowLit(g, 122, 290, 30, 40, true, '#6b4a34');
  rr(g, 78, 292, 28, 58, 12); fill(g, '#5a4030');
  circ(g, 100, 322, 3); fill(g, '#e8b64c');
  // station clock on a post (diff: clock hands)
  g.fillStyle = '#33415e'; g.fillRect(196, 268, 7, 82);
  circ(g, 200, 252, 24); fill(g, '#fff8e6'); stroke(g, '#33415e', 5);
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * TAU;
    line(g, 200 + Math.sin(a) * 17, 252 - Math.cos(a) * 17, 200 + Math.sin(a) * 20, 252 - Math.cos(a) * 20, '#33415e', 2);
  }
  const ha = alt ? (4.5 / 12) * TAU : (10.16 / 12) * TAU;
  const ma = alt ? (30 / 60) * TAU : (10 / 60) * TAU;
  line(g, 200, 252, 200 + Math.sin(ha) * 11, 252 - Math.cos(ha) * 11, '#22283a', 4);
  line(g, 200, 252, 200 + Math.sin(ma) * 16, 252 - Math.cos(ma) * 16, '#22283a', 3);
  circ(g, 200, 252, 3); fill(g, '#d94f4f');

  // train, right — locomotive + carriage
  shadow(g, 408, 400, 150, 12, 0.3);
  // carriage (diff: carriage colour)
  rr(g, 262, 300, 118, 66, 10);
  fill(g, grad(g, 0, 300, 0, 366, [[0, alt ? '#2e7d9c' : '#b83a3a'], [1, alt ? '#1d5468' : '#7e2626']]));
  g.fillStyle = '#f4ead6'; g.fillRect(262, 292, 118, 12);
  for (let i = 0; i < 4; i++) windowLit(g, 274 + i * 27, 314, 19, 26, true, '#3a2c22');
  g.fillStyle = '#f2d8a8'; g.fillRect(262, 348, 118, 6);
  // locomotive
  rr(g, 392, 306, 96, 60, 10); fill(g, grad(g, 0, 306, 0, 366, [[0, '#2e5d4e'], [1, '#1c3d33']]));
  rr(g, 392, 268, 52, 46, 8); fill(g, '#26503f');
  g.fillStyle = '#f4ead6'; g.fillRect(388, 260, 60, 11);
  windowLit(g, 404, 278, 28, 26, true, '#1c3d33');
  g.fillStyle = '#22303a'; g.fillRect(462, 282, 16, 30);
  ell(g, 470, 280, 13, 6); fill(g, '#33465a');
  // steam puffs (diff: steam — one puff missing)
  const puff = (x, y, s, a) => { g.save(); g.globalAlpha = a; cloud(g, x, y, s, '#ffffff', 1); g.restore(); };
  puff(472, 252, 0.62, 0.95); puff(492, 228, 0.8, 0.85);
  if (!alt) puff(522, 200, 1.0, 0.7);
  circ(g, 502, 330, 11); fill(g, '#f2c94c'); stroke(g, '#8c6a1e', 3);
  glow(g, 502, 330, 34, 'rgba(255,226,140,0.65)');
  poly(g, [[488, 366], [528, 366], [540, 392], [500, 392]]); fill(g, '#8c2f2f');
  // wheels
  const wheel = (x, y, r) => {
    circ(g, x, y, r); fill(g, '#2c3440'); stroke(g, '#8c9aac', 3);
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4; line(g, x - Math.cos(a) * r * 0.8, y - Math.sin(a) * r * 0.8, x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8, '#8c9aac', 2.6); }
    circ(g, x, y, r * 0.28); fill(g, '#c9d4de');
  };
  wheel(292, 380, 15); wheel(348, 380, 15); wheel(420, 378, 19); wheel(472, 380, 15);
  line(g, 420, 378, 472, 380, '#c9d4de', 4);

  // platform people, luggage, snowman
  person(g, 222, 350, 0.98, '#c94f6d', '#e8b48c', 'brim', '#7a4a8c');
  // suitcase (diff: suitcase colour)
  rr(g, 236, 322, 30, 24, 5); fill(g, alt ? '#2e8b7a' : '#c98a2a');
  stroke(g, 'rgba(60,40,20,0.6)', 2.4);
  g.beginPath(); g.arc(251, 322, 8, Math.PI, 0); stroke(g, '#5a4030', 3.4);
  line(g, 246, 322, 246, 346, 'rgba(60,40,20,0.55)', 3);
  line(g, 256, 322, 256, 346, 'rgba(60,40,20,0.55)', 3);
  person(g, 140, 350, 0.95, '#33415e', '#8a5a3c', 'cap', '#d94f4f');
  // snowman (diff: scarf colour)
  shadow(g, 508, 352, 34, 8, 0.22);
  circ(g, 508, 330, 24); fill(g, rgrad(g, 498, 318, 4, 30, [[0, '#ffffff'], [1, '#c9dcea']]));
  circ(g, 508, 296, 16); fill(g, rgrad(g, 500, 288, 3, 20, [[0, '#ffffff'], [1, '#c9dcea']]));
  circ(g, 502, 292, 2.4); fill(g, '#22283a'); circ(g, 514, 292, 2.4); fill(g, '#22283a');
  poly(g, [[508, 296], [526, 300], [508, 302]]); fill(g, '#f07f24');
  rr(g, 490, 306, 36, 10, 5); fill(g, alt ? '#7a4a8c' : '#d94f4f');
  rr(g, 516, 312, 11, 26, 5); fill(g, alt ? '#5e3670' : '#a83a3a');
  circ(g, 508, 326, 3); fill(g, '#22283a'); circ(g, 508, 338, 3); fill(g, '#22283a');
  line(g, 486, 324, 462, 306, '#6b4a2e', 4); line(g, 530, 324, 552, 308, '#6b4a2e', 4);
  rr(g, 494, 268, 28, 8, 3); fill(g, '#22283a'); rr(g, 499, 248, 18, 22, 3); fill(g, '#2c3440');
  // platform lamp (diff: lamp lit / dark)
  g.fillStyle = '#33415e'; g.fillRect(40, 282, 6, 68);
  if (!alt) glow(g, 43, 272, 40, 'rgba(255,214,120,0.8)');
  circ(g, 43, 272, 11); fill(g, alt ? '#8c9aac' : '#ffe9a8'); stroke(g, '#33415e', 3.4);
  poly(g, [[28, 264], [43, 250], [58, 264]]); fill(g, '#33415e');
  plate(g, 4, 0.08);
}

export const alpine = {
  id: 'alpine', name: 'Alpine Station', sub: 'The ten-ten to the summit', tier: 'Moderate',
  accent: '#2e7d9c', draw: drawAlpine,
  diffs: [
    { id: 'summit', x: 310, y: 40, r: 30, label: 'the summit flag changed colour' },
    { id: 'sign', x: 92, y: 262, r: 44, label: 'the station name changed' },
    { id: 'clock', x: 200, y: 252, r: 32, label: 'the platform clock moved on' },
    { id: 'lamp', x: 43, y: 272, r: 30, label: 'the platform lamp went out' },
    { id: 'carriage', x: 320, y: 330, r: 52, label: 'the carriage turned blue' },
    { id: 'steam', x: 522, y: 200, r: 42, label: 'a steam puff is missing' },
    { id: 'suitcase', x: 251, y: 334, r: 32, label: 'the suitcase changed colour' },
    { id: 'snowman', x: 508, y: 316, r: 40, label: 'the snowman’s scarf turned purple' },
    { id: 'window', x: 47, y: 310, r: 32, label: 'a station window went dark' },
    { id: 'roofsnow', x: 92, y: 214, r: 42, label: 'snow slid off the station roof' },
  ],
};
