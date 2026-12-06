// Pure functions: everything the UI shows is computed here from the level data.
export const isReady = (skill, i) => skill.results[i] === 'R';

// 'new' = ready now, not before · 'practise' = not ready now, was ready earlier
// 'ready' = ready and not new · 'next' = not ready, never ready yet
export function statusAt(skill, i) {
  const now = isReady(skill, i);
  if (now) return i > 0 && !isReady(skill, i - 1) ? 'new' : 'ready';
  return skill.results.slice(0, i).includes('R') ? 'practise' : 'next';
}

export function lastReadyIndex(skill, i) {
  for (let k = i - 1; k >= 0; k--) if (isReady(skill, k)) return k;
  return -1;
}

export const countReady = (level, i) => level.skills.filter(s => isReady(s, i)).length;

export function groupsAt(level, i) {
  const by = k => level.skills.filter(s => statusAt(s, i) === k);
  const practise = [...by('practise'), ...by('next')];
  return { practise, fresh: by('new'), mastered: by('ready') };
}
