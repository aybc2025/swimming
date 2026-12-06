import { loadLevelIds, loadLevel } from './data.js';
import { state, set, subscribe, remember, recall } from './state.js';
import { groupsAt } from './derive.js';
import { $ } from './components/dom.js';
import { renderHeader } from './components/Header.js';
import { renderLevelPicker } from './components/LevelPicker.js';
import { onSessionKeys } from './components/SessionSwitch.js';
import { SkillGroup } from './components/SkillGroup.js';
import { ErrorState } from './components/ErrorState.js';
import { initSheet, openSheet, closeSheet } from './components/SkillSheet.js';
import { initPWA } from './pwa.js';

let levels = [];       // [{id, name}]
let targetId = null;   // level being loaded (for retry)

function render() {
  const { level, session, error } = state;
  if (error) {
    $('hero').hidden = true;
    $('groups').innerHTML = ErrorState(error.title, error.text, 'Try again');
    return;
  }
  if (!level) return;
  $('hero').hidden = false;
  renderHeader(level, session);
  renderLevelPicker(levels, level.id);
  if (!level.skills.length) { $('groups').innerHTML = ErrorState('No skills in this level yet', 'Add skills to this level’s data file.'); return; }
  const g = groupsAt(level, session);
  const open = new Set([...document.querySelectorAll('details.group[open]')].map(d => d.dataset.group));
  $('groups').innerHTML =
    SkillGroup('Practise next', g.practise, level, session) +
    SkillGroup(`New in ${level.sessions[session].label}`, g.fresh, level, session) +
    SkillGroup('Mastered', g.mastered, level, session, { collapsible: true, open: open.has('Mastered') });
}

async function selectLevel(id) {
  targetId = id;
  try {
    const level = await loadLevel(id);
    remember('level', id);
    const raw = recall('session:' + id);
    const saved = raw === null ? NaN : Number(raw);
    const session = Number.isInteger(saved) && saved >= 0 && saved < level.sessions.length ? saved : level.sessions.length - 1;
    set({ level, session, error: null });
  } catch (e) {
    console.warn(e);
    const name = levels.find(l => l.id === id)?.name || 'this level';
    set({ error: { title: `Couldn’t load ${name}`, text: 'Check your connection and try again. Levels you’ve already opened still work offline.' } });
  }
}

async function init() {
  initSheet(); initPWA();
  subscribe(render);
  onSessionKeys($('switch'), i => pickSession(i));
  const pickSession = i => { remember('session:' + state.level.id, i); set({ session: i }); };

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-level],[data-session],[data-skill],[data-action]');
    if (!t) return;
    if (t.dataset.level) selectLevel(t.dataset.level);
    else if (t.dataset.session !== undefined) pickSession(Number(t.dataset.session));
    else if (t.dataset.skill !== undefined) openSheet(state.level.skills[Number(t.dataset.skill)], state.level, state.session);
    else if (t.dataset.action === 'close') closeSheet();
    else if (t.dataset.action === 'retry') targetId ? selectLevel(targetId) : location.reload();
  });

  try {
    const ids = await loadLevelIds();
    levels = ids.map(id => ({ id, name: id }));
    const saved = recall('level');
    const first = ids.includes(saved) ? saved : ids[0];
    await selectLevel(first);
    // fill in real names for the picker (cheap: files are cached after the first load)
    levels = await Promise.all(ids.map(id => loadLevel(id).then(l => ({ id, name: l.name })).catch(() => ({ id, name: id }))));
    render();
  } catch (e) {
    console.warn(e);
    set({ error: { title: 'Couldn’t load the app data', text: 'Check your connection and try again.' } });
  }
}
init();
