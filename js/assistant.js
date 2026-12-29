// Khung trợ lý: nút tròn góc dưới phải, khung chat, nơi nhập khóa và đường dùng chatbot ngoài.
import * as AI from './ai.js';
import * as V from './speech.js';

const KEY = 'medenglish.aikey', MODEL = 'medenglish.aimodel';
const read = k => { try { return localStorage.getItem(k) || ''; } catch { return ''; } };
const write = (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); return true; } catch { return false; } };
const IDEAS = [
  ['Tình huống', 'Tạo tình huống: mẹ bé lo lắng vì con vừa co giật do sốt'],
  ['Nhập vai', 'Đóng vai một phụ huynh khó tính đang chờ khám và nói chuyện với tôi bằng tiếng Anh'],
  ['Phrasal verb', 'Thêm 6 phrasal verb hay dùng khi dặn dò cha mẹ trước khi ra viện'],
  ['Cụm từ', 'Thêm 6 cụm từ để trò chuyện xã giao với đồng nghiệp nước ngoài'],
    ['Bài tập', 'Soạn 8 câu TOEIC Part 5 từ những từ tôi hay quên'],
  ['Sửa câu', 'Sửa giúp tôi câu này: '],
];
const STEP = { add_word_families: 'Đang thêm từ và cụm', create_scenario: 'Đang lưu tình huống', create_reading: 'Đang lưu bài đọc', create_quiz: 'Đang lưu bài tập', get_progress: 'Đang xem tiến độ của bạn', search_words: 'Đang tìm trong kho từ', open_page: 'Đang mở trang', change_setting: 'Đang đổi cài đặt' };

