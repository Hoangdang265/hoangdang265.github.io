// Phần lõi thuần, không đụng tới giao diện, để kiểm thử được bằng Node.
export const STEPS = [1, 3, 7, 14, 30]; // lịch ôn theo ENG-12

export const LEVELS = [
  { n: 1, name: 'Khởi động', ref: 'khoảng A2' },
  { n: 2, name: 'Căn bản', ref: 'khoảng A2–B1' },
  { n: 3, name: 'Tự tin', ref: 'khoảng B1' },
  { n: 4, name: 'Làm việc', ref: 'khoảng B2' },
  { n: 5, name: 'Học thuật', ref: 'khoảng B2–C1' },
  { n: 6, name: 'Chuyên sâu', ref: 'khoảng C1' },
];

const pad = n => String(n).padStart(2, '0');
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export function addDays(key, n) {
  const [y, m, d] = key.split('-').map(Number);
  return dayKey(new Date(y, m - 1, d + n));
}

/** rate: 0 quên, 1 mơ hồ, 2 nhớ. box 0 = chưa vững, 1..5 ứng với STEPS. */
export function schedule(card, rate, today = dayKey()) {
  const c = { box: 0, seen: 0, lapses: 0, ...card };
  if (rate === 0) { if (c.box > 1) c.lapses++; c.box = 0; }
  else if (rate === 1) c.box = Math.max(1, c.box - 1);
  else c.box = Math.min(STEPS.length, c.box + 1);
  c.seen++;
  c.last = today;
  c.due = addDays(today, STEPS[Math.max(0, c.box - 1)]);
  return c;
}

export const isDue = (c, today = dayKey()) => !!c && c.due <= today;

export function streak(log, today = dayKey()) {
  let d = log[today] ? today : addDays(today, -1), n = 0;
  while (log[d]) { n++; d = addDays(d, -1); }
  return n;
}

