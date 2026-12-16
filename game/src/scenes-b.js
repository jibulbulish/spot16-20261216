// SPDX-License-Identifier: MIT
// Mirrorwick Atelier — scenes 5–8. Same contract as scenes-a.js: one painter,
// two passes, exactly ten planted differences per plate.

import { W, H, TAU, rng, grad, rgrad, rr, circ, ell, poly, fill, stroke, line, curve,
         shadow, glow, text, plate, stars, cloud, bird, lantern, tree, cat, person,
         awning, crate, windowLit, bunting, flower, sprig } from './paint.js';

/* ------------------------------------------------------------------ */
/* 5 · Coral Reef                                                      */
/* ------------------------------------------------------------------ */
function drawReef(g, alt) {
  g.fillStyle = grad(g, 0, 0, 0, H, [[0, '#7fd4e8'], [0.35, '#3a9cc4'], [0.75, '#1d6b9c'], [1, '#144a74']]);
  g.fillRect(0, 0, W, H);
  // god rays
  g.save(); g.globalCompositeOperation = 'lighter';
  for (const [x, w, a] of [[70, 60, 0.08], [200, 90, 0.10], [350, 70, 0.07], [470, 100, 0.09]]) {
    poly(g, [[x, 0], [x + w, 0], [x + w + 90, H], [x + 40, H]]);
    fill(g, `rgba(255,246,200,${a})`);
  }
  g.restore();
  // surface shimmer
  const rs = rng(61);
  for (let i = 0; i < 46; i++) {
    const x = rs() * W, y = 6 + rs() * 30;
    line(g, x, y, x + 18 + rs() * 30, y, 'rgba(255,255,255,0.5)', 2.4);
  }
  // distant reef silhouettes
  poly(g, [[0, 420], [0, 300], [70, 268], [140, 306], [190, 420]]);
  fill(g, 'rgba(20,80,110,0.55)');
  poly(g, [[560, 420], [560, 286], [486, 258], [420, 302], [380, 420]]);
  fill(g, 'rgba(20,80,110,0.5)');
  // sandy floor
  poly(g, [[0, 420], [0, 372], [150, 352], [330, 366], [470, 350], [560, 368], [560, 420]]);
  fill(g, grad(g, 0, 348, 0, H, [[0, '#f2ddae'], [1, '#c9a86e']]));
  const rd = rng(83);
  for (let i = 0; i < 70; i++) { ell(g, rd() * W, 366 + rd() * 48, 7 + rd() * 12, 3); fill(g, 'rgba(160,124,72,0.35)'); }
  for (let i = 0; i < 26; i++) { circ(g, rd() * W, 372 + rd() * 42, 2.2); fill(g, 'rgba(255,250,230,0.8)'); }

  const coralBranch = (x, y, s, color, seed) => {
    const r = rng(seed);
    const branch = (bx, by, ang, len, wdt, depth) => {
      const ex = bx + Math.cos(ang) * len, ey = by + Math.sin(ang) * len;
      line(g, bx, by, ex, ey, color, wdt);
      circ(g, ex, ey, wdt * 0.62); fill(g, color);
      if (depth === 0) return;
      branch(ex, ey, ang - 0.45 - r() * 0.3, len * 0.72, wdt * 0.72, depth - 1);
      branch(ex, ey, ang + 0.4 + r() * 0.35, len * 0.7, wdt * 0.7, depth - 1);
    };
    branch(x, y, -Math.PI / 2, 34 * s, 9 * s, 3);
  };
  const anemone = (x, y, s, color) => {
    ell(g, x, y, 24 * s, 10 * s); fill(g, color);
    const r = rng(x | 0);
    for (let i = 0; i < 26; i++) {
      const a = -Math.PI * (0.08 + r() * 0.84);
      curve(g, x + Math.cos(a) * 16 * s, y - 4 * s,
            x + Math.cos(a) * 26 * s, y - 22 * s,
            x + Math.cos(a) * 30 * s, y - 34 * s - r() * 10 * s, color, 3.4 * s);
      circ(g, x + Math.cos(a) * 30 * s, y - 34 * s - r() * 10 * s, 3 * s); fill(g, '#ffffff');
    }
  };
  const seaweed = (x, y, s, color) => {
    for (let i = -2; i <= 2; i++) {
      g.beginPath(); g.moveTo(x + i * 8 * s, y);
      g.bezierCurveTo(x + i * 8 * s - 14 * s, y - 40 * s, x + i * 8 * s + 16 * s, y - 80 * s, x + i * 9 * s, y - 118 * s);
      stroke(g, color, 6.5 * s);
    }
  };
  seaweed(36, 392, 1.0, '#2e8b6b'); seaweed(528, 396, 1.1, '#24705f'); seaweed(452, 388, 0.7, '#35a37c');
  coralBranch(96, 386, 1.15, '#ff7a6b', 4);
  coralBranch(470, 382, 0.95, '#ff9a5c', 8);
  // brain coral (diff: coral colour)
  circ(g, 176, 380, 30); fill(g, rgrad(g, 164, 366, 4, 36, [[0, alt ? '#b48ce0' : '#f2a0bc'], [1, alt ? '#6e4a9c' : '#c45a82']]));
  g.strokeStyle = 'rgba(90,40,70,0.45)'; g.lineWidth = 2.4;
  for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(176, 380, 8 + i * 5.4, i * 0.7, i * 0.7 + 4.2); g.stroke(); }
  anemone(300, 392, 1.0, '#e86a92');
  anemone(404, 398, 0.75, '#7a5aa0');
  // starfish (diff: starfish — one arm count / colour)
  const starfish = (x, y, r, color, arms) => {
    g.save(); g.translate(x, y); g.rotate(0.4);
    for (let i = 0; i < arms; i++) {
      const a = i / arms * TAU - Math.PI / 2;
      ell(g, Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.55, r * 0.62, r * 0.30, a); fill(g, color);
    }
    circ(g, 0, 0, r * 0.42); fill(g, color);
    const r2 = rng(3);
    for (let i = 0; i < 14; i++) { circ(g, (r2() - 0.5) * r * 1.3, (r2() - 0.5) * r * 1.3, 2); fill(g, 'rgba(255,255,255,0.75)'); }
    g.restore();
  };
  starfish(238, 398, 21, alt ? '#f2c94c' : '#f07f4a', 5);
  starfish(512, 404, 15, '#e86a92', 5);

  const fish = (x, y, s, body, fin, flip = 1, stripes = 0) => {
    g.save(); g.translate(x, y); g.scale(flip * s, s);
    poly(g, [[-16, 0], [-30, -13], [-27, 0], [-30, 13]]); fill(g, fin);
    ell(g, 0, 0, 21, 12); fill(g, grad(g, 0, -12, 0, 12, [[0, body], [1, fin]]));
    if (stripes) { g.save(); ell(g, 0, 0, 21, 12); g.clip(); g.fillStyle = 'rgba(255,255,255,0.9)'; for (let i = 0; i < stripes; i++) g.fillRect(-12 + i * 11, -13, 5.5, 26); g.restore(); }
    poly(g, [[-4, -10], [6, -19], [10, -9]]); fill(g, fin);
    ell(g, 2, 5, 8, 4.5, 0.5); fill(g, fin);
    circ(g, 13, -3, 3.2); fill(g, '#ffffff'); circ(g, 14, -3, 1.9); fill(g, '#14202e');
    curve(g, 8, -8, 12, 0, 8, 8, 'rgba(20,40,60,0.4)', 2);
    g.restore();
  };
  // clownfish pair in the anemone (diff: clownfish count)
  fish(288, 352, 0.85, '#f07f24', '#d95f14', 1, 3);
  if (!alt) fish(326, 366, 0.66, '#f07f24', '#d95f14', -1, 3);
  // blue tang school
  fish(120, 150, 1.0, '#3a7ad9', '#f2c94c', 1);
  fish(176, 120, 0.8, '#3a7ad9', '#f2c94c', 1);
  fish(88, 196, 0.72, '#4a8ce0', '#f2c94c', 1);
  // angelfish (diff: angelfish colour)
  fish(440, 168, 1.05, alt ? '#b48ce0' : '#f2d24b', alt ? '#6e4a9c' : '#2c3550', -1, 2);
  fish(486, 216, 0.8, '#f2d24b', '#2c3550', -1, 2);
  // seahorse (diff: seahorse — belly pouch / colour)
  g.save(); g.translate(64, 268);
  curve(g, 0, -34, 16, -18, 8, 4, alt ? '#3ec6b8' : '#f2a541', 11);
  curve(g, 8, 4, 2, 26, 16, 34, alt ? '#3ec6b8' : '#f2a541', 9);
  curve(g, 16, 34, 28, 38, 24, 26, alt ? '#2a9c8e' : '#d98a2e', 6);
  ell(g, 2, -40, 11, 9, -0.4); fill(g, alt ? '#3ec6b8' : '#f2a541');
  poly(g, [[10, -44], [26, -40], [10, -36]]); fill(g, alt ? '#2a9c8e' : '#d98a2e');
  for (let i = 0; i < 4; i++) { poly(g, [[-4, -46 + i * 3], [2, -56 + i * 3], [6, -45 + i * 3]]); fill(g, alt ? '#2a9c8e' : '#d98a2e'); }
  ell(g, -8, -8, 12, 7, -0.7); fill(g, 'rgba(255,255,255,0.55)');
  circ(g, 4, -42, 2.6); fill(g, '#14202e');
  g.restore();
  // turtle (diff: turtle — shell pattern spot count / headband)
  g.save(); g.translate(268, 196); g.rotate(-0.08);
  ell(g, -52, 16, 26, 10, 0.7); fill(g, '#5aa86b');
  ell(g, 44, 20, 24, 10, -0.6); fill(g, '#5aa86b');
  ell(g, -46, -18, 22, 9, -0.7); fill(g, '#6fb87c');
  ell(g, 0, 0, 58, 36); fill(g, rgrad(g, -16, -18, 6, 70, [[0, '#8fce7a'], [0.6, '#4e8d4e'], [1, '#2e6338']]));
  g.strokeStyle = 'rgba(30,70,40,0.65)'; g.lineWidth = 2.6;
  for (const [hx, hy, hr] of [[-26, -12, 15], [4, -18, 17], [30, -8, 14], [-12, 12, 16], [18, 14, 15]]) {
    g.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * TAU + 0.5, px = hx + Math.cos(a) * hr, py = hy + Math.sin(a) * hr * 0.78;
      i ? g.lineTo(px, py) : g.moveTo(px, py);
    }
    g.closePath(); g.stroke();
    if (!alt || hx !== 4) { circ(g, hx, hy, 4.5); fill(g, 'rgba(246,230,170,0.8)'); }
  }
  circ(g, 66, -8, 15); fill(g, '#6fb87c');
  circ(g, 71, -12, 3); fill(g, '#14202e');
  curve(g, 72, -2, 78, 1, 72, 4, '#2e6338', 2.2);
  circ(g, 62, -1, 4.5); fill(g, 'rgba(246,160,160,0.7)');
  g.restore();
  // jellyfish (diff: jellyfish colour)
  const jelly = (x, y, s, color) => {
    glow(g, x, y, 44 * s, 'rgba(255,190,220,0.4)');
    g.beginPath(); g.arc(x, y, 24 * s, Math.PI, 0); fill(g, color);
    g.save(); g.globalAlpha = 0.55;
    ell(g, x - 8 * s, y - 12 * s, 9 * s, 6 * s, -0.5); fill(g, '#ffffff');
    g.restore();
    for (let i = -3; i <= 3; i++) {
      curve(g, x + i * 6 * s, y, x + i * 8 * s, y + 26 * s, x + i * 5 * s, y + 52 * s, color, 3 * s);
    }
    circ(g, x - 8 * s, y - 8 * s, 2.6 * s); fill(g, '#3a2a4a');
    circ(g, x + 8 * s, y - 8 * s, 2.6 * s); fill(g, '#3a2a4a');
  };
  jelly(398, 84, 1.0, alt ? '#7fd4e8' : '#f2a0c8');
  jelly(150, 66, 0.66, '#c9a8e8');
  // treasure chest (diff: chest — lid open with gold / shut)
  shadow(g, 128, 398, 52, 10, 0.3);
  if (!alt) { glow(g, 128, 352, 52, 'rgba(255,214,90,0.65)'); }
  rr(g, 88, 362, 80, 38, 6); fill(g, grad(g, 0, 362, 0, 400, [[0, '#8a623e'], [1, '#5e4028']]));
  g.strokeStyle = 'rgba(40,26,14,0.6)'; g.lineWidth = 2.4;
  for (const dx of [104, 128, 152]) line(g, dx, 362, dx, 400, 'rgba(40,26,14,0.5)', 2.4);
  if (alt) {
    g.beginPath(); g.arc(128, 364, 40, Math.PI, 0); fill(g, '#7a5638'); stroke(g, 'rgba(40,26,14,0.6)', 2.6);
  } else {
    g.save(); g.translate(88, 362); g.rotate(-0.62);
    g.beginPath(); g.arc(40, 0, 40, Math.PI, 0); fill(g, '#7a5638'); stroke(g, 'rgba(40,26,14,0.6)', 2.6);
    g.restore();
    ell(g, 128, 362, 38, 12); fill(g, '#ffd94d');
    const rg = rng(19);
    for (let i = 0; i < 22; i++) { circ(g, 96 + rg() * 64, 352 + rg() * 12, 4.4); fill(g, rg() > 0.5 ? '#ffe27a' : '#f2b83a'); stroke(g, '#c98a2a', 1.4); }
    circ(g, 112, 350, 5); fill(g, '#e86a92'); circ(g, 146, 348, 5); fill(g, '#3ec6b8');
  }
  rr(g, 118, 368, 20, 22, 4); fill(g, '#e8b64c'); stroke(g, '#8c6a1e', 2.4);
  circ(g, 128, 377, 4); fill(g, '#5e4028');
  // bubbles (diff: bubble trail from the chest / turtle)
  const bubble = (x, y, r) => {
    circ(g, x, y, r); fill(g, 'rgba(230,248,255,0.28)'); stroke(g, 'rgba(255,255,255,0.75)', 1.6);
    circ(g, x - r * 0.35, y - r * 0.35, r * 0.28); fill(g, 'rgba(255,255,255,0.9)');
  };
  const rb = rng(29);
  for (let i = 0; i < 30; i++) bubble(rb() * W, 40 + rb() * 320, 2.5 + rb() * 5);
  if (!alt) for (let i = 0; i < 6; i++) bubble(340 + i * 7, 168 - i * 22, 4 + i * 1.3);
  // little crab (diff: crab — claw raised / both down)
  g.save(); g.translate(356, 404);
  ell(g, 0, 0, 19, 12); fill(g, '#e4572e');
  line(g, -6, -10, -8, -20, '#c94a24', 3); line(g, 6, -10, 8, -20, '#c94a24', 3);
  circ(g, -8, -22, 4.5); fill(g, '#ffffff'); circ(g, 8, -22, 4.5); fill(g, '#ffffff');
  circ(g, -8, -22, 2.2); fill(g, '#14202e'); circ(g, 8, -22, 2.2); fill(g, '#14202e');
  if (alt) { circ(g, -28, 2, 10); fill(g, '#f07f4a'); circ(g, 28, 2, 10); fill(g, '#f07f4a'); }
  else { circ(g, -28, -22, 11); fill(g, '#f07f4a'); circ(g, 28, 2, 10); fill(g, '#f07f4a'); }
  for (const sgn of [-1, 1]) for (let i = 0; i < 3; i++)
    curve(g, sgn * 16, 4 + i * 3, sgn * 30, 8 + i * 4, sgn * 36, 14 + i * 3, '#c94a24', 3.4);
  g.restore();
  plate(g, 5, 0.16);
}

