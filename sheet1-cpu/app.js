const $ = (s, r = document) => r.querySelector(s);
const LS = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
let solved = new Set(LS.get('cf-solved', []));
let state = { f: 'all', q: '' };
const DIFF = { easy: 'سهل', mid: 'متوسط', hard: 'صعب' };
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// تلوين كود C++ بسيط بدون مكتبات
function hl(code) {
  const re = /(\/\/.*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(^\s*#.*$)|\b(\d+\.?\d*)\b|\b(int|long|double|float|char|bool|void|auto|const|for|while|if|else|return|break|continue|using|namespace|struct|class|typedef|string|vector|map|set|pair|cin|cout|endl|true|false|unsigned|sort|min|max)\b/gm;
  return esc(code).replace(re, (m, c, s, p, n, k) =>
    c ? `<span class="c">${m}</span>` : s ? `<span class="s">${m}</span>` :
    p ? `<span class="d">${m}</span>` : n ? `<span class="n">${m}</span>` : `<span class="k">${m}</span>`);
}

function codeBlock(sol) {
  return `<div class="code"><button class="copy">نسخ</button><pre><code>${hl(sol.code)}</code></pre></div>
  <p class="meta">Time: ${sol.time} | Memory: ${sol.space}</p>`;
}

function card(p) {
  return `<article class="card ${solved.has(p.id) ? 'done' : ''}" data-id="${p.id}">
    <div class="row">
      <span class="num">${p.id}</span><h2>${esc(p.title)}</h2>
      <span class="badge ${p.diff}">${DIFF[p.diff]}</span>
    </div>
    <div class="row" style="margin-top:6px">${p.tags.map(t => `<span class="tag">#${t}</span>`).join('')}</div>
    <div class="acts">
      <a class="btn on" href="${p.url}" target="_blank" rel="noopener">افتح على Codeforces</a>
      <button class="btn" data-a="hint">أعطني تلميح (<span class="hc">0</span>/${p.hints.length})</button>
      <button class="btn" data-a="exp">الشرح</button>
      <button class="btn" data-a="sol">الحل</button>
      <button class="btn solve" data-a="done">${solved.has(p.id) ? 'حليتها ✓' : 'علّمها كمحلولة'}</button>
    </div>
    <div class="slot"></div>
  </article>`;
}

function render() {
  const q = state.q.trim().toLowerCase();
  const list = PROBLEMS.filter(p =>
    (state.f === 'all' || (state.f === 'todo' ? !solved.has(p.id) : p.diff === state.f)) &&
    (!q || (p.title + ' ' + p.tags.join(' ')).toLowerCase().includes(q)));
  $('#list').innerHTML = list.map(card).join('');
  $('#empty').hidden = list.length > 0;
  const pct = PROBLEMS.length ? solved.size / PROBLEMS.length * 100 : 0;
  $('#bar').style.width = pct + '%';
  $('#count').textContent = solved.size + ' / ' + PROBLEMS.length;
}

// بنخزّن لكل بطاقة أي لوحة مفتوحة وكم تلميح انكشف
const open = {};
const confirmed = new Set(); // مسائل أكّد الطالب عرض حلها بهالجلسة

// نافذة التأكيد قبل عرض الكود
const dlg = $('#confirm'); let pending = null;
function ask(cb) { pending = cb; dlg.hidden = false; $('#cNo').focus(); }
function closeDlg() { dlg.hidden = true; pending = null; }
$('#cYes').addEventListener('click', () => { const f = pending; closeDlg(); if (f) f(); });
$('#cNo').addEventListener('click', closeDlg);
dlg.addEventListener('click', e => { if (e.target === dlg) closeDlg(); });

// الشاشة الافتتاحية: بتظهر أول زيارة بس (أو مع ?splash للمعاينة)
const root = document.documentElement;
function closeSplash() {
  const sp = $('#splash');
  if (!root.classList.contains('splash-on') || sp.classList.contains('out')) return;
  sp.classList.add('out');
  setTimeout(() => root.classList.remove('splash-on'), 600);
}
if (root.classList.contains('splash-on')) {
  $('#splash').addEventListener('click', closeSplash);
  setTimeout(closeSplash, 4500);
}
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (!dlg.hidden) closeDlg(); else closeSplash();
});
function panel(c, p) {
  const s = open[p.id] || {};
  const slot = $('.slot', c);
  let h = '';
  if (s.hints) h += `<div class="panel">${p.hints.slice(0, s.hints).map((t, i) => `<p class="hint"><b>تلميح ${i + 1}:</b> ${esc(t)}</p>`).join('')}</div>`;
  if (s.exp) h += `<div class="panel"><p class="sum"><b>فكرة المسألة:</b> ${esc(p.summary)}</p><p>${esc(p.explanation)}</p>${p.rule ? `<div class="rule"><b>القانون العام:</b> ${esc(p.rule.text)}<code>${esc(p.rule.formula)}</code></div>` : ''}</div>`;
  if (s.sol !== undefined) {
    const i = s.sol;
    h += `<div class="panel"><div class="tabs">${p.solutions.map((x, j) => `<button class="btn ${j === i ? 'on' : ''}" data-tab="${j}">${esc(x.name)}</button>`).join('')}</div>${codeBlock(p.solutions[i])}</div>`;
  }
  slot.innerHTML = h;
  $('.hc', c).textContent = s.hints || 0;
}

$('#list').addEventListener('click', e => {
  const c = e.target.closest('.card'); if (!c) return;
  const p = PROBLEMS.find(x => x.id == c.dataset.id);
  const s = open[p.id] = open[p.id] || {};
  const a = e.target.dataset.a;
  if (a === 'hint') { s.hints = Math.min((s.hints || 0) + 1, p.hints.length); }
  else if (a === 'exp') { s.exp = !s.exp; }
  else if (a === 'sol') {
    if (s.sol !== undefined) s.sol = undefined;
    else if (solved.has(p.id) || confirmed.has(p.id)) s.sol = 0;
    else { ask(() => { confirmed.add(p.id); s.sol = 0; panel(c, p); }); return; }
  }
  else if (e.target.dataset.tab) { s.sol = +e.target.dataset.tab; }
  else if (a === 'done') {
    solved.has(p.id) ? solved.delete(p.id) : solved.add(p.id);
    LS.set('cf-solved', [...solved]);
    const keep = { ...open }; render(); Object.assign(open, keep);
    PROBLEMS.forEach(x => { const el = $(`[data-id="${x.id}"]`); if (el) panel(el, x); });
    return;
  } else if (e.target.classList.contains('copy')) {
    const t = e.target;
    navigator.clipboard.writeText($('code', c).textContent).then(() => { t.textContent = 'تم النسخ'; setTimeout(() => t.textContent = 'نسخ', 1400); });
    return;
  } else return;
  panel(c, p);
});

$('#q').addEventListener('input', e => { state.q = e.target.value; render(); });
$('#chips').addEventListener('click', e => {
  if (!e.target.dataset.f) return;
  state.f = e.target.dataset.f;
  document.querySelectorAll('.chip').forEach(b => b.classList.toggle('on', b === e.target));
  render();
});
$('#themeBtn').addEventListener('click', () => {
  const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = t;
  LS.set('cf-theme', t);
});
// نخزّن الثيم كنص عادي ليقرأه السكربت الصغير بالـhead
const _set = LS.set; LS.set = (k, v) => { if (k === 'cf-theme') { try { localStorage.setItem(k, v); } catch (e) {} } else _set(k, v); };
render();
