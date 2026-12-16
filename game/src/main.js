// SPDX-License-Identifier: MIT
// Mirrorwick Atelier — game logic.
// Gallery of eight plates; each plate is painted twice (original / altered)
// by the same painter, and the ten planted differences are marked by
// clicking either twin. Streaks, hints, a magnifying lens, a relaxed and a
// timed mode, full keyboard play, and progress kept in localStorage.
// No network, no sound, no assets: everything is drawn in code.

import { SCENES, TOTAL_DIFFS } from './scenes.js';
import { W, H } from './paint.js';

const $ = (id) => document.getElementById(id);
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
const TIME_LIMIT = { Gentle: 240, Moderate: 210, Tricky: 180, Expert: 150 };
const params = new URLSearchParams(location.search);
const SHOT = params.get('shot');

const store = {
  load() {
    try { return JSON.parse(localStorage.getItem('mirrorwick') || '{}'); } catch { return {}; }
  },
  save(v) { try { localStorage.setItem('mirrorwick', JSON.stringify(v)); } catch { /* private mode */ } },
};
const progress = store.load();           // { stars: {sceneId: n}, best: {sceneId: score} }
progress.stars = progress.stars || {};
progress.best = progress.best || {};

const st = {
  mode: 'relaxed',          // 'relaxed' | 'timed'
  view: 'gallery',          // 'gallery' | 'play'
  scene: 0,
  found: new Set(),
  foundAt: {},              // id -> timestamp ms (ring pop animation)
  score: 0, streak: 0, bestStreak: 0, mistakes: 0, hintsLeft: 3, hintsUsed: 0,
  startedAt: 0, elapsed: 0, frozen: false, finished: false,
  hintId: null, hintUntil: 0,
  wrongMarks: [],           // {side,x,y,until}
  popups: [],               // {side,x,y,text,until}
  lensOn: false, lens: null,          // {side,x,y}
  reticle: { side: 0, x: W / 2, y: H / 2, visible: false },
};

const sceneCanvases = [$('scene-0'), $('scene-1')];
const overlays = [$('overlay-0'), $('overlay-1')];
const frames = [$('frame-0'), $('frame-1')];

/* ---------------- painting ---------------- */
function paintScene(canvas, scene, alt) {
  const g = canvas.getContext('2d');
  g.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
  scene.draw(g, alt);
}
function paintPlate() {
  const scene = SCENES[st.scene];
  paintScene(sceneCanvases[0], scene, false);
  paintScene(sceneCanvases[1], scene, true);
}

/* ---------------- gallery ---------------- */
function buildGallery() {
  const wrap = $('cards');
  wrap.innerHTML = '';
  SCENES.forEach((scene, i) => {
    const stars = progress.stars[scene.id] || 0;
    const card = document.createElement('button');
    card.className = 'card';
    card.type = 'button';
    card.setAttribute('aria-label', `Play plate ${ROMAN[i]}: ${scene.name}, ${scene.tier}, ten differences`);
    card.innerHTML = `
      <canvas width="560" height="420"></canvas>
      <div class="row"><span class="num">Plate ${ROMAN[i]}</span><span class="name">${scene.name}</span></div>
      <div class="sub">${scene.sub}</div>
      <div class="meta"><span class="tier">${scene.tier} · 10 to find</span>
      <span class="stars">${'★'.repeat(stars)}<span class="off">${'★'.repeat(3 - stars)}</span></span></div>`;
    card.addEventListener('click', () => startScene(i));
    wrap.appendChild(card);
    paintScene(card.querySelector('canvas'), scene, false);
  });
  const done = SCENES.filter((s) => (progress.stars[s.id] || 0) > 0).length;
  $('progress-pill').innerHTML = done === SCENES.length
    ? `Atelier complete <b>${TOTAL_DIFFS} / ${TOTAL_DIFFS} found</b>`
    : `Plates finished <b>${done} / ${SCENES.length}</b>`;
}

