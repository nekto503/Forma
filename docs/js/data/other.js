/* ============================================================
   Other — 8 компонентов
   ============================================================ */
(function () {
  FORMA.addComponents([

    {
      id: 'other-countdown',
      name: 'Countdown Blocks',
      cat: 'other',
      tags: ['countdown', 'timer', 'js'],
      desc: 'Обратный отсчёт до даты: дни, часы, минуты и секунды в отдельных блоках. Моноширинные цифры не прыгают.',
      added: '2026-11-13',
      pop: 84,
      height: 260,
      fit: 'fill',
      notes: ['Пересчёт каждую секунду', 'Числа с ведущим нулём', 'Дата в подписи'],
      html: `<div class="cdown">
  <p>До публикации выпуска 1.5</p>
  <div class="cdown__grid">
    <div><b data-cd="d">00</b><span>дней</span></div>
    <div><b data-cd="h">00</b><span>часов</span></div>
    <div><b data-cd="m">00</b><span>минут</span></div>
    <div><b data-cd="s">00</b><span>секунд</span></div>
  </div>
  <small>31 декабря 2026, 20:00</small>
</div>`,
      css: `.cdown{width:100%;max-width:350px;border:1px solid #1D1B17;background:#EDE4D4;padding:14px;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.cdown > p{
  font-family:'IBM Plex Mono',monospace;
  font-size:7.5px;
  letter-spacing:.12em;
  text-transform:uppercase;
  color:#756E61;
  padding-bottom:9px;
  border-bottom:1px solid #C7B9A2;
}
.cdown__grid{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin:11px 0 8px}
.cdown__grid div{background:#FBF7EF;border:1px solid #1D1B17;padding:9px 4px;text-align:center}
.cdown__grid b{
  display:block;
  font-family:'Archivo',sans-serif;
  font-size:26px;
  font-weight:800;
  letter-spacing:-.04em;
  line-height:1;
  font-variant-numeric:tabular-nums;
}
.cdown__grid div:first-child b{color:#BC5233}
.cdown__grid span{
  display:block;
  font-family:'IBM Plex Mono',monospace;
  font-size:6.5px;
  letter-spacing:.08em;
  text-transform:uppercase;
  color:#A1988A;
  margin-top:4px;
}
.cdown > small{
  font-family:'IBM Plex Mono',monospace;
  font-size:7px;
  letter-spacing:.06em;
  color:#A1988A;
}`,
      js: `const nodes = {
  d: root.querySelector('[data-cd="d"]'),
  h: root.querySelector('[data-cd="h"]'),
  m: root.querySelector('[data-cd="m"]'),
  s: root.querySelector('[data-cd="s"]')
};
const target = new Date('2026-12-31T20:00:00').getTime();
const pad = (n) => String(n).padStart(2, '0');

function tick() {
  const diff = Math.max(0, target - Date.now());
  const sec = Math.floor(diff / 1000);
  nodes.d.textContent = pad(Math.floor(sec / 86400));
  nodes.h.textContent = pad(Math.floor(sec % 86400 / 3600));
  nodes.m.textContent = pad(Math.floor(sec % 3600 / 60));
  nodes.s.textContent = pad(sec % 60);
}
tick();
setInterval(tick, 1000);`
    },

    {
      id: 'other-clock',
      name: 'Studio Clock',
      cat: 'other',
      tags: ['clock', 'time', 'digital'],
      desc: 'Цифровые часы студии с датой и секундами отдельным блоком. Обновляются каждую секунду.',
      added: '2026-11-10',
      pop: 62,
      height: 220,
      fit: 'fill',
      notes: ['Точное локальное время', 'Секунды отдельным акцентом', 'Полная дата под часами'],
      html: `<div class="clock">
  <div class="clock__time">
    <b data-cl-h>00</b><i>:</i><b data-cl-m>00</b>
    <span><b data-cl-s>00</b><small>сек</small></span>
  </div>
  <p data-cl-date>—</p>
</div>`,
      css: `.clock{width:100%;max-width:340px;border:1px solid #1D1B17;background:#1D1B17;color:#F4EEE4;padding:14px;font-family:'Archivo',sans-serif}
.clock__time{display:flex;align-items:baseline;gap:3px}
.clock__time b{font-size:46px;font-weight:800;letter-spacing:-.05em;line-height:1;font-variant-numeric:tabular-nums}
.clock__time i{font-style:normal;font-size:30px;color:#756E61;animation:cl-blink 1s steps(2) infinite}
.clock__time > span{
  display:flex;
  flex-direction:column;
  margin-left:8px;
  padding-left:9px;
  border-left:1px solid #47433B;
}
.clock__time > span b{font-size:19px;color:#D89A4C;line-height:1.1}
.clock__time small{
  font-family:'IBM Plex Mono',monospace;
  font-size:6.5px;
  letter-spacing:.1em;
  text-transform:uppercase;
  color:#756E61;
}
.clock > p{
  margin-top:10px;
  padding-top:9px;
  border-top:1px solid #47433B;
  font-family:'IBM Plex Mono',monospace;
  font-size:7.5px;
  letter-spacing:.1em;
  text-transform:uppercase;
  color:#A1988A;
}
@keyframes cl-blink{50%{opacity:.25}}`,
      js: `const h = root.querySelector('[data-cl-h]');
const m = root.querySelector('[data-cl-m]');
const s = root.querySelector('[data-cl-s]');
const date = root.querySelector('[data-cl-date]');
const months = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const days = ['воскресенье','понедельник','вторник','среда','четверг','пятница','суббота'];
const pad = (n) => String(n).padStart(2, '0');

function tick() {
  const now = new Date();
  h.textContent = pad(now.getHours());
  m.textContent = pad(now.getMinutes());
  s.textContent = pad(now.getSeconds());
  date.textContent = days[now.getDay()] + ', ' + now.getDate() + ' ' + months[now.getMonth()];
}
tick();
setInterval(tick, 1000);`
    },

    {
      id: 'other-calculator',
      name: 'Ink Calculator',
      cat: 'other',
      tags: ['calculator', 'js', 'keys'],
      desc: 'Рабочий калькулятор с четырьмя операциями, очисткой и сменой знака. Клавиши с тактильным нажатием.',
      added: '2026-11-07',
      pop: 76,
      height: 330,
      notes: ['Полная логика вычислений', 'Ошибка деления на ноль', 'Клавиша смены знака'],
      html: `<div class="calc">
  <output class="calc__screen" data-calc-out>0</output>
  <div class="calc__keys">
    <button type="button" class="k-fn" data-act="clear">C</button>
    <button type="button" class="k-fn" data-act="sign">±</button>
    <button type="button" class="k-fn" data-act="pct">%</button>
    <button type="button" class="k-op" data-op="/">÷</button>
    <button type="button" data-num="7">7</button>
    <button type="button" data-num="8">8</button>
    <button type="button" data-num="9">9</button>
    <button type="button" class="k-op" data-op="*">×</button>
    <button type="button" data-num="4">4</button>
    <button type="button" data-num="5">5</button>
    <button type="button" data-num="6">6</button>
    <button type="button" class="k-op" data-op="-">−</button>
    <button type="button" data-num="1">1</button>
    <button type="button" data-num="2">2</button>
    <button type="button" data-num="3">3</button>
    <button type="button" class="k-op" data-op="+">+</button>
    <button type="button" class="k-wide" data-num="0">0</button>
    <button type="button" data-num=".">.</button>
    <button type="button" class="k-eq" data-act="eq">=</button>
  </div>
</div>`,
      css: `.calc{
  width:230px;
  background:#EDE4D4;
  border:1px solid #1D1B17;
  padding:8px;
  font-family:'IBM Plex Mono',monospace;
  color:#1D1B17;
}
.calc__screen{
  display:block;
  background:#1D1B17;
  color:#F4EEE4;
  padding:12px 10px;
  text-align:right;
  font-size:23px;
  letter-spacing:-.02em;
  min-height:50px;
  font-variant-numeric:tabular-nums;
  overflow:hidden;
  white-space:nowrap;
}
.calc__keys{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-top:6px}
.calc__keys button{
  border:1px solid #C7B9A2;
  background:#FBF7EF;
  padding:10px 0;
  font-family:'IBM Plex Mono',monospace;
  font-size:12px;
  cursor:pointer;
  transition:background .12s ease, transform .08s ease;
}
.calc__keys button:hover{background:#F4EEE4}
.calc__keys button:active{transform:translateY(1px);background:#E3D7C2}
.calc__keys .k-fn{background:#E3D7C2;font-size:10px}
.calc__keys .k-op{background:#D89A4C;border-color:#B07A2E}
.calc__keys .k-eq{background:#BC5233;border-color:#9A3F25;color:#FBF7EF}
.calc__keys .k-wide{grid-column:span 2}`,
      js: `const out = root.querySelector('[data-calc-out]');
let current = '0';
let stored = null;
let op = null;
let fresh = true;

function render() {
  out.textContent = current;
}
function compute(a, b, operator) {
  const x = parseFloat(a);
  const y = parseFloat(b);
  if (operator === '+') return x + y;
  if (operator === '-') return x - y;
  if (operator === '*') return x * y;
  if (operator === '/') return y === 0 ? 'Err' : x / y;
  return y;
}
root.querySelectorAll('[data-num]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const v = btn.dataset.num;
    if (fresh) { current = v === '.' ? '0.' : v; fresh = false; }
    else if (v === '.' && current.includes('.')) return;
    else current = current === '0' && v !== '.' ? v : current + v;
    render();
  });
});
root.querySelectorAll('[data-op]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (stored !== null && op && !fresh) {
      current = String(compute(stored, current, op));
      render();
    }
    stored = current;
    op = btn.dataset.op;
    fresh = true;
  });
});
root.querySelectorAll('[data-act]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const act = btn.dataset.act;
    if (act === 'clear') { current = '0'; stored = null; op = null; fresh = true; }
    if (act === 'sign') current = String(parseFloat(current) * -1);
    if (act === 'pct') current = String(parseFloat(current) / 100);
    if (act === 'eq') {
      if (stored !== null && op) {
        current = String(compute(stored, current, op));
        stored = null;
        op = null;
        fresh = true;
      }
    }
    render();
  });
});`
    },

    {
      id: 'other-tags',
      name: 'Tag Composer',
      cat: 'other',
      tags: ['tags', 'input', 'chips'],
      desc: 'Ввод тегов: Enter добавляет чип, крестик удаляет. Повторы и пустые значения отсекаются, счётчик обновляется.',
      added: '2026-11-11',
      pop: 77,
      height: 260,
      notes: ['Добавление по Enter', 'Удаление по крестику', 'Живой счётчик тегов'],
      html: `<div class="tagin">
  <div class="tagin__field">
    <div class="tagin__list" data-tag-list>
      <span>hover<i data-tag-remove>✕</i></span>
      <span>css<i data-tag-remove>✕</i></span>
    </div>
    <input type="text" placeholder="Добавить тег…" data-tag-input aria-label="Новый тег">
  </div>
  <p><b data-tag-count>2</b> тега · Enter добавляет</p>
</div>`,
      css: `.tagin{width:300px;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.tagin__field{
  display:flex;
  flex-wrap:wrap;
  gap:5px;
  padding:7px;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  min-height:46px;
  cursor:text;
}
.tagin__field:focus-within{box-shadow:inset 0 -2px 0 #BC5233}
.tagin__list{display:flex;flex-wrap:wrap;gap:4px}
.tagin__list span{
  display:inline-flex;
  align-items:center;
  gap:5px;
  padding:3px 6px;
  background:#1D1B17;
  color:#F4EEE4;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.04em;
}
.tagin__list i{
  font-style:normal;
  font-size:7px;
  color:#A1988A;
  cursor:pointer;
  transition:color .15s ease;
}
.tagin__list i:hover{color:#D89A4C}
.tagin__field input{
  flex:1;
  min-width:96px;
  border:0;
  background:none;
  outline:none;
  padding:3px 4px;
  font-family:'IBM Plex Mono',monospace;
  font-size:9px;
  color:#1D1B17;
}
.tagin__field input::placeholder{color:#A1988A}
.tagin p{
  margin-top:8px;
  font-family:'IBM Plex Mono',monospace;
  font-size:7.5px;
  letter-spacing:.06em;
  text-transform:uppercase;
  color:#A1988A;
}
.tagin p b{color:#1D1B17;font-weight:500}`,
      js: `const field = root.querySelector('.tagin__field');
const list = root.querySelector('[data-tag-list]');
const input = root.querySelector('[data-tag-input]');
const count = root.querySelector('[data-tag-count]');

function sync() {
  count.textContent = list.children.length;
}
function add(value) {
  const v = value.trim().toLowerCase();
  if (!v) return;
  const exists = Array.from(list.children).some((el) => el.firstChild.textContent.toLowerCase() === v);
  if (exists) return;
  const chip = document.createElement('span');
  chip.innerHTML = v + '<i data-tag-remove>✕</i>';
  list.appendChild(chip);
  sync();
}
field.addEventListener('click', () => input.focus());
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ',') {
    e.preventDefault();
    add(input.value);
    input.value = '';
  }
  if (e.key === 'Backspace' && !input.value && list.lastElementChild) {
    list.lastElementChild.remove();
    sync();
  }
});
list.addEventListener('click', (e) => {
  if (e.target.hasAttribute('data-tag-remove')) {
    e.target.closest('span').remove();
    sync();
  }
});
sync();`
    },

    {
      id: 'other-theme',
      name: 'Theme Switch',
      cat: 'other',
      tags: ['theme', 'dark', 'tokens'],
      desc: 'Переключатель темы прямо в демо: карточка меняет палитру на инвертированную. Все токены хранятся в CSS-переменных.',
      added: '2026-11-14',
      pop: 82,
      height: 280,
      notes: ['Токены в локальном контексте', 'Плавный переход фона', 'Состояние в aria-pressed'],
      html: `<div class="theme">
  <div class="theme__card">
    <div class="theme__head">
      <span>FORMA / THEME</span>
      <button type="button" aria-pressed="false" data-theme-btn><i></i></button>
    </div>
    <b>Бумага<br>и тушь</b>
    <p>Одна и та же разметка, два состояния палитры.</p>
    <div class="theme__swatches"><i></i><i></i><i></i></div>
  </div>
</div>`,
      css: `.theme{
  --t-paper:#FBF7EF;
  --t-ink:#1D1B17;
  --t-muted:#756E61;
  --t-line:#D9CDB9;
  --t-accent:#BC5233;
  width:280px;
  font-family:'IBM Plex Sans',sans-serif;
}
.theme__card{
  background:var(--t-paper);
  color:var(--t-ink);
  border:1px solid #1D1B17;
  padding:16px;
  height:190px;
  display:flex;
  flex-direction:column;
  transition:background .4s ease, color .4s ease;
}
.theme__head{display:flex;justify-content:space-between;align-items:center;margin-bottom:auto}
.theme__head span{
  font-family:'IBM Plex Mono',monospace;
  font-size:7px;
  letter-spacing:.14em;
  color:var(--t-muted);
}
.theme__head button{
  width:34px;height:18px;
  border:1px solid currentColor;
  background:none;
  position:relative;
  cursor:pointer;
  padding:0;
}
.theme__head button i{
  position:absolute;
  top:2px;left:2px;
  width:12px;height:12px;
  background:currentColor;
  transition:transform .3s cubic-bezier(.16,1,.3,1), background .3s ease;
}
.theme__head button[aria-pressed="true"] i{transform:translateX(16px);background:#D89A4C}
.theme__card > b{
  font-family:'Archivo',sans-serif;
  font-size:29px;
  font-weight:800;
  letter-spacing:-.04em;
  line-height:.94;
}
.theme__card > p{font-size:9.5px;color:var(--t-muted);margin-top:6px;max-width:24ch}
.theme__swatches{display:flex;gap:4px;margin-top:12px}
.theme__swatches i{width:16px;height:16px;border:1px solid var(--t-line)}
.theme__swatches i:nth-child(1){background:var(--t-ink)}
.theme__swatches i:nth-child(2){background:var(--t-accent)}
.theme__swatches i:nth-child(3){background:var(--t-line)}`,
      js: `const card = root.querySelector('.theme__card');
const btn = root.querySelector('[data-theme-btn]');
btn.addEventListener('click', () => {
  const dark = btn.getAttribute('aria-pressed') === 'true';
  btn.setAttribute('aria-pressed', String(!dark));
  card.style.setProperty('--t-paper', dark ? '#FBF7EF' : '#1D1B17');
  card.style.setProperty('--t-ink', dark ? '#1D1B17' : '#F4EEE4');
  card.style.setProperty('--t-muted', dark ? '#756E61' : '#A1988A');
  card.style.setProperty('--t-line', dark ? '#D9CDB9' : '#47433B');
});`
    },

    {
      id: 'other-reading',
      name: 'Reading Progress',
      cat: 'other',
      tags: ['scroll', 'progress', 'article'],
      desc: 'Индикатор чтения статьи: полоса заполняется по мере прокрутки текста внутри области.',
      added: '2026-11-05',
      pop: 73,
      height: 320,
      fit: 'fill',
      notes: ['Слушает scroll контейнера', 'Полоса в 2px', 'Процент в подписи'],
      html: `<div class="read">
  <div class="read__bar"><i data-read-bar></i></div>
  <div class="read__scroll" data-read-scroll tabindex="0" aria-label="Текст статьи">
    <span class="read__kicker">Заметка / 12</span>
    <h3>Почему пустота важнее украшений</h3>
    <p>Пустое пространство — не отсутствие дизайна, а его активная часть. Оно задаёт темп чтения и выделяет главное.</p>
    <p>Когда между блоками достаточно воздуха, глаз сам находит иерархию. Сетка перестаёт быть решёткой и становится ритмом.</p>
    <p>Попробуйте убрать один декоративный элемент из макета. Если композиция не рассыпалась — элемент был лишним.</p>
    <p>Прокрутите этот текст до конца, чтобы увидеть, как заполняется индикатор.</p>
  </div>
  <div class="read__meta"><span data-read-pct>0%</span><span>прокрутите текст</span></div>
</div>`,
      css: `.read{width:100%;max-width:340px;border:1px solid #1D1B17;background:#FBF7EF;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.read__bar{height:2px;background:#E3D7C2}
.read__bar i{display:block;height:100%;width:0;background:#BC5233;transition:width .1s linear}
.read__scroll{
  height:180px;
  overflow-y:auto;
  padding:12px;
  outline:none;
  scrollbar-width:thin;
  scrollbar-color:#C7B9A2 transparent;
}
.read__kicker{
  display:block;
  font-family:'IBM Plex Mono',monospace;
  font-size:6.5px;
  letter-spacing:.12em;
  text-transform:uppercase;
  color:#BC5233;
}
.read__scroll h3{
  font-family:'Archivo',sans-serif;
  font-size:17px;
  font-weight:700;
  letter-spacing:-.02em;
  line-height:1.1;
  margin:5px 0 8px;
}
.read__scroll p{font-size:10px;line-height:1.6;color:#756E61;margin-bottom:7px}
.read__meta{
  display:flex;
  justify-content:space-between;
  padding:6px 12px;
  border-top:1px solid #D9CDB9;
  font-family:'IBM Plex Mono',monospace;
  font-size:6.5px;
  letter-spacing:.08em;
  text-transform:uppercase;
  color:#A1988A;
}
.read__meta span:first-child{color:#BC5233}`,
      js: `const box = root.querySelector('[data-read-scroll]');
const bar = root.querySelector('[data-read-bar]');
const pct = root.querySelector('[data-read-pct]');

box.addEventListener('scroll', () => {
  const max = box.scrollHeight - box.clientHeight;
  const p = max > 0 ? Math.min(100, Math.round(box.scrollTop / max * 100)) : 0;
  bar.style.width = p + '%';
  pct.textContent = p + '%';
});`
    },

    {
      id: 'other-scrolltop',
      name: 'Progress To Top',
      cat: 'other',
      tags: ['scroll', 'button', 'ring'],
      desc: 'Кнопка возврата наверх с круговым индикатором прокрутки. Появляется после трети текста.',
      added: '2026-11-02',
      pop: 69,
      height: 300,
      fit: 'fill',
      notes: ['Кольцо через conic-gradient', 'Появление с порогом', 'Плавная прокрутка контейнера'],
      html: `<div class="stop">
  <div class="stop__scroll" data-stop-scroll>
    <p>Прокрутите этот блок вниз — справа появится кнопка с индикатором.</p>
    <p>Индикатор показывает долю прочитанного текста.</p>
    <p>Нажмите на кнопку, чтобы вернуться к началу.</p>
    <p>Кнопка исчезает, когда вы снова наверху.</p>
  </div>
  <button class="stop__btn" type="button" data-stop-btn aria-label="Наверх"><span>↑</span></button>
</div>`,
      css: `.stop{position:relative;width:100%;max-width:340px;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.stop__scroll{
  height:180px;
  overflow-y:auto;
  border:1px solid #1D1B17;
  background:
    repeating-linear-gradient(0deg,#EDE4D4 0 1px,transparent 1px 18px),
    #FBF7EF;
  padding:14px;
  scrollbar-width:thin;
  scrollbar-color:#C7B9A2 transparent;
}
.stop__scroll p{font-size:10px;line-height:1.6;color:#47433B;margin-bottom:12px;max-width:24ch}
.stop__btn{
  position:absolute;
  right:10px;
  bottom:10px;
  width:38px;height:38px;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  cursor:pointer;
  display:grid;
  place-items:center;
  opacity:0;
  transform:translateY(6px);
  transition:opacity .25s ease, transform .25s ease, background .2s ease;
  --p:0%;
}
.stop__btn::before{
  content:"";
  position:absolute;
  inset:3px;
  border-radius:50%;
  background:conic-gradient(#BC5233 var(--p), #E3D7C2 0);
  -webkit-mask:radial-gradient(circle, transparent 55%, #000 57%);
  mask:radial-gradient(circle, transparent 55%, #000 57%);
}
.stop__btn.is-on{opacity:1;transform:none}
.stop__btn:hover{background:#1D1B17;color:#F4EEE4}
.stop__btn span{font-size:13px;line-height:1}`,
      js: `const box = root.querySelector('[data-stop-scroll]');
const btn = root.querySelector('[data-stop-btn]');

box.addEventListener('scroll', () => {
  const max = box.scrollHeight - box.clientHeight;
  const p = max > 0 ? Math.round(box.scrollTop / max * 100) : 0;
  btn.style.setProperty('--p', p + '%');
  btn.classList.toggle('is-on', p > 12);
});
btn.addEventListener('click', () => {
  box.scrollTo({ top: 0, behavior: 'smooth' });
});`
    },

    {
      id: 'other-share',
      name: 'Share Menu',
      cat: 'other',
      tags: ['share', 'copy', 'menu'],
      desc: 'Меню «поделиться» с копированием ссылки и подтверждением. Пункты не имитируют действия, а копируют данные.',
      added: '2026-10-29',
      pop: 71,
      height: 290,
      notes: ['Копирование ссылки работает', 'Подтверждение в меню', 'Закрытие по Esc'],
      html: `<div class="share">
  <button class="share__trigger" type="button" aria-expanded="false">
    Поделиться
    <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="12" cy="3.5" r="2" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="4" cy="8" r="2" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="12" cy="12.5" r="2" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="m5.8 7 4.4-2.4M5.8 9l4.4 2.4" stroke="currentColor" stroke-width="1.2"/></svg>
  </button>
  <div class="share__menu">
    <span class="share__label">Ссылка на компонент</span>
    <div class="share__row">
      <code>forma.dev/c/btn-sweep</code>
      <button type="button" data-share-copy>Копировать</button>
    </div>
    <button type="button" class="share__opt"><i></i>Отправить в заметки</button>
    <button type="button" class="share__opt"><i></i>Скачать карточку</button>
    <p data-share-status>доступно без регистрации</p>
  </div>
</div>`,
      css: `.share{position:relative;width:260px;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.share__trigger{
  display:flex;
  align-items:center;
  gap:9px;
  padding:11px 16px;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  font-family:'IBM Plex Mono',monospace;
  font-size:9px;
  letter-spacing:.1em;
  text-transform:uppercase;
  cursor:pointer;
}
.share__trigger svg{width:14px;height:14px}
.share__trigger:hover{background:#EDE4D4}
.share__menu{
  position:absolute;
  left:0;top:calc(100% + 6px);
  width:280px;
  background:#FBF7EF;
  border:1px solid #1D1B17;
  padding:12px;
  z-index:5;
  opacity:0;
  visibility:hidden;
  transform:translateY(-6px);
  transition:opacity .2s ease, transform .25s ease, visibility .2s;
  box-shadow:6px 6px 0 rgba(29,27,23,.14);
}
.share.is-open .share__menu{opacity:1;visibility:visible;transform:none}
.share__label{
  display:block;
  font-family:'IBM Plex Mono',monospace;
  font-size:6.5px;
  letter-spacing:.12em;
  text-transform:uppercase;
  color:#A1988A;
  margin-bottom:6px;
}
.share__row{display:flex;border:1px solid #C7B9A2}
.share__row code{
  flex:1;
  padding:8px;
  font-family:'IBM Plex Mono',monospace;
  font-size:8.5px;
  overflow:hidden;
  text-overflow:ellipsis;
  white-space:nowrap;
}
.share__row button{
  border:0;
  border-left:1px solid #C7B9A2;
  background:#1D1B17;
  color:#F4EEE4;
  font-family:'IBM Plex Mono',monospace;
  font-size:7px;
  letter-spacing:.06em;
  text-transform:uppercase;
  padding:0 9px;
  cursor:pointer;
}
.share__row button:hover{background:#BC5233}
.share__opt{
  display:flex;
  align-items:center;
  gap:8px;
  width:100%;
  padding:8px 0;
  border:0;
  border-bottom:1px solid #EDE4D4;
  background:none;
  text-align:left;
  font-size:10px;
  cursor:pointer;
}
.share__opt:first-of-type{margin-top:8px;border-top:1px solid #EDE4D4}
.share__opt i{width:9px;height:9px;border:1px solid #1D1B17}
.share__opt:hover{color:#BC5233}
.share__menu p{
  margin-top:8px;
  font-family:'IBM Plex Mono',monospace;
  font-size:6.5px;
  letter-spacing:.04em;
  color:#A1988A;
}
.share__menu p.is-ok{color:#5C6748}`,
      js: `const menu = root.querySelector('.share');
const trigger = root.querySelector('.share__trigger');
const copyBtn = root.querySelector('[data-share-copy]');
const status = root.querySelector('[data-share-status]');

trigger.addEventListener('click', () => {
  const open = menu.classList.toggle('is-open');
  trigger.setAttribute('aria-expanded', String(open));
});
copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('https://forma.dev/c/btn-sweep');
    copyBtn.textContent = 'Готово';
    status.textContent = 'ссылка скопирована';
    status.classList.add('is-ok');
  } catch (e) {
    status.textContent = 'скопируйте адрес вручную';
  }
  setTimeout(() => {
    copyBtn.textContent = 'Копировать';
    status.textContent = 'доступно без регистрации';
    status.classList.remove('is-ok');
  }, 1800);
});
root.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') menu.classList.remove('is-open');
});
root.addEventListener('click', (e) => {
  if (menu.classList.contains('is-open') && !e.composedPath().includes(menu)) {
    menu.classList.remove('is-open');
  }
});`
    }

  ]);
})();
