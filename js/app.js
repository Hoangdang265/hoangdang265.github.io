import { FAMILIES, TRACKS } from '../data/families.js';
import { TALKS } from '../data/talks.js';
import { READINGS } from '../data/readings.js';
import { DRILLS, PLACEMENT } from '../data/drills.js';
import { PHRASES } from '../data/phrases.js';
import * as C from './core.js';
import { S, save, track, today, restore, reset, storageOk } from './store.js';
import * as V from './speech.js';
import * as AI from './ai.js';
import { initAssistant } from './assistant.js';

const $ = (q, el = document) => el.querySelector(q);
const main = $('#main'), sheet = $('#sheet');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const mark = s => esc(s).replace(/\*(.+?)\*/, '<b class="hit">$1</b>');
const plain = s => s.replace(/\*/g, '');
const lvl = () => S.settings.level;
const P = {
  home: 'M4 5h16v15H4zM4 10h16M8 3v4M16 3v4M9 15l2 2 4-4', vocab: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11M9 8h6',
  practice: 'M4 5h16v11h-9l-5 4v-4H4zM8 9h8M8 12h5', me: 'M4 20V10M10 20V4M16 20v-8M22 20H2',
  say: 'M4 9v6h4l5 4V5L8 9zM16 9c1.5 2 1.5 4 0 6M18.5 6.5c3 3.5 3 7.5 0 11', mic: 'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 17v4',
  check: 'M5 12l5 5L20 7', back: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7', expand: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
  repeat: 'M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5', book: 'M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14',
  bolt: 'M13 3L5 14h6l-1 7 8-11h-6z', pen: 'M4 20h4L20 8l-4-4L4 16zM13 7l4 4', file: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6', flag: 'M5 21V4h13l-3 4 3 4H5', level: 'M3 20h5v-5h5v-5h5V5h3',
  close: 'M6 6l12 12M18 6L6 18', send: 'M4 12l16-8-6 16-3-7z', gear: 'M4 7h10M18 7h2M4 17h2M10 17h10M14 4v6M6 14v6', plus: 'M12 5v14M5 12h14', search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5', stop: 'M7 7h10v10H7z',
};
const icon = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
/** Hoa bốn cánh: bốn màu là bốn từ loại. */
const spark = `<svg class="spark" viewBox="0 0 48 48" aria-hidden="true">${['n', 'v', 'adj', 'adv'].map((p, i) => `<path class="pt-${p}" transform="rotate(${i * 90} 24 24)" d="M24 23c-7-6-7-13 0-20 7 7 7 14 0 20z"/>`).join('')}</svg>`;
const sayBtn = (text, label = 'Nghe') => V.canSpeak ? `<button class="say" data-act="say" data-text="${esc(text)}" aria-label="${esc(label)}: ${esc(text.slice(0, 60))}">${icon('say')}</button>` : '';
const tag = n => `<span class="lv">Bậc ${n}</span>`;
const head = (title, back, extra = '') => `<header class="head">${back ? `<a class="back" href="${back}" aria-label="Quay lại">${icon('back')}</a>` : ''}<h1 tabindex="-1">${title}</h1>${extra}</header>`;
const POS = { n: 'danh từ', v: 'động từ', adj: 'tính từ', adv: 'trạng từ', phr: 'cụm từ', 'phr v': 'cụm động từ', conj: 'liên từ' };
const posText = pos => pos.split(',').map(p => POS[p.trim()] || p.trim()).filter(Boolean).join(', ');
const posTag = pos => pos ? `<span class="pos p-${C.posKey(pos)}">${esc(posText(pos))}</span>` : '';

let toastT;
function toast(msg, act) {
  clearTimeout(toastT);
  $('#bar').innerHTML = `<div class="toast">${esc(msg)}${act || ''}</div>`;
  if (!act) toastT = setTimeout(() => { $('#bar').innerHTML = ''; }, 4500);
}
const persist = () => { if (!save()) toast('Không lưu được tiến độ: bộ nhớ trình duyệt đầy hoặc bị chặn. Hãy sao lưu ở mục Tiến bộ.'); };

// ---------- Dữ liệu suy ra ----------
const ownFam = c => ({ id: c.id, lv: c.lv || 1, track: 'my', mine: true, forms: [{ w: c.w, pos: c.pos || '', vi: c.vi, ex: c.ex, exVi: c.exVi || '', note: '' }] });
let fams, byId, ix, flat;
function rebuild() {
  fams = [...FAMILIES, ...S.families.map(f => ({ ...f, mine: true, ai: true })), ...S.custom.map(ownFam)];
  byId = new Map(fams.map(f => [f.id, f]));
  flat = fams.flatMap(f => f.forms.map(x => ({ ...x, fam: f })));
  ix = C.buildIndex(flat);
}
rebuild();
const allTalks = () => [...S.aiTalks, ...TALKS], allReads = () => [...S.aiReads, ...READINGS];
const dueFams = () => fams.filter(f => C.isDue(S.cards[f.id]));
const levelFill = n => { const a = FAMILIES.filter(f => f.lv === n && S.settings.tracks.includes(f.track)); return a.length ? a.filter(f => S.cards[f.id]?.box >= 2).length / a.length : 0; };
const canLevelUp = () => lvl() < 6 && levelFill(lvl()) >= .6;
/** Bài chưa làm ở bậc gần nhất; làm hết thì lấy bài lâu chưa ôn. */
function suggest(list, done) {
  const dist = x => x.lv <= lvl() ? lvl() - x.lv : 10 + x.lv;
  return [...list].sort((a, b) => (!!done[a.id] - !!done[b.id]) || dist(a) - dist(b))[0];
}

// ---------- Kế hoạch trong ngày ----------
const famsOf = ids => ids.map(i => byId.get(i)).filter(Boolean);
function fill(ids, goal) {
  const need = goal - C.countWords(famsOf(ids));
  return need > 0 ? [...ids, ...C.pickFamilies(fams, S.cards, { level: lvl(), tracks: S.settings.tracks, words: need, skip: ids }).map(f => f.id)] : ids;
}
function plan() {
  if (S.plan?.date !== C.dayKey()) { S.plan = { date: C.dayKey(), ids: fill([], S.settings.goal) }; persist(); }
  const list = famsOf(S.plan.ids), done = list.filter(f => S.cards[f.id]), left = list.filter(f => !S.cards[f.id]);
  return { list, left, total: C.countWords(list), got: C.countWords(done) };
}
/** Đổi bậc, chủ đề hay chỉ tiêu: giữ phần đã học và từ tự thêm, chọn lại phần còn lại. */
function replan() { const { list } = plan(); S.plan.ids = fill(list.filter(f => S.cards[f.id] || f.mine).map(f => f.id), S.settings.goal); persist(); }
function addToPlan(ids) { plan(); const add = ids.filter(i => byId.has(i) && !S.plan.ids.includes(i) && !S.cards[i]); S.plan.ids.unshift(...add); const done = S.plan.ids.filter(i => S.cards[i]); S.plan.ids = [...done, ...S.plan.ids.filter(i => !S.cards[i])]; persist(); return add.length; }

// ---------- Khung ----------
const TABS = [['home', 'Hôm nay'], ['vocab', 'Từ vựng'], ['practice', 'Luyện tập'], ['me', 'Tiến bộ']];
function nav(cur) {
  $('#nav').innerHTML = `<a class="brand" href="#/home">Bậc Thang</a>` + TABS.map(([k, n]) => `<a href="#/${k}" ${cur === k ? 'aria-current="page"' : ''}>${icon(k)}<span>${n}</span></a>`).join('');
}
let ses = null; // phiên đang học
function route() {
  V.stop(); V.stopListening();
  if (sheet.open) sheet.close();
  const [, page = 'home', arg, sub] = location.hash.split('/');
  const p = views[page] ? page : 'home';
  ses = null;
  nav({ learn: 'home', word: 'vocab', talk: 'practice', phrases: 'practice', read: 'practice', doc: 'practice', drill: 'practice', placement: 'practice' }[p] || p);
  document.body.dataset.page = p;
  let a; try { a = arg && decodeURIComponent(arg); } catch { a = arg; }
  main.innerHTML = views[p](a, sub);
  scrollTo(0, 0);
  $('h1', main)?.focus({ preventScroll: true });
}
const repaint = html => { main.innerHTML = html; $('[data-focus]', main)?.focus({ preventScroll: true }); };

