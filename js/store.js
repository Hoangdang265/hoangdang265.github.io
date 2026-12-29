import { dayKey, validBackup } from './core.js';
import { ALIAS } from '../data/families.js';
const KEY = 'medenglish.v1';
const fresh = () => ({
  v: 1,
  settings: { level: 1, placed: false, goal: 40, tracks: ['med', 'daily', 'toeic', 'ielts'], rate: 0.9, voice: '', theme: 'auto' },
  cards: {}, log: {}, talks: {}, reads: {}, drills: {}, errors: [], custom: [], docs: [],
  plan: null, families: [], aiTalks: [], aiReads: [], quizzes: [],
});
/** Nhận dữ liệu bản đầu: đưa chỉ tiêu lên 40 từ, chuyển tiến độ của từ đơn sang họ từ chứa nó. */
function upgrade(o) {
  const n = { ...fresh(), ...o, settings: { ...fresh().settings, ...o.settings } };
  if (!o.settings.tracks) n.settings.goal = 40;
  n.cards = { ...n.cards };
  for (const [old, id] of Object.entries(ALIAS)) if (n.cards[old]) { const c = n.cards[old]; delete n.cards[old]; if (!n.cards[id] || n.cards[id].box > c.box) n.cards[id] = c; }
  return n;
}
export let storageOk = true;
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return fresh();
    const o = JSON.parse(raw);
    if (validBackup(o)) return upgrade(o);
    localStorage.setItem(KEY + '.hong', raw); // giữ bản hỏng để cứu, không xóa
  } catch { storageOk = false; }
  return fresh();
}
export let S = load();
export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); storageOk = true; return true; }
  catch { storageOk = false; return false; }
}
export function track(kind, n = 1) {
  const d = (S.log[dayKey()] ??= {});
  d[kind] = (d[kind] || 0) + n;
}
export const today = () => S.log[dayKey()] || {};
export function restore(o) {
  if (!validBackup(o)) return false;
  const before = S;
  S = upgrade(o);
  if (save()) return true;
  S = before; return false;
}
export function reset() { S = fresh(); return save(); }
