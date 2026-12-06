// Swimming Progress – renderer. All content lives in /data/*.json (see data/README.md).
const $ = id => document.getElementById(id);
let level = null;   // currently loaded level object

// ── helpers ──
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const res = (s, i) => (s.results[i] || 'NR');
const last = () => level.sessions.length - 1;
const isReady = (s, i) => res(s, i) === 'R';
const names = list => list.map(s => `<strong>${esc(s.name)}</strong>`).join(', ');

// status of a skill in the latest session vs the one before it
function status(s) {
  const n = last();
  if (n < 1) return '';
  const now = isReady(s, n), prev = isReady(s, n - 1);
  if (now && !prev) return 'new';
  if (!now && s.results.slice(0, n).includes('R')) return 'regressed';
  return '';
}

function cardClass(s) {
  const st = status(s);
  if (st === 'new') return 'aug-new';
  if (st === 'regressed') return 'regressed';
  if (level.sessions.every((_, i) => isReady(s, i))) return 'all-ready';
  return '';
}

function tagHtml(s) {
  const st = status(s);
  const short = esc(level.sessions[last()].short);
  if (st === 'new') return `<span class="tag new-latest">⭐ ${short} new</span>`;
  if (st === 'regressed') return `<span class="tag regressed">⚠️ Needs work</span>`;
  return '';
}

function renderSkill(s) {
  const badges = level.sessions.map((ses, i) =>
    `<div><span class="skill-date-label">${esc(ses.short)}</span><span class="badge ${res(s, i).toLowerCase()}">${res(s, i)}</span></div>`).join('');
  const tip = s.tip ? `<div class="tip ${esc(s.tipType || '')}">${esc(s.tip)}</div>` : '';
  return `
  <div class="skill-card ${cardClass(s)}">
    <div class="skill-header" onclick="toggleSkill(this)">
      <span class="skill-icon">${esc(s.icon)}</span>
      <div class="skill-name">${esc(s.name)}${tagHtml(s)}</div>
      <div class="skill-badges">${badges}</div>
      <span class="chevron">▼</span>
    </div>
    <div class="skill-body"><p>${esc(s.desc)}</p>${tip}</div>
  </div>`;
}

function toggleSkill(header) {
  const wasOpen = header.classList.contains('open');
  document.querySelectorAll('.skill-header.open').forEach(h => {
    h.classList.remove('open');
    h.nextElementSibling.classList.remove('open');
  });
  if (!wasOpen) {
    header.classList.add('open');
    header.nextElementSibling.classList.add('open');
  }
}

function showTab(name, btn) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  $('tab-' + name).classList.add('active');
}

// ── render whole level ──
function renderLevel(lv) {
  level = lv;
  const sess = lv.sessions, n = last(), total = lv.skills.length;
  const counts = sess.map((_, i) => lv.skills.filter(s => isReady(s, i)).length);
  const pct = counts.map(c => Math.round(c / total * 100));
  const cls = i => 's' + (i % 4);

  document.title = `Swimming Progress – ${lv.name}`;
  $('hdr-sub').textContent = `${sess.map(s => s.label).join(' · ')} · ${lv.name}`;

  // summary
  const gain = counts[n] - counts[0];
  $('summary').innerHTML = sess.map((s, i) => `
    <div class="summary-col"><div class="label">${esc(s.label)}</div>
      <div class="big ${cls(i)}">${counts[i]}<span style="font-size:0.85rem;font-weight:700">/${total}</span></div>
      <div class="sub">ready</div></div>`).join('') + (n > 0 ? `
    <div class="summary-col"><div class="label">Total gain</div>
      <div class="big gold">${gain >= 0 ? '+' : ''}${gain}</div><div class="sub">skills 🎉</div></div>` : '');

  // progress bars
  $('progress-rows').innerHTML = sess.map((s, i) => `
    <div class="progress-row">
      <div class="progress-row-label ${cls(i)}">${esc(s.label)}</div>
      <div class="progress-track"><div class="progress-bar bar-${cls(i)}" data-w="${pct[i]}" style="transition-delay:${i * 0.15}s"></div></div>
      <div class="progress-pct ${cls(i)}">${pct[i]}%</div></div>`).join('');
  $('progress-headline').textContent = `${pct[n]}% in ${sess[n].label}!`;
  setTimeout(() => document.querySelectorAll('.progress-bar').forEach(b => b.style.width = b.dataset.w + '%'), 300);

  // banners
  const newly = lv.skills.filter(s => status(s) === 'new');
  const regressed = lv.skills.filter(s => status(s) === 'regressed');
  const working = lv.skills.filter(s => !isReady(s, n));
  const banner = (c, title, body) => `<div class="new-banner ${c}-banner"><h3>${title}</h3><p>${body}</p></div>`;
  $('banners').innerHTML =
    (newly.length ? banner('purple', `⭐ ${newly.length} New Skill${newly.length > 1 ? 's' : ''} in ${esc(sess[n].label)}!`, names(newly)) : '') +
    (regressed.length ? banner('orange', `⚠️ ${regressed.length} Skill${regressed.length > 1 ? 's' : ''} Need Practice`,
      `${names(regressed)} ${regressed.length > 1 ? 'were' : 'was'} Ready before but not in ${esc(sess[n].label)} — just need a bit of refreshing!`) : '') +
    (working.length ? banner('gold', `📋 ${working.length} Skill${working.length > 1 ? 's' : ''} Still in Progress`, `${names(working)} — the focus for next session.`) :
      banner('gold', '🏆 All skills ready!', `Everything in ${esc(lv.name)} is done — time for the next level!`));

  // tabs
  const ready = lv.skills.filter(s => isReady(s, n));
  $('tabs').innerHTML = `
    <button class="tab active" role="tab" onclick="showTab('all',this)">All (${total})</button>
    <button class="tab" role="tab" onclick="showTab('ready',this)">✅ Ready (${ready.length})</button>
    <button class="tab" role="tab" onclick="showTab('working',this)">🔄 Working (${working.length})</button>`;
  ['all', 'ready', 'working'].forEach(k => $('tab-' + k).classList.toggle('active', k === 'all'));
  $('tab-all').innerHTML = lv.skills.map(renderSkill).join('');
  $('tab-ready').innerHTML = ready.map(renderSkill).join('');
  $('tab-working').innerHTML = working.map(renderSkill).join('');
}

