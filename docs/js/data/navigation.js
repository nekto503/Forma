/* ============================================================
   Navigation — 10 компонентов
   ============================================================ */
(function () {
  FORMA.addComponents([

    {
      id: 'nav-underline',
      name: 'Sliding Underline',
      cat: 'navigation',
      tags: ['menu', 'indicator', 'js'],
      desc: 'Горизонтальное меню с подчёркиванием, которое переезжает к активному пункту. Линия шире текста и смещается плавно.',
      added: '2026-11-13',
      pop: 87,
      height: 240,
      notes: ['Индикатор позиционируется в JS', 'Меняется при клике и наведении', 'Разделитель счётчика справа'],
      html: `<nav class="ulnav" aria-label="Разделы">
  <div class="ulnav__list">
    <button class="ulnav__item is-active" type="button" data-i="0">Обзор</button>
    <button class="ulnav__item" type="button" data-i="1">Компоненты</button>
    <button class="ulnav__item" type="button" data-i="2">Токены</button>
    <button class="ulnav__item" type="button" data-i="3">Журнал</button>
    <span class="ulnav__line" aria-hidden="true"></span>
  </div>
  <span class="ulnav__count">04 / 12</span>
</nav>`,
      css: `.ulnav{
  display:flex;
  align-items:center;
  gap:26px;
  padding:6px 4px;
  border-bottom:1px solid #C7B9A2;
  font-family:'IBM Plex Mono',monospace;
}
.ulnav__list{display:flex;gap:4px;position:relative}
.ulnav__item{
  padding:12px 10px 15px;
  border:0;
  background:none;
  color:#756E61;
  font-family:'IBM Plex Mono',monospace;
  font-size:10.5px;
  letter-spacing:.1em;
  text-transform:uppercase;
  cursor:pointer;
  transition:color .25s ease;
}
.ulnav__item:hover{color:#1D1B17}
.ulnav__item.is-active{color:#1D1B17}
.ulnav__line{
  position:absolute;
  bottom:-1px;
  left:0;
  height:2px;
  width:0;
  background:#BC5233;
  transition:left .4s cubic-bezier(.16,1,.3,1), width .4s cubic-bezier(.16,1,.3,1);
}
.ulnav__count{
  margin-left:auto;
  font-family:'IBM Plex Mono',monospace;
  font-size:9px;
  letter-spacing:.1em;
  color:#A1988A;
  white-space:nowrap;
}`,
      js: `const nav = root.querySelector('.ulnav');
const line = root.querySelector('.ulnav__line');
const items = Array.from(root.querySelectorAll('.ulnav__item'));

function move(el) {
  line.style.left = el.offsetLeft + 'px';
  line.style.width = el.offsetWidth + 'px';
}
items.forEach((item) => {
  item.addEventListener('click', () => {
    items.forEach((x) => x.classList.remove('is-active'));
    item.classList.add('is-active');
    move(item);
  });
});
move(items[0]);`
    },

    {
      id: 'nav-burger',
      name: 'Burger Morph',
      cat: 'navigation',
      tags: ['burger', 'menu', 'motion'],
      desc: 'Кнопка-бургер, которая складывается в крестик и раскрывает вертикальное меню под собой. Ширина панели фиксирована.',
      added: '2026-11-09',
      pop: 81,
      height: 300,
      notes: ['Две линии превращаются в крестик', 'Панель раскрывается по высоте', 'Пункты въезжают с задержкой'],
      html: `<div class="bmenu">
  <button class="bm" type="button" aria-expanded="false" aria-label="Открыть меню">
    <span></span><span></span>
  </button>
  <nav class="bmenu__panel">
    <a href="#">Каталог <i>12</i></a>
    <a href="#">Категории <i>15</i></a>
    <a href="#">Избранное <i>04</i></a>
    <a href="#">Настройки <i>→</i></a>
  </nav>
</div>`,
      css: `.bmenu{
  width:250px;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
}
.bm{
  display:flex;
  flex-direction:column;
  justify-content:center;
  gap:6px;
  width:52px;
  height:52px;
  padding:0 14px;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  cursor:pointer;
  transition:background .25s ease;
}
.bm:hover{background:#EDE4D4}
.bm span{
  width:100%;
  height:1.5px;
  background:#1D1B17;
  transition:transform .35s cubic-bezier(.16,1,.3,1), opacity .2s ease;
}
.bmenu.is-open .bm span:first-child{transform:translateY(3.75px) rotate(45deg)}
.bmenu.is-open .bm span:last-child{transform:translateY(-3.75px) rotate(-45deg)}
.bmenu__panel{
  display:grid;
  grid-template-rows:0fr;
  transition:grid-template-rows .4s cubic-bezier(.16,1,.3,1);
  background:#EDE4D4;
  border:1px solid transparent;
  margin-top:-1px;
}
.bmenu__panel > *{overflow:hidden}
.bmenu.is-open .bmenu__panel{grid-template-rows:1fr;border-color:#1D1B17}
.bmenu__panel a{
  display:flex;
  justify-content:space-between;
  align-items:baseline;
  padding:12px 16px;
  border-bottom:1px solid #D9CDB9;
  font-size:13px;
  color:#1D1B17;
  text-decoration:none;
  opacity:0;
  transform:translateY(-6px);
  transition:opacity .3s ease, transform .3s ease;
}
.bmenu__panel a:last-child{border-bottom:0}
.bmenu.is-open .bmenu__panel a{opacity:1;transform:none}
.bmenu.is-open .bmenu__panel a:nth-child(2){transition-delay:.05s}
.bmenu.is-open .bmenu__panel a:nth-child(3){transition-delay:.1s}
.bmenu.is-open .bmenu__panel a:nth-child(4){transition-delay:.15s}
.bmenu__panel a:hover{color:#BC5233}
.bmenu__panel i{
  font-family:'IBM Plex Mono',monospace;
  font-size:9px;
  font-style:normal;
  color:#A1988A;
}`,
      js: `const box = root.querySelector('.bmenu');
const btn = root.querySelector('.bm');
btn.addEventListener('click', () => {
  const open = box.classList.toggle('is-open');
  btn.setAttribute('aria-expanded', String(open));
  btn.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
});`
    },

    {
      id: 'nav-segmented',
      name: 'Segmented Tabs',
      cat: 'navigation',
      tags: ['tabs', 'switch', 'js'],
      desc: 'Сегментированный переключатель на три режима с плашкой, которая скользит под выбранной вкладкой.',
      added: '2026-11-07',
      pop: 84,
      height: 250,
      notes: ['Плашка двигается по offsetLeft', 'Контент меняется без перезагрузки', 'Кнопки с aria-selected'],
      html: `<div class="seg">
  <div class="seg__bar" role="tablist">
    <span class="seg__thumb" aria-hidden="true"></span>
    <button role="tab" aria-selected="true" type="button">День</button>
    <button role="tab" aria-selected="false" type="button">Месяц</button>
    <button role="tab" aria-selected="false" type="button">Год</button>
  </div>
  <div class="seg__panel">
    <b data-seg-num>1 240</b>
    <span data-seg-label>посещений сегодня</span>
  </div>
</div>`,
      css: `.seg{
  width:300px;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
}
.seg__bar{
  position:relative;
  display:grid;
  grid-template-columns:repeat(3,1fr);
  background:#E3D7C2;
  border:1px solid #1D1B17;
  padding:3px;
}
.seg__thumb{
  position:absolute;
  top:3px;
  bottom:3px;
  left:3px;
  width:calc((100% - 6px) / 3);
  background:#1D1B17;
  transition:transform .4s cubic-bezier(.16,1,.3,1);
}
.seg__bar button{
  position:relative;
  z-index:1;
  padding:9px 0;
  border:0;
  background:none;
  font-family:'IBM Plex Mono',monospace;
  font-size:9.5px;
  letter-spacing:.1em;
  text-transform:uppercase;
  color:#47433B;
  cursor:pointer;
  transition:color .3s ease;
}
.seg__bar button[aria-selected="true"]{color:#F4EEE4}
.seg__panel{
  margin-top:16px;
  padding:16px;
  border:1px solid #C7B9A2;
  border-left:2px solid #BC5233;
  background:#FBF7EF;
}
.seg__panel b{
  display:block;
  font-family:'Archivo',sans-serif;
  font-size:34px;
  font-weight:800;
  letter-spacing:-.04em;
  line-height:1;
}
.seg__panel span{
  display:block;
  font-family:'IBM Plex Mono',monospace;
  font-size:9px;
  letter-spacing:.1em;
  text-transform:uppercase;
  color:#756E61;
  margin-top:5px;
}`,
      js: `const buttons = Array.from(root.querySelectorAll('.seg__bar button'));
const thumb = root.querySelector('.seg__thumb');
const num = root.querySelector('[data-seg-num]');
const label = root.querySelector('[data-seg-label]');
const data = [['1 240', 'посещений сегодня'], ['31 800', 'за последние 30 дней'], ['284 000', 'за год']];

buttons.forEach((btn, i) => {
  btn.addEventListener('click', () => {
    buttons.forEach((b) => b.setAttribute('aria-selected', 'false'));
    btn.setAttribute('aria-selected', 'true');
    thumb.style.transform = 'translateX(' + (i * 100) + '%)';
    num.textContent = data[i][0];
    label.textContent = data[i][1];
  });
});`
    },

    {
      id: 'nav-dropdown',
      name: 'Quiet Dropdown',
      cat: 'navigation',
      tags: ['dropdown', 'menu', 'js'],
      desc: 'Выпадающее меню с заголовком, группами и клавиатурной навигацией. Закрывается по клику вне области.',
      added: '2026-11-05',
      pop: 79,
      height: 320,
      notes: ['Один список, несколько групп', 'Закрытие по клику вне', 'Шеврон поворачивается'],
      html: `<div class="dd">
  <button class="dd__btn" type="button" aria-expanded="false">
    Действия
    <svg viewBox="0 0 12 12" aria-hidden="true"><path d="m2 4.5 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>
  </button>
  <div class="dd__menu">
    <span class="dd__head">Компонент</span>
    <button type="button">Редактировать</button>
    <button type="button">Дублировать</button>
    <button type="button">Экспорт кода</button>
    <span class="dd__head">Опасная зона</span>
    <button class="dd__danger" type="button">Удалить</button>
  </div>
</div>`,
      css: `.dd{
  position:relative;
  width:220px;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
}
.dd__btn{
  display:flex;
  align-items:center;
  justify-content:space-between;
  width:100%;
  padding:12px 14px;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  font-family:'IBM Plex Mono',monospace;
  font-size:10px;
  letter-spacing:.12em;
  text-transform:uppercase;
  cursor:pointer;
  transition:background .25s ease;
}
.dd__btn svg{width:12px;height:12px;transition:transform .3s ease}
.dd__btn:hover{background:#EDE4D4}
.dd.is-open .dd__btn svg{transform:rotate(180deg)}
.dd__menu{
  position:absolute;
  left:0;right:0;
  top:calc(100% + 6px);
  z-index:5;
  background:#FBF7EF;
  border:1px solid #1D1B17;
  box-shadow:6px 6px 0 rgba(29,27,23,.12);
  padding:6px;
  opacity:0;
  transform:translateY(-6px);
  pointer-events:none;
  transition:opacity .2s ease, transform .25s cubic-bezier(.16,1,.3,1);
}
.dd.is-open .dd__menu{opacity:1;transform:none;pointer-events:auto}
.dd__head{
  display:block;
  padding:6px 8px 4px;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.12em;
  text-transform:uppercase;
  color:#A1988A;
}
.dd__menu button{
  display:block;
  width:100%;
  text-align:left;
  padding:8px;
  border:0;
  background:none;
  font-size:12px;
  color:#1D1B17;
  cursor:pointer;
}
.dd__menu button:hover{background:#EDE4D4}
.dd__menu .dd__danger:hover{background:#BC5233;color:#FBF7EF}`,
      js: `const dd = root.querySelector('.dd');
const btn = root.querySelector('.dd__btn');

function close() {
  dd.classList.remove('is-open');
  btn.setAttribute('aria-expanded', 'false');
}
btn.addEventListener('click', () => {
  const open = dd.classList.toggle('is-open');
  btn.setAttribute('aria-expanded', String(open));
});
root.addEventListener('click', (e) => {
  if (dd.classList.contains('is-open') && !e.composedPath().includes(dd)) close();
});
root.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') close();
});
root.querySelectorAll('.dd__menu button').forEach((b) => b.addEventListener('click', close));`
    },

    {
      id: 'nav-sidebar',
      name: 'Index Sidebar',
      cat: 'navigation',
      tags: ['sidebar', 'active', 'icons'],
      desc: 'Вертикальный индекс с номерами разделов и счётчиками. Активный пункт получает тёмную плашку и акцентную метку.',
      added: '2026-11-01',
      pop: 73,
      height: 300,
      notes: ['Активное состояние по клику', 'Номера разделов как графика', 'Пункт с hover-сдвигом'],
      html: `<nav class="sb" aria-label="Разделы документации">
  <span class="sb__title">Документация</span>
  <button class="sb__item is-active" type="button"><i>01</i>Начало работы<span>8</span></button>
  <button class="sb__item" type="button"><i>02</i>Токены<span>14</span></button>
  <button class="sb__item" type="button"><i>03</i>Компоненты<span>149</span></button>
  <button class="sb__item" type="button"><i>04</i>Публикация<span>3</span></button>
</nav>`,
      css: `.sb{
  width:240px;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  padding:8px;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
}
.sb__title{
  display:block;
  padding:6px 8px 12px;
  font-family:'IBM Plex Mono',monospace;
  font-size:8.5px;
  letter-spacing:.14em;
  text-transform:uppercase;
  color:#A1988A;
  border-bottom:1px solid #D9CDB9;
  margin-bottom:6px;
}
.sb__item{
  display:flex;
  align-items:center;
  gap:9px;
  width:100%;
  padding:10px 9px;
  border:0;
  background:none;
  color:#47433B;
  text-align:left;
  font-size:12.5px;
  cursor:pointer;
  transition:background .2s ease, color .2s ease, padding .25s ease;
}
.sb__item i{
  font-style:normal;
  font-family:'IBM Plex Mono',monospace;
  font-size:8.5px;
  color:#A1988A;
  transition:color .2s ease;
}
.sb__item span{
  margin-left:auto;
  font-family:'IBM Plex Mono',monospace;
  font-size:9px;
  color:#A1988A;
}
.sb__item:hover{background:#EDE4D4;padding-left:13px}
.sb__item.is-active{background:#1D1B17;color:#F4EEE4}
.sb__item.is-active i{color:#D89A4C}
.sb__item.is-active span{color:#A1988A}`,
      js: `const items = Array.from(root.querySelectorAll('.sb__item'));
items.forEach((item) => item.addEventListener('click', () => {
  items.forEach((x) => x.classList.remove('is-active'));
  item.classList.add('is-active');
}));`
    },

    {
      id: 'nav-breadcrumbs',
      name: 'Breadcrumb Ruler',
      cat: 'navigation',
      tags: ['breadcrumbs', 'path', 'minimal'],
      desc: 'Хлебные крошки с тонкими линейками между уровнями и текущей страницей в виде акцентной плашки.',
      added: '2026-10-25',
      pop: 61,
      height: 180,
      notes: ['Линия между уровнями', 'Текущая страница выделена', 'Крошки не ломаются на мобильных'],
      html: `<nav class="crumbs" aria-label="Хлебные крошки">
  <a href="#">Главная</a>
  <span class="crumbs__sep" aria-hidden="true"></span>
  <a href="#">Библиотека</a>
  <span class="crumbs__sep" aria-hidden="true"></span>
  <a href="#">Кнопки</a>
  <span class="crumbs__sep" aria-hidden="true"></span>
  <span class="crumbs__cur" aria-current="page">Sweep Fill</span>
</nav>`,
      css: `.crumbs{
  display:flex;
  align-items:center;
  flex-wrap:wrap;
  gap:9px;
  padding:12px 14px;
  border:1px solid #C7B9A2;
  background:#FBF7EF;
  font-family:'IBM Plex Mono',monospace;
  font-size:9.5px;
  letter-spacing:.06em;
  text-transform:uppercase;
  max-width:420px;
}
.crumbs a{color:#756E61;text-decoration:none;transition:color .2s ease}
.crumbs a:hover{color:#BC5233}
.crumbs__sep{
  width:14px;
  height:1px;
  background:#C7B9A2;
}
.crumbs__cur{
  background:#1D1B17;
  color:#F4EEE4;
  padding:3px 7px;
}`
    },

    {
      id: 'nav-pagination',
      name: 'Square Pager',
      cat: 'navigation',
      tags: ['pagination', 'pages', 'js'],
      desc: 'Пагинация с квадратными ячейками, многоточием и активной страницей в терракоте. Клик меняет текущую страницу.',
      added: '2026-10-22',
      pop: 64,
      height: 170,
      notes: ['Работает с клавиатуры', 'Отключает крайние стрелки', 'Активная ячейка инвертирована'],
      html: `<nav class="pager" aria-label="Страницы">
  <button class="pager__btn" type="button" data-step="-1" aria-label="Назад">←</button>
  <div class="pager__nums">
    <button type="button" class="is-active">1</button>
    <button type="button">2</button>
    <button type="button">3</button>
    <span class="pager__dots">…</span>
    <button type="button">18</button>
  </div>
  <button class="pager__btn" type="button" data-step="1" aria-label="Вперёд">→</button>
</nav>`,
      css: `.pager{
  display:flex;
  align-items:center;
  gap:6px;
  font-family:'IBM Plex Mono',monospace;
}
.pager__nums{display:flex;gap:6px}
.pager button{
  min-width:38px;
  height:38px;
  padding:0 8px;
  border:1px solid #C7B9A2;
  background:#FBF7EF;
  color:#47433B;
  font-family:'IBM Plex Mono',monospace;
  font-size:11px;
  cursor:pointer;
  transition:background .2s ease, color .2s ease, border-color .2s ease;
}
.pager button:hover{border-color:#1D1B17;color:#1D1B17}
.pager__nums button.is-active{background:#BC5233;border-color:#BC5233;color:#FBF7EF}
.pager__dots{
  display:grid;
  place-items:center;
  min-width:22px;
  color:#A1988A;
}`
    },

    {
      id: 'nav-steps',
      name: 'Step Ruler',
      cat: 'navigation',
      tags: ['steps', 'progress', 'wizard'],
      desc: 'Шаги оформления с вертикальной линией прогресса. Пройденные шаги отмечаются квадратом, текущий — акцентом.',
      added: '2026-10-28',
      pop: 69,
      height: 300,
      notes: ['Линия заполняется по клику', 'Номера заменяются на галочки', 'Подпись у каждого шага'],
      html: `<div class="steps">
  <div class="steps__bar"><i></i></div>
  <ol>
    <li class="is-done"><span></span><div><b>Корзина</b><small>3 товара</small></div></li>
    <li class="is-current"><span></span><div><b>Доставка</b><small>адрес и сроки</small></div></li>
    <li><span></span><div><b>Оплата</b><small>карта или счёт</small></div></li>
    <li><span></span><div><b>Готово</b><small>подтверждение</small></div></li>
  </ol>
</div>`,
      css: `.steps{
  position:relative;
  width:250px;
  padding-left:6px;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
}
.steps ol{display:grid;gap:22px}
.steps li{
  position:relative;
  display:flex;
  gap:14px;
  align-items:flex-start;
  cursor:pointer;
  padding-left:0;
}
.steps li span{
  position:relative;
  z-index:1;
  width:14px;
  height:14px;
  margin-top:3px;
  border:1px solid #1D1B17;
  background:#F4EEE4;
  flex:none;
  transition:background .3s ease;
}
.steps li.is-done span{background:#1D1B17}
.steps li.is-current span{background:#BC5233;border-color:#BC5233;box-shadow:0 0 0 3px #F4EEE4}
.steps li b{display:block;font-size:13px;font-weight:600;letter-spacing:-.01em;transition:color .25s ease}
.steps li small{display:block;font-family:'IBM Plex Mono',monospace;font-size:8.5px;letter-spacing:.08em;text-transform:uppercase;color:#A1988A;margin-top:2px}
.steps li.is-current b{color:#BC5233}
.steps li:not(.is-current):not(.is-done):hover b{color:#BC5233}
.steps__bar{
  position:absolute;
  left:12.5px;
  top:8px;
  bottom:20px;
  width:1px;
  background:#D9CDB9;
}
.steps__bar i{
  display:block;
  width:100%;
  height:40%;
  background:#1D1B17;
  transition:height .4s cubic-bezier(.16,1,.3,1);
}`,
      js: `const steps = Array.from(root.querySelectorAll('.steps li'));
const bar = root.querySelector('.steps__bar i');

function update(index) {
  steps.forEach((li, i) => {
    li.classList.toggle('is-done', i < index);
    li.classList.toggle('is-current', i === index);
  });
  bar.style.height = (index * (100 / (steps.length - 1))) + '%';
}
steps.forEach((li, i) => li.addEventListener('click', () => update(i)));`
    },

    {
      id: 'nav-mega',
      name: 'Mega Panel',
      cat: 'navigation',
      tags: ['menu', 'columns', 'hover'],
      desc: 'Мега-меню в три колонки, раскрывающееся по наведению. Столбцы сгруппированы, снизу — выделенная ссылка.',
      added: '2026-11-02',
      pop: 75,
      height: 320,
      notes: ['Открытие по :hover и :focus-within', 'Три смысловые колонки', 'Подвал панели с акцентной ссылкой'],
      html: `<div class="mega">
  <button class="mega__trigger" type="button">Каталог <span>▾</span></button>
  <div class="mega__panel">
    <div>
      <span>Основа</span>
      <a href="#">Кнопки</a><a href="#">Формы</a><a href="#">Навигация</a>
    </div>
    <div>
      <span>Поверхность</span>
      <a href="#">Карточки</a><a href="#">Фоны</a><a href="#">Таблицы</a>
    </div>
    <div>
      <span>Движение</span>
      <a href="#">Анимации</a><a href="#">Слайдеры</a><a href="#">Наведение</a>
    </div>
    <div class="mega__foot"><b>149 компонентов</b><a href="#">Смотреть всё →</a></div>
  </div>
</div>`,
      css: `.mega{
  position:relative;
  width:230px;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
}
.mega__trigger{
  display:flex;
  align-items:center;
  gap:8px;
  padding:11px 14px;
  width:100%;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  font-family:'IBM Plex Mono',monospace;
  font-size:10px;
  letter-spacing:.12em;
  text-transform:uppercase;
  cursor:default;
}
.mega__trigger span{color:#BC5233}
.mega:hover .mega__trigger,
.mega:focus-within .mega__trigger{background:#1D1B17;color:#F4EEE4}
.mega__panel{
  position:absolute;
  top:calc(100% + 4px);
  left:0;
  right:-190px;
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:0;
  background:#FBF7EF;
  border:1px solid #1D1B17;
  padding:16px;
  opacity:0;
  visibility:hidden;
  transform:translateY(-8px);
  transition:opacity .25s ease, transform .3s cubic-bezier(.16,1,.3,1), visibility .25s;
  box-shadow:8px 8px 0 rgba(29,27,23,.14);
  z-index:5;
}
.mega:hover .mega__panel,
.mega:focus-within .mega__panel{opacity:1;visibility:visible;transform:none}
.mega__panel > div > span{
  display:block;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.14em;
  text-transform:uppercase;
  color:#A1988A;
  padding-bottom:8px;
  border-bottom:1px solid #D9CDB9;
  margin-bottom:8px;
}
.mega__panel a{
  display:block;
  font-size:12px;
  color:#47433B;
  padding:4px 0;
  text-decoration:none;
}
.mega__panel a:hover{color:#BC5233}
.mega__panel > div{padding-right:12px}
.mega__foot{
  grid-column:1 / -1;
  display:flex;
  justify-content:space-between;
  align-items:center;
  margin-top:14px;
  padding-top:10px;
  border-top:1px solid #1D1B17;
  font-family:'IBM Plex Mono',monospace;
  font-size:9px;
  letter-spacing:.06em;
}
.mega__foot b{color:#BC5233;font-weight:400}
.mega__foot a{font-size:9px;color:#1D1B17}`
    },

    {
      id: 'nav-bottom',
      name: 'Bottom Bar',
      cat: 'navigation',
      tags: ['mobile', 'tabbar', 'icons'],
      desc: 'Мобильная нижняя навигация на четыре пункта с плавающим индикатором. Активный пункт поднимает иконку.',
      added: '2026-11-16',
      pop: 88,
      height: 220,
      notes: ['Индикатор над активной иконкой', 'Иконки нарисованы на SVG', 'Счётчик у избранного'],
      html: `<nav class="botbar" aria-label="Мобильная навигация">
  <span class="botbar__ind" aria-hidden="true"></span>
  <button class="is-active" type="button">
    <svg viewBox="0 0 20 20"><path d="M3 9.5 10 3l7 6.5V17H3z" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>
    <span>Главная</span>
  </button>
  <button type="button">
    <svg viewBox="0 0 20 20"><circle cx="8.5" cy="8.5" r="5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="m12.5 12.5 4 4" stroke="currentColor" stroke-width="1.4"/></svg>
    <span>Поиск</span>
  </button>
  <button type="button">
    <svg viewBox="0 0 20 20"><path d="M10 17S2.5 12.4 2.5 7.3A4.1 4.1 0 0 1 10 4.9a4.1 4.1 0 0 1 7.5 2.4C17.5 12.4 10 17 10 17Z" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>
    <span>Избранное</span>
    <i>4</i>
  </button>
  <button type="button">
    <svg viewBox="0 0 20 20"><circle cx="10" cy="7" r="3.2" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M4 17c.6-3 3-4.6 6-4.6s5.4 1.6 6 4.6" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>
    <span>Профиль</span>
  </button>
</nav>`,
      css: `.botbar{
  position:relative;
  display:grid;
  grid-template-columns:repeat(4,1fr);
  width:320px;
  background:#FBF7EF;
  border:1px solid #1D1B17;
  padding:6px 4px 8px;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
}
.botbar__ind{
  position:absolute;
  top:0;
  left:0;
  width:25%;
  height:2px;
  background:#BC5233;
  transition:transform .35s cubic-bezier(.16,1,.3,1);
}
.botbar button{
  position:relative;
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:4px;
  padding:6px 0;
  border:0;
  background:none;
  color:#A1988A;
  cursor:pointer;
  transition:color .25s ease;
}
.botbar button svg{width:19px;height:19px;transition:transform .3s cubic-bezier(.16,1,.3,1)}
.botbar button span{font-family:'IBM Plex Mono',monospace;font-size:7.5px;letter-spacing:.06em;text-transform:uppercase}
.botbar button.is-active{color:#1D1B17}
.botbar button.is-active svg{transform:translateY(-2px)}
.botbar button i{
  position:absolute;
  top:2px;right:calc(50% - 17px);
  font-style:normal;
  font-family:'IBM Plex Mono',monospace;
  font-size:7px;
  background:#BC5233;
  color:#FBF7EF;
  padding:1px 3px;
  line-height:1.3;
}`,
      js: `const bar = root.querySelector('.botbar');
const ind = root.querySelector('.botbar__ind');
const buttons = Array.from(bar.querySelectorAll('button'));
buttons.forEach((btn, i) => btn.addEventListener('click', () => {
  buttons.forEach((b) => b.classList.remove('is-active'));
  btn.classList.add('is-active');
  ind.style.transform = 'translateX(' + (i * 100) + '%)';
}));`
    }

  ]);
})();