export function shuffle(a, rnd = Math.random) {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/** Chọn họ từ mới cho đủ số từ: bậc hiện tại trước, rồi bậc trên, rồi bậc dưới; xen kẽ các chủ đề, xen họ nhiều dạng với từ đơn. */
export function pickFamilies(fams, cards, { level, tracks, words, skip = [] }) {
  const rank = f => f.mine ? -1 : f.lv >= level ? f.lv - level : 10 + level - f.lv;
  const groups = {};
  for (const f of fams) if (!cards[f.id] && !skip.includes(f.id) && (f.mine || tracks.includes(f.track))) ((groups[f.mine ? 'mine' : f.track] ??= {})[rank(f)] ??= []).push(f);
  const queues = Object.values(groups).map(byRank => Object.keys(byRank).map(Number).sort((a, b) => a - b).flatMap(r => {
    const many = byRank[r].filter(f => f.forms.length > 1), one = byRank[r].filter(f => f.forms.length < 2);
    return [...many.map((f, i) => [(i + .5) / many.length, f]), ...one.map((f, i) => [(i + .5) / one.length, f])].sort((a, b) => a[0] - b[0]).map(x => x[1]);
  }));
  const out = [];
  while (words > 0) {
    // mỗi hàng đợi góp họ đứng đầu còn vừa chỗ; chỉ lấy các hàng có bậc gần nhất
    const heads = queues.map(q => q.findIndex(f => f.forms.length <= words));
    const best = Math.min(...queues.map((q, i) => heads[i] < 0 ? Infinity : rank(q[heads[i]])));
    if (!isFinite(best)) break;
    for (const q of queues) {
      const i = q.findIndex(f => f.forms.length <= words);
      if (i >= 0 && rank(q[i]) === best) { const [f] = q.splice(i, 1); out.push(f); words -= f.forms.length; }
    }
  }
  return out;
}
export const KIND_LIST = ['word', 'phrase', 'phrasal', 'linking'];
export const kindOf = f => f.kind || { phr: 'phrase', 'phr v': 'phrasal', linking: 'linking' }[f.forms[0].pos] || 'word';
const SHARE = { phrase: .225, phrasal: .2, linking: .075 }; // phần còn lại của ngày là họ từ
/** Bù cho đủ chỉ tiêu ngày: mỗi loại một phần, xếp xen kẽ để lượt nào cũng có đủ loại. have: các mục đã có trong ngày. */
export function pickMix(fams, cards, { level, tracks, kinds, goal, have = [] }) {
  const of = Object.fromEntries(KIND_LIST.map(k => [k, fams.filter(f => kindOf(f) === k)])), lists = [], ids = have.map(f => f.id);
  let need = goal - countWords(have);
  const take = (pool, words) => { if (words <= 0) return; const got = pickFamilies(pool, cards, { level, tracks: [...tracks, ...kinds], words, skip: ids }); if (got.length) { lists.push(got); ids.push(...got.map(f => f.id)); need -= countWords(got); } };
  for (const k in SHARE) if (kinds.includes(k)) take(of[k], Math.min(need, Math.round(SHARE[k] * goal) - countWords(have.filter(f => kindOf(f) === k))));
  if (kinds.includes('word')) take(of.word, need);
  take(kinds.flatMap(k => of[k]), need);
  return lists.flatMap(l => { const all = countWords(l); let at = 0; return l.map(f => { const p = (at + f.forms.length / 2) / all; at += f.forms.length; return [p, f]; }); }).sort((a, b) => a[0] - b[0]).map(x => x[1]);
}
export const countWords = fams => fams.reduce((n, f) => n + f.forms.length, 0);
/** Một lượt học: các họ đầu tiên cho tới khi đủ khoảng size từ. */
export function takeRound(fams, size = 10) {
  const out = [];
  for (const f of fams) { if (countWords(out) >= size) break; out.push(f); }
  return out;
}

export const posKey = pos => ({ n: 'n', v: 'v', adj: 'adj', adv: 'adv' }[String(pos).split(',')[0].trim()] || 'x');
/** Phần được đánh dấu trong câu; cụm tách như *call* you *back* cho ra "call back". */
export const gapOf = x => [...String(x.ex || '').matchAll(/\*(.+?)\*/g)].map(m => m[1]).join(' ') || undefined;
/** Chọn câu ví dụ [en, vi]. side: life = đời sống, clinic = bệnh nhân, còn lại thì ngẫu nhiên. */
export const sentence = (x, side, rnd = Math.random) => x.ex2 && (side === 'clinic' || (side !== 'life' && rnd() < .5)) ? [x.ex2, x.exVi2] : [x.ex, x.exVi];
/** Tách câu ngắn thành các mảnh để xếp lại; null nếu câu không hợp. */
export function bricks(en) {
  const t = String(en || '').replace(/\*/g, '').trim().replace(/[.!?]+$/, '');
  const w = t.split(/\s+/);
  return !/[.!?;:]/.test(t) && w.length >= 4 && w.length <= 9 ? w : null;
}
export const canBuild = x => !!(bricks(x.ex) || bricks(x.ex2));
/** Câu hỏi: form = chọn từ hoặc cụm cho chỗ trống, mean/listen = chọn nghĩa, type = tự gõ, build = xếp câu. */
export function question(f, x, type, fams, rnd = Math.random, side = 'both') {
  let s = sentence(x, side, rnd);
  if (type === 'build') {
    if (!bricks(s[0])) s = [[x.ex, x.exVi], [x.ex2, x.exVi2]].find(a => bricks(a[0]));
    const right = bricks(s[0]); let mixed = shuffle(right, rnd);
    if (mixed.join(' ') === right.join(' ')) mixed = [...right].reverse();
    return { f, x, type, s, right, mixed, put: [] };
  }
  if (type === 'type') return { f, x, type, s };
  if (type === 'pair') {
    const rel = shuffle(['ant', 'syn'].filter(k => x.links?.[k]?.length), rnd)[0];
    const right = shuffle(x.links[rel], rnd)[0].w, used = new Set([x.w, right, ...linkWords(x).map(l => l.w)].map(norm)), out = [];
    // Bỏ mục cùng chủ đề hoặc có chung từ liên kết: phương án sai ở đó dễ cũng đúng.
    const near = g => (f.topic && g.topic === f.topic) || g.forms.some(y => [y.w, ...linkWords(y).map(l => l.w)].some(w => used.has(norm(w))));
    const taken = new Set(used), forms = shuffle(fams.filter(g => g.id !== f.id && !near(g)).flatMap(g => g.forms), rnd);
    for (const y of [...forms.filter(y => y.pos === x.pos), ...forms]) for (const l of [...(y.links?.[rel] || [])]) if (out.length < 3 && !taken.has(norm(l.w))) { taken.add(norm(l.w)); out.push(l.w); }
    const opts = shuffle([right, ...out], rnd);
    return { f, x, type, rel, s, opts, a: opts.indexOf(right) };
  }
  const kind = kindOf(f), chunk = kind !== 'word';
  // Cụm cùng chủ đề hay gần nghĩa nên không dùng làm phương án sai cho chỗ trống.
  const pool = shuffle(fams.filter(g => g.id !== f.id && (!chunk || (kindOf(g) === kind && (type !== 'form' || !f.topic || g.topic !== f.topic)))), rnd), out = [];
  const near = [0, 1, 2, 6].flatMap(d => pool.filter(g => { const e = Math.abs(g.lv - f.lv); return d === 6 ? e > 2 : e === d; }));
  const key = type === 'form' ? 'w' : 'vi', used = new Set([x[key].toLowerCase()]);
  const add = v => { const k = v.toLowerCase(); if (out.length < 3 && !used.has(k)) { used.add(k); out.push(v); } };
  if (type === 'form') shuffle(f.forms, rnd).forEach(y => add(y.w));
  for (const same of [true, false]) for (const g of near) { if (out.length >= 3) break; const y = g.forms.find(y => (posKey(y.pos) === posKey(x.pos)) === same); if (y) add(y[key]); }
  const opts = shuffle([x[key], ...out], rnd);
  return { f, x, type, s, opts, a: opts.indexOf(x[key]) };
}
export const rateFamily = got => { const ok = got.filter(Boolean).length; return ok === got.length ? 2 : ok * 2 >= got.length ? 1 : 0; };

/** Bậc gợi ý từ bài xếp bậc: dừng ở bậc đầu tiên đúng dưới 2/3 câu. */
export function placementLevel(items, correct) {
  let level = 1;
  for (let lv = 1; lv <= 6; lv++) {
    const got = items.filter((q, i) => q.lv === lv && correct[i]).length;
    if (got < 2) return lv;
    level = lv;
  }
  return level;
}

export const norm = s => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9'%.\- ]+/g, ' ').replace(/[.'-]+(?= |$)/g, '').replace(/\s+/g, ' ').trim();

