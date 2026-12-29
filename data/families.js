// Gộp họ từ mới với 210 từ của bản đầu. Từ cũ nằm trong một họ thì giữ ghi chú và chuyển tiến độ qua ALIAS.
import A from './families-a.js';
import B from './families-b.js';
import C from './families-c.js';
import { VOCAB } from './vocab.js';

export const TRACKS = {
  med: { name: 'Y khoa', desc: 'Bệnh nhân, hồi sức, y văn' },
  daily: { name: 'Hằng ngày', desc: 'Trò chuyện, cảm xúc, đi lại' },
  toeic: { name: 'TOEIC', desc: 'Công việc, hợp đồng, nhân sự' },
  ielts: { name: 'IELTS', desc: 'Học thuật, xã hội, môi trường' },
};
const deckTrack = { symptom: 'med', picu: 'med', paper: 'med', daily: 'daily', toeic: 'toeic', ielts: 'ielts' };

export const FAMILIES = [];
for (const line of (A + B + C).split('\n').map(l => l.trim()).filter(Boolean)) {
  if (line[0] === '#') { const [, lv, track] = line.split(/\s+/); FAMILIES.push({ id: '', lv: +lv, track, forms: [] }); continue; }
  const f = FAMILIES.at(-1), [w, pos, vi, ex, exVi] = line.split('|');
  f.id ||= 'f:' + w.replace(/\s+/g, '-');
  f.forms.push({ w, pos, vi, ex, exVi, note: '' });
}
const where = new Map(FAMILIES.flatMap(f => f.forms.map(x => [x.w.toLowerCase(), [f, x]])));
export const ALIAS = {};
for (const v of VOCAB) {
  const hit = where.get(v.w.toLowerCase());
  if (hit) { ALIAS[v.id] = hit[0].id; hit[1].note = v.note; }
  else FAMILIES.push({ id: v.id, lv: v.lv, track: deckTrack[v.deck], deck: v.deck, forms: [{ w: v.w, pos: v.pos, vi: v.vi, ex: v.ex, exVi: v.exVi, note: v.note }] });
}