/* ---------------- play state ---------------- */
function startScene(i) {
  st.scene = i;
  st.view = 'play';
  st.found = new Set();
  st.foundAt = {};
  st.score = 0; st.streak = 0; st.bestStreak = 0;
  st.mistakes = 0; st.hintsLeft = 3; st.hintsUsed = 0;
  st.elapsed = 0; st.elapsedOffset = 0; st.startedAt = performance.now();
  st.finished = false; st.hintId = null;
  st.wrongMarks = []; st.popups = [];
  st.reticle = { side: 0, x: W / 2, y: H / 2, visible: false };
  $('gallery').style.display = 'none';
  $('play').style.display = 'block';
  $('veil').classList.remove('show');
  const scene = SCENES[i];
  $('hud-num').textContent = `Plate ${ROMAN[i]}`;
  $('hud-name').textContent = scene.name;
  $('hud-time-k').textContent = st.mode === 'timed' ? 'time left' : 'time';
  $('btn-prev').disabled = i === 0;
  $('btn-next').disabled = i === SCENES.length - 1;
  paintPlate();
  toast(`${scene.name} — ten differences are hiding. Click either picture.`);
  syncHud();
  announce(`${scene.name}. Ten differences to find.`);
}

function toGallery() {
  st.view = 'gallery';
  $('play').style.display = 'none';
  $('gallery').style.display = 'block';
  $('veil').classList.remove('show');
  buildGallery();
}

function timeLeft() {
  return TIME_LIMIT[SCENES[st.scene].tier] - st.elapsed;
}
function fmt(sec) {
  sec = Math.max(0, Math.round(sec));
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
}

function syncHud() {
  const scene = SCENES[st.scene];
  const remain = scene.diffs.length - st.found.size;
  $('hud-remain').textContent = remain;
  $('hud-score').textContent = st.score.toLocaleString('en-US');
  $('hud-streak').textContent = `×${st.streak}`;
  $('hud-miss').textContent = st.mistakes;
  $('hint-cnt').textContent = `×${st.hintsLeft}`;
  $('btn-hint').disabled = st.hintsLeft === 0 || st.finished;
  const pips = $('hud-pips');
  if (pips.children.length !== scene.diffs.length) {
    pips.innerHTML = scene.diffs.map(() => '<span class="pip"></span>').join('');
  }
  [...pips.children].forEach((p, i) => p.classList.toggle('on', i < st.found.size));
  const t = st.mode === 'timed' ? timeLeft() : st.elapsed;
  $('hud-time').textContent = fmt(t);
  $('hud-time').classList.toggle('warn', st.mode === 'timed' && t <= 30 && !st.finished);
}

function toast(msg, bad = false) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.toggle('bad', bad);
}
function announce(msg) { $('status').textContent = msg; }

/* ---------------- marking ---------------- */
function mark(side, x, y) {
  if (st.view !== 'play' || st.finished) return;
  const scene = SCENES[st.scene];
  const hit = scene.diffs.find((d) => !st.found.has(d.id) &&
    Math.hypot(d.x - x, d.y - y) <= Math.max(d.r, 26));
  const now = performance.now();
  if (hit) {
    st.found.add(hit.id);
    st.foundAt[hit.id] = now;
    if (st.hintId === hit.id) st.hintId = null;
    st.streak += 1;
    st.bestStreak = Math.max(st.bestStreak, st.streak);
    const gained = 100 + (st.streak - 1) * 20;
    st.score += gained;
    for (const s of [0, 1]) st.popups.push({ side: s, x: hit.x, y: hit.y - hit.r - 6, text: `+${gained}`, until: now + 1300 });
    const remain = scene.diffs.length - st.found.size;
    toast(remain === 0
      ? `Found it — ${hit.label}. That was the last one!`
      : `Found it — ${hit.label}.  ${remain} still hiding.`);
    announce(`Found: ${hit.label}. ${remain} remaining.`);
    if (remain === 0) finishPlate(true);
  } else {
    const already = scene.diffs.some((d) => st.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= Math.max(d.r, 26));
    if (already) { toast('That one is already ringed — keep looking.'); return; }
    st.mistakes += 1;
    st.streak = 0;
    st.score = Math.max(0, st.score - 25);
    if (st.mode === 'timed') { st.elapsed += 5; st.elapsedOffset = (st.elapsedOffset || 0) + 5; }
    st.wrongMarks.push({ side, x, y, until: now + 900 });
    frames[side].classList.remove('shake');
    void frames[side].offsetWidth;
    frames[side].classList.add('shake');
    toast(st.mode === 'timed' ? 'Not there — five seconds gone. Compare again…' : 'Not there — compare again…', true);
    announce('Not a difference.');
  }
  syncHud();
}

