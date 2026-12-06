import { esc, $, reducedMotion } from './dom.js';
import { statusChip } from './SkillRow.js';

let dlg;
const dlgEl = () => dlg || (dlg = $('sheet'));

export function openSheet(skill, level, session) {
  const d = dlgEl();
  d.classList.remove('closing');
  d.innerHTML = `
    <div class="sheet-top"><div class="grab"></div>${statusChip(skill, level, session)}</div>
    <h2>${esc(skill.name)}</h2>
    <div class="timeline">${level.sessions.map((s, i) => {
      const ok = skill.results[i] === 'R';
      return `<div class="${ok ? 'ok' : 'no'}"><b>${ok ? 'Ready' : 'Not ready'}</b>${esc(s.label)}</div>`;
    }).join('')}</div>
    <p class="desc">${esc(skill.desc)}</p>
    ${skill.tip ? `<p class="tip">${esc(skill.tip)}</p>` : ''}
    <button class="sheet-close" data-action="close">Close</button>`;
  if (!d.open) d.showModal();
  d.scrollTop = 0;
}

export function closeSheet() {
  const d = dlgEl();
  if (!d.open) return;
  if (reducedMotion()) return d.close();
  d.classList.add('closing');
  setTimeout(() => { d.close(); d.classList.remove('closing'); }, 200);
}

export function initSheet() {
  const d = dlgEl();
  d.addEventListener('cancel', e => { e.preventDefault(); closeSheet(); });          // Escape
  d.addEventListener('click', e => { if (e.target === d) closeSheet(); });            // scrim
  // swipe down on the top strip to dismiss
  let y0 = null;
  d.addEventListener('pointerdown', e => { if (e.target.closest('.sheet-top')) y0 = e.clientY; });
  d.addEventListener('pointerup', e => { if (y0 !== null && e.clientY - y0 > 60) closeSheet(); y0 = null; });
  d.addEventListener('pointercancel', () => { y0 = null; });
}
