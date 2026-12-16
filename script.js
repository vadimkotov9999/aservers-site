// ============================================================
// А-СЕРВЕРС — скрипты сайта. Шапка, подвал и ВСЕ мобильные стили
// живут здесь: правится один файл, style.css можно не трогать.
// ============================================================

// --- Мобильные стили: вставляются скриптом на любую страницу сайта ---
var AS_MOBILE_CSS =
'@media (max-width: 960px) {' +
  /* Шапка: только логотип по центру */
  '.as-header-in { justify-content:center; padding:10px 14px; gap:0; position:relative; }' +
  '.as-logo { margin:0 auto; display:block; }' +
  '.as-logo img { display:block; margin:0 auto; height:auto; width:auto;' +
    'max-height:64px; max-width:calc(100vw - 60px); mix-blend-mode:multiply; }' +
  /* Бургер и выпадающее меню на телефоне не нужны */
  '.as-burger { display:none !important; }' +
  '.as-nav { display:none !important; }' +
  /* Зелёная полоса переходов: вплотную к шапке */
  '.as-pagenav { display:flex; position:sticky; top:84px; z-index:900; gap:8px;' +
    'overflow-x:auto; -webkit-overflow-scrolling:touch; padding:10px 14px;' +
    'margin:-30px -20px 18px; background:#0f5132; scrollbar-width:none; }' +
  '.as-pagenav::-webkit-scrollbar { display:none; }' +
  '.as-pn { flex:0 0 auto; padding:9px 16px; border-radius:22px; background:rgba(255,255,255,.12);' +
    'border:1px solid rgba(255,255,255,.28); color:#fff; font-size:13.5px;' +
    'text-decoration:none; white-space:nowrap; }' +
  '.as-pn:active { background:rgba(255,255,255,.25); }' +
  '.as-pn-on { background:#e8710a; border-color:#e8710a; }' +
'}' +
'@media (max-width: 640px) {' +
  '.as-pagenav { margin:-20px -14px 16px; padding:10px 12px; }' +
  '.main { padding:20px 14px 40px; max-width:100%; }' +
  'h1 { font-size:24px; } h2 { font-size:19px; }' +
  '.block { padding:16px; margin-bottom:18px; }' +
  '.hero { padding:16px; gap:14px; margin-bottom:18px; }' +
  '.lead { font-size:15.5px; }' +
  '.card { padding:14px; } .cards { gap:12px; }' +
  /* Фото с белым фоном: убираем тень и серую подложку, выравниваем в чистый белый */
  '.main img { box-shadow:none; background:#fff; mix-blend-mode:multiply; border-radius:0; }' +
  '.hero-img img, .page-banner { box-shadow:none; border:none; }' +
  '.form, .form input, .form select, .form textarea { width:100%; font-size:16px; }' +
  '.btn { width:100%; text-align:center; }' +
  '.cookie { width:calc(100% - 24px); padding:14px 16px; flex-direction:column; align-items:flex-start; }' +
  '.cookie-btns { width:100%; } .cookie-btns .btn { width:auto; flex:1; }' +
  '.footer-inner { padding:28px 16px 16px; gap:20px; flex-direction:column;' +
    'align-items:center; text-align:center; justify-content:center; }' +
  '.footer-contacts { max-width:none; width:100%; }' +
  '.footer-title { font-size:18px; }' +
  '.footer p { font-size:14.5px; margin-bottom:8px; }' +
  '.footer-nav { width:100%; margin:0; padding:0; align-items:center; }' +
  '.footer-nav a { text-align:center; padding:2px 0; }' +
  '.footer-logo { height:auto; max-height:110px; margin:4px auto 0; filter:none; mix-blend-mode:normal; }' +
  '.footer-alt .footer-logo { max-height:90px; }' +
  '.footer-copy { padding:0 16px 20px; }' +
  '.footer, .as-header-in { max-width:100%; }' +
'}';

// --- Вставка мобильных стилей (в конец head — сильнее style.css) ---
(function(){
  var st = document.createElement('style');
  st.textContent = AS_MOBILE_CSS;
  document.head.appendChild(st);
})();

