/* ═══════════════════════════════════════════════════════════
   SANCTUARY — Memory & Mind
   script.js — Game engine, audio, symbols, scoring
═══════════════════════════════════════════════════════════ */

'use strict';

/* ─────────────────────────────────────────
   SYMBOL LIBRARY — SVG Ancient Symbols
───────────────────────────────────────── */
const SYMBOLS = {

  /* ── Level 1: Sacred Geometry (Basic) ── */
  seedOfLife: {
    id: 'seedOfLife', name: 'Seed of Life', level: 1,
    color: '#7dbfaf',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="38" r="14" stroke="currentColor" stroke-width="1.5" opacity="0.7"/>
      <circle cx="62" cy="50" r="14" stroke="currentColor" stroke-width="1.5" opacity="0.7"/>
      <circle cx="62" cy="74" r="14" stroke="currentColor" stroke-width="1.5" opacity="0.7"/>
      <circle cx="50" cy="62" r="14" stroke="currentColor" stroke-width="1.5" opacity="0.7"/>
      <circle cx="38" cy="74" r="14" stroke="currentColor" stroke-width="1.5" opacity="0.7"/>
      <circle cx="38" cy="50" r="14" stroke="currentColor" stroke-width="1.5" opacity="0.7"/>
      <circle cx="50" cy="56" r="14" stroke="currentColor" stroke-width="2" opacity="0.9"/>
    </svg>`
  },

  tetrahedron: {
    id: 'tetrahedron', name: 'Tetrahedron', level: 1,
    color: '#d4a843',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="50,12 88,78 12,78" stroke="currentColor" stroke-width="2" stroke-linejoin="round" opacity="0.9"/>
      <polygon points="50,78 69,45 31,45" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" opacity="0.55" fill="currentColor" fill-opacity="0.08"/>
      <line x1="50" y1="12" x2="50" y2="78" stroke="currentColor" stroke-width="1" opacity="0.35"/>
      <line x1="12" y1="78" x2="69" y2="45" stroke="currentColor" stroke-width="1" opacity="0.35"/>
      <line x1="88" y1="78" x2="31" y2="45" stroke="currentColor" stroke-width="1" opacity="0.35"/>
    </svg>`
  },

  fireAlchemy: {
    id: 'fireAlchemy', name: 'Fire', level: 1,
    color: '#e87040',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="50,10 88,80 12,80" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="currentColor" fill-opacity="0.1" opacity="0.9"/>
      <line x1="25" y1="55" x2="75" y2="55" stroke="currentColor" stroke-width="2" opacity="0.7"/>
    </svg>`
  },

  waterAlchemy: {
    id: 'waterAlchemy', name: 'Water', level: 1,
    color: '#5ebadf',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="50,90 12,20 88,20" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="currentColor" fill-opacity="0.1" opacity="0.9"/>
      <line x1="25" y1="45" x2="75" y2="45" stroke="currentColor" stroke-width="2" opacity="0.7"/>
    </svg>`
  },

  earthAlchemy: {
    id: 'earthAlchemy', name: 'Earth', level: 1,
    color: '#8aad6a',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="50,10 88,80 12,80" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="currentColor" fill-opacity="0.1" opacity="0.9"/>
      <polygon points="50,90 12,20 88,20" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="currentColor" fill-opacity="0.1" opacity="0.9"/>
    </svg>`
  },

  vesicaPiscis: {
    id: 'vesicaPiscis', name: 'Vesica Piscis', level: 1,
    color: '#b888d4',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="50" r="26" stroke="currentColor" stroke-width="2" opacity="0.85"/>
      <circle cx="60" cy="50" r="26" stroke="currentColor" stroke-width="2" opacity="0.85"/>
    </svg>`
  },

  /* ── Level 2: Jungian Archetypes ── */
  mandala4: {
    id: 'mandala4', name: 'Quaternity', level: 2,
    color: '#d4a843',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="38" stroke="currentColor" stroke-width="1.5" opacity="0.4"/>
      <circle cx="50" cy="50" r="24" stroke="currentColor" stroke-width="1.5" opacity="0.6"/>
      <circle cx="50" cy="50" r="10" stroke="currentColor" stroke-width="2" opacity="0.9"/>
      <line x1="50" y1="12" x2="50" y2="88" stroke="currentColor" stroke-width="1" opacity="0.5"/>
      <line x1="12" y1="50" x2="88" y2="50" stroke="currentColor" stroke-width="1" opacity="0.5"/>
      <line x1="23" y1="23" x2="77" y2="77" stroke="currentColor" stroke-width="1" opacity="0.3"/>
      <line x1="77" y1="23" x2="23" y2="77" stroke="currentColor" stroke-width="1" opacity="0.3"/>
      <circle cx="50" cy="26" r="5" fill="currentColor" opacity="0.5"/>
      <circle cx="50" cy="74" r="5" fill="currentColor" opacity="0.5"/>
      <circle cx="26" cy="50" r="5" fill="currentColor" opacity="0.5"/>
      <circle cx="74" cy="50" r="5" fill="currentColor" opacity="0.5"/>
    </svg>`
  },

  labyrinth: {
    id: 'labyrinth', name: 'Labyrinth', level: 2,
    color: '#7dbfaf',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="40" stroke="currentColor" stroke-width="2" opacity="0.5"/>
      <circle cx="50" cy="50" r="32" stroke="currentColor" stroke-width="2" opacity="0.55"/>
      <circle cx="50" cy="50" r="24" stroke="currentColor" stroke-width="2" opacity="0.6"/>
      <circle cx="50" cy="50" r="16" stroke="currentColor" stroke-width="2" opacity="0.7"/>
      <circle cx="50" cy="50" r="8" stroke="currentColor" stroke-width="2" opacity="0.9"/>
      <path d="M50 10 L50 18" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity="0.9"/>
      <path d="M58 26 A 8 8 0 0 0 42 26" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
    </svg>`
  },

  ouroboros: {
    id: 'ouroboros', name: 'Ouroboros', level: 2,
    color: '#e87040',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="33" stroke="currentColor" stroke-width="7" opacity="0.25"/>
      <circle cx="50" cy="50" r="33" stroke="currentColor" stroke-width="5" stroke-dasharray="3 6" opacity="0.7"/>
      <circle cx="50" cy="17" r="6" fill="currentColor" opacity="0.85"/>
      <path d="M46 17 Q 40 14 43 20" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.9"/>
      <circle cx="50" cy="50" r="12" stroke="currentColor" stroke-width="1.5" opacity="0.4"/>
    </svg>`
  },

  shadowSelf: {
    id: 'shadowSelf', name: 'Shadow & Light', level: 2,
    color: '#9d8ec0',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="36" stroke="currentColor" stroke-width="1.5" opacity="0.5"/>
      <path d="M50 14 A 36 36 0 0 1 50 86" fill="currentColor" opacity="0.25"/>
      <circle cx="50" cy="32" r="10" fill="currentColor" opacity="0.7"/>
      <circle cx="50" cy="68" r="10" stroke="currentColor" stroke-width="2" fill="none" opacity="0.7"/>
      <circle cx="50" cy="32" r="3" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.9"/>
      <circle cx="50" cy="68" r="3" fill="currentColor" opacity="0.9"/>
    </svg>`
  },

  heroJourney: {
    id: 'heroJourney', name: "Hero's Journey", level: 2,
    color: '#5ebadf',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="36" stroke="currentColor" stroke-width="1.5" opacity="0.4"/>
      <path d="M50 14 C 72 14 86 30 86 50 C 86 70 72 86 50 86 C 28 86 14 70 14 50 C 14 30 28 14 50 14"
        stroke="currentColor" stroke-width="2.5" opacity="0.8" stroke-dasharray="5 3"/>
      <polygon points="50,32 58,48 50,44 42,48" fill="currentColor" opacity="0.8"/>
    </svg>`
  },

  anima: {
    id: 'anima', name: 'Anima', level: 2,
    color: '#d4a843',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="30" stroke="currentColor" stroke-width="2" opacity="0.6"/>
      <path d="M50 20 L62 38 L78 38 L66 50 L70 66 L50 56 L30 66 L34 50 L22 38 L38 38 Z"
        stroke="currentColor" stroke-width="1.5" fill="currentColor" fill-opacity="0.12" opacity="0.85"/>
    </svg>`
  },

  collectiveSelf: {
    id: 'collectiveSelf', name: 'Self', level: 2,
    color: '#8aad6a',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="38" stroke="currentColor" stroke-width="1.5" opacity="0.35"/>
      <circle cx="50" cy="50" r="26" stroke="currentColor" stroke-width="2" opacity="0.55"/>
      <circle cx="50" cy="50" r="14" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="2" opacity="0.8"/>
      <line x1="50" y1="12" x2="50" y2="36" stroke="currentColor" stroke-width="1.5" opacity="0.6"/>
      <line x1="50" y1="64" x2="50" y2="88" stroke="currentColor" stroke-width="1.5" opacity="0.6"/>
      <line x1="12" y1="50" x2="36" y2="50" stroke="currentColor" stroke-width="1.5" opacity="0.6"/>
      <line x1="64" y1="50" x2="88" y2="50" stroke="currentColor" stroke-width="1.5" opacity="0.6"/>
    </svg>`
  },

  trickster: {
    id: 'trickster', name: 'Trickster', level: 2,
    color: '#b888d4',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 12 L88 80 L12 80 Z" stroke="currentColor" stroke-width="2" fill="currentColor" fill-opacity="0.1" opacity="0.7"/>
      <path d="M50 88 L12 20 L88 20 Z" stroke="currentColor" stroke-width="2" fill="currentColor" fill-opacity="0.1" opacity="0.7"/>
    </svg>`
  },

  /* ── Level 3: Advanced Sacred Geometry ── */
  metatronCube: {
    id: 'metatronCube', name: "Metatron's Cube", level: 3,
    color: '#d4a843',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="40" stroke="currentColor" stroke-width="1" opacity="0.3"/>
      <circle cx="50" cy="50" r="22" stroke="currentColor" stroke-width="1" opacity="0.3"/>
      <circle cx="50" cy="28" r="7.5" stroke="currentColor" stroke-width="1" opacity="0.6"/>
      <circle cx="69" cy="39" r="7.5" stroke="currentColor" stroke-width="1" opacity="0.6"/>
      <circle cx="69" cy="61" r="7.5" stroke="currentColor" stroke-width="1" opacity="0.6"/>
      <circle cx="50" cy="72" r="7.5" stroke="currentColor" stroke-width="1" opacity="0.6"/>
      <circle cx="31" cy="61" r="7.5" stroke="currentColor" stroke-width="1" opacity="0.6"/>
      <circle cx="31" cy="39" r="7.5" stroke="currentColor" stroke-width="1" opacity="0.6"/>
      <circle cx="50" cy="50" r="7.5" stroke="currentColor" stroke-width="1.5" opacity="0.9"/>
      <line x1="50" y1="28" x2="69" y2="39" stroke="currentColor" stroke-width="0.8" opacity="0.4"/>
      <line x1="69" y1="39" x2="69" y2="61" stroke="currentColor" stroke-width="0.8" opacity="0.4"/>
      <line x1="69" y1="61" x2="50" y2="72" stroke="currentColor" stroke-width="0.8" opacity="0.4"/>
      <line x1="50" y1="72" x2="31" y2="61" stroke="currentColor" stroke-width="0.8" opacity="0.4"/>
      <line x1="31" y1="61" x2="31" y2="39" stroke="currentColor" stroke-width="0.8" opacity="0.4"/>
      <line x1="31" y1="39" x2="50" y2="28" stroke="currentColor" stroke-width="0.8" opacity="0.4"/>
      <line x1="50" y1="28" x2="69" y2="61" stroke="currentColor" stroke-width="0.8" opacity="0.3"/>
      <line x1="50" y1="28" x2="31" y2="61" stroke="currentColor" stroke-width="0.8" opacity="0.3"/>
      <line x1="50" y1="28" x2="50" y2="72" stroke="currentColor" stroke-width="0.8" opacity="0.3"/>
      <line x1="69" y1="39" x2="31" y2="61" stroke="currentColor" stroke-width="0.8" opacity="0.3"/>
      <line x1="69" y1="39" x2="31" y2="39" stroke="currentColor" stroke-width="0.8" opacity="0.3"/>
      <line x1="69" y1="61" x2="31" y2="39" stroke="currentColor" stroke-width="0.8" opacity="0.3"/>
    </svg>`
  },

  sriYantra: {
    id: 'sriYantra', name: 'Sri Yantra', level: 3,
    color: '#e87040',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="40" stroke="currentColor" stroke-width="1" opacity="0.35"/>
      <circle cx="50" cy="50" r="36" stroke="currentColor" stroke-width="0.8" opacity="0.2"/>
      <polygon points="50,15 83,72 17,72" stroke="currentColor" stroke-width="1.5" fill="currentColor" fill-opacity="0.07" opacity="0.8"/>
      <polygon points="50,85 83,28 17,28" stroke="currentColor" stroke-width="1.5" fill="currentColor" fill-opacity="0.07" opacity="0.8"/>
      <polygon points="50,24 76,70 24,70" stroke="currentColor" stroke-width="1" fill="none" opacity="0.5"/>
      <polygon points="50,76 76,30 24,30" stroke="currentColor" stroke-width="1" fill="none" opacity="0.5"/>
      <polygon points="50,34 68,65 32,65" stroke="currentColor" stroke-width="1" fill="none" opacity="0.45"/>
      <polygon points="50,66 68,35 32,35" stroke="currentColor" stroke-width="1" fill="none" opacity="0.45"/>
      <circle cx="50" cy="50" r="5" fill="currentColor" opacity="0.9"/>
    </svg>`
  },

  flowerOfLife: {
    id: 'flowerOfLife', name: 'Flower of Life', level: 3,
    color: '#7dbfaf',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="40" stroke="currentColor" stroke-width="1" opacity="0.3"/>
      <circle cx="50" cy="50" r="16" stroke="currentColor" stroke-width="1.2" opacity="0.8"/>
      <circle cx="50" cy="34" r="16" stroke="currentColor" stroke-width="1.2" opacity="0.8"/>
      <circle cx="50" cy="66" r="16" stroke="currentColor" stroke-width="1.2" opacity="0.8"/>
      <circle cx="64" cy="42" r="16" stroke="currentColor" stroke-width="1.2" opacity="0.8"/>
      <circle cx="36" cy="42" r="16" stroke="currentColor" stroke-width="1.2" opacity="0.8"/>
      <circle cx="64" cy="58" r="16" stroke="currentColor" stroke-width="1.2" opacity="0.8"/>
      <circle cx="36" cy="58" r="16" stroke="currentColor" stroke-width="1.2" opacity="0.8"/>
    </svg>`
  },

  torusKnot: {
    id: 'torusKnot', name: 'Torus', level: 3,
    color: '#9d8ec0',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="50" rx="38" ry="22" stroke="currentColor" stroke-width="2" opacity="0.5"/>
      <ellipse cx="50" cy="50" rx="22" ry="38" stroke="currentColor" stroke-width="2" opacity="0.5"/>
      <ellipse cx="50" cy="50" rx="38" ry="10" stroke="currentColor" stroke-width="1.5" opacity="0.7" transform="rotate(45 50 50)"/>
      <ellipse cx="50" cy="50" rx="38" ry="10" stroke="currentColor" stroke-width="1.5" opacity="0.7" transform="rotate(-45 50 50)"/>
      <circle cx="50" cy="50" r="7" stroke="currentColor" stroke-width="2" opacity="0.9"/>
    </svg>`
  },

  platonicSolid: {
    id: 'platonicSolid', name: 'Icosahedron', level: 3,
    color: '#5ebadf',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="38" stroke="currentColor" stroke-width="1" opacity="0.3"/>
      <polygon points="50,12 83,62 17,62" stroke="currentColor" stroke-width="1.5" fill="currentColor" fill-opacity="0.08" opacity="0.8"/>
      <polygon points="50,88 83,38 17,38" stroke="currentColor" stroke-width="1.5" fill="currentColor" fill-opacity="0.08" opacity="0.8"/>
      <line x1="50" y1="12" x2="83" y2="38" stroke="currentColor" stroke-width="1" opacity="0.4"/>
      <line x1="83" y1="38" x2="83" y2="62" stroke="currentColor" stroke-width="1" opacity="0.4"/>
      <line x1="83" y1="62" x2="50" y2="88" stroke="currentColor" stroke-width="1" opacity="0.4"/>
      <line x1="50" y1="88" x2="17" y2="62" stroke="currentColor" stroke-width="1" opacity="0.4"/>
      <line x1="17" y1="62" x2="17" y2="38" stroke="currentColor" stroke-width="1" opacity="0.4"/>
      <line x1="17" y1="38" x2="50" y2="12" stroke="currentColor" stroke-width="1" opacity="0.4"/>
      <circle cx="50" cy="50" r="4" fill="currentColor" opacity="0.7"/>
    </svg>`
  },

  goldenSpiral: {
    id: 'goldenSpiral', name: 'Golden Spiral', level: 3,
    color: '#d4a843',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M 20 80 Q 20 20 80 20 Q 80 57 57 57 Q 57 37 70 37 Q 70 50 61 50 Q 61 43 66 43"
        stroke="currentColor" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.85"/>
      <rect x="20" y="20" width="60" height="60" stroke="currentColor" stroke-width="1" opacity="0.2"/>
      <rect x="57" y="20" width="23" height="37" stroke="currentColor" stroke-width="0.8" opacity="0.15"/>
      <rect x="57" y="57" width="23" height="23" stroke="currentColor" stroke-width="0.8" opacity="0.15"/>
      <rect x="20" y="57" width="37" height="23" stroke="currentColor" stroke-width="0.8" opacity="0.15"/>
    </svg>`
  },

  sriChakra: {
    id: 'sriChakra', name: 'Sri Chakra', level: 3,
    color: '#b888d4',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="40" stroke="currentColor" stroke-width="1.2" opacity="0.4"/>
      <circle cx="50" cy="50" r="33" stroke="currentColor" stroke-width="1" opacity="0.35"/>
      <path d="M 50 10 Q 90 50 50 90 Q 10 50 50 10" stroke="currentColor" stroke-width="1" opacity="0.4" fill="none"/>
      <path d="M 10 50 Q 50 10 90 50 Q 50 90 10 50" stroke="currentColor" stroke-width="1" opacity="0.4" fill="none"/>
      <polygon points="50,18 78,65 22,65" stroke="currentColor" stroke-width="1.5" fill="currentColor" fill-opacity="0.08" opacity="0.75"/>
      <polygon points="50,82 78,35 22,35" stroke="currentColor" stroke-width="1.5" fill="currentColor" fill-opacity="0.08" opacity="0.75"/>
      <circle cx="50" cy="50" r="8" stroke="currentColor" stroke-width="1.5" fill="currentColor" fill-opacity="0.3" opacity="0.9"/>
    </svg>`
  },

  merkaba: {
    id: 'merkaba', name: 'Merkaba', level: 3,
    color: '#8aad6a',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="50,10 88,75 12,75" stroke="currentColor" stroke-width="2" fill="currentColor" fill-opacity="0.07" opacity="0.85"/>
      <polygon points="50,90 88,25 12,25" stroke="currentColor" stroke-width="2" fill="currentColor" fill-opacity="0.07" opacity="0.85"/>
      <circle cx="50" cy="50" r="22" stroke="currentColor" stroke-width="1" stroke-dasharray="3 4" opacity="0.4"/>
      <circle cx="50" cy="50" r="5" fill="currentColor" opacity="0.8"/>
    </svg>`
  },

  /* ── Level 4: Esoteric Traditions ── */
  enneagram: {
    id: 'enneagram', name: 'Enneagram', level: 4,
    color: '#d4a843',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="38" stroke="currentColor" stroke-width="1.5" opacity="0.4"/>
      <polygon points="50,12 80,28 92,62 72,88 28,88 8,62 20,28" stroke="currentColor" stroke-width="1.5" opacity="0.7" fill="none"/>
      <line x1="50" y1="12" x2="72" y2="88" stroke="currentColor" stroke-width="1" opacity="0.4"/>
      <line x1="72" y1="88" x2="20" y2="28" stroke="currentColor" stroke-width="1" opacity="0.4"/>
      <line x1="20" y1="28" x2="92" y2="62" stroke="currentColor" stroke-width="1" opacity="0.4"/>
      <line x1="92" y1="62" x2="28" y2="88" stroke="currentColor" stroke-width="1" opacity="0.4"/>
      <line x1="28" y1="88" x2="80" y2="28" stroke="currentColor" stroke-width="1" opacity="0.4"/>
      <line x1="80" y1="28" x2="8" y2="62" stroke="currentColor" stroke-width="1" opacity="0.4"/>
      <line x1="8" y1="62" x2="50" y2="12" stroke="currentColor" stroke-width="1" opacity="0.4"/>
      <circle cx="50" cy="50" r="5" fill="currentColor" opacity="0.8"/>
    </svg>`
  },

  pentacle: {
    id: 'pentacle', name: 'Pentacle', level: 4,
    color: '#7dbfaf',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="38" stroke="currentColor" stroke-width="1.5" opacity="0.4"/>
      <polygon points="50,12 61,40 92,40 67,58 76,88 50,70 24,88 33,58 8,40 39,40" stroke="currentColor" stroke-width="1.8" fill="currentColor" fill-opacity="0.08" opacity="0.85"/>
      <circle cx="50" cy="50" r="16" stroke="currentColor" stroke-width="1" opacity="0.3"/>
    </svg>`
  },

  caduceus: {
    id: 'caduceus', name: 'Caduceus', level: 4,
    color: '#e87040',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="50" y1="10" x2="50" y2="90" stroke="currentColor" stroke-width="2" opacity="0.7"/>
      <path d="M 50 30 Q 30 22 28 35 Q 26 48 50 50" stroke="currentColor" stroke-width="1.8" fill="none" opacity="0.7"/>
      <path d="M 50 30 Q 70 22 72 35 Q 74 48 50 50" stroke="currentColor" stroke-width="1.8" fill="none" opacity="0.7"/>
      <path d="M 50 50 Q 30 42 28 55 Q 26 68 50 70" stroke="currentColor" stroke-width="1.8" fill="none" opacity="0.7"/>
      <path d="M 50 50 Q 70 42 72 55 Q 74 68 50 70" stroke="currentColor" stroke-width="1.8" fill="none" opacity="0.7"/>
      <circle cx="50" cy="14" r="6" stroke="currentColor" stroke-width="1.5" fill="currentColor" fill-opacity="0.15" opacity="0.8"/>
      <line x1="40" y1="10" x2="50" y2="18" stroke="currentColor" stroke-width="1.5" opacity="0.6"/>
      <line x1="60" y1="10" x2="50" y2="18" stroke="currentColor" stroke-width="1.5" opacity="0.6"/>
    </svg>`
  },

  eyeOfHorus: {
    id: 'eyeOfHorus', name: 'Eye of Horus', level: 4,
    color: '#5ebadf',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="45" rx="32" ry="18" stroke="currentColor" stroke-width="2" opacity="0.7"/>
      <circle cx="50" cy="45" r="10" fill="currentColor" opacity="0.6"/>
      <circle cx="50" cy="45" r="5" fill="currentColor" opacity="0.9"/>
      <path d="M 18 45 Q 10 50 15 65 Q 20 75 30 72" stroke="currentColor" stroke-width="2" fill="none" opacity="0.7"/>
      <path d="M 82 45 Q 90 45 88 55" stroke="currentColor" stroke-width="2" fill="none" opacity="0.5"/>
      <line x1="42" y1="55" x2="38" y2="82" stroke="currentColor" stroke-width="1.5" opacity="0.5"/>
    </svg>`
  },

  celticKnot: {
    id: 'celticKnot', name: 'Celtic Knot', level: 4,
    color: '#9d8ec0',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="35" r="18" stroke="currentColor" stroke-width="2" opacity="0.65"/>
      <circle cx="35" cy="62" r="18" stroke="currentColor" stroke-width="2" opacity="0.65"/>
      <circle cx="65" cy="62" r="18" stroke="currentColor" stroke-width="2" opacity="0.65"/>
      <circle cx="50" cy="50" r="6" fill="currentColor" opacity="0.8"/>
    </svg>`
  },

  dharmaWheel: {
    id: 'dharmaWheel', name: 'Dharma Wheel', level: 4,
    color: '#b888d4',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="36" stroke="currentColor" stroke-width="2" opacity="0.5"/>
      <circle cx="50" cy="50" r="12" stroke="currentColor" stroke-width="2" opacity="0.7"/>
      <circle cx="50" cy="50" r="4" fill="currentColor" opacity="0.9"/>
      <line x1="50" y1="14" x2="50" y2="38" stroke="currentColor" stroke-width="1.5" opacity="0.6"/>
      <line x1="50" y1="62" x2="50" y2="86" stroke="currentColor" stroke-width="1.5" opacity="0.6"/>
      <line x1="14" y1="50" x2="38" y2="50" stroke="currentColor" stroke-width="1.5" opacity="0.6"/>
      <line x1="62" y1="50" x2="86" y2="50" stroke="currentColor" stroke-width="1.5" opacity="0.6"/>
      <line x1="24.6" y1="24.6" x2="41.5" y2="41.5" stroke="currentColor" stroke-width="1.5" opacity="0.5"/>
      <line x1="58.5" y1="58.5" x2="75.4" y2="75.4" stroke="currentColor" stroke-width="1.5" opacity="0.5"/>
      <line x1="75.4" y1="24.6" x2="58.5" y2="41.5" stroke="currentColor" stroke-width="1.5" opacity="0.5"/>
      <line x1="41.5" y1="58.5" x2="24.6" y2="75.4" stroke="currentColor" stroke-width="1.5" opacity="0.5"/>
    </svg>`
  },

  ankh: {
    id: 'ankh', name: 'Ankh', level: 4,
    color: '#8aad6a',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="28" rx="16" ry="18" stroke="currentColor" stroke-width="2" opacity="0.8"/>
      <line x1="50" y1="46" x2="50" y2="90" stroke="currentColor" stroke-width="2.5" opacity="0.8"/>
      <line x1="30" y1="62" x2="70" y2="62" stroke="currentColor" stroke-width="2.5" opacity="0.8"/>
      <circle cx="50" cy="28" r="6" stroke="currentColor" stroke-width="1" opacity="0.4"/>
    </svg>`
  },

  tripleMoon: {
    id: 'tripleMoon', name: 'Triple Moon', level: 4,
    color: '#d4c07a',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="20" stroke="currentColor" stroke-width="2" opacity="0.8"/>
      <line x1="50" y1="30" x2="50" y2="70" stroke="currentColor" stroke-width="1.5" opacity="0.6"/>
      <path d="M 20 30 A 20 20 0 0 1 20 70" stroke="currentColor" stroke-width="2" fill="none" opacity="0.7"/>
      <path d="M 20 30 A 12 20 0 0 0 20 70" stroke="currentColor" stroke-width="1.5" fill="currentColor" fill-opacity="0.15" opacity="0.7"/>
      <path d="M 80 30 A 20 20 0 0 0 80 70" stroke="currentColor" stroke-width="2" fill="none" opacity="0.7"/>
      <path d="M 80 30 A 12 20 0 0 1 80 70" stroke="currentColor" stroke-width="1.5" fill="currentColor" fill-opacity="0.15" opacity="0.7"/>
    </svg>`
  },

  yinYang: {
    id: 'yinYang', name: 'Yin Yang', level: 4,
    color: '#e8b870',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="36" stroke="currentColor" stroke-width="2" opacity="0.5"/>
      <path d="M 50 14 A 36 36 0 0 1 50 86 A 18 18 0 0 1 50 50 A 18 18 0 0 0 50 14" fill="currentColor" opacity="0.3"/>
      <circle cx="50" cy="32" r="5" fill="currentColor" opacity="0.2"/>
      <circle cx="50" cy="32" r="2" fill="currentColor" opacity="0.9"/>
      <circle cx="50" cy="68" r="5" fill="currentColor" opacity="0.8"/>
      <circle cx="50" cy="68" r="2" stroke="currentColor" stroke-width="1" fill="none" opacity="0.9"/>
    </svg>`
  },

  philosopherStone: {
    id: 'philosopherStone', name: "Philosopher's Stone", level: 4,
    color: '#cf7a5e',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="36" stroke="currentColor" stroke-width="1.5" opacity="0.4"/>
      <polygon points="50,14 86,50 50,86 14,50" stroke="currentColor" stroke-width="2" fill="currentColor" fill-opacity="0.08" opacity="0.8"/>
      <polygon points="50,14 86,50 50,86 14,50" stroke="currentColor" stroke-width="2" fill="none" opacity="0.7" transform="rotate(45 50 50)"/>
      <circle cx="50" cy="50" r="14" stroke="currentColor" stroke-width="1.5" opacity="0.6"/>
      <circle cx="50" cy="50" r="4" fill="currentColor" opacity="0.9"/>
    </svg>`
  },

  /* ── Level 5: Wisdom Traditions ── */
  hamsa: {
    id: 'hamsa', name: 'Hamsa', level: 5,
    color: '#5ebadf',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M 30 65 Q 30 20 36 18 Q 42 16 42 40 L 42 38 Q 42 14 48 12 Q 54 10 54 38 L 54 38 Q 54 16 60 14 Q 66 16 66 40 L 66 40 Q 66 20 72 18 Q 78 20 78 65" stroke="currentColor" stroke-width="1.5" fill="currentColor" fill-opacity="0.08" opacity="0.7"/>
      <path d="M 30 65 Q 30 90 54 90 Q 78 90 78 65" stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.7"/>
      <circle cx="54" cy="60" r="10" stroke="currentColor" stroke-width="1.5" opacity="0.8"/>
      <circle cx="54" cy="60" r="4" fill="currentColor" opacity="0.9"/>
    </svg>`
  },

  treeOfLife: {
    id: 'treeOfLife', name: 'Tree of Life', level: 5,
    color: '#8aad6a',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="14" r="7" stroke="currentColor" stroke-width="1.5" opacity="0.8"/>
      <circle cx="32" cy="30" r="7" stroke="currentColor" stroke-width="1.5" opacity="0.7"/>
      <circle cx="68" cy="30" r="7" stroke="currentColor" stroke-width="1.5" opacity="0.7"/>
      <circle cx="50" cy="40" r="7" stroke="currentColor" stroke-width="1.5" opacity="0.7"/>
      <circle cx="32" cy="55" r="7" stroke="currentColor" stroke-width="1.5" opacity="0.7"/>
      <circle cx="68" cy="55" r="7" stroke="currentColor" stroke-width="1.5" opacity="0.7"/>
      <circle cx="50" cy="65" r="7" stroke="currentColor" stroke-width="1.5" opacity="0.7"/>
      <circle cx="32" cy="78" r="7" stroke="currentColor" stroke-width="1.5" opacity="0.6"/>
      <circle cx="68" cy="78" r="7" stroke="currentColor" stroke-width="1.5" opacity="0.6"/>
      <circle cx="50" cy="90" r="7" stroke="currentColor" stroke-width="1.5" opacity="0.8"/>
      <line x1="50" y1="21" x2="50" y2="33" stroke="currentColor" stroke-width="1" opacity="0.4"/>
      <line x1="50" y1="47" x2="50" y2="58" stroke="currentColor" stroke-width="1" opacity="0.4"/>
      <line x1="50" y1="72" x2="50" y2="83" stroke="currentColor" stroke-width="1" opacity="0.4"/>
      <line x1="43" y1="17" x2="35" y2="24" stroke="currentColor" stroke-width="1" opacity="0.3"/>
      <line x1="57" y1="17" x2="65" y2="24" stroke="currentColor" stroke-width="1" opacity="0.3"/>
    </svg>`
  },

  hexagram: {
    id: 'hexagram', name: 'Hexagram', level: 5,
    color: '#d4a843',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="50,10 88,75 12,75" stroke="currentColor" stroke-width="2" fill="currentColor" fill-opacity="0.06" opacity="0.8"/>
      <polygon points="50,90 12,25 88,25" stroke="currentColor" stroke-width="2" fill="currentColor" fill-opacity="0.06" opacity="0.8"/>
      <circle cx="50" cy="50" r="18" stroke="currentColor" stroke-width="1" opacity="0.35"/>
      <circle cx="50" cy="50" r="6" fill="currentColor" opacity="0.7"/>
    </svg>`
  },

  infinitySymbol: {
    id: 'infinitySymbol', name: 'Lemniscate', level: 5,
    color: '#9d8ec0',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M 50 50 C 30 20 5 20 5 50 C 5 80 30 80 50 50 C 70 20 95 20 95 50 C 95 80 70 80 50 50" stroke="currentColor" stroke-width="2.5" opacity="0.8" fill="none"/>
      <circle cx="50" cy="50" r="4" fill="currentColor" opacity="0.9"/>
    </svg>`
  },

  lotusFlower: {
    id: 'lotusFlower', name: 'Lotus', level: 5,
    color: '#e87090',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="50" rx="10" ry="28" stroke="currentColor" stroke-width="1.5" fill="currentColor" fill-opacity="0.1" opacity="0.8"/>
      <ellipse cx="50" cy="50" rx="10" ry="28" stroke="currentColor" stroke-width="1.5" fill="currentColor" fill-opacity="0.08" opacity="0.7" transform="rotate(60 50 50)"/>
      <ellipse cx="50" cy="50" rx="10" ry="28" stroke="currentColor" stroke-width="1.5" fill="currentColor" fill-opacity="0.08" opacity="0.7" transform="rotate(120 50 50)"/>
      <ellipse cx="50" cy="50" rx="10" ry="28" stroke="currentColor" stroke-width="1.5" fill="currentColor" fill-opacity="0.06" opacity="0.6" transform="rotate(30 50 50)"/>
      <ellipse cx="50" cy="50" rx="10" ry="28" stroke="currentColor" stroke-width="1.5" fill="currentColor" fill-opacity="0.06" opacity="0.6" transform="rotate(90 50 50)"/>
      <ellipse cx="50" cy="50" rx="10" ry="28" stroke="currentColor" stroke-width="1.5" fill="currentColor" fill-opacity="0.06" opacity="0.6" transform="rotate(150 50 50)"/>
      <circle cx="50" cy="50" r="6" fill="currentColor" opacity="0.9"/>
    </svg>`
  },

  valknut: {
    id: 'valknut', name: 'Valknut', level: 5,
    color: '#7dbfaf',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="50,10 70,48 30,48" stroke="currentColor" stroke-width="2" fill="currentColor" fill-opacity="0.08" opacity="0.8"/>
      <polygon points="40,28 60,66 20,66" stroke="currentColor" stroke-width="2" fill="currentColor" fill-opacity="0.08" opacity="0.7"/>
      <polygon points="60,28 80,66 40,66" stroke="currentColor" stroke-width="2" fill="currentColor" fill-opacity="0.08" opacity="0.7"/>
      <circle cx="50" cy="50" r="4" fill="currentColor" opacity="0.8"/>
    </svg>`
  },

  runicCompass: {
    id: 'runicCompass', name: 'Vegvisir', level: 5,
    color: '#e8b870',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="36" stroke="currentColor" stroke-width="1" opacity="0.3"/>
      <circle cx="50" cy="50" r="8" stroke="currentColor" stroke-width="2" opacity="0.8"/>
      <line x1="50" y1="14" x2="50" y2="86" stroke="currentColor" stroke-width="1.5" opacity="0.6"/>
      <line x1="14" y1="50" x2="86" y2="50" stroke="currentColor" stroke-width="1.5" opacity="0.6"/>
      <line x1="24.6" y1="24.6" x2="75.4" y2="75.4" stroke="currentColor" stroke-width="1.2" opacity="0.4"/>
      <line x1="75.4" y1="24.6" x2="24.6" y2="75.4" stroke="currentColor" stroke-width="1.2" opacity="0.4"/>
      <path d="M 50 14 L 45 24 M 50 14 L 55 24" stroke="currentColor" stroke-width="1.5" opacity="0.7"/>
      <path d="M 50 86 L 45 76 M 50 86 L 55 76" stroke="currentColor" stroke-width="1.5" opacity="0.7"/>
      <path d="M 14 50 L 24 45 M 14 50 L 24 55" stroke="currentColor" stroke-width="1.5" opacity="0.7"/>
      <path d="M 86 50 L 76 45 M 86 50 L 76 55" stroke="currentColor" stroke-width="1.5" opacity="0.7"/>
    </svg>`
  },

  /* ── Level 6: Cosmic Consciousness ── */
  cosmicEye: {
    id: 'cosmicEye', name: 'Cosmic Eye', level: 6,
    color: '#5ebadf',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M 5 50 Q 50 10 95 50 Q 50 90 5 50" stroke="currentColor" stroke-width="2" fill="currentColor" fill-opacity="0.08" opacity="0.7"/>
      <circle cx="50" cy="50" r="18" stroke="currentColor" stroke-width="1.5" opacity="0.7"/>
      <circle cx="50" cy="50" r="8" fill="currentColor" opacity="0.6"/>
      <circle cx="50" cy="50" r="3" fill="currentColor" opacity="0.9"/>
      <path d="M 50 32 Q 55 28 60 32" stroke="currentColor" stroke-width="1" opacity="0.4"/>
      <circle cx="50" cy="50" r="38" stroke="currentColor" stroke-width="1" stroke-dasharray="4 6" opacity="0.2"/>
    </svg>`
  },

  quantumField: {
    id: 'quantumField', name: 'Quantum Field', level: 6,
    color: '#9d8ec0',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="50" rx="36" ry="14" stroke="currentColor" stroke-width="1.5" opacity="0.6"/>
      <ellipse cx="50" cy="50" rx="36" ry="14" stroke="currentColor" stroke-width="1.5" opacity="0.6" transform="rotate(60 50 50)"/>
      <ellipse cx="50" cy="50" rx="36" ry="14" stroke="currentColor" stroke-width="1.5" opacity="0.6" transform="rotate(120 50 50)"/>
      <circle cx="50" cy="50" r="6" fill="currentColor" opacity="0.9"/>
      <circle cx="50" cy="36" r="3" fill="currentColor" opacity="0.5"/>
      <circle cx="50" cy="64" r="3" fill="currentColor" opacity="0.5"/>
      <circle cx="62" cy="43" r="3" fill="currentColor" opacity="0.5"/>
      <circle cx="38" cy="57" r="3" fill="currentColor" opacity="0.5"/>
    </svg>`
  },

  sacredHeart: {
    id: 'sacredHeart', name: 'Sacred Heart', level: 6,
    color: '#e87060',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M 50 85 L 16 50 Q 10 30 30 24 Q 50 18 50 38 Q 50 18 70 24 Q 90 30 84 50 Z" stroke="currentColor" stroke-width="2" fill="currentColor" fill-opacity="0.1" opacity="0.8"/>
      <path d="M 42 38 L 50 55 L 58 38" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.6"/>
      <circle cx="50" cy="50" r="30" stroke="currentColor" stroke-width="1" stroke-dasharray="3 5" opacity="0.25"/>
    </svg>`
  },

  celestialGate: {
    id: 'celestialGate', name: 'Celestial Gate', level: 6,
    color: '#d4a843',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="20" width="60" height="65" rx="30" stroke="currentColor" stroke-width="2" fill="currentColor" fill-opacity="0.06" opacity="0.7"/>
      <line x1="20" y1="85" x2="80" y2="85" stroke="currentColor" stroke-width="2" opacity="0.8"/>
      <line x1="50" y1="50" x2="50" y2="85" stroke="currentColor" stroke-width="1.5" opacity="0.5"/>
      <circle cx="50" cy="40" r="10" stroke="currentColor" stroke-width="1.5" opacity="0.7"/>
      <circle cx="50" cy="40" r="4" fill="currentColor" opacity="0.8"/>
      <path d="M 35 15 L 50 8 L 65 15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" fill="none" opacity="0.5"/>
    </svg>`
  },

  dodecahedron: {
    id: 'dodecahedron', name: 'Dodecahedron', level: 6,
    color: '#7dbfaf',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="50,8 82,28 82,72 50,92 18,72 18,28" stroke="currentColor" stroke-width="2" fill="currentColor" fill-opacity="0.06" opacity="0.7"/>
      <polygon points="50,22 70,34 70,66 50,78 30,66 30,34" stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.5"/>
      <line x1="50" y1="8" x2="50" y2="22" stroke="currentColor" stroke-width="1" opacity="0.4"/>
      <line x1="82" y1="28" x2="70" y2="34" stroke="currentColor" stroke-width="1" opacity="0.4"/>
      <line x1="82" y1="72" x2="70" y2="66" stroke="currentColor" stroke-width="1" opacity="0.4"/>
      <line x1="50" y1="92" x2="50" y2="78" stroke="currentColor" stroke-width="1" opacity="0.4"/>
      <line x1="18" y1="72" x2="30" y2="66" stroke="currentColor" stroke-width="1" opacity="0.4"/>
      <line x1="18" y1="28" x2="30" y2="34" stroke="currentColor" stroke-width="1" opacity="0.4"/>
      <circle cx="50" cy="50" r="5" fill="currentColor" opacity="0.8"/>
    </svg>`
  },

  tesseract: {
    id: 'tesseract', name: 'Tesseract', level: 6,
    color: '#b888d4',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="15" y="15" width="50" height="50" stroke="currentColor" stroke-width="1.5" fill="currentColor" fill-opacity="0.05" opacity="0.6"/>
      <rect x="35" y="35" width="50" height="50" stroke="currentColor" stroke-width="1.5" fill="currentColor" fill-opacity="0.05" opacity="0.6"/>
      <line x1="15" y1="15" x2="35" y2="35" stroke="currentColor" stroke-width="1" opacity="0.5"/>
      <line x1="65" y1="15" x2="85" y2="35" stroke="currentColor" stroke-width="1" opacity="0.5"/>
      <line x1="65" y1="65" x2="85" y2="85" stroke="currentColor" stroke-width="1" opacity="0.5"/>
      <line x1="15" y1="65" x2="35" y2="85" stroke="currentColor" stroke-width="1" opacity="0.5"/>
      <circle cx="50" cy="50" r="4" fill="currentColor" opacity="0.9"/>
    </svg>`
  },

  spiralGalaxy: {
    id: 'spiralGalaxy', name: 'Spiral Galaxy', level: 6,
    color: '#e8b870',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M 50 50 Q 50 30 65 25 Q 85 20 85 45 Q 85 70 60 72 Q 35 74 28 55 Q 22 36 40 25 Q 58 14 75 28" stroke="currentColor" stroke-width="2" fill="none" opacity="0.7"/>
      <path d="M 50 50 Q 50 65 38 72 Q 20 80 15 58 Q 10 36 35 28 Q 60 20 72 40 Q 80 56 65 68" stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.5"/>
      <circle cx="50" cy="50" r="5" fill="currentColor" opacity="0.9"/>
      <circle cx="50" cy="50" r="10" stroke="currentColor" stroke-width="1" opacity="0.3"/>
    </svg>`
  },

  unalome: {
    id: 'unalome', name: 'Unalome', level: 6,
    color: '#8aad6a',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M 50 90 L 50 55 Q 50 45 55 42 Q 60 40 60 48 Q 60 52 55 52 Q 48 52 48 44 Q 48 36 56 34 Q 64 32 64 42 Q 64 50 54 52 Q 44 54 42 44 Q 40 34 50 30 Q 60 26 64 36" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.8"/>
      <circle cx="50" cy="18" r="4" fill="currentColor" opacity="0.9"/>
      <circle cx="50" cy="18" r="8" stroke="currentColor" stroke-width="1" opacity="0.3"/>
    </svg>`
  },

  torusField: {
    id: 'torusField', name: 'Torus Field', level: 6,
    color: '#cf7a5e',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="50" rx="38" ry="38" stroke="currentColor" stroke-width="1" opacity="0.3"/>
      <ellipse cx="50" cy="50" rx="6" ry="38" stroke="currentColor" stroke-width="1.5" opacity="0.7"/>
      <ellipse cx="50" cy="50" rx="18" ry="38" stroke="currentColor" stroke-width="1.2" opacity="0.5"/>
      <ellipse cx="50" cy="50" rx="30" ry="38" stroke="currentColor" stroke-width="1" opacity="0.4"/>
      <ellipse cx="50" cy="50" rx="38" ry="6" stroke="currentColor" stroke-width="1" opacity="0.3"/>
      <circle cx="50" cy="50" r="3" fill="currentColor" opacity="0.9"/>
    </svg>`
  }
};

