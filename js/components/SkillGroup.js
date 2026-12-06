import { esc } from './dom.js';
import { SkillRow } from './SkillRow.js';

// `collapsible` groups render as <details> (closed by default).
export function SkillGroup(title, skills, level, session, { collapsible = false, open = false } = {}) {
  if (!skills.length) return '';
  const rows = skills.map(s => SkillRow(s, level, session)).join('');
  return collapsible
    ? `<details class="group" data-group="${esc(title)}"${open ? ' open' : ''}><summary>${esc(title)}<span class="count">${skills.length}</span></summary>${rows}</details>`
    : `<section class="group"><h2>${esc(title)}<span class="count">${skills.length}</span></h2>${rows}</section>`;
}
