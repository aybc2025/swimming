import { esc, $ } from './dom.js';

// Radio-style segmented control; arrow keys move between sessions.
export function renderSessionSwitch(level, session) {
  const el = $('switch');
  const key = level.id + level.sessions.length;
  if (el.dataset.key !== key) {
    el.dataset.key = key;
    el.innerHTML = level.sessions.map((s, i) => `<button role="radio" data-session="${i}">${esc(s.label)}</button>`).join('');
  }
  [...el.children].forEach((b, i) => { b.setAttribute('aria-checked', i === session); b.tabIndex = i === session ? 0 : -1; });
}

export function onSessionKeys(el, select) {
  el.addEventListener('keydown', e => {
    const n = el.children.length, cur = Number(document.activeElement?.dataset?.session);
    if (Number.isNaN(cur)) return;
    const rtl = getComputedStyle(el).direction === 'rtl';
    let next = cur;
    if (e.key === (rtl ? 'ArrowLeft' : 'ArrowRight') || e.key === 'ArrowDown') next = Math.min(n - 1, cur + 1);
    else if (e.key === (rtl ? 'ArrowRight' : 'ArrowLeft') || e.key === 'ArrowUp') next = Math.max(0, cur - 1);
    else return;
    e.preventDefault(); select(next); el.children[next].focus();
  });
}
