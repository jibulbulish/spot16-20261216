// SPDX-License-Identifier: MIT
// Mirrorwick Atelier — shared painter's kit.
// Every scene is drawn twice from the same code (original / altered), so the
// two pictures can only differ where a scene deliberately changes something.
// Deterministic seeded detail (grain, stars, cobbles, book spines) is seeded
// per scene, never per side, which keeps both panels pixel-identical apart
// from the ten planted differences.

export const W = 560, H = 420;

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const TAU = Math.PI * 2;

export function grad(g, x0, y0, x1, y1, stops) {
  const gr = g.createLinearGradient(x0, y0, x1, y1);
  for (const [o, c] of stops) gr.addColorStop(o, c);
  return gr;
}
export function rgrad(g, x, y, r0, r1, stops) {
  const gr = g.createRadialGradient(x, y, r0, x, y, r1);
  for (const [o, c] of stops) gr.addColorStop(o, c);
  return gr;
}
export function rr(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}
export function circ(g, x, y, r) { g.beginPath(); g.arc(x, y, r, 0, TAU); }
export function ell(g, x, y, rx, ry, rot = 0) { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, TAU); }
export function poly(g, pts) {
  g.beginPath();
  g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
  g.closePath();
}
export function fill(g, style) { g.fillStyle = style; g.fill(); }
export function stroke(g, style, lw = 2) { g.strokeStyle = style; g.lineWidth = lw; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); }
export function line(g, x1, y1, x2, y2, style, lw = 2) {
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); stroke(g, style, lw);
}
export function curve(g, x1, y1, cx, cy, x2, y2, style, lw = 2) {
  g.beginPath(); g.moveTo(x1, y1); g.quadraticCurveTo(cx, cy, x2, y2); stroke(g, style, lw);
}
export function shadow(g, x, y, rx, ry, alpha = 0.22) {
  ell(g, x, y, rx, ry); fill(g, `rgba(20,16,40,${alpha})`);
}
export function glow(g, x, y, r, color, alpha = 0.5) {
  circ(g, x, y, r);
  fill(g, rgrad(g, x, y, 0, r, [[0, color], [1, 'rgba(0,0,0,0)']]));
  g.globalAlpha = 1;
}
export function text(g, s, x, y, size, color, align = 'center', weight = 700, font = 'Georgia, serif') {
  g.font = `${weight} ${size}px ${font}`;
  g.textAlign = align; g.textBaseline = 'middle';
  g.fillStyle = color; g.fillText(s, x, y);
}

// Paper grain + soft vignette: the illustrated-plate finish on every scene.
export function plate(g, seed, dark = 0.16) {
  const r = rng(seed * 7919 + 13);
  g.save();
  for (let i = 0; i < 900; i++) {
    const x = r() * W, y = r() * H;
    g.fillStyle = r() > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(10,8,30,0.05)';
    g.fillRect(x, y, 1.6, 1.6);
  }
  const v = rgrad(g, W / 2, H / 2, H * 0.42, H * 0.95, [[0, 'rgba(0,0,0,0)'], [1, `rgba(8,6,26,${dark})`]]);
  g.fillStyle = v; g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(255,244,214,0.35)'; g.lineWidth = 2;
  g.strokeRect(1, 1, W - 2, H - 2);
  g.restore();
}

export function stars(g, seed, n, yMax, color = '#fff7dd') {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const x = r() * W, y = r() * yMax, s = 0.8 + r() * 1.9;
    g.globalAlpha = 0.35 + r() * 0.65;
    circ(g, x, y, s); fill(g, color);
    if (s > 2.1) { line(g, x - s * 3, y, x + s * 3, y, color, 1); line(g, x, y - s * 3, x, y + s * 3, color, 1); }
  }
  g.globalAlpha = 1;
}

export function cloud(g, x, y, s, color, alpha = 0.9) {
  g.save(); g.globalAlpha = alpha; g.fillStyle = color;
  ell(g, x, y, 34 * s, 15 * s); g.fill();
  ell(g, x - 26 * s, y + 5 * s, 24 * s, 12 * s); g.fill();
  ell(g, x + 27 * s, y + 5 * s, 26 * s, 13 * s); g.fill();
  ell(g, x + 2 * s, y - 9 * s, 24 * s, 14 * s); g.fill();
  g.restore();
}

export function bird(g, x, y, s, color) {
  curve(g, x - 10 * s, y, x - 4 * s, y - 6 * s, x, y, color, 2.2 * s);
  curve(g, x, y, x + 4 * s, y - 6 * s, x + 10 * s, y, color, 2.2 * s);
}