export const reef = {
  id: 'reef', name: 'Coral Reef', sub: 'A turtle, a chest, and bubbles', tier: 'Moderate',
  accent: '#1d9cc4', draw: drawReef,
  diffs: [
    { id: 'jelly', x: 398, y: 92, r: 40, label: 'the jellyfish turned blue' },
    { id: 'seahorse', x: 64, y: 262, r: 40, label: 'the seahorse turned teal' },
    { id: 'turtle', x: 272, y: 178, r: 44, label: 'a spot vanished from the turtle’s shell' },
    { id: 'angelfish', x: 440, y: 168, r: 40, label: 'the angelfish turned purple' },
    { id: 'bubbles', x: 362, y: 112, r: 42, label: 'the bubble trail is gone' },
    { id: 'chest', x: 128, y: 356, r: 48, label: 'the treasure chest shut' },
    { id: 'coral', x: 176, y: 380, r: 40, label: 'the brain coral turned purple' },
    { id: 'clownfish', x: 326, y: 366, r: 34, label: 'a clownfish is missing' },
    { id: 'starfish', x: 238, y: 398, r: 34, label: 'the starfish turned yellow' },
    { id: 'crab', x: 332, y: 388, r: 36, label: 'the crab lowered its claw' },
  ],
};

/* ------------------------------------------------------------------ */
/* 6 · Night Festival Street                                           */
/* ------------------------------------------------------------------ */
function drawFestival(g, alt) {
  g.fillStyle = grad(g, 0, 0, 0, H, [[0, '#1c2447'], [0.5, '#33355e'], [0.78, '#5e4468'], [1, '#3a3358']]);
  g.fillRect(0, 0, W, H);
  stars(g, 123, 90, 190);
  // fireworks (diff: firework colour / burst)
  const firework = (x, y, r, color, seed) => {
    const rf = rng(seed);
    glow(g, x, y, r * 1.5, 'rgba(255,220,160,0.35)');
    for (let i = 0; i < 26; i++) {
      const a = i / 26 * TAU + rf() * 0.12, len = r * (0.72 + rf() * 0.4);
      line(g, x + Math.cos(a) * r * 0.18, y + Math.sin(a) * r * 0.18,
              x + Math.cos(a) * len, y + Math.sin(a) * len, color, 2.6);
      circ(g, x + Math.cos(a) * len, y + Math.sin(a) * len, 2.6); fill(g, '#fff6d8');
    }
    circ(g, x, y, 4); fill(g, '#ffffff');
  };
  firework(96, 78, 52, alt ? '#3ec6b8' : '#ff8fab', 6);
  firework(452, 64, 44, '#ffd97a', 12);
  firework(292, 46, 34, '#a8c8ff', 18);
  circ(g, 512, 118, 17); fill(g, '#f7ecd0'); circ(g, 520, 112, 15); fill(g, '#2c3260');

  // rooftops + pagoda silhouette centre
  poly(g, [[0, 420], [0, 210], [70, 182], [140, 214], [140, 420]]); fill(g, '#2a2c4e');
  poly(g, [[560, 420], [560, 204], [486, 176], [420, 210], [420, 420]]); fill(g, '#2a2c4e');
  const rwin = rng(37);
  for (let i = 0; i < 18; i++) {
    const left = i < 9;
    windowLit(g, (left ? 16 : 436) + rwin() * 96, 226 + rwin() * 90, 15, 20, rwin() > 0.3, '#1c1e3a');
  }
  // pagoda
  g.fillStyle = '#23264a'; g.fillRect(252, 238, 56, 110);
  for (let i = 0; i < 3; i++) {
    const y = 246 - i * 44, w = 104 - i * 20;
    poly(g, [[280 - w / 2, y], [280, y - 26], [280 + w / 2, y], [280 + w / 2 - 12, y - 6], [280 - w / 2 + 12, y - 6]]);
    fill(g, '#1a1c3c');
    g.fillStyle = '#23264a'; g.fillRect(280 - w / 4, y - 40, w / 2, 18);
    windowLit(g, 270, y - 38, 20, 15, !(alt && i === 1), '#141630'); // diff: pagoda window
  }
  line(g, 280, 112, 280, 88, '#e8b64c', 3.4); circ(g, 280, 84, 5); fill(g, '#ffd97a');
  glow(g, 280, 84, 30, 'rgba(255,217,122,0.7)');

  // street
  poly(g, [[120, 420], [216, 330], [344, 330], [448, 420]]);
  fill(g, grad(g, 0, 330, 0, H, [[0, '#6e5a7e'], [1, '#4a3f63']]));
  g.fillStyle = grad(g, 0, 336, 0, H, [[0, '#3a3358'], [1, '#2c2848']]);
  g.fillRect(0, 392, 150, 28); g.fillRect(410, 392, 150, 28);
  const rp = rng(47);
  for (let i = 0; i < 40; i++) {
    const y = 340 + rp() * 74, spread = 60 + (y - 330) * 1.5;
    ell(g, 280 + (rp() - 0.5) * spread * 1.7, y, 13 + rp() * 10, 4.5);
    fill(g, `rgba(255,${170 + rp() * 60 | 0},120,${0.10 + rp() * 0.16})`);
  }

  // lantern strings (diff: lantern colour in the middle string)
  const stringLights = (x1, y1, x2, y2, sag, n, cols, flipAt = -1) => {
    g.beginPath(); g.moveTo(x1, y1);
    g.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
    stroke(g, 'rgba(16,14,36,0.85)', 2.4);
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      const qx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
      const qy = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
      const c = i === flipAt ? ['#4a7ad9', '#2a4a8c'] : cols[i % cols.length];
      lantern(g, qx, qy + 20, 15, c[0], c[1]);
    }
  };
  const cols = [['#e4572e', '#a83a1e'], ['#f2a541', '#b8732a'], ['#e86a92', '#a83a5e'], ['#f2d24b', '#b89a2a']];
  stringLights(6, 148, 254, 128, 44, 6, cols);
  stringLights(306, 128, 554, 146, 44, 6, cols, alt ? 3 : -1);
  stringLights(60, 226, 500, 222, 52, 8, cols);

  // food stalls
  const stall = (x, awn1, awn2, signText, signAlt) => {
    shadow(g, x + 62, 392, 76, 11, 0.4);
    g.fillStyle = '#4a3826'; g.fillRect(x + 6, 300, 8, 88); g.fillRect(x + 112, 300, 8, 88);
    rr(g, x, 344, 126, 15, 4); fill(g, grad(g, 0, 344, 0, 359, [[0, '#9a6b42'], [1, '#6e4a2c']]));
    g.fillStyle = '#5e4028'; g.fillRect(x + 8, 359, 110, 30);
    awning(g, x - 4, 272, 134, 30, awn1, awn2);
    rr(g, x + 26, 308, 74, 26, 6); fill(g, '#fff3da'); stroke(g, '#8a623e', 2.4);
    text(g, signAlt, x + 63, 322, 16, '#8a3a2a');
    lantern(g, x + 10, 322, 12, '#f2a541', '#b8732a');
    lantern(g, x + 116, 322, 12, '#e4572e', '#a83a1e');
  };
  // diff: left sign word
  stall(22, '#c94f4f', '#f6ead2', 'NOODLES', alt ? 'DUMPLING' : 'NOODLES');
  stall(412, '#2e6b7a', '#f6ead2', 'SWEETS', 'SWEETS');
  // skewers on left counter (diff: skewer count)
  for (let i = 0; i < (alt ? 3 : 5); i++) {
    const sx = 52 + i * 17;
    line(g, sx, 344, sx + 6, 310, '#c9ab74', 2.6);
    for (let j = 0; j < 3; j++) { circ(g, sx + 5 - j * 1.6, 318 + j * 9, 6); fill(g, ['#e4572e', '#f2a541', '#7fb069'][j]); }
  }
  // candy apples right (diff: candy colour)
  for (let i = 0; i < 4; i++) {
    const sx = 448 + i * 24;
    line(g, sx, 346, sx, 322, '#c9ab74', 2.6);
    circ(g, sx, 314, 10); fill(g, rgrad(g, sx - 3, 308, 1, 12, [[0, '#ffffff'], [0.3, alt ? '#3ec6b8' : '#e83a4e'], [1, alt ? '#1e7a70' : '#a81e30']]));
  }
  person(g, 96, 344, 0.9, '#f2a541', '#e8b48c', 'bun', '#2c2440');
  person(g, 470, 344, 0.9, '#e86a92', '#8a5a3c', 'cap', '#2e6b7a');

  // crowd with sparklers + a child on shoulders (diff: balloon)
  person(g, 206, 404, 1.08, '#33415e', '#e8b48c', 'cap', '#c94f4f');
  person(g, 268, 410, 1.12, '#7a4a8c', '#c98a5e', 'bun', '#1c2030');
  person(g, 332, 404, 1.05, '#2e6b7a', '#e8b48c', 'brim', '#f2d24b');
  person(g, 386, 412, 1.0, '#b83a3a', '#8a5a3c', null, '#14100e');
  person(g, 158, 412, 0.95, '#4e7d4e', '#e8b48c', 'cap', '#33415e');
  // sparkler in the middle person's hand (diff: sparkler lit / out)
  line(g, 282, 380, 300, 356, '#c9c9c9', 2.4);
  if (!alt) {
    glow(g, 302, 352, 34, 'rgba(255,230,150,0.9)');
    const rsp = rng(8);
    for (let i = 0; i < 22; i++) {
      const a = rsp() * TAU, len = 8 + rsp() * 20;
      line(g, 302, 352, 302 + Math.cos(a) * len, 352 + Math.sin(a) * len, '#ffe9a8', 1.8);
    }
    circ(g, 302, 352, 3.4); fill(g, '#ffffff');
  }
  // balloon (diff: balloon colour)
  curve(g, 346, 378, 362, 348, 372, 322, 'rgba(255,255,255,0.7)', 1.8);
  ell(g, 374, 298, 19, 24); fill(g, rgrad(g, 366, 286, 2, 28, [[0, '#ffffff'], [0.3, alt ? '#f2c94c' : '#e86a92'], [1, alt ? '#c98a2a' : '#b83a68']]));
  poly(g, [[370, 321], [378, 321], [374, 328]]); fill(g, alt ? '#c98a2a' : '#b83a68');
  // cat watching from a crate (diff: cat present)
  crate(g, 120, 378, 44, 30, '#6e4a2c');
  if (!alt) cat(g, 142, 380, 0.82, '#23263e', 1);
  // drum by the right stall (diff: drum pattern)
  ell(g, 398, 392, 24, 9); fill(g, '#f4ead6');
  g.fillStyle = '#c94f4f'; g.fillRect(374, 392, 48, 24);
  ell(g, 398, 416, 24, 7); fill(g, '#a83a3a');
  g.strokeStyle = '#f4ead6'; g.lineWidth = 2.6;
  if (alt) { line(g, 378, 396, 418, 412, '#f4ead6', 2.6); line(g, 418, 396, 378, 412, '#f4ead6', 2.6); }
  else for (let i = 0; i < 4; i++) line(g, 382 + i * 11, 394, 382 + i * 11, 414, '#f4ead6', 2.6);
  plate(g, 6, 0.24);
}