// ── level loading / picker ──
async function loadJSON(path) {
  const r = await fetch(path);
  if (!r.ok) throw new Error(path + ' → ' + r.status);
  return r.json();
}

async function selectLevel(id) {
  localStorage.setItem('level', id);
  document.querySelectorAll('.level-btn').forEach(b => b.classList.toggle('active', b.dataset.id === id));
  try { renderLevel(await loadJSON(`data/${id}.json`)); }
  catch (e) { $('banners').innerHTML = `<div class="load-error">Couldn't load ${esc(id)}: ${esc(e.message)}</div>`; }
}

async function init() {
  const ids = await loadJSON('data/levels.json');
  const levels = await Promise.all(ids.map(id => loadJSON(`data/${id}.json`).then(l => ({ id, name: l.name }))));
  $('level-picker').innerHTML = levels.length > 1
    ? levels.map(l => `<button class="level-btn" data-id="${esc(l.id)}" onclick="selectLevel('${esc(l.id)}')">${esc(l.name)}</button>`).join('') : '';
  const saved = localStorage.getItem('level');
  selectLevel(ids.includes(saved) ? saved : ids[0]);
}
init().catch(e => { $('banners').innerHTML = `<div class="load-error">Couldn't load data: ${esc(e.message)}</div>`; });

// ── SERVICE WORKER ──
if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    try {
      const reg = await navigator.serviceWorker.register('sw.js');
      reg.addEventListener('updatefound', () => {
        const nw = reg.installing;
        nw.addEventListener('statechange', () => {
          if (nw.state === 'installed' && navigator.serviceWorker.controller) {
            const b = $('update-banner');
            b.classList.add('visible');
            b.addEventListener('click', () => { nw.postMessage({ type: 'SKIP_WAITING' }); location.reload(); });
          }
        });
      });
      $('offline-note').classList.add('visible');
    } catch (e) { console.warn('SW failed:', e); }
  });
}

// ── OFFLINE ──
function updateOnlineStatus() { $('offline-pill').classList.toggle('visible', !navigator.onLine); }
window.addEventListener('online', updateOnlineStatus);
window.addEventListener('offline', updateOnlineStatus);
updateOnlineStatus();

// ── INSTALL ──
let deferredPrompt = null;
const installBanner = $('install-banner');
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault(); deferredPrompt = e;
  setTimeout(() => installBanner.classList.add('visible'), 3000);
});
$('install-btn').addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBanner.classList.remove('visible');
});
$('install-dismiss').addEventListener('click', () => { installBanner.classList.remove('visible'); deferredPrompt = null; });
window.addEventListener('appinstalled', () => { installBanner.classList.remove('visible'); deferredPrompt = null; });