function useHint() {
  if (st.view !== 'play' || st.finished || st.hintsLeft === 0) return;
  const scene = SCENES[st.scene];
  const left = scene.diffs.filter((d) => !st.found.has(d.id));
  if (!left.length) return;
  const pick = left[Math.floor(Math.random() * left.length)];
  st.hintsLeft -= 1;
  st.hintsUsed += 1;
  st.score = Math.max(0, st.score - 50);
  st.hintId = pick.id;
  st.hintUntil = performance.now() + 2800;
  const where = `${pick.y < H / 3 ? 'upper' : pick.y > (2 * H) / 3 ? 'lower' : 'middle'} ${pick.x < W / 3 ? 'left' : pick.x > (2 * W) / 3 ? 'right' : 'centre'}`;
  toast(`Hint: look in the ${where} of the plate… (−50)`);
  announce(`Hint: look in the ${where}.`);
  syncHud();
}

function starsFor() {
  const faults = st.mistakes + st.hintsUsed * 2;
  if (faults <= 1) return 3;
  if (faults <= 5) return 2;
  return 1;
}

function finishPlate(won) {
  st.finished = true;
  const scene = SCENES[st.scene];
  if (won && st.mode === 'timed') st.score += Math.max(0, Math.round(timeLeft())) * 5;
  const stars = won ? starsFor() : 0;
  if (won && !SHOT) {
    progress.stars[scene.id] = Math.max(progress.stars[scene.id] || 0, stars);
    progress.best[scene.id] = Math.max(progress.best[scene.id] || 0, st.score);
    store.save(progress);
  }
  const allDone = SCENES.every((s) => (progress.stars[s.id] || 0) > 0);
  $('sheet-title').textContent = won
    ? (allDone && st.scene === SCENES.length - 1 ? 'The atelier is complete!' : 'Plate complete!')
    : 'Time’s up';
  $('sheet-sub').textContent = won
    ? `${scene.name} — all ten differences found.`
    : `${scene.name} — ${scene.diffs.length - st.found.size} differences stayed hidden.`;
  $('sheet-stars').innerHTML = `${'★'.repeat(stars)}<span class="off">${'★'.repeat(3 - stars)}</span>`;
  $('sheet-table').innerHTML = `
    <tr><td>Score</td><td>${st.score.toLocaleString('en-US')}</td></tr>
    <tr><td>Time</td><td>${fmt(st.elapsed)}${st.mode === 'timed' && won ? ` (${fmt(timeLeft())} to spare)` : ''}</td></tr>
    <tr><td>Best streak</td><td>×${st.bestStreak}</td></tr>
    <tr><td>Mistakes</td><td>${st.mistakes}</td></tr>
    <tr><td>Hints used</td><td>${st.hintsUsed}</td></tr>
    ${progress.best[scene.id] ? `<tr><td>Best on this plate</td><td>${progress.best[scene.id].toLocaleString('en-US')}</td></tr>` : ''}`;
  $('sheet-next').style.display = st.scene < SCENES.length - 1 ? '' : 'none';
  $('sheet-next').textContent = won ? 'Next plate →' : 'Skip to next plate →';
  setTimeout(() => $('veil').classList.add('show'), SHOT ? 0 : 650);
  syncHud();
}

