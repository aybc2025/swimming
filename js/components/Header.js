import { esc, $ } from './dom.js';
import { countReady } from '../derive.js';
import { renderLaneRope } from './LaneRope.js';
import { renderSessionSwitch } from './SessionSwitch.js';

export function renderHeader(level, session) {
  const ready = countReady(level, session), total = level.skills.length;
  $('title').textContent = level.name;
  $('ready').textContent = ready;
  $('total').textContent = `of ${total} skills ready`;
  const gain = ready - countReady(level, 0);
  $('delta').textContent = session > 0 ? `${gain >= 0 ? '+' : '−'}${Math.abs(gain)} since ${level.sessions[0].label}` : '';
  $('rope').setAttribute('aria-label', `${ready} of ${total} skills ready in ${level.sessions[session].label}`);
  document.title = `${level.name} · Swim Tracker`;
  renderLaneRope(level, session);
  renderSessionSwitch(level, session);
}