// --- Шапка ---
var HEADER_HTML =
  '<header class="as-header" style="position:fixed; top:0; left:0; width:100%; z-index:1000;">' +
    '<div class="as-header-in">' +
      '<a href="index.html" class="as-logo"><img src="images/logo.jpg" alt="А-СЕРВЕРС"></a>' +
      '<button class="as-burger" id="asBurger" aria-label="Меню">' +
        '<span></span><span></span><span></span>' +
      '</button>' +
      '<nav class="as-nav" id="asNav">' +
        '<ul class="as-menu">' +
          '<li><a href="index.html">Главное</a></li>' +
          '<li class="as-has-sub"><a href="projects.html">Наши проекты</a>' +
            '<ul class="as-sub">' +
              '<li><a href="russian-solutions.html">Российские решения</a></li>' +
            '</ul>' +
          '</li>' +
          '<li><a href="partners.html">Наши партнёры</a></li>' +
          '<li><a href="sys-integration.html">Системная интеграция</a></li>' +
          '<li><a href="contract.html">Контрактное производство</a></li>' +
          '<li><a href="contacts.html">Контакты</a></li>' +
          '<li><a href="support.html">Техническая поддержка</a></li>' +
        '</ul>' +
      '</nav>' +
    '</div>' +
  '</header>';

// --- Контактный блок подвала ---
var FOOTER_CONTACTS_HTML =
  '<div class="footer-contacts">' +
    '<h3 class="footer-title">Контакты</h3>' +
    '<p>Адрес: Москва, ул. Кирпичная 6, 105118</p>' +
    '<p>ИНН/КПП: 9709088001/770901001</p>' +
    '<p>Тел.: <a href="tel:+78007004288">+7 800 700 42 88</a></p>' +
    '<p>Эл. почта: <a href="mailto:manager@a-servers.ru">manager@a-servers.ru</a></p>' +
  '</div>';

// --- Ссылки на страницы подвала ---
var FOOTER_NAV_HTML =
  '<div class="footer-nav">' +
    '<a href="index.html">Главная</a>' +
    '<a href="sys-integration.html">Системная интеграция</a>' +
    '<a href="contract.html">Каталог (производство)</a>' +
    '<a href="contacts.html">Контакты</a>' +
    '<a href="support.html">Техническая поддержка</a>' +
  '</div>';

// --- Cookie-баннер ---
var COOKIE_HTML =
  '<div class="cookie" id="cookie">' +
    '<p>Продолжая пользоваться сайтом, вы предоставляете согласие на обработку ваших персональных данных с помощью сервисов веб-аналитики</p>' +
    '<div class="cookie-btns">' +
      '<button class="btn btn-grey" onclick="cookieChoice(0)">Отклонить</button>' +
      '<button class="btn btn-green" onclick="cookieChoice(1)">Согласен</button>' +
    '</div>' +
  '</div>';

// --- Подвал, вариант 1 ---
var FOOTER_HTML =
  '<footer class="footer">' +
    '<div class="footer-inner">' +
      FOOTER_CONTACTS_HTML +
      FOOTER_NAV_HTML +
      '<img src="images/logo-footer.png" alt="А-СЕРВЕРС" class="footer-logo">' +
    '</div>' +
    '<div class="footer-copy">© Данный сайт создан студией web-разработки и системной интеграции ООО «А-СЕРВЕРС»</div>' +
  '</footer>' +
  COOKIE_HTML;

// --- Подвал, вариант 2 (Импорт) ---
var FOOTER_HTML_ALT =
  '<footer class="footer footer-alt">' +
    '<div class="footer-inner">' +
      '<img src="images/logo-white.png" alt="А-СЕРВЕРС" class="footer-logo">' +
      FOOTER_NAV_HTML +
      FOOTER_CONTACTS_HTML +
    '</div>' +
    '<div class="footer-copy">© Данный сайт создан студией web-разработки и системной интеграции ООО «А-СЕРВЕРС»</div>' +
  '</footer>' +
  COOKIE_HTML;

