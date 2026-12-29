import { S } from './store.js';
const synth = window.speechSynthesis;
export const canSpeak = !!synth && 'SpeechSynthesisUtterance' in window;
export const voices = () => canSpeak ? synth.getVoices().filter(v => /^en[-_]/i.test(v.lang)) : [];
let run = 0;
export function stop() { run++; if (canSpeak) synth.cancel(); }
/** Đọc từng câu một: một số máy tự ngắt khi đoạn quá dài. */
export function speak(text, { rate, onend } = {}) {
  if (!canSpeak) return false;
  stop();
  const me = run;
  const parts = (Array.isArray(text) ? text : [text]).flatMap(t => t.match(/[^.!?\n]+(?:[.!?]+(?=\s|$)|[.!?]+\S*|\n|$)/g) || [t]).map(s => s.trim()).filter(Boolean);
  const all = voices();
  const v = all.find(x => x.voiceURI === S.settings.voice) || all.find(x => /en[-_]US/i.test(x.lang)) || all[0];
  const next = () => {
    if (me !== run) return;
    const p = parts.shift();
    if (!p) return onend?.();
    const u = new SpeechSynthesisUtterance(p);
    u.lang = v?.lang || 'en-US'; if (v) u.voice = v;
    u.rate = rate || S.settings.rate;
    u.onend = next;
    u.onerror = e => { if (me === run && !['canceled', 'interrupted'].includes(e.error)) document.dispatchEvent(new CustomEvent('speech-error')); };
    synth.speak(u);
  };
  next();
  return true;
}
const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
export const canListen = !!Rec && window.isSecureContext;
let rec;
export function listen({ onText, onEnd, onError }) {
  stop(); stopListening();
  const r = rec = new Rec();
  r.lang = 'en-US'; r.interimResults = true; r.continuous = false;
  r.onresult = e => { if (rec === r) onText([...e.results].map(x => x[0].transcript).join(' ')); };
  r.onerror = e => { if (rec === r) onError(e.error); };
  r.onend = () => { if (rec === r) { rec = null; onEnd(); } };
  r.start();
}
export function stopListening() { const r = rec; rec = null; try { r?.abort(); } catch {} }
export function finishListening() { try { rec?.stop(); } catch {} }