/* ─────────────────────────────────────────
   LEVEL CONFIGURATIONS
───────────────────────────────────────── */
const LEVELS = {
  1: {
    grid: { cols: 4, rows: 3 },
    className: 'grid-4x3',
    symbolKeys: ['seedOfLife','tetrahedron','fireAlchemy','waterAlchemy','earthAlchemy','vesicaPiscis'],
    name: 'Serenity',
    description: 'Sacred Geometry',
    starThresholds: { three: 0.90, two: 0.75 }
  },
  2: {
    grid: { cols: 4, rows: 4 },
    className: 'grid-4x4',
    symbolKeys: ['mandala4','labyrinth','ouroboros','shadowSelf','heroJourney','anima','collectiveSelf','trickster'],
    name: 'Clarity',
    description: 'Jungian Archetypes',
    starThresholds: { three: 0.88, two: 0.70 }
  },
  3: {
    grid: { cols: 6, rows: 4 },
    className: 'grid-6x4',
    symbolKeys: ['metatronCube','sriYantra','flowerOfLife','torusKnot','platonicSolid','goldenSpiral','sriChakra','merkaba','seedOfLife','tetrahedron','fireAlchemy','waterAlchemy'],
    name: 'Transcendence',
    description: 'Advanced Sacred Geometry',
    starThresholds: { three: 0.85, two: 0.68 }
  },
  4: {
    grid: { cols: 5, rows: 4 },
    className: 'grid-5x4',
    symbolKeys: ['enneagram','pentacle','caduceus','eyeOfHorus','celticKnot','dharmaWheel','ankh','tripleMoon','yinYang','philosopherStone'],
    name: 'Harmony',
    description: 'Esoteric Traditions',
    starThresholds: { three: 0.83, two: 0.65 }
  },
  5: {
    grid: { cols: 6, rows: 5 },
    className: 'grid-6x5',
    symbolKeys: ['hamsa','treeOfLife','hexagram','infinitySymbol','lotusFlower','valknut','runicCompass','metatronCube','sriYantra','flowerOfLife','enneagram','pentacle','caduceus','eyeOfHorus','celticKnot'],
    name: 'Awakening',
    description: 'Wisdom Traditions',
    starThresholds: { three: 0.80, two: 0.62 }
  },
  6: {
    grid: { cols: 7, rows: 6 },
    className: 'grid-7x6',
    symbolKeys: ['cosmicEye','quantumField','sacredHeart','celestialGate','dodecahedron','tesseract','spiralGalaxy','unalome','torusField','merkaba','goldenSpiral','sriChakra','dharmaWheel','ankh','tripleMoon','yinYang','philosopherStone','hamsa','treeOfLife','hexagram','infinitySymbol'],
    name: 'Infinity',
    description: 'Cosmic Consciousness',
    starThresholds: { three: 0.78, two: 0.58 }
  }
};

