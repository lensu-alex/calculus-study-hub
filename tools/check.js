// Checks the hand-written data files: valid JS, every page has a transcript and a note, every $math$ parses in KaTeX.
// Usage: node tools/check.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const katex = require(path.join(root, 'assets/katex/katex.min.js'));
global.window = {};
const files = fs.readdirSync(path.join(root, 'data')).filter(f => f.endsWith('.js')).map(f => path.join(root, 'data', f));
let bad = 0;
const err = (where, msg) => { bad++; console.log(`${where}: ${msg}`); };
for (const f of files) {
  try { require(f); } catch (e) { err(path.basename(f), 'does not load: ' + e.message); }
}
const W = window, DOCS = W.HUB_DOCS || [];
// Every string reachable from a structure, with a label saying where it came from.
function* strings(x, where) {
  if (typeof x === 'string') yield [x, where];
  else if (Array.isArray(x)) for (let i = 0; i < x.length; i++) yield* strings(x[i], where);
  else if (x && typeof x === 'object') for (const k of Object.keys(x)) yield* strings(x[k], where + '/' + k);
}
function checkMath(s, where) {
  // display math first, then inline
  const rest = s.replace(/\$\$([\s\S]+?)\$\$/g, (m, tex) => { tryTex(tex, true, where, s); return ' '; });
  const n = (rest.replace(/\\\$/g, '').match(/\$/g) || []).length;
  if (n % 2) err(where, 'odd number of $ in: ' + s.slice(0, 120));
  rest.replace(/\\\$/g, '').replace(/\$([^$]+?)\$/g, (m, tex) => { tryTex(tex, false, where, s); return ''; });
}
function tryTex(tex, display, where, s) {
  try { katex.renderToString(tex, { displayMode: display, throwOnError: true, strict: 'ignore' }); }
  catch (e) { err(where, 'KaTeX: ' + e.message.split('\n')[0] + '  in  $' + tex + '$'); }
}
const groups = { HUB_NOTES: W.HUB_NOTES, HUB_TEXT: W.HUB_TEXT, HUB_QUIZ: W.HUB_QUIZ, HUB_THEORY: W.HUB_THEORY, HUB_GLOSS: W.HUB_GLOSS, HUB_CMDS: W.HUB_CMDS, HUB_META: W.HUB_META, HUB_DRILLS: W.HUB_DRILLS, HUB_DECK: W.HUB_DECK };
for (const [name, val] of Object.entries(groups)) if (val) for (const [s, where] of strings(val, name)) checkMath(s, where);
// coverage
const cover = (name, obj) => DOCS.forEach(d => {
  if (!obj || !obj[d.id]) return;
  d.pages.forEach((p, i) => { if (!obj[d.id][i + 1]) err(`${name}/${d.id}`, `page ${i + 1} missing`); });
  Object.keys(obj[d.id]).forEach(n => { if (+n < 1 || +n > d.pages.length) err(`${name}/${d.id}`, `page ${n} does not exist (doc has ${d.pages.length})`); });
});
cover('HUB_NOTES', W.HUB_NOTES); cover('HUB_TEXT', W.HUB_TEXT); cover('HUB_DECK', W.HUB_DECK);
Object.entries(W.HUB_DECK || {}).forEach(([id, pages]) => Object.entries(pages).forEach(([n, v]) => {
  if (!Array.isArray(v) || !/^# /.test(v[0] || '')) err(`HUB_DECK/${id}/${n}`, 'must be a list of lines starting with "# Title"');
  else v.forEach(l => { const m = /^@scan\s+([\d.]+)\s+([\d.]+)\s*$/.exec(l); if (/^@scan/.test(l) && !(m && +m[1] >= 0 && +m[2] <= 1 && +m[1] < +m[2])) err(`HUB_DECK/${id}/${n}`, 'bad @scan line: ' + l); });
}));
Object.entries(W.HUB_TEXT || {}).forEach(([id, pages]) => Object.entries(pages).forEach(([n, v]) => { if (!Array.isArray(v) || v.length !== 2 || typeof v[0] !== 'string' || typeof v[1] !== 'string') err(`HUB_TEXT/${id}/${n}`, 'must be [title, text]'); }));
Object.entries(W.HUB_QUIZ || {}).forEach(([id, qs]) => qs.forEach((q, i) => { if (!q.q || !Array.isArray(q.o) || q.o.length < 3 || !q.e || !q.p) err(`HUB_QUIZ/${id}/${i}`, 'needs q, o (3-4 options), e, p'); if (new Set(q.o).size !== q.o.length) err(`HUB_QUIZ/${id}/${i}`, 'duplicate options'); }));
(W.HUB_THEORY || []).forEach((t, i) => { if (t.length !== 4 || !DOCS.find(d => d.kind === 'lecture' && d.n === t[2])) err(`HUB_THEORY/${i}`, 'must be [q, a, courseNumber, page] with an existing course number'); });
(W.HUB_CMDS || []).forEach((c, i) => { const d = DOCS.find(d => d.id === c[2]); if (!d || !(c[3] >= 1 && c[3] <= d.pages.length)) err(`HUB_CMDS/${i}`, 'bad doc id or page: ' + c[0]); });
// practice exercises: doc, page, level 1-3, unique explicit id on every exercise that has one
const drillIds = new Set();
(W.HUB_DRILLS || []).forEach((x, i) => {
  const d = DOCS.find(d => d.id === x.doc), where = `HUB_DRILLS/${x.id || i}`;
  if (!d || !(x.p >= 1 && x.p <= d.pages.length)) err(where, 'bad doc id or page');
  if (!x.q || !x.a) err(where, 'needs q and a');
  if (x.lvl !== undefined && ![1, 2, 3].includes(x.lvl)) err(where, 'lvl must be 1, 2 or 3');
  if (x.orig && d && d.kind === 'lecture') err(where, 'orig is only for exercises from a seminar or tutoring');
  if (x.id !== undefined) { if (drillIds.has(x.id)) err(where, 'duplicate id'); drillIds.add(x.id); }
});
// seminar/tutoring exercises: each one is filed under the course it practises (data/drill-lessons.js)
const lessonOf = W.HUB_DRILL_LESSON || {};
(W.HUB_DRILLS || []).forEach(x => { const d = DOCS.find(d => d.id === x.doc); if (d && d.kind !== 'lecture' && x.id && !(DOCS.find(c => c.id === lessonOf[x.id] && c.kind === 'lecture'))) err(`HUB_DRILL_LESSON/${x.id}`, 'seminar exercise needs a course in data/drill-lessons.js'); });
Object.keys(lessonOf).forEach(id => { if (!(W.HUB_DRILLS || []).some(x => x.id === id)) err(`HUB_DRILL_LESSON/${id}`, 'no exercise with this id'); });
// practice tests: point sums, references, formulas
const bank = path.join(root, 'exams', 'bank');
let tests = 0;
if (fs.existsSync(bank)) for (const f of fs.readdirSync(bank).filter(f => f.endsWith('.json') && f !== 'index.json')) {
  let ex; try { ex = JSON.parse(fs.readFileSync(path.join(bank, f), 'utf8')); } catch (e) { err(f, 'bad JSON: ' + e.message); continue; }
  tests++;
  if (ex.id + '.json' !== f) err(f, 'id must equal the file name');
  const sum = a => a.reduce((s, x) => s + x, 0);
  if (sum(ex.subjects.map(s => s.points)) !== ex.total) err(f, 'subject points do not add up to total');
  ex.subjects.forEach(s => {
    if (sum(s.parts.map(p => p.points)) !== s.points) err(`${f} subject ${s.n}`, 'part points do not add up');
    s.parts.forEach(p => {
      const rp = sum(p.rubric.map(r => parseFloat((/^([\d.]+)\s*p/.exec(r) || [])[1] || 'NaN')));
      if (!(Math.abs(rp - p.points) < 1e-9)) err(`${f} ${p.id}`, `rubric points ${rp} != ${p.points}`);
      (p.refs || []).forEach(r => { const m = /^([cst]\d+)\s*p(\d+)$/.exec(r); const d = m && DOCS.find(d => d.id === m[1]); if (!d || +m[2] > d.pages.length) err(`${f} ${p.id}`, 'bad ref ' + r); });
      for (const k of ['q', 'answer', 'note']) if (p[k]) checkMath(p[k], `${f} ${p.id} ${k}`);
      p.rubric.forEach(r => checkMath(r, `${f} ${p.id} rubric`));
    });
  });
}
const docsWith = o => o ? Object.keys(o).length : 0;
console.log(`checked: slides for ${docsWith(W.HUB_DECK)} docs, notes for ${docsWith(W.HUB_NOTES)} docs, transcripts for ${docsWith(W.HUB_TEXT)} docs, quiz ${Object.values(W.HUB_QUIZ || {}).flat().length}, theory ${(W.HUB_THEORY || []).length}, glossary ${(W.HUB_GLOSS || []).length}, formulas ${(W.HUB_CMDS || []).length}, drills ${(W.HUB_DRILLS || []).length}, tests ${tests}`);
console.log(bad ? `${bad} problem(s)` : 'all good');
process.exit(bad ? 1 : 0);