export const festival = {
  id: 'festival', name: 'Night Festival Street', sub: 'Lanterns, fireworks, noodles', tier: 'Tricky',
  accent: '#e86a92', draw: drawFestival,
  diffs: [
    { id: 'firework', x: 96, y: 78, r: 54, label: 'the big firework turned teal' },
    { id: 'lantern', x: 452, y: 196, r: 36, label: 'a lantern turned blue' },
    { id: 'sign', x: 85, y: 321, r: 42, label: 'the stall sign changed its word' },
    { id: 'skewers', x: 104, y: 326, r: 38, label: 'two skewers are gone' },
    { id: 'candy', x: 484, y: 314, r: 42, label: 'the candy apples turned teal' },
    { id: 'sparkler', x: 302, y: 352, r: 36, label: 'the sparkler went out' },
    { id: 'balloon', x: 374, y: 298, r: 38, label: 'the balloon turned yellow' },
    { id: 'cat', x: 142, y: 360, r: 38, label: 'the crate cat slipped away' },
    { id: 'drum', x: 398, y: 402, r: 36, label: 'the drum pattern changed' },
    { id: 'pagoda', x: 280, y: 172, r: 36, label: 'a pagoda window went dark' },
  ],
};

/* ------------------------------------------------------------------ */
/* 7 · Botanical Glasshouse                                            */
/* ------------------------------------------------------------------ */
function drawGlasshouse(g, alt) {
  g.fillStyle = grad(g, 0, 0, 0, H, [[0, '#bfe6d8'], [0.55, '#e6f4e2'], [1, '#cfe3c2']]);
  g.fillRect(0, 0, W, H);
  // glass dome arcs + panes
  g.save();
  g.beginPath(); g.arc(280, 430, 400, Math.PI, 0); g.clip();
  g.fillStyle = grad(g, 0, 0, 0, 300, [[0, 'rgba(190,230,240,0.85)'], [1, 'rgba(240,250,240,0.35)']]);
  g.fillRect(0, 0, W, 340);
  cloud(g, 120, 58, 0.9, '#ffffff', 0.9); cloud(g, 430, 46, 0.8, '#ffffff', 0.85);
  circ(g, 486, 96, alt ? 13 : 22); fill(g, '#fff3b8'); // diff: sun shrinks glow(g, 486, 96, 62, 'rgba(255,240,170,0.75)');
  g.strokeStyle = 'rgba(70,110,100,0.55)'; g.lineWidth = 3;
  for (const r of [150, 230, 310, 392]) { g.beginPath(); g.arc(280, 430, r, Math.PI, 0); g.stroke(); }
  for (let i = 0; i <= 8; i++) {
    const a = Math.PI + i / 8 * Math.PI;
    line(g, 280 + Math.cos(a) * 60, 430 + Math.sin(a) * 60, 280 + Math.cos(a) * 400, 430 + Math.sin(a) * 400, 'rgba(70,110,100,0.45)', 2.6);
  }
  g.restore();
  // hanging planters (diff: hanging flower colour)
  const hanger = (x, y, s, bloom) => {
    line(g, x, y - 74 * s, x, y - 16 * s, 'rgba(60,80,70,0.8)', 2.4);
    poly(g, [[x - 26 * s, y - 16 * s], [x + 26 * s, y - 16 * s], [x + 17 * s, y + 16 * s], [x - 17 * s, y + 16 * s]]);
    fill(g, grad(g, x - 26 * s, 0, x + 26 * s, 0, [[0, '#b5654a'], [1, '#7e4230']]));
    for (let i = -3; i <= 3; i++) {
      curve(g, x + i * 6 * s, y - 14 * s, x + i * 11 * s, y + 14 * s, x + i * 9 * s, y + 34 * s, '#3e8d5a', 3.4 * s);
      ell(g, x + i * 10 * s, y + 20 * s, 7 * s, 4 * s, i * 0.3); fill(g, '#4ea86b');
    }
    flower(g, x - 14 * s, y - 22 * s, 9 * s, bloom);
    flower(g, x + 12 * s, y - 26 * s, 8 * s, bloom);
    flower(g, x, y - 34 * s, 8.5 * s, bloom);
  };
  hanger(92, 128, 1.0, alt ? '#f2a541' : '#e86a92');
  hanger(468, 118, 0.9, '#b48ce0');
  hanger(280, 84, 0.8, '#f2d24b');

  // stone path + beds
  poly(g, [[238, 420], [262, 322], [298, 322], [330, 420]]);
  fill(g, grad(g, 0, 322, 0, H, [[0, '#ddd3bc'], [1, '#b8a888']]));
  for (let i = 0; i < 5; i++) {
    const y = 338 + i * 18, w = 30 + i * 7;
    ell(g, 283, y, w, 8); fill(g, 'rgba(150,136,110,0.55)'); stroke(g, 'rgba(110,98,78,0.5)', 1.8);
  }
  g.fillStyle = grad(g, 0, 330, 0, H, [[0, '#7fb069'], [1, '#4e7d4e']]);
  g.fillRect(0, 330, 238, 90); g.fillRect(330, 330, 230, 90);
  // flower beds (diff: tulip colour, left bed)
  const bed = (x0, x1, seed, tulip) => {
    const r = rng(seed);
    for (let i = 0; i < 30; i++) {
      const x = x0 + r() * (x1 - x0), y = 344 + r() * 64, s = 0.7 + (y - 344) / 64 * 0.7;
      line(g, x, y + 12 * s, x, y, '#2e6338', 2.6);
      ell(g, x - 6 * s, y + 7 * s, 7 * s, 3.4 * s, -0.6); fill(g, '#3e8d5a');
      if (i % 3 === 0) {
        poly(g, [[x - 6 * s, y - 8 * s], [x - 6 * s, y + 2 * s], [x + 6 * s, y + 2 * s], [x + 6 * s, y - 8 * s], [x + 2 * s, y - 3 * s], [x, y - 9 * s], [x - 2 * s, y - 3 * s]]);
        fill(g, tulip);
      } else flower(g, x, y - 4 * s, 7.5 * s, ['#e86a92', '#f2d24b', '#ffffff', '#b48ce0'][(r() * 4) | 0]);
    }
  };
  bed(14, 224, 21, alt ? '#7a4a8c' : '#e83a4e');
  bed(344, 546, 33, '#f07f24');

  // big palms + monstera
  const palm = (x, y, s, flip) => {
    curve(g, x, y, x + 14 * s * flip, y - 80 * s, x + 30 * s * flip, y - 150 * s, '#7a5a3a', 11 * s);
    const tx = x + 30 * s * flip, ty = y - 152 * s;
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI * (0.08 + i * 0.14);
      const ex = tx + Math.cos(a) * 86 * s, ey = ty + Math.sin(a) * 52 * s + 34 * s;
      curve(g, tx, ty, tx + Math.cos(a) * 52 * s, ty + Math.sin(a) * 58 * s - 18 * s, ex, ey, i % 2 ? '#2e7d4e' : '#3e9c5f', 7 * s);
      for (let j = 1; j < 6; j++) {
        const t = j / 6, lx = tx + (ex - tx) * t, ly = ty + (ey - ty) * t - Math.sin(t * Math.PI) * 22 * s;
        line(g, lx, ly, lx - 8 * s, ly + 13 * s, 'rgba(46,125,78,0.8)', 2.6);
        line(g, lx, ly, lx + 8 * s, ly + 13 * s, 'rgba(46,125,78,0.8)', 2.6);
      }
    }
    circ(g, tx - 8 * s, ty + 10 * s, 8 * s); fill(g, '#8a623e');
    circ(g, tx + 9 * s, ty + 12 * s, 7 * s); fill(g, '#7a5638');
  };
  palm(58, 348, 1.05, 1);
  palm(508, 352, 0.95, -1);
  const monstera = (x, y, s) => {
    for (let i = -2; i <= 2; i++) {
      curve(g, x, y, x + i * 16 * s, y - 40 * s, x + i * 26 * s, y - 74 * s, '#2e6338', 4 * s);
      ell(g, x + i * 28 * s, y - 84 * s, 24 * s, 30 * s, i * 0.35);
      fill(g, grad(g, x + i * 28 * s - 24 * s, 0, x + i * 28 * s + 24 * s, 0, [[0, '#3e9c5f'], [1, '#256b40']]));
      line(g, x + i * 28 * s, y - 110 * s, x + i * 28 * s, y - 58 * s, 'rgba(220,245,220,0.5)', 2.4);
    }
  };
  monstera(168, 356, 0.9);
  monstera(404, 360, 0.8);

  // central fountain with lily pads (diff: lily flower; diff: frog)
  shadow(g, 280, 338, 78, 12, 0.25);
  ell(g, 280, 326, 76, 19); fill(g, grad(g, 0, 307, 0, 345, [[0, '#b9cdd6'], [1, '#7d99a8']]));
  ell(g, 280, 320, 68, 16); fill(g, rgrad(g, 280, 316, 6, 70, [[0, '#d8f2f2'], [0.7, '#8fd0d8'], [1, '#5aa8bc']]));
  g.fillStyle = '#8fa9b8'; g.fillRect(272, 282, 16, 38);
  ell(g, 280, 284, 30, 9); fill(g, '#a8bfca');
  ell(g, 280, 281, 26, 7); fill(g, '#bfe6ea');
  g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 2.6;
  for (const dx of [-26, -12, 12, 26]) {
    g.beginPath(); g.moveTo(280, 272);
    g.quadraticCurveTo(280 + dx * 1.2, 284, 280 + dx * 1.9, 318); g.stroke();
  }
  circ(g, 280, 266, 7); fill(g, '#e8b64c');
  const lily = (x, y, s) => {
    g.beginPath(); g.arc(x, y, 15 * s, 0.5, TAU - 0.5); g.lineTo(x, y); g.closePath();
    fill(g, grad(g, x - 15 * s, 0, x + 15 * s, 0, [[0, '#4ea86b'], [1, '#2e7d4e']]));
  };
  lily(232, 322, 1); lily(330, 326, 0.85); lily(292, 332, 0.7);
  if (!alt) flower(g, 232, 314, 10, '#f2a0c8', '#ffd94d', 8);
  // frog on the right pad (diff: frog present)
  if (!alt) {
    ell(g, 330, 318, 11, 8); fill(g, '#5aa86b');
    circ(g, 324, 310, 4.5); fill(g, '#5aa86b'); circ(g, 336, 310, 4.5); fill(g, '#5aa86b');
    circ(g, 324, 309, 2.2); fill(g, '#ffffff'); circ(g, 336, 309, 2.2); fill(g, '#ffffff');
    circ(g, 324, 309, 1.2); fill(g, '#14202e'); circ(g, 336, 309, 1.2); fill(g, '#14202e');
    curve(g, 324, 318, 330, 322, 336, 318, '#2e6338', 2);
  }

  // butterflies (diff: butterfly colour; diff: second butterfly)
  const butterfly = (x, y, s, wing, rot) => {
    g.save(); g.translate(x, y); g.rotate(rot);
    ell(g, -13 * s, -8 * s, 14 * s, 9 * s, -0.6); fill(g, wing);
    ell(g, 13 * s, -8 * s, 14 * s, 9 * s, 0.6); fill(g, wing);
    ell(g, -11 * s, 8 * s, 11 * s, 7.5 * s, 0.5); fill(g, wing);
    ell(g, 11 * s, 8 * s, 11 * s, 7.5 * s, -0.5); fill(g, wing);
    ell(g, -13 * s, -8 * s, 6 * s, 4 * s, -0.6); fill(g, 'rgba(255,255,255,0.65)');
    ell(g, 13 * s, -8 * s, 6 * s, 4 * s, 0.6); fill(g, 'rgba(255,255,255,0.65)');
    ell(g, 0, 0, 3.6 * s, 13 * s); fill(g, '#3a2e42');
    curve(g, 0, -12 * s, -8 * s, -22 * s, -13 * s, -24 * s, '#3a2e42', 1.8);
    curve(g, 0, -12 * s, 8 * s, -22 * s, 13 * s, -24 * s, '#3a2e42', 1.8);
    g.restore();
  };
  butterfly(196, 196, 1.05, alt ? '#4a8ce0' : '#f07f24', -0.25);
  if (!alt) butterfly(388, 168, 0.8, '#b48ce0', 0.3);
  butterfly(330, 240, 0.62, '#e86a92', 0.15);

  // bench + watering can + signpost (diff: can colour; diff: sign word)
  shadow(g, 452, 404, 62, 9, 0.25);
  g.fillStyle = '#7a5638';
  for (let i = 0; i < 3; i++) g.fillRect(402, 356 + i * 11, 100, 7);
  g.fillRect(402, 390, 100, 8);
  g.fillStyle = '#3a4a42'; g.fillRect(410, 398, 8, 18); g.fillRect(486, 398, 8, 18);
  g.fillStyle = '#54382a'; g.fillRect(406, 352, 7, 40); g.fillRect(491, 352, 7, 40);
  // watering can
  ell(g, 118, 398, 22, 16); fill(g, grad(g, 96, 382, 140, 414, [[0, alt ? '#c94f4f' : '#3a9c8c'], [1, alt ? '#8c2f2f' : '#24705f']]));
  poly(g, [[100, 392], [72, 376], [76, 368], [104, 384]]); fill(g, alt ? '#a83a3a' : '#2e8b7a');
  ell(g, 74, 372, 8, 5, -0.5); fill(g, alt ? '#8c2f2f' : '#24705f');
  g.beginPath(); g.arc(118, 384, 15, Math.PI, 0); stroke(g, alt ? '#8c2f2f' : '#24705f', 4.4);
  // signpost
  g.fillStyle = '#6b4a2e'; g.fillRect(212, 356, 7, 58);
  poly(g, [[196, 358], [252, 358], [262, 368], [252, 378], [196, 378]]); fill(g, '#f4ead6');
  stroke(g, '#8a623e', 2.2);
  text(g, alt ? 'FERNS →' : 'ROSES →', 227, 369, 13.5, '#5e4028');
  // beehive by the left palm (diff: hive stripes)
  shadow(g, 168, 416, 30, 7, 0.22);
  for (let i = 0; i < 4; i++) {
    ell(g, 168, 404 - i * 13, 26 - i * 3.4, 10);
    fill(g, i % 2 ? (alt ? '#e8b64c' : '#d9a84e') : '#f2c94c');
  }
  ell(g, 168, 398, 9, 6); fill(g, '#5e4028');
  for (let i = 0; i < (alt ? 2 : 5); i++) {
    const bx = 140 + i * 15, by = 356 + (i % 2) * 14;
    ell(g, bx, by, 7, 5.5); fill(g, '#f2c94c');
    g.fillStyle = '#3a2e1c'; g.fillRect(bx - 2, by - 5, 3.4, 10);
    ell(g, bx - 2, by - 8, 6, 3.6, -0.5); fill(g, 'rgba(255,255,255,0.8)');
  }
  plate(g, 7, 0.10);
}