// A hanging paper lantern with ribs, tassel and warm core.
export function lantern(g, x, y, r, body, rib, lit = true) {
  if (lit) glow(g, x, y, r * 2.6, 'rgba(255,190,90,0.55)');
  line(g, x, y - r - 14, x, y - r, 'rgba(30,24,50,0.8)', 2);
  ell(g, x, y, r, r * 0.88); fill(g, lit ? rgrad(g, x - r * 0.3, y - r * 0.3, 2, r * 1.25, [[0, '#fff3cf'], [0.45, body], [1, rib]]) : body);
  g.save(); ell(g, x, y, r, r * 0.88); g.clip();
  g.strokeStyle = rib; g.globalAlpha = 0.55; g.lineWidth = 1.4;
  for (const k of [-0.66, -0.33, 0, 0.33, 0.66]) {
    g.beginPath(); g.ellipse(x, y, Math.abs(k) * r + 2, r * 0.88, 0, 0, TAU); g.stroke();
  }
  g.restore(); g.globalAlpha = 1;
  rr(g, x - r * 0.34, y - r * 0.98, r * 0.68, 6, 2); fill(g, '#5b3a2a');
  rr(g, x - r * 0.34, y + r * 0.86, r * 0.68, 6, 2); fill(g, '#5b3a2a');
  line(g, x, y + r * 0.92, x, y + r * 1.45, '#c94f4f', 2.4);
  circ(g, x, y + r * 1.5, 3); fill(g, '#e8b64c');
}

// Round-canopy tree with layered foliage blobs and trunk shading.
export function tree(g, x, y, s, greens, seed = 1) {
  const r = rng(seed);
  shadow(g, x, y + 4, 34 * s, 8 * s, 0.2);
  poly(g, [[x - 6 * s, y], [x + 6 * s, y], [x + 3 * s, y - 52 * s], [x - 3 * s, y - 52 * s]]);
  fill(g, grad(g, x - 6 * s, 0, x + 6 * s, 0, [[0, '#4a3226'], [0.5, '#7a5638'], [1, '#3c281e']]));
  curve(g, x, y - 40 * s, x - 20 * s, y - 58 * s, x - 30 * s, y - 72 * s, '#54382a', 5 * s);
  curve(g, x, y - 44 * s, x + 18 * s, y - 60 * s, x + 28 * s, y - 76 * s, '#54382a', 5 * s);
  const blobs = [[0, -96, 40], [-34, -76, 30], [34, -78, 31], [-16, -112, 30], [18, -114, 29], [0, -74, 34]];
  for (const [dx, dy, rad] of blobs) {
    circ(g, x + dx * s, y + dy * s, rad * s);
    fill(g, rgrad(g, x + (dx - 10) * s, y + (dy - 12) * s, 4, rad * s * 1.3, [[0, greens[0]], [0.6, greens[1]], [1, greens[2]]]));
  }
  for (let i = 0; i < 46; i++) {
    const a = r() * TAU, d = r() * 52 * s;
    circ(g, x + Math.cos(a) * d, y - 92 * s + Math.sin(a) * d * 0.72, 2.4 * s);
    fill(g, r() > 0.5 ? 'rgba(255,255,220,0.20)' : 'rgba(0,40,10,0.18)');
  }
}

// Sitting cat silhouette with tail curve; flip mirrors the tail.
export function cat(g, x, y, s, color, flip = 1, eyes = '#ffd97a') {
  g.save(); g.translate(x, y); g.scale(flip * s, s);
  shadow(g, 0, 2, 26, 6, 0.25);
  curve(g, 14, -4, 34, -2, 32, -26, color, 7);
  ell(g, 0, -16, 17, 19); fill(g, color);
  circ(g, -4, -40, 13); fill(g, color);
  poly(g, [[-15, -48], [-13, -62], [-4, -52]]); fill(g, color);
  poly(g, [[2, -52], [8, -63], [10, -48]]); fill(g, color);
  ell(g, -10, -2, 12, 5); fill(g, color);
  circ(g, -9, -41, 2.1); fill(g, eyes);
  circ(g, 1, -41, 2.1); fill(g, eyes);
  line(g, -16, -34, -24, -35, 'rgba(255,255,255,0.5)', 1);
  line(g, 6, -34, 14, -35, 'rgba(255,255,255,0.5)', 1);
  g.restore();
}

// Little standing figure: coat, head, hat options — market crowds, platforms.
export function person(g, x, y, s, coat, skin = '#e8b48c', hat = null, hatColor = '#33415e') {
  shadow(g, x, y + 2, 13 * s, 4 * s, 0.22);
  poly(g, [[x - 9 * s, y], [x + 9 * s, y], [x + 6 * s, y - 34 * s], [x - 6 * s, y - 34 * s]]);
  fill(g, grad(g, x - 9 * s, 0, x + 9 * s, 0, [[0, coat], [1, 'rgba(0,0,0,0.28)']]));
  g.fillStyle = coat; g.fillRect(x - 9 * s, y - 2 * s, 18 * s, 2 * s);
  circ(g, x, y - 42 * s, 8 * s); fill(g, skin);
  if (hat === 'cap') { ell(g, x, y - 47 * s, 9 * s, 5 * s); fill(g, hatColor); g.fillRect(x, y - 48 * s, 12 * s, 3 * s); }
  else if (hat === 'brim') { ell(g, x, y - 48 * s, 14 * s, 4 * s); fill(g, hatColor); rr(g, x - 8 * s, y - 58 * s, 16 * s, 11 * s, 3 * s); fill(g, hatColor); }
  else if (hat === 'bun') { circ(g, x, y - 51 * s, 5 * s); fill(g, hatColor); ell(g, x, y - 46 * s, 8.4 * s, 6 * s); fill(g, hatColor); }
  else { ell(g, x, y - 47 * s, 8.2 * s, 5.5 * s); fill(g, hatColor); }
  line(g, x - 7 * s, y - 30 * s, x - 13 * s, y - 14 * s, coat, 5 * s);
  line(g, x + 7 * s, y - 30 * s, x + 13 * s, y - 14 * s, coat, 5 * s);
}

