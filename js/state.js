// One small store. Components subscribe; they never talk to each other.
const KEY = 'swim-tracker:';
const subs = new Set();
export const state = { level: null, session: 0, error: null };

export const subscribe = fn => { subs.add(fn); return () => subs.delete(fn); };
export const set = patch => { Object.assign(state, patch); subs.forEach(fn => fn(state)); };

export const remember = (k, v) => { try { localStorage.setItem(KEY + k, v); } catch {} };
export const recall = k => { try { return localStorage.getItem(KEY + k); } catch { return null; } };
