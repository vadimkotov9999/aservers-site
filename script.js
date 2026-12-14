// ============================================================
// А-СЕРВЕРС — скрипты сайта
// Шапка и подвал лежат ЗДЕСЬ (переменные HEADER_HTML и FOOTER_HTML).
// Правка внешнего вида шапки/подвала делается в одном месте — тут.
// Работает при двойном клике по index.html, локальный сервер не нужен.
// ============================================================

// --- Шапка (вставляется в <div id="site-header">) ---
var HEADER_HTML =
  '<header class="header">' +
    '<div class="header-inner">' +
      '<a href="index.html"><img src="images/logo.jpg" alt="А-СЕРВЕРС" class="logo"></a>' +
      '<button class="burger" id="burger" aria-label="Меню">' +
        '<span></span><span></span><span></span>' +
      '</button>' +
      '<nav class="nav" id="nav">' +
        '<ul class="menu">' +
          '<li><a href="index.html">Главное</a></li>' +
          '<li class="has-sub"><a href="projects.html">Наши проекты</a>' +
            '<ul class="submenu">' +
              '<li><a href="russian-solutions.html">Российские решения</a></li>' +
              '<li><a href="import.html">Импорт</a></li>' +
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
    '<a href="support.html">Техническая поддержка</a>' +
    '<a href="contract.html">Каталог (производство)</a>' +
    '<a href="contacts.html">Контакты</a>' +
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

// --- Подвал, вариант 1 (главная, тест и остальные страницы):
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

// --- Подвал, вариант 2 (Импорт, Российские решения, Контакты):
// логотип слева, контакты справа — как в оригинале этих страниц ---
var FOOTER_HTML_ALT =
  '<footer class="footer footer-alt">' +
    '<div class="footer-inner">' +
      '<img src="images/logo-footer.png" alt="А-СЕРВЕРС" class="footer-logo">' +
      FOOTER_CONTACTS_HTML +
    '</div>' +
    '<div class="footer-copy">© Данный сайт создан студией web-разработки и системной интеграции ООО «А-СЕРВЕРС»</div>' +
  '</footer>' +
  COOKIE_HTML;

// --- Вставка шапки и подвала на страницу ---
(function(){
  var h = document.getElementById('site-header');
  var f = document.getElementById('site-footer');
  if (h) h.innerHTML = HEADER_HTML;

  // Страницы со «зеркальным» подвалом: логотип слева, контакты справа
  var page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  var altPages = ['import.html', 'russian-solutions.html', 'contacts.html'];
  if (f) f.innerHTML = (altPages.indexOf(page) !== -1) ? FOOTER_HTML_ALT : FOOTER_HTML;

  // Подсветка активного пункта меню по имени текущего файла
  if (page === '') page = 'index.html';
  var links = document.querySelectorAll('.menu a');
  for (var i = 0; i < links.length; i++) {
    var href = (links[i].getAttribute('href') || '').toLowerCase();
    if (href === page) links[i].classList.add('active');
  }
})();

// --- Бургер-меню на мобильных ---
var burger = document.getElementById('burger');
var nav = document.getElementById('nav');
if (burger && nav) burger.addEventListener('click', function(){ nav.classList.toggle('open'); });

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


// ============================================================
// Мобильные правила шапки (вместо includes.css — вшито сюда)
// ============================================================
(function(){
  var css =
    '@media (max-width: 900px){' +
      '.header-inner{flex-wrap:wrap}' +
      '.nav{margin-left:0;width:100%;order:3}' +
      '.menu{flex-direction:column;align-items:flex-start}' +
      '.has-sub.open>.submenu{display:block;position:static;border:none;box-shadow:none;padding-left:14px}' +
    '}';
  var s = document.createElement('style');
  s.textContent = css;
  document.head.appendChild(s);
})();

// Тап по «Наши проекты» на телефоне: первый тап раскрывает подменю,
// второй — ведёт на страницу (на компьютере работает наведение)
(function(){
  var links = document.querySelectorAll('.has-sub > a');
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener('click', function(e){
      if (window.innerWidth > 900) return;
      var li = this.parentNode;
      if (!li.classList.contains('open')) {
        e.preventDefault();
        li.classList.add('open');
      }
    });
  }
})();
