(() => {
'use strict';

/* ---------- data ---------- */
const HUB = window.HUB || {};
const DOCS = window.HUB_DOCS || [];
const QUIZ = window.HUB_QUIZ || {};
// Titles/blurbs and the typed transcripts of the handwritten pages live in their own files; merge them in.
// The typed slides (HUB_DECK) replace the handwriting; their first line "# Title" is the page title.
const META = window.HUB_META || {}, TEXT = window.HUB_TEXT || {}, DECK = window.HUB_DECK || {};
DOCS.forEach(d => {
  Object.assign(d, META[d.id] || {});
  d.pages.forEach((p, i) => {
    const t = (TEXT[d.id] || {})[i + 1], k = (DECK[d.id] || {})[i + 1];
    if (t) { p.t = t[0] || p.t; p.x = t[1] || ''; }
    if (k && /^# /.test(k[0])) p.t = k[0].slice(2);
  });
});
const byId = Object.fromEntries(DOCS.map(d => [d.id, d]));
const LECTURES = DOCS.filter(d => d.kind === 'lecture');
const INFO = DOCS.filter(d => d.kind !== 'lecture');
const SEMINARS = DOCS.filter(d => d.kind === 'seminar');
const TUTORING = DOCS.filter(d => d.kind === 'tutoring');
// Cards and formula-sheet rows belong to a group: a course's doc id, or 'sem' for the seminars and tutoring.
const lecDoc = n => (LECTURES.find(d => d.n === n) || {}).id;
const groupOf = id => byId[id] && byId[id].kind === 'lecture' ? id : 'sem';
const CMDS = (window.HUB_CMDS || []).filter(c => byId[c[2]]).map(c => ({ c: c[0], d: c[1], doc: c[2], g: groupOf(c[2]), p: c[3], k: c[4] || 'f', key: c[2] + '|' + c[0] }));
const THEORY = (window.HUB_THEORY || []).filter(t => lecDoc(t[2])).map(t => ({ q: t[0], a: t[1], doc: lecDoc(t[2]), g: lecDoc(t[2]), p: t[3], k: 'q', key: 't|' + t[2] + '|' + t[0] }));
const GROUPS = LECTURES.map(d => ({ id: d.id, short: String(d.n), title: d.title })).concat(CMDS.some(c => c.g === 'sem') ? [{ id: 'sem', short: 'Sem', title: 'Seminars' }] : []);
const DRILLS = (window.HUB_DRILLS || []).filter(x => byId[x.doc]).map((x, i) => Object.assign({ id: x.doc + ':' + i }, x));
// the course an exercise practises: its own doc for course exercises, data/drill-lessons.js for seminar/tutoring ones
const LESSON_OF = window.HUB_DRILL_LESSON || {};
DRILLS.forEach(x => { const c = byId[x.doc].kind === 'lecture' ? x.doc : LESSON_OF[x.id]; x.lesson = byId[c] ? c : x.doc; });
// the professor's exercise lists (field `from`: "Exercise list 3") have their own section, #/lists; everything else is on #/drills
const LISTED = DRILLS.filter(x => x.from), LESSONS = DRILLS.filter(x => !x.from);
const LISTS = [...new Set(LISTED.map(x => x.from))].map(name => ({ id: (/\d+/.exec(name) || [name])[0], name }));
Object.keys(QUIZ).forEach(id => QUIZ[id].forEach((q, i) => { q.id = id + ':' + i; q.doc = id; }));
const ALLQ = LECTURES.flatMap(d => QUIZ[d.id] || []);
const KIND = { d: 'definition', t: 'theorem', f: 'formula', m: 'method', q: 'theory' };
const NOTES = window.HUB_NOTES || {};
const MIX_SIZE = 20;

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const app = $('#app');
const sIn = $('#q');

const PFX = (HUB.key || 'hub') + '.';
const store = {
  get(k, def) { try { const v = localStorage.getItem(PFX + k); return v == null ? def : JSON.parse(v); } catch (e) { return def; } },
  set(k, v) { try { localStorage.setItem(PFX + k, JSON.stringify(v)); } catch (e) { /* private mode: progress just isn't kept */ } }
};

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Math ($…$, $$…$$) is passed through escaped but otherwise untouched; assets/math.js renders it.
const MATH = /(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/;
const byMath = (s, f) => String(s).split(MATH).map((part, i) => i % 2 ? esc(part) : f(part)).join('');
const fmt = s => byMath(s, t => esc(t).replace(/`([^`]+)`/g, '<code>$1</code>'));
const pad = n => String(n).padStart(3, '0');
const img = (d, n) => `slides/${d.id}/${pad(n)}.jpg`;
const thumb = (d, n) => `thumbs/${d.id}/${pad(n)}.jpg`;
const pageTitle = (d, n) => { const t = d.pages[n - 1].t; return t.length > 220 ? `Page ${n}` : t; };
const docLabel = d => d.label || d.title;
const lecNum = d => d.kind === 'lecture' ? String(d.n) : d.kind === 'seminar' ? 'S' + d.n : 'T' + d.n;
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const typing = e => /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
const onControl = e => !!(e.target.closest && e.target.closest('button, a'));
// Browsers may refuse or rate-limit replaceState on file:// pages; callers fall back to location.hash.
const setUrl = h => { try { history.replaceState(null, '', h); return true; } catch (e) { return false; } };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- typed slides ---------- */
const deckOf = (d, n) => (DECK[d.id] || {})[n] || null;
const BOX = { def: 'Definition', thm: 'Theorem', ex: 'Example', proof: 'Proof', rem: 'Remark', sol: 'Solution' };
// A strip of the handwritten page (for drawings), from fraction a to b of its height.
const crop = (d, n, a, b) => `<div class="scrop" style="aspect-ratio:${(d.ar / (b - a)).toFixed(4)}"><img src="${img(d, n)}" alt="Drawing from the handwritten page" loading="lazy" style="margin-top:${(-a / d.ar * 100).toFixed(3)}%"></div>`;

// Slide lines (format in tools/DECK-GUIDE.md): "# title", "## sub", "- bullet", "-- sub-bullet", "1. item", "$$…$$",
// "[def|thm|ex|proof|rem|sol] text" opens a box that "| …" lines continue, "@scan a b" a strip of the scan, "~ footnote".
function slideHtml(lines, d, n) {
  let html = '', list = null, box = null;
  const out = t => { if (box) box.body += t; else html += t; };
  const closeList = () => { if (list) { out(`</${list}>`); list = null; } };
  const closeBox = () => { closeList(); if (box) { html += `<div class="sbox ${box.k}"><b>${box.label}</b>${box.body}</div>`; box = null; } };
  const item = (tag, t, attr = '') => { if (list !== tag) { closeList(); out(`<${tag}>`); list = tag; } out(`<li${attr}>${inline(t)}</li>`); };
  const line = t => {
    let m;
    if (/^\$\$[\s\S]*\$\$$/.test(t.trim())) { closeList(); out(`<div class="sdisp">${esc(t.trim())}</div>`); }
    else if (t.startsWith('-- ')) item('ul', t.slice(3), ' class="sub"');
    else if (t.startsWith('- ')) item('ul', t.slice(2));
    else if ((m = /^(\d+)[.)] (.*)$/.exec(t))) item('ol', m[2], ` value="${m[1]}"`);
    else { closeList(); out(`<p>${inline(t)}</p>`); }
  };
  lines.forEach(l => {
    let m;
    if (l === '|' || l.startsWith('| ')) return line(l.slice(2));
    closeBox();
    if (l.startsWith('# ')) html += `<h2 class="stitle">${inline(l.slice(2))}</h2>`;
    else if (l.startsWith('## ')) html += `<h3>${inline(l.slice(3))}</h3>`;
    else if ((m = /^\[(def|thm|ex|proof|rem|sol)\]\s*(.*)$/.exec(l))) {
      let label = BOX[m[1]], t = m[2];
      const named = (m[1] === 'def' || m[1] === 'thm') && /^([^:$]{1,60}):\s+(.+)$/.exec(t);
      if (named) { label += ' · ' + named[1]; t = named[2]; }
      box = { k: m[1], label: inline(label), body: '' };
      if (t) line(t);
    }
    else if ((m = /^@scan\s+([\d.]+)\s+([\d.]+)/.exec(l))) html += crop(d, n, +m[1], +m[2]);
    else if ((m = /^@fig\s+([\w-]+)(?:\s+(.+))?$/.exec(l))) html += `<figure class="sfig"><img src="figs/${m[1]}.svg" alt="${esc(m[2] || 'Drawing')}" loading="lazy"></figure>`;
    else if (l.startsWith('~ ')) html += `<p class="sfoot">${inline(l.slice(2))}</p>`;
    else line(l);
  });
  closeBox();
  return html;
}

/* ---------- explanations and glossary ---------- */
const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// A glossary term is looked for as a whole word; Unix names (kind n) are also not matched inside options or file names (-cd, hello.sh).
const GLOSS = (window.HUB_GLOSS || []).filter((g, i, all) => all.findIndex(h => h[0].split('|')[0].toLowerCase() === g[0].split('|')[0].toLowerCase()) === i).map(g => {
  const names = g[0].split('|'), k = g[3] === 'n' ? 'n' : 'a';
  const before = k === 'n' ? '(?:^|[^A-Za-z0-9_.−–-])' : '(?:^|[^A-Za-z0-9])';
  const src = g[4] || names.map(t => (/^[A-Za-z0-9]/.test(t) ? before : '') + escRe(t) + (/[A-Za-z0-9]$/.test(t) ? '(?![A-Za-z0-9_])' : '')).join('|');
  return { t: names[0], full: g[1], d: g[2], k, re: new RegExp(src), low: (names.join(' ') + ' ' + g[1]).toLowerCase() };
});
const noteOf = (d, n) => (NOTES[d.id] || {})[n] || null;
const emph = (s, b, i) => s.replace(/\*\*([^*]+)\*\*/g, b).replace(/\*([^*\s][^*]*)\*/g, i);
// Formulas are swapped for placeholders first, so **bold** and *italics* may contain them.
const inline = s => {
  const math = [];
  const t = String(s).replace(new RegExp(MATH.source, 'g'), x => { math.push(x); return '\u0000' + (math.length - 1) + '\u0000'; });
  const html = t.split('`').map((part, i) => i % 2 ? `<code>${esc(part)}</code>` : emph(esc(part), '<strong>$1</strong>', '<em>$1</em>')).join('');
  return html.replace(/\u0000(\d+)\u0000/g, (m, i) => esc(math[i]));
};
const notePlain = (d, n) => (noteOf(d, n) || []).map(l => l.startsWith('    ') ? l.trim() : l.replace(/^(- |! )/, '').split(MATH).map((m, j) => j % 2 ? m : m.split('`').map((part, i) => i % 2 ? part : emph(part, '$1', '$1')).join('')).join('')).join(' ');

// Note lines: "- " bullet, four spaces = code, "! " = remember box, anything else a paragraph.
function rich(lines) {
  let html = '', list = false, pre = null;
  const flush = () => {
    if (list) { html += '</ul>'; list = false; }
    if (pre) { html += `<pre>${pre.map(esc).join('\n')}</pre>`; pre = null; }
  };
  lines.forEach(l => {
    if (l.startsWith('    ')) { if (list) flush(); (pre || (pre = [])).push(l.slice(4)); return; }
    if (l.startsWith('- ')) { if (pre) flush(); if (!list) { html += '<ul>'; list = true; } html += `<li>${inline(l.slice(2))}</li>`; return; }
    flush();
    html += l.startsWith('! ') ? `<p class="keep"><b>Remember</b>${inline(l.slice(2))}</p>` : `<p>${inline(l)}</p>`;
  });
  flush();
  return html;
}

const glossCache = {};
function glossFor(d, n, withNote = true) {
  const key = d.id + ':' + n + (withNote ? '' : ':s');
  if (glossCache[key]) return glossCache[key];
  const p = d.pages[n - 1], text = p.t + ' ' + p.x + (withNote ? ' ' + notePlain(d, n) : '');
  const hits = [];
  GLOSS.forEach(g => { const m = g.re.exec(text); if (m) hits.push({ g, at: m.index }); });
  return glossCache[key] = hits.sort((a, b) => a.g.k === b.g.k ? a.at - b.at : a.g.k === 'a' ? -1 : 1).map(h => h.g);
}

let FIRST = null;   // glossary term -> first slide that uses it (lectures before the other documents)
function firstUse(g) {
  if (!FIRST) {
    FIRST = new Map();
    LECTURES.concat(INFO).forEach(d => d.pages.forEach((p, i) => glossFor(d, i + 1, false).forEach(x => { if (!FIRST.has(x)) FIRST.set(x, { d, n: i + 1 }); })));
  }
  return FIRST.get(g);
}

function markSeen(doc, n) {
  const seen = store.get('seen', {});
  const list = seen[doc.id] || (seen[doc.id] = []);
  if (!list.includes(n)) { list.push(n); store.set('seen', seen); }
  const pos = store.get('pos', {}); pos[doc.id] = n; store.set('pos', pos);
  store.set('last', { id: doc.id, n });
}

function recordAnswer(q, ok) {
  const wrong = store.get('wrong', {});
  if (ok) delete wrong[q.id]; else wrong[q.id] = 1;
  store.set('wrong', wrong);
}

function setNav(name) {
  $$('.nav a').forEach(a => a.dataset.nav === name ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
}

/* ---------- router ---------- */
let teardown = null;   // removes the current view's key handlers
let live = null;       // the open slide viewer, so slide-to-slide links don't rebuild it

function route() {
  const raw = location.hash.replace(/^#\/?/, '');
  const parts = raw.split('/');
  const name = parts[0];
  if (name === 'doc' && live && live.doc.id === parts[1]) return live.go(parseInt(parts[2], 10) || 1);
  if (teardown) { teardown(); teardown = null; }
  live = null;
  window.scrollTo(0, 0);
  if (name !== 'search' && document.activeElement !== sIn) sIn.value = '';
  if (name === 'doc' && byId[parts[1]]) return viewer(byId[parts[1]], parseInt(parts[2], 10) || 1);
  if (name === 'quiz') return parts[1] ? quizRun(parts[1]) : quizHub();
  if (name === 'cards') return cards();
  if (name === 'cheats') return cheats();
  if (name === 'glossary') return glossary();
  if (name === 'drills') return drills(parts[1] || '');
  if (name === 'lists' && LISTED.length) return drills(parts[1] || '', true);
  if (name === 'search') { let q = ''; try { q = decodeURIComponent(parts.slice(1).join('/')); } catch (e) { /* malformed escape */ } return search(q); }
  home();
}

/* ---------- home ---------- */
function home() {
  setNav('home');
  const seen = store.get('seen', {}), best = store.get('best', {}), pos = store.get('pos', {}), last = store.get('last', null);
  const wrongCount = Object.keys(store.get('wrong', {})).length;
  const drilled = store.get('drills', {});
  const all = DOCS.reduce((s, d) => s + d.pages.length, 0);
  const seenPages = DOCS.reduce((s, d) => s + (seen[d.id] || []).length, 0);
  const quizzed = LECTURES.filter(d => best[d.id]);
  const avg = quizzed.length ? Math.round(quizzed.reduce((s, d) => s + best[d.id].best, 0) / quizzed.length) : null;
  const lastDoc = last && byId[last.id];
  const gotDrills = LESSONS.filter(x => drilled[x.id] === 2).length;

  const lecture = d => {
    const s = (seen[d.id] || []).length, b = best[d.id], nq = (QUIZ[d.id] || []).length;
    return `
    <article class="lec">
      <div class="lec-n" aria-hidden="true">${lecNum(d)}</div>
      <div class="lec-main">
        <h3><a href="#/doc/${d.id}/${pos[d.id] || 1}">${esc(d.title)}</a></h3>
        <p>${fmt(d.blurb || '')}</p>
        <ul class="chips">${(d.topics || []).map(t => `<li>${fmt(t)}</li>`).join('')}</ul>
      </div>
      <div class="lec-side">
        <div class="meter" role="img" aria-label="${s} of ${d.pages.length} pages viewed"><span style="width:${pct(s, d.pages.length)}%"></span></div>
        <p class="lec-stats">${s} / ${d.pages.length} pages${b ? ` · quiz best <strong>${b.best}%</strong>` : ''}</p>
        <div class="lec-actions">
          <a class="btn" href="#/doc/${d.id}/${pos[d.id] || 1}">${s ? 'Continue' : 'Open notes'}</a>
          ${nq ? `<a class="btn ghost" href="#/quiz/${d.id}">Quiz · ${nq}</a>` : ''}
        </div>
      </div>
    </article>`;
  };

  const docCard = d => { const s = (seen[d.id] || []).length, nd = LESSONS.filter(x => x.lesson === d.id).length; return `<a class="doc" href="#/doc/${d.id}/${pos[d.id] || 1}">${d.typed ? `<span class="doc-t" style="aspect-ratio:${d.ar}">${esc(lecNum(d))}</span>` : `<img src="${thumb(d, 1)}" alt="" style="aspect-ratio:${d.ar}">`}<div><h3>${esc(d.title)}</h3><p>${fmt(d.blurb || '')}</p><span>${d.pages.length} pages${s ? ` · ${s} viewed` : ''}${nd ? ` · ${nd} drills` : ''}</span></div></a>`; };
  app.innerHTML = `
  <section class="page home">
    <header class="hero">
      <p class="eyebrow">${esc(HUB.eyebrow || '')}</p>
      <h1>${esc(HUB.course || HUB.name)}</h1>
      <p class="lede">${esc(HUB.lede || '')}</p>
      <div class="hero-row">
        ${lastDoc ? `<a class="btn big" href="#/doc/${lastDoc.id}/${last.n}">Continue: ${esc(docLabel(lastDoc))}, page ${last.n}</a>` : LECTURES.length ? `<a class="btn big" href="#/doc/${LECTURES[0].id}/1">Start with ${esc(docLabel(LECTURES[0]))}</a>` : ''}
        ${DRILLS.length ? '<a class="btn ghost big" href="#/drills">Practice exercises</a>' : ''}
        <a class="btn ghost big" href="#/quiz/mix">Mixed quiz · ${MIX_SIZE} questions</a>
      </div>
    </header>

    <div class="stats${LISTED.length ? ' five' : ''}">
      <div class="stat"><b>${seenPages}<small> / ${all}</small></b><span>pages read</span><div class="meter"><span style="width:${pct(seenPages, all)}%"></span></div></div>
      <div class="stat"><b>${quizzed.length}<small> / ${LECTURES.length}</small></b><span>quizzes taken${avg != null ? ` · average best ${avg}%` : ''}</span><div class="meter"><span style="width:${pct(quizzed.length, LECTURES.length)}%"></span></div></div>
      <a class="stat link" href="#/quiz/mistakes"><b>${wrongCount}</b><span>${wrongCount === 1 ? 'question' : 'questions'} to review</span><em>${wrongCount ? 'Practice your mistakes →' : 'Missed questions collect here'}</em></a>
      ${DRILLS.length ? `<a class="stat link" href="#/drills"><b>${gotDrills}<small> / ${LESSONS.length}</small></b><span>practice exercises solved</span><em>Open the exercises →</em></a>` : ''}
      ${LISTED.length ? `<a class="stat link" href="#/lists"><b>${LISTED.filter(x => drilled[x.id] === 2).length}<small> / ${LISTED.length}</small></b><span>from the exercise lists solved</span><em>Open the lists →</em></a>` : ''}
    </div>

    <div class="duo${LISTED.length ? ' trio' : ''}">
      ${LISTED.length ? `<a class="feature" href="#/lists"><h3>Professor's exercise lists</h3><p>The ${LISTS.length} lists shared by this year's professor, ${LISTED.length} exercises in the original order, with hints and full worked solutions.</p><span>Open the lists →</span></a>` : ''}
      <a class="feature" href="#/drills"><h3>Practice exercises</h3><p>Exercises for every course and seminar, from easy to hard, with hints that unlock one at a time and a full worked solution. The ones solved in the seminars are marked.</p><span>Start practising →</span></a>
      <a class="feature" href="exams.html"><h3>Practice tests</h3><p>Written papers in the style of the course: write your solutions, then check them against the model solutions and rubrics.</p><span>Practice tests →</span></a>
    </div>

    <h2 class="sec">Course notes</h2>
    <div class="lecs">${LECTURES.map(lecture).join('')}</div>

    <h2 class="sec">Seminars <small>solved exercises</small></h2>
    <div class="docs">${SEMINARS.map(docCard).join('')}</div>

    ${TUTORING.length ? `<h2 class="sec">Tutoring <small>sessions held by older students</small></h2><div class="docs">${TUTORING.map(docCard).join('')}</div>` : ''}
    ${HUB.credit ? `<p class="credit">${HUB.credit}</p>` : ''}
  </section>`;
}

/* ---------- slide viewer ---------- */
function viewer(doc, start) {
  setNav('home');
  const N = doc.pages.length, qs = QUIZ[doc.id] || [];
  let n = 0;
  const hasDeck = !!DECK[doc.id];
  app.innerHTML = `
  <section class="viewer${doc.ar < 1 ? ' portrait' : ''}${store.get('rail', true) ? '' : ' no-rail'}${store.get('notes', true) ? ' with-notes' : ''}${hasDeck && (doc.typed || !store.get('orig', false)) ? ' typed-on' : ''}" style="--ar:${doc.ar}">
    <div class="v-head">
      <div>
        <a class="back" href="#/">← All notes</a>
        <h1>${doc.kind === 'lecture' ? `<span class="v-label">${esc(docLabel(doc))}</span>` : ''}${esc(doc.title)}</h1>
      </div>
      <div class="v-actions">
        <button class="btn ghost" id="railBtn" type="button">Pages</button>
        <button class="btn ghost" id="notesBtn" type="button" aria-pressed="${store.get('notes', true)}">Explanation</button>
        ${hasDeck && !doc.typed ? `<button class="btn ghost" id="origBtn" type="button" aria-pressed="${!!store.get('orig', false)}" title="Show the handwritten page instead of the typed slide (O)">Original</button>` : ''}
        ${qs.length ? `<a class="btn ghost" href="#/quiz/${doc.id}">Quiz · ${qs.length}</a>` : ''}
        ${LESSONS.some(x => x.doc === doc.id || x.lesson === doc.id) ? `<a class="btn ghost" href="#/drills/${doc.id}">Practice · ${LESSONS.filter(x => (doc.kind === 'lecture' ? x.lesson : x.doc) === doc.id).length}</a>` : ''}
        ${doc.url ? `<a class="btn ghost" href="${esc(doc.url)}" target="_blank" rel="noopener">Original PDF</a>` : ''}
        <button class="btn ghost" id="fsBtn" type="button">Full screen</button>
      </div>
    </div>
    <div class="v-body">
      <aside class="rail" aria-label="Pages">${doc.pages.map((p, i) => `<button type="button" data-n="${i + 1}" title="${esc(pageTitle(doc, i + 1))}">${doc.typed ? '' : `<img loading="lazy" src="${thumb(doc, i + 1)}" alt="">`}<span>${i + 1}</span><em>${fmt(pageTitle(doc, i + 1))}</em></button>`).join('')}</aside>
      <div class="v-main">
        <div class="v-slide">
          <div class="stage-wrap">
            <button class="fs-close" type="button" aria-label="Exit full screen">✕</button>
            <div class="stage">
              <img id="slide" alt="">
              <article class="typed" id="typed" aria-live="polite"></article>
              <button class="hit prev" type="button" aria-label="Previous page"><span>‹</span></button>
              <button class="hit next" type="button" aria-label="Next page"><span>›</span></button>
            </div>
            <div class="v-bar">
              <button class="icon-btn" id="prevBtn" type="button" aria-label="Previous page">←</button>
              <input id="range" type="range" min="1" max="${N}" step="1" aria-label="Page number">
              <span class="count" id="count"></span>
              <button class="icon-btn" id="nextBtn" type="button" aria-label="Next page">→</button>
            </div>
          </div>
          <p class="v-title" id="vTitle"></p>
        </div>
        <aside class="notes" id="notes" aria-label="Explanation of this page"></aside>
        <div class="v-extra" id="extra"></div>
        <p class="hint">← → move between pages · E explanation${hasDeck && !doc.typed ? ' · O original handwriting' : ''} · F full screen · T page list</p>
      </div>
    </div>
  </section>`;

  const root = $('.viewer'), slide = $('#slide'), rail = $('.rail'), range = $('#range'), wrap = $('.stage-wrap'), extra = $('#extra'), notes = $('#notes');
  const thumbs = $$('button', rail);

  function go(k) {
    k = Math.max(1, Math.min(N, k));
    if (k === n) return;
    n = k;
    if (!doc.typed) slide.src = img(doc, n);
    const deck = deckOf(doc, n);
    $('#typed').innerHTML = deck ? slideHtml(deck, doc, n) : '<p class="sfoot">This page has no typed version yet: switch to Original.</p>';
    $('#typed').scrollTop = 0;
    slide.alt = `Page ${n}: ${pageTitle(doc, n)}`;
    $('#count').textContent = `${n} / ${N}`;
    $('#vTitle').innerHTML = fmt(pageTitle(doc, n));
    range.value = n;
    $('#prevBtn').disabled = $('.hit.prev').disabled = n === 1;
    $('#nextBtn').disabled = $('.hit.next').disabled = n === N;
    thumbs.forEach((b, i) => b.classList.toggle('on', i === n - 1));
    const t = thumbs[n - 1];
    rail.scrollTop = t.offsetTop - rail.clientHeight / 2 + t.clientHeight / 2;
    const url = `#/doc/${doc.id}/${n}`;
    document.title = `${docLabel(doc)} · page ${n} – ${HUB.name}`;
    markSeen(doc, n);
    if (location.hash !== url && !setUrl(url)) location.hash = url;
    [n + 1, n - 1].forEach(m => { if (m >= 1 && m <= N && !doc.typed) new Image().src = img(doc, m); });
    drawNotes();
    drawExtra();
  }

  function drawNotes() {
    const note = noteOf(doc, n), terms = glossFor(doc, n);
    notes.innerHTML = `
      <p class="notes-k">In plain words · page ${n}</p>
      ${note ? rich(note) : '<p class="notes-none">No explanation has been written for this page yet.</p>'}
      ${doc.pages[n - 1].x ? `<details class="written"${store.get('written', false) ? ' open' : ''}><summary>What is written on this page</summary><p>${fmt(doc.pages[n - 1].x)}</p></details>` : ''}
      ${terms.length ? `<h2 class="notes-h">Terms and notation on this page</h2>
      <dl class="gloss">${terms.map(g => `<div><dt>${esc(g.t)}</dt><dd><b>${esc(g.full)}</b>${g.d ? ' · ' + inline(g.d) : ''}</dd></div>`).join('')}</dl>
      <a class="notes-more" href="#/glossary">The whole glossary →</a>` : ''}`;
    notes.scrollTop = 0;
    const w = $('details.written', notes);
    if (w) w.addEventListener('toggle', () => store.set('written', w.open));
  }

  function drawExtra() {
    extra.innerHTML = '';
    const here = qs.filter(q => q.p === n);
    if (here.length) {
      const h = document.createElement('h2');
      h.className = 'extra-h';
      h.textContent = here.length === 1 ? 'Check yourself on this page' : `Check yourself on this page · ${here.length} questions`;
      extra.append(h);
      here.forEach(q => extra.append(questionCard(q, { showRef: false })));
    }
    if (n === N && qs.length) {
      const end = document.createElement('div');
      end.className = 'callout';
      end.innerHTML = `<div><strong>End of ${esc(docLabel(doc))}.</strong> ${qs.length} questions are waiting.</div><a class="btn" href="#/quiz/${doc.id}">Take the quiz</a>`;
      extra.append(end);
    }
  }

  // The browser's own full screen where it exists; iPhone Safari has none for a page, so there the
  // slide is laid over the whole window instead (the "fake-fs" class).
  const touch = matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 1;
  const isFs = () => document.fullscreenElement || document.webkitFullscreenElement || wrap.classList.contains('fake-fs');
  const setFake = on => { wrap.classList.toggle('fake-fs', on); document.documentElement.classList.toggle('fs-open', on); };
  const toggleFs = () => {
    if (wrap.classList.contains('fake-fs')) return setFake(false);
    if (document.fullscreenElement || document.webkitFullscreenElement) return (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    const f = wrap.requestFullscreen || wrap.webkitRequestFullscreen;
    // On a phone or tablet the overlay is used every time: iPhone Safari either lacks the browser's
    // full screen or has it and quietly does nothing, and the in-app browsers are no better.
    if (touch || !f || !(document.fullscreenEnabled || document.webkitFullscreenEnabled)) return setFake(true);
    const fallback = () => { if (!document.fullscreenElement && !document.webkitFullscreenElement) setFake(true); };
    try { const r = f.call(wrap); if (r && r.catch) r.catch(fallback); } catch { setFake(true); return; }
    setTimeout(fallback, 400);
  };
  const toggleOrig = () => { if (!hasDeck || doc.typed) return; const on = !root.classList.toggle('typed-on'); store.set('orig', on); $('#origBtn').setAttribute('aria-pressed', on); };
  const toggleRail = () => { const off = root.classList.toggle('no-rail'); store.set('rail', !off); };
  const toggleNotes = () => { const on = root.classList.toggle('with-notes'); store.set('notes', on); $('#notesBtn').setAttribute('aria-pressed', on); };

  rail.addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(+b.dataset.n); });
  range.addEventListener('input', () => go(+range.value));
  $('#prevBtn').onclick = $('.hit.prev').onclick = () => go(n - 1);
  $('#nextBtn').onclick = $('.hit.next').onclick = () => go(n + 1);
  $('#fsBtn').onclick = toggleFs;
  $('.fs-close').onclick = toggleFs;
  $('#railBtn').onclick = toggleRail;
  $('#notesBtn').onclick = toggleNotes;
  if (hasDeck && !doc.typed) $('#origBtn').onclick = toggleOrig;

  let tx = null;
  wrap.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  wrap.addEventListener('touchend', e => { if (tx == null) return; const dx = e.changedTouches[0].clientX - tx; tx = null; if (Math.abs(dx) > 50) go(n + (dx < 0 ? 1 : -1)); }, { passive: true });

  const onKey = e => {
    if (typing(e) && e.target !== range || e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key;
    if (k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && !onControl(e))) { e.preventDefault(); go(n + 1); }
    else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); go(n - 1); }
    else if (k === 'Home') { e.preventDefault(); go(1); }
    else if (k === 'End') { e.preventDefault(); go(N); }
    else if (k === 'f' || k === 'F') toggleFs();
    else if (k === 'Escape' && wrap.classList.contains('fake-fs')) setFake(false);
    else if (k === 't' || k === 'T') toggleRail();
    else if (k === 'e' || k === 'E') toggleNotes();
    else if (k === 'o' || k === 'O') toggleOrig();
  };
  document.addEventListener('keydown', onKey);
  teardown = () => { document.removeEventListener('keydown', onKey); document.title = `${HUB.name} Study Hub`; document.documentElement.classList.remove('fs-open'); };
  live = { doc, go };
  go(start);
}

/* ---------- question component (shared by quizzes and the slide viewer) ---------- */
function questionCard(q, { onAnswer, showRef = true, number } = {}) {
  const el = document.createElement('div');
  el.className = 'q';
  const order = shuffle(q.o.map((t, i) => ({ t, ok: i === 0 })));
  el.innerHTML = `
    <p class="q-text">${number ? `<span class="q-num">${number}</span>` : ''}${fmt(q.q)}</p>
    <div class="q-opts">${order.map((o, i) => `<button class="opt" type="button" data-i="${i}"><span class="key">${i + 1}</span><span>${fmt(o.t)}</span></button>`).join('')}</div>
    <div class="q-fb" hidden></div>`;
  let done = false;
  el.pick = i => {
    if (done || !order[i]) return;
    done = true;
    const ok = order[i].ok;
    $$('.opt', el).forEach((b, j) => { b.disabled = true; if (order[j].ok) b.classList.add('right'); else if (j === i) b.classList.add('wrong'); });
    recordAnswer(q, ok);
    const fb = $('.q-fb', el), d = byId[q.doc];
    fb.hidden = false;
    fb.classList.add(ok ? 'ok' : 'no');
    fb.innerHTML = `<strong>${ok ? 'Correct.' : 'Not quite.'}</strong> ${q.e ? fmt(q.e) : ''}${showRef ? ` <a href="#/doc/${q.doc}/${q.p}" target="_blank" rel="noopener">See ${esc(docLabel(d))}, page ${q.p} ↗</a>` : ''}`;
    if (onAnswer) onAnswer(ok);
  };
  el.addEventListener('click', e => { const b = e.target.closest('.opt'); if (b) el.pick(+b.dataset.i); });
  return el;
}

/* ---------- quizzes ---------- */
function quizHub() {
  setNav('quiz');
  const best = store.get('best', {});
  const wrongCount = Object.keys(store.get('wrong', {})).length;
  const badge = b => b ? `<span class="score ${b.best >= 80 ? 'hi' : b.best >= 50 ? 'mid' : 'lo'}">best ${b.best}%</span>` : '<span class="score none">not taken</span>';
  app.innerHTML = `
  <section class="page">
    <header class="page-head">
      <h1>Quizzes</h1>
      <p>${ALLQ.length} questions written from the course notes. Every answer explains itself and links back to the page it comes from.</p>
    </header>
    <div class="duo">
      <a class="feature" href="#/quiz/mix"><h3>Mixed quiz</h3><p>${MIX_SIZE} random questions across all the courses.</p><span>${best.mix ? `Best ${best.mix.best}% · ` : ''}Start →</span></a>
      <a class="feature${wrongCount ? '' : ' off'}" href="#/quiz/mistakes"><h3>Review your mistakes</h3><p>${wrongCount ? `${wrongCount} ${wrongCount === 1 ? 'question' : 'questions'} you last answered wrong. They leave the list once you get them right.` : 'Questions you get wrong are collected here until you answer them correctly.'}</p><span>${wrongCount ? 'Practice →' : 'Nothing to review'}</span></a>
    </div>
    <h2 class="sec">By course</h2>
    <div class="qlist">
      ${LECTURES.map(d => `<a class="qrow" href="#/quiz/${d.id}"><span class="lec-n">${lecNum(d)}</span><span class="qrow-t"><b>${esc(d.title)}</b><small>${(QUIZ[d.id] || []).length} questions</small></span>${badge(best[d.id])}</a>`).join('')}
    </div>
  </section>`;
}

function quizRun(key) {
  setNav('quiz');
  let pool, title, sub;
  if (key === 'mix') { pool = shuffle(ALLQ).slice(0, MIX_SIZE); title = 'Mixed quiz'; sub = 'All courses'; }
  else if (key === 'mistakes') { const w = store.get('wrong', {}); pool = shuffle(ALLQ.filter(q => w[q.id])); title = 'Review your mistakes'; sub = 'Questions you last answered wrong'; }
  else if (QUIZ[key] && byId[key]) { pool = shuffle(QUIZ[key]); title = `${docLabel(byId[key])} quiz`; sub = byId[key].title; }
  else return quizHub();

  if (!pool.length) {
    app.innerHTML = `<section class="page narrow"><div class="empty"><h1>Nothing to review</h1><p>You have no missed questions right now. Take a quiz and anything you get wrong will show up here.</p><a class="btn" href="#/quiz">All quizzes</a></div></section>`;
    return;
  }
  run(pool);

  function run(list) {
    let i = 0, score = 0, card = null, answered = false;
    const missed = [];
    app.innerHTML = `
    <section class="page narrow quiz">
      <div class="quiz-head">
        <div><a class="back" href="#/quiz">← All quizzes</a><h1>${esc(title)}</h1><p>${esc(sub)}</p></div>
        <div class="quiz-count" id="qCount"></div>
      </div>
      <div class="meter"><span id="qBar"></span></div>
      <div id="qBody"></div>
      <div class="quiz-foot"><span class="hint">Keys 1–4 answer · Enter continues</span><button class="btn" id="qNext" type="button" hidden>Next question</button></div>
    </section>`;
    const next = $('#qNext');
    const show = () => {
      answered = false;
      next.hidden = true;
      $('#qCount').innerHTML = `<b>${i + 1}</b> / ${list.length}`;
      $('#qBar').style.width = pct(i, list.length) + '%';
      card = questionCard(list[i], { number: i + 1, onAnswer: ok => {
        answered = true;
        if (ok) score++; else missed.push(list[i]);
        $('#qBar').style.width = pct(i + 1, list.length) + '%';
        next.textContent = i === list.length - 1 ? 'See your result' : 'Next question';
        next.hidden = false;
      } });
      $('#qBody').replaceChildren(card);
    };
    const advance = () => { if (!answered) return; if (++i < list.length) show(); else finish(); };
    next.onclick = advance;
    const onKey = e => {
      if (typing(e) || e.metaKey || e.ctrlKey || e.altKey) return;
      if (/^[1-4]$/.test(e.key) && card) card.pick(+e.key - 1);
      else if (e.key === 'Enter' && answered && document.activeElement !== next) { e.preventDefault(); advance(); }
    };
    if (teardown) teardown();
    document.addEventListener('keydown', onKey);
    teardown = () => document.removeEventListener('keydown', onKey);
    show();

    function finish() {
      teardown(); teardown = null;
      const p = pct(score, list.length);
      const full = list.length === pool.length;
      if (key !== 'mistakes' && full) {
        const best = store.get('best', {});
        best[key] = { best: Math.max(p, best[key] ? best[key].best : 0), last: p, total: list.length };
        store.set('best', best);
      }
      const verdict = p === 100 ? 'Flawless.' : p >= 80 ? 'Solid. A few details left to polish.' : p >= 50 ? 'Past the halfway line. Review the misses below and go again.' : 'This one needs another pass. The page for each miss is linked below.';
      app.innerHTML = `
      <section class="page narrow quiz">
        <a class="back" href="#/quiz">← All quizzes</a>
        <div class="result">
          <div class="result-n ${p >= 80 ? 'hi' : p >= 50 ? 'mid' : 'lo'}"><b>${score}</b><span>/ ${list.length}</span></div>
          <div><h1>${esc(title)}: ${p}%</h1><p>${verdict}</p>
            <div class="result-actions">
              <button class="btn" id="again" type="button">Try again</button>
              ${missed.length ? `<button class="btn ghost" id="retry" type="button">Redo the ${missed.length} missed</button>` : ''}
              ${byId[key] ? `<a class="btn ghost" href="#/doc/${key}/1">Back to the notes</a>` : ''}
            </div>
          </div>
        </div>
        ${missed.length ? `<h2 class="sec">What to revisit</h2><div class="missed">${missed.map(q => `<div class="miss"><p>${fmt(q.q)}</p><p class="ans">${fmt(q.o[0])}</p>${q.e ? `<p class="why">${fmt(q.e)}</p>` : ''}<a href="#/doc/${q.doc}/${q.p}">${esc(docLabel(byId[q.doc]))}, page ${q.p} →</a></div>`).join('')}</div>` : ''}
      </section>`;
      window.scrollTo(0, 0);
      $('#again').onclick = () => quizRun(key);
      if (missed.length) $('#retry').onclick = () => run(shuffle(missed));
    }
  }
}

/* ---------- flashcards ---------- */
function cards() {
  setNav('cards');
  let lecs = store.get('cards.groups', []), dir = store.get('cards.dir', 'recall'), skip = store.get('cards.skip', false), kind = store.get('cards.deck', 'theory');
  if (!Array.isArray(lecs)) lecs = [];
  lecs = lecs.filter(g => GROUPS.some(x => x.id === g));
  const inLec = c => !lecs.length || lecs.includes(c.g);
  const known = store.get('known', {});
  let deck = [], i = 0, open = false;
  const ASK = { d: 'Which notion is defined like this?', t: 'Which result says this?', f: 'Which formula?', m: 'Which method?' };
  const pool = () => kind === 'theory' ? THEORY : kind === 'cmds' ? CMDS : THEORY.concat(CMDS);

  app.innerHTML = `
  <section class="page narrow">
    <header class="page-head"><h1>Flashcards</h1><p>${THEORY.length} theory questions and ${CMDS.length} definitions, theorems, formulas and methods from the course notes. Flip, judge yourself honestly, move on.</p></header>
    <div class="filters">
      <select id="fDeck" aria-label="Deck"><option value="theory">Theory questions</option><option value="cmds">Formula sheet: definitions, theorems, formulas, methods</option><option value="all">Both</option></select>
      <select id="fDir" aria-label="Direction"><option value="recall">Show the meaning, recall the name or formula</option><option value="explain">Show the name or formula, explain it</option></select>
      <label class="check"><input id="fSkip" type="checkbox"> Hide cards I know</label>
    </div>
    <div class="lec-pick" id="fLecs" role="group" aria-label="Courses"><span class="lec-pick-label">Courses</span><button type="button" class="lec-chip" data-n="">All</button>${GROUPS.map(g => `<button type="button" class="lec-chip" data-n="${g.id}" title="${esc(g.title)}">${g.short}</button>`).join('')}</div>
    <div id="cardArea"></div>
    <section class="backup" id="backup"></section>
  </section>`;
  $('#fDir').value = dir; $('#fSkip').checked = skip; $('#fDeck').value = kind;
  const showLecs = () => $$('#fLecs .lec-chip').forEach(b => { const n = b.dataset.n, on = n ? lecs.includes(n) : !lecs.length; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  showLecs();
  const showDir = () => { $('#fDir').hidden = kind === 'theory'; };
  showDir();

  // Each selection (deck, lectures, hide-known) keeps its own shuffled order and position, so you can leave and come back.
  const sig = () => [kind, lecs.join(','), skip ? 1 : 0].join('|');
  const save = () => {
    const all = store.get('cards.sessions', {});
    delete all[sig()];
    all[sig()] = { order: deck.map(c => c.key), i, t: Date.now() };
    const keys = Object.keys(all); keys.slice(0, Math.max(0, keys.length - 12)).forEach(k => delete all[k]);
    store.set('cards.sessions', all);
  };
  const resume = () => {
    const s = store.get('cards.sessions', {})[sig()];
    if (!s || !Array.isArray(s.order)) return false;
    const byKey = new Map(pool().map(c => [c.key, c]));
    deck = []; i = 0;
    s.order.forEach((k, at) => { const c = byKey.get(k); if (c) deck.push(c); if (at < s.i && c) i++; });
    if (!deck.length) return false;
    open = false; draw(); return true;
  };
  const build = () => { deck = shuffle(pool().filter(c => inLec(c) && (!skip || !known[c.key]))); i = 0; open = false; save(); draw(); };
  const load = () => { if (!resume()) build(); };
  const draw = () => {
    const area = $('#cardArea');
    if (!deck.length) { area.innerHTML = `<div class="empty"><h2>No cards left here</h2><p>You have marked every card in this selection as known.</p><button class="btn" id="resetKnown" type="button">Start over with all of them</button></div>`; $('#resetKnown').onclick = () => { pool().forEach(c => { if (inLec(c)) delete known[c.key]; }); store.set('known', known); build(); }; return; }
    if (i >= deck.length) { area.innerHTML = `<div class="empty"><h2>End of the deck</h2><p>${deck.filter(c => known[c.key]).length} of ${deck.length} marked as known.</p><button class="btn" id="reshuffle" type="button">Shuffle and go again</button></div>`; $('#reshuffle').onclick = build; return; }
    const c = deck[i], theory = c.k === 'q', recall = dir === 'recall';
    const cmd = `<span class="card-cmd">${fmt(c.c)}</span>`, meaning = `<span class="card-text">${fmt(c.d)}</span>`;
    const front = theory ? `<span class="card-text">${fmt(c.q)}</span>` : recall ? meaning : cmd;
    const back = theory ? `<span class="card-answer">${fmt(c.a)}</span>` : recall ? cmd : meaning;
    area.innerHTML = `
      <div class="deck-meta"><span>Card ${i + 1} of ${deck.length}</span><span>${pool().filter(x => known[x.key] && inLec(x)).length} known · <button class="linkish" id="restart" type="button">Shuffle, start over</button></span></div>
      <button class="card${open ? ' open' : ''}" id="card" type="button" aria-label="Flip the card">
        <span class="card-tag">${esc(docLabel(byId[c.doc]))} · ${KIND[c.k]}</span>
        ${theory ? '' : `<span class="card-ask">${recall ? ASK[c.k] : 'What does it do?'}</span>`}
        ${front}
        ${open ? `<span class="card-rule"></span>${back}` : '<span class="card-flip">Click or press Space to flip</span>'}
      </button>
      <div class="card-actions">
        ${open ? `<button class="btn ghost" id="again" type="button">Still learning <kbd>1</kbd></button><button class="btn" id="got" type="button">Got it <kbd>2</kbd></button><a class="card-src" href="#/doc/${c.doc}/${c.p}">Page ${c.p} →</a>` : '<button class="btn" id="flip" type="button">Show answer</button>'}
      </div>`;
    $('#card').onclick = flip; $('#restart').onclick = build;
    if (open) { $('#again').onclick = () => judge(false); $('#got').onclick = () => judge(true); } else $('#flip').onclick = flip;
  };
  const flip = () => { if (i < deck.length) { open = !open; draw(); } };
  const judge = ok => { const c = deck[i]; if (!c) return; if (ok) known[c.key] = 1; else delete known[c.key]; store.set('known', known); i++; open = false; save(); draw(); };

  $('#fDeck').onchange = e => { kind = e.target.value; store.set('cards.deck', kind); showDir(); load(); };
  $('#fLecs').onclick = e => {
    const b = e.target.closest('.lec-chip'); if (!b) return;
    const n = b.dataset.n, order = g => GROUPS.findIndex(x => x.id === g);
    lecs = !n ? [] : lecs.includes(n) ? lecs.filter(x => x !== n) : lecs.concat(n).sort((a, b) => order(a) - order(b));
    if (lecs.length === GROUPS.length) lecs = [];
    store.set('cards.groups', lecs); showLecs(); load();
  };
  $('#fDir').onchange = e => { dir = e.target.value; store.set('cards.dir', dir); open = false; draw(); };
  $('#fSkip').onchange = e => { skip = e.target.checked; store.set('cards.skip', skip); load(); };
  const onKey = e => {
    if (typing(e) || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === ' ' || e.key === 'Enter') { if (onControl(e)) return; e.preventDefault(); flip(); }
    else if (open && e.key === '1') judge(false);
    else if (open && e.key === '2') judge(true);
  };
  document.addEventListener('keydown', onKey);
  teardown = () => document.removeEventListener('keydown', onKey);
  backup($('#backup'));
  load();
}

/* ---------- practice exercises ---------- */
const paras = s => String(s).split('\n').map(l => l.trim() ? `<p>${inline(l)}</p>` : '').join('');

const LEVEL = { 1: 'Easy', 2: 'Medium', 3: 'Hard' };
const fromLabel = d => d.kind === 'lecture' ? docLabel(d) : `${d.kind === 'seminar' ? 'Seminar' : 'Tutoring'} ${d.n}`;

function drills(only, isList) {
  setNav(isList ? 'lists' : 'drills');
  const POOL = isList ? LISTED : LESSONS, K = isList ? 'lists' : 'drills';
  // one section per course (seminar exercises sit under the course they practise); a seminar link (#/drills/s3) filters by seminar
  const docs = isList ? LISTS : DOCS.filter(d => POOL.some(x => x.lesson === d.id));
  const groupOf = x => isList ? (/\d+/.exec(x.from) || [x.from])[0] : x.lesson;
  let pick = docs.some(d => d.id === only) || byId[only] ? only : store.get(K + '.doc', ''), todo = store.get(K + '.todo', false);
  const bySem = id => !isList && byId[id] && byId[id].kind !== 'lecture' && !docs.some(d => d.id === id);
  let lvl = store.get(K + '.lvl', 0), orig = !isList && store.get('drills.orig', false);
  if (pick && !docs.some(d => d.id === pick) && !(bySem(pick) && POOL.some(x => x.doc === pick))) pick = '';
  const marks = store.get('drills', {});
  const nOrig = isList ? 0 : POOL.filter(x => x.orig).length;
  app.innerHTML = `
  <section class="page narrow">
    ${isList ? `<header class="page-head"><h1>Professor's exercise lists</h1><p>The ${LISTS.length} lists shared by this year's professor: ${POOL.length} exercises in the original order. The lists came without solutions, so the worked solutions here are ours. Try each one on paper first, then open the hints one at a time.</p></header>` : `<header class="page-head"><h1>Practice exercises</h1><p>${POOL.length} exercises for every lesson, from easy to hard${nOrig ? `. The ${nOrig} marked <span class="drill-orig">From the seminar</span> are the ones actually solved in class, typed out with their solutions` : ''}. Try each one on paper first. Hints open one at a time; the full solution is underneath. Mark what you solved on your own, and the rest stays on your list.</p> ${LISTED.length ? '<p><a href="#/lists">The professor&#39;s exercise lists have their own section →</a></p>' : ''}</header>`}
    <div class="lec-pick" id="dDocs" role="group" aria-label="${isList ? 'Lists' : 'Lessons'}"><span class="lec-pick-label">${isList ? 'List' : 'Lesson'}</span><button type="button" class="lec-chip" data-d="">All</button>${docs.concat(bySem(pick) ? [byId[pick]] : []).map(d => `<button type="button" class="lec-chip" data-d="${d.id}" title="${esc(isList ? d.name : docLabel(d) + ': ' + d.title)}">${esc(isList ? d.id : lecNum(d))}</button>`).join('')}</div>
    <div class="lec-pick" id="dLvl" role="group" aria-label="Difficulty"><span class="lec-pick-label">Level</span><button type="button" class="lec-chip" data-l="0">All</button>${[1, 2, 3].map(l => `<button type="button" class="lec-chip" data-l="${l}"><i class="lvl-dot l${l}"></i>${LEVEL[l]}</button>`).join('')}</div>
    <div class="filters">${nOrig ? '<label class="check"><input id="dOrig" type="checkbox"> Only exercises from the seminars</label>' : ''}<label class="check"><input id="dTodo" type="checkbox"> Only exercises I have not solved yet</label><span class="hint" id="dCount"></span></div>
    <div id="dList"></div>
  </section>`;
  $('#dTodo').checked = todo;
  if (nOrig) $('#dOrig').checked = orig;
  const inPick = x => (!pick || (bySem(pick) ? x.doc : groupOf(x)) === pick) && (!lvl || x.lvl === lvl) && (!orig || x.orig);
  const count = () => { const all = POOL.filter(inPick); $('#dCount').textContent = `${all.filter(y => marks[y.id] === 2).length} of ${all.length} solved`; };
  // within a lesson: what the seminars did first (in seminar and page order), then the rest from easy to hard
  const order = (a, b) => isList ? 0 : (b.orig ? 1 : 0) - (a.orig ? 1 : 0) || (a.orig ? DOCS.indexOf(byId[a.doc]) - DOCS.indexOf(byId[b.doc]) || a.p - b.p : (a.lvl || 2) - (b.lvl || 2));
  // the method is not shown up front: it is the first hint
  const hintsOf = x => (x.topic ? [`Method: ${x.topic.charAt(0).toUpperCase() + x.topic.slice(1)}.`] : []).concat(x.hints || []);
  const card = (x, i) => {
    const d = byId[x.doc];
    const where = x.orig ? `in ${fromLabel(d)}, page ${x.p || 1} →` : d.kind === 'lecture' ? `${docLabel(d)}, page ${x.p || 1} →` : `like ${fromLabel(d)}, page ${x.p || 1} →`;
    const tag = x.orig ? `<span class="drill-orig">From ${esc(fromLabel(d))}</span>` : d.kind !== 'lecture' ? `<span class="drill-sem">${esc(fromLabel(d))} type</span>` : '';
    return `<article class="drill${x.orig ? ' orig' : ''}${marks[x.id] === 2 ? ' solved' : ''}" data-id="${esc(x.id)}">
        <div class="drill-head"><span class="q-num">${isList ? esc(x.id.replace(/^l\d+-/, '')) : i + 1}</span>${x.lvl ? `<span class="lvl l${x.lvl}"><i class="lvl-dot l${x.lvl}"></i>${LEVEL[x.lvl]}</span>` : ''}${tag}<a href="#/doc/${d.id}/${x.p || 1}">${esc(where)}</a></div>
        <div class="drill-q">${paras(x.q)}</div>
        <div class="drill-more"></div>
        <div class="drill-actions">
          ${hintsOf(x).length ? `<button class="btn ghost" type="button" data-act="hint">Hint 1 of ${hintsOf(x).length}</button>` : ''}
          <button class="btn ghost" type="button" data-act="sol">Show the solution</button>
          <span class="grow"></span>
          <button class="btn ghost${marks[x.id] === 1 ? ' on' : ''}" type="button" data-act="no">Not yet</button>
          <button class="btn${marks[x.id] === 2 ? ' on' : ''}" type="button" data-act="yes">${marks[x.id] === 2 ? 'Solved ✓' : 'I solved it'}</button>
        </div>
      </article>`;
  };
  const draw = () => {
    $$('#dDocs .lec-chip').forEach(b => { const on = b.dataset.d === pick; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    $$('#dLvl .lec-chip').forEach(b => { const on = +b.dataset.l === lvl; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    count();
    const groups = docs.map(d => {
      const all = POOL.filter(x => groupOf(x) === d.id && inPick(x));
      const list = all.filter(x => !todo || marks[x.id] !== 2).sort(order);
      if (!list.length) return '';
      return `<section class="drill-group"><h2>${isList ? esc(d.name) : `<a href="#/doc/${d.id}/1">${esc(docLabel(d))}</a> <span>${esc(d.title === docLabel(d) ? '' : d.title.replace(/^(Course|Seminar|Tutoring) \d+:\s*/, ''))}</span>`}<small>${all.filter(x => marks[x.id] === 2).length} / ${all.length} solved</small></h2>${list.map(card).join('')}</section>`;
    }).join('');
    $('#dList').innerHTML = groups || `<div class="empty"><h2>Nothing left here</h2><p>${todo ? 'You marked every exercise in this selection as solved.' : 'No exercises match these filters.'}</p></div>`;
  };
  $('#dDocs').onclick = e => { const b = e.target.closest('.lec-chip'); if (!b) return; pick = b.dataset.d; store.set(K + '.doc', pick); setUrl('#/' + K + (pick ? '/' + pick : '')); draw(); };
  $('#dLvl').onclick = e => { const b = e.target.closest('.lec-chip'); if (!b) return; lvl = +b.dataset.l; store.set(K + '.lvl', lvl); draw(); };
  if (nOrig) $('#dOrig').onchange = e => { orig = e.target.checked; store.set('drills.orig', orig); draw(); };
  $('#dTodo').onchange = e => { todo = e.target.checked; store.set(K + '.todo', todo); draw(); };
  $('#dList').onclick = e => {
    const b = e.target.closest('button[data-act]'); if (!b) return;
    const el = b.closest('.drill'), x = DRILLS.find(y => y.id === el.dataset.id), more = $('.drill-more', el);
    const act = b.dataset.act;
    if (act === 'hint') {
      const shown = $$('.drill-hint', more).length, hs = hintsOf(x);
      if (shown < hs.length) more.insertAdjacentHTML('beforeend', `<div class="drill-hint"><b>Hint ${shown + 1}</b>${paras(hs[shown])}</div>`);
      if (shown + 1 >= hs.length) b.remove(); else b.textContent = `Hint ${shown + 2} of ${hs.length}`;
    } else if (act === 'sol') {
      more.insertAdjacentHTML('beforeend', `<div class="drill-sol"><b>Solution${x.orig ? ' (as in the seminar)' : ''}</b>${paras(x.a)}${x.ans ? `<p class="drill-ans">Answer: ${inline(x.ans)}</p>` : ''}</div>`);
      b.remove(); const h = $('button[data-act="hint"]', el); if (h) h.remove();
    } else {
      marks[x.id] = act === 'yes' ? 2 : 1; store.set('drills', marks);
      el.classList.toggle('solved', act === 'yes');
      $('button[data-act="yes"]', el).classList.toggle('on', act === 'yes'); $('button[data-act="yes"]', el).textContent = act === 'yes' ? 'Solved ✓' : 'I solved it';
      $('button[data-act="no"]', el).classList.toggle('on', act === 'no');
      count();
      const g = el.closest('.drill-group'), all = POOL.filter(y => groupOf(y) === groupOf(x) && inPick(y));
      $('h2 small', g).textContent = `${all.filter(y => marks[y.id] === 2).length} / ${all.length} solved`;
    }
  };
  draw();
}

/* ---------- progress backup (moves progress between devices: phone, laptop) ---------- */
function backup(el) {
  el.innerHTML = `<h2>Your progress</h2><p>Progress is saved in this browser automatically. To carry it to another device, save it to a file and load that file there (AirDrop, email or a cloud drive all work). This covers flashcards, quiz scores, pages read and practice exercises.</p>
    <div class="backup-btns"><button class="btn ghost" id="bkSave" type="button">Save progress to a file</button><button class="btn ghost" id="bkLoad" type="button">Load progress from a file</button><input id="bkFile" type="file" accept=".json,application/json" hidden></div><p class="backup-msg" id="bkMsg" role="status"></p>`;
  const msg = t => { $('#bkMsg', el).textContent = t; };
  $('#bkSave', el).onclick = () => {
    const data = {};
    try { for (let k = 0; k < localStorage.length; k++) { const key = localStorage.key(k); if (key.startsWith(PFX)) data[key] = localStorage.getItem(key); } } catch (e) { msg('This browser is not letting the site read its storage.'); return; }
    const blob = new Blob([JSON.stringify({ app: HUB.key + '-study-hub', saved: new Date().toISOString(), data }, null, 1)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = `${HUB.key}-progress-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    msg(`Saved ${Object.keys(store.get('known', {})).length} known cards and the rest of your progress.`);
  };
  $('#bkLoad', el).onclick = () => $('#bkFile', el).click();
  $('#bkFile', el).onchange = async e => {
    const f = e.target.files[0]; e.target.value = ''; if (!f) return;
    let file;
    try { file = JSON.parse(await f.text()); } catch (err) { msg('That file is not a progress file.'); return; }
    if (!file || file.app !== HUB.key + '-study-hub' || typeof file.data !== 'object') { msg('That file is not a progress file from this site.'); return; }
    // Merge rather than overwrite: known cards from both devices are kept, everything else takes the file's value.
    const mine = store.get('known', {});
    try {
      Object.entries(file.data).forEach(([k, v]) => { if (k.startsWith(PFX) && typeof v === 'string') localStorage.setItem(k, v); });
    } catch (err) { msg('This browser would not store the progress (private mode?).'); return; }
    store.set('known', Object.assign(store.get('known', {}), mine));
    route();
    const m = $('#bkMsg'); if (m) m.textContent = `Loaded progress saved on ${new Date(file.saved).toLocaleString()}.`;
  };
}

/* ---------- cheat sheet ---------- */
const cheatRow = (c, terms) => { const m = t => terms ? hl(t, terms) : fmt(t), d = byId[c.doc]; return `<div class="sheet-row"><span class="what">${m(c.c)}</span><span>${m(c.d)} <i class="tag">${KIND[c.k] || ''}</i></span><a href="#/doc/${c.doc}/${c.p}" aria-label="${esc(docLabel(d))}, page ${c.p}">${esc(docLabel(d))} · p. ${c.p}</a></div>`; };

function cheats() {
  setNav('cheats');
  const docs = DOCS.filter(d => CMDS.some(c => c.doc === d.id));
  app.innerHTML = `
  <section class="page">
    <header class="page-head"><h1>Formula sheet</h1><p>The definitions, theorems, formulas and methods worth knowing by heart. Each row links to the page of the notes it comes from.</p></header>
    <div class="filters"><input id="cf" type="search" placeholder="Filter, e.g. ${esc((HUB.search || []).slice(0, 3).join(', '))}" aria-label="Filter the formula sheet" spellcheck="false"><select id="ck" aria-label="Kind"><option value="">All kinds</option>${['d', 't', 'f', 'm'].map(k => `<option value="${k}">${KIND[k]}s</option>`).join('')}</select><select id="cl" aria-label="Source"><option value="">Everything</option>${docs.map(d => `<option value="${d.id}">${esc(docLabel(d))}${d.kind === 'lecture' ? ': ' + esc(d.title) : ''}</option>`).join('')}</select></div>
    <div id="cheatList"></div>
  </section>`;
  const draw = () => {
    const f = $('#cf').value.trim().toLowerCase(), l = $('#cl').value, k = $('#ck').value;
    const rows = CMDS.filter(c => (!l || c.doc === l) && (!k || c.k === k) && (!f || (c.c + ' ' + c.d).toLowerCase().includes(f)));
    $('#cheatList').innerHTML = rows.length ? docs.map(d => {
      const mine = rows.filter(c => c.doc === d.id);
      return mine.length ? `<h2 class="sec"><span class="lec-n">${lecNum(d)}</span> ${esc(d.kind === 'lecture' ? d.title : docLabel(d))}</h2><div class="sheet">${mine.map(c => cheatRow(c)).join('')}</div>` : '';
    }).join('') : '<div class="empty"><p>Nothing matches that filter.</p></div>';
  };
  $('#cf').oninput = draw; $('#cl').onchange = draw; $('#ck').onchange = draw;
  draw();
}

/* ---------- glossary ---------- */
const glossRow = (g, terms) => {
  const w = firstUse(g), mark = s => terms ? hl(s, terms) : fmt(s);
  return `<div class="sheet-row gl"><span class="what">${mark(g.t)}</span><span><b>${mark(g.full)}</b>${g.d ? ' · ' + inline(g.d) : ''}</span>${w ? `<a href="#/doc/${w.d.id}/${w.n}" aria-label="First used in ${esc(docLabel(w.d))}, page ${w.n}">${esc(docLabel(w.d))} · p. ${w.n}</a>` : '<i></i>'}</div>`;
};

function glossary() {
  setNav('gloss');
  const count = k => GLOSS.filter(g => g.k === k).length;
  app.innerHTML = `
  <section class="page">
    <header class="page-head"><h1>Glossary</h1><p>${count('a')} terms and ${count('n')} names and notations from the notes, explained. Each row links to the first page that uses it.</p></header>
    <div class="filters"><input id="gf" type="search" placeholder="Filter, e.g. ${esc((HUB.search || []).slice(0, 3).join(', '))}" aria-label="Filter the glossary" spellcheck="false"><select id="gk" aria-label="Kind"><option value="">Everything</option><option value="a">Terms only</option><option value="n">Names and notation only</option></select></div>
    <div id="glossList"></div>
  </section>`;
  const sorted = GLOSS.slice().sort((a, b) => a.t.replace(/^[^A-Za-z0-9]+/, '').localeCompare(b.t.replace(/^[^A-Za-z0-9]+/, ''), 'en', { sensitivity: 'base' }));
  const draw = () => {
    const f = $('#gf').value.trim().toLowerCase(), k = $('#gk').value;
    const rows = sorted.filter(g => (!k || g.k === k) && (!f || (g.low + ' ' + g.d).toLowerCase().includes(f)));
    const block = (kind, title) => { const mine = rows.filter(g => g.k === kind); return mine.length ? `<h2 class="sec">${title} <small>${mine.length}</small></h2><div class="sheet">${mine.map(g => glossRow(g)).join('')}</div>` : ''; };
    $('#glossList').innerHTML = rows.length ? block('a', 'Terms') + block('n', 'Names and notation') : '<div class="empty"><p>Nothing matches that filter.</p></div>';
  };
  $('#gf').oninput = draw; $('#gk').onchange = draw;
  draw();
}

/* ---------- search ---------- */
let INDEX = null;
function index() {
  if (!INDEX) INDEX = DOCS.flatMap(d => d.pages.map((p, i) => { const text = p.x.normalize('NFKC').replace(/[-]/g, '·'); const note = notePlain(d, i + 1); return { d, n: i + 1, text, low: text.toLowerCase(), title: p.t.normalize('NFKC').toLowerCase(), note, nlow: note.toLowerCase() }; }));
  return INDEX;
}

function highlight(text, terms) {
  const re = new RegExp('(' + terms.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'gi');
  return text.split(re).map((part, i) => i % 2 ? `<mark>${esc(part)}</mark>` : esc(part)).join('');
}
// Highlight only outside formulas, so a <mark> never splits one.
const hl = (s, terms) => byMath(s, t => highlight(t, terms));

function search(q) {
  setNav('');
  if (document.activeElement !== sIn) sIn.value = q;
  const terms = q.normalize('NFKC').toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) { app.innerHTML = `<section class="page narrow"><div class="empty"><h1>Search the notes</h1><p>Type a concept: ${(HUB.search || []).map(t => `<code>${esc(t)}</code>`).join(', ')}…</p></div></section>`; return; }
  const onSlide = e => terms.every(t => e.low.includes(t) || e.title.includes(t));
  const hits = index().filter(e => terms.every(t => e.low.includes(t) || e.title.includes(t) || e.nlow.includes(t)))
    .map(e => ({ e, s: (terms.every(t => e.title.includes(t)) ? 4 : 0) + (onSlide(e) ? 2 : 0) + (e.d.kind === 'lecture' ? 1 : 0) }))
    .sort((a, b) => b.s - a.s).map(h => h.e);
  const ql = terms.join(' ');
  const gls = GLOSS.filter(g => terms.every(t => g.low.includes(t)))
    .sort((a, b) => (b.t.toLowerCase() === ql) - (a.t.toLowerCase() === ql) || b.t.toLowerCase().startsWith(ql) - a.t.toLowerCase().startsWith(ql)).slice(0, 5);
  const cmds = CMDS.filter(c => { const s = (c.c + ' ' + c.d).toLowerCase(); return terms.every(t => s.includes(t)); }).slice(0, 6);
  const cut = (src, at) => {
    let from = Math.max(0, at - 70), to = Math.min(src.length, Math.max(at, 0) + 150);
    // widen the window so it never starts or ends inside a formula
    const re = new RegExp(MATH.source, 'g'); let m;
    while ((m = re.exec(src))) { const a = m.index, b = a + m[0].length; if (a < from && b > from) from = a; if (a < to && b > to) to = b; }
    return (from > 0 ? '…' : '') + hl(src.slice(from, to), terms) + (to < src.length ? '…' : '');
  };
  const snippet = e => {
    if (!onSlide(e)) { let at = -1; for (const t of terms) { at = e.nlow.indexOf(t); if (at >= 0) break; } return '<i class="tag">explanation</i> ' + cut(e.note, at); }
    const raw = e.text.split(' ‖ ')[0], low = raw.toLowerCase();
    let at = -1; for (const t of terms) { at = low.indexOf(t); if (at >= 0) break; }
    const src = at >= 0 ? raw : e.text, lowSrc = src.toLowerCase();
    if (at < 0) for (const t of terms) { at = lowSrc.indexOf(t); if (at >= 0) break; }
    return cut(src, at);
  };
  const shown = hits.slice(0, 80);
  app.innerHTML = `
  <section class="page">
    <header class="page-head"><h1>${hits.length} ${hits.length === 1 ? 'page' : 'pages'} for “${esc(q)}”</h1>${hits.length > shown.length ? `<p>Showing the first ${shown.length}. Add a word to narrow it down.</p>` : ''}</header>
    ${gls.length ? `<div class="sheet found">${gls.map(g => glossRow(g, terms)).join('')}</div>` : ''}
    ${cmds.length ? `<div class="sheet found">${cmds.map(c => cheatRow(c, terms)).join('')}</div>` : ''}
    ${shown.length ? `<div class="results">${shown.map(e => `<a class="res" href="#/doc/${e.d.id}/${e.n}">${e.d.typed ? `<span class="doc-t" style="aspect-ratio:${e.d.ar}">${e.n}</span>` : `<img loading="lazy" src="${thumb(e.d, e.n)}" alt="" style="aspect-ratio:${e.d.ar}">`}<div><span class="res-where">${esc(docLabel(e.d))} · page ${e.n}</span><h3>${hl(pageTitle(e.d, e.n), terms)}</h3><p>${snippet(e)}</p></div></a>`).join('')}</div>` : (cmds.length || gls.length ? '' : `<div class="empty"><p>No page mentions that. Try a shorter word.</p></div>`)}
  </section>`;
}

/* ---------- chrome: search box, theme, shortcuts, errors ---------- */
let st = null;
sIn.addEventListener('input', () => {
  clearTimeout(st);
  st = setTimeout(() => {
    const v = sIn.value.trim(), onSearch = location.hash.startsWith('#/search');
    if (!v && !onSearch) return;
    const h = '#/search/' + encodeURIComponent(v);
    if (onSearch && setUrl(h)) route(); else location.hash = h;
  }, 150);
});
sIn.addEventListener('keydown', e => { if (e.key === 'Escape') sIn.blur(); });

$('#theme').addEventListener('click', () => {
  const r = document.documentElement;
  const dark = r.dataset.theme ? r.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  r.dataset.theme = dark ? 'light' : 'dark';
  store.set('theme', r.dataset.theme);
});

document.addEventListener('keydown', e => { if (e.key === '/' && !typing(e) && !e.metaKey && !e.ctrlKey) { e.preventDefault(); sIn.focus(); sIn.select(); } });

window.addEventListener('error', e => {
  const b = document.createElement('p');
  b.className = 'err';
  b.textContent = 'Something broke on this page: ' + (e.message || 'unknown error');
  document.body.prepend(b);
});

window.addEventListener('hashchange', route);
document.title = `${HUB.name} Study Hub`;
if (!DOCS.length) app.innerHTML = '<div class="empty"><h1>Course data is missing</h1><p>The file data/slides.js did not load. Keep index.html next to the data, slides and thumbs folders.</p></div>';
else route();
})();