/* ─────────────────────────────────────────
   SPACE BACKGROUND
───────────────────────────────────────── */
class SpaceBackground {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.stars = [];
    this.numStars = 250;

    this._resize = this._resize.bind(this);
    window.addEventListener('resize', this._resize);
    this._resize();
    this._initStars();
    this._loop = this._loop.bind(this);
    requestAnimationFrame(this._loop);
  }

  _resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width;
    this.canvas.height = this.height;
  }

  _initStars() {
    this.stars = [];
    for (let i = 0; i < this.numStars; i++) {
      this.stars.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        r: Math.random() * 1.5 + 0.5,
        baseAlpha: Math.random() * 0.5 + 0.1,
        alphaPhase: Math.random() * Math.PI * 2,
        alphaSpeed: Math.random() * 0.02 + 0.005,
        speed: (Math.random() * 0.2 + 0.05) * (Math.random() < 0.5 ? 1 : -1)
      });
    }
  }

  _loop() {
    this.ctx.clearRect(0, 0, this.width, this.height);
    this.stars.forEach(s => {
      s.y -= s.speed;
      if (s.y < 0) s.y = this.height;
      if (s.y > this.height) s.y = 0;

      s.alphaPhase += s.alphaSpeed;
      const alpha = s.baseAlpha + Math.sin(s.alphaPhase) * 0.3;

      this.ctx.beginPath();
      this.ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(232, 237, 245, ${Math.max(0, Math.min(1, alpha))})`;
      this.ctx.fill();
    });
    requestAnimationFrame(this._loop);
  }
}

/* ─────────────────────────────────────────
   LOCAL STORAGE MANAGER
───────────────────────────────────────── */
const StorageManager = {
  getScores() {
    try { return JSON.parse(localStorage.getItem('sanctuary_scores')) || []; }
    catch { return []; }
  },
  saveScore(scoreData) {
    const scores = this.getScores();
    scores.push(scoreData);
    scores.sort((a, b) => b.score - a.score);
    localStorage.setItem('sanctuary_scores', JSON.stringify(scores.slice(0, 5)));
  },
  getAchievements() {
    try { return JSON.parse(localStorage.getItem('sanctuary_achievements')) || []; }
    catch { return []; }
  },
  unlockAchievement(id) {
    const achs = this.getAchievements();
    if (!achs.includes(id)) {
      achs.push(id);
      localStorage.setItem('sanctuary_achievements', JSON.stringify(achs));
      return true;
    }
    return false;
  }
};

/* ─────────────────────────────────────────
   AUDIO ENGINE
───────────────────────────────────────── */
class AudioEngine {
  constructor() {
    this._ctx = null;
    this._masterGain = null;
    this._ambientGain = null;
    this._sfxGain = null;
    this.muted = false;
    this._ambientNodes = [];
    this._ambientLayer = 0;
  }

  _ensureCtx() {
    if (this._ctx) return true;
    try {
      this._ctx = new (window.AudioContext || window.webkitAudioContext)();
      this._masterGain = this._ctx.createGain();
      this._masterGain.gain.value = this.muted ? 0 : 1;
      this._masterGain.connect(this._ctx.destination);
      this._ambientGain = this._ctx.createGain();
      this._ambientGain.gain.value = 0.12;
      this._ambientGain.connect(this._masterGain);
      this._sfxGain = this._ctx.createGain();
      this._sfxGain.gain.value = 0.55;
      this._sfxGain.connect(this._masterGain);
      return true;
    } catch(e) {
      console.warn('Web Audio not available');
      return false;
    }
  }

  _resume() {
    if (this._ctx && this._ctx.state === 'suspended') this._ctx.resume().catch(() => {});
  }

  _osc(type, freq, gainVal, duration, when = 0) {
    if (!this._ensureCtx()) return;
    this._resume();
    const ctx = this._ctx;
    const t = ctx.currentTime + when;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(gainVal, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(gain);
    gain.connect(this._sfxGain);
    osc.start(t);
    osc.stop(t + duration + 0.05);
  }

  playMatch(streakLevel = 0) {
    if (!this._ensureCtx()) return;
    const baseNotes = [523.25, 587.33, 659.25, 698.46, 783.99];
    const baseFreq = baseNotes[Math.min(streakLevel, baseNotes.length - 1)];
    this._osc('sine', baseFreq, 0.35, 1.2);
    this._osc('sine', baseFreq * 2, 0.12, 0.8, 0.01);
    this._osc('sine', baseFreq * 3, 0.06, 0.5, 0.02);
    this._osc('sine', baseFreq * 0.5, 0.15, 1.5, 0);
    this._osc('sine', baseFreq * 4, 0.03, 0.35, 0.03);
  }

  playMiss() {
    if (!this._ensureCtx()) return;
    this._osc('sine', 220, 0.12, 0.4);
    this._osc('sine', 196, 0.08, 0.5, 0.05);
  }

  playFlip() {
    if (!this._ensureCtx()) return;
    const ctx = this._ctx;
    this._resume();
    const bufferSize = ctx.sampleRate * 0.1;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize) * 0.2;
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass'; filter.frequency.value = 800; filter.Q.value = 0.5;
    const gain = ctx.createGain(); gain.gain.value = 0.3;
    source.connect(filter); filter.connect(gain); gain.connect(this._sfxGain);
    source.start();
  }

  playStreak(level) {
    if (!this._ensureCtx()) return;
    const sequences = { 2:[523,659,784], 3:[523,659,784,1047], 4:[523,659,784,1047,1319], 5:[523,659,784,1047,1319,1568] };
    const seq = sequences[Math.min(level, 5)] || sequences[2];
    seq.forEach((freq, i) => this._osc('sine', freq, 0.18, 0.5, i * 0.1));
  }

  playVictory() {
    if (!this._ensureCtx()) return;
    [523, 659, 784, 659, 784, 1047].forEach((freq, i) => this._osc('sine', freq, 0.25, 0.6, i * 0.15));
    this._osc('sine', 523, 0.15, 1.5, 0.9);
  }

  _createAmbientLayer(freq, volGain, detune = 0) {
    if (!this._ensureCtx()) return null;
    const ctx = this._ctx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    osc.type = 'sine'; osc.frequency.value = freq; osc.detune.value = detune;
    filter.type = 'lowpass'; filter.frequency.value = 600;
    gain.gain.value = 0;
    osc.connect(filter); filter.connect(gain); gain.connect(this._ambientGain);
    osc.start();
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(volGain, ctx.currentTime + 3);
    return { osc, gain };
  }

  startAmbient() {
    if (!this._ensureCtx() || this._ambientLayer > 0) return;
    this._resume();
    const d1 = this._createAmbientLayer(55, 0.3);
    const d2 = this._createAmbientLayer(82.4, 0.15, 5);
    const d3 = this._createAmbientLayer(110, 0.1);
    if (d1) this._ambientNodes.push(d1);
    if (d2) this._ambientNodes.push(d2);
    if (d3) this._ambientNodes.push(d3);
    this._ambientLayer = 1;
  }

  setAmbientIntensity(streakLevel) {
    if (!this._ctx || !this._ambientGain) return;
    const targetVol = Math.min(0.12 + streakLevel * 0.04, 0.28);
    this._ambientGain.gain.cancelScheduledValues(this._ctx.currentTime);
    this._ambientGain.gain.linearRampToValueAtTime(targetVol, this._ctx.currentTime + 2);
    if (streakLevel >= 3 && this._ambientLayer < 2) {
      const h1 = this._createAmbientLayer(220, 0.08, -3);
      const h2 = this._createAmbientLayer(330, 0.05, 7);
      if (h1) this._ambientNodes.push(h1);
      if (h2) this._ambientNodes.push(h2);
      this._ambientLayer = 2;
    }
    if (streakLevel >= 5 && this._ambientLayer < 3) {
      const h3 = this._createAmbientLayer(440, 0.04);
      if (h3) this._ambientNodes.push(h3);
      this._ambientLayer = 3;
    }
  }

  resetAmbient() {
    if (!this._ctx || !this._ambientGain) return;
    this._ambientGain.gain.cancelScheduledValues(this._ctx.currentTime);
    this._ambientGain.gain.linearRampToValueAtTime(0.12, this._ctx.currentTime + 2);
  }

  stopAmbient() {
    const ctx = this._ctx;
    if (!ctx) return;
    this._ambientNodes.forEach(({ osc, gain }) => {
      try { gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.5); osc.stop(ctx.currentTime + 1.6); } catch(e) {}
    });
    this._ambientNodes = []; this._ambientLayer = 0;
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this._masterGain) this._masterGain.gain.setValueAtTime(this.muted ? 0 : 1, this._ctx.currentTime);
    return this.muted;
  }
}

/* ─────────────────────────────────────────
   CONFETTI / PARTICLE CELEBRATION
───────────────────────────────────────── */
class CelebrationFX {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this._raf = null;
  }

  _resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  burst() {
    this._resize();
    this.particles = [];
    const colors = ['#d4a843','#7dbfaf','#e8c878','#5ebadf','#b888d4','#8aad6a','#e87040','#a8d8ce','#f5e2b0','#9d8ec0'];
    for (let i = 0; i < 120; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 5;
      this.particles.push({
        x: this.canvas.width * 0.5, y: this.canvas.height * 0.4,
        vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 4,
        life: 1, decay: 0.008 + Math.random() * 0.012,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 4 + Math.random() * 6,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.15,
        shape: Math.random() > 0.5 ? 'rect' : 'circle'
      });
    }
    if (this._raf) cancelAnimationFrame(this._raf);
    this._loop();
  }

  _loop() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.particles = this.particles.filter(p => p.life > 0);
    for (const p of this.particles) {
      p.x += p.vx; p.y += p.vy; p.vy += 0.12; p.vx *= 0.99;
      p.rotation += p.rotSpeed; p.life -= p.decay;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rotation);
      ctx.globalAlpha = Math.max(0, p.life); ctx.fillStyle = p.color;
      if (p.shape === 'rect') { ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2); }
      else { ctx.beginPath(); ctx.arc(0, 0, p.size / 2.5, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    }
    if (this.particles.length > 0) { this._raf = requestAnimationFrame(() => this._loop()); }
    else { ctx.clearRect(0, 0, this.canvas.width, this.canvas.height); }
  }
}

/* ─────────────────────────────────────────
   GAME STATE
───────────────────────────────────────── */
class MemoryGame {
  constructor() {
    this.audio = new AudioEngine();
    this.celebration = new CelebrationFX(document.getElementById('celebration-canvas'));
    this.spaceBg = new SpaceBackground('space-canvas');

    this.level = 1;
    this.isDaily = false;
    this.cards = [];
    this.flipped = [];
    this.matched = new Set();
    this.moves = 0;
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.isLocked = false;
    this.totalPairs = 0;
    this._previewTimeout = null;
    this._bannerTimeout = null;

    this._bindUI();
    this._showOnboarding();
  }

  _bindUI() {
    document.getElementById('btn-begin').addEventListener('click', () => this._closeOnboarding());

    // Main menu buttons — guard with optional chaining in case elements don't exist
    const btnStart = document.getElementById('btn-menu-start');
    if (btnStart) btnStart.addEventListener('click', () => this._closeMenuAndStart(false));

    const btnDaily = document.getElementById('btn-menu-daily');
    if (btnDaily) btnDaily.addEventListener('click', () => this._closeMenuAndStart(true));

    const btnScores = document.getElementById('btn-menu-scores');
    if (btnScores) btnScores.addEventListener('click', () => this._showScoresModal());

    const btnCloseScores = document.getElementById('btn-close-scores');
    if (btnCloseScores) btnCloseScores.addEventListener('click', () => {
      document.getElementById('scores-overlay').classList.add('hidden');
    });

    const btnAch = document.getElementById('btn-menu-achievements');
    if (btnAch) btnAch.addEventListener('click', () => this._showAchievementsModal());

    const btnCloseAch = document.getElementById('btn-close-achievements');
    if (btnCloseAch) btnCloseAch.addEventListener('click', () => {
      document.getElementById('achievements-overlay').classList.add('hidden');
    });

    const btnSettings = document.getElementById('btn-menu-settings');
    if (btnSettings) btnSettings.addEventListener('click', () => {
      document.getElementById('settings-overlay').classList.remove('hidden');
    });

    const btnCloseSettings = document.getElementById('btn-close-settings');
    if (btnCloseSettings) btnCloseSettings.addEventListener('click', () => {
      document.getElementById('settings-overlay').classList.add('hidden');
    });

    const toggleAudio = document.getElementById('toggle-audio');
    if (toggleAudio) toggleAudio.addEventListener('change', (e) => {
      this.audio.muted = !e.target.checked;
      if (this.audio._masterGain) this.audio._masterGain.gain.value = this.audio.muted ? 0 : 1;
    });

    const btnBackMenu = document.getElementById('btn-back-menu');
    if (btnBackMenu) btnBackMenu.addEventListener('click', () => {
      document.getElementById('game-container').classList.add('hidden');
      const mainMenu = document.getElementById('main-menu-overlay');
      if (mainMenu) mainMenu.classList.remove('hidden');
      if (this._previewTimeout) clearTimeout(this._previewTimeout);
    });

    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        document.querySelectorAll('.tab-btn').forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        document.getElementById(`tab-${tab}`).classList.add('active');
      });
    });

    document.querySelectorAll('.level-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const lvl = parseInt(btn.dataset.level, 10);
        if (lvl !== this.level) {
          this.level = lvl;
          document.querySelectorAll('.level-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.level === btn.dataset.level);
            b.setAttribute('aria-pressed', b.dataset.level === btn.dataset.level ? 'true' : 'false');
          });
          this._startGame();
        }
      });
    });

    document.getElementById('btn-mute').addEventListener('click', () => {
      this._initAudio();
      const muted = this.audio.toggleMute();
      document.getElementById('icon-sound-on').classList.toggle('hidden', muted);
      document.getElementById('icon-sound-off').classList.toggle('hidden', !muted);
    });

    document.getElementById('btn-restart').addEventListener('click', () => {
      this._initAudio();
      this._startGame();
    });

    document.getElementById('btn-replay').addEventListener('click', () => {
      this._closeCompletion();
      this._startGame();
    });

    document.getElementById('btn-next-level').addEventListener('click', () => {
      this._closeCompletion();
      const nextLevel = this.level < 6 ? this.level + 1 : 1;
      this.level = nextLevel;
      document.querySelectorAll('.level-btn').forEach(b => {
        b.classList.toggle('active', parseInt(b.dataset.level) === this.level);
        b.setAttribute('aria-pressed', parseInt(b.dataset.level) === this.level ? 'true' : 'false');
      });
      this._startGame();
    });
  }

  _initAudio() {
    if (!this.audio._ctx) this.audio.startAmbient();
    this.audio._resume();
  }

  _showOnboarding() {
    document.getElementById('onboarding-overlay').removeAttribute('hidden');
  }

  _closeOnboarding() {
    const overlay = document.getElementById('onboarding-overlay');
    overlay.classList.add('fade-out');
    setTimeout(() => {
      overlay.classList.add('hidden');
      overlay.classList.remove('fade-out');
      const mainMenu = document.getElementById('main-menu-overlay');
      if (mainMenu) {
        mainMenu.classList.remove('hidden');
      } else {
        // No main menu — go straight to game
        document.getElementById('game-container').classList.remove('hidden');
        this._initAudio();
        this._startGame();
      }
      this._initAudio();
    }, 350);
  }

  _closeMenuAndStart(isDaily) {
    const overlay = document.getElementById('main-menu-overlay');
    if (overlay) {
      overlay.classList.add('fade-out');
      setTimeout(() => {
        overlay.classList.add('hidden');
        overlay.classList.remove('fade-out');
        document.getElementById('game-container').classList.remove('hidden');
        this.isDaily = isDaily;
        this._startGame();
      }, 350);
    } else {
      document.getElementById('game-container').classList.remove('hidden');
      this.isDaily = isDaily;
      this._startGame();
    }
  }

  _showScoresModal() {
    const list = document.getElementById('scores-list');
    if (!list) return;
    const scores = StorageManager.getScores();
    list.innerHTML = scores.length === 0
      ? '<div class="score-entry" style="justify-content:center;color:var(--sage-300);">No journeys recorded yet.</div>'
      : scores.map((s, i) => `
          <div class="score-entry">
            <span><strong style="color:var(--gold-400)">#${i + 1}</strong> &nbsp;${new Date(s.date).toLocaleDateString()}</span>
            <strong>${s.score.toLocaleString()} pts</strong>
          </div>`).join('');
    document.getElementById('scores-overlay').classList.remove('hidden');
  }

  _showAchievementsModal() {
    const grid = document.getElementById('achievements-grid');
    if (!grid) return;
    const unlocked = StorageManager.getAchievements();
    const badges = [
      { id: 'first_play', icon: '◈', title: 'Awakened', desc: 'Complete your first journey.' },
      { id: 'streak_3',   icon: '✦', title: 'Flow State', desc: 'Achieve a 3× streak.' },
      { id: 'streak_5',   icon: '✧', title: 'Pure Focus', desc: 'Achieve a 5× streak.' },
      { id: 'beat_level_6', icon: '⟁', title: 'Cosmic Mind', desc: 'Complete the Infinity level.' }
    ];
    grid.innerHTML = badges.map(b => {
      const isUnlocked = unlocked.includes(b.id);
      return `<div class="achievement-card ${isUnlocked ? 'unlocked' : ''}">
        <span class="achievement-icon">${b.icon}</span>
        <span class="achievement-title">${b.title}</span>
        <span class="achievement-desc">${isUnlocked ? b.desc : '???'}</span>
      </div>`;
    }).join('');
    document.getElementById('achievements-overlay').classList.remove('hidden');
  }

  _closeCompletion() {
    const overlay = document.getElementById('completion-overlay');
    overlay.classList.add('fade-out');
    setTimeout(() => { overlay.classList.add('hidden'); overlay.classList.remove('fade-out'); }, 350);
  }

  /* ── Start Game ── */
  _startGame() {
    let config;
    if (this.isDaily) {
      config = {
        grid: { cols: 6, rows: 5 },
        className: 'grid-6x5',
        symbolKeys: this._shuffle(Object.keys(SYMBOLS)).slice(0, 15),
        starThresholds: { three: 0.85, two: 0.70 }
      };
    } else {
      config = LEVELS[this.level];
    }

    const totalCards = config.grid.cols * config.grid.rows;
    this.totalPairs = totalCards / 2;

    this.cards = [];
    this.flipped = [];
    this.matched = new Set();
    this.moves = 0;
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.isLocked = false;

    this._updateStreakClass(0);
    this._updateHUD();
    this.audio.resetAmbient();

    const symbolKeys = config.symbolKeys.slice(0, this.totalPairs);
    const deck = [...symbolKeys, ...symbolKeys];
    this._shuffle(deck);

    const board = document.getElementById('card-board');
    board.className = `card-board ${config.className}`;
    board.innerHTML = '';

    // Compute card size
    const cols = config.grid.cols;
    const rows = config.grid.rows;
    const gap = 12;
    const padding = 32;
    const headerH = 210;
    const availW = Math.min(window.innerWidth - padding * 2, 900);
    const availH = window.innerHeight - headerH;
    const cardW = Math.floor((availW - (cols - 1) * gap) / cols);
    const cardH = Math.floor((availH - (rows - 1) * gap) / rows);
    const cardSize = Math.max(60, Math.min(cardW, cardH, 130));
    board.style.setProperty('--card-size', cardSize + 'px');
    board.style.setProperty('--card-gap', gap + 'px');

    deck.forEach((symbolKey, idx) => {
      const symbol = SYMBOLS[symbolKey];
      const card = this._createCardElement(symbol, idx);
      board.appendChild(card);
      this.cards.push({ element: card, symbolKey, matched: false });
      card.classList.add('flipped'); // preview
    });

    this._buildPairsTrack();

    // Lock board during preview, then flip all back
    this.isLocked = true;
    if (this._previewTimeout) clearTimeout(this._previewTimeout);
    this._previewTimeout = setTimeout(() => {
      this.cards.forEach(c => { if (!c.matched) c.element.classList.remove('flipped'); });
      this.isLocked = false;
      this._previewTimeout = null;
    }, 3000);
  }

  _createCardElement(symbol, idx) {
    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.index = idx;
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `Card ${idx + 1}, face down`);
    card.innerHTML = `
      <div class="card-inner">
        <div class="card-face card-back" aria-hidden="true"><span class="card-back-glyph">◈</span></div>
        <div class="card-face card-front" aria-hidden="true">
          <div class="card-symbol" style="color: ${symbol.color}">${symbol.svg}</div>
        </div>
      </div>`;
    card.addEventListener('click', () => this._handleCardClick(idx));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this._handleCardClick(idx); }
    });
    return card;
  }

  _handleCardClick(idx) {
    this._initAudio();
    if (this.isLocked) return;
    if (this.matched.has(idx)) return;
    if (this.flipped.includes(idx)) return;
    if (this.flipped.length >= 2) return;

    const card = this.cards[idx];
    card.element.classList.add('flipped');
    card.element.setAttribute('aria-label', `Card ${idx + 1}, showing ${SYMBOLS[card.symbolKey].name}`);
    this.audio.playFlip();
    this.flipped.push(idx);

    if (this.flipped.length === 2) {
      this.moves++;
      this._updateHUD();
      this.isLocked = true;
      this._evaluatePair();
    }
  }

  _evaluatePair() {
    const [i1, i2] = this.flipped;
    const isMatch = this.cards[i1].symbolKey === this.cards[i2].symbolKey;
    if (isMatch) this._handleMatch(i1, i2);
    else this._handleMiss(i1, i2);
  }

  /* ─────────────────────────────────────
     FIX: removed the undefined this._checkWin() call that was
     throwing a TypeError and permanently locking the board after
     the first successful match. The actual win check below is
     sufficient and was already present.
  ───────────────────────────────────── */
  _handleMatch(i1, i2) {
    this.streak++;
    if (this.streak > this.bestStreak) this.bestStreak = this.streak;

    const multiplier = this._getStreakMultiplier();
    const points = Math.round(100 * multiplier);
    this.score += points;

    this._updateStreakClass(this.streak);
    this.audio.playMatch(this.streak - 1);
    this.audio.setAmbientIntensity(this.streak);

    setTimeout(() => {
      this.matched.add(i1);
      this.matched.add(i2);
      this.cards[i1].matched = true;
      this.cards[i2].matched = true;

      this.cards[i1].element.classList.add('matched', 'matched-animate');
      this.cards[i2].element.classList.add('matched', 'matched-animate');
      this.cards[i1].element.setAttribute('aria-label', `Matched: ${SYMBOLS[this.cards[i1].symbolKey].name}`);
      this.cards[i2].element.setAttribute('aria-label', `Matched: ${SYMBOLS[this.cards[i2].symbolKey].name}`);

      this._updatePairsTrack();
      this._updateHUD();

      this.flipped = [];
      this.isLocked = false;  // ← this now runs correctly

      if (this.streak >= 2) this._showStreakBanner(this.streak);

      // Win condition — all pairs matched
      if (this.matched.size === this.cards.length) {
        setTimeout(() => this._handleWin(), 600);
      }
    }, 300);
  }

  _handleMiss(i1, i2) {
    this.streak = 0;
    this._updateStreakClass(0);
    this.audio.playMiss();
    this.audio.resetAmbient();

    setTimeout(() => {
      this.cards[i1].element.classList.add('shake');
      this.cards[i2].element.classList.add('shake');

      setTimeout(() => {
        this.cards[i1].element.classList.remove('flipped', 'shake');
        this.cards[i2].element.classList.remove('flipped', 'shake');
        this.cards[i1].element.setAttribute('aria-label', `Card ${i1 + 1}, face down`);
        this.cards[i2].element.setAttribute('aria-label', `Card ${i2 + 1}, face down`);
        this.flipped = [];
        this.isLocked = false;
      }, 600);
    }, 500);
  }

  _handleWin() {
    this.audio.playVictory();
    this.celebration.burst();

    const pairs = this.totalPairs;
    const efficiency = pairs / Math.max(this.moves, pairs);
    const efficiencyBonus = Math.round((efficiency - 0.5) * this.score * 0.5);
    const finalScore = this.score + Math.max(0, efficiencyBonus);
    const accuracy = pairs / Math.max(this.moves, pairs);

    // FIX: guard starThresholds for daily/custom configs that may not have them
    const config = LEVELS[this.level] || {};
    const thresholds = config.starThresholds || { three: 0.85, two: 0.70 };
    let stars = 1;
    if (accuracy >= thresholds.three) stars = 3;
    else if (accuracy >= thresholds.two) stars = 2;

    StorageManager.saveScore({ score: finalScore, level: this.level, date: Date.now() });
    StorageManager.unlockAchievement('first_play');
    if (this.level === 6) StorageManager.unlockAchievement('beat_level_6');

    document.getElementById('stat-score').textContent = finalScore.toLocaleString();
    document.getElementById('stat-moves').textContent = this.moves;
    document.getElementById('stat-accuracy').textContent = `${Math.round(accuracy * 100)}%`;
    document.getElementById('stat-streak').textContent = this.bestStreak;

    const subtitles = {
      3: 'Perfect clarity. Your mind is a still pond.',
      2: 'A calm and focused performance.',
      1: 'Each attempt is a step toward serenity.'
    };
    document.getElementById('completion-subtitle').textContent = subtitles[stars];

    const nextBtn = document.getElementById('btn-next-level');
    nextBtn.textContent = this.level >= 6 ? 'Begin Again' : 'Next Level';

    this._renderCompletionStars(stars);
    setTimeout(() => { document.getElementById('completion-overlay').classList.remove('hidden'); }, 800);
  }

  _renderCompletionStars(count) {
    const container = document.getElementById('completion-stars');
    container.innerHTML = '';
    for (let i = 1; i <= 3; i++) {
      const star = document.createElement('span');
      star.className = 'star-icon';
      star.textContent = i <= count ? '★' : '☆';
      star.style.color = i <= count ? 'var(--gold-400)' : 'rgba(255,255,255,0.15)';
      container.appendChild(star);
      if (i <= count) setTimeout(() => star.classList.add('lit'), i * 300);
    }
    container.setAttribute('aria-label', `${count} out of 3 stars`);
  }

  _showStreakBanner(streak) {
    const messages = {
      2: { text: 'Connected', sub: '2 in a row' },
      3: { text: 'Flowing', sub: '3 consecutive' },
      4: { text: 'In the Zone', sub: '4 in a row' },
      5: { text: 'Pure Focus', sub: '5 consecutive' },
      6: { text: 'Transcendent', sub: '6 in a row' }
    };
    const msg = messages[Math.min(streak, 6)] || { text: `×${streak}`, sub: 'Streak!' };
    const banner = document.getElementById('streak-banner');
    banner.innerHTML = `<span class="streak-banner-text">${msg.text}</span><span class="streak-banner-sub">${msg.sub}</span>`;
    banner.classList.remove('hidden', 'exiting');
    this.audio.playStreak(streak);
    if (this._bannerTimeout) clearTimeout(this._bannerTimeout);
    this._bannerTimeout = setTimeout(() => {
      banner.classList.add('exiting');
      setTimeout(() => banner.classList.add('hidden'), 350);
    }, 1600);
  }

  _updateStreakClass(streak) {
    document.body.classList.remove('streak-2', 'streak-3', 'streak-4', 'streak-5plus');
    if (streak >= 5) { document.body.classList.add('streak-5plus'); StorageManager.unlockAchievement('streak_5'); }
    else if (streak >= 4) document.body.classList.add('streak-4');
    else if (streak >= 3) { document.body.classList.add('streak-3'); StorageManager.unlockAchievement('streak_3'); }
    else if (streak >= 2) document.body.classList.add('streak-2');

    const streakPill = document.getElementById('streak-pill');
    streakPill.classList.remove('active-2', 'active-3', 'active-4', 'active-5');
    if (streak >= 5) streakPill.classList.add('active-5');
    else if (streak >= 4) streakPill.classList.add('active-4');
    else if (streak >= 3) streakPill.classList.add('active-3');
    else if (streak >= 2) streakPill.classList.add('active-2');

    const multEl = document.getElementById('streak-multiplier');
    const mult = this._getStreakMultiplier();
    multEl.textContent = streak >= 2 ? `×${mult.toFixed(1)}` : '';
  }

  _updateHUD() {
    const scoreEl = document.getElementById('hud-score');
    const prevScore = parseInt(scoreEl.textContent.replace(/,/g, ''), 10) || 0;
    if (this.score !== prevScore) {
      scoreEl.textContent = this.score.toLocaleString();
      scoreEl.classList.remove('pop');
      void scoreEl.offsetWidth;
      scoreEl.classList.add('pop');
      setTimeout(() => scoreEl.classList.remove('pop'), 400);
    }
    document.getElementById('hud-streak').textContent = this.streak;
    document.getElementById('hud-moves').textContent = this.moves;
  }

  _buildPairsTrack() {
    const track = document.getElementById('pairs-track');
    track.innerHTML = '';
    for (let i = 0; i < this.totalPairs; i++) {
      const dot = document.createElement('div');
      dot.className = 'pair-dot';
      dot.dataset.pair = i;
      track.appendChild(dot);
    }
  }

  _updatePairsTrack() {
    const matchedPairs = this.matched.size / 2;
    document.querySelectorAll('.pair-dot').forEach((dot, i) => {
      if (i < matchedPairs) dot.classList.add('matched');
    });
    document.getElementById('pairs-track').setAttribute('aria-label', `${matchedPairs} of ${this.totalPairs} pairs found`);
  }

  _getStreakMultiplier() {
    if (this.streak <= 1) return 1;
    if (this.streak === 2) return 1.5;
    if (this.streak === 3) return 2;
    return 3;
  }

  _shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
}

/* ─────────────────────────────────────────
   INIT
───────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  window._game = new MemoryGame();
});

window.addEventListener('resize', () => {
  if (window._game && window._game.cards.length > 0) {
    window._game._startGame();
  }
});