// ---------- Trang ----------
const views = {
home() {
  const p = plan(), due = dueFams().length, st = C.streak(S.log), left = p.total - p.got;
  const talk = suggest(allTalks(), S.talks), read = suggest(allReads(), S.reads), t = today();
  const date = new Intl.DateTimeFormat('vi-VN', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
  const row = (href, ic, title, text, end = '') => `<a class="row" href="${href}"><i class="ri">${icon(ic)}</i><span><b>${title}</b><small>${esc(text)}</small></span>${end || icon('next')}</a>`;
  return `<header class="head top"><div><p>${esc(date[0].toUpperCase() + date.slice(1))}</p><h1 tabindex="-1">Hôm nay</h1></div><a class="streak" href="#/me"><b>${st}</b> ngày liền</a></header>
  <section class="hero">
    <div class="count"><p><b>${p.got}</b><span>/${p.total} từ mới</span></p><small>${left ? `Còn ${Math.max(1, Math.round(left / 10))} lượt, mỗi lượt khoảng 10 từ` : p.total ? 'Đủ phần hôm nay' : 'Hết từ mới trong các chủ đề đang chọn'}</small></div>
    ${wordGrid(p)}
    ${left ? `<a class="btn big" href="#/learn/new">${p.got ? 'Học tiếp' : 'Bắt đầu học'}</a>` : `<div class="btns">${due ? `<a class="btn big" href="#/learn/due">Ôn ${due} họ từ</a>` : ''}<button class="btn big ${due ? 'ghost' : ''}" data-act="more">Học thêm 10 từ</button></div>`}
  </section>
  ${!S.settings.placed ? `<section class="notice"><p><b>Chọn đúng sức trước đã.</b> Bài xếp bậc mất khoảng 3 phút; đang tạm để bậc ${lvl()}.</p><a class="btn small" href="#/placement">Xếp bậc</a></section>` : ''}
  ${canLevelUp() ? `<section class="notice"><p><b>Bạn đã vững bậc ${lvl()}.</b> Từ mới và bài đọc sẽ khó hơn một chút.</p><button class="btn small" data-act="level" data-n="${lvl() + 1}">Lên bậc ${lvl() + 1}</button></section>` : ''}
  <div class="cols"><section>
    <h2>Việc trong ngày</h2>
    <div class="list">
    ${row(due ? '#/learn/due' : '#/vocab', 'repeat', 'Ôn lại', due ? `${due} họ từ đến hạn` : t.rev ? 'Đã ôn xong hôm nay' : 'Chưa có từ đến hạn', due ? `<em class="num">${due}</em>` : icon('check'))}
    ${row('#/talk/' + esc(talk.id), 'practice', 'Hội thoại', talk.title, t.talk ? icon('check') : '')}
    ${row('#/read/' + esc(read.id), 'book', 'Bài đọc', read.title, t.read ? icon('check') : '')}
    </div></section>
    <section><h2>Họ từ hôm nay</h2>
    <div class="fams">${p.list.map(f => `<a class="fam-chip${S.cards[f.id] ? ' done' : ''}" href="#/word/${encodeURIComponent(f.id)}"><b class="p-${C.posKey(f.forms[0].pos)}">${esc(f.forms[0].w)}</b>${S.cards[f.id] ? icon('check') : f.forms.length > 1 ? `<small>${f.forms.length} dạng</small>` : ''}</a>`).join('') || '<p class="empty">Chọn thêm chủ đề ở mục Tiến bộ, hoặc nhờ trợ lý tạo họ từ mới.</p>'}</div></section></div>
  <section class="ask">${spark}<div><h2>Cần tình huống riêng?</h2><p>Trợ lý AI tạo hội thoại, họ từ, bài đọc theo yêu cầu.</p></div><button class="btn" data-act="ai" data-prompt="Tạo tình huống: ">Tạo tình huống</button></section>`;
},

practice() {
  const row = (href, ic, title, text, end = '') => `<a class="row" href="${href}"><i class="ri">${icon(ic)}</i><span><b>${title}</b><small>${esc(text)}</small></span>${end}</a>`;
  const ok = items => items.filter(q => S.drills[q.id]).length;
  return `${head('Luyện tập')}
  <h2>Nghe và nói</h2><div class="list">
  ${row('#/talk', 'practice', 'Hội thoại nhập vai', `${allTalks().length} tình huống, tự nói trước rồi xem câu mẫu`)}
  ${row('#/phrases', 'bolt', 'Câu nhanh bên giường bệnh', 'Tìm câu, nghe, phóng to cho người nhà xem')}</div>
  <h2>Đọc</h2><div class="list">
  ${row('#/read', 'book', 'Bài đọc theo bậc', `${allReads().length} bài y khoa, TOEIC, IELTS kèm câu hỏi`)}
  ${row('#/read/docs', 'file', 'Tài liệu của tôi', 'Dán đoạn y văn, chạm vào từ để tra')}</div>
  <h2>Dạng từ và ngữ pháp</h2><div class="list">
  ${row('#/learn/mix', 'vocab', 'Dạng từ', 'Chọn danh, động, tính hay trạng từ cho chỗ trống')}
  ${Object.entries(DRILLS).map(([k, d]) => row('#/drill/' + k, k === 'g' ? 'pen' : 'flag', d.name, d.desc, `<em>${ok(d.items)}/${d.items.length}</em>`)).join('')}
  ${S.quizzes.map(z => row('#/drill/' + esc(z.id), 'pen', esc(z.title), `Trợ lý tạo, ${z.items.length} câu`, `<em>${ok(z.items)}/${z.items.length}</em>`)).join('')}
  ${row('#/drill/errors', 'repeat', 'Sổ lỗi', S.errors.length ? `${S.errors.length} câu cần làm lại` : 'Chưa có câu sai', S.errors.length ? `<em class="num">${S.errors.length}</em>` : '')}
  ${row('#/placement', 'level', 'Bài xếp bậc', S.settings.placed ? `Bạn đang ở bậc ${lvl()}` : 'Khoảng 3 phút, dừng khi câu hỏi vượt sức')}</div>`;
},

talk(id) {
  if (id) {
    const t = allTalks().find(x => x.id === id);
    if (!t) return missing('#/talk');
    ses = { talk: t, i: 0, shown: false, ans: '', said: [] };
    setTimeout(() => ses?.talk === t && V.speak(t.turns[0].them), 350);
    return talkView();
  }
  const all = allTalks(), groups = [...new Set(all.map(t => t.group))];
  return `${head('Hội thoại', '#/practice')}
  <p class="sub">Nghe người đối diện, tự nói trước, rồi mới xem câu mẫu.</p>
  <button class="btn ghost" data-act="ai" data-prompt="Tạo tình huống: ">${icon('plus')}Tạo tình huống mới</button>
  ${groups.map(g => `<h2>${esc(g)}</h2><div class="list">${all.filter(t => t.group === g).map(t => `<a class="row" href="#/talk/${esc(t.id)}"><span><b>${esc(t.title)}</b><small>Bậc ${t.lv}. ${esc(t.scene)}</small></span>${S.talks[t.id] ? `<em>${icon('check')}${S.talks[t.id]} lần</em>` : icon('next')}</a>`).join('')}</div>`).join('')}`;
},

phrases() {
  return `${head('Câu nhanh', '#/practice')}
  <label class="field">Tìm câu tiếng Việt hoặc tiếng Anh<input id="pq" type="search" placeholder="ví dụ: dị ứng, fever" autocomplete="off"></label>
  <div id="plist">${phraseList('')}</div>`;
},

vocab(f = 'all') {
  ses = { find: { q: '', track: TRACKS[f] || f === 'my' ? f : 'all', lv: 0, n: 40 } };
  return `${head('Từ vựng', '', `<span class="tally">${fams.length} họ, ${flat.length} từ</span>`)}
  <label class="search">${icon('search')}<input id="vq" type="search" placeholder="Tìm tiếng Anh hoặc tiếng Việt" aria-label="Tìm từ" autocomplete="off"></label>
  <div class="chips" role="group" aria-label="Chủ đề">${[['all', 'Tất cả'], ...Object.entries(TRACKS).map(([k, t]) => [k, t.name]), ['my', 'Tôi thêm']].map(([k, n]) => `<button data-act="v-track" data-k="${k}" aria-pressed="${ses.find.track === k}">${n}</button>`).join('')}</div>
  <div class="chips" role="group" aria-label="Bậc"><button data-act="v-lv" data-k="0" aria-pressed="true">Mọi bậc</button>${C.LEVELS.map(l => `<button data-act="v-lv" data-k="${l.n}" aria-pressed="false">Bậc ${l.n}</button>`).join('')}</div>
  <div id="vlist">${famList()}</div>`;
},

word(id) {
  const f = byId.get(id);
  if (!f) return missing('#/vocab');
  const c = S.cards[id], inPlan = plan().list.includes(f);
  return `${head(esc(f.forms[0].w), '#/vocab')}
  <p class="sub">${tag(f.lv)} · ${esc(TRACKS[f.track]?.name || 'Tôi thêm')} · ${c ? `${BOX[c.box]}, ôn lại ${c.due <= C.dayKey() ? 'hôm nay' : c.due.slice(8) + '/' + c.due.slice(5, 7)}` : inPlan ? 'Có trong phần hôm nay' : 'Chưa học'}</p>
  ${famCard(f)}
  <div class="btns">${!c && !inPlan ? `<button class="btn" data-act="learn" data-id="${esc(id)}">Học hôm nay</button>` : ''}<button class="btn ghost" data-act="ai" data-prompt="${esc(`Tạo tình huống dùng các từ: ${f.forms.map(x => x.w).join(', ')}`)}">${icon('plus')}Tạo tình huống với họ từ này</button></div>
  ${f.mine ? `<button class="link danger" data-act="del-word" data-id="${esc(id)}">Xóa họ từ này</button>` : ''}`;
},

learn(kind) { return startLearn(kind) ? learnView() : emptyLearn(kind); },

read(id) {
  if (id === 'docs') return docsView();
  if (id) {
    const r = allReads().find(x => x.id === id);
    if (!r) return missing('#/read');
    ses = { read: r, gloss: C.parseGloss(r.gloss), qs: r.q.map(([q, a, why]) => {
      if (['T', 'F', 'NG'].includes(a)) return { q, why, tf: true, o: ['True', 'False', 'Not given'], a: ['T', 'F', 'NG'].indexOf(a) };
      const o = Array.isArray(a) ? a : a.split(';').map(s => s.trim()), sh = C.shuffle(o);
      return { q, why, o: sh, a: sh.indexOf(o[0]) };
    }), pick: {}, done: false };
    return readView();
  }
  const rows = list => `<div class="list">${list.map(r => `<a class="row" href="#/read/${esc(r.id)}"><span><b lang="en">${esc(r.title)}</b><small>${esc(r.kind)}, ${r.body.split(/\s+/).length} từ${r.note ? '. ' + esc(r.note) : ''}</small></span>${r.id in S.reads ? `<em>${icon('check')}${Math.round(S.reads[r.id] * 100)}%</em>` : icon('next')}</a>`).join('')}</div>`;
  return `${head('Bài đọc', '#/practice')}
  <button class="btn ghost" data-act="ai" data-prompt="Viết bài đọc về: ">${icon('plus')}Tạo bài đọc mới</button>
  ${S.aiReads.length ? `<h2>Trợ lý tạo</h2>${rows(S.aiReads)}` : ''}
  ${C.LEVELS.map(l => `<h2>Bậc ${l.n} · ${l.name}</h2>${rows(READINGS.filter(r => r.lv === l.n))}`).join('')}`;
},

doc(id) {
  const d = S.docs.find(x => x.id === id);
  if (!d) return missing('#/read/docs');
  ses = { doc: d, gloss: {} };
  const found = docTerms(d.body), fresh = found.filter(f => !S.cards[f.id] && !plan().list.includes(f));
  return `${head(esc(d.title), '#/read/docs')}
  <p class="sub">${d.body.trim().split(/\s+/).length} từ. Chạm vào từ bất kỳ để tra. Từ có gạch chân đã có nghĩa trong ứng dụng.</p>
  ${lookupBox()}
  ${passage(d.body)}
  ${found.length ? `<section class="notice"><p><b>${found.length} họ từ của ứng dụng có trong bài:</b> <span lang="en">${found.map(f => esc(f.forms[0].w)).join(', ')}</span></p>${fresh.length ? `<button class="btn" data-act="doc-learn">Học hôm nay ${fresh.length} họ từ</button>` : ''}</section>` : ''}
  <button class="link danger" data-act="del-doc" data-id="${esc(d.id)}">Xóa tài liệu này</button>`;
},

drill(set) {
  if (!set) return views.practice();
  const quiz = S.quizzes.find(z => z.id === set);
  let pool = set === 'errors' ? S.errors.map(findDrill).filter(Boolean) : quiz ? quiz.items : DRILLS[set]?.items;
  if (!pool) return missing('#/practice');
  if (DRILLS[set]) {
    const near = pool.filter(q => Math.abs(q.lv - lvl()) <= 1);
    pool = near.length >= 5 ? near : [...pool].sort((a, b) => Math.abs(a.lv - lvl()) - Math.abs(b.lv - lvl())).slice(0, 8);
    pool = C.shuffle(pool).sort((a, b) => !!S.drills[a.id] - !!S.drills[b.id]).slice(0, 10);
  }
  ses = { drill: set, name: set === 'errors' ? 'Sổ lỗi' : esc(quiz?.title || DRILLS[set].name), items: pool.slice(0, 20).map(mix), i: 0, pick: null, good: 0 };
  return drillView();
},

placement() {
  ses = { place: true, items: PLACEMENT.map(mix), i: 0, ok: [] };
  return placeView();
},

me() {
  const s = S.settings, learned = fams.filter(f => S.cards[f.id]), long = learned.filter(f => S.cards[f.id].box >= 4);
  const days = Array.from({ length: 14 }, (_, i) => C.addDays(C.dayKey(), i - 13)), max = Math.max(s.goal, ...days.map(d => S.log[d]?.new || 0));
  const byPos = countPos(learned), vs = V.voices();
  return `${head('Tiến bộ')}
  <section class="hero stats"><p><b>${C.countWords(learned)}</b>từ đã học</p><p><b>${C.countWords(long)}</b>từ nhớ lâu, ôn cách từ 14 ngày</p><p><b>${C.streak(S.log)}</b>ngày học liền</p>${legend(byPos)}</section>
  <h2>Từ mới, 14 ngày gần đây</h2>
  <ol class="bars" style="--goal:${s.goal / max}">${days.map(d => { const n = S.log[d]?.new || 0; return `<li aria-label="${+d.slice(8)}/${+d.slice(5, 7)}: ${n} từ mới"><b>${n || ''}</b><i ${n ? '' : 'class="z"'} style="--h:${n / max}"></i><small>${+d.slice(8)}</small></li>`; }).join('')}</ol>
  <h2>Theo bậc</h2>
  <div class="levels">${C.LEVELS.map(l => { const f = Math.round(levelFill(l.n) * 100); return `<button data-act="level" data-n="${l.n}" ${l.n === lvl() ? 'aria-current="step"' : ''}><b>${l.n}</b><span>${l.name}<small>${l.ref}</small></span><em>${f}% vững</em></button>`; }).join('')}</div>
  <h2>Cài đặt</h2>
  <form class="settings" id="settings">
    <fieldset class="field wide"><legend>Chủ đề từ mới</legend><div class="chips">${Object.entries(TRACKS).map(([k, t]) => `<label class="tog"><input type="checkbox" name="track" value="${k}" ${s.tracks.includes(k) ? 'checked' : ''}><span>${t.name}</span></label>`).join('')}</div></fieldset>
    <label class="field">Số từ mới mỗi ngày<select name="goal">${[20, 30, 40, 50, 60].map(g => `<option ${g === s.goal ? 'selected' : ''}>${g}</option>`).join('')}</select></label>
    <label class="field">Tốc độ đọc<select name="rate">${[[.6, 'Chậm'], [.75, 'Hơi chậm'], [.9, 'Vừa'], [1, 'Tự nhiên'], [1.15, 'Nhanh']].map(([v, t]) => `<option value="${v}" ${v === s.rate ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
    ${vs.length ? `<label class="field">Giọng đọc<select name="voice"><option value="">Tự chọn</option>${vs.map(v => `<option value="${esc(v.voiceURI)}" ${v.voiceURI === s.voice ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select></label>` : '<p class="sub">Máy này chưa có giọng đọc tiếng Anh. Trên Android, cài ở Cài đặt, mục Chuyển văn bản thành giọng nói.</p>'}
    <label class="field">Giao diện<select name="theme">${[['auto', 'Theo máy'], ['light', 'Sáng'], ['dark', 'Tối']].map(([v, t]) => `<option value="${v}" ${v === s.theme ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
  </form>
  <h2>Trợ lý AI</h2><div class="list"><button class="row" data-act="ai-setup"><i class="ri">${icon('gear')}</i><span><b>Khóa API và mô hình</b><small>${esc(assistant.status())}</small></span>${icon('next')}</button></div>
  <h2>Sao lưu</h2>
  <p class="sub">Tiến độ và nội dung trợ lý tạo chỉ nằm trên trình duyệt này; khóa API không nằm trong bản sao lưu. Muốn chuyển sang máy khác, tải bản sao lưu rồi mở lại ở máy kia.</p>
  <div class="btns"><button class="btn" data-act="export">Tải bản sao lưu</button><label class="btn ghost">Mở bản sao lưu<input type="file" id="import" accept=".json,application/json" class="vh"></label><button class="btn ghost danger" data-act="reset">Xóa toàn bộ tiến độ</button></div>
  <p class="fine">Mốc A2–C1 chỉ để tham khảo, không thay cho chứng chỉ. Ca bệnh và bài tóm tắt nghiên cứu trong ứng dụng đều giả lập để luyện tiếng Anh, không dùng làm chỉ định điều trị.</p>`;
},
};
const missing = back => `${head('Không tìm thấy', back)}<p class="empty">Mục này không còn. Bấm nút quay lại để chọn mục khác.</p>`;
const BOX = ['Cần học lại', 'Mới học', 'Đang nhớ', 'Đang nhớ', 'Nhớ lâu', 'Nhớ lâu'];
const mix = q => { const o = C.shuffle(q.o); return { ...q, o, a: o.indexOf(q.o[q.a]) }; };
const findDrill = id => [...Object.values(DRILLS), ...S.quizzes].flatMap(d => d.items).find(q => q.id === id);

// ---------- Câu nhanh ----------
const fold = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
function phraseList(q) {
  const k = fold(q.trim());
  const html = PHRASES.map(p => { const it = p.items.filter(x => !k || fold(x.en + ' ' + x.vi + ' ' + p.cat).includes(k)); return it.length ? `<h2>${p.cat}</h2><div class="phr">${it.map(x => `<div><p><b lang="en">${esc(x.en)}</b><span>${esc(x.vi)}</span></p>${sayBtn(x.en)}<button class="say" data-act="big" data-text="${esc(x.en)}" data-vi="${esc(x.vi)}" aria-label="Phóng to: ${esc(x.en)}">${icon('expand')}</button></div>`).join('')}</div>` : ''; }).join('');
  return html || `<p class="empty">Không có câu nào khớp “${esc(q)}”. Thử một từ ngắn hơn.</p>`;
}

// ---------- Hội thoại ----------
function talkView() {
  const { talk: t, i, shown, ans, said } = ses;
  const line = (n, done) => { const x = t.turns[n]; return `<div class="bub them"><small>${esc(t.who)}</small><p lang="en">${esc(x.them)}</p><details><summary>Xem nghĩa</summary>${esc(x.themVi)}</details>${sayBtn(x.them)}</div>${done ? `<div class="bub me"><small>Bạn</small><p lang="en">${esc(x.say)}</p>${sayBtn(x.say)}</div>` : ''}`; };
  if (i >= t.turns.length) return `${head(esc(t.title), '#/talk')}
    <section class="finish"><h2>Xong hội thoại</h2><p>Bạn đã đi qua ${t.turns.length} lượt, tự trả lời trước ${said.filter(Boolean).length} lượt.</p></section>
    <div class="btns"><button class="btn" data-act="talk-again" data-focus>Luyện lại từ đầu</button><button class="btn ghost" data-act="talk-play">Nghe cả đoạn</button><a class="btn ghost" href="#/home">Về Hôm nay</a></div>
    <div class="chat">${t.turns.map((_, n) => line(n, true)).join('')}</div>`;
  const x = t.turns[i];
  let fb = '';
  if (shown) {
    const r = ans.trim() ? C.compare(ans, [x.say, x.alt]) : null;
    fb = `${r ? `<div class="mine"><small>Câu của bạn</small><p lang="en">${esc(ans)}</p><p class="keys">${r.words.map(k => `<span class="${k.ok ? 'ok' : 'no'}">${k.ok ? 'có' : 'thiếu'}: <b lang="en">${esc(k.w)}</b></span>`).join('')}</p><small>Chỉ so từ khóa với câu mẫu, không chấm ngữ pháp hay phát âm. Nói khác mà đúng ý vẫn tốt.</small></div>` : ''}
    <div class="model"><small>Câu mẫu</small><p lang="en">${esc(x.say)}</p>${sayBtn(x.say)}</div>
    <div class="model"><small>Cách khác</small><p lang="en">${esc(x.alt)}</p>${sayBtn(x.alt)}</div>
    <div class="avoid"><small>Nên tránh</small><p lang="en">${esc(x.avoid)}</p><p>${esc(x.why)}</p></div>`;
  }
  return `${head(esc(t.title), '#/talk', `<span class="count">${i + 1}/${t.turns.length}</span>`)}
  ${i === 0 ? `<p class="scene">${esc(t.scene)}</p>` : ''}
  <div class="chat">${Array.from({ length: i }, (_, n) => line(n, true)).join('')}${line(i, false)}</div>
  <section class="turn" id="turn"><p class="cue"><small>Đến lượt bạn</small>${esc(x.cue)}</p>
  ${shown ? fb + `<div class="btns"><button class="btn" data-act="talk-next" data-focus>${i + 1 < t.turns.length ? 'Lượt tiếp' : 'Kết thúc'}</button><button class="btn ghost" data-act="talk-retry">Nói lại câu này</button></div>`
  : `<label class="field">Nói to thành tiếng, hoặc gõ câu của bạn<textarea id="ans" rows="2" lang="en" autocapitalize="sentences">${esc(ans)}</textarea></label>
    <div class="btns">${V.canListen ? `<button class="btn mic" data-act="mic" aria-pressed="false">${icon('mic')}<span>Nói</span></button>` : ''}<button class="btn" data-act="talk-show">Xem câu mẫu</button></div>
    ${V.canListen ? '<p class="fine">Khi bấm Nói, trình duyệt có thể gửi âm thanh tới dịch vụ nhận giọng của hãng. Đừng đọc tên hay thông tin bệnh nhân thật.</p>' : ''}`}</section>`;
}
const toTurn = () => $('#turn')?.previousElementSibling?.lastElementChild?.scrollIntoView({ block: 'start' });

// ---------- Họ từ ----------
const countPos = list => { const n = { n: 0, v: 0, adj: 0, adv: 0, x: 0 }; for (const f of list) for (const x of f.forms) n[C.posKey(x.pos)]++; return n; };
const legend = n => `<ul class="legend">${[['n', 'danh'], ['v', 'động'], ['adj', 'tính'], ['adv', 'trạng'], ['x', 'cụm từ']].filter(([k]) => k !== 'x' || n.x).map(([k, t]) => `<li class="p-${k}"><b>${n[k]}</b> ${t}</li>`).join('')}</ul>`;
function wordGrid(p) {
  const cells = p.list.flatMap(f => f.forms.map(x => `<i class="p-${C.posKey(x.pos)}${S.cards[f.id] ? ' on' : ''}"></i>`));
  return `<div class="grid" role="img" aria-label="Đã học ${p.got} trên ${p.total} từ">${cells.join('')}</div>${legend(countPos(p.list))}`;
}
const formRow = x => `<div class="form p-${C.posKey(x.pos)}"><div class="fw"><h3 lang="en">${esc(x.w)}</h3>${posTag(x.pos)}${sayBtn(x.w)}</div><p class="mean">${esc(x.vi)}</p>${x.ex ? `<div class="ex"><p lang="en">${mark(x.ex)}</p>${sayBtn(plain(x.ex), 'Nghe câu')}</div>` : ''}${x.exVi ? `<p class="vi">${esc(x.exVi)}</p>` : ''}${x.note ? `<p class="note">${esc(x.note)}</p>` : ''}</div>`;
const famCard = f => `<article class="family">${f.forms.map(formRow).join('')}</article>`;
function famList() {
  const { q, track, lv, n } = ses.find, k = fold(q.trim());
  const hit = fams.filter(f => (track === 'all' || (track === 'my' ? f.mine : f.track === track)) && (!lv || f.lv === lv) && (!k || f.forms.some(x => fold(x.w + ' ' + x.vi).includes(k))));
  if (k) hit.sort((a, b) => b.forms.some(x => fold(x.w).startsWith(k)) - a.forms.some(x => fold(x.w).startsWith(k)));
  if (!hit.length) return `<p class="empty">${track === 'my' && !q ? 'Bạn chưa thêm từ nào. Chạm vào từ khi đọc bài, hoặc nhờ trợ lý tạo họ từ.' : 'Không có họ từ nào khớp.'}</p>${q ? `<button class="btn" data-act="ai" data-prompt="${esc('Thêm họ từ: ' + q)}">${icon('plus')}Nhờ trợ lý thêm “${esc(q)}”</button>` : ''}`;
  return `<div class="list">${hit.slice(0, n).map(f => `<a class="row fam" href="#/word/${encodeURIComponent(f.id)}"><span><b lang="en">${f.forms.map(x => `<span class="p-${C.posKey(x.pos)}">${esc(x.w)}</span>`).join(' ')}</b><small>Bậc ${f.lv}. ${esc(f.forms[0].vi)}</small></span>${S.cards[f.id] ? `<em>${BOX[S.cards[f.id].box]}</em>` : ''}</a>`).join('')}</div>${hit.length > n ? `<button class="btn ghost" data-act="v-more">Hiện thêm ${Math.min(40, hit.length - n)} họ</button>` : ''}`;
}

// ---------- Phiên học ----------
const canHear = () => V.canSpeak && V.voices().length > 0;
const pickOne = a => a[Math.floor(Math.random() * a.length)];
function typeFor(f, x, typed) {
  const t = ['mean'];
  if (C.gapOf(x)) { if (f.forms.length > 1) t.push('form', 'form', 'form'); if (typed) t.push('type'); }
  if (canHear()) t.push('listen');
  return pickOne(t);
}
function startLearn(kind) {
  let steps = [], list = [];
  if (kind === 'new') {
    list = C.takeRound(plan().left);
    steps = [...list.map(f => ({ card: f })), ...C.shuffle(list.flatMap(f => f.forms.map(x => C.question(f, x, typeFor(f, x), fams))))];
  } else if (kind === 'due') {
    list = C.shuffle(dueFams()).slice(0, 40);
    steps = list.map(f => { const x = pickOne(f.forms); return C.question(f, x, typeFor(f, x, true), fams); });
  } else if (kind === 'mix') {
    const many = fams.filter(f => f.forms.length > 1 && f.forms.some(C.gapOf)), known = many.filter(f => S.cards[f.id]);
    list = C.shuffle(known.length >= 10 ? known : many.filter(f => Math.abs(f.lv - lvl()) <= 1)).slice(0, 10);
    steps = list.map(f => C.question(f, pickOne(f.forms.filter(C.gapOf)), 'form', fams));
  }
  if (!steps.length) return false;
  ses = { learn: kind, list, steps, i: 0, tries: {}, wrong: new Set(), before: kind === 'new' ? plan().got : 0 };
  setTimeout(enterStep, 250);
  return true;
}
const emptyLearn = kind => `${head('Học từ', '#/home')}<p class="empty">${kind === 'due' ? 'Chưa có họ từ nào đến hạn ôn.' : 'Phần từ mới hôm nay đã xong.'}</p><div class="btns"><a class="btn" href="#/home">Về Hôm nay</a></div>`;
function enterStep() { const s = ses?.learn && ses.steps[ses.i]; if (s && canHear()) { if (s.card) V.speak(s.card.forms.map(x => x.w)); else if (s.type === 'listen') V.speak(s.x.w); } }
function learnView() {
  const { steps, i, learn } = ses, s = steps[i];
  const bar = `<header class="lbar"><a class="back" href="#/home" aria-label="Thoát">${icon('close')}</a><progress max="${steps.length}" value="${i}" aria-label="Tiến độ lượt học"></progress><span>${i}/${steps.length}</span></header>`;
  if (!s) return doneView();
  if (s.card) {
    const n = steps.filter(x => x.card).length;
    return `${bar}<h1 class="vh" tabindex="-1">Họ từ ${esc(s.card.forms[0].w)}</h1><p class="sub">Họ từ ${i + 1}/${n} · ${esc(TRACKS[s.card.track]?.name || 'Tôi thêm')} · bậc ${s.card.lv}</p>${famCard(s.card)}
    <button class="link" data-act="know">Tôi đã thuộc cả họ này, đổi họ khác</button>
    <div class="dock"><button class="btn big" data-act="next" data-focus>${i + 1 < n ? 'Họ tiếp theo' : 'Vào phần kiểm tra'}</button></div>`;
  }
  const { x, f, type, pick } = s, done = pick !== undefined;
  const ask = { form: 'Chọn dạng đúng cho chỗ trống', mean: 'Từ này nghĩa là gì?', listen: 'Nghe rồi chọn nghĩa', type: 'Gõ từ còn thiếu' }[type];
  const gap = `<p class="stem" lang="en">${esc(x.ex).replace(/\*.+?\*/, done ? `<b class="hit p-${C.posKey(x.pos)}">${esc(C.gapOf(x))}</b>` : '<span class="blank">&nbsp;</span>')}</p><p class="vi">${esc(x.exVi)}</p>`;
  const top = type === 'form' || type === 'type' ? gap
    : type === 'mean' || done || s.shown ? `<div class="bigw p-${C.posKey(x.pos)}"><h2 lang="en">${esc(x.w)}</h2>${posTag(x.pos)}${sayBtn(x.w)}</div>`
    : `<button class="bigsay" data-act="say" data-text="${esc(x.w)}">${icon('say')}Nghe lại</button><button class="link" data-act="no-audio">Không nghe được, hiện chữ</button>`;
  const body = type === 'type'
    ? (done ? '' : `<form id="typef"><label class="field">${esc(x.vi)}<input id="typed" lang="en" autocomplete="off" autocapitalize="off" spellcheck="false" data-focus></label><div class="btns"><button class="btn">Kiểm tra</button><button type="button" class="btn ghost" data-act="give-up">Không nhớ</button></div></form>`)
    : `<div class="opts">${s.opts.map((o, j) => `<button data-act="answer" data-j="${j}" ${type === 'form' ? 'lang="en"' : ''} ${done ? 'disabled' : ''} class="${done ? (j === s.a ? 'right' : j === pick ? 'wrong' : '') : ''}"><kbd>${'ABCD'[j]}</kbd><span>${esc(o)}</span>${done && j === s.a ? '<em>Đáp án</em>' : done && j === pick ? '<em>Bạn chọn</em>' : ''}</button>`).join('')}</div>`;
  const fb = done ? `<section class="fb ${s.ok === 2 ? 'good' : 'bad'}"><p><b>${s.ok === 2 ? 'Đúng.' : s.ok === 1 ? 'Đúng họ từ, sai dạng.' : 'Chưa đúng.'}</b> ${type === 'form' || type === 'type' ? `Chỗ trống cần ${esc(posText(x.pos))}: ` : ''}<b lang="en">${esc(x.w)}</b> = ${esc(x.vi)}</p>${s.ok === 2 ? '' : `<ul>${f.forms.map(y => `<li><b lang="en" class="p-${C.posKey(y.pos)}">${esc(y.w)}</b> <small>${esc(posText(y.pos))}</small> ${esc(y.vi)}</li>`).join('')}</ul>`}</section>` : '';
  return `${bar}<h1 class="ask-h" tabindex="-1">${ask}</h1>${top}${body}${fb}${done ? `<div class="dock"><button class="btn big" data-act="next" data-focus>Tiếp</button></div>` : ''}`;
}
/** ok: 2 đúng, 1 đúng họ sai dạng, 0 sai. Chỉ lần trả lời đầu của mỗi câu được tính vào lịch ôn. */
function answer(ok) {
  const s = ses.steps[ses.i], id = s.f.id;
  s.ok = ok;
  if (!s.retry && ses.learn !== 'mix') {
    const got = (ses.tries[id] ??= []); got.push(ok);
    const total = ses.steps.filter(q => q.f?.id === id && !q.retry).length;
    if (got.length === total) {
      const isNew = !S.cards[id], rate = isNew ? C.rateFamily(got.map(g => g === 2)) : ok;
      S.cards[id] = C.schedule(S.cards[id], rate);
      if (isNew) track('new', s.f.forms.length); else track('rev');
      persist();
    }
  }
  if (ok < 2) { ses.wrong.add(s.x); ses.steps.push({ ...C.question(s.f, s.x, s.type, fams), retry: true }); }
  if (canHear()) V.speak(s.type === 'form' || s.type === 'type' ? plain(s.x.ex) : s.x.w);
  repaint(learnView());
  $('.fb')?.scrollIntoView({ block: 'nearest' });
}
function doneView() {
  const { learn, list, wrong } = ses, p = plan(), left = p.total - p.got, due = dueFams().length;
  const words = list.filter(f => S.cards[f.id]).flatMap(f => f.forms), bad = [...wrong];
  const title = learn === 'new' ? `Thêm ${p.got - ses.before} từ mới` : learn === 'due' ? `Đã ôn ${list.length} họ từ` : 'Xong lượt luyện dạng từ';
  return `${head(title, '#/home')}
  ${learn === 'new' ? `<section class="hero"><div class="count"><p><b>${p.got}</b><span>/${p.total} từ mới</span></p></div>${wordGrid(p)}</section>` : ''}
  ${bad.length ? `<h2>Từ cần xem lại</h2><article class="family">${bad.map(formRow).join('')}</article>` : `<p class="sub">Bạn trả lời đúng hết ngay lần đầu.</p>`}
  <div class="btns">${learn === 'mix' ? '<button class="btn" data-act="again" data-focus>Làm lượt nữa</button>' : left ? '<a class="btn" href="#/learn/new" data-act="again-new" data-focus>Học lượt tiếp</a>' : due ? `<a class="btn" href="#/learn/due" data-act="again-due" data-focus>Ôn ${due} họ từ</a>` : ''}<a class="btn ghost" href="#/home">Về Hôm nay</a></div>
  ${learn === 'new' && words.length ? `<button class="btn ghost" data-act="ai" data-prompt="${esc('Tạo tình huống dùng các từ: ' + words.map(x => x.w).slice(0, 12).join(', '))}">${icon('plus')}Tạo hội thoại từ các từ này</button>` : ''}`;
}
const restart = kind => { V.stop(); main.innerHTML = views.learn(kind); scrollTo(0, 0); };

// ---------- Đọc ----------
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function words(text) {
  const keys = Object.keys(ses.gloss).sort((a, b) => b.length - a.length);
  const wrap = s => s.replace(/[A-Za-z][A-Za-z'’-]*|&|<|>|"/g, w => /^[A-Za-z]/.test(w) ? `<span class="w${C.lookup(ix, w) ? ' g' : ''}">${esc(w)}</span>` : esc(w));
  if (!keys.length) return wrap(text);
  const re = new RegExp(`\\b(${keys.map(reEsc).join('|')})\\b`, 'gi');
  return text.split(re).map((s, i) => i % 2 ? `<span class="w g">${esc(s)}</span>` : wrap(s)).join('');
}
const passage = body => `<article class="passage" lang="en">${body.trim().split(/\n\s*\n/).map(p => `<div class="para">${sayBtn(p.replace(/\s*\n\s*/g, '. '), 'Nghe đoạn')}<p>${words(p).replace(/\n/g, '<br>')}</p></div>`).join('')}</article>`;
const lookupBox = () => `<form id="lookf" class="look"><label class="field">Tra một từ<input id="look" lang="en" autocomplete="off" autocapitalize="off" spellcheck="false"></label><button class="btn small">Tra</button></form>`;
function readView() {
  const { read: r, qs, pick, done } = ses;
  const right = qs.filter((q, i) => pick[i] === q.a).length;
  return `${head(`<span lang="en">${esc(r.title)}</span>`, '#/read')}
  <p class="sub">${tag(r.lv)} ${esc(r.kind)}${r.note ? ` · <b>${esc(r.note)}</b>` : ''}. Chạm vào từ để tra nghĩa.</p>
  ${passage(r.body)}
  <details class="gl"><summary>Từ trong bài (${Object.keys(ses.gloss).length})</summary><dl>${Object.entries(ses.gloss).map(([k, v]) => `<div><dt lang="en">${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>${lookupBox()}</details>
  <section class="qs" id="qs"><h2>Câu hỏi</h2>
  ${qs.some(q => q.tf) ? '<p class="sub">True: đúng với bài. False: trái với bài. Not given: bài không nói tới.</p>' : ''}
  ${qs.map((q, i) => `<fieldset><legend>${i + 1}. <span lang="en">${esc(q.q)}</span></legend>${q.o.map((o, j) => `<label class="opt ${done ? (j === q.a ? 'right' : pick[i] === j ? 'wrong' : '') : ''}"><input type="radio" name="q${i}" value="${j}" ${pick[i] === j ? 'checked' : ''} ${done ? 'disabled' : ''}><span lang="en">${esc(o)}</span>${done && j === q.a ? '<em>Đáp án</em>' : done && pick[i] === j ? '<em>Bạn chọn</em>' : ''}</label>`).join('')}${done ? `<p class="why">${esc(q.why)}</p>` : ''}</fieldset>`).join('')}
  ${done ? `<section class="finish"><h2>Đúng ${right}/${qs.length} câu</h2><p>${right === qs.length ? 'Bạn hiểu trọn bài.' : 'Đọc lại đoạn có câu sai rồi thử lần nữa.'}</p></section><div class="btns"><a class="btn" href="#/home">Về Hôm nay</a><button class="btn ghost" data-act="read-again">Làm lại</button></div>`
  : `<div class="btns"><button class="btn" data-act="read-check">Chấm bài</button></div>`}</section>`;
}
function docsView() {
  return `${head('Tài liệu của tôi', '#/practice')}
  <form id="docf" class="docf"><label class="field">Tên tài liệu<input id="dt" maxlength="120" placeholder="ví dụ: Sepsis guideline, phần mở đầu"></label>
  <label class="field">Dán đoạn tiếng Anh<textarea id="db" rows="7" lang="en" spellcheck="false"></textarea></label>
  <p class="fine">Lưu ngay trên máy này, không gửi đi đâu. Hãy bỏ tên và mã hồ sơ bệnh nhân trước khi dán.</p>
  <div class="btns"><button class="btn">Lưu và đọc</button><label class="btn ghost">Mở tệp .txt<input type="file" id="txt" accept=".txt,text/plain" class="vh"></label></div></form>
  <h2>Đã lưu</h2>${S.docs.length ? `<div class="list">${S.docs.map(d => `<a class="row" href="#/doc/${esc(d.id)}"><span><b>${esc(d.title)}</b><small>${d.body.trim().split(/\s+/).length} từ</small></span></a>`).join('')}</div>` : '<p class="empty">Chưa có tài liệu. Chép một đoạn abstract từ PubMed rồi dán vào ô trên.</p>'}`;
}
function docTerms(body) {
  const t = ' ' + C.norm(body) + ' ', out = new Set();
  for (const v of flat) if (v.w.includes(' ') && t.includes(' ' + C.norm(v.w) + ' ')) out.add(v.fam);
  for (const w of new Set(t.trim().split(' '))) { const v = C.lookup(ix, w); if (v && !v.fam.mine) out.add(v.fam); }
  return [...out].filter(f => f.track === 'med' || f.lv >= 3);
}

// ---------- Tra từ ----------
function openWord(raw, sentence = '') {
  const w = raw.trim().replace(/’/g, "'");
  if (!w) return;
  const k = C.norm(w), hit = C.lookup(ix, w), g = ses?.gloss?.[k];
  const vi = g || hit?.vi, mine = S.custom.some(c => c.w.toLowerCase() === w.toLowerCase());
  sheet.dataset.w = w; sheet.dataset.s = sentence;
  sheet.innerHTML = `<div class="sh"><h2 id="sheet-title" lang="en">${esc(w)}</h2>${sayBtn(w)}<button class="link" data-act="close">Đóng</button></div>
  ${vi ? `<p class="mean">${esc(vi)}</p>` : '<p>Ứng dụng chưa có nghĩa của từ này.</p>'}
  ${hit ? `<p lang="en">${mark(hit.ex)}</p>${hit.fam.forms.length > 1 ? `<ul class="forms">${hit.fam.forms.map(y => `<li><b lang="en" class="p-${C.posKey(y.pos)}">${esc(y.w)}</b> <small>${esc(posText(y.pos))}</small> ${esc(y.vi)}</li>`).join('')}</ul>` : ''}` : ''}
  ${mine ? '<p class="sub">Bạn đã thêm từ này.</p>' : hit ? (S.cards[hit.fam.id] ? '<p class="sub">Đã học, đang trong lịch ôn.</p>' : plan().list.includes(hit.fam) ? '<p class="sub">Có trong phần học hôm nay.</p>' : `<button class="btn" data-act="learn" data-id="${esc(hit.fam.id)}">Học họ từ này hôm nay</button>`)
  : `<form id="addf">${vi ? `<input id="addvi" type="hidden" value="${esc(vi)}">` : '<label class="field">Nghĩa tiếng Việt<input id="addvi" required maxlength="200"></label>'}<button class="btn">Thêm vào phần học hôm nay</button></form><button class="link" data-act="ai" data-prompt="${esc('Thêm họ từ: ' + w)}">Nhờ trợ lý tạo cả họ từ</button>`}
  <div class="net"><button class="btn ghost" data-act="define">Định nghĩa Anh–Anh</button><a class="btn ghost" target="_blank" rel="noopener noreferrer" href="https://translate.google.com/?sl=en&tl=vi&op=translate&text=${encodeURIComponent(w)}">Google Dịch</a></div>
  <p class="fine">Hai nút này cần mạng và gửi riêng từ “${esc(w)}” ra ngoài.</p><div id="def" aria-live="polite"></div>`;
  if (!sheet.open) sheet.showModal();
}
async function define() {
  const w = sheet.dataset.w, box = $('#def');
  box.textContent = 'Đang tra…';
  let html;
  try {
    const r = await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/' + encodeURIComponent(w.toLowerCase()), { signal: AbortSignal.timeout(8000) });
    if (r.status === 404) html = '<p>Từ điển không có mục này. Thử dạng gốc của từ.</p>';
    else {
      if (!r.ok) throw 0;
      const d = (await r.json())[0];
      html = `${d.phonetic ? `<p lang="en">${esc(d.phonetic)}</p>` : ''}${d.meanings.slice(0, 3).map(m => `<p lang="en"><i>${esc(m.partOfSpeech)}</i> ${esc(m.definitions[0].definition)}</p>`).join('')}<p class="fine">Nguồn: Free Dictionary API, dữ liệu Wiktionary.</p>`;
    }
  } catch { html = '<p>Không tra được. Kiểm tra kết nối mạng rồi bấm lại.</p>'; }
  if (sheet.open && sheet.dataset.w === w && box.isConnected) box.innerHTML = html;
}

// ---------- Trắc nghiệm ----------
const optList = (q, pick, act) => `<div class="opts">${q.o.map((o, j) => `<button data-act="${act}" data-j="${j}" ${pick !== null ? 'disabled' : ''} class="${pick !== null ? (j === q.a ? 'right' : j === pick ? 'wrong' : '') : ''}"><kbd>${'ABCD'[j]}</kbd><span lang="en">${esc(o)}</span>${pick !== null && j === q.a ? '<em>Đáp án</em>' : pick !== null && j === pick ? '<em>Bạn chọn</em>' : ''}</button>`).join('')}</div>`;
const stem = q => `<p class="stem" lang="en">${esc(q.q).replace('___', '<span class="blank">&nbsp;</span>')}</p>`;
function drillView() {
  const { items, i, pick, good } = ses, q = items[i];
  if (!items.length) return `${head('Sổ lỗi', '#/practice')}<p class="empty">Chưa có câu sai nào. Câu bạn làm sai ở phần Luyện sẽ được giữ ở đây để làm lại.</p>`;
  if (!q) return `${head('Kết quả', '#/practice')}<section class="finish"><h2>Đúng ${good}/${items.length} câu</h2><p>${good < items.length ? 'Câu sai đã vào Sổ lỗi.' : 'Không sai câu nào.'}</p></section><div class="btns"><button class="btn" data-act="drill-again" data-focus>Làm lượt nữa</button><a class="btn ghost" href="#/practice">Chọn phần khác</a></div>`;
  return `${head(ses.name, '#/practice', `<span class="count">${i + 1}/${items.length}</span>`)}<progress max="${items.length}" value="${i}"></progress>
  ${tag(q.lv)}${stem(q)}${optList(q, pick, 'drill-pick')}${pick !== null ? `<p class="why"><b>${pick === q.a ? 'Đúng.' : 'Chưa đúng.'}</b> ${esc(q.why)}</p><div class="btns"><button class="btn" data-act="drill-next" data-focus>Tiếp</button></div>` : ''}`;
}
function placeView() {
  const { items, i, res } = ses;
  if (res) return `${head('Bậc gợi ý', '#/home')}<section class="finish"><h2>Bậc ${res} · ${C.LEVELS[res - 1].name}</h2><p>${C.LEVELS[res - 1].ref}. Đây là ước lượng nhanh về từ vựng và ngữ pháp; bài chưa đo kỹ năng nghe và nói.</p></section><div class="btns"><button class="btn" data-act="level" data-n="${res}" data-home="1" data-focus>Bắt đầu ở bậc ${res}</button>${res > 1 ? `<button class="btn ghost" data-act="level" data-n="${res - 1}" data-home="1">Chọn bậc ${res - 1} cho nhẹ</button>` : ''}</div>`;
  const q = items[i];
  return `${head('Xếp bậc', '#/home', `<span class="count">Câu ${i + 1}</span>`)}<progress max="${items.length}" value="${i}"></progress><p class="sub">Không chắc thì bấm “Chưa biết”, đừng đoán.</p>${stem(q)}${optList(q, null, 'place-pick')}<button class="link" data-act="place-pick" data-j="-1">Chưa biết</button>`;
}

// ---------- Hành động ----------
const acts = {
  say: b => { if (!V.speak(b.dataset.text)) toast('Trình duyệt này không hỗ trợ đọc tiếng Anh.'); },
  big: b => {
    sheet.innerHTML = `<div class="bigtext"><p id="sheet-title" lang="en">${esc(b.dataset.text)}</p><p class="vi">${esc(b.dataset.vi)}</p><div class="btns">${V.canSpeak ? `<button class="btn" data-act="say" data-text="${esc(b.dataset.text)}">${icon('say')}Nghe</button>` : ''}<button class="btn ghost" data-act="close">Đóng</button></div></div>`;
    sheet.showModal();
  },
  close: () => sheet.close(),
  level: b => {
    const n = +b.dataset.n;
    S.settings.level = n; S.settings.placed = true; replan();
    toast(`Bạn đang học ở bậc ${n} · ${C.LEVELS[n - 1].name}.`);
    if (b.dataset.home) location.hash = '#/home'; else { const y = scrollY; route(); scrollTo(0, y); }
  },
  // hội thoại
  mic: b => {
    if (b.getAttribute('aria-pressed') === 'true') return V.finishListening();
    const box = $('#ans'), before = box.value.trim(), label = $('span', b);
    const off = () => { b.setAttribute('aria-pressed', 'false'); label.textContent = 'Nói'; };
    b.setAttribute('aria-pressed', 'true'); label.textContent = 'Đang nghe, bấm để dừng';
    try {
      V.listen({ onText: t => { box.value = (before ? before + ' ' : '') + t; }, onEnd: off, onError: e => { off(); if (e !== 'aborted') toast({ 'not-allowed': 'Chưa có quyền dùng micro. Mở quyền trong trình duyệt, hoặc gõ câu trả lời.', 'no-speech': 'Không nghe thấy tiếng. Bấm Nói rồi thử lại.', network: 'Nhận giọng nói cần mạng. Bạn có thể gõ câu trả lời.' }[e] || 'Không nhận được giọng nói. Bạn có thể gõ câu trả lời.'); } });
    } catch { off(); toast('Không mở được micro. Bạn có thể gõ câu trả lời.'); }
  },
  'talk-show': () => { ses.ans = $('#ans').value; ses.said[ses.i] = !!ses.ans.trim(); V.stopListening(); ses.shown = true; repaint(talkView()); toTurn(); },
  'talk-retry': () => { ses.shown = false; ses.ans = ''; repaint(talkView()); toTurn(); $('#ans').focus({ preventScroll: true }); },
  'talk-next': () => {
    const t = ses.talk; ses.i++; ses.shown = false; ses.ans = '';
    if (ses.i >= t.turns.length) { S.talks[t.id] = (S.talks[t.id] || 0) + 1; track('talk'); persist(); repaint(talkView()); return scrollTo(0, 0); }
    repaint(talkView()); toTurn(); V.speak(t.turns[ses.i].them);
  },
  'talk-again': () => { ses = { talk: ses.talk, i: 0, shown: false, ans: '', said: [] }; repaint(talkView()); scrollTo(0, 0); V.speak(ses.talk.turns[0].them); },
  'talk-play': () => V.speak(ses.talk.turns.flatMap(x => [x.them, x.say])),
  // học
  next: () => { V.stop(); ses.i++; repaint(learnView()); scrollTo(0, 0); enterStep(); },
  answer: b => { const s = ses.steps[ses.i]; s.pick = +b.dataset.j; answer(s.pick === s.a ? 2 : 0); },
  'give-up': () => { ses.steps[ses.i].pick = -1; answer(0); },
  'no-audio': () => { ses.steps[ses.i].shown = true; repaint(learnView()); },
  know: () => {
    const f = ses.steps[ses.i].card;
    S.cards[f.id] = { box: 4, seen: 1, lapses: 0, last: C.dayKey(), due: C.addDays(C.dayKey(), 14) };
    const goal = plan().total; S.plan.ids = fill(S.plan.ids.filter(i => i !== f.id), goal); persist();
    const next = plan().left.find(g => !ses.list.includes(g));
    ses.list = ses.list.filter(g => g !== f); ses.steps = ses.steps.filter(s => s.card !== f && s.f !== f);
    if (next) { ses.list.push(next); ses.steps.splice(ses.i, 0, { card: next }); ses.steps.push(...C.shuffle(next.forms.map(x => C.question(next, x, typeFor(next, x), fams)))); }
    toast(`Đã xếp “${f.forms[0].w}” vào nhóm nhớ lâu, 14 ngày nữa hỏi lại.`); repaint(learnView()); scrollTo(0, 0); enterStep();
  },
  again: () => restart(ses.learn), 'again-new': () => { if (location.hash === '#/learn/new') restart('new'); }, 'again-due': () => { if (location.hash === '#/learn/due') restart('due'); },
  more: () => { const p = plan(), n = S.plan.ids.length; S.plan.ids = fill(S.plan.ids, p.total + 10); persist(); if (S.plan.ids.length > n) location.hash = '#/learn/new'; else toast('Đã hết từ mới trong các chủ đề đang chọn. Hãy nhờ trợ lý tạo thêm.'); },
  'v-track': b => { ses.find.track = b.dataset.k; ses.find.n = 40; press(b); $('#vlist').innerHTML = famList(); },
  'v-lv': b => { ses.find.lv = +b.dataset.k; ses.find.n = 40; press(b); $('#vlist').innerHTML = famList(); },
  'v-more': () => { ses.find.n += 40; $('#vlist').innerHTML = famList(); },
  'del-word': b => { const id = b.dataset.id; if (!confirm('Xóa họ từ này và tiến độ của nó?')) return; S.custom = S.custom.filter(c => c.id !== id); S.families = S.families.filter(f => f.id !== id); delete S.cards[id]; if (S.plan) S.plan.ids = S.plan.ids.filter(i => i !== id); rebuild(); persist(); location.hash = '#/vocab/my'; toast('Đã xóa họ từ.'); },
  learn: b => { addToPlan([b.dataset.id]); if (sheet.open) sheet.close(); else route(); toast('Đã thêm vào phần học hôm nay.'); },
  ai: b => { if (sheet.open) sheet.close(); assistant.toggle(b.dataset.prompt); },
  'ai-setup': () => assistant.setup(),
  define,
  // đọc
  'read-check': () => {
    const n = ses.qs.length, got = Object.keys(ses.pick).length;
    if (got < n) { toast(`Còn ${n - got} câu chưa chọn.`); return $$q()[ses.qs.findIndex((_, i) => !(i in ses.pick))].scrollIntoView({ block: 'center' }); }
    ses.done = true;
    const score = ses.qs.filter((q, i) => ses.pick[i] === q.a).length / n;
    S.reads[ses.read.id] = Math.max(S.reads[ses.read.id] || 0, score); track('read'); persist();
    repaint(readView()); $('#qs').scrollIntoView();
  },
  'read-again': () => { ses.pick = {}; ses.done = false; repaint(readView()); scrollTo(0, 0); },
  'doc-learn': () => { const n = addToPlan(docTerms(ses.doc.body).map(f => f.id)); repaint(views.doc(ses.doc.id)); toast(`Đã thêm ${n} họ từ vào phần học hôm nay.`); },
  'del-doc': b => { if (!confirm('Xóa tài liệu này khỏi máy? Không khôi phục được.')) return; S.docs = S.docs.filter(d => d.id !== b.dataset.id); persist(); location.hash = '#/read/docs'; },
  // luyện
  'drill-pick': b => {
    const q = ses.items[ses.i]; ses.pick = +b.dataset.j;
    const ok = ses.pick === q.a;
    if (ok) { ses.good++; S.drills[q.id] = true; S.errors = S.errors.filter(e => e !== q.id); }
    else { delete S.drills[q.id]; if (!S.errors.includes(q.id)) S.errors.push(q.id); }
    track('drill'); persist(); repaint(drillView());
  },
  'drill-next': () => { ses.i++; ses.pick = null; repaint(drillView()); scrollTo(0, 0); },
  'drill-again': () => repaint(views.drill(ses.drill)),
  'place-pick': b => {
    const q = ses.items[ses.i]; ses.ok.push(+b.dataset.j === q.a); ses.i++;
    if (ses.i % 3 === 0) { const got = ses.ok.slice(-3).filter(Boolean).length; if (got < 2 || ses.i === ses.items.length) ses.res = C.placementLevel(ses.items, ses.ok); }
    repaint(placeView()); scrollTo(0, 0);
  },
  // tiến bộ
  export: () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: `bac-thang-${C.dayKey()}.json` });
    a.click(); setTimeout(() => URL.revokeObjectURL(url), 5000);
  },
  reset: () => { if (confirm('Xóa toàn bộ tiến độ, từ đã lưu và tài liệu trên máy này? Không khôi phục được nếu chưa sao lưu.')) { reset(); rebuild(); applyTheme(); if (location.hash === '#/home') route(); else location.hash = '#/home'; } },
  reload: () => location.reload(),
};
const $$q = () => document.querySelectorAll('.qs fieldset');
const press = b => b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));

document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (b) return (acts[b.dataset.act] || assistant.acts[b.dataset.act])?.(b);
  const w = e.target.closest('.w');
  if (w) {
    const p = w.closest('p').innerText.replace(/\s+/g, ' ');
    const s = (p.match(/[^.!?]+[.!?]*/g) || [p]).find(x => x.includes(w.textContent)) || '';
    return openWord(w.textContent, s.trim().slice(0, 300));
  }
  if (e.target === sheet) sheet.close();
});
document.addEventListener('submit', e => {
  e.preventDefault();
  const id = e.target.id;
  if (id === 'typef') {
    const s = ses.steps[ses.i], a = C.norm($('#typed').value);
    if (!a) return toast('Gõ một từ, hoặc bấm “Không nhớ”.');
    s.pick = a; answer(a === C.norm(s.x.w) ? 2 : s.f.forms.some(y => C.norm(y.w) === a) || C.lookup(ix, a)?.fam === s.f ? 1 : 0);
  } else if (id === 'chatf') assistant.submit();
  else if (id === 'keyf') assistant.saveKey();
  else if (id === 'pastef') assistant.paste();
  else if (id === 'lookf') openWord($('#look').value);
  else if (id === 'addf') {
    const w = sheet.dataset.w, vi = $('#addvi').value.trim(), s = sheet.dataset.s.replace(/\*/g, '');
    if (!vi) return;
    const c = { id: 'my:' + Date.now().toString(36), deck: 'my', lv: lvl(), w, pos: '', vi, ex: s.includes(w) ? s.replace(w, `*${w}*`) : '', exVi: '', note: '' };
    S.custom.push(c); rebuild(); addToPlan([c.id]); sheet.close(); toast('Đã thêm vào phần học hôm nay.');
  } else if (id === 'docf') {
    const body = $('#db').value.trim();
    if (!body) return toast('Dán một đoạn tiếng Anh trước khi lưu.');
    if (body.length > 300000) return toast('Đoạn quá dài. Hãy chia thành từng phần dưới 300.000 ký tự.');
    const d = { id: Date.now().toString(36), title: $('#dt').value.trim() || body.slice(0, 50) + '…', body };
    S.docs.unshift(d);
    if (!save()) { S.docs.shift(); return toast('Bộ nhớ trình duyệt đã đầy. Xóa bớt tài liệu cũ rồi lưu lại.'); }
    location.hash = '#/doc/' + d.id;
  }
});
document.addEventListener('input', e => { if (e.target.id === 'pq') $('#plist').innerHTML = phraseList(e.target.value); else if (e.target.id === 'vq') { ses.find.q = e.target.value; ses.find.n = 40; $('#vlist').innerHTML = famList(); } });
document.addEventListener('change', async e => {
  const t = e.target;
  if (t.form?.id === 'settings') {
    if (t.name === 'track') {
      const on = [...document.querySelectorAll('#settings [name=track]:checked')].map(x => x.value);
      if (!on.length) { t.checked = true; return toast('Cần giữ ít nhất một chủ đề.'); }
      S.settings.tracks = on;
    } else S.settings[t.name] = ['goal', 'rate'].includes(t.name) ? +t.value : t.value;
    if (['track', 'goal'].includes(t.name)) replan();
    persist(); applyTheme();
    if (['rate', 'voice'].includes(t.name)) V.speak('Hello, how is your child feeling today?');
  } else if (assistant.change(t)) return;
  else if (t.closest('.qs') && t.type === 'radio') ses.pick[+t.name.slice(1)] = +t.value;
  else if (t.id === 'txt' && t.files[0]) { const f = t.files[0]; if (f.size > 1e6) return toast('Tệp quá lớn. Chọn tệp dưới 1 MB.'); $('#db').value = await f.text(); $('#dt').value ||= f.name.replace(/\.txt$/i, ''); }
  else if (t.id === 'import' && t.files[0]) {
    let o; try { o = JSON.parse(await t.files[0].text()); } catch {}
    t.value = '';
    if (!C.validBackup(o)) return toast('Tệp này không phải bản sao lưu của Bậc Thang.');
    if (!confirm('Thay toàn bộ tiến độ trên máy này bằng bản sao lưu?')) return;
    if (!restore(o)) return toast('Không ghi được bản sao lưu: bộ nhớ trình duyệt đầy.');
    rebuild(); applyTheme(); route(); toast('Đã mở bản sao lưu.');
  }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !sheet.open && assistant.isOpen()) return assistant.close();
  if (e.ctrlKey || e.metaKey || e.altKey || sheet.open || e.target.closest('input, textarea, select, #ai')) return;
  const j = 'abcd1234'.indexOf(e.key.toLowerCase());
  if (j >= 0 && e.key.length === 1) $(`.opts button[data-j="${j % 4}"]:not(:disabled)`)?.click();
});
let toldVoice = false; // máy thiếu giọng thì báo một lần, đừng nhắc ở mỗi câu
document.addEventListener('speech-error', () => { if (toldVoice) return; toldVoice = true; toast('Không đọc được. Kiểm tra giọng tiếng Anh trong cài đặt của máy.'); });

