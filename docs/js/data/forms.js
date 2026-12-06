/* ============================================================
   Forms — 12 компонентов
   ============================================================ */
(function () {
  FORMA.addComponents([

    {
      id: 'form-floating',
      name: 'Floating Label',
      cat: 'forms',
      tags: ['input', 'label', 'minimal'],
      desc: 'Поле с подписью, которая поднимается в заголовок при фокусе или заполнении. Работает без JavaScript, только на псевдоклассах.',
      added: '2026-11-14',
      pop: 90,
      height: 230,
      notes: ['placeholder-shown вместо JS', 'Подпись меняет размер и цвет', 'Акцентная линия при фокусе'],
      html: `<label class="float-field">
  <input type="text" placeholder=" " autocomplete="off">
  <span>Рабочий e-mail</span>
  <i aria-hidden="true"></i>
</label>`,
      css: `.float-field{
  position:relative;
  display:block;
  width:270px;
  font-family:'IBM Plex Sans',sans-serif;
}
.float-field input{
  width:100%;
  height:56px;
  padding:20px 14px 6px;
  border:1px solid #C7B9A2;
  background:#FBF7EF;
  color:#1D1B17;
  font-family:inherit;
  font-size:14px;
  outline:none;
  transition:border-color .25s ease;
}
.float-field span{
  position:absolute;
  left:14px;
  top:18px;
  font-family:'IBM Plex Mono',monospace;
  font-size:11.5px;
  letter-spacing:.04em;
  color:#756E61;
  pointer-events:none;
  transform-origin:left top;
  transition:transform .25s cubic-bezier(.16,1,.3,1), color .25s ease;
}
.float-field i{
  position:absolute;
  left:0;right:0;bottom:0;
  height:2px;
  background:#BC5233;
  transform:scaleX(0);
  transform-origin:left;
  transition:transform .35s cubic-bezier(.16,1,.3,1);
}
.float-field input:focus{border-color:#1D1B17}
.float-field input:focus + span,
.float-field input:not(:placeholder-shown) + span{
  transform:translateY(-9px) scale(.78);
  color:#BC5233;
}
.float-field input:focus ~ i{transform:scaleX(1)}`
    },

    {
      id: 'form-checkbox',
      name: 'Drawn Checkbox',
      cat: 'forms',
      tags: ['checkbox', 'svg', 'motion'],
      desc: 'Чекбокс с прочерченной галочкой: SVG-линия рисуется при включении. Подпись с приглушённым пояснением.',
      added: '2026-11-10',
      pop: 83,
      height: 190,
      notes: ['stroke-dashoffset анимирует галочку', 'Скрытый input сохраняет доступность', 'Квадрат, а не скругление'],
      html: `<label class="dcheck">
  <input type="checkbox" checked>
  <span class="dcheck__box"><svg viewBox="0 0 16 16"><path d="m3 8.5 3.5 3.5 6.5-8" fill="none" stroke="#FBF7EF" stroke-width="2.2"/></svg></span>
  <span class="dcheck__text">Присылать обновления библиотеки<small>Раз в две недели, не чаще</small></span>
</label>`,
      css: `.dcheck{
  display:flex;
  align-items:flex-start;
  gap:12px;
  width:280px;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
  cursor:pointer;
  user-select:none;
}
.dcheck input{position:absolute;opacity:0;width:0;height:0}
.dcheck__box{
  width:22px;
  height:22px;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  flex:none;
  margin-top:1px;
  transition:background .25s ease;
}
.dcheck__box svg{
  width:22px;height:22px;
  padding:4px;
  display:block;
  stroke-dasharray:18;
  stroke-dashoffset:18;
  transition:stroke-dashoffset .35s cubic-bezier(.65,0,.35,1);
}
.dcheck input:checked + .dcheck__box{background:#1D1B17}
.dcheck input:checked + .dcheck__box svg{stroke-dashoffset:0}
.dcheck input:focus-visible + .dcheck__box{outline:2px solid #BC5233;outline-offset:2px}
.dcheck__text{font-size:13px;line-height:1.4}
.dcheck__text small{
  display:block;
  font-family:'IBM Plex Mono',monospace;
  font-size:8.5px;
  letter-spacing:.06em;
  color:#756E61;
  margin-top:3px;
}`
    },

    {
      id: 'form-toggle',
      name: 'Ink Switch',
      cat: 'forms',
      tags: ['switch', 'toggle', 'state'],
      desc: 'Переключатель с квадратным ползунком и подписями состояний. При включении меняется и цвет дорожки, и текст.',
      added: '2026-11-12',
      pop: 92,
      height: 180,
      notes: ['Кнопка с role="switch"', 'Позиция ползунка через translateX', 'Текстовые метки меняются'],
      html: `<button class="ink-switch" type="button" role="switch" aria-checked="false">
  <span class="ink-switch__track"><span class="ink-switch__thumb"></span></span>
  <span class="ink-switch__label"><b>Тёмная тема</b><small data-switch-state>выключена</small></span>
</button>`,
      css: `.ink-switch{
  display:flex;
  align-items:center;
  gap:14px;
  padding:14px 16px;
  border:1px solid #C7B9A2;
  background:#FBF7EF;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
  cursor:pointer;
  width:270px;
  text-align:left;
}
.ink-switch__track{
  position:relative;
  width:46px;
  height:26px;
  background:#D9CDB9;
  flex:none;
  transition:background .3s ease;
}
.ink-switch__thumb{
  position:absolute;
  top:3px;left:3px;
  width:20px;height:20px;
  background:#1D1B17;
  transition:transform .35s cubic-bezier(.16,1,.3,1), background .3s ease;
}
.ink-switch[aria-checked="true"] .ink-switch__track{background:#BC5233}
.ink-switch[aria-checked="true"] .ink-switch__thumb{transform:translateX(20px);background:#FBF7EF}
.ink-switch__label b{display:block;font-size:13px;font-weight:600}
.ink-switch__label small{
  display:block;
  font-family:'IBM Plex Mono',monospace;
  font-size:8.5px;
  letter-spacing:.08em;
  text-transform:uppercase;
  color:#A1988A;
  margin-top:1px;
}`,
      js: `const sw = root.querySelector('.ink-switch');
const state = root.querySelector('[data-switch-state]');
sw.addEventListener('click', () => {
  const on = sw.getAttribute('aria-checked') === 'true';
  sw.setAttribute('aria-checked', String(!on));
  state.textContent = on ? 'выключена' : 'включена';
});`
    },

    {
      id: 'form-radio-cards',
      name: 'Radio Cards',
      cat: 'forms',
      tags: ['radio', 'cards', 'selection'],
      desc: 'Выбор тарифа карточками: настоящие radio-инпуты, спрятанные под оформлением. Выбранная карточка получает рамку и метку.',
      added: '2026-11-06',
      pop: 86,
      height: 300,
      notes: ['Нативные radio без JS', 'Акцентная рамка и заливка', 'Сетка из трёх вариантов'],
      html: `<fieldset class="rcards">
  <legend>Срок подписки</legend>
  <label><input type="radio" name="plan" value="1"><span><b>1 месяц</b><small>490 ₽</small></span></label>
  <label><input type="radio" name="plan" value="6" checked><span><b>6 месяцев</b><small>2 490 ₽</small></span></label>
  <label><input type="radio" name="plan" value="12"><span><b>12 месяцев</b><small>4 190 ₽</small></span></label>
</fieldset>`,
      css: `.rcards{
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:6px;
  width:310px;
  margin:0;
  padding:0;
  border:0;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
}
.rcards legend{
  font-family:'IBM Plex Mono',monospace;
  font-size:9px;
  letter-spacing:.12em;
  text-transform:uppercase;
  color:#756E61;
  margin-bottom:8px;
  padding:0;
}
.rcards label{position:relative;cursor:pointer}
.rcards input{position:absolute;opacity:0;width:0;height:0}
.rcards label > span{
  display:block;
  padding:12px 10px;
  border:1px solid #C7B9A2;
  background:#FBF7EF;
  transition:border-color .25s ease, background .25s ease;
}
.rcards b{display:block;font-size:11.5px;font-weight:600;letter-spacing:-.01em}
.rcards small{
  display:block;
  font-family:'IBM Plex Mono',monospace;
  font-size:11px;
  color:#756E61;
  margin-top:5px;
}
.rcards label:hover > span{border-color:#1D1B17}
.rcards input:checked + span{
  border-color:#1D1B17;
  background:#EDE4D4;
  box-shadow:inset 0 -3px 0 #BC5233;
}
.rcards input:checked + span small{color:#BC5233}
.rcards input:focus-visible + span{outline:2px solid #BC5233;outline-offset:2px}`
    },

    {
      id: 'form-range',
      name: 'Range With Bubble',
      cat: 'forms',
      tags: ['range', 'slider', 'js'],
      desc: 'Ползунок с плавающим значением, которое следует за бегунком. Дорожка заполняется терракотой слева от позиции.',
      added: '2026-11-08',
      pop: 80,
      height: 220,
      notes: ['Значение позиционируется в JS', 'Заполнение через CSS-переменную', 'Скрытый label для доступности'],
      html: `<div class="rng">
  <div class="rng__top">
    <label for="rng1">Ширина контейнера</label>
    <output for="rng1" data-rng-out>720 px</output>
  </div>
  <div class="rng__wrap">
    <span class="rng__bubble" data-rng-bubble>720</span>
    <input id="rng1" type="range" min="320" max="1440" step="40" value="720">
  </div>
  <div class="rng__scale"><span>320</span><span>880</span><span>1440</span></div>
</div>`,
      css: `.rng{width:300px;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.rng__top{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:16px}
.rng__top label{font-size:12.5px;font-weight:500}
.rng__top output{font-family:'IBM Plex Mono',monospace;font-size:11px;color:#BC5233}
.rng__wrap{position:relative;padding-top:14px}
.rng__bubble{
  position:absolute;
  top:-14px;
  left:50%;
  transform:translateX(-50%);
  background:#1D1B17;
  color:#F4EEE4;
  font-family:'IBM Plex Mono',monospace;
  font-size:9px;
  padding:3px 6px;
  pointer-events:none;
  transition:left .05s linear;
}
.rng__bubble::after{
  content:"";
  position:absolute;
  left:50%;bottom:-4px;
  width:0;height:0;
  border:4px solid transparent;
  border-top-color:#1D1B17;
  border-bottom:0;
  transform:translateX(-50%);
}
.rng input[type="range"]{
  -webkit-appearance:none;
  appearance:none;
  width:100%;
  height:2px;
  background:linear-gradient(to right, #BC5233 0%, #BC5233 var(--fill,50%), #D9CDB9 var(--fill,50%), #D9CDB9 100%);
  outline:none;
  cursor:pointer;
}
.rng input[type="range"]::-webkit-slider-thumb{
  -webkit-appearance:none;
  width:14px;height:14px;
  background:#FBF7EF;
  border:1.5px solid #1D1B17;
  cursor:grab;
  transition:transform .15s ease;
}
.rng input[type="range"]::-webkit-slider-thumb:active{transform:scale(1.25);cursor:grabbing}
.rng input[type="range"]::-moz-range-thumb{
  width:14px;height:14px;
  background:#FBF7EF;
  border:1.5px solid #1D1B17;
  border-radius:0;
  cursor:grab;
}
.rng__scale{
  display:flex;
  justify-content:space-between;
  margin-top:10px;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.06em;
  color:#A1988A;
}`,
      js: `const input = root.querySelector('input[type="range"]');
const bubble = root.querySelector('[data-rng-bubble]');
const out = root.querySelector('[data-rng-out]');

function sync() {
  const min = Number(input.min);
  const max = Number(input.max);
  const val = Number(input.value);
  const p = (val - min) / (max - min) * 100;
  input.style.setProperty('--fill', p + '%');
  bubble.style.left = 'calc(' + p + '% + ' + (7 - p * 0.14) + 'px)';
  bubble.textContent = val;
  out.textContent = val + ' px';
}
input.addEventListener('input', sync);
sync();`
    },

    {
      id: 'form-dropzone',
      name: 'File Dropzone',
      cat: 'forms',
      tags: ['upload', 'drag', 'js'],
      desc: 'Зона загрузки файлов с реакцией на перетаскивание и списком выбранных. Поддерживает клик и drag & drop.',
      added: '2026-11-11',
      pop: 77,
      height: 320,
      notes: ['Состояние is-dragging', 'Список файлов с размером', 'Проверка типа не блокирует демо'],
      html: `<div class="dz">
  <label class="dz__zone">
    <input type="file" multiple>
    <span class="dz__icon" aria-hidden="true"></span>
    <b>Перетащите файлы</b>
    <small>или нажмите, чтобы выбрать</small>
  </label>
  <ul class="dz__list" data-dz-list></ul>
</div>`,
      css: `.dz{width:300px;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.dz__zone{
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:3px;
  padding:26px 16px;
  border:1px dashed #A1988A;
  background:#FBF7EF;
  cursor:pointer;
  transition:border-color .25s ease, background .25s ease;
  text-align:center;
}
.dz__zone:hover,.dz.is-dragging .dz__zone{border-color:#BC5233;background:#EDE4D4}
.dz__zone input{position:absolute;opacity:0;width:0;height:0}
.dz__icon{
  width:32px;height:32px;
  border:1px solid #1D1B17;
  position:relative;
  margin-bottom:8px;
}
.dz__icon::before,.dz__icon::after{
  content:"";
  position:absolute;
  background:#1D1B17;
}
.dz__icon::before{left:50%;top:9px;width:1px;height:14px;transform:translateX(-50%)}
.dz__icon::after{top:50%;left:9px;height:1px;width:14px;transform:translateY(-50%)}
.dz__zone b{font-size:12.5px;font-weight:600}
.dz__zone small{font-family:'IBM Plex Mono',monospace;font-size:8.5px;letter-spacing:.04em;color:#756E61}
.dz__list{display:grid;gap:4px;margin-top:8px}
.dz__list li{
  display:flex;
  justify-content:space-between;
  gap:10px;
  padding:7px 9px;
  background:#EDE4D4;
  border-left:2px solid #BC5233;
  font-family:'IBM Plex Mono',monospace;
  font-size:9.5px;
  overflow:hidden;
}
.dz__list li span:first-child{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dz__list li span:last-child{color:#756E61;flex:none}`,
      js: `const dz = root.querySelector('.dz');
const input = root.querySelector('.dz__zone input');
const list = root.querySelector('[data-dz-list]');

function render(files) {
  list.innerHTML = '';
  Array.from(files).slice(0, 3).forEach((f) => {
    const li = document.createElement('li');
    const kb = f.size > 1048576 ? (f.size / 1048576).toFixed(1) + ' МБ' : Math.max(1, Math.round(f.size / 1024)) + ' КБ';
    li.innerHTML = '<span>' + f.name + '</span><span>' + kb + '</span>';
    list.appendChild(li);
  });
}
input.addEventListener('change', () => render(input.files));
['dragenter', 'dragover'].forEach((ev) => dz.addEventListener(ev, (e) => {
  e.preventDefault();
  dz.classList.add('is-dragging');
}));
['dragleave', 'drop'].forEach((ev) => dz.addEventListener(ev, (e) => {
  e.preventDefault();
  dz.classList.remove('is-dragging');
}));
dz.addEventListener('drop', (e) => {
  if (e.dataTransfer.files.length) render(e.dataTransfer.files);
});`
    },

    {
      id: 'form-otp',
      name: 'OTP Cells',
      cat: 'forms',
      tags: ['otp', 'code', 'js'],
      desc: 'Четыре ячейки для кода подтверждения. Ввод перескакивает на следующую, Backspace возвращает назад, вставка распределяет цифры.',
      added: '2026-11-15',
      pop: 85,
      height: 230,
      notes: ['Автопереход между ячейками', 'Вставка кода целиком', 'Заполненная ячейка выделяется'],
      html: `<div class="otp">
  <p>Код из письма <b>•••@forma.dev</b></p>
  <div class="otp__cells">
    <input inputmode="numeric" maxlength="1" aria-label="Цифра 1">
    <input inputmode="numeric" maxlength="1" aria-label="Цифра 2">
    <input inputmode="numeric" maxlength="1" aria-label="Цифра 3">
    <input inputmode="numeric" maxlength="1" aria-label="Цифра 4">
  </div>
  <button type="button">Отправить заново · 0:42</button>
</div>`,
      css: `.otp{width:250px;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.otp p{font-size:11.5px;color:#756E61;margin-bottom:10px}
.otp p b{color:#1D1B17;font-weight:500}
.otp__cells{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.otp__cells input{
  width:100%;
  aspect-ratio:1;
  border:1px solid #C7B9A2;
  background:#FBF7EF;
  text-align:center;
  font-family:'Archivo',sans-serif;
  font-size:20px;
  font-weight:600;
  color:#1D1B17;
  outline:none;
  transition:border-color .2s ease, background .2s ease;
}
.otp__cells input:focus{border-color:#1D1B17;background:#FFFDF8}
.otp__cells input:not(:placeholder-shown){border-color:#BC5233}
.otp__cells input.filled{background:#EDE4D4;border-color:#BC5233}
.otp button{
  margin-top:12px;
  border:0;background:none;padding:0;
  font-family:'IBM Plex Mono',monospace;
  font-size:8.5px;
  letter-spacing:.08em;
  text-transform:uppercase;
  color:#756E61;
  border-bottom:1px solid #C7B9A2;
  padding-bottom:2px;
  cursor:pointer;
}
.otp button:hover{color:#BC5233;border-color:#BC5233}`,
      js: `const cells = Array.from(root.querySelectorAll('.otp__cells input'));
function mark() {
  cells.forEach((c) => c.classList.toggle('filled', c.value !== ''));
}
cells.forEach((cell, i) => {
  cell.addEventListener('input', () => {
    cell.value = cell.value.replace(/\\D/g, '').slice(0, 1);
    mark();
    if (cell.value && cells[i + 1]) cells[i + 1].focus();
  });
  cell.addEventListener('keydown', (e) => {
    if (e.key === 'Backspace' && !cell.value && cells[i - 1]) cells[i - 1].focus();
  });
  cell.addEventListener('paste', (e) => {
    const text = (e.clipboardData || window.clipboardData).getData('text').replace(/\\D/g, '');
    if (!text) return;
    e.preventDefault();
    text.split('').slice(0, cells.length - i).forEach((ch, k) => {
      cells[i + k].value = ch;
    });
    mark();
    cells[Math.min(i + text.length, cells.length - 1)].focus();
  });
});`
    },

    {
      id: 'form-strength',
      name: 'Password Meter',
      cat: 'forms',
      tags: ['password', 'validation', 'js'],
      desc: 'Поле пароля с четырёхступенчатым индикатором надёжности. Шкала меняет цвет и подпись по мере усложнения.',
      added: '2026-11-04',
      pop: 74,
      height: 250,
      notes: ['Оценка по длине и набору символов', 'Четыре сегмента шкалы', 'Кнопка показа пароля'],
      html: `<div class="pwd">
  <div class="pwd__field">
    <input type="password" placeholder="Придумайте пароль" aria-label="Пароль" value="klassika">
    <button type="button" data-pwd-eye aria-label="Показать пароль">показать</button>
  </div>
  <div class="pwd__bars"><i></i><i></i><i></i><i></i></div>
  <div class="pwd__meta"><span data-pwd-label>Слабый</span><span data-pwd-hint>добавьте цифры и символы</span></div>
</div>`,
      css: `.pwd{width:290px;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.pwd__field{display:flex;border:1px solid #C7B9A2;background:#FBF7EF;transition:border-color .2s ease}
.pwd__field:focus-within{border-color:#1D1B17}
.pwd__field input{
  flex:1;
  min-width:0;
  border:0;
  background:none;
  padding:12px 13px;
  font-family:'IBM Plex Mono',monospace;
  font-size:12px;
  outline:none;
}
.pwd__field button{
  border:0;
  border-left:1px solid #D9CDB9;
  background:none;
  padding:0 12px;
  font-family:'IBM Plex Mono',monospace;
  font-size:8.5px;
  letter-spacing:.06em;
  text-transform:uppercase;
  color:#756E61;
  cursor:pointer;
}
.pwd__bars{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-top:9px}
.pwd__bars i{height:4px;background:#D9CDB9;transition:background .3s ease}
.pwd.is-weak .pwd__bars i:nth-child(1){background:#BC5233}
.pwd.is-medium .pwd__bars i:nth-child(-n+2){background:#D89A4C}
.pwd.is-strong .pwd__bars i:nth-child(-n+3){background:#8B9368}
.pwd.is-perfect .pwd__bars i{background:#5C6748}
.pwd__meta{
  display:flex;
  justify-content:space-between;
  gap:8px;
  margin-top:7px;
  font-family:'IBM Plex Mono',monospace;
  font-size:8.5px;
  letter-spacing:.04em;
  color:#756E61;
}
.pwd__meta span:first-child{color:#1D1B17}`,
      js: `const box = root.querySelector('.pwd');
const input = root.querySelector('.pwd input');
const label = root.querySelector('[data-pwd-label]');
const hint = root.querySelector('[data-pwd-hint]');
const eye = root.querySelector('[data-pwd-eye]');

function score(v) {
  let s = 0;
  if (v.length >= 8) s++;
  if (/[A-Z]/.test(v) && /[a-z]/.test(v)) s++;
  if (/\\d/.test(v)) s++;
  if (/[^\\w]/.test(v)) s++;
  return s;
}
function update() {
  const v = input.value;
  const s = v.length === 0 ? 0 : Math.min(4, Math.max(1, score(v)));
  box.className = 'pwd ' + ['', 'is-weak', 'is-medium', 'is-strong', 'is-perfect'][s];
  label.textContent = ['пустой', 'Слабый', 'Средний', 'Надёжный', 'Отличный'][s];
  hint.textContent = ['', 'добавьте длину', 'добавьте цифры', 'почти готово', 'так держать'][s];
}
input.addEventListener('input', update);
eye.addEventListener('click', () => {
  const show = input.type === 'password';
  input.type = show ? 'text' : 'password';
  eye.textContent = show ? 'скрыть' : 'показать';
});
update();`
    },

    {
      id: 'form-validate',
      name: 'Inline Validation',
      cat: 'forms',
      tags: ['validation', 'form', 'js'],
      desc: 'Форма подписки с проверкой e-mail при отправке: поле получает состояние ошибки, а под ним появляется пояснение.',
      added: '2026-10-30',
      pop: 71,
      height: 250,
      notes: ['Проверка регулярным выражением', 'aria-invalid и текст ошибки', 'Успешное состояние инвертирует кнопку'],
      html: `<form class="vform" novalidate>
  <label for="vmail">Подписка на выпуски</label>
  <input id="vmail" type="email" placeholder="name@studio.ru" autocomplete="email">
  <p class="vform__msg" data-vmsg></p>
  <button type="submit">Подписаться →</button>
</form>`,
      css: `.vform{width:280px;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.vform label{
  display:block;
  font-family:'IBM Plex Mono',monospace;
  font-size:9px;
  letter-spacing:.12em;
  text-transform:uppercase;
  color:#756E61;
  margin-bottom:7px;
}
.vform input{
  width:100%;
  padding:12px 13px;
  border:1px solid #C7B9A2;
  background:#FBF7EF;
  font-family:inherit;
  font-size:13px;
  outline:none;
  transition:border-color .2s ease;
}
.vform input:focus{border-color:#1D1B17}
.vform.is-error input{border-color:#BC5233;background:#FBF1ED}
.vform.is-ok input{border-color:#5C6748}
.vform__msg{
  min-height:16px;
  font-family:'IBM Plex Mono',monospace;
  font-size:8.5px;
  letter-spacing:.03em;
  color:#BC5233;
  padding-top:5px;
}
.vform.is-ok .vform__msg{color:#5C6748}
.vform button{
  width:100%;
  margin-top:6px;
  padding:11px;
  border:1px solid #1D1B17;
  background:#1D1B17;
  color:#F4EEE4;
  font-family:'IBM Plex Mono',monospace;
  font-size:9.5px;
  letter-spacing:.12em;
  text-transform:uppercase;
  cursor:pointer;
  transition:background .25s ease;
}
.vform button:hover{background:#BC5233;border-color:#BC5233}`,
      js: `const form = root.querySelector('.vform');
const input = root.querySelector('.vform input');
const msg = root.querySelector('[data-vmsg]');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const value = input.value.trim();
  const ok = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(value);
  form.classList.toggle('is-error', !ok);
  form.classList.toggle('is-ok', ok);
  input.setAttribute('aria-invalid', String(!ok));
  msg.textContent = ok ? 'Готово — письмо уже в пути' : 'Проверьте адрес: нужен вид name@domain.ru';
});
input.addEventListener('input', () => {
  form.classList.remove('is-error');
  msg.textContent = '';
});`
    },

    {
      id: 'form-select',
      name: 'List Select',
      cat: 'forms',
      tags: ['select', 'dropdown', 'js'],
      desc: 'Кастомный селект с раскрывающимся списком, галочкой у выбранного значения и поддержкой Escape.',
      added: '2026-11-03',
      pop: 76,
      height: 300,
      notes: ['Состояние в data-value', 'Список закрывается по Escape', 'Стрелка переворачивается'],
      html: `<div class="sel">
  <span class="sel__label">Категория компонента</span>
  <button class="sel__trigger" type="button" aria-haspopup="listbox" aria-expanded="false">
    <b>Кнопки</b>
    <svg viewBox="0 0 12 12" aria-hidden="true"><path d="m2 4.5 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>
  </button>
  <ul class="sel__list" role="listbox">
    <li role="option" aria-selected="true" tabindex="0">Кнопки</li>
    <li role="option" aria-selected="false" tabindex="0">Карточки</li>
    <li role="option" aria-selected="false" tabindex="0">Формы</li>
    <li role="option" aria-selected="false" tabindex="0">Загрузчики</li>
  </ul>
</div>`,
      css: `.sel{position:relative;width:260px;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.sel__label{
  display:block;
  font-family:'IBM Plex Mono',monospace;
  font-size:8.5px;
  letter-spacing:.12em;
  text-transform:uppercase;
  color:#756E61;
  margin-bottom:6px;
}
.sel__trigger{
  display:flex;
  align-items:center;
  justify-content:space-between;
  width:100%;
  padding:12px 13px;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  cursor:pointer;
  text-align:left;
}
.sel__trigger b{font-weight:500;font-size:13px}
.sel__trigger svg{width:12px;height:12px;transition:transform .3s ease}
.sel.is-open .sel__trigger svg{transform:rotate(180deg)}
.sel__list{
  position:absolute;
  left:0;right:0;
  top:calc(100% + 4px);
  z-index:4;
  background:#FBF7EF;
  border:1px solid #1D1B17;
  padding:4px;
  opacity:0;
  visibility:hidden;
  transform:translateY(-6px);
  transition:opacity .2s ease, transform .25s ease, visibility .2s;
  box-shadow:5px 5px 0 rgba(29,27,23,.12);
}
.sel.is-open .sel__list{opacity:1;visibility:visible;transform:none}
.sel__list li{
  display:flex;
  justify-content:space-between;
  align-items:center;
  padding:9px 10px;
  font-size:12.5px;
  cursor:pointer;
  outline:none;
}
.sel__list li:hover,.sel__list li:focus{background:#EDE4D4}
.sel__list li[aria-selected="true"]{color:#BC5233}
.sel__list li[aria-selected="true"]::after{content:"✓";font-family:'IBM Plex Mono',monospace;font-size:11px}`,
      js: `const sel = root.querySelector('.sel');
const trigger = root.querySelector('.sel__trigger');
const value = root.querySelector('.sel__trigger b');
const options = Array.from(root.querySelectorAll('.sel__list li'));

function close() {
  sel.classList.remove('is-open');
  trigger.setAttribute('aria-expanded', 'false');
}
trigger.addEventListener('click', () => {
  const open = sel.classList.toggle('is-open');
  trigger.setAttribute('aria-expanded', String(open));
});
options.forEach((opt) => {
  function pick() {
    options.forEach((o) => o.setAttribute('aria-selected', 'false'));
    opt.setAttribute('aria-selected', 'true');
    value.textContent = opt.textContent;
    close();
  }
  opt.addEventListener('click', pick);
  opt.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') pick();
  });
});
root.addEventListener('click', (e) => {
  if (sel.classList.contains('is-open') && !e.composedPath().includes(sel)) close();
});
root.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });`
    },

    {
      id: 'form-search-expand',
      name: 'Expanding Search',
      cat: 'forms',
      tags: ['search', 'expand', 'hover'],
      desc: 'Кнопка поиска раскрывается в поле ввода при фокусе. Иконка остаётся на месте, ширина меняется плавно.',
      added: '2026-10-24',
      pop: 67,
      height: 180,
      notes: ['Ширина через transition', 'Фокус остаётся внутри', 'Плейсхолдер появляется позже'],
      html: `<label class="xsearch">
  <span class="xsearch__ico" aria-hidden="true">
    <svg viewBox="0 0 18 18"><circle cx="7.5" cy="7.5" r="4.8" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="m11.5 11.5 4 4" stroke="currentColor" stroke-width="1.5"/></svg>
  </span>
  <input type="search" placeholder="Поиск по библиотеке">
</label>`,
      css: `.xsearch{
  display:flex;
  align-items:center;
  width:52px;
  height:50px;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  overflow:hidden;
  transition:width .4s cubic-bezier(.16,1,.3,1);
  cursor:text;
}
.xsearch:focus-within{width:280px}
.xsearch__ico{
  width:50px;height:48px;
  display:grid;
  place-items:center;
  flex:none;
  color:#1D1B17;
}
.xsearch__ico svg{width:17px;height:17px}
.xsearch input{
  border:0;
  background:none;
  outline:none;
  width:100%;
  height:100%;
  padding-right:14px;
  font-family:'IBM Plex Sans',sans-serif;
  font-size:13px;
  color:#1D1B17;
  opacity:0;
  transition:opacity .3s ease .1s;
}
.xsearch input::placeholder{color:#A1988A}
.xsearch:focus-within input{opacity:1}`
    },

    {
      id: 'form-rating',
      name: 'Rating Mark',
      cat: 'forms',
      tags: ['rating', 'stars', 'js'],
      desc: 'Оценка пятью квадратными марками вместо звёзд. Наведение подсвечивает диапазон, клик фиксирует значение.',
      added: '2026-10-20',
      pop: 65,
      height: 200,
      notes: ['Формы вместо иконок', 'Hover-диапазон и фиксация', 'Подпись оценки меняется'],
      html: `<div class="rating" role="radiogroup" aria-label="Оценка">
  <div class="rating__marks">
    <button type="button" aria-label="1 из 5"></button>
    <button type="button" aria-label="2 из 5"></button>
    <button type="button" aria-label="3 из 5"></button>
    <button type="button" aria-label="4 из 5"></button>
    <button type="button" aria-label="5 из 5"></button>
  </div>
  <p><b data-rate>4.0</b> — достойно</p>
</div>`,
      css: `.rating{font-family:'IBM Plex Sans',sans-serif;color:#1D1B17;text-align:left}
.rating__marks{display:flex;gap:6px}
.rating__marks button{
  width:30px;height:30px;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  cursor:pointer;
  transition:background .18s ease, transform .18s ease;
  padding:0;
  display:grid;
  place-items:center;
}
.rating__marks button::after{
  content:"";
  width:12px;height:12px;
  background:#1D1B17;
  opacity:0;
  transform:scale(.4);
  transition:opacity .18s ease, transform .2s ease, background .18s ease;
}
.rating__marks button.on::after{opacity:1;transform:none}
.rating__marks button.on{border-color:#BC5233}
.rating__marks button.on::after{background:#BC5233}
.rating__marks button:hover{transform:translateY(-2px)}
.rating p{
  margin-top:12px;
  font-family:'IBM Plex Mono',monospace;
  font-size:9px;
  letter-spacing:.08em;
  text-transform:uppercase;
  color:#756E61;
}
.rating p b{color:#1D1B17;font-weight:500;font-size:11px}`,
      js: `const marks = Array.from(root.querySelectorAll('.rating__marks button'));
const out = root.querySelector('[data-rate]');
const words = ['пусто', 'слабо', 'так себе', 'нормально', 'достойно', 'отлично'];
let chosen = 4;

function paint(n) {
  marks.forEach((m, i) => m.classList.toggle('on', i < n));
}
marks.forEach((m, i) => {
  m.addEventListener('mouseenter', () => paint(i + 1));
  m.addEventListener('click', () => {
    chosen = i + 1;
    out.textContent = chosen.toFixed(1) + ' — ' + words[chosen];
    paint(chosen);
  });
});
root.querySelector('.rating__marks').addEventListener('mouseleave', () => paint(chosen));
paint(chosen);`
    }

  ]);
})();