/** Khóa và mẫu máy đang chọn, cho phần dịch từ khi đọc. */
export const aiCreds = () => ({ key: read(KEY), model: AI.MODELS[read(MODEL)] ? read(MODEL) : AI.DEFAULT_MODEL });
export function initAssistant({ esc, icon, spark, sayBtn, toast, runTool, level }) {
  const box = document.querySelector('#ai'), fab = document.querySelector('#fab'), $ = q => box.querySelector(q);
  fab.innerHTML = spark;
  let view = 'chat', log = [], messages = [], busy = null, draft = '', retry = false, step = '', kind = 'words', prompt = '';
  const key = () => read(KEY), model = () => AI.MODELS[read(MODEL)] ? read(MODEL) : AI.DEFAULT_MODEL;

  const inline = s => esc(s).replace(/`([^`\n]+)`/g, (_, t) => `<span class="en" lang="en">${t}</span>${sayBtn(t.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\*/g, ''))}`).replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>');
  function rich(text) {
    let html = '', open = false;
    for (const l of text.split('\n')) {
      const li = l.match(/^\s*[-•] (.*)/);
      if (open && !li) { html += '</ul>'; open = false; }
      if (li) { if (!open) { html += '<ul>'; open = true; } html += `<li>${inline(li[1])}</li>`; } else if (l.trim()) html += `<p>${inline(l.replace(/^#+ /, ''))}</p>`;
    }
    return html + (open ? '</ul>' : '');
  }
  const item = m => m.me ? `<div class="msg me"><p>${esc(m.me)}</p></div>` : m.link ? `<a class="made" href="${esc(m.link)}" data-act="ai-tuck">${icon('check')}<span>${esc(m.label)}</span>${icon('next')}</a>` : m.err ? `<p class="msg err">${esc(m.err)}</p>` : `<div class="msg">${rich(m.text)}</div>`;

  const bar = (title, back) => `<header>${back ? `<button class="back" data-act="ai-chat" aria-label="Về khung chat">${icon('back')}</button>` : spark}<h2 tabindex="-1">${title}</h2>${back ? '' : `${log.length ? `<button class="tool" data-act="ai-new" aria-label="Cuộc trò chuyện mới">${icon('plus')}</button>` : ''}<button class="tool" data-act="ai-setup" aria-label="Khóa API và mô hình">${icon('gear')}</button>`}<button class="tool" data-act="ai-close" aria-label="Đóng trợ lý">${icon('close')}</button></header>`;
  const ideas = () => `<div class="ideas">${IDEAS.map(([k, p]) => `<button data-act="ai-idea" data-prompt="${esc(p)}"><b>${k}</b><span>${esc(p)}</span></button>`).join('')}</div>`;
  const external = () => `<form id="pastef" class="ext"><p>Dùng Claude, ChatGPT hoặc Gemini bản miễn phí: chép lời nhắc, dán sang đó, rồi dán câu trả lời về đây.</p>
    <div class="chips" role="group" aria-label="Loại nội dung">${Object.entries(AI.KINDS).map(([k, n]) => `<button type="button" data-act="ai-kind" data-k="${k}" aria-pressed="${kind === k}">${n}</button>`).join('')}</div>
    <label class="field">Chủ đề<input id="extq" maxlength="300" value="${esc(prompt)}" placeholder="ví dụ: báo tin xấu cho gia đình"></label>
    <button type="button" class="btn ghost" data-act="ai-copy">Chép lời nhắc</button>
    <label class="field">Dán câu trả lời<textarea id="exta" rows="4" spellcheck="false"></textarea></label><button class="btn">Đưa vào ứng dụng</button><div id="extout"></div></form>`;
  const setupView = () => `${bar('Khóa API và mô hình', true)}<div class="body">
    <form id="keyf"><p>Trợ lý chạy bằng Claude qua khóa API của riêng bạn. Mỗi lần nhắn tính tiền theo lượng chữ, trả thẳng cho Anthropic.</p>
    <ol><li>Mở <a href="https://platform.claude.com/settings/keys" target="_blank" rel="noopener noreferrer">Claude Console</a>, tạo một khóa riêng cho ứng dụng này.</li><li>Đặt hạn mức chi tiêu thấp trong Console.</li><li>Dán khóa vào ô dưới.</li></ol>
    <label class="field">Khóa API<input id="key" type="password" autocomplete="off" spellcheck="false" placeholder="${key() ? 'Đã lưu. Dán khóa khác để thay' : 'sk-ant-…'}"></label>
    <p class="fine">Khóa lưu trên trình duyệt này, chỉ gửi tới api.anthropic.com và không nằm trong bản sao lưu. Đừng nhập trên máy dùng chung.</p>
    <div class="btns"><button class="btn">Kiểm tra và lưu</button>${key() ? '<button type="button" class="btn ghost danger" data-act="ai-forget">Xóa khóa</button>' : ''}</div></form>
    <fieldset class="field models"><legend>Mô hình</legend>${Object.entries(AI.MODELS).map(([k, m]) => `<label><input type="radio" name="ai-model" value="${k}" ${k === model() ? 'checked' : ''}><span><b>${m.name}</b><small>${m.note}</small></span></label>`).join('')}</fieldset>
    <p class="fine">Với Opus 5.6, Anthropic lưu nội dung trò chuyện 30 ngày. Opus và Sonnet tự chuyển sang mô hình dự phòng khi mô hình chính từ chối nhầm. Đừng gửi thông tin nhận diện bệnh nhân.</p>
    <h3>Không dùng khóa API</h3>${external()}</div>`;
  const chatView = () => `${bar('Trợ lý')}
    <div class="body" id="log" aria-live="polite">${log.length ? log.map(item).join('') : key() ? `<p class="hello">Bạn muốn luyện gì hôm nay?</p>${ideas()}` : `<p class="hello">Tạo tình huống, cụm từ, bài đọc, bài tập theo ý bạn.</p><div class="btns"><button class="btn" data-act="ai-setup">Nhập khóa API để bắt đầu</button></div><h3>Chưa có khóa API?</h3>${external()}`}
    ${busy ? `<p class="working">${spark}<span>${step || 'Đang soạn'}…</span></p>` : retry ? '<button class="btn small" data-act="ai-retry">Thử lại</button>' : ''}</div>
    ${key() ? `<form id="chatf"><textarea id="chatq" rows="1" placeholder="Nhắn cho trợ lý" aria-label="Nhắn cho trợ lý">${esc(draft)}</textarea>${V.canListen ? `<button type="button" class="tool" data-act="ai-mic" aria-pressed="false" aria-label="Nói tiếng Anh">${icon('mic')}</button>` : ''}${busy ? `<button type="button" class="tool go" data-act="ai-stop" aria-label="Dừng">${icon('stop')}</button>` : `<button class="tool go" aria-label="Gửi">${icon('send')}</button>`}</form>` : ''}`;
  const grow = () => { const t = $('#chatq'); if (t) { t.style.height = 'auto'; t.style.height = Math.min(t.scrollHeight + 2, 140) + 'px'; } };
  function paint() {
    if (box.hidden) return;
    const typing = document.activeElement?.id === 'chatq'; if ($('#chatq')) draft = $('#chatq').value;
    box.innerHTML = view === 'setup' ? setupView() : chatView();
    grow(); if (typing) focusChat();
    const l = $('#log'); if (l && log.length) l.scrollTop = l.scrollHeight;
  }
  const focusChat = () => { const t = $('#chatq'); if (t) { t.focus({ preventScroll: true }); t.setSelectionRange(t.value.length, t.value.length); } };
  function open(v = 'chat') {
    if ($('#chatq')) draft = $('#chatq').value;
    view = v; box.hidden = false; fab.setAttribute('aria-expanded', 'true'); document.body.classList.add('ai-on');
    if ($('#chatq')) $('#chatq').value = draft;
    paint();
  }
  function close() { if ($('#chatq')) draft = $('#chatq').value; V.stopListening(); box.hidden = true; box.innerHTML = ''; fab.setAttribute('aria-expanded', 'false'); document.body.classList.remove('ai-on'); fab.focus({ preventScroll: true }); }
  /** Trên điện thoại khung che cả trang nên thu lại khi mở trang khác; trên laptop giữ nguyên. */
  const tuck = () => { if (!box.hidden && innerWidth < 1000) close(); };

  async function ask() {
    busy = new AbortController(); retry = false; step = ''; paint();
    const mine = messages, say = m => { if (messages === mine) { log.push(m); paint(); } };
    try {
      await AI.turn({ key: key(), model: model(), messages, signal: busy.signal, onText: text => { step = ''; say({ text }); }, onStep: n => { step = STEP[n] || ''; paint(); },
        run: async (name, input) => runTool(name, input, (link, label) => say({ link, label })) });
    } catch (e) {
      if (messages === mine) { say({ err: e instanceof AI.ApiError ? e.message : 'Có lỗi khi xử lý câu trả lời. Thử lại.' }); retry = ['network', 'wait', 'stop', 'limit'].includes(e.kind) && messages.at(-1)?.role === 'user'; if (e.kind === 'key') view = 'setup'; }
      if (!(e instanceof AI.ApiError)) console.error(e);
    }
    if (messages === mine) { busy = null; paint(); }
  }
  const newChat = () => { busy?.abort(); busy = null; messages = []; log = []; retry = false; draft = ''; if ($('#chatq')) $('#chatq').value = ''; paint(); };

  document.addEventListener('input', e => { if (e.target.id === 'chatq') grow(); else if (e.target.id === 'extq') prompt = e.target.value; });
  document.addEventListener('keydown', e => { if (e.target.id === 'chatq' && e.key === 'Enter' && !e.shiftKey && !e.isComposing && matchMedia('(pointer: fine)').matches) { e.preventDefault(); $('#chatf').requestSubmit(); } });

  return {
    isOpen: () => !box.hidden, close, tuck,
    status: () => key() ? `Đã có khóa, dùng ${AI.MODELS[model()].name}` : 'Chưa có khóa API',
    toggle(p) {
      if (!box.hidden && !p) return close();
      if (p) { draft = p; prompt = p.replace(/^[^:]*: ?/, ''); kind = /bài đọc/i.test(p) ? 'read' : /họ từ:|Thêm họ/i.test(p) ? 'words' : 'talk'; if ($('#chatq')) $('#chatq').value = p; }
      open(); if (p || innerWidth >= 1000) focusChat(); else $('h2').focus({ preventScroll: true });
    },
    setup() { open('setup'); $('h2').focus({ preventScroll: true }); },
    submit() {
      const text = $('#chatq').value.trim();
      if (busy) return; if (!text) return focusChat();
      V.stopListening(); $('#chatq').value = ''; draft = '';
      AI.pushUser(messages, text); log.push({ me: text }); ask();
    },
    async saveKey() {
      const k = $('#key').value.trim(), b = $('#keyf .btn');
      if (!k) return toast(key() ? 'Khóa cũ vẫn đang dùng.' : 'Dán khóa API vào ô trước.');
      if (!/^[\x21-\x7e]+$/.test(k)) return toast('Khóa có ký tự lạ. Hãy chép lại từ Console.');
      b.disabled = true; b.textContent = 'Đang kiểm tra…';
      try { await AI.checkKey(k); if (!write(KEY, k)) throw new AI.ApiError('Trình duyệt chặn lưu dữ liệu nên không giữ được khóa.'); view = 'chat'; paint(); toast('Đã lưu khóa. Trợ lý sẵn sàng.'); }
      catch (e) { toast(e.message); b.disabled = false; b.textContent = 'Kiểm tra và lưu'; }
    },
    paste() {
      try { const [name, o] = AI.readPasted($('#exta').value); let made = ''; runTool(name, o, (href, label) => { made = item({ link: href, label }); }); $('#exta').value = ''; $('#extout').innerHTML = made || '<p class="fine">Các từ này đã có sẵn trong phần học.</p>'; $('#extout').scrollIntoView({ block: 'nearest' }); }
      catch (e) { toast(e instanceof AI.BadInput ? e.message : 'Không đọc được đoạn dán.'); }
    },
    change(t) { if (t.name === 'ai-model') { write(MODEL, t.value); return true; } return box.contains(t); },
    acts: {
      'ai-close': close, 'ai-tuck': tuck, 'ai-new': newChat, 'ai-chat': () => open(),
      'ai-idea': b => { $('#chatq').value = b.dataset.prompt; grow(); focusChat(); },
      'ai-stop': () => busy?.abort(), 'ai-retry': () => ask(),
      'ai-forget': () => { if (confirm('Xóa khóa API khỏi máy này?')) { write(KEY, ''); newChat(); toast('Đã xóa khóa khỏi máy này. Muốn hủy hẳn, thu hồi khóa trong Console.'); } },
      'ai-kind': b => { kind = b.dataset.k; b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); },
      'ai-copy': async () => {
        const about = $('#extq').value.trim(); if (!about) { toast('Gõ chủ đề trước.'); return $('#extq').focus(); }
        try { await navigator.clipboard.writeText(AI.promptFor(kind, about, level())); toast('Đã chép. Dán sang chatbot của bạn.'); } catch { $('#exta').value = AI.promptFor(kind, about, level()); $('#exta').select(); toast('Trình duyệt chặn chép tự động. Hãy chép phần chữ đang được chọn.'); }
      },
      'ai-mic': b => {
        if (b.getAttribute('aria-pressed') === 'true') return V.finishListening();
        const t = $('#chatq'), before = t.value.trim(), off = () => b.setAttribute('aria-pressed', 'false');
        b.setAttribute('aria-pressed', 'true');
        try { V.listen({ onText: x => { t.value = (before ? before + ' ' : '') + x; grow(); }, onEnd: off, onError: () => { off(); toast('Không nhận được giọng nói. Kiểm tra quyền micro và mạng.'); } }); } catch { off(); }
      },
    },
  };
}