// ---------- Trợ lý ----------
const page = { home: '#/home', learn_new: '#/learn/new', review: '#/learn/due', vocabulary: '#/vocab', practice: '#/practice', talks: '#/talk', phrases: '#/phrases', readings: '#/read', my_documents: '#/read/docs', progress: '#/me' };
const keep = (list, x) => { list.unshift(x); if (!save()) { list.shift(); throw new AI.BadInput('Bộ nhớ trình duyệt đã đầy nên chưa lưu được.'); } };
const refresh = () => { if (['home', 'vocab', 'practice', 'talk', 'read', 'me'].includes(document.body.dataset.page) && location.hash.split('/').length < 3) route(); };
/** Chạy một công cụ của trợ lý. link được hiện thành nút mở trong khung chat. */
function runTool(name, input, link) {
  switch (name) {
    case 'add_word_families': {
      const added = [], known = [];
      for (const f of AI.toFamilies(input)) { const old = flat.find(x => x.w.toLowerCase() === f.forms[0].w.toLowerCase())?.fam; (old ? known : added).push(old || f); }
      if (added.length) { S.families.unshift(...added); if (!save()) { S.families.splice(0, added.length); throw new AI.BadInput('Bộ nhớ trình duyệt đã đầy nên chưa lưu được.'); } rebuild(); }
      const today = input.add_to_today ? addToPlan([...added, ...known].map(f => f.id)) : 0;
      if (added.length || today) link(today ? '#/learn/new' : '#/vocab/my', today ? `Học ngay ${today} họ từ` : `Xem ${added.length} họ từ mới`);
      refresh();
      return { added: added.map(f => f.forms.map(x => x.w)), already_in_app: known.map(f => f.forms.map(x => x.w)), added_to_today: today };
    }
    case 'create_scenario': { const t = AI.toTalk(input); keep(S.aiTalks, t); link('#/talk/' + t.id, 'Luyện: ' + t.title); refresh(); return { saved: true, turns: t.turns.length }; }
    case 'create_reading': { const r = AI.toRead(input); keep(S.aiReads, r); link('#/read/' + r.id, 'Đọc: ' + r.title); refresh(); return { saved: true, questions: r.q.length }; }
    case 'create_quiz': { const z = AI.toQuiz(input); keep(S.quizzes, z); link('#/drill/' + z.id, 'Làm: ' + z.title); refresh(); return { saved: true, questions: z.items.length }; }
    case 'get_progress': {
      const p = plan(), learned = fams.filter(f => S.cards[f.id]), word = f => f.forms.map(x => x.w).join('/');
      return { level: lvl(), daily_words: S.settings.goal, tracks: S.settings.tracks, today: { learned: p.got, total: p.total, families: p.list.map(f => (S.cards[f.id] ? '[đã học] ' : '') + word(f)) }, words_learned: C.countWords(learned), review_due: dueFams().length, streak_days: C.streak(S.log),
        often_forgotten: learned.filter(f => S.cards[f.id].lapses || S.cards[f.id].box === 0).sort((a, b) => S.cards[b.id].lapses - S.cards[a.id].lapses).slice(0, 25).map(word), quiz_errors: S.errors.map(findDrill).filter(Boolean).slice(-15).map(q => q.q.replace('___', `[${findDrill(q.id).o[0]}]`)) };
    }
    case 'search_words': { const k = fold(String(input.query || '').trim()); return k ? fams.filter(f => f.forms.some(x => fold(x.w + ' ' + x.vi).includes(k))).slice(0, 15).map(f => ({ level: f.lv, track: f.track, learned: !!S.cards[f.id], forms: f.forms.map(x => `${x.w} (${x.pos}) ${x.vi}`) })) : []; }
    case 'open_page': if (!page[input.page]) throw new AI.BadInput('Không có trang này.'); location.hash = page[input.page]; assistant.tuck(); return { opened: input.page };
    case 'change_setting': {
      const v = String(input.value).trim(), n = Number(v), bad = () => { throw new AI.BadInput('Giá trị không hợp lệ.'); };
      if (input.setting === 'level') { if (![1, 2, 3, 4, 5, 6].includes(n)) bad(); S.settings.level = n; S.settings.placed = true; replan(); }
      else if (input.setting === 'daily_words') { if (![20, 30, 40, 50, 60].includes(n)) bad(); S.settings.goal = n; replan(); }
      else if (input.setting === 'tracks') { const t = [...new Set(v.split(',').map(x => x.trim()))]; if (!t.every(x => TRACKS[x])) bad(); S.settings.tracks = t; replan(); }
      else if (input.setting === 'theme') { if (!['auto', 'light', 'dark'].includes(v)) bad(); S.settings.theme = v; applyTheme(); }
      else if (input.setting === 'speech_rate') { if (![.6, .75, .9, 1, 1.15].includes(n)) bad(); S.settings.rate = n; }
      else bad();
      persist(); refresh(); return { changed: input.setting, value: v };
    }
    default: throw new AI.BadInput('Không có công cụ này.');
  }
}
const assistant = initAssistant({ esc, icon, spark, sayBtn, toast, runTool, level: lvl });

function applyTheme() {
  const t = S.settings.theme;
  if (t === 'auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = t;
}
applyTheme();
addEventListener('hashchange', route);
route();
if (!storageOk) toast('Trình duyệt đang chặn lưu dữ liệu, tiến độ sẽ mất khi đóng trang. Hãy tắt chế độ ẩn danh.');
if (V.canSpeak) speechSynthesis.onvoiceschanged = () => { if (document.body.dataset.page === 'me' && !main.contains(document.activeElement?.closest('select'))) { const y = scrollY; main.innerHTML = views.me(); scrollTo(0, y); } };
navigator.storage?.persist?.();

if ('serviceWorker' in navigator && isSecureContext) {
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had) toast('Có bản mới.', '<button data-act="reload">Tải lại</button>'); });
}
