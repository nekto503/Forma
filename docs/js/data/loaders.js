/* ============================================================
   Loaders — 11 компонентов
   ============================================================ */
(function () {
  FORMA.addComponents([

    {
      id: 'loader-orbit',
      name: 'Orbit',
      cat: 'loaders',
      tags: ['spinner', 'orbit', 'rotation'],
      desc: 'Два спутника обходят общую орбиту с разной скоростью. Кольцо нарисовано тонкой линией, без заливки.',
      added: '2026-11-11',
      pop: 88,
      height: 190,
      notes: ['Два независимых ротатора', 'Кольцо — border с прозрачным верхом', 'Разные скорости создают глубину'],
      html: `<div class="orbit" role="status" aria-label="Загрузка">
  <span class="orbit__ring"></span>
  <span class="orbit__dot"></span>
  <span class="orbit__dot orbit__dot--2"></span>
  <span class="orbit__center"></span>
</div>`,
      css: `.orbit{
  position:relative;
  width:72px;height:72px;
  display:grid;
  place-items:center;
}
.orbit__ring{
  position:absolute;
  inset:0;
  border:1px solid #D9CDB9;
  border-radius:50%;
}
.orbit__dot{
  position:absolute;
  inset:0;
  animation:orbit-spin 2.4s linear infinite;
}
.orbit__dot::before{
  content:"";
  position:absolute;
  top:0;left:50%;
  width:9px;height:9px;
  background:#BC5233;
  border-radius:50%;
  transform:translate(-50%,-50%);
}
.orbit__dot--2{animation-duration:1.5s;animation-direction:reverse}
.orbit__dot--2::before{background:#1D1B17;width:6px;height:6px}
.orbit__center{width:10px;height:10px;background:#1D1B17}
@keyframes orbit-spin{to{transform:rotate(360deg)}}`
    },

    {
      id: 'loader-dots',
      name: 'Dot Cascade',
      cat: 'loaders',
      tags: ['dots', 'bounce', 'minimal'],
      desc: 'Три квадратные точки, которые падают по очереди. Смещение задержек даёт ощущение волны.',
      added: '2026-10-29',
      pop: 72,
      height: 160,
      notes: ['Задержки 0 / .16 / .32s', 'Точки — квадраты для строгости', 'Пауза между циклами'],
      html: `<div class="dcascade" role="status" aria-label="Загрузка">
  <span></span><span></span><span></span>
  <em>собираем</em>
</div>`,
      css: `.dcascade{
  display:flex;
  align-items:center;
  gap:7px;
  font-family:'IBM Plex Mono',monospace;
}
.dcascade span{
  width:9px;height:9px;
  background:#1D1B17;
  animation:dc-bounce 1.1s cubic-bezier(.5,0,.5,1) infinite;
}
.dcascade span:nth-child(2){animation-delay:.14s;background:#BC5233}
.dcascade span:nth-child(3){animation-delay:.28s}
.dcascade em{
  font-style:normal;
  font-size:8.5px;
  letter-spacing:.14em;
  text-transform:uppercase;
  color:#756E61;
  margin-left:8px;
}
@keyframes dc-bounce{
  0%,60%,100%{transform:translateY(0);opacity:1}
  30%{transform:translateY(-9px);opacity:.55}
}`
    },

    {
      id: 'loader-ring',
      name: 'Ring Gauge',
      cat: 'loaders',
      tags: ['svg', 'progress', 'circle'],
      desc: 'Круговой индикатор с процентом внутри. Дуга прокручивается бесконечно, оставаясь в рамках одной четверти.',
      added: '2026-11-13',
      pop: 84,
      height: 200,
      notes: ['SVG circle с pathLength', 'Dash-массив задаёт длину дуги', 'Подпись в центре не вращается'],
      html: `<div class="ring">
  <svg viewBox="0 0 100 100" role="status" aria-label="Загрузка">
    <circle cx="50" cy="50" r="42" fill="none" stroke="#E3D7C2" stroke-width="4"/>
    <circle class="ring__arc" cx="50" cy="50" r="42" fill="none" stroke="#1D1B17" stroke-width="4" pathLength="100"/>
  </svg>
  <span>42<small>%</small></span>
</div>`,
      css: `.ring{
  position:relative;
  width:92px;height:92px;
  display:grid;
  place-items:center;
}
.ring svg{
  width:100%;height:100%;
  transform:rotate(-90deg);
}
.ring__arc{
  stroke-dasharray:26 74;
  stroke-linecap:butt;
  transform-box:fill-box;
  transform-origin:center;
  animation:ring-spin 1.4s linear infinite;
}
.ring span{
  font-family:'Archivo',sans-serif;
  font-size:21px;
  font-weight:700;
  letter-spacing:-.04em;
  color:#1D1B17;
  font-variant-numeric:tabular-nums;
}
.ring span small{font-size:9px;font-weight:500;color:#756E61;margin-left:1px}
@keyframes ring-spin{to{transform:rotate(360deg)}}`
    },

    {
      id: 'loader-skeleton',
      name: 'Skeleton Card',
      cat: 'loaders',
      tags: ['skeleton', 'shimmer', 'content'],
      desc: 'Скелетон карточки: блоки-заглушки с бегущим бликом. Пропорции соответствуют реальному контенту, чтобы не было скачка.',
      added: '2026-11-07',
      pop: 79,
      height: 300,
      notes: ['Блик через linear-gradient', 'Форма повторяет будущую карточку', 'Скруглений нет — только прямоугольники'],
      html: `<div class="skel" aria-hidden="true">
  <div class="skel__media skel__sh"></div>
  <div class="skel__body">
    <div class="skel__line skel__sh" style="width:38%"></div>
    <div class="skel__line skel__sh" style="width:88%;height:14px"></div>
    <div class="skel__line skel__sh" style="width:64%"></div>
    <div class="skel__row">
      <div class="skel__line skel__sh" style="width:34%"></div>
      <div class="skel__btn skel__sh"></div>
    </div>
  </div>
</div>`,
      css: `.skel{
  width:280px;
  border:1px solid #D9CDB9;
  background:#FBF7EF;
}
.skel__media{height:110px;background:#EDE4D4}
.skel__body{padding:14px}
.skel__sh{
  position:relative;
  overflow:hidden;
  background:#E3D7C2;
}
.skel__sh::after{
  content:"";
  position:absolute;
  inset:0;
  background:linear-gradient(90deg,transparent,rgba(251,247,239,.75),transparent);
  transform:translateX(-100%);
  animation:skel-sweep 1.5s infinite;
}
.skel__line{height:9px;margin-bottom:8px}
.skel__row{display:flex;justify-content:space-between;align-items:center;margin-top:16px}
.skel__row .skel__line{margin:0;height:12px}
.skel__btn{width:64px;height:26px;background:#D9CDB9}
@keyframes skel-sweep{to{transform:translateX(100%)}}`
    },

    {
      id: 'loader-bars',
      name: 'Equalizer',
      cat: 'loaders',
      tags: ['bars', 'audio', 'rhythm'],
      desc: 'Пять столбцов разной высоты, пульсирующих вразнобой. Подпись под ними сообщает, что происходит на самом деле.',
      added: '2026-10-23',
      pop: 69,
      height: 190,
      notes: ['scaleY вместо height', 'Пять разных задержек', 'Подпись моноширинным'],
      html: `<div class="eq" role="status">
  <div class="eq__bars"><i></i><i></i><i></i><i></i><i></i></div>
  <p>декодируем звук</p>
</div>`,
      css: `.eq{display:flex;flex-direction:column;align-items:center;gap:12px;font-family:'IBM Plex Mono',monospace}
.eq__bars{display:flex;align-items:center;gap:4px;height:44px}
.eq__bars i{
  width:6px;
  height:100%;
  background:#1D1B17;
  transform-origin:center;
  animation:eq-pulse 1s ease-in-out infinite;
}
.eq__bars i:nth-child(2){background:#BC5233;animation-delay:.12s}
.eq__bars i:nth-child(3){animation-delay:.24s}
.eq__bars i:nth-child(4){background:#BC5233;animation-delay:.36s}
.eq__bars i:nth-child(5){animation-delay:.48s}
.eq p{font-size:8.5px;letter-spacing:.16em;text-transform:uppercase;color:#756E61}
@keyframes eq-pulse{
  0%,100%{transform:scaleY(.28)}
  50%{transform:scaleY(1)}
}`
    },

    {
      id: 'loader-morph',
      name: 'Morphing Square',
      cat: 'loaders',
      tags: ['morph', 'geometry', 'keyframes'],
      desc: 'Квадрат вращается и превращается в круг, затем в узкую полосу. Четыре фазы, один элемент.',
      added: '2026-11-05',
      pop: 73,
      height: 190,
      notes: ['border-radius в keyframes', 'Вращение на 360°', 'Цикл на 2.4 секунды'],
      html: `<div class="morph" role="status" aria-label="Загрузка">
  <span></span>
</div>`,
      css: `.morph{
  width:70px;height:70px;
  display:grid;
  place-items:center;
}
.morph span{
  width:34px;height:34px;
  background:#BC5233;
  animation:morph-shape 2.4s cubic-bezier(.65,0,.35,1) infinite;
}
@keyframes morph-shape{
  0%{border-radius:0;transform:rotate(0);background:#BC5233;width:34px;height:34px}
  33%{border-radius:50%;transform:rotate(180deg);background:#1D1B17;width:34px;height:34px}
  66%{border-radius:0;transform:rotate(360deg);background:#D89A4C;width:8px;height:44px}
  100%{border-radius:0;transform:rotate(540deg);background:#BC5233;width:34px;height:34px}
}`
    },

    {
      id: 'loader-wipe',
      name: 'Wipe Caption',
      cat: 'loaders',
      tags: ['text', 'mask', 'progress'],
      desc: 'Надпись «ФОРМИРУЕМ» с бликом, который проходит по буквам. Ниже — счётчик кадров.',
      added: '2026-10-31',
      pop: 70,
      height: 170,
      notes: ['background-clip: text', 'Анимация позиции блика', 'Моноширинный счётчик'],
      html: `<div class="wipe" role="status">
  <p>Формируем</p>
  <span class="wipe__meta">кадр <b data-frame>001</b> / 240</span>
</div>`,
      css: `.wipe{font-family:'Archivo',sans-serif;text-align:left}
.wipe p{
  font-size:38px;
  font-weight:800;
  letter-spacing:-.04em;
  line-height:1;
  background:linear-gradient(100deg,#D9CDB9 30%,#1D1B17 48%,#1D1B17 52%,#D9CDB9 70%);
  background-size:260% 100%;
  -webkit-background-clip:text;
  background-clip:text;
  color:transparent;
  animation:wipe-run 1.8s ease-in-out infinite;
}
.wipe__meta{
  display:block;
  margin-top:9px;
  font-family:'IBM Plex Mono',monospace;
  font-size:8.5px;
  letter-spacing:.12em;
  text-transform:uppercase;
  color:#A1988A;
}
.wipe__meta b{color:#BC5233;font-weight:500}
@keyframes wipe-run{
  0%{background-position:120% 0}
  100%{background-position:-20% 0}
}`,
      js: `const frame = root.querySelector('[data-frame]');
let n = 1;
setInterval(() => {
  n = n >= 240 ? 1 : n + 1;
  frame.textContent = String(n).padStart(3, '0');
}, 60);`
    },

    {
      id: 'loader-line',
      name: 'Indeterminate Line',
      cat: 'loaders',
      tags: ['line', 'indeterminate', 'thin'],
      desc: 'Тонкая линия, которая бесконечно проезжает по контейнеру. Классика, очищенная от градиентов и скруглений.',
      added: '2026-10-18',
      pop: 62,
      height: 160,
      notes: ['Один бегунок с паузой', 'Ширина 34%', 'Работает поверх любого фона'],
      html: `<div class="iline">
  <div class="iline__track"><span></span></div>
  <div class="iline__meta"><span>подгрузка данных</span><span>ожидание</span></div>
</div>`,
      css: `.iline{width:280px;font-family:'IBM Plex Mono',monospace}
.iline__track{
  height:2px;
  background:#E3D7C2;
  overflow:hidden;
}
.iline__track span{
  display:block;
  width:34%;height:100%;
  background:#1D1B17;
  animation:iline-run 1.5s cubic-bezier(.65,0,.35,1) infinite;
}
.iline__meta{
  display:flex;
  justify-content:space-between;
  margin-top:7px;
  font-size:8px;
  letter-spacing:.12em;
  text-transform:uppercase;
  color:#A1988A;
}
@keyframes iline-run{
  0%{transform:translateX(-100%)}
  100%{transform:translateX(400%)}
}`
    },

    {
      id: 'loader-percent',
      name: 'Percent Loader',
      cat: 'loaders',
      tags: ['counter', 'progress', 'js'],
      desc: 'Счётчик процентов с линейкой и засечками. Прогресс доходит до 100 и начинается заново.',
      added: '2026-11-16',
      pop: 82,
      height: 220,
      notes: ['requestAnimationFrame', 'Засечки каждые 10%', 'Большие цифры с tabular-nums'],
      html: `<div class="pl">
  <div class="pl__top">
    <b data-pl-num>0</b><span>%</span>
    <em>сборка формы</em>
  </div>
  <div class="pl__track"><i data-pl-bar></i></div>
  <div class="pl__ticks" aria-hidden="true">
    <span>0</span><span>20</span><span>40</span><span>60</span><span>80</span><span>100</span>
  </div>
</div>`,
      css: `.pl{width:290px;font-family:'IBM Plex Mono',monospace;color:#1D1B17}
.pl__top{display:flex;align-items:baseline;margin-bottom:10px}
.pl__top b{
  font-family:'Archivo',sans-serif;
  font-size:46px;
  font-weight:800;
  letter-spacing:-.05em;
  line-height:1;
  font-variant-numeric:tabular-nums;
}
.pl__top span{font-family:'Archivo',sans-serif;font-size:16px;color:#756E61;margin-left:2px}
.pl__top em{margin-left:auto;font-style:normal;font-size:8px;letter-spacing:.12em;text-transform:uppercase;color:#A1988A}
.pl__track{height:8px;background:#E3D7C2;overflow:hidden}
.pl__track i{display:block;height:100%;width:0;background:#BC5233;transition:width .12s linear}
.pl__ticks{display:flex;justify-content:space-between;margin-top:6px;font-size:7.5px;color:#A1988A}`,
      js: `const num = root.querySelector('[data-pl-num]');
const bar = root.querySelector('[data-pl-bar]');
let value = 0;
let dir = 1;

setInterval(() => {
  value += dir * (Math.random() * 4 + 1);
  if (value >= 100) { value = 100; dir = -1; }
  if (value <= 0) { value = 0; dir = 1; }
  num.textContent = Math.round(value);
  bar.style.width = value + '%';
}, 120);`
    },

    {
      id: 'loader-grid',
      name: 'Grid Pulse',
      cat: 'loaders',
      tags: ['grid', 'pulse', 'geometry'],
      desc: 'Сетка 3×3, где клетки загораются по диагонали. Ритм читается как волна из левого верхнего угла.',
      added: '2026-10-27',
      pop: 66,
      height: 190,
      notes: ['Девять клеток, задержка по индексу', 'Заливка вместо масштаба', 'Никаких скруглений'],
      html: `<div class="gpulse" role="status" aria-label="Загрузка">
  <span style="--d:0"></span><span style="--d:1"></span><span style="--d:2"></span>
  <span style="--d:1"></span><span style="--d:2"></span><span style="--d:3"></span>
  <span style="--d:2"></span><span style="--d:3"></span><span style="--d:4"></span>
</div>`,
      css: `.gpulse{
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:5px;
  width:64px;
  height:64px;
}
.gpulse span{
  background:#E3D7C2;
  animation:gp-pulse 1.4s ease-in-out infinite;
  animation-delay:calc(var(--d) * .12s);
}
.gpulse span:nth-child(5){background:#BC5233}
@keyframes gp-pulse{
  0%,100%{background:#E3D7C2;transform:scale(1)}
  40%{background:#1D1B17;transform:scale(.86)}
}`
    },

    {
      id: 'loader-steps',
      name: 'Build Steps',
      cat: 'loaders',
      tags: ['steps', 'process', 'js'],
      desc: 'Три этапа сборки, которые последовательно проходят: проверка, компиляция, публикация. Галочки и время выполнения.',
      added: '2026-11-09',
      pop: 78,
      height: 270,
      notes: ['Активный шаг помечен квадратом', 'Прошедшие получают галочку', 'Полный цикл перезапускается'],
      html: `<ol class="bsteps" role="status" aria-live="polite">
  <li data-step="0"><span class="bsteps__ico"></span><b>Проверка синтаксиса</b><em>0.4 с</em></li>
  <li data-step="1"><span class="bsteps__ico"></span><b>Сборка стилей</b><em>1.2 с</em></li>
  <li data-step="2"><span class="bsteps__ico"></span><b>Публикация</b><em>0.8 с</em></li>
</ol>`,
      css: `.bsteps{
  width:280px;
  display:grid;
  gap:1px;
  background:#D9CDB9;
  border:1px solid #D9CDB9;
  font-family:'IBM Plex Sans',sans-serif;
  color:#A1988A;
}
.bsteps li{
  display:flex;
  align-items:center;
  gap:10px;
  padding:11px 12px;
  background:#FBF7EF;
  transition:color .3s ease, background .3s ease;
}
.bsteps__ico{
  width:14px;height:14px;
  border:1px solid currentColor;
  flex:none;
  position:relative;
}
.bsteps b{font-size:12px;font-weight:500}
.bsteps em{
  margin-left:auto;
  font-style:normal;
  font-family:'IBM Plex Mono',monospace;
  font-size:8.5px;
  letter-spacing:.04em;
}
.bsteps li.is-active{color:#1D1B17;background:#EDE4D4}
.bsteps li.is-active .bsteps__ico{border-color:#BC5233;border-width:2px;animation:bs-blink 1s steps(2) infinite}
.bsteps li.is-done{color:#1D1B17}
.bsteps li.is-done .bsteps__ico{background:#5C6748;border-color:#5C6748}
.bsteps li.is-done .bsteps__ico::after{
  content:"";
  position:absolute;
  left:3.5px;top:1px;
  width:4px;height:7px;
  border:solid #FBF7EF;
  border-width:0 1.5px 1.5px 0;
  transform:rotate(45deg);
}
.bsteps li.is-done em{color:#5C6748}
@keyframes bs-blink{50%{opacity:.25}}`,
      js: `const items = Array.from(root.querySelectorAll('.bsteps li'));
let step = 0;

function paint() {
  items.forEach((li, i) => {
    li.classList.toggle('is-done', i < step);
    li.classList.toggle('is-active', i === step);
  });
}
paint();
setInterval(() => {
  step = (step + 1) % 4;
  paint();
}, 1400);`
    }

  ]);
})();
