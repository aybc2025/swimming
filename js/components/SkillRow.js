import { esc } from './dom.js';
import { Icon } from './Icon.js';
import { statusAt, lastReadyIndex } from '../derive.js';

export const historyDots = (skill, level) =>
  `<span class="hist" role="img" aria-label="${esc(level.sessions.map((s, i) => `${s.label}: ${skill.results[i] === 'R' ? 'ready' : 'not ready'}`).join(', '))}">${
    level.sessions.map((_, i) => `<i class="${skill.results[i] === 'R' ? 'r' : ''}"></i>`).join('')}</span>`;

export function statusChip(skill, level, session) {
  const st = statusAt(skill, session);
  if (st === 'new') return '<span class="chip">New</span>';
  if (st === 'practise') return `<span class="chip practise">Was ready in ${esc(level.sessions[lastReadyIndex(skill, session)].label)}</span>`;
  return '';
}

export function SkillRow(skill, level, session) {
  const idx = level.skills.indexOf(skill);
  return `<button class="row" data-skill="${idx}">
    <span class="ic">${Icon(skill.icon)}</span>
    <span class="name">${esc(skill.name)}</span>
    ${statusChip(skill, level, session) || historyDots(skill, level)}
  </button>`;
}