/* ---------------- overlay rendering ---------------- */
function drawOverlay(side, now) {
  const canvas = overlays[side];
  const g = canvas.getContext('2d');
  g.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
  g.clearRect(0, 0, W, H);
  const scene = SCENES[st.scene];

  // magnifying lens under the rings
  if (st.lensOn && st.lens && st.lens.side === side) {
    const { x, y } = st.lens, R = 74, zoom = 2.1;
    g.save();
    g.beginPath(); g.arc(x, y, R, 0, Math.PI * 2); g.clip();
    g.drawImage(sceneCanvases[side],
      (x - R / zoom) * 2, (y - R / zoom) * 2, (2 * R / zoom) * 2, (2 * R / zoom) * 2,
      x - R, y - R, 2 * R, 2 * R);
    g.restore();
    g.beginPath(); g.arc(x, y, R, 0, Math.PI * 2);
    g.strokeStyle = '#e8b64c'; g.lineWidth = 4; g.stroke();
    g.beginPath(); g.arc(x, y, R + 4, 0, Math.PI * 2);
    g.strokeStyle = 'rgba(58,38,8,0.85)'; g.lineWidth = 3; g.stroke();
    g.beginPath();
    g.moveTo(x + R * 0.72, y + R * 0.72); g.lineTo(x + R * 1.12, y + R * 1.12);
    g.strokeStyle = '#8a623e'; g.lineWidth = 11; g.lineCap = 'round'; g.stroke();
  }

  // hint pulse
  if (st.hintId && now < st.hintUntil) {
    const d = scene.diffs.find((v) => v.id === st.hintId);
    if (d) {
      const t = (now % 900) / 900;
      for (const [r, a] of [[d.r + 14 + t * 26, 0.85 * (1 - t)], [d.r + 10, 0.9]]) {
        g.beginPath(); g.arc(d.x, d.y, r, 0, Math.PI * 2);
        g.strokeStyle = `rgba(255,217,122,${a})`; g.lineWidth = 3.4;
        g.setLineDash([9, 7]); g.stroke(); g.setLineDash([]);
      }
    }
  }

  // found rings on both twins
  for (const d of scene.diffs) {
    if (!st.found.has(d.id)) continue;
    const age = Math.min(1, (now - (st.foundAt[d.id] || 0)) / 320);
    const pop = 1 + Math.sin(age * Math.PI) * 0.22;
    const r = (d.r + 7) * pop;
    g.beginPath(); g.arc(d.x, d.y, r, 0, Math.PI * 2);
    g.strokeStyle = 'rgba(20,60,36,0.85)'; g.lineWidth = 6.5; g.stroke();
    g.beginPath(); g.arc(d.x, d.y, r, 0, Math.PI * 2);
    g.strokeStyle = '#3ddc84'; g.lineWidth = 3.6; g.stroke();
    g.beginPath(); g.arc(d.x + r * 0.72, d.y - r * 0.72, 11, 0, Math.PI * 2);
    g.fillStyle = '#1e9c5a'; g.fill();
    g.strokeStyle = '#d8ffe8'; g.lineWidth = 2.6;
    g.beginPath();
    g.moveTo(d.x + r * 0.72 - 5, d.y - r * 0.72);
    g.lineTo(d.x + r * 0.72 - 1.5, d.y - r * 0.72 + 4);
    g.lineTo(d.x + r * 0.72 + 5.5, d.y - r * 0.72 - 4.5);
    g.stroke();
  }

  // wrong-click crosses
  st.wrongMarks = st.wrongMarks.filter((m) => now < m.until);
  for (const m of st.wrongMarks) {
    if (m.side !== side) continue;
    const a = Math.max(0, (m.until - now) / 900);
    g.strokeStyle = `rgba(255,90,110,${a})`; g.lineWidth = 5; g.lineCap = 'round';
    g.beginPath();
    g.moveTo(m.x - 13, m.y - 13); g.lineTo(m.x + 13, m.y + 13);
    g.moveTo(m.x + 13, m.y - 13); g.lineTo(m.x - 13, m.y + 13);
    g.stroke();
  }

  // score popups
  st.popups = st.popups.filter((p) => now < p.until);
  for (const p of st.popups) {
    if (p.side !== side) continue;
    const t = 1 - (p.until - now) / 1300;
    g.font = '700 25px Georgia, serif';
    g.textAlign = 'center';
    g.globalAlpha = 1 - t * t;
    g.lineWidth = 5; g.strokeStyle = 'rgba(24,40,24,0.9)';
    g.strokeText(p.text, p.x, p.y - t * 34);
    g.fillStyle = '#b8ffd8';
    g.fillText(p.text, p.x, p.y - t * 34);
    g.globalAlpha = 1;
  }

  // keyboard reticle
  if (st.reticle.visible && st.reticle.side === side && !st.finished) {
    const { x, y } = st.reticle;
    g.strokeStyle = '#ffd97a'; g.lineWidth = 3;
    g.beginPath(); g.arc(x, y, 21, 0, Math.PI * 2); g.stroke();
    g.beginPath();
    for (const [dx, dy] of [[-30, 0], [30, 0], [0, -30], [0, 30]]) {
      g.moveTo(x + dx * 0.72, y + dy * 0.72); g.lineTo(x + dx, y + dy);
    }
    g.stroke();
    g.beginPath(); g.arc(x, y, 3, 0, Math.PI * 2);
    g.fillStyle = '#ffd97a'; g.fill();
  }
}