const STOP = new Set("a an the is are was were be been am to of in on at for and or but it its it's he she they we you i me him her his my your our their this that these those with as do does did have has had so if will would can could i'm i'd i'll we'll we're he's she's that's please yes no not".split(' '));
const stem = w => w.replace(/'s$/, '').replace(/(ing|ed|es|s)$/, m => w.length - m.length >= 3 ? '' : m);
export const contentWords = s => [...new Set(norm(s).split(' ').filter(w => w && !STOP.has(w)))];
/** So ý theo từ khóa. Không phải chấm điểm ngữ pháp hay phát âm. */
export function compare(answer, models) {
  const have = new Set(norm(answer).split(' ').map(stem));
  return models.map(m => {
    const words = contentWords(m).map(w => ({ w, ok: have.has(stem(w)) }));
    return { words, hit: words.filter(x => x.ok).length };
  }).sort((a, b) => b.hit / (b.words.length || 1) - a.hit / (a.words.length || 1))[0];
}

/** Đồng nghĩa, trái nghĩa và từ liên quan của một dạng từ, gộp một danh sách. */
export const linkWords = x => ['syn', 'ant', 'rel'].flatMap(k => Array.isArray(x.links?.[k]) ? x.links[k] : []).filter(l => typeof l?.w === 'string' && typeof l.vi === 'string');

/** Lập chỉ mục tra từ: từ gốc, dạng dùng trong ví dụ và biến thể đơn giản. */
export function buildIndex(vocab) {
  const ix = new Map();
  for (const v of vocab) {
    for (const f of [v.w, gapOf(v), v.ex2 && gapOf({ ex: v.ex2 })]) if (f) { const k = norm(f); if (!ix.has(k)) ix.set(k, v); }
  }
  return ix;
}
export function lookup(ix, word) {
  const w = norm(word), tries = [w];
  const rules = [[/'s$/, ''], [/ies$/, 'y'], [/es$/, ''], [/s$/, ''], [/ied$/, 'y'], [/ed$/, ''], [/ed$/, 'e'], [/d$/, ''], [/ing$/, ''], [/ing$/, 'e'], [/ly$/, ''], [/(.)\1ed$/, '$1'], [/(.)\1ing$/, '$1']];
  for (const [r, s] of rules) if (r.test(w)) { const t = w.replace(r, s); if (t.length >= 3) tries.push(t); }
  for (const t of tries) if (ix.has(t)) return ix.get(t);
  return null;
}

export const parseGloss = s => Object.fromEntries((s || '').split(';').map(x => x.split('=').map(y => y.trim())).filter(x => x[1]).map(([k, v]) => [norm(k), v]));

// ---------- Hình dạng dữ liệu tự thêm (từ trợ lý hoặc bản sao lưu) ----------
const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
const strs = (o, ks) => isObj(o) && ks.every(k => typeof o[k] === 'string');
const lvOk = o => Number.isInteger(o.lv) && o.lv >= 1 && o.lv <= 6;
export const okFamily = f => strs(f, ['id', 'track']) && lvOk(f) && Array.isArray(f.forms) && f.forms.length > 0 && f.forms.every(x => strs(x, ['w', 'pos', 'vi', 'ex', 'exVi']) && !!x.w);
export const okTalk = t => strs(t, ['id', 'title', 'who', 'scene']) && lvOk(t) && Array.isArray(t.turns) && t.turns.length > 0 && t.turns.every(x => strs(x, ['them', 'themVi', 'cue', 'say', 'alt', 'avoid', 'why']));
export const okRead = r => strs(r, ['id', 'kind', 'title', 'body', 'gloss']) && lvOk(r) && Array.isArray(r.q) && r.q.every(q => Array.isArray(q) && typeof q[0] === 'string' && Array.isArray(q[1]) && q[1].length >= 2 && q[1].every(o => typeof o === 'string') && typeof q[2] === 'string');
export const okQuiz = z => strs(z, ['id', 'title']) && Array.isArray(z.items) && z.items.length > 0 && z.items.every(q => strs(q, ['id', 'q', 'why']) && lvOk(q) && q.a === 0 && Array.isArray(q.o) && q.o.length >= 2 && q.o.every(o => typeof o === 'string'));

/** Kiểm tra bản sao lưu trước khi ghi đè dữ liệu. Nhận cả bản của phiên bản đầu. */
export function validBackup(o) {
  const key = /^\d{4}-\d{2}-\d{2}$/;
  const all = (a, ok) => a === undefined || (Array.isArray(a) && a.every(ok));
  return isObj(o) && o.v === 1 && isObj(o.settings) && lvOk({ lv: o.settings.level })
    && all(o.settings.tracks, t => typeof t === 'string') && all(o.settings.kinds, t => typeof t === 'string')
    && isObj(o.cards) && Object.values(o.cards).every(c => isObj(c) && Number.isInteger(c.box) && c.box >= 0 && c.box <= 5 && key.test(c.due))
    && isObj(o.log) && Object.entries(o.log).every(([k, d]) => key.test(k) && isObj(d) && Object.values(d).every(Number.isFinite)) && isObj(o.talks) && isObj(o.reads) && isObj(o.drills)
    && [o.custom, o.docs, o.errors].every(Array.isArray)
    && o.custom.every(c => strs(c, ['id', 'w', 'vi', 'ex']))
    && o.docs.every(d => strs(d, ['id', 'title', 'body']))
    && (o.plan == null || (isObj(o.plan) && key.test(o.plan.date) && all(o.plan.ids, i => typeof i === 'string') && !!o.plan.ids))
    && all(o.families, okFamily) && all(o.aiTalks, okTalk) && all(o.aiReads, okRead) && all(o.quizzes, okQuiz);
}
