// Loading and validating level files. Errors name the file and field so a JSON typo is easy to find.
async function getJSON(path) {
  const r = await fetch(path);
  if (!r.ok) throw new Error(`${path}: HTTP ${r.status}`);
  try { return await r.json(); }
  catch { throw new Error(`${path}: not valid JSON`); }
}

function validate(id, lv) {
  const f = `data/${id}.json`;
  if (!lv || typeof lv.name !== 'string') throw new Error(`${f}: "name" is missing`);
  if (!Array.isArray(lv.sessions) || !lv.sessions.length) throw new Error(`${f}: "sessions" must be a non-empty list`);
  lv.sessions.forEach((s, i) => { if (!s.label || !s.short) throw new Error(`${f}: sessions[${i}] needs "label" and "short"`); });
  if (!Array.isArray(lv.skills)) throw new Error(`${f}: "skills" must be a list`);
  lv.skills.forEach((s, i) => {
    if (!s.name) throw new Error(`${f}: skills[${i}] has no "name"`);
    if (!Array.isArray(s.results)) throw new Error(`${f}: "${s.name}" needs a "results" list`);
    s.results.forEach(r => { if (r !== 'R' && r !== 'NR') throw new Error(`${f}: "${s.name}" has result "${r}" (use "R" or "NR")`); });
  });
  return lv;
}

export const loadLevelIds = () => getJSON('data/levels.json');
export async function loadLevel(id) {
  return { id, ...validate(id, await getJSON(`data/${id}.json`)) };
}