let lastTick = 0;
function loop(now) {
  requestAnimationFrame(loop);
  if (st.view !== 'play') return;
  if (!st.frozen && !st.finished) {
    st.elapsed = (now - st.startedAt) / 1000 + (st.elapsedOffset || 0);
    if (st.mode === 'timed' && timeLeft() <= 0) { st.elapsed = TIME_LIMIT[SCENES[st.scene].tier]; finishPlate(false); }
  }
  if (now - lastTick > 200) { lastTick = now; syncHud(); }
  drawOverlay(0, now);
  drawOverlay(1, now);
}

/* ---------------- input ---------------- */
function canvasPoint(canvas, ev) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((ev.clientX - rect.left) / rect.width) * W,
    y: ((ev.clientY - rect.top) / rect.height) * H,
  };
}
sceneCanvases.forEach((canvas, side) => {
  canvas.addEventListener('pointerdown', (ev) => {
    const p = canvasPoint(canvas, ev);
    st.reticle = { side, x: p.x, y: p.y, visible: false };
    mark(side, p.x, p.y);
  });
  canvas.addEventListener('pointermove', (ev) => {
    const p = canvasPoint(canvas, ev);
    st.lens = { side, x: p.x, y: p.y };
  });
  canvas.addEventListener('pointerleave', () => { if (st.lens && st.lens.side === side) st.lens = null; });
});

document.addEventListener('keydown', (ev) => {
  if (st.view !== 'play') return;
  const step = ev.shiftKey ? 34 : 15;
  const r = st.reticle;
  const keys = {
    ArrowLeft: () => { r.x = Math.max(8, r.x - step); },
    ArrowRight: () => { r.x = Math.min(W - 8, r.x + step); },
    ArrowUp: () => { r.y = Math.max(8, r.y - step); },
    ArrowDown: () => { r.y = Math.min(H - 8, r.y + step); },
    a: () => { r.x = Math.max(8, r.x - step); },
    d: () => { r.x = Math.min(W - 8, r.x + step); },
    w: () => { r.y = Math.max(8, r.y - step); },
    s: () => { r.y = Math.min(H - 8, r.y + step); },
  };
  if (keys[ev.key]) { keys[ev.key](); r.visible = true; ev.preventDefault(); return; }
  if (ev.key === 'Enter' || ev.key === ' ') {
    if (document.activeElement && document.activeElement.tagName === 'BUTTON') return;
    r.visible = true; mark(r.side, r.x, r.y); ev.preventDefault();
  } else if (ev.key === 'q' || ev.key === 'Q') { r.side = 0; r.visible = true; sceneCanvases[0].focus(); }
  else if (ev.key === 'e' || ev.key === 'E') { r.side = 1; r.visible = true; sceneCanvases[1].focus(); }
  else if (ev.key === 'h' || ev.key === 'H') useHint();
  else if (ev.key === 'l' || ev.key === 'L') toggleLens();
  else if (ev.key === 'Escape') toGallery();
});

