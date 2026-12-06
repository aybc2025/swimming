import { esc } from './dom.js';
import { Icon } from './Icon.js';

export const ErrorState = (title, text, action) =>
  `<div class="state">${Icon('wave')}<h2>${esc(title)}</h2><p>${esc(text)}</p>${action ? `<button class="btn" data-action="retry">${esc(action)}</button>` : ''}</div>`;
