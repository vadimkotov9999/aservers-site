// ============================================================
// А-СЕРВЕРС — скрипты сайта
// Шапка и подвал лежат ЗДЕСЬ (переменные HEADER_HTML и FOOTER_HTML).
// Правка внешнего вида шапки/подвала делается в одном месте — тут.
// Работает при двойном клике по index.html, локальный сервер не нужен.
// ============================================================

// --- Шапка (вставляется в <div id="site-header">). Классы as- — стили в style.css.
//     Шапка зафиксирована встроенным стилем (fixed) — он сильнее любого CSS и не перебивается. ---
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

// --- Контактный блок подвала (общий для обоих вариантов) ---
var FOOTER_CONTACTS_HTML =
  '<div class="footer-contacts">' +
    '<h3 class="footer-title">Контакты</h3>' +
    '<p>Адрес: Москва, ул. Кирпичная 6, 105118</p>' +
    '<p>ИНН/КПП: 9709088001/770901001</p>' +
    '<p>Тел.: <a href="tel:+78007004288">+7 800 700 42 88</a></p>' +
    '<p>Эл. почта: <a href="mailto:manager@a-servers.ru">manager@a-servers.ru</a></p>' +
  '</div>';

// --- Ссылки на страницы — центральная колонка подвала, по порядку ---
var FOOTER_NAV_HTML =
  '<div class="footer-nav">' +
    '<a href="index.html">Главная</a>' +
    '<a href="sys-integration.html">Системная интеграция</a>' +
    '<a href="contract.html">Каталог (производство)</a>' +
    '<a href="contacts.html">Контакты</a>' +
    '<a href="support.html">Техническая поддержка</a>' +
  '</div>';

// --- Cookie-баннер (общий для обоих вариантов) ---
var COOKIE_HTML =
  '<div class="cookie" id="cookie">' +
    '<p>Продолжая пользоваться сайтом, вы предоставляете согласие на обработку ваших персональных данных с помощью сервисов веб-аналитики</p>' +
    '<div class="cookie-btns">' +
      '<button class="btn btn-grey" onclick="cookieChoice(0)">Отклонить</button>' +
      '<button class="btn btn-green" onclick="cookieChoice(1)">Согласен</button>' +
    '</div>' +
  '</div>';

// --- Подвал, вариант 1 (главная, контакты и остальные страницы):
// контакты слева, ссылки по центру, логотип справа ---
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

// --- Подвал, вариант 2 (Импорт):
// логотип слева, ссылки по центру, контакты справа — как в оригинале этой страницы ---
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

// --- Вставка шапки и подвала на страницу ---
(function(){
  var h = document.getElementById('site-header');
  var f = document.getElementById('site-footer');
  if (h) {
    h.innerHTML = HEADER_HTML;
    // Отступ контента под фиксированной шапкой (высота шапки = логотип + отступы)
    var pad = '108px';
    if (window.innerWidth <= 1240) pad = '92px';
    if (window.innerWidth <= 960)  pad = '76px';
    document.body.style.paddingTop = pad;
  }

  // Страницы со «зеркальным» подвалом: логотип слева, контакты справа
  var page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  var altPages = ['import.html'];
  if (f) f.innerHTML = (altPages.indexOf(page) !== -1) ? FOOTER_HTML_ALT : FOOTER_HTML;

  // Подсветка активного пункта меню по имени текущего файла
  if (page === '') page = 'index.html';
  var links = document.querySelectorAll('.as-menu a');
  for (var i = 0; i < links.length; i++) {
    var href = (links[i].getAttribute('href') || '').toLowerCase();
    if (href === page) links[i].classList.add('as-active');
  }
})();

// --- Бургер-меню на мобильных ---
var burger = document.getElementById('asBurger');
var nav = document.getElementById('asNav');
if (burger && nav) burger.addEventListener('click', function(){ nav.classList.toggle('as-open'); });

// --- Cookie-баннер: выбор запоминается в localStorage ---
function cookieChoice(v){
  localStorage.setItem('cookieChoice', v);
  var c = document.getElementById('cookie');
  if (c) c.classList.add('hidden');
}
(function(){
  var c = document.getElementById('cookie');
  if (c && localStorage.getItem('cookieChoice') !== null) c.classList.add('hidden');
})();

// --- Демо-отправка форм (на GitHub Pages письма не уходят;
// для реальной отправки подключим внешний сервис форм — скажем, потом) ---
function demoSend(e){
  e.preventDefault();
  alert('Спасибо! Заявка принята (демо-режим).');
  e.target.reset();
  return false;
}

// Тап по «Наши проекты» на телефоне: первый тап раскрывает подменю,
// второй — ведёт на страницу (на компьютере работает наведение)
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

// ============================================================
// МОБИЛЬНАЯ ВЕРСИЯ: пересчёт отступа + меню переходов по блокам
// ============================================================

// Высота отступа под фиксированной шапкой (синхронно со style.css)
function asPad(){
  return window.innerWidth <= 960 ? 76 : (window.innerWidth <= 1240 ? 92 : 108);
}

// Лента чипов «переход по блокам»: строится из заголовков h2 текущей страницы.
// На телефонах появляется под шапкой, на компьютере не показывается.
function asBuildChips(){
  var old = document.getElementById('asChips');
  if (old) old.remove();
  document.body.style.paddingTop = asPad() + 'px';
  if (window.innerWidth > 960) return;
  var main = document.querySelector('.main');
  if (!main) return;
  var heads = main.querySelectorAll('h2');
  if (!heads.length) return;
  var bar = document.createElement('div');
  bar.className = 'as-chips';
  bar.id = 'asChips';
  var list = Array.prototype.slice.call(heads);
  list.forEach(function(h, i){
    if (!h.id) h.id = 'as-blk-' + i;
    var a = document.createElement('a');
    a.href = '#' + h.id;
    a.textContent = h.textContent;
    a.addEventListener('click', function(e){
      e.preventDefault();
      var chips = bar.querySelectorAll('a');
      for (var k = 0; k < chips.length; k++) chips[k].classList.remove('as-chip-on');
      a.classList.add('as-chip-on');
      var t = document.getElementById(h.id);
      if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    bar.appendChild(a);
  });
  document.body.appendChild(bar);
  // Лента занимает ещё 46px — увеличиваем отступ контента под шапкой
  document.body.style.paddingTop = (asPad() + 46) + 'px';
}
asBuildChips();

// Пересчёт при повороте экрана или изменении окна
window.addEventListener('resize', asBuildChips);
