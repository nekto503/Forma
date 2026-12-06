/* ============================================================
   Cards — 11 компонентов
   ============================================================ */
(function () {
  FORMA.addComponents([

    {
      id: 'card-product',
      name: 'Geometric Product',
      cat: 'cards',
      tags: ['product', 'ecommerce', 'hover'],
      desc: 'Карточка товара без фотографии: геометрическая композиция вместо изображения, цена с зачёркнутой старой и кнопка быстрого добавления.',
      added: '2026-11-13',
      pop: 90,
      height: 300,
      notes: ['Изображение собрано из CSS-фигур', 'Кнопка появляется при наведении', 'Сетка 4:3 держит пропорции'],
      html: `<article class="prod">
  <div class="prod__media">
    <span class="prod__tag">Новое</span>
    <div class="prod__shape"></div>
    <div class="prod__shape prod__shape--2"></div>
    <div class="prod__shape prod__shape--3"></div>
    <button class="prod__add" type="button">+ В корзину</button>
  </div>
  <div class="prod__body">
    <h3>Стул «Сетка»</h3>
    <p>Дуб, сталь, 44 × 51 × 78 см</p>
    <div class="prod__row">
      <span class="prod__price">12 400 ₽</span>
      <span class="prod__old">15 900 ₽</span>
    </div>
  </div>
</article>`,
      css: `.prod{
  width:300px;
  background:#FBF7EF;
  border:1px solid #1D1B17;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
}
.prod__media{
  position:relative;
  aspect-ratio:4/3;
  background:#EDE4D4;
  border-bottom:1px solid #1D1B17;
  overflow:hidden;
}
.prod__tag{
  position:absolute;
  top:10px;left:10px;
  z-index:2;
  background:#1D1B17;
  color:#F4EEE4;
  font-family:'IBM Plex Mono',monospace;
  font-size:8.5px;
  letter-spacing:.12em;
  text-transform:uppercase;
  padding:4px 7px;
}
.prod__shape{
  position:absolute;
  left:50%;top:50%;
  width:88px;height:88px;
  background:#BC5233;
  transform:translate(-58%,-52%);
  transition:transform .5s cubic-bezier(.16,1,.3,1);
}
.prod__shape--2{
  width:88px;height:88px;
  border:1px solid #1D1B17;
  background:transparent;
  transform:translate(-42%,-42%);
  transition-delay:.04s;
}
.prod__shape--3{
  width:8px;height:150px;
  background:#D89A4C;
  transform:translate(-50%,-50%) rotate(24deg);
  transition-delay:.08s;
}
.prod__media:hover .prod__shape{transform:translate(-58%,-60%) rotate(-6deg)}
.prod__media:hover .prod__shape--2{transform:translate(-34%,-34%) rotate(4deg)}
.prod__media:hover .prod__shape--3{transform:translate(-50%,-50%) rotate(40deg)}
.prod__add{
  position:absolute;
  left:0;right:0;bottom:0;
  padding:11px;
  border:0;
  background:#1D1B17;
  color:#F4EEE4;
  font-family:'IBM Plex Mono',monospace;
  font-size:10px;
  letter-spacing:.1em;
  text-transform:uppercase;
  cursor:pointer;
  transform:translateY(101%);
  transition:transform .35s cubic-bezier(.16,1,.3,1), background .2s ease;
}
.prod__media:hover .prod__add{transform:none}
.prod__add:hover{background:#BC5233}
.prod__body{padding:14px 16px 16px}
.prod__body h3{font-size:17px;font-weight:600;letter-spacing:-.02em;line-height:1.2}
.prod__body p{font-size:11.5px;color:#756E61;margin-top:3px}
.prod__row{display:flex;align-items:baseline;gap:9px;margin-top:12px}
.prod__price{font-family:'IBM Plex Mono',monospace;font-size:14px}
.prod__old{font-family:'IBM Plex Mono',monospace;font-size:10.5px;color:#A1988A;text-decoration:line-through}`
    },

    {
      id: 'card-editorial',
      name: 'Editorial Index',
      cat: 'cards',
      tags: ['article', 'typography', 'hover'],
      desc: 'Редакционная карточка статьи: номер выпуска, рубрика, антиквенный заголовок и линия, которая растёт при наведении.',
      added: '2026-11-12',
      pop: 82,
      height: 290,
      notes: ['Смешанная типографика: гротеск + антиква', 'Номер выпуска как графический акцент', 'Стрелка сдвигается вместе с линией'],
      html: `<article class="edit">
  <header>
    <span class="edit__num">041</span>
    <span class="edit__cat">Типографика</span>
  </header>
  <h3>Как ритм<br>превращает <em>текст</em><br>в композицию</h3>
  <p>Семь правил межбуквенных интервалов, которые незаметно держат страницу.</p>
  <footer>
    <span>6 мин чтения</span>
    <span class="edit__arrow" aria-hidden="true">→</span>
  </footer>
</article>`,
      css: `.edit{
  position:relative;
  width:300px;
  padding:20px 22px 18px;
  background:#FBF7EF;
  border:1px solid #1D1B17;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
  transition:background .35s ease;
  cursor:pointer;
}
.edit:hover{background:#EDE4D4}
.edit header{
  display:flex;
  justify-content:space-between;
  align-items:center;
  padding-bottom:10px;
  border-bottom:1px solid #C7B9A2;
  margin-bottom:14px;
}
.edit__num{
  font-family:'IBM Plex Mono',monospace;
  font-size:10px;
  letter-spacing:.1em;
  color:#BC5233;
}
.edit__cat{
  font-family:'IBM Plex Mono',monospace;
  font-size:9px;
  letter-spacing:.12em;
  text-transform:uppercase;
  color:#756E61;
}
.edit h3{
  font-family:'Archivo',sans-serif;
  font-size:23px;
  line-height:1.02;
  font-weight:700;
  letter-spacing:-.03em;
}
.edit h3 em{
  font-family:'Instrument Serif',serif;
  font-style:italic;
  font-weight:400;
  color:#BC5233;
}
.edit p{
  font-size:11.5px;
  line-height:1.5;
  color:#756E61;
  margin-top:10px;
  max-width:24ch;
}
.edit footer{
  display:flex;
  justify-content:space-between;
  align-items:center;
  margin-top:16px;
  padding-top:11px;
  border-top:1px solid #C7B9A2;
  font-family:'IBM Plex Mono',monospace;
  font-size:9px;
  letter-spacing:.08em;
  text-transform:uppercase;
  color:#756E61;
}
.edit__arrow{font-size:17px;line-height:1;color:#1D1B17;transition:transform .35s cubic-bezier(.16,1,.3,1)}
.edit:hover .edit__arrow{transform:translateX(6px)}`
    },

    {
      id: 'card-flip',
      name: 'Flip Card',
      cat: 'cards',
      tags: ['3d', 'flip', 'js'],
      desc: 'Карточка переворачивается на 180° и показывает обратную сторону с описанием и ссылкой. Клик — для тач-устройств.',
      added: '2026-11-08',
      pop: 85,
      height: 280,
      notes: ['perspective 1000px на контейнере', 'Стороны с backface-visibility', 'Клик переключает класс is-flipped'],
      html: `<div class="flip" tabindex="0" role="button" aria-label="Перевернуть карточку">
  <div class="flip__in">
    <div class="flip__side flip__front">
      <span class="flip__idx">F / 02</span>
      <h3>Материал<br>и свет</h3>
      <span class="flip__hint">нажмите →</span>
    </div>
    <div class="flip__side flip__back">
      <p>Тёплый бетон, молочный фон и один акцент. Три материала, которых достаточно для целого интерфейса.</p>
      <a href="#">Читать заметку →</a>
    </div>
  </div>
</div>`,
      css: `.flip{
  width:260px;
  height:210px;
  perspective:1000px;
  cursor:pointer;
  outline-offset:4px;
}
.flip__in{
  position:relative;
  width:100%;
  height:100%;
  transform-style:preserve-3d;
  transition:transform .7s cubic-bezier(.7,0,.3,1);
}
.flip.is-flipped .flip__in{transform:rotateY(180deg)}
.flip__side{
  position:absolute;
  inset:0;
  padding:20px;
  border:1px solid #1D1B17;
  backface-visibility:hidden;
  -webkit-backface-visibility:hidden;
  display:flex;
  flex-direction:column;
  justify-content:space-between;
  font-family:'IBM Plex Sans',sans-serif;
}
.flip__front{background:#1D1B17;color:#F4EEE4}
.flip__back{background:#BC5233;color:#FBF7EF;transform:rotateY(180deg)}
.flip__idx{font-family:'IBM Plex Mono',monospace;font-size:9px;letter-spacing:.12em;color:#D89A4C}
.flip__front h3{font-family:'Archivo',sans-serif;font-size:30px;line-height:.95;font-weight:800;letter-spacing:-.03em}
.flip__hint{font-family:'IBM Plex Mono',monospace;font-size:9px;letter-spacing:.1em;text-transform:uppercase;color:#A1988A}
.flip__back p{font-size:13.5px;line-height:1.5}
.flip__back a{
  font-family:'IBM Plex Mono',monospace;
  font-size:10px;
  letter-spacing:.1em;
  text-transform:uppercase;
  color:#FBF7EF;
  border-bottom:1px solid rgba(251,247,239,.5);
  padding-bottom:3px;
  width:fit-content;
}`,
      js: `const card = root.querySelector('.flip');
card.addEventListener('click', () => card.classList.toggle('is-flipped'));
card.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    card.classList.toggle('is-flipped');
  }
});`
    },

    {
      id: 'card-pricing',
      name: 'Plan Slab',
      cat: 'cards',
      tags: ['pricing', 'saas', 'list'],
      desc: 'Тарифный блок с крупной ценой в углу, списком возможностей и кнопкой, которая инвертирует всю карточку при наведении.',
      added: '2026-10-30',
      pop: 77,
      height: 320,
      notes: ['Цена вынесена в отдельную строку', 'Список с квадратными маркерами', 'Инверсия фона на hover'],
      html: `<div class="plan">
  <div class="plan__top">
    <span class="plan__name">Студия</span>
    <span class="plan__period">/ мес</span>
  </div>
  <div class="plan__price">2 400<small>₽</small></div>
  <ul>
    <li>Неограниченные проекты</li>
    <li>Экспорт в SVG и PNG</li>
    <li>Совместная работа</li>
  </ul>
  <button type="button">Подключить</button>
</div>`,
      css: `.plan{
  width:290px;
  padding:20px;
  background:#FBF7EF;
  border:1px solid #1D1B17;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
  transition:background .35s ease, color .35s ease;
}
.plan:hover{background:#1D1B17;color:#F4EEE4}
.plan__top{display:flex;align-items:baseline;justify-content:space-between}
.plan__name{font-family:'IBM Plex Mono',monospace;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:#BC5233}
.plan__period{font-family:'IBM Plex Mono',monospace;font-size:9px;color:#756E61}
.plan__price{
  font-family:'Archivo',sans-serif;
  font-size:52px;
  font-weight:800;
  letter-spacing:-.05em;
  line-height:1;
  margin:14px 0 4px;
}
.plan__price small{font-size:18px;font-weight:500;margin-left:2px;vertical-align:6px}
.plan ul{margin:16px 0 20px;display:grid;gap:8px}
.plan li{
  position:relative;
  padding-left:16px;
  font-size:12px;
  color:#47433B;
  transition:color .35s ease;
}
.plan:hover li{color:#D9CDB9}
.plan li::before{
  content:"";
  position:absolute;
  left:0;top:6px;
  width:6px;height:6px;
  background:#BC5233;
  transition:background .35s ease;
}
.plan:hover li::before{background:#D89A4C}
.plan button{
  width:100%;
  padding:11px;
  border:1px solid #1D1B17;
  background:transparent;
  color:inherit;
  font-family:'IBM Plex Mono',monospace;
  font-size:10px;
  letter-spacing:.14em;
  text-transform:uppercase;
  cursor:pointer;
  transition:background .25s ease, color .25s ease, border-color .25s ease;
}
.plan button:hover{background:#BC5233;border-color:#BC5233;color:#FBF7EF}
.plan:hover button{border-color:#F4EEE4}`
    },

    {
      id: 'card-profile',
      name: 'Profile Slip',
      cat: 'cards',
      tags: ['profile', 'team', 'avatar'],
      desc: 'Компактная карточка участника: инициалы вместо фото, роль, две метрики и кнопка подписки с живым состоянием.',
      added: '2026-11-06',
      pop: 72,
      height: 300,
      notes: ['Аватар набран инициалами', 'Кнопка переключает подписку', 'Разделители вместо теней'],
      html: `<div class="pslip">
  <div class="pslip__head">
    <span class="pslip__ava">АК</span>
    <span class="pslip__status"><i></i>свободен</span>
  </div>
  <h3>Анна Ковалёва</h3>
  <p class="pslip__role">Дизайнер интерфейсов · Санкт-Петербург</p>
  <div class="pslip__stats">
    <div><b>38</b><span>проектов</span></div>
    <div><b>12</b><span>статей</span></div>
    <div><b>4.9</b><span>рейтинг</span></div>
  </div>
  <button class="pslip__btn" type="button" aria-pressed="false">Подписаться</button>
</div>`,
      css: `.pslip{
  width:300px;
  padding:18px;
  background:#FBF7EF;
  border:1px solid #1D1B17;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
}
.pslip__head{display:flex;justify-content:space-between;align-items:flex-start}
.pslip__ava{
  width:52px;height:52px;
  display:grid;place-items:center;
  background:#E3D7C2;
  border:1px solid #1D1B17;
  font-family:'Archivo',sans-serif;
  font-size:17px;
  font-weight:700;
  letter-spacing:.02em;
}
.pslip__status{
  display:flex;align-items:center;gap:5px;
  font-family:'IBM Plex Mono',monospace;
  font-size:8.5px;
  letter-spacing:.08em;
  text-transform:uppercase;
  color:#5C6748;
}
.pslip__status i{width:5px;height:5px;background:#5C6748;border-radius:50%}
.pslip h3{font-size:17px;font-weight:600;letter-spacing:-.02em;margin-top:14px}
.pslip__role{font-size:11px;color:#756E61;margin-top:2px}
.pslip__stats{
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:1px;
  background:#C7B9A2;
  border:1px solid #C7B9A2;
  margin:15px 0 13px;
}
.pslip__stats div{background:#FBF7EF;padding:8px 9px}
.pslip__stats b{display:block;font-family:'IBM Plex Mono',monospace;font-size:15px;letter-spacing:-.02em}
.pslip__stats span{font-size:9px;color:#756E61;text-transform:uppercase;letter-spacing:.06em}
.pslip__btn{
  width:100%;
  padding:10px;
  border:1px solid #1D1B17;
  background:#1D1B17;
  color:#F4EEE4;
  font-family:'IBM Plex Mono',monospace;
  font-size:10px;
  letter-spacing:.12em;
  text-transform:uppercase;
  cursor:pointer;
  transition:background .25s ease, color .25s ease;
}
.pslip__btn[aria-pressed="true"]{background:transparent;color:#1D1B17}
.pslip__btn:hover{background:#BC5233;color:#FBF7EF;border-color:#BC5233}`,
      js: `const btn = root.querySelector('.pslip__btn');
btn.addEventListener('click', () => {
  const on = btn.getAttribute('aria-pressed') === 'true';
  btn.setAttribute('aria-pressed', String(!on));
  btn.textContent = on ? 'Подписаться' : 'Вы подписаны';
});`
    },

    {
      id: 'card-stat',
      name: 'Stat Block',
      cat: 'cards',
      tags: ['metric', 'data', 'counter'],
      desc: 'Числовой блок с дельтой и микро-графиком из полос. Цифра считается при появлении — один раз, без повторов.',
      added: '2026-11-10',
      pop: 80,
      height: 250,
      notes: ['Анимация счётчика через requestAnimationFrame', 'Спарклайн из 12 колонок', 'Дельты в двух направлениях'],
      html: `<div class="stat">
  <span class="stat__label">Активные проекты</span>
  <div class="stat__num" data-to="248">0</div>
  <div class="stat__delta">+12,4% <span>к прошлому месяцу</span></div>
  <div class="stat__bars" aria-hidden="true">
    <i style="--h:38%"></i><i style="--h:52%"></i><i style="--h:44%"></i><i style="--h:61%"></i>
    <i style="--h:55%"></i><i style="--h:70%"></i><i style="--h:64%"></i><i style="--h:82%"></i>
    <i style="--h:74%"></i><i style="--h:90%"></i><i style="--h:86%"></i><i style="--h:100%"></i>
  </div>
</div>`,
      css: `.stat{
  width:270px;
  padding:18px 20px;
  background:#EDE4D4;
  border:1px solid #1D1B17;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
}
.stat__label{
  font-family:'IBM Plex Mono',monospace;
  font-size:9px;
  letter-spacing:.13em;
  text-transform:uppercase;
  color:#756E61;
}
.stat__num{
  font-family:'Archivo',sans-serif;
  font-size:56px;
  font-weight:800;
  line-height:1;
  letter-spacing:-.05em;
  margin:10px 0 6px;
  font-variant-numeric:tabular-nums;
}
.stat__delta{
  font-family:'IBM Plex Mono',monospace;
  font-size:11px;
  color:#5C6748;
  display:flex;
  gap:7px;
  align-items:baseline;
}
.stat__delta span{font-size:8.5px;color:#756E61;text-transform:uppercase;letter-spacing:.06em}
.stat__bars{
  display:flex;
  align-items:flex-end;
  gap:4px;
  height:44px;
  margin-top:14px;
  padding-top:10px;
  border-top:1px solid #C7B9A2;
}
.stat__bars i{
  flex:1;
  height:var(--h);
  background:#D8CAB2;
  transition:background .25s ease;
}
.stat__bars i:last-child{background:#BC5233}`,
      js: `const node = root.querySelector('[data-to]');
const target = Number(node.dataset.to);
let start = null;
function tick(t) {
  if (!start) start = t;
  const p = Math.min((t - start) / 900, 1);
  const eased = 1 - Math.pow(1 - p, 3);
  node.textContent = Math.round(target * eased);
  if (p < 1) requestAnimationFrame(tick);
}
requestAnimationFrame(tick);`
    },

    {
      id: 'card-horizontal',
      name: 'Horizontal Feature',
      cat: 'cards',
      tags: ['article', 'horizontal', 'feature'],
      desc: 'Горизонтальная карточка материала: слева геометрическая «обложка», справа текст с датой и тегом. Подходит для списков.',
      added: '2026-10-26',
      pop: 66,
      height: 250,
      notes: ['Гибкая сетка 38/62', 'Обложка из CSS-фигур', 'На мобильных складывается'],
      html: `<article class="hcard">
  <div class="hcard__media"><span>24</span></div>
  <div class="hcard__body">
    <div class="hcard__meta"><span>Практика</span><time>12 ноября</time></div>
    <h3>Плотность сетки важнее количества колонок</h3>
    <p>Разбираем, как 12-колоночная система ведёт себя на широких экранах.</p>
  </div>
</article>`,
      css: `.hcard{
  display:grid;
  grid-template-columns:112px minmax(0,1fr);
  width:360px;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
  overflow:hidden;
}
.hcard__media{
  position:relative;
  background:#BC5233;
  display:grid;
  place-items:center;
  border-right:1px solid #1D1B17;
}
.hcard__media::before{
  content:"";
  position:absolute;
  inset:14px;
  border:1px solid rgba(251,247,239,.45);
}
.hcard__media span{
  font-family:'Archivo',sans-serif;
  font-size:44px;
  font-weight:800;
  letter-spacing:-.05em;
  color:#FBF7EF;
}
.hcard__body{padding:14px 16px}
.hcard__meta{
  display:flex;
  justify-content:space-between;
  font-family:'IBM Plex Mono',monospace;
  font-size:8.5px;
  letter-spacing:.1em;
  text-transform:uppercase;
  color:#756E61;
}
.hcard h3{
  font-size:15px;
  font-weight:600;
  letter-spacing:-.02em;
  line-height:1.25;
  margin:8px 0 6px;
}
.hcard p{font-size:11px;line-height:1.45;color:#756E61}
@media (max-width:420px){
  .hcard{grid-template-columns:1fr;width:100%}
  .hcard__media{height:90px;border-right:0;border-bottom:1px solid #1D1B17}
}`
    },

    {
      id: 'card-expand',
      name: 'Expandable Brief',
      cat: 'cards',
      tags: ['accordion', 'expand', 'js'],
      desc: 'Карточка брифа, которая раскрывается по клику: заголовок остаётся, а под ним появляется список требований.',
      added: '2026-11-04',
      pop: 70,
      height: 320,
      notes: ['Высота анимируется через grid-rows', 'Меняется подпись кнопки', 'Работает по клику и с клавиатуры'],
      html: `<article class="xcard">
  <span class="xcard__tag">Бриф 07</span>
  <h3>Лендинг для мастерской керамики</h3>
  <p class="xcard__lead">Нужна спокойная страница с крупной типографикой и каталогом из 24 работ.</p>
  <div class="xcard__more" id="xmore">
    <ul>
      <li>Главная с историей мастерской</li>
      <li>Каталог с фильтром по технике</li>
      <li>Страница изделия и форма заказа</li>
      <li>Адаптив от 360px</li>
    </ul>
  </div>
  <button class="xcard__toggle" type="button" aria-expanded="false" aria-controls="xmore">Показать состав</button>
</article>`,
      css: `.xcard{
  width:300px;
  padding:18px;
  background:#FBF7EF;
  border:1px solid #1D1B17;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
}
.xcard__tag{
  font-family:'IBM Plex Mono',monospace;
  font-size:9px;
  letter-spacing:.12em;
  text-transform:uppercase;
  color:#BC5233;
}
.xcard h3{font-size:19px;font-weight:700;letter-spacing:-.025em;line-height:1.15;margin:7px 0 7px}
.xcard__lead{font-size:11.5px;line-height:1.5;color:#756E61}
.xcard__more{
  display:grid;
  grid-template-rows:0fr;
  transition:grid-template-rows .4s cubic-bezier(.16,1,.3,1);
}
.xcard__more > ul{
  overflow:hidden;
  border-top:1px solid transparent;
  margin-top:0;
  transition:margin .4s ease, border-color .4s ease;
}
.xcard__more li{
  font-size:11.5px;
  padding:7px 0 0 15px;
  position:relative;
  color:#47433B;
}
.xcard__more li::before{
  content:"";
  position:absolute;
  left:0;top:11px;
  width:5px;height:5px;
  background:#D89A4C;
}
.xcard.is-open .xcard__more{grid-template-rows:1fr}
.xcard.is-open .xcard__more > ul{margin-top:12px;border-color:#C7B9A2;padding-bottom:2px}
.xcard__toggle{
  margin-top:14px;
  padding:0;
  border:0;
  border-bottom:1px solid #1D1B17;
  background:none;
  font-family:'IBM Plex Mono',monospace;
  font-size:9.5px;
  letter-spacing:.12em;
  text-transform:uppercase;
  color:#1D1B17;
  cursor:pointer;
  padding-bottom:3px;
}
.xcard__toggle:hover{color:#BC5233;border-color:#BC5233}`,
      js: `const card = root.querySelector('.xcard');
const btn = root.querySelector('.xcard__toggle');
btn.addEventListener('click', () => {
  const open = card.classList.toggle('is-open');
  btn.setAttribute('aria-expanded', String(open));
  btn.textContent = open ? 'Свернуть' : 'Показать состав';
});`
    },

    {
      id: 'card-tilt',
      name: 'Tilt Surface',
      cat: 'cards',
      tags: ['3d', 'cursor', 'js'],
      desc: 'Плоскость реагирует на курсор наклоном в 3D и сдвигом блика. Угол ограничен, возврат — пружиной.',
      added: '2026-11-03',
      pop: 87,
      height: 280,
      notes: ['Наклон до 9 градусов', 'Блик следует за курсором', 'Сброс через transition'],
      html: `<div class="tilt">
  <div class="tilt__in">
    <span class="tilt__idx">S / 12</span>
    <h3>Плоскость<br>с глубиной</h3>
    <p>Лёгкий наклон делает плоскую карточку осязаемой.</p>
    <span class="tilt__glow" aria-hidden="true"></span>
  </div>
</div>`,
      css: `.tilt{
  width:280px;
  height:200px;
  perspective:800px;
}
.tilt__in{
  position:relative;
  width:100%;
  height:100%;
  padding:20px;
  background:#1D1B17;
  color:#F4EEE4;
  border:1px solid #1D1B17;
  transform-style:preserve-3d;
  transition:transform .4s cubic-bezier(.16,1,.3,1);
  overflow:hidden;
  font-family:'IBM Plex Sans',sans-serif;
  display:flex;
  flex-direction:column;
}
.tilt__idx{
  font-family:'IBM Plex Mono',monospace;
  font-size:9px;
  letter-spacing:.14em;
  color:#D89A4C;
}
.tilt h3{
  font-family:'Archivo',sans-serif;
  font-size:29px;
  font-weight:800;
  letter-spacing:-.03em;
  line-height:.98;
  margin-top:auto;
}
.tilt p{font-size:10.5px;color:#A1988A;margin-top:8px}
.tilt__glow{
  position:absolute;
  width:220px;height:220px;
  border-radius:50%;
  background:radial-gradient(circle,rgba(216,154,76,.28),transparent 65%);
  pointer-events:none;
  transform:translate(-50%,-50%);
  left:50%;top:50%;
  opacity:0;
  transition:opacity .3s ease;
}
.tilt:hover .tilt__glow{opacity:1}`,
      js: `const card = root.querySelector('.tilt');
const inner = root.querySelector('.tilt__in');
const glow = root.querySelector('.tilt__glow');

card.addEventListener('mousemove', (e) => {
  const r = card.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width;
  const py = (e.clientY - r.top) / r.height;
  inner.style.transform = 'rotateX(' + ((0.5 - py) * 14).toFixed(2) + 'deg) rotateY(' + ((px - 0.5) * 16).toFixed(2) + 'deg)';
  glow.style.left = (px * 100) + '%';
  glow.style.top = (py * 100) + '%';
});
card.addEventListener('mouseleave', () => {
  inner.style.transform = '';
});`
    },

    {
      id: 'card-ticket',
      name: 'Ticket Stub',
      cat: 'cards',
      tags: ['ticket', 'event', 'shape'],
      desc: 'Билет с вырезами по бокам и перфорацией. Собран на radial-gradient без изображений и SVG-масок.',
      added: '2026-10-19',
      pop: 78,
      height: 260,
      notes: ['Вырезы через radial-gradient', 'Пунктир — repeating-linear-gradient', 'Оторванный корешок справа'],
      html: `<div class="ticket">
  <div class="ticket__main">
    <span class="ticket__top">FORMA / EVENT</span>
    <h3>Конструктивизм<br>в интерфейсе</h3>
    <div class="ticket__row">
      <span>18 НОЯ · 19:00</span>
      <span>ЗАЛ B</span>
    </div>
  </div>
  <div class="ticket__stub">
    <span class="ticket__num">№ 041</span>
    <span class="ticket__rot">вход</span>
  </div>
</div>`,
      css: `.ticket{
  display:grid;
  grid-template-columns:1fr 66px;
  width:330px;
  background:#FBF7EF;
  border:1px solid #1D1B17;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
  position:relative;
  --notch: radial-gradient(circle at 0 50%, transparent 9px, #FBF7EF 9.5px);
  -webkit-mask:
    radial-gradient(circle at 0 50%, transparent 9px, #000 9.5px) left / 51% 100% no-repeat,
    radial-gradient(circle at 100% 50%, transparent 9px, #000 9.5px) right / 51% 100% no-repeat;
  mask:
    radial-gradient(circle at 0 50%, transparent 9px, #000 9.5px) left / 51% 100% no-repeat,
    radial-gradient(circle at 100% 50%, transparent 9px, #000 9.5px) right / 51% 100% no-repeat;
}
.ticket__main{padding:18px 16px 16px}
.ticket__top{
  font-family:'IBM Plex Mono',monospace;
  font-size:8.5px;
  letter-spacing:.16em;
  color:#BC5233;
}
.ticket h3{
  font-family:'Archivo',sans-serif;
  font-size:24px;
  font-weight:800;
  letter-spacing:-.03em;
  line-height:.98;
  margin:10px 0 18px;
}
.ticket__row{
  display:flex;
  gap:14px;
  padding-top:10px;
  border-top:1px solid #C7B9A2;
  font-family:'IBM Plex Mono',monospace;
  font-size:8.5px;
  letter-spacing:.08em;
  color:#47433B;
}
.ticket__stub{
  border-left:1px dashed #A1988A;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:space-between;
  padding:16px 6px;
  background:#EDE4D4;
  margin:8px 0;
}
.ticket__num{
  font-family:'IBM Plex Mono',monospace;
  font-size:9px;
  letter-spacing:.06em;
  writing-mode:vertical-rl;
}
.ticket__rot{
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.2em;
  text-transform:uppercase;
  color:#BC5233;
  writing-mode:vertical-rl;
  transform:rotate(180deg);
}`
    },

    {
      id: 'card-stack',
      name: 'Card Deck',
      cat: 'cards',
      tags: ['stack', 'click', 'js'],
      desc: 'Колода из трёх карточек: клик по верхней отправляет её вниз, остальные плавно поднимаются на её место.',
      added: '2026-11-17',
      pop: 92,
      height: 300,
      notes: ['Позиции через CSS-переменные', 'Клик переставляет порядок в JS', 'Подсказка счётчика под колодой'],
      html: `<div class="deck">
  <div class="deck__cards">
    <div class="deck__card" style="--i:0"><span>01</span><h3>Читать</h3><p>Собирайте библиотеку терминов и правил.</p></div>
    <div class="deck__card" style="--i:1"><span>02</span><h3>Смотреть</h3><p>Тренируйте глаз на живых интерфейсах.</p></div>
    <div class="deck__card" style="--i:2"><span>03</span><h3>Собирать</h3><p>Переводите наблюдения в компоненты.</p></div>
  </div>
  <button class="deck__btn" type="button">Следующая карточка ↻</button>
</div>`,
      css: `.deck{
  width:280px;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
}
.deck__cards{
  position:relative;
  height:170px;
}
.deck__card{
  position:absolute;
  inset:0;
  padding:16px;
  background:#FBF7EF;
  border:1px solid #1D1B17;
  transform:translate(calc(var(--i) * 7px), calc(var(--i) * -7px));
  transition:transform .45s cubic-bezier(.16,1,.3,1), opacity .3s ease;
  display:flex;
  flex-direction:column;
}
.deck__card:nth-child(3){background:#E3D7C2}
.deck__card:nth-child(2){background:#EDE4D4}
.deck__card span{
  font-family:'IBM Plex Mono',monospace;
  font-size:9px;
  letter-spacing:.12em;
  color:#BC5233;
}
.deck__card h3{
  font-family:'Archivo',sans-serif;
  font-size:34px;
  font-weight:800;
  letter-spacing:-.04em;
  margin-top:auto;
}
.deck__card p{font-size:10.5px;color:#756E61;margin-top:5px;max-width:22ch}
.deck__btn{
  margin-top:12px;
  padding:9px 0;
  border:0;
  border-top:1px solid #1D1B17;
  background:none;
  font-family:'IBM Plex Mono',monospace;
  font-size:9.5px;
  letter-spacing:.1em;
  text-transform:uppercase;
  color:#1D1B17;
  text-align:left;
  cursor:pointer;
}
.deck__btn:hover{color:#BC5233}`,
      js: `const deck = root.querySelector('.deck__cards');
const btn = root.querySelector('.deck__btn');

function reshuffle() {
  const cards = Array.from(deck.children);
  const first = cards.shift();
  cards.push(first);
  cards.forEach((card, i) => card.style.setProperty('--i', i));
}
btn.addEventListener('click', reshuffle);
deck.addEventListener('click', reshuffle);`
    }

  ]);
})();
