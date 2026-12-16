// SPDX-License-Identifier: MIT
// Mirrorwick Atelier — the eight plates, in gallery order.
import { market, harbour, bookshop, alpine } from './scenes-a.js';
import { reef, festival, glasshouse, rooftop } from './scenes-b.js';

export const SCENES = [market, harbour, bookshop, alpine, reef, festival, glasshouse, rooftop];
export const TOTAL_DIFFS = SCENES.reduce((n, s) => n + s.diffs.length, 0);