function toggleLens() {
  st.lensOn = !st.lensOn;
  $('btn-lens').setAttribute('aria-pressed', String(st.lensOn));
  $('btn-lens').classList.toggle('primary', st.lensOn);
  toast(st.lensOn ? 'Lens out — hover a picture to magnify it.' : 'Lens put away.');
}

$('btn-hint').addEventListener('click', useHint);
$('btn-lens').addEventListener('click', toggleLens);
$('btn-restart').addEventListener('click', () => startScene(st.scene));
$('btn-gallery').addEventListener('click', toGallery);
$('btn-prev').addEventListener('click', () => startScene(Math.max(0, st.scene - 1)));
$('btn-next').addEventListener('click', () => startScene(Math.min(SCENES.length - 1, st.scene + 1)));
$('sheet-replay').addEventListener('click', () => startScene(st.scene));
$('sheet-gallery').addEventListener('click', toGallery);
$('sheet-next').addEventListener('click', () => startScene(Math.min(SCENES.length - 1, st.scene + 1)));

function setMode(mode) {
  st.mode = mode;
  $('mode-relaxed').classList.toggle('on', mode === 'relaxed');
  $('mode-timed').classList.toggle('on', mode === 'timed');
  if (st.view === 'play') startScene(st.scene);
}
$('mode-relaxed').addEventListener('click', () => setMode('relaxed'));
$('mode-timed').addEventListener('click', () => setMode('timed'));

/* ---------------- screenshot states ----------------
   ?shot=… freezes a real mid-game moment for the entry screenshots:
   rings on found differences, several still hiding, counter mid-count. */
function applyShot(name) {
  st.frozen = true;
  const preset = (sceneIdx, foundIds, opts) => {
    startScene(sceneIdx);
    st.frozen = true;
    const now = performance.now();
    for (const id of foundIds) { st.found.add(id); st.foundAt[id] = now - 4000; }
    Object.assign(st, opts);
    st.elapsedOffset = st.elapsed;
    st.startedAt = now;
    if (opts.toastText) toast(opts.toastText);
    if (opts.lensAt) { st.lensOn = true; st.lens = opts.lensAt; $('btn-lens').classList.add('primary'); }
    if (opts.hint) { st.hintId = opts.hint; st.hintUntil = now + 1e9; }
    syncHud();
  };
  if (name === 'play1') {
    preset(5, ['firework', 'sign', 'balloon', 'cat'], {
      elapsed: 74, score: 1640, streak: 4, bestStreak: 4, mistakes: 1, hintsLeft: 3,
      toastText: 'Found it — the crate cat slipped away.  6 still hiding.',
      lensAt: { side: 1, x: 452, y: 196 },
    });
  } else if (name === 'play2') {
    preset(4, ['jelly', 'turtle', 'angelfish', 'seahorse', 'starfish'], {
      elapsed: 96, score: 2380, streak: 5, bestStreak: 5, mistakes: 1, hintsLeft: 2, hintsUsed: 1,
      toastText: 'Hint: look in the lower left of the plate… (−50)',
      hint: 'chest',
    });
  } else if (name === 'play3') {
    preset(7, ['shooting', 'planet', 'crater', 'telescope', 'scarf', 'owl'], {
      elapsed: 131, score: 3120, streak: 6, bestStreak: 6, mistakes: 0, hintsLeft: 3,
      toastText: 'Found it — the owl fell asleep.  4 still hiding.',
      lensAt: { side: 1, x: 84, y: 272 },
    });
  } else if (name === 'win') {
    preset(2, SCENES[2].diffs.map((d) => d.id), {
      elapsed: 118, score: 1980, streak: 10, bestStreak: 8, mistakes: 1, hintsLeft: 3,
    });
    st.finished = true;
    progress.stars.bookshop = 3;
    finishPlate(true);
  } else if (name === 'gallery') {
    progress.stars = { market: 3, harbour: 3, bookshop: 2, alpine: 3, reef: 2 };
    buildGallery();
  }
}

/* ---------------- boot ---------------- */
buildGallery();
if (SHOT) applyShot(SHOT);
requestAnimationFrame(loop);
