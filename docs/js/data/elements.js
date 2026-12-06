/* ============================================================
   UI Elements — 11 компонентов
   ============================================================ */
(function () {
  FORMA.addComponents([

    {
      id: 'ui-accordion',
      name: 'Ruled Accordion',
      cat: 'elements',
      tags: ['accordion', 'faq', 'js'],
      desc: 'Аккордеон с тонкими линейками и плюсом, который поворачивается в крестик. Открыт может быть только один пункт.',
      added: '2026-11-12',
      pop: 90,
      height: 320,
      notes: ['Анимация grid-template-rows', 'Плюс превращается в крестик', 'Открыт только один раздел'],
      html: `<div class="acc">
  <div class="acc__item is-open">
    <button type="button" aria-expanded="true"><b>Что входит в библиотеку?</b><i></i></button>
    <div class="acc__body"><div><p>Кнопки, карточки, формы, загрузчики, таблицы и ещё десять категорий. Каждый компонент — рабочий HTML, CSS и JavaScript без зависимостей.</p></div></div>
  </div>
  <div class="acc__item">
    <button type="button" aria-expanded="false"><b>Можно использовать в коммерческих проектах?</b><i></i></button>
    <div class="acc__body"><div><p>Да. Лицензия MIT разрешает любое использование, включая закрытые продукты. Указывать авторство не обязательно.</p></div></div>
  </div>
  <div class="acc__item">
    <button type="button" aria-expanded="false"><b>Как добавить свой компонент?</b><i></i></button>
    <div class="acc__body"><div><p>Создайте файл с описанием в папке data и зарегистрируйте его. Каталог подхватит компонент автоматически.</p></div></div>
  </div>
</div>`,
      css: `.acc{
  width:300px;
  border-top:1px solid #1D1B17;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
}
.acc__item{border-bottom:1px solid #1D1B17}
.acc__item > button{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:12px;
  width:100%;
  padding:12px 0;
  border:0;
  background:none;
  text-align:left;
  cursor:pointer;
}
.acc__item b{font-size:12px;font-weight:500;line-height:1.35}
.acc__item i{
  position:relative;
  width:12px;height:12px;
  flex:none;
  transition:transform .35s cubic-bezier(.16,1,.3,1);
}
.acc__item i::before,.acc__item i::after{
  content:"";
  position:absolute;
  background:#1D1B17;
}
.acc__item i::before{left:0;top:5.5px;width:12px;height:1px}
.acc__item i::after{left:5.5px;top:0;width:1px;height:12px}
.acc__item.is-open i{transform:rotate(135deg)}
.acc__body{
  display:grid;
  grid-template-rows:0fr;
  transition:grid-template-rows .4s cubic-bezier(.16,1,.3,1);
}
.acc__body > div{overflow:hidden}
.acc__body p{
  font-size:10.5px;
  line-height:1.55;
  color:#756E61;
  padding-bottom:12px;
  border-left:1px solid #C7B9A2;
  padding-left:10px;
  margin-left:1px;
}
.acc__item.is-open .acc__body{grid-template-rows:1fr}`,
      js: `const items = Array.from(root.querySelectorAll('.acc__item'));
items.forEach((item) => {
  const btn = item.querySelector('button');
  btn.addEventListener('click', () => {
    const wasOpen = item.classList.contains('is-open');
    items.forEach((x) => {
      x.classList.remove('is-open');
      x.querySelector('button').setAttribute('aria-expanded', 'false');
    });
    if (!wasOpen) {
      item.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});`
    },

    {
      id: 'ui-tabs',
      name: 'Boxed Tabs',
      cat: 'elements',
      tags: ['tabs', 'content', 'js'],
      desc: 'Табы с контентом: активная вкладка получает тёмную плашку, панель меняется без перезагрузки.',
      added: '2026-11-08',
      pop: 84,
      height: 300,
      notes: ['Три панели контента', 'Активная вкладка инвертирована', 'Счётчики у вкладок'],
      html: `<div class="btabs">
  <div class="btabs__bar" role="tablist">
    <button role="tab" aria-selected="true" type="button">Код <i>18</i></button>
    <button role="tab" aria-selected="false" type="button">Токены <i>12</i></button>
    <button role="tab" aria-selected="false" type="button">Иконки <i>07</i></button>
  </div>
  <div class="btabs__panels">
    <div class="btabs__panel is-active">
      <span>Пример</span>
      <pre><code>.btn {
  padding: 14px 24px;
  border: 1px solid;
}</code></pre>
    </div>
    <div class="btabs__panel">
      <span>Цвета</span>
      <div class="btabs__swatches">
        <i style="background:#1D1B17"></i>
        <i style="background:#BC5233"></i>
        <i style="background:#D89A4C"></i>
        <i style="background:#EDE4D4"></i>
      </div>
    </div>
    <div class="btabs__panel">
      <span>Метки</span>
      <div class="btabs__glyphs"><i></i><i></i><i></i><i></i></div>
    </div>
  </div>
</div>`,
      css: `.btabs{width:290px;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.btabs__bar{display:flex;border-bottom:1px solid #1D1B17}
.btabs__bar button{
  display:flex;
  align-items:center;
  gap:6px;
  padding:9px 12px;
  border:1px solid transparent;
  border-bottom:0;
  background:none;
  font-family:'IBM Plex Mono',monospace;
  font-size:8.5px;
  letter-spacing:.08em;
  text-transform:uppercase;
  color:#756E61;
  cursor:pointer;
  margin-bottom:-1px;
}
.btabs__bar button:hover{color:#1D1B17}
.btabs__bar button[aria-selected="true"]{
  background:#1D1B17;
  border-color:#1D1B17;
  color:#F4EEE4;
}
.btabs__bar i{font-style:normal;font-size:7px;color:#A1988A}
.btabs__bar button[aria-selected="true"] i{color:#D89A4C}
.btabs__panels{background:#FBF7EF;border:1px solid #C7B9A2;border-top:0;padding:12px}
.btabs__panel{display:none}
.btabs__panel.is-active{display:block;animation:bt-in .3s ease both}
.btabs__panel > span{
  display:block;
  font-family:'IBM Plex Mono',monospace;
  font-size:7px;
  letter-spacing:.12em;
  text-transform:uppercase;
  color:#A1988A;
  margin-bottom:8px;
}
.btabs__panel pre{
  margin:0;
  background:#1D1B17;
  color:#E3D7C2;
  padding:10px;
  font-family:'IBM Plex Mono',monospace;
  font-size:9px;
  line-height:1.6;
  overflow:auto;
}
.btabs__swatches{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}
.btabs__swatches i{height:46px;border:1px solid #C7B9A2}
.btabs__glyphs{display:flex;gap:8px}
.btabs__glyphs i{
  width:26px;height:26px;
  border:1px solid #1D1B17;
  position:relative;
}
.btabs__glyphs i:nth-child(1){background:#BC5233;border-color:#BC5233}
.btabs__glyphs i:nth-child(2)::after{content:"";position:absolute;inset:6px;border-radius:50%;background:#1D1B17}
.btabs__glyphs i:nth-child(3)::after{content:"";position:absolute;left:6px;top:6px;width:12px;height:12px;border:1px solid #1D1B17}
.btabs__glyphs i:nth-child(4)::after{content:"";position:absolute;left:8px;top:8px;width:8px;height:8px;background:#D89A4C;transform:rotate(45deg)}
@keyframes bt-in{from{opacity:0;transform:translateY(3px)}}`,
      js: `const tabs = Array.from(root.querySelectorAll('.btabs__bar button'));
const panels = Array.from(root.querySelectorAll('.btabs__panel'));
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.setAttribute('aria-selected', 'false'));
    tab.setAttribute('aria-selected', 'true');
    panels.forEach((p, k) => p.classList.toggle('is-active', k === i));
  });
});`
    },

    {
      id: 'ui-tooltip',
      name: 'Angle Tooltip',
      cat: 'elements',
      tags: ['tooltip', 'hint', 'hover'],
      desc: 'Подсказка над элементом с угловатым хвостом. Появляется при наведении и фокусе, не выходит за края.',
      added: '2026-11-02',
      pop: 72,
      height: 220,
      notes: ['Работает на :focus-visible', 'Треугольник на clip-path', 'Появление с задержкой .1s'],
      html: `<div class="tipwrap">
  <button class="tipbtn" type="button" aria-describedby="tip1">Наведите</button>
  <span class="tip" role="tooltip" id="tip1">Компонент работает без библиотек<em>проверено</em></span>
</div>`,
      css: `.tipwrap{
  position:relative;
  display:inline-flex;
  font-family:'IBM Plex Sans',sans-serif;
}
.tipbtn{
  padding:11px 18px;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  font-family:'IBM Plex Mono',monospace;
  font-size:9px;
  letter-spacing:.1em;
  text-transform:uppercase;
  cursor:help;
  color:#1D1B17;
}
.tip{
  position:absolute;
  left:50%;
  bottom:calc(100% + 12px);
  transform:translateX(-50%) translateY(4px);
  width:190px;
  background:#1D1B17;
  color:#F4EEE4;
  padding:9px 11px;
  font-size:10px;
  line-height:1.45;
  opacity:0;
  visibility:hidden;
  transition:opacity .2s ease .08s, transform .25s ease .08s, visibility .2s .08s;
  z-index:3;
}
.tip::after{
  content:"";
  position:absolute;
  left:50%;
  top:100%;
  transform:translateX(-50%);
  width:10px;height:6px;
  background:#1D1B17;
  clip-path:polygon(0 0,100% 0,50% 100%);
}
.tip em{
  display:block;
  font-style:normal;
  font-family:'IBM Plex Mono',monospace;
  font-size:7px;
  letter-spacing:.12em;
  text-transform:uppercase;
  color:#D89A4C;
  margin-top:5px;
}
.tipwrap:hover .tip,
.tipbtn:focus-visible + .tip{opacity:1;visibility:visible;transform:translateX(-50%)}`
    },

    {
      id: 'ui-avatars',
      name: 'Avatar Stack',
      cat: 'elements',
      tags: ['avatars', 'team', 'initials'],
      desc: 'Стопка участников с инициалами и счётчиком. При наведении аватары расходятся, освобождая подписи.',
      added: '2026-10-29',
      pop: 68,
      height: 210,
      notes: ['Наложение с отрицательным отступом', 'Hover раскрывает стопку', 'Плюс N в акцентной плашке'],
      html: `<div class="avs">
  <div class="avs__row">
    <span style="--c:#EDE4D4;--f:#1D1B17">АК</span>
    <span style="--c:#1D1B17;--f:#F4EEE4">МП</span>
    <span style="--c:#BC5233;--f:#FBF7EF">СО</span>
    <span style="--c:#D89A4C;--f:#1D1B17">ДЛ</span>
    <span class="avs__more">+9</span>
  </div>
  <p><b>14 человек</b> работают над библиотекой</p>
</div>`,
      css: `.avs{font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.avs__row{display:flex;padding:8px 0}
.avs__row span{
  width:38px;height:38px;
  display:grid;
  place-items:center;
  background:var(--c);
  color:var(--f);
  border:1px solid #1D1B17;
  font-family:'IBM Plex Mono',monospace;
  font-size:8.5px;
  margin-left:-9px;
  transition:transform .35s cubic-bezier(.16,1,.3,1), margin .35s cubic-bezier(.16,1,.3,1);
}
.avs__row span:first-child{margin-left:0}
.avs__row .avs__more{background:#FBF7EF;font-weight:500}
.avs__row:hover span{margin-left:3px}
.avs__row:hover span:first-child{margin-left:0}
.avs p{
  font-size:10px;
  color:#756E61;
  margin-top:6px;
  font-family:'IBM Plex Mono',monospace;
  letter-spacing:.02em;
}
.avs p b{color:#1D1B17;font-weight:500}`
    },

    {
      id: 'ui-chips',
      name: 'Filter Chips',
      cat: 'elements',
      tags: ['chips', 'filter', 'js'],
      desc: 'Чипы фильтров с живым счётчиком выбранных. Кнопка сброса появляется, когда что-то выбрано.',
      added: '2026-11-06',
      pop: 79,
      height: 240,
      notes: ['Множественный выбор', 'Счётчик выбранных', 'Сброс одним нажатием'],
      html: `<div class="chips">
  <div class="chips__row">
    <button type="button" class="is-on">CSS<i></i></button>
    <button type="button">JS<i></i></button>
    <button type="button">SVG<i></i></button>
    <button type="button">Без зависимостей<i></i></button>
    <button type="button">Адаптив<i></i></button>
  </div>
  <div class="chips__meta">
    <span data-chips-count>выбран 1</span>
    <button type="button" data-chips-reset>Сбросить</button>
  </div>
</div>`,
      css: `.chips{width:300px;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.chips__row{display:flex;flex-wrap:wrap;gap:5px}
.chips__row button{
  display:inline-flex;
  align-items:center;
  gap:6px;
  padding:7px 10px;
  border:1px solid #C7B9A2;
  background:#FBF7EF;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.06em;
  text-transform:uppercase;
  color:#47433B;
  cursor:pointer;
  transition:background .2s ease, color .2s ease, border-color .2s ease;
}
.chips__row button i{
  width:5px;height:5px;
  background:#C7B9A2;
  transition:background .2s ease;
}
.chips__row button:hover{border-color:#1D1B17}
.chips__row button.is-on{background:#1D1B17;border-color:#1D1B17;color:#F4EEE4}
.chips__row button.is-on i{background:#D89A4C}
.chips__meta{
  display:flex;
  justify-content:space-between;
  align-items:center;
  margin-top:12px;
  padding-top:9px;
  border-top:1px solid #E3D7C2;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.06em;
  color:#756E61;
}
.chips__meta button{
  border:0;background:none;padding:0;
  font:inherit;
  color:#BC5233;
  cursor:pointer;
  border-bottom:1px solid #BC5233;
  opacity:0;
  transition:opacity .2s ease;
}
.chips__meta button.is-visible{opacity:1}`,
      js: `const chips = Array.from(root.querySelectorAll('.chips__row button'));
const count = root.querySelector('[data-chips-count]');
const reset = root.querySelector('[data-chips-reset]');

function sync() {
  const n = chips.filter((c) => c.classList.contains('is-on')).length;
  count.textContent = n === 0 ? 'ничего не выбрано' : 'выбрано ' + n;
  reset.classList.toggle('is-visible', n > 0);
}
chips.forEach((chip) => chip.addEventListener('click', () => {
  chip.classList.toggle('is-on');
  sync();
}));
reset.addEventListener('click', () => {
  chips.forEach((c) => c.classList.remove('is-on'));
  sync();
});
sync();`
    },

    {
      id: 'ui-progress',
      name: 'Segmented Progress',
      cat: 'elements',
      tags: ['progress', 'steps', 'meter'],
      desc: 'Прогресс из сегментов с подписями этапов. Заполненные сегменты темнеют, текущий — акцентный.',
      added: '2026-11-04',
      pop: 70,
      height: 210,
      notes: ['Сегменты одной ширины', 'Подписи под шкалой', 'Клик переключает этап'],
      html: `<div class="segprog">
  <div class="segprog__bars">
    <i class="is-done"></i><i class="is-done"></i><i class="is-current"></i><i></i><i></i>
  </div>
  <div class="segprog__labels">
    <span>План</span><span>Макет</span><span>Вёрстка</span><span>Код</span><span>Релиз</span>
  </div>
  <p><b>2 из 5</b> этапов завершено</p>
</div>`,
      css: `.segprog{width:290px;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.segprog__bars{display:flex;gap:4px;cursor:pointer}
.segprog__bars i{
  flex:1;
  height:8px;
  background:#E3D7C2;
  transition:background .25s ease;
}
.segprog__bars i.is-done{background:#1D1B17}
.segprog__bars i.is-current{background:#BC5233}
.segprog__labels{
  display:flex;
  gap:4px;
  margin-top:6px;
  font-family:'IBM Plex Mono',monospace;
  font-size:7px;
  letter-spacing:.04em;
  text-transform:uppercase;
  color:#A1988A;
}
.segprog__labels span{flex:1;text-align:left}
.segprog p{
  margin-top:11px;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.04em;
  color:#756E61;
}
.segprog p b{color:#1D1B17;font-weight:500}`,
      js: `const bars = Array.from(root.querySelectorAll('.segprog__bars i'));
const text = root.querySelector('.segprog p b');
function set(n) {
  bars.forEach((b, i) => {
    b.classList.toggle('is-done', i < n);
    b.classList.toggle('is-current', i === n);
  });
  text.textContent = Math.min(n, 5) + ' из 5';
}
bars.forEach((bar, i) => bar.addEventListener('click', () => set(i)));`
    },

    {
      id: 'ui-timeline',
      name: 'Horizontal Timeline',
      cat: 'elements',
      tags: ['timeline', 'history', 'marks'],
      desc: 'Горизонтальная шкала версий с отметками. Клик выбирает версию и показывает её описание.',
      added: '2026-10-26',
      pop: 63,
      height: 240,
      notes: ['Отметки расположены неравномерно', 'Активная версия выделена', 'Описание меняется'],
      html: `<div class="htl">
  <div class="htl__line"></div>
  <div class="htl__marks">
    <button type="button" data-v="0" class="is-active"><i></i><span>0.9</span></button>
    <button type="button" data-v="1"><i></i><span>1.0</span></button>
    <button type="button" data-v="2"><i></i><span>1.2</span></button>
    <button type="button" data-v="3"><i></i><span>1.4</span></button>
  </div>
  <div class="htl__info">
    <b data-htl-title>Первая публикация</b>
    <p data-htl-desc>48 компонентов, один стилевой файл и никаких зависимостей.</p>
  </div>
</div>`,
      css: `.htl{width:290px;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.htl__line{
  height:1px;
  background:#C7B9A2;
  margin:20px 10px 0;
}
.htl__marks{
  display:flex;
  justify-content:space-between;
  margin:-7px 0 0;
  position:relative;
}
.htl__marks button{
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:5px;
  border:0;
  background:none;
  cursor:pointer;
  padding:0 4px;
}
.htl__marks i{
  width:13px;height:13px;
  background:#FBF7EF;
  border:1px solid #1D1B17;
  transition:background .2s ease, transform .2s ease;
}
.htl__marks button:hover i{transform:scale(1.15)}
.htl__marks button.is-active i{background:#BC5233;border-color:#BC5233}
.htl__marks span{
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  color:#756E61;
}
.htl__marks button.is-active span{color:#1D1B17}
.htl__info{
  margin-top:16px;
  border-left:2px solid #BC5233;
  padding-left:10px;
  min-height:56px;
}
.htl__info b{display:block;font-size:12px;font-weight:600;letter-spacing:-.01em}
.htl__info p{font-size:10px;line-height:1.45;color:#756E61;margin-top:3px;max-width:26ch}`,
      js: `const data = [
  ['Первая публикация', '48 компонентов, один стилевой файл и никаких зависимостей.'],
  ['Стабильная сетка', 'Добавлены токены отступов и переработан каталог.'],
  ['Живые превью', 'Компоненты рендерятся в изолированных Shadow DOM.'],
  ['Новые категории', 'Фоны, дашборды и таблицы. Всего 147 компонентов.']
];
const marks = Array.from(root.querySelectorAll('.htl__marks button'));
const title = root.querySelector('[data-htl-title]');
const desc = root.querySelector('[data-htl-desc]');
marks.forEach((mark, i) => mark.addEventListener('click', () => {
  marks.forEach((m) => m.classList.remove('is-active'));
  mark.classList.add('is-active');
  title.textContent = data[i][0];
  desc.textContent = data[i][1];
}));`
    },

    {
      id: 'ui-callout',
      name: 'Editorial Callout',
      cat: 'elements',
      tags: ['quote', 'note', 'editorial'],
      desc: 'Выноска с крупной антиквой и подписью. Используется для цитат, манифестов и важных замечаний.',
      added: '2026-10-22',
      pop: 66,
      height: 260,
      notes: ['Антиква + гротеск', 'Акцентная линия слева', 'Метка с номером'],
      html: `<blockquote class="callout">
  <span class="callout__mark">Заметка 07</span>
  <p>«Ограничение — это не запрет, а <em>рамка</em>, внутри которой появляется форма».</p>
  <footer><i></i>Принцип библиотеки</footer>
</blockquote>`,
      css: `.callout{
  width:300px;
  margin:0;
  padding:4px 0 4px 16px;
  border-left:2px solid #BC5233;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
}
.callout__mark{
  font-family:'IBM Plex Mono',monospace;
  font-size:7.5px;
  letter-spacing:.14em;
  text-transform:uppercase;
  color:#A1988A;
}
.callout p{
  font-family:'Instrument Serif',serif;
  font-size:25px;
  line-height:1.1;
  letter-spacing:-.01em;
  margin:10px 0 12px;
}
.callout p em{font-style:italic;color:#BC5233}
.callout footer{
  display:flex;
  align-items:center;
  gap:7px;
  font-family:'IBM Plex Mono',monospace;
  font-size:7.5px;
  letter-spacing:.1em;
  text-transform:uppercase;
  color:#756E61;
}
.callout footer i{
  width:14px;height:1px;
  background:#BC5233;
}`
    },

    {
      id: 'ui-kbd',
      name: 'Shortcut List',
      cat: 'elements',
      tags: ['keyboard', 'shortcuts', 'help'],
      desc: 'Список горячих клавиш с клавишами-плашками. Нажмите клавиши на клавиатуре — соответствующий ряд подсветится.',
      added: '2026-10-20',
      pop: 58,
      height: 280,
      notes: ['Слушает реальные нажатия', 'Подсветка активной команды', 'Esc и Ctrl K работают'],
      html: `<div class="klist">
  <div class="klist__head">Горячие клавиши <span>?</span></div>
  <div class="klist__row" data-key="k"><span>Поиск</span><i><b>Ctrl</b><b>K</b></i></div>
  <div class="klist__row" data-key="l"><span>Библиотека</span><i><b>Ctrl</b><b>L</b></i></div>
  <div class="klist__row" data-key="/"><span>Помощь</span><i><b>/</b></i></div>
  <div class="klist__row" data-key="escape"><span>Закрыть</span><i><b>Esc</b></i></div>
  <p class="klist__hint" data-klist-hint>нажмите любую из комбинаций</p>
</div>`,
      css: `.klist{
  width:280px;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
}
.klist__head{
  display:flex;
  justify-content:space-between;
  padding:10px 12px;
  border-bottom:1px solid #1D1B17;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.12em;
  text-transform:uppercase;
}
.klist__head span{color:#BC5233}
.klist__row{
  display:flex;
  justify-content:space-between;
  align-items:center;
  padding:8px 12px;
  border-bottom:1px solid #EDE4D4;
  transition:background .2s ease;
}
.klist__row span{font-size:10.5px;color:#47433B}
.klist__row i{display:flex;gap:3px}
.klist__row b{
  font-family:'IBM Plex Mono',monospace;
  font-size:7.5px;
  font-weight:400;
  letter-spacing:.04em;
  padding:2px 5px;
  border:1px solid #C7B9A2;
  border-bottom-width:2px;
  color:#1D1B17;
  min-width:18px;
  text-align:center;
}
.klist__row.is-hit{background:#EDE4D4}
.klist__row.is-hit b{background:#BC5233;border-color:#9A3F25;color:#FBF7EF}
.klist__hint{
  padding:9px 12px;
  font-family:'IBM Plex Mono',monospace;
  font-size:7px;
  letter-spacing:.06em;
  text-transform:uppercase;
  color:#A1988A;
}`,
      js: `const rows = Array.from(root.querySelectorAll('.klist__row'));
const hint = root.querySelector('[data-klist-hint]');
const host = root.host.closest('.pv') || root.host;

function hit(row) {
  rows.forEach((r) => r.classList.remove('is-hit'));
  row.classList.add('is-hit');
  hint.textContent = 'сработало: ' + row.querySelector('span').textContent.toLowerCase();
  clearTimeout(hit.timer);
  hit.timer = setTimeout(() => {
    row.classList.remove('is-hit');
    hint.textContent = 'нажмите любую из комбинаций';
  }, 1400);
}
root.addEventListener('keydown', (e) => {
  const key = e.key.toLowerCase();
  if (e.key === 'Escape') {
    hit(rows.find((r) => r.dataset.key === 'escape'));
    return;
  }
  if ((e.ctrlKey || e.metaKey) && key === 'k') {
    e.preventDefault();
    hit(rows.find((r) => r.dataset.key === 'k'));
  }
  if ((e.ctrlKey || e.metaKey) && key === 'l') {
    e.preventDefault();
    hit(rows.find((r) => r.dataset.key === 'l'));
  }
  if (key === '/') hit(rows.find((r) => r.dataset.key === '/'));
});`
    },

    {
      id: 'ui-copyfield',
      name: 'Copy Field',
      cat: 'elements',
      tags: ['copy', 'input', 'readonly'],
      desc: 'Поле только для чтения с кнопкой копирования. Ссылка действительно попадает в буфер, кнопка подтверждает.',
      added: '2026-11-07',
      pop: 75,
      height: 210,
      notes: ['Буфер обмена с фолбэком', 'Подтверждение на 1.5 секунды', 'Моноширинный адрес'],
      html: `<div class="cfld">
  <span class="cfld__label">Ссылка на демо</span>
  <div class="cfld__row">
    <input type="text" readonly value="forma.dev/c/btn-sweep" aria-label="Ссылка на компонент">
    <button type="button" data-copy>
      <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="5" y="5" width="8" height="8" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M11 3H3v8" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>
      <span>Копировать</span>
    </button>
  </div>
  <p data-cfld-status>публичная ссылка, не требует входа</p>
</div>`,
      css: `.cfld{width:290px;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.cfld__label{
  display:block;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.12em;
  text-transform:uppercase;
  color:#756E61;
  margin-bottom:6px;
}
.cfld__row{display:flex;border:1px solid #C7B9A2;background:#FBF7EF}
.cfld__row:focus-within{border-color:#1D1B17}
.cfld input{
  flex:1;
  min-width:0;
  border:0;
  background:none;
  padding:11px 12px;
  font-family:'IBM Plex Mono',monospace;
  font-size:10.5px;
  color:#1D1B17;
  outline:none;
}
.cfld button{
  display:flex;
  align-items:center;
  gap:5px;
  border:0;
  border-left:1px solid #C7B9A2;
  background:#1D1B17;
  color:#F4EEE4;
  padding:0 12px;
  font-family:'IBM Plex Mono',monospace;
  font-size:7.5px;
  letter-spacing:.08em;
  text-transform:uppercase;
  cursor:pointer;
  transition:background .2s ease;
}
.cfld button svg{width:12px;height:12px}
.cfld button:hover{background:#BC5233}
.cfld button.is-done{background:#5C6748}
.cfld p{
  margin-top:7px;
  font-family:'IBM Plex Mono',monospace;
  font-size:7.5px;
  letter-spacing:.04em;
  color:#A1988A;
}
.cfld p.is-ok{color:#5C6748}`,
      js: `const btn = root.querySelector('[data-copy]');
const input = root.querySelector('.cfld input');
const status = root.querySelector('[data-cfld-status]');
const label = btn.querySelector('span');

btn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(input.value);
    btn.classList.add('is-done');
    label.textContent = 'Готово';
    status.textContent = 'ссылка скопирована в буфер';
    status.classList.add('is-ok');
  } catch (e) {
    input.select();
    status.textContent = 'выделите адрес вручную: Ctrl+C';
  }
  setTimeout(() => {
    btn.classList.remove('is-done');
    label.textContent = 'Копировать';
    status.textContent = 'публичная ссылка, не требует входа';
    status.classList.remove('is-ok');
  }, 1600);
});`
    },

    {
      id: 'ui-listgroup',
      name: 'List Group',
      cat: 'elements',
      tags: ['list', 'selection', 'actions'],
      desc: 'Группа настроек с переключателем и счётчиком. Выбор строки меняет правую часть на подпись.',
      added: '2026-10-18',
      pop: 57,
      height: 300,
      notes: ['Одна активная строка', 'Радио-поведение', 'Счётчик справа'],
      html: `<div class="lgroup">
  <div class="lgroup__head"><span>Выберите тему</span><b>03</b></div>
  <button type="button" class="is-active">
    <i></i><div><b>Бумага</b><small>тёплый молочный фон</small></div><em>✓</em>
  </button>
  <button type="button">
    <i></i><div><b>Песок</b><small>более плотный оттенок</small></div><em>→</em>
  </button>
  <button type="button">
    <i></i><div><b>Тушь</b><small>инвертированная палитра</small></div><em>→</em>
  </button>
</div>`,
      css: `.lgroup{
  width:290px;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
}
.lgroup__head{
  display:flex;
  justify-content:space-between;
  padding:10px 12px;
  background:#EDE4D4;
  border-bottom:1px solid #1D1B17;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.1em;
  text-transform:uppercase;
  color:#756E61;
}
.lgroup__head b{color:#BC5233;font-weight:400}
.lgroup > button{
  display:flex;
  align-items:center;
  gap:10px;
  width:100%;
  padding:11px 12px;
  border:0;
  border-bottom:1px solid #EDE4D4;
  background:none;
  text-align:left;
  cursor:pointer;
  transition:background .18s ease;
}
.lgroup > button:last-child{border-bottom:0}
.lgroup > button:hover{background:#EDE4D4}
.lgroup > button i{
  width:14px;height:14px;
  border:1px solid #1D1B17;
  flex:none;
  position:relative;
}
.lgroup > button.is-active i{background:#BC5233;border-color:#BC5233}
.lgroup > button.is-active i::after{
  content:"";
  position:absolute;
  inset:4px;
  background:#FBF7EF;
}
.lgroup > button > div{flex:1;min-width:0}
.lgroup b{display:block;font-size:11.5px;font-weight:500}
.lgroup small{
  display:block;
  font-family:'IBM Plex Mono',monospace;
  font-size:7.5px;
  color:#A1988A;
  margin-top:1px;
}
.lgroup em{
  font-style:normal;
  font-family:'IBM Plex Mono',monospace;
  font-size:9px;
  color:#A1988A;
}
.lgroup > button.is-active em{color:#BC5233}`,
      js: `const items = Array.from(root.querySelectorAll('.lgroup > button'));
items.forEach((item) => item.addEventListener('click', () => {
  items.forEach((x) => {
    x.classList.remove('is-active');
    x.querySelector('em').textContent = '→';
  });
  item.classList.add('is-active');
  item.querySelector('em').textContent = '✓';
}));`
    }

  ]);
})();
