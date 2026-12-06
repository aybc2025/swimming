import { esc } from './dom.js';
const KNOWN = new Set(['wave','pool','steps','walk','drop','dive','bob','balance','back-float','front-float','glide','kick']);
// Unknown names (or leftover emoji in a level file) fall back to the wave icon.
export const Icon = name => `<svg class="icon" aria-hidden="true"><use href="icons/sprite.svg#i-${KNOWN.has(name) ? esc(name) : 'wave'}"></use></svg>`;