export const glasshouse = {
  id: 'glasshouse', name: 'Botanical Glasshouse', sub: 'Palms, lilies, and a frog', tier: 'Tricky',
  accent: '#2e9c5f', draw: drawGlasshouse,
  diffs: [
    { id: 'hanger', x: 92, y: 104, r: 42, label: 'the hanging flowers turned orange' },
    { id: 'butterfly', x: 196, y: 196, r: 40, label: 'the big butterfly turned blue' },
    { id: 'butterfly2', x: 388, y: 168, r: 36, label: 'a butterfly is missing' },
    { id: 'lily', x: 232, y: 314, r: 34, label: 'the lily flower vanished' },
    { id: 'frog', x: 330, y: 314, r: 34, label: 'the frog hopped away' },
    { id: 'tulips', x: 110, y: 378, r: 56, label: 'the tulips turned purple' },
    { id: 'can', x: 108, y: 390, r: 42, label: 'the watering can turned red' },
    { id: 'sign', x: 227, y: 368, r: 40, label: 'the signpost points elsewhere' },
    { id: 'bees', x: 176, y: 362, r: 42, label: 'three bees are missing' },
    { id: 'sun', x: 486, y: 96, r: 36, label: 'the sun shrank behind the glass' },
  ],
};

/* ------------------------------------------------------------------ */
/* 8 · The Astronomer’s Rooftop                                        */
/* ------------------------------------------------------------------ */
function drawRooftop(g, alt) {
  g.fillStyle = grad(g, 0, 0, 0, H, [[0, '#141a3e'], [0.55, '#2c3260'], [0.82, '#4a4478'], [1, '#33355e']]);
  g.fillRect(0, 0, W, H);
  stars(g, 271, 150, 300);
  // milky way band
  g.save(); g.rotate(-0.32); g.translate(-60, 30);
  for (let i = 0; i < 130; i++) {
    const r = rng(i * 3 + 1);
    circ(g, r() * 720, 60 + (r() - 0.5) * 74, 1 + r() * 1.8);
    fill(g, `rgba(230,236,255,${0.25 + r() * 0.55})`);
  }
  g.restore();
  // big moon (diff: moon — a crater / face)
  glow(g, 452, 92, 104, 'rgba(255,240,200,0.55)');
  circ(g, 452, 92, 46); fill(g, rgrad(g, 434, 74, 6, 56, [[0, '#fffbe8'], [0.75, '#f2e3ba'], [1, '#d9c48e']]));
  const crater = (x, y, r) => { circ(g, x, y, r); fill(g, 'rgba(190,168,120,0.55)'); circ(g, x - r * 0.3, y - r * 0.3, r * 0.55); fill(g, 'rgba(255,250,230,0.5)'); };
  crater(436, 78, 9); crater(468, 108, 7); crater(446, 116, 5.5);
  if (!alt) crater(474, 72, 6.5);
  // shooting star (diff: shooting star present)
  if (!alt) {
    const grd = grad(g, 96, 60, 196, 116, [[0, 'rgba(255,255,255,0)'], [1, 'rgba(255,255,255,0.95)']]);
    line(g, 96, 60, 196, 116, grd, 3.4);
    glow(g, 198, 117, 22, 'rgba(255,255,255,0.9)');
    circ(g, 198, 117, 3.6); fill(g, '#ffffff');
  }
  // constellation (diff: constellation — one star missing)
  const cons = [[84, 168], [128, 142], [172, 158], [214, 128], [252, 152], [296, 122]];
  g.strokeStyle = 'rgba(190,210,255,0.55)'; g.lineWidth = 1.8;
  g.beginPath();
  cons.forEach(([x, y], i) => { if (alt && i === 3) return; i === 0 || (alt && i === 4) ? g.moveTo(x, y) : g.lineTo(x, y); });
  g.stroke();
  cons.forEach(([x, y], i) => {
    if (alt && i === 3) return;
    glow(g, x, y, 15, 'rgba(190,215,255,0.8)');
    circ(g, x, y, 3.4); fill(g, '#ffffff');
  });
  // ringed planet (diff: planet colour)
  glow(g, 356, 76, 52, 'rgba(255,210,170,0.4)');
  circ(g, 356, 76, 21); fill(g, rgrad(g, 346, 66, 3, 26, [[0, alt ? '#b8e6d8' : '#f6cf9e'], [1, alt ? '#4a9c8c' : '#c98a5a']]));
  g.save(); g.translate(356, 76); g.rotate(-0.32);
  g.beginPath(); g.ellipse(0, 0, 40, 11, 0, 0, TAU); stroke(g, alt ? '#8fd0bc' : '#e8b87a', 5);
  g.beginPath(); g.ellipse(0, 0, 47, 13.5, 0, 0, TAU); stroke(g, 'rgba(240,220,190,0.6)', 2.6);
  g.restore();

  // city rooftops below
  const skyline = (base, tone, seed, litRatio) => {
    const r = rng(seed);
    let x = -8;
    while (x < W + 10) {
      const w = 44 + r() * 52, h = 52 + r() * 78;
      g.fillStyle = tone; g.fillRect(x, base - h, w, h);
      poly(g, [[x - 3, base - h], [x + w / 2, base - h - 17], [x + w + 3, base - h]]); fill(g, tone);
      if (r() > 0.55) g.fillRect(x + w - 16, base - h - 26, 9, 22);
      for (let wy = base - h + 12; wy < base - 12; wy += 17)
        for (let wx = x + 8; wx < x + w - 10; wx += 15)
          if (r() < litRatio) { g.fillStyle = r() > 0.25 ? '#ffd97a' : '#ffb85c'; g.fillRect(wx, wy, 7, 9); }
      x += w + 5;
    }
  };
  skyline(356, '#23264a', 51, 0.5);
  // church spire with clock (diff: spire clock lit)
  g.fillStyle = '#1c1e3e'; g.fillRect(64, 238, 40, 122);
  poly(g, [[56, 240], [84, 168], [112, 240]]); fill(g, '#181a38');
  line(g, 84, 168, 84, 148, '#e8b64c', 3); circ(g, 84, 144, 4.5); fill(g, '#ffd97a');
  circ(g, 84, 272, 15); fill(g, alt ? '#3a4066' : '#ffe9a8'); stroke(g, '#10122a', 3.4);
  line(g, 84, 272, 84, 262, '#2c2440', 3); line(g, 84, 272, 91, 276, '#2c2440', 2.6);
  windowLit(g, 74, 306, 20, 34, true, '#10122a');

  // foreground rooftop terrace
  poly(g, [[0, 420], [0, 362], [560, 344], [560, 420]]);
  fill(g, grad(g, 0, 344, 0, H, [[0, '#4a4266'], [1, '#2e2a48']]));
  for (let i = 0; i < 8; i++) line(g, i * 80 - 20, 420, i * 72 + 30, 352, 'rgba(20,16,40,0.45)', 2.6);
  g.fillStyle = '#3a3358'; g.fillRect(0, 350, W, 9);
  // balustrade
  for (let x = 12; x < W; x += 34) { rr(g, x, 322, 9, 30, 4); fill(g, '#554b78'); }
  g.fillStyle = '#665c8c'; g.fillRect(0, 318, W, 8);
  // string of bulbs along the rail (diff: one bulb dark)
  for (let i = 0; i < 13; i++) {
    const x = 26 + i * 42, y = 336 + Math.sin(i * 1.3) * 3;
    const dark = alt && i === 7;
    if (!dark) glow(g, x, y, 19, 'rgba(255,214,120,0.75)');
    circ(g, x, y, 5); fill(g, dark ? '#554b78' : '#ffe9a8');
  }

  // telescope on tripod (diff: telescope tube colour)
  shadow(g, 300, 406, 74, 10, 0.4);
  line(g, 300, 348, 262, 406, '#3a2e22', 7);
  line(g, 300, 348, 338, 406, '#3a2e22', 7);
  line(g, 300, 348, 300, 408, '#2e241a', 7);
  circ(g, 300, 346, 11); fill(g, '#8c6a3a'); stroke(g, '#5e4526', 3);
  g.save(); g.translate(300, 340); g.rotate(-0.62);
  rr(g, -72, -15, 148, 30, 13);
  fill(g, grad(g, 0, -15, 0, 15, [[0, alt ? '#7a4a8c' : '#b83a3a'], [0.5, alt ? '#9c66b4' : '#d95f4a'], [1, alt ? '#4e2e5e' : '#7e2626']]));
  g.fillStyle = '#e8b64c'; g.fillRect(-72, -15, 13, 30); g.fillRect(52, -15, 11, 30); g.fillRect(-8, -15, 9, 30);
  ell(g, 78, 0, 7, 15); fill(g, '#2c3a5e');
  ell(g, 79, 0, 4.5, 11); fill(g, '#a8d8f2');
  rr(g, -96, -6, 26, 12, 5); fill(g, '#33415e');
  circ(g, -98, 0, 6); fill(g, '#22283a');
  // finder scope
  rr(g, 6, -27, 52, 10, 5); fill(g, '#33415e');
  g.restore();
  // astronomer (diff: scarf colour)
  person(g, 188, 404, 1.14, '#2c4a6e', '#e8b48c', 'brim', '#1c2447');
  rr(g, 174, 356, 29, 10, 5); fill(g, alt ? '#f2c94c' : '#c94f4f');
  rr(g, 194, 362, 11, 30, 5); fill(g, alt ? '#d9a82e' : '#a83a3a');
  // star chart on an easel (diff: chart constellation)
  shadow(g, 128, 408, 52, 9, 0.4);
  line(g, 104, 408, 122, 318, '#5e4028', 6);
  line(g, 156, 408, 138, 318, '#5e4028', 6);
  rr(g, 92, 306, 76, 62, 5); fill(g, '#f2e8d2'); stroke(g, '#8a623e', 3.4);
  g.save(); rr(g, 97, 311, 66, 52, 3); g.clip();
  g.fillStyle = '#23264e'; g.fillRect(97, 311, 66, 52);
  const chart = [[108, 348], [122, 330], [138, 340], [150, 322]];
  g.strokeStyle = 'rgba(190,210,255,0.8)'; g.lineWidth = 1.8;
  g.beginPath();
  chart.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y));
  g.stroke();
  chart.forEach(([x, y]) => { circ(g, x, y, 2.8); fill(g, '#ffffff'); });
  if (!alt) { circ(g, 156, 350, 9); fill(g, '#f2e3ba'); circ(g, 160, 346, 8); fill(g, '#23264e'); }
  else { circ(g, 156, 350, 7); fill(g, '#f2a0c8'); }
  const rc = rng(91);
  for (let i = 0; i < 26; i++) { circ(g, 100 + rc() * 60, 314 + rc() * 46, 1.3); fill(g, 'rgba(255,255,255,0.85)'); }
  g.restore();
  // owl on the rail (diff: owl — eyes open / asleep)
  g.save(); g.translate(466, 318);
  ell(g, 0, -22, 19, 25); fill(g, grad(g, -19, -47, 19, 3, [[0, '#9a7a52'], [1, '#5e4630']]));
  ell(g, 0, -14, 12, 16); fill(g, '#e8d8ba');
  for (let i = 0; i < 4; i++) curve(g, -8, -24 + i * 8, 0, -19 + i * 8, 8, -24 + i * 8, 'rgba(120,90,60,0.7)', 2.2);
  poly(g, [[-16, -42], [-19, -56], [-6, -46]]); fill(g, '#7a5c3e');
  poly(g, [[16, -42], [19, -56], [6, -46]]); fill(g, '#7a5c3e');
  circ(g, -8, -36, 8.5); fill(g, '#f4ead6'); circ(g, 8, -36, 8.5); fill(g, '#f4ead6');
  if (alt) {
    curve(g, -13, -36, -8, -32, -3, -36, '#3a2c1e', 2.6);
    curve(g, 3, -36, 8, -32, 13, -36, '#3a2c1e', 2.6);
  } else {
    circ(g, -8, -36, 4.2); fill(g, '#f2a541'); circ(g, 8, -36, 4.2); fill(g, '#f2a541');
    circ(g, -8, -36, 2); fill(g, '#1c1408'); circ(g, 8, -36, 2); fill(g, '#1c1408');
  }
  poly(g, [[-4, -29], [4, -29], [0, -23]]); fill(g, '#e8a13c');
  ell(g, -19, -20, 7, 17, 0.25); fill(g, '#7a5c3e');
  ell(g, 19, -20, 7, 17, -0.25); fill(g, '#7a5c3e');
  line(g, -7, 2, -7, 8, '#e8a13c', 3); line(g, 7, 2, 7, 8, '#e8a13c', 3);
  g.restore();
  // cat + mug of cocoa (diff: mug steam / cat tail) — cat tail flip
  cat(g, 396, 408, 0.9, '#23263e', 1);
  rr(g, 160, 388, 20, 17, 4); fill(g, '#c94f6d');
  g.beginPath(); g.arc(183, 396, 7, -1.2, 1.2); stroke(g, '#c94f6d', 3.6);
  ell(g, 170, 388, 10, 3.4); fill(g, '#6b4226');
  curve(g, 170, 382, 164, 370, 172, 360, 'rgba(255,255,255,0.8)', 2.8);
  plate(g, 8, 0.26);
}

export const rooftop = {
  id: 'rooftop', name: 'The Astronomer’s Rooftop', sub: 'Last plate, hardest sky', tier: 'Expert',
  accent: '#7a6fd0', draw: drawRooftop,
  diffs: [
    { id: 'shooting', x: 160, y: 92, r: 52, label: 'the shooting star is gone' },
    { id: 'constellation', x: 214, y: 128, r: 36, label: 'a constellation star is missing' },
    { id: 'planet', x: 356, y: 76, r: 44, label: 'the ringed planet turned green' },
    { id: 'crater', x: 474, y: 72, r: 34, label: 'a moon crater vanished' },
    { id: 'spireclock', x: 84, y: 272, r: 34, label: 'the spire clock went dark' },
    { id: 'bulb', x: 320, y: 336, r: 32, label: 'a rail bulb went out' },
    { id: 'telescope', x: 308, y: 316, r: 52, label: 'the telescope turned purple' },
    { id: 'scarf', x: 188, y: 366, r: 36, label: 'the astronomer’s scarf turned yellow' },
    { id: 'chart', x: 156, y: 350, r: 32, label: 'the chart’s moon became a planet' },
    { id: 'owl', x: 466, y: 282, r: 42, label: 'the owl fell asleep' },
  ],
};
