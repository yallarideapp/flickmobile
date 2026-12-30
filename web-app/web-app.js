// The site as an app on the phone: the browser's own install question when there is one, the steps for this phone when
// there is not, and what an app on an iPhone needs that a tab does not. It adds to the page and changes nothing in it.
(function () {
  'use strict';
  var me = document.currentScript;
  var name = { ar: me.getAttribute('data-ar'), en: me.getAttribute('data-en') };
  var base = me.src.replace(/[^/]*$/, '');
  var icon = base + me.getAttribute('data-icon');
  var ua = navigator.userAgent;
  var apple = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var phone = apple || /Android/.test(ua);
  // Opened inside Instagram, Facebook and the like: nothing can be installed from there.
  var inside = /Instagram|FBAN|FBAV|FB_IAB|TikTok|musical_ly|BytedanceWebview|Snapchat|; wv\)/.test(ua);
  var able = /^https?:$/.test(location.protocol) && window.top === window;
  var KEY = me.getAttribute('data-key') + '-web-app';
  function kept() { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } }
  function keep(on) { try { if (on) localStorage.setItem(KEY, '1'); else localStorage.removeItem(KEY); } catch (e) { /* private window */ } }
  function installed() { return navigator.standalone === true || !!(window.matchMedia && matchMedia('(display-mode: standalone)').matches); }
  function lang() { return document.documentElement.lang === 'en' ? 'en' : 'ar'; }

  var WORDS = {
    band: ['المتجر على شاشة هاتفك', 'The shop on your home screen'],
    bandText: ['أيقونة بين تطبيقاتك تفتح المتجر مباشرة.', 'An icon among your apps that opens the shop straight away.'],
    how: ['كيف أثبّت التطبيق؟', 'How to install the app'],
    now: ['ثبّته الآن', 'Install now'],
    title: ['كيف تثبّت التطبيق؟', 'How to install the app'],
    text: ['أضف المتجر إلى شاشة هاتفك من المتصفح نفسه، فيفتح بشاشة كاملة مثل أي تطبيق.', 'Add the shop to your home screen from the browser itself. It opens full screen, like any app.'],
    ios: ['على iPhone وiPad', 'On iPhone and iPad'],
    ios1: ['اضغط زر المشاركة. إن لم تجده، فابحث عنه داخل زر النقاط الثلاث.', 'Tap Share. If you cannot see it, look inside the three-dot button.'],
    ios2: ['اختر «إضافة إلى الشاشة الرئيسية».', 'Choose “Add to Home Screen”.'],
    ios3: ['إن ظهر خيار فتحه كتطبيق ويب، فاتركه مفعّلاً، ثم اضغط «إضافة».', 'If you see “Open as Web App”, leave it on, then tap Add.'],
    android: ['على أندرويد', 'On Android'],
    android1: ['افتح قائمة المتصفح من زر النقاط الثلاث.', 'Open the browser menu from the three-dot button.'],
    android2: ['اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».', 'Choose “Install app” or “Add to Home screen”.'],
    android3: ['اضغط «تثبيت» للموافقة.', 'Tap Install to confirm.'],
    last: ['انتهيت. افتح المتجر من أيقونته بين تطبيقاتك.', 'Done. Open the shop from its icon among your apps.'],
    awayT: ['هذه الخطوات لا تعمل من هنا.', 'These steps do not work from here.'],
    away: ['أنت تشاهد الموقع من مجلد أو من داخل صفحة أخرى. افتح رابط الموقع نفسه في متصفح هاتفك، ثم اتبع الخطوات.', 'You are viewing the site from a folder or inside another page. Open the site’s own link in your phone’s browser, then follow the steps.'],
    insideT: ['أنت تتصفّح من داخل تطبيق آخر، والتثبيت لا يعمل منه.', 'You are browsing inside another app, and installing does not work from there.'],
    insideApple: ['افتح المتجر في Safari: من زر النقاط الثلاث اختر الفتح في المتصفح، أو انسخ الرابط والصقه هناك.', 'Open the shop in Safari: choose to open it in the browser from the three-dot button, or copy the link and paste it there.'],
    insideAndroid: ['افتح المتجر في Chrome: من زر النقاط الثلاث اختر الفتح في المتصفح، أو انسخ الرابط والصقه هناك.', 'Open the shop in Chrome: choose to open it in the browser from the three-dot button, or copy the link and paste it there.'],
    copy: ['انسخ الرابط', 'Copy the link'],
    copied: ['نُسخ الرابط', 'Link copied'],
    keeps: ['ليعمل بلا إنترنت، يحفظ هاتفك ملفات الموقع والصور التي فتحتها.', 'To work without a connection, your phone keeps the site’s files and the photos you have opened.'],
    close: ['إغلاق', 'Close'],
    back: ['رجوع', 'Back']
  };
  function t(key) { return WORDS[key][lang() === 'en' ? 1 : 0]; }
  var DRAW = {
    share: 'M12 15V3.5M8 7l4-3.8L16 7M7 10.5H5.5v10h13v-10H17', plus: 'M4 4h16v16H4zM12 8v8M8 12h8', dots: 'M12 5.4v.01M12 12v.01M12 18.6v.01',
    down: 'M12 4v11M7.5 11 12 15.5 16.5 11M5 20h14', ok: 'M5 12.5 10 17.5 19.5 7', close: 'M6 6l12 12M18 6 6 18', back: 'M9 5l7 7-7 7', mobile: 'M7.5 2.5h9v19h-9zM11 18.5h2'
  };
  // Everything is made with elements, never from text, so no word here can turn into code.
  function make(tag, cls, words) { var el = document.createElement(tag); if (cls) el.className = cls; if (words) el.textContent = words; return el; }
  function draw(which) {
    var ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'), path = document.createElementNS(ns, 'path');
    svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('class', 'wa-ic' + (which === 'dots' ? ' wa-dots' : '')); path.setAttribute('d', DRAW[which]); svg.appendChild(path); return svg;
  }
  function picture(size) { var i = make('img', 'wa-icon'); i.src = icon; i.alt = ''; i.width = size; i.height = size; return i; }
  function button(cls, key, then, which) { var b = make('button', cls); b.type = 'button'; if (which) b.appendChild(draw(which)); b.appendChild(make('span', '', t(key))); b.addEventListener('click', then); return b; }

  var ask = null; // the browser's own question, kept until the visitor presses the button
  function install() { var question = ask; ask = null; if (question) question.prompt(); refresh(); }
  window.addEventListener('beforeinstallprompt', function (event) { event.preventDefault(); ask = event; keep(false); refresh(); });
  window.addEventListener('appinstalled', function () { ask = null; keep(true); if (sheet) sheet.close(); refresh(); });

  var sheet = null;
  function steps(kind) {
    var box = make('section', 'wa-way'), list = make('ol'), marks = kind === 'ios' ? ['share', 'plus', 'ok', 'mobile'] : ['dots', 'down', 'ok', 'mobile'];
    if (!phone) box.appendChild(make('h3', '', t(kind)));
    [kind + '1', kind + '2', kind + '3', 'last'].forEach(function (key, i) { var li = make('li'), no = make('b', 'wa-no', String(i + 1)), d = make('i', 'wa-mark'); d.appendChild(draw(marks[i])); li.appendChild(no); li.appendChild(make('p', '', t(key))); li.appendChild(d); list.appendChild(li); });
    box.appendChild(list); return box;
  }
  function open() {
    if (sheet) sheet.remove();
    sheet = make('dialog', 'wa-sheet'); sheet.lang = lang(); sheet.dir = lang() === 'en' ? 'ltr' : 'rtl';
    var head = make('header', 'wa-head'), words = make('div'), title = make('h2', '', t('title')); title.id = 'wa-title'; title.tabIndex = -1; title.setAttribute('autofocus', ''); sheet.setAttribute('aria-labelledby', 'wa-title');
    var out = make('button', 'wa-close'); out.type = 'button'; out.setAttribute('aria-label', t('close')); out.appendChild(draw('close')); out.addEventListener('click', function () { sheet.close(); });
    words.appendChild(title); words.appendChild(make('p', '', name[lang()])); head.appendChild(picture(56)); head.appendChild(words); head.appendChild(out); sheet.appendChild(head);
    sheet.appendChild(make('p', 'wa-lead', t('text')));
    if (!able || inside) {
      var note = make('div', 'wa-note'); note.appendChild(make('b', '', t(able ? 'insideT' : 'awayT'))); note.appendChild(make('p', '', t(!able ? 'away' : apple ? 'insideApple' : 'insideAndroid')));
      if (able) { var link = location.origin + location.pathname, c = button('wa-btn', 'copy', function () { var done = function () { c.lastChild.textContent = t('copied'); }; if (navigator.clipboard) navigator.clipboard.writeText(link).then(done, function () {}); }); var shown = make('p', 'wa-link', link); shown.dir = 'ltr'; note.appendChild(shown); note.appendChild(c); }
      sheet.appendChild(note);
    }
    if (ask) sheet.appendChild(button('wa-btn wa-wide', 'now', install, 'down'));
    var ways = make('div', 'wa-ways'); (phone ? [apple ? 'ios' : 'android'] : ['ios', 'android']).forEach(function (kind) { ways.appendChild(steps(kind)); }); sheet.appendChild(ways);
    sheet.appendChild(make('p', 'wa-keeps', t('keeps')));
    sheet.addEventListener('click', function (event) { if (event.target === sheet) sheet.close(); });
    sheet.addEventListener('close', function () { if (sheet) sheet.remove(); sheet = null; });
    document.body.appendChild(sheet);
    if (sheet.showModal) sheet.showModal(); else sheet.setAttribute('open', '');
    sheet.scrollTop = 0;
  }

  // The home page: an address with nothing after the site's own folder, or only the language.
  function home() { return /^#?\/?(ar|en)?\/?$/.test(location.hash.replace(/\?.*$/, '')) && /\/(index\.html|ar\/|en\/)?$/.test(location.pathname); }
  // Where the site's own bar is fixed over the top of the page, the way back stands just under that bar.
  function clear(top) {
    if (window.scrollY) window.scrollTo(0, 0);
    var r = top.getBoundingClientRect(), over = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    if (!over || top.contains(over)) return;
    while (over && over !== document.body && getComputedStyle(over).position !== 'fixed') over = over.parentElement;
    top.className = 'wa-back wa-float'; top.style.top = Math.round(over && over !== document.body ? over.getBoundingClientRect().bottom + 8 : 70) + 'px';
  }
  function put() {
    var foot = null, all = document.querySelectorAll('footer'), i;
    for (i = all.length - 1; i >= 0 && !foot; i--) if (!all[i].closest('dialog,article,.wa-sheet,[role=dialog]') && all[i].offsetHeight) foot = all[i];
    var offered = !installed() && !kept();
    var band = document.querySelector('.wa-band'), wanted = offered && foot && home(), mark = lang() + (ask ? 1 : 0);
    if (band && (!wanted || band.nextElementSibling !== foot || band.getAttribute('data-is') !== mark)) { band.remove(); band = null; }
    if (wanted && !band) {
      band = make('section', 'wa-band'); band.setAttribute('data-is', mark);
      var row = make('div', 'wa-row'), words = make('div', 'wa-words'), press = make('div', 'wa-press');
      words.appendChild(make('h2', '', t('band'))); words.appendChild(make('p', '', t('bandText')));
      if (ask) press.appendChild(button('wa-btn', 'now', install, 'down'));
      press.appendChild(button(ask ? 'wa-btn wa-line' : 'wa-btn', 'how', open, 'mobile'));
      row.appendChild(picture(68)); row.appendChild(words); row.appendChild(press); band.appendChild(row); foot.parentNode.insertBefore(band, foot);
    }
    var line = document.querySelector('.wa-foot'), need = offered && foot && !home();
    if (line && (!need || line.previousElementSibling !== foot && line.nextElementSibling !== foot || line.getAttribute('data-is') !== mark)) { line.remove(); line = null; }
    if (need && !line) { line = make('p', 'wa-foot'); line.setAttribute('data-is', mark); line.appendChild(button('wa-text', 'how', open, 'mobile')); foot.parentNode.insertBefore(line, foot); }
    // An iPhone app has no back button of its own.
    var top = document.querySelector('.wa-back'), away = apple && installed() && !home();
    if (top && !away) { top.remove(); top = null; }
    if (away && !top) { top = make('div', 'wa-back'); top.appendChild(button('', 'back', function () { if (history.length > 1) history.back(); else location.hash = ''; }, 'back')); document.body.insertBefore(top, document.body.firstChild); clear(top); }
  }
  var due = 0;
  function refresh() { if (!due) due = setTimeout(function () { due = 0; try { put(); } catch (e) { /* the shop goes on without it */ } }, 200); }
  function start() {
    new MutationObserver(refresh).observe(document.body, { childList: true, subtree: true });
    new MutationObserver(refresh).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    window.addEventListener('hashchange', refresh); window.addEventListener('popstate', refresh); refresh();
    if (/[?&]app(=|&|$)/.test(location.search) && !installed()) setTimeout(open, 300);
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  if (able && 'serviceWorker' in navigator) window.addEventListener('load', function () { navigator.serviceWorker.register(base + 'sw.js', { scope: base, updateViaCache: 'none' }).catch(function () { /* the shop works without it */ }); });
  // An app stays open for days. Coming back to it looks for a newer version.
  document.addEventListener('visibilitychange', function () { if (!document.hidden && navigator.serviceWorker && navigator.serviceWorker.getRegistration) navigator.serviceWorker.getRegistration(base).then(function (r) { if (r) r.update(); }).catch(function () {}); });
})();