// --- Текущая страница ---
function currentPage(){
  return (location.pathname.split('/').pop() || 'index.html').toLowerCase();
}

// --- Отступ контента под фиксированной шапкой.
//     На телефоне 84px — ровно высота шапки: зелёная полоса сразу под ней. ---
function headerPad(){
  if (window.innerWidth <= 960)  return '84px';
  if (window.innerWidth <= 1240) return '92px';
  return '108px';
}

// --- Вставка шапки и подвала ---
(function(){
  var h = document.getElementById('site-header');
  var f = document.getElementById('site-footer');
  if (h) {
    h.innerHTML = HEADER_HTML;
    document.body.style.paddingTop = headerPad();
  }
  var page = currentPage();
  var altPages = ['import.html'];
  if (f) f.innerHTML = (altPages.indexOf(page) !== -1) ? FOOTER_HTML_ALT : FOOTER_HTML;

  var links = document.querySelectorAll('.as-menu a');
  for (var i = 0; i < links.length; i++) {
    var href = (links[i].getAttribute('href') || '').toLowerCase();
    if (href === page) links[i].classList.add('as-active');
  }
})();

// --- Зелёная полоса переходов между страницами (только мобильные) ---
(function(){
  if (window.innerWidth > 960) return;
  var pages = [
    ['index.html',            'Главная'],
    ['sys-integration.html',  'Интеграция'],
    ['contract.html',         'Каталог'],
    ['projects.html',         'Проекты'],
    ['russian-solutions.html','Российские решения'],
    ['partners.html',         'Партнёры'],
    ['contacts.html',         'Контакты'],
    ['support.html',          'Поддержка']
  ];
  var current = currentPage();
  var bar = document.createElement('nav');
  bar.className = 'as-pagenav';
  for (var i = 0; i < pages.length; i++) {
    var a = document.createElement('a');
    a.className = 'as-pn';
    a.href = pages[i][0];
    a.textContent = pages[i][1];
    if (pages[i][0] === current) a.classList.add('as-pn-on');
    bar.appendChild(a);
  }
  var main = document.querySelector('.main');
  if (main) main.insertBefore(bar, main.firstChild);
})();

// --- На главной на телефоне: вторая из двух верхних картинок скрыта,
// чтобы не было «две картинки подряд» ---
(function(){
  if (currentPage() !== 'index.html') return;
  if (window.innerWidth > 640) return;
  var imgs = document.querySelectorAll('.main img');
  if (imgs.length >= 2) imgs[1].style.display = 'none';
})();

// --- Бургер-меню (на телефоне скрыт стилями, оставлен для компьютерной версии) ---
var burger = document.getElementById('asBurger');
var nav = document.getElementById('asNav');
if (burger && nav) burger.addEventListener('click', function(){ nav.classList.toggle('as-open'); });

// --- Cookie ---
function cookieChoice(v){
  localStorage.setItem('cookieChoice', v);
  var c = document.getElementById('cookie');
  if (c) c.classList.add('hidden');
}
(function(){
  var c = document.getElementById('cookie');
  if (c && localStorage.getItem('cookieChoice') !== null) c.classList.add('hidden');
});

// --- Демо-отправка форм ---
function demoSend(e){
  e.preventDefault();
  alert('Спасибо! Заявка принята (демо-режим).');
  e.target.reset();
  return false;
}

// --- Тап по «Наши проекты» на телефоне: первый тап раскрывает подменю ---
(function(){
  var links = document.querySelectorAll('.as-has-sub > a');
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener('click', function(e){
      if (window.innerWidth > 960) return;
      var li = this.parentNode;
      if (!li.classList.contains('as-open')) {
        e.preventDefault();
        li.classList.add('as-open');
      }
    });
  }
})();

// --- Пересчёт отступа под шапкой при повороте экрана ---
window.addEventListener('resize', function(){
  document.body.style.paddingTop = headerPad();
});
