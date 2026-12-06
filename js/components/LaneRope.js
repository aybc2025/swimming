import { $, reducedMotion } from './dom.js';
import { statusAt } from '../derive.js';

let builtFor = null;

// Floats are built once per level and then only change class, so state changes can transition.
export function renderLaneRope(level, session) {
  const rope = $('rope');
  if (builtFor !== level.id) {
    builtFor = level.id;
    rope.replaceChildren(...level.skills.map((_, i) => {
      const f = document.createElement('span');
      f.className = 'float';
      f.style.setProperty('--i', i);   // CSSOM is allowed under the CSP; inline style attributes are not
      return f;
    }));
    if (!reducedMotion()) { rope.classList.add('enter'); setTimeout(() => rope.classList.remove('enter'), 280 + level.skills.length * 40 + 50); }
  }
  [...rope.children].forEach((el, i) => {
    const st = statusAt(level.skills[i], session);
    el.className = 'float' + (st === 'new' ? ' n' : st === 'ready' ? ' r' : '');
  });
}
