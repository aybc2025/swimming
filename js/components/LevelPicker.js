import { esc, $ } from './dom.js';

export function renderLevelPicker(levels, activeId) {
  $('levels').innerHTML = levels.length < 2 ? '' : levels.map(l =>
    `<button class="level-btn" data-level="${esc(l.id)}" aria-pressed="${l.id === activeId}">${esc(l.name)}</button>`).join('');
}
