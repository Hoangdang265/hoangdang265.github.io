// Gộp họ từ, cụm từ, phrasal verb, linking verb với 210 từ của bản đầu.
// Từ cũ đã nằm trong một mục mới thì giữ ghi chú và chuyển tiến độ qua ALIAS.
import A from './families-a.js';
import B from './families-b.js';
import C from './families-c.js';
import PHRASAL from './phrasal.js';
import { PHRASE, LINKING } from './chunks.js';
import { VOCAB } from './vocab.js';
import LINKS from './links.js';

export const KINDS = {
  word: { name: 'Từ', desc: 'Danh, động, tính, trạng từ theo họ' },
  phrase: { name: 'Cụm từ', desc: 'Câu nói sẵn cho đời sống và phòng khám', pos: 'phr', pre: 'ph:' },
  phrasal: { name: 'Phrasal verb', desc: 'Động từ đi với giới từ, trạng từ', pos: 'phr v', pre: 'pv:' },
  linking: { name: 'Linking verb', desc: 'feel, look, get, stay… đi với tính từ', pos: 'linking', pre: 'lk:' },
};
export const TRACKS = {
  med: { name: 'Y khoa', desc: 'Bệnh nhân, hồi sức, y văn' },
  daily: { name: 'Hằng ngày', desc: 'Trò chuyện, cảm xúc, đi lại' },
  toeic: { name: 'TOEIC', desc: 'Công việc, hợp đồng, nhân sự' },
  ielts: { name: 'IELTS', desc: 'Học thuật, xã hội, môi trường' },
};
const deckTrack = { symptom: 'med', picu: 'med', paper: 'med', daily: 'daily', toeic: 'toeic', ielts: 'ielts' };
const lines = s => s.split('\n').map(l => l.trim()).filter(Boolean);

export const FAMILIES = [];
for (const line of lines(A + B + C)) {
  if (line[0] === '#') { const [, lv, track] = line.split(/\s+/); FAMILIES.push({ id: '', lv: +lv, track, forms: [] }); continue; }
  const f = FAMILIES.at(-1), [w, pos, vi, ex, exVi] = line.split('|');
  f.id ||= 'f:' + w.replace(/\s+/g, '-');
  f.forms.push({ w, pos, vi, ex, exVi, note: '' });
}
/** Các bộ theo chủ đề của ba loại mới. */
export const TOPICS = [];
for (const [kind, text] of [['phrase', PHRASE], ['phrasal', PHRASAL], ['linking', LINKING]]) for (const line of lines(text)) {
  if (line.startsWith('## ')) { TOPICS.push({ id: `${kind}-${TOPICS.filter(t => t.kind === kind).length + 1}`, kind, name: line.slice(3) }); continue; }
  const [lv, w, vi, ex, exVi, ex2, exVi2, note = ''] = line.split('|');
  FAMILIES.push({ id: KINDS[kind].pre + w.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, ''), lv: +lv, kind, track: kind, topic: TOPICS.at(-1).id, forms: [{ w, pos: KINDS[kind].pos, vi, ex, exVi, ex2, exVi2, note }] });
}
const where = new Map(FAMILIES.flatMap(f => f.forms.map(x => [x.w.toLowerCase(), [f, x]])));
export const ALIAS = {};
for (const v of VOCAB) {
  const hit = where.get(v.w.toLowerCase());
  if (hit) { ALIAS[v.id] = hit[0].id; hit[1].note ||= v.note; }
  else { const x = { w: v.w, pos: v.pos, vi: v.vi, ex: v.ex, exVi: v.exVi, note: v.note }, f = { id: v.id, lv: v.lv, track: deckTrack[v.deck], deck: v.deck, forms: [x] }; FAMILIES.push(f); where.set(v.w.toLowerCase(), [f, x]); }
}
/** Gắn đồng nghĩa, trái nghĩa, từ liên quan vào mục có từ đầu dòng. */
export const UNLINKED = [];
for (const line of lines(LINKS)) {
  const [key, ...cols] = line.split('|'), hit = where.get(key.toLowerCase());
  const [syn, ant, rel] = [0, 1, 2].map(i => (cols[i] || '').split(',').filter(Boolean).map(t => { const [w, vi] = t.split('='); return { w, vi }; }));
  if (hit) hit[1].links = { syn, ant, rel }; else UNLINKED.push(key);
}