// Striped market awning with scalloped valance.
export function awning(g, x, y, w, h, c1, c2) {
  const n = Math.max(4, Math.round(w / 22));
  for (let i = 0; i < n; i++) {
    poly(g, [[x + (w / n) * i, y], [x + (w / n) * (i + 1), y], [x + (w / n) * (i + 1) + 8, y + h], [x + (w / n) * i - 8, y + h]]);
    fill(g, i % 2 ? c2 : c1);
  }
  for (let i = 0; i < n; i++) {
    const cx = x + (w / n) * (i + 0.5);
    g.beginPath(); g.arc(cx, y + h, w / n / 2, 0, Math.PI); fill(g, i % 2 ? c2 : c1);
  }
  line(g, x - 8, y + h, x + w + 8, y + h, 'rgba(40,26,20,0.35)', 2);
}

// Wooden crate with planks and diagonal brace; contents drawn by caller first.
export function crate(g, x, y, w, h, tone = '#9a6b42') {
  rr(g, x, y, w, h, 3); fill(g, grad(g, x, y, x, y + h, [[0, tone], [1, '#6e4a2c']]));
  g.strokeStyle = 'rgba(50,32,18,0.55)'; g.lineWidth = 2; g.strokeRect(x + 2, y + 2, w - 4, h - 4);
  line(g, x + 3, y + h / 2, x + w - 3, y + h / 2, 'rgba(50,32,18,0.4)', 2);
  line(g, x + 3, y + 3, x + w - 3, y + h - 3, 'rgba(50,32,18,0.30)', 3);
}

// Glowing window with cross frame and warm gradient.
export function windowLit(g, x, y, w, h, lit = true, frame = '#3a2c22') {
  rr(g, x - 3, y - 3, w + 6, h + 6, 4); fill(g, frame);
  rr(g, x, y, w, h, 2);
  fill(g, lit ? grad(g, x, y, x, y + h, [[0, '#ffe9b0'], [0.6, '#ffb85c'], [1, '#e07f3a']])
              : grad(g, x, y, x, y + h, [[0, '#2c3a5e'], [1, '#141d33']]));
  line(g, x + w / 2, y, x + w / 2, y + h, frame, 3);
  line(g, x, y + h / 2, x + w, y + h / 2, frame, 3);
  if (lit) glow(g, x + w / 2, y + h / 2, w * 1.15, 'rgba(255,180,80,0.35)');
}

// Bunting string between two points with triangular flags.
export function bunting(g, x1, y1, x2, y2, sag, colors, n = 9, skip = -1) {
  g.beginPath(); g.moveTo(x1, y1);
  g.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  stroke(g, 'rgba(40,32,60,0.75)', 2);
  for (let i = 0; i < n; i++) {
    if (i === skip) continue;
    const t = (i + 0.5) / n;
    const qx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const qy = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    poly(g, [[qx - 9, qy], [qx + 9, qy], [qx, qy + 20]]);
    fill(g, colors[i % colors.length]);
    poly(g, [[qx, qy], [qx + 9, qy], [qx, qy + 20]]);
    fill(g, 'rgba(0,0,0,0.14)');
  }
}

// Flower with petals around a centre.
export function flower(g, x, y, r, petal, centre = '#ffd94d', petals = 6) {
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * TAU;
    ell(g, x + Math.cos(a) * r * 0.72, y + Math.sin(a) * r * 0.72, r * 0.62, r * 0.4, a);
    fill(g, petal);
  }
  circ(g, x, y, r * 0.42); fill(g, centre);
}

// Leaf sprig: stem with alternating leaves.
export function sprig(g, x, y, s, color, lean = 0) {
  curve(g, x, y, x + lean * s, y - 30 * s, x + lean * 2 * s, y - 58 * s, '#2e6b3e', 3 * s);
  for (let i = 0; i < 5; i++) {
    const t = i / 5, ly = y - 10 * s - t * 44 * s, lx = x + lean * s * t * 2;
    ell(g, lx - 11 * s, ly, 13 * s, 6 * s, -0.6); fill(g, color);
    ell(g, lx + 11 * s, ly - 5 * s, 13 * s, 6 * s, 0.6); fill(g, color);
  }
}
