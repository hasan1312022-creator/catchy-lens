/*
  ويدجت شات كاتش للموقع. إضافة سطر واحد قبل </body>:
  <script src="lens-bot-widget.js" data-endpoint="https://<project>.supabase.co/functions/v1/bot/web" defer></script>
  اختياري: data-title="مساعد كاتش"  data-color="#b4546e"  data-whatsapp="https://wa.me/20..."
*/
(function () {
  var s = document.currentScript;
  var ENDPOINT = s && s.getAttribute('data-endpoint');
  if (!ENDPOINT) return;
  var TITLE = s.getAttribute('data-title') || 'مساعد كاتش';
  var COLOR = s.getAttribute('data-color') || '#b4546e';
  var WA = s.getAttribute('data-whatsapp') || '';

  var sessionId = '';
  try {
    sessionId = localStorage.getItem('catchy_bot_session') || '';
  } catch (e) {}
  if (!/^[a-zA-Z0-9-]{16,64}$/.test(sessionId)) {
    sessionId = (self.crypto && crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + '-' + Math.random().toString(16).slice(2) + '0000000000');
    try {
      localStorage.setItem('catchy_bot_session', sessionId);
    } catch (e) {}
  }

  var css =
    '#cb-btn{position:fixed;bottom:18px;left:18px;z-index:99998;width:56px;height:56px;border-radius:50%;border:0;background:' + COLOR + ';color:#fff;font-size:26px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.25)}' +
    '#cb-box{position:fixed;bottom:86px;left:18px;z-index:99999;width:min(360px,calc(100vw - 24px));height:min(540px,calc(100vh - 110px));background:#fff;color:#222;border-radius:16px;box-shadow:0 8px 30px rgba(0,0,0,.28);display:none;flex-direction:column;overflow:hidden;font-family:Tahoma,Arial,sans-serif;direction:rtl}' +
    '#cb-box.open{display:flex}' +
    '#cb-head{background:' + COLOR + ';color:#fff;padding:12px 14px;font-weight:700;display:flex;justify-content:space-between;align-items:center}' +
    '#cb-head button{background:none;border:0;color:#fff;font-size:20px;cursor:pointer}' +
    '#cb-msgs{flex:1;overflow-y:auto;padding:12px;background:#faf7f5;display:flex;flex-direction:column;gap:8px}' +
    '.cb-m{max-width:85%;padding:9px 12px;border-radius:14px;white-space:pre-wrap;word-wrap:break-word;line-height:1.5;font-size:15px}' +
    '.cb-bot{background:#f0e8eb;align-self:flex-start;border-bottom-right-radius:4px}' +
    '.cb-me{background:' + COLOR + ';color:#fff;align-self:flex-end;border-bottom-left-radius:4px}' +
    '.cb-cards{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px;align-self:stretch}' +
    '.cb-card{flex:0 0 130px;background:#fff;border:1px solid #e6dcdf;border-radius:12px;padding:8px;text-align:center;font-size:13px}' +
    '.cb-card img{width:100%;height:90px;object-fit:cover;border-radius:8px;margin-bottom:6px;background:#eee}' +
    '.cb-card b{display:block;margin-bottom:2px}' +
    '.cb-card span{color:#7a6e71;font-size:12px}' +
    '.cb-quick{display:flex;flex-wrap:wrap;gap:6px}' +
    '.cb-quick button{background:#fff;border:1px solid ' + COLOR + ';color:' + COLOR + ';border-radius:16px;padding:5px 11px;font-size:13px;cursor:pointer;font-family:inherit}' +
    '#cb-form{display:flex;gap:6px;padding:10px;border-top:1px solid #eee;background:#fff}' +
    '#cb-in{flex:1;border:1px solid #ddd;border-radius:18px;padding:9px 13px;font-size:16px;font-family:inherit}' +
    '#cb-send{background:' + COLOR + ';color:#fff;border:0;border-radius:18px;padding:0 16px;cursor:pointer;font-family:inherit}' +
    '#cb-send:disabled{opacity:.5}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  var btn = document.createElement('button');
  btn.id = 'cb-btn';
  btn.setAttribute('aria-label', 'فتح الشات');
  btn.textContent = '💬';
  var box = document.createElement('div');
  box.id = 'cb-box';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', TITLE);
  box.innerHTML =
    '<div id="cb-head"><span></span><div><button type="button" id="cb-new" aria-label="محادثة جديدة" title="محادثة جديدة">↻</button><button type="button" id="cb-x" aria-label="إغلاق">×</button></div></div><div id="cb-msgs" aria-live="polite"></div>' +
    '<form id="cb-form"><input id="cb-in" placeholder="اكتبي رسالتك..." autocomplete="off" maxlength="1000"><button id="cb-send" type="submit">إرسال</button></form>';
  document.body.appendChild(btn);
  document.body.appendChild(box);
  box.querySelector('#cb-head span').textContent = TITLE;

  var msgs = box.querySelector('#cb-msgs');
  var input = box.querySelector('#cb-in');
  var send = box.querySelector('#cb-send');
  var greeted = false;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function scroll() {
    msgs.scrollTop = msgs.scrollHeight;
  }
  function addText(text, who) {
    msgs.appendChild(el('div', 'cb-m ' + (who === 'me' ? 'cb-me' : 'cb-bot'), text));
    scroll();
  }
  function addCards(items) {
    var w = el('div', 'cb-cards');
    items.forEach(function (c) {
      var d = el('div', 'cb-card');
      if (c.image && /^https:\/\//.test(c.image)) {
        var im = document.createElement('img');
        im.src = c.image;
        im.alt = c.title;
        im.loading = 'lazy';
        d.appendChild(im);
      }
      d.appendChild(el('b', null, c.title));
      d.appendChild(el('span', null, c.subtitle));
      w.appendChild(d);
    });
    msgs.appendChild(w);
    scroll();
  }
  function addQuick(options) {
    var w = el('div', 'cb-quick');
    options.forEach(function (o) {
      var b = el('button', null, o);
      b.type = 'button';
      b.onclick = function () {
        w.remove();
        ask(o);
      };
      w.appendChild(b);
    });
    msgs.appendChild(w);
    scroll();
  }
  function render(replies) {
    replies.forEach(function (r) {
      if (r.type === 'text') addText(r.text, 'bot');
      else if (r.type === 'cards') addCards(r.items || []);
      else if (r.type === 'quick') addQuick(r.options || []);
    });
  }

  function ask(text) {
    addText(text, 'me');
    send.disabled = true;
    var typing = el('div', 'cb-m cb-bot', '...');
    msgs.appendChild(typing);
    scroll();
    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ session: sessionId, text: text }),
    })
      .then(function (r) {
        return r.json();
      })
      .then(function (j) {
        typing.remove();
        if (j.replies && j.replies.length) render(j.replies);
      })
      .catch(function () {
        typing.remove();
        addText('حصلت مشكلة في الاتصال، جربي تاني بعد شوية.' + (WA ? '\nأو كلمينا على واتساب: ' + WA : ''), 'bot');
      })
      .then(function () {
        send.disabled = false;
        input.focus();
      });
  }

  box.querySelector('#cb-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var t = input.value.trim();
    if (!t || send.disabled) return;
    input.value = '';
    ask(t);
  });
  function greet() {
    greeted = true;
    addText('أهلًا بيكي في كاتش 🌷 أنا مساعد المتجر الآلي. تحبي أساعدك في إيه؟', 'bot');
    addQuick(['الألوان المتاحة', 'الأسعار', 'مصاريف الشحن', 'عايزة أطلب']);
  }
  box.querySelector('#cb-x').onclick = function () {
    box.classList.remove('open');
  };
  box.querySelector('#cb-new').onclick = function () {
    if (send.disabled) return;
    sessionId = (self.crypto && crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + '-' + Math.random().toString(16).slice(2) + '0000000000');
    try {
      localStorage.setItem('catchy_bot_session', sessionId);
    } catch (e) {}
    msgs.innerHTML = '';
    greet();
    input.focus();
  };
  btn.onclick = function () {
    box.classList.toggle('open');
    if (box.classList.contains('open') && !greeted) greet();
    if (box.classList.contains('open')) input.focus();
  };
})();
