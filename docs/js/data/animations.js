/* ============================================================
   Animations — 11 компонентов
   ============================================================ */
(function () {
  FORMA.addComponents([

    {
      id: 'anim-marquee',
      name: 'Editorial Marquee',
      cat: 'animations',
      tags: ['marquee', 'ticker', 'loop'],
      desc: 'Бесконечная строка с чередованием начертаний: антиква, гротеск, моноширинный. Лента движется без рывка.',
      added: '2026-11-15',
      pop: 93,
      height: 200,
      notes: ['Две копии контента для бесшовности', 'Разные начертания в одной ленте', 'Пауза при наведении'],
      html: `<div class="mq">
  <div class="mq__track">
    <span>типографика</span><b>·</b><em>ритм</em><b>·</b><span>сетка</span><b>·</b><em>отступ</em><b>·</b>
    <span>типографика</span><b>·</b><em>ритм</em><b>·</b><span>сетка</span><b>·</b><em>отступ</em><b>·</b>
  </div>
</div>`,
      css: `.mq{
  width:min(440px,100%);
  border-top:1px solid #1D1B17;
  border-bottom:1px solid #1D1B17;
  padding:12px 0;
  overflow:hidden;
  font-family:'Archivo',sans-serif;
  color:#1D1B17;
}
.mq__track{
  display:flex;
  align-items:baseline;
  gap:14px;
  width:max-content;
  animation:mq-run 18s linear infinite;
}
.mq:hover .mq__track{animation-play-state:paused}
.mq__track span{font-size:30px;font-weight:700;letter-spacing:-.03em;text-transform:lowercase}
.mq__track em{
  font-family:'Instrument Serif',serif;
  font-style:italic;
  font-size:34px;
  color:#BC5233;
}
.mq__track b{color:#A1988A;font-weight:400;font-size:20px}
@keyframes mq-run{to{transform:translateX(-50%)}}`
    },

    {
      id: 'anim-typewriter',
      name: 'Typewriter',
      cat: 'animations',
      tags: ['text', 'typing', 'js'],
      desc: 'Печатающая строка с курсором-блоком. Фразы сменяют друг друга: печать, пауза, стирание.',
      added: '2026-11-12',
      pop: 85,
      height: 200,
      notes: ['Таймер на символ', 'Фазы печати и стирания', 'Курсор мигает всегда'],
      html: `<div class="tw">
  <span class="tw__pre">Сейчас собираем:</span>
  <div class="tw__line"><span data-tw-text></span><i class="tw__caret"></i></div>
</div>`,
      css: `.tw{font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.tw__pre{
  display:block;
  font-family:'IBM Plex Mono',monospace;
  font-size:8.5px;
  letter-spacing:.14em;
  text-transform:uppercase;
  color:#756E61;
  margin-bottom:8px;
}
.tw__line{
  display:flex;
  align-items:center;
  min-height:38px;
  font-family:'Archivo',sans-serif;
  font-size:26px;
  font-weight:700;
  letter-spacing:-.03em;
}
.tw__caret{
  display:inline-block;
  width:10px;
  height:26px;
  background:#BC5233;
  margin-left:4px;
  animation:tw-blink 1s steps(2) infinite;
}
@keyframes tw-blink{50%{opacity:0}}`,
      js: `const out = root.querySelector('[data-tw-text]');
const words = ['библиотеку', 'панель', 'каталог', 'форму'];
let word = 0, char = 0, deleting = false;

function tick() {
  const current = words[word];
  if (!deleting) {
    char++;
    out.textContent = current.slice(0, char);
    if (char === current.length) {
      deleting = true;
      return setTimeout(tick, 1400);
    }
    setTimeout(tick, 75);
  } else {
    char--;
    out.textContent = current.slice(0, char);
    if (char === 0) {
      deleting = false;
      word = (word + 1) % words.length;
    }
    setTimeout(tick, 45);
  }
}
tick();`
    },

    {
      id: 'anim-reveal',
      name: 'Reveal On View',
      cat: 'animations',
      tags: ['scroll', 'reveal', 'intersection'],
      desc: 'Блоки проявляются, когда попадают в поле зрения. Кнопка сбрасывает состояние и запускает наблюдение заново.',
      added: '2026-11-10',
      pop: 81,
      height: 300,
      notes: ['IntersectionObserver с threshold .3', 'Задержки по индексу', 'Кнопка перезапускает анимацию'],
      html: `<div class="rv">
  <div class="rv__list">
    <div class="rv__item"><i>01</i><span>Сетка</span></div>
    <div class="rv__item"><i>02</i><span>Ритм</span></div>
    <div class="rv__item"><i>03</i><span>Акцент</span></div>
  </div>
  <button class="rv__btn" type="button">Повторить ↻</button>
</div>`,
      css: `.rv{width:270px;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.rv__list{display:grid;gap:5px}
.rv__item{
  display:flex;
  align-items:center;
  gap:12px;
  padding:11px 12px;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  opacity:0;
  transform:translateY(14px);
  transition:opacity .6s cubic-bezier(.16,1,.3,1), transform .6s cubic-bezier(.16,1,.3,1);
}
.rv__item.is-in{opacity:1;transform:none}
.rv__item:nth-child(2){transition-delay:.1s}
.rv__item:nth-child(3){transition-delay:.2s}
.rv__item i{
  font-style:normal;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  color:#BC5233;
}
.rv__item span{font-size:13px;font-weight:500}
.rv__item:nth-child(3){background:#1D1B17;color:#F4EEE4}
.rv__btn{
  margin-top:12px;
  padding:7px 0;
  width:100%;
  border:0;
  border-top:1px solid #C7B9A2;
  background:none;
  font-family:'IBM Plex Mono',monospace;
  font-size:8.5px;
  letter-spacing:.1em;
  text-transform:uppercase;
  color:#756E61;
  text-align:left;
  cursor:pointer;
}
.rv__btn:hover{color:#BC5233}`,
      js: `const items = Array.from(root.querySelectorAll('.rv__item'));
const btn = root.querySelector('.rv__btn');
let observer = null;

function run() {
  items.forEach((el) => el.classList.remove('is-in'));
  if (observer) observer.disconnect();
  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('is-in');
    });
  }, { threshold: 0.3 });
  items.forEach((el) => observer.observe(el));
}
btn.addEventListener('click', run);
run();`
    },

    {
      id: 'anim-stagger',
      name: 'Stagger Stack',
      cat: 'animations',
      tags: ['stagger', 'list', 'js'],
      desc: 'Список собирается по одной строке с нарастающей задержкой. Повторный запуск перезапускает каскад.',
      added: '2026-11-06',
      pop: 76,
      height: 290,
      notes: ['Задержка через CSS-переменную', 'Триггер по кнопке', 'Сброс через reflow'],
      html: `<div class="stag">
  <div class="stag__rows">
    <span style="--i:0">Токены цвета<i>01</i></span>
    <span style="--i:1">Типографика<i>02</i></span>
    <span style="--i:2">Сетка<i>03</i></span>
    <span style="--i:3">Отступы<i>04</i></span>
  </div>
  <button type="button">Собрать заново</button>
</div>`,
      css: `.stag{width:260px;font-family:'IBM Plex Mono',monospace;color:#1D1B17}
.stag__rows{display:grid;gap:4px}
.stag__rows span{
  display:flex;
  justify-content:space-between;
  padding:10px 12px;
  background:#EDE4D4;
  border-left:2px solid #BC5233;
  font-size:11px;
  letter-spacing:.04em;
  opacity:0;
  transform:translateX(-12px);
  animation:stag-in .5s cubic-bezier(.16,1,.3,1) forwards;
  animation-delay:calc(var(--i) * .12s);
}
.stag__rows i{font-style:normal;color:#A1988A}
.stag button{
  margin-top:12px;
  width:100%;
  padding:8px;
  border:1px solid #1D1B17;
  background:transparent;
  font-family:'IBM Plex Mono',monospace;
  font-size:8.5px;
  letter-spacing:.12em;
  text-transform:uppercase;
  cursor:pointer;
}
.stag button:hover{background:#1D1B17;color:#F4EEE4}
@keyframes stag-in{to{opacity:1;transform:none}}`,
      js: `const btn = root.querySelector('.stag button');
const rows = root.querySelector('.stag__rows');
btn.addEventListener('click', () => {
  const clone = rows.cloneNode(true);
  rows.replaceWith(clone);
  const fresh = root.querySelector('.stag__rows');
  fresh.querySelectorAll('span').forEach((s) => {
    s.style.animation = 'none';
    void s.offsetWidth;
    s.style.animation = '';
  });
});`
    },

    {
      id: 'anim-float',
      name: 'Floating Geometry',
      cat: 'animations',
      tags: ['shapes', 'ambient', 'loop'],
      desc: 'Три геометрических объекта парят с разной амплитудой и скоростью. Фон — тонкая милиметровка.',
      added: '2026-10-28',
      pop: 68,
      height: 240,
      notes: ['Разные фазы синусоиды', 'Медленные 6–9 секунд', 'Сетка фона из repeating-linear-gradient'],
      html: `<div class="float">
  <span class="float__sq"></span>
  <span class="float__circle"></span>
  <span class="float__bar"></span>
</div>`,
      css: `.float{
  position:relative;
  width:260px;
  height:160px;
  background-color:#FBF7EF;
  background-image:
    repeating-linear-gradient(0deg,#E3D7C2 0 1px,transparent 1px 22px),
    repeating-linear-gradient(90deg,#E3D7C2 0 1px,transparent 1px 22px);
  border:1px solid #1D1B17;
  overflow:hidden;
}
.float span{position:absolute;display:block}
.float__sq{
  width:40px;height:40px;
  background:#BC5233;
  left:24px;top:28px;
  animation:float-a 6s ease-in-out infinite;
}
.float__circle{
  width:52px;height:52px;
  border:1px solid #1D1B17;
  border-radius:50%;
  right:34px;top:44px;
  animation:float-b 7.5s ease-in-out infinite;
}
.float__bar{
  width:6px;height:80px;
  background:#D89A4C;
  left:52%;top:56px;
  transform:rotate(28deg);
  animation:float-c 9s ease-in-out infinite;
}
@keyframes float-a{50%{transform:translateY(-14px) rotate(8deg)}}
@keyframes float-b{50%{transform:translate(10px,12px)}}
@keyframes float-c{50%{transform:translateY(-10px) rotate(14deg)}}`
    },

    {
      id: 'anim-rotating-badge',
      name: 'Rotating Seal',
      cat: 'animations',
      tags: ['svg', 'textpath', 'rotation'],
      desc: 'Круглая печать с текстом по контуру. Медленно вращается, в центре — статичная геометрическая метка.',
      added: '2026-11-14',
      pop: 89,
      height: 220,
      notes: ['SVG textPath по окружности', 'Вращается только текст', 'В центре — квадрат'],
      html: `<div class="seal">
  <svg class="seal__text" viewBox="0 0 120 120" aria-hidden="true">
    <defs><path id="sealpath" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"/></defs>
    <text>
      <textPath href="#sealpath">открытый код · форма · открытый код · форма · </textPath>
    </text>
  </svg>
  <span class="seal__core"></span>
</div>`,
      css: `.seal{
  position:relative;
  width:150px;height:150px;
  display:grid;
  place-items:center;
}
.seal__text{
  position:absolute;
  inset:0;
  width:100%;height:100%;
  animation:seal-spin 18s linear infinite;
}
.seal__text text{
  font-family:'IBM Plex Mono',monospace;
  font-size:9px;
  letter-spacing:.22em;
  text-transform:uppercase;
  fill:#1D1B17;
}
.seal__core{
  width:26px;height:26px;
  background:#BC5233;
  position:relative;
}
.seal__core::after{
  content:"";
  position:absolute;
  inset:9px;
  background:#F4EEE4;
}
@keyframes seal-spin{to{transform:rotate(360deg)}}`
    },

    {
      id: 'anim-scramble-headline',
      name: 'Scramble Headline',
      cat: 'animations',
      tags: ['text', 'decode', 'js'],
      desc: 'Крупный заголовок собирается из случайных символов по клику. Скорость расшифровки нарастает слева направо.',
      added: '2026-11-08',
      pop: 87,
      height: 230,
      notes: ['Пошаговая замена символов', 'Фиксированная ширина не даёт скачков', 'Клик и Enter запускают заново'],
      html: `<div class="scrH">
  <h3 data-scr-text="СОБИРАЙ ИЗ ФОРМ">СОБИРАЙ ИЗ ФОРМ</h3>
  <button type="button">Расшифровать заново</button>
</div>`,
      css: `.scrH{font-family:'Archivo',sans-serif;color:#1D1B17;text-align:left;width:300px}
.scrH h3{
  font-size:35px;
  font-weight:800;
  letter-spacing:-.04em;
  line-height:.98;
  min-height:70px;
  cursor:pointer;
}
.scrH button{
  margin-top:14px;
  border:0;
  background:none;
  padding:0;
  font-family:'IBM Plex Mono',monospace;
  font-size:8.5px;
  letter-spacing:.12em;
  text-transform:uppercase;
  color:#756E61;
  border-bottom:1px solid #C7B9A2;
  padding-bottom:3px;
  cursor:pointer;
}
.scrH button:hover{color:#BC5233;border-color:#BC5233}`,
      js: `const head = root.querySelector('.scrH h3');
const btn = root.querySelector('.scrH button');
const glyphs = 'АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЩЬЫЭЮЯ#%&*+=/';
let running = false;

function scramble() {
  if (running) return;
  running = true;
  const target = head.dataset.scrText;
  let frame = 0;
  const total = target.length * 3;
  const timer = setInterval(() => {
    frame++;
    const reveal = Math.floor(frame / 2);
    head.textContent = target.split('').map((ch, i) => {
      if (ch === ' ') return ' ';
      if (i < reveal) return ch;
      return glyphs[Math.floor(Math.random() * glyphs.length)];
    }).join('');
    if (frame >= total) {
      clearInterval(timer);
      head.textContent = target;
      running = false;
    }
  }, 28);
}
head.addEventListener('click', scramble);
btn.addEventListener('click', scramble);
scramble();`
    },

    {
      id: 'anim-draw',
      name: 'Line Draw',
      cat: 'animations',
      tags: ['svg', 'stroke', 'loop'],
      desc: 'Геометрический контур рисуется линией и стирается. Бесконечный цикл без заливки.',
      added: '2026-10-25',
      pop: 71,
      height: 230,
      notes: ['stroke-dasharray 100 100', 'Ключевые кадры на offset', 'Лёгкий сдвиг второго контура'],
      html: `<svg class="draw" viewBox="0 0 160 120" role="img" aria-label="Рисуемый контур">
  <path class="draw__path" d="M20 100 L20 20 L80 20 L80 60 L140 60 L140 100 L60 100 L60 40" pathLength="100"/>
  <circle class="draw__dot" cx="20" cy="100" r="2.5"/>
</svg>`,
      css: `.draw{
  width:220px;
  height:auto;
  overflow:visible;
}
.draw__path{
  fill:none;
  stroke:#1D1B17;
  stroke-width:1.5;
  stroke-dasharray:100;
  stroke-dashoffset:100;
  animation:draw-cycle 4.4s cubic-bezier(.65,0,.35,1) infinite;
}
.draw__dot{fill:#BC5233;animation:dot-blink 4.4s infinite}
@keyframes draw-cycle{
  0%{stroke-dashoffset:100}
  45%{stroke-dashoffset:0}
  60%{stroke-dashoffset:0}
  100%{stroke-dashoffset:-100}
}
@keyframes dot-blink{0%,30%{opacity:0}45%,70%{opacity:1}100%{opacity:0}}`
    },

    {
      id: 'anim-breathe',
      name: 'Quiet Pulse',
      cat: 'animations',
      tags: ['ambient', 'pulse', 'attention'],
      desc: 'Мягкое дыхание индикатора внимания: масштаб, тень и цвет меняются в одном ритме. Без крика.',
      added: '2026-10-16',
      pop: 59,
      height: 180,
      notes: ['Цикл 3.2 секунды', 'Одновременно масштаб, тень и цвет', 'Легко заменить на любой индикатор'],
      html: `<div class="breathe">
  <span class="breathe__halo"></span>
  <i></i>
</div>`,
      css: `.breathe{
  position:relative;
  width:120px;height:120px;
  display:grid;
  place-items:center;
}
.breathe i{
  width:16px;height:16px;
  background:#BC5233;
  animation:breathe-core 3.2s ease-in-out infinite;
}
.breathe__halo{
  position:absolute;
  width:80px;height:80px;
  border:1px solid #BC5233;
  animation:breathe-halo 3.2s ease-in-out infinite;
}
@keyframes breathe-core{
  0%,100%{transform:scale(.85);background:#BC5233}
  50%{transform:scale(1.15);background:#9A3F25}
}
@keyframes breathe-halo{
  0%,100%{transform:scale(.6);opacity:.15}
  50%{transform:scale(1.15);opacity:.45}
}`
    },

    {
      id: 'anim-word-mask',
      name: 'Shifted Words',
      cat: 'animations',
      tags: ['text', 'mask', 'loop'],
      desc: 'Слова сменяются внутри узкой маски. Колонка сдвигается вверх, возвращаясь к первому слову без скачка.',
      added: '2026-11-04',
      pop: 74,
      height: 200,
      notes: ['Маска по строке', 'Четыре слова, шаг в 25%', 'Курсив для второго слова'],
      html: `<div class="wmask">
  <span class="wmask__pre">пять правил</span>
  <div class="wmask__win">
    <div class="wmask__col">
      <span>сетки</span>
      <span class="it">ритма</span>
      <span>контраста</span>
      <span>тишины</span>
      <span>сетки</span>
    </div>
  </div>
</div>`,
      css: `.wmask{font-family:'Archivo',sans-serif;color:#1D1B17}
.wmask__pre{
  display:block;
  font-family:'IBM Plex Mono',monospace;
  font-size:8.5px;
  letter-spacing:.14em;
  text-transform:uppercase;
  color:#756E61;
  margin-bottom:5px;
}
.wmask__win{
  height:44px;
  overflow:hidden;
}
.wmask__col{
  display:flex;
  flex-direction:column;
  animation:wm-move 6.4s cubic-bezier(.7,0,.3,1) infinite;
}
.wmask__col span{
  height:44px;
  line-height:44px;
  font-size:38px;
  font-weight:700;
  letter-spacing:-.04em;
}
.wmask__col .it{
  font-family:'Instrument Serif',serif;
  font-style:italic;
  font-weight:400;
  color:#BC5233;
}
@keyframes wm-move{
  0%,18%{transform:translateY(0)}
  25%,43%{transform:translateY(-44px)}
  50%,68%{transform:translateY(-88px)}
  75%,93%{transform:translateY(-132px)}
  100%{transform:translateY(-176px)}
}`
    },

    {
      id: 'anim-confetti',
      name: 'Paper Confetti',
      cat: 'animations',
      tags: ['canvas', 'celebration', 'js'],
      desc: 'Бумажные конфетти из прямоугольников — терракота, охра, олива. Запуск по кнопке, физика с гравитацией.',
      added: '2026-11-17',
      pop: 84,
      height: 280,
      notes: ['Canvas 2D без библиотек', 'Цвета палитры FORMA', 'Частицы убираются по мере падения'],
      html: `<div class="conf">
  <canvas></canvas>
  <button type="button">Отметить релиз</button>
</div>`,
      css: `.conf{
  position:relative;
  width:300px;
  height:150px;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  overflow:hidden;
  display:grid;
  place-items:center;
}
.conf canvas{position:absolute;inset:0;width:100%;height:100%}
.conf button{
  position:relative;
  z-index:1;
  padding:10px 18px;
  border:1px solid #1D1B17;
  background:#1D1B17;
  color:#F4EEE4;
  font-family:'IBM Plex Mono',monospace;
  font-size:9px;
  letter-spacing:.12em;
  text-transform:uppercase;
  cursor:pointer;
  transition:background .2s ease;
}
.conf button:hover{background:#BC5233;border-color:#BC5233}`,
      js: `const box = root.querySelector('.conf');
const canvas = box.querySelector('canvas');
const ctx = canvas.getContext('2d');
const btn = box.querySelector('button');
const colors = ['#BC5233', '#D89A4C', '#8B9368', '#1D1B17', '#C7B9A2'];
let particles = [];
let raf = null;

function resize() {
  const r = canvas.getBoundingClientRect();
  canvas.width = r.width * devicePixelRatio;
  canvas.height = r.height * devicePixelRatio;
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}
resize();

function burst() {
  resize();
  const r = canvas.getBoundingClientRect();
  for (let i = 0; i < 60; i++) {
    particles.push({
      x: r.width / 2 + (Math.random() - 0.5) * 60,
      y: r.height / 2,
      vx: (Math.random() - 0.5) * 6,
      vy: Math.random() * -6 - 2,
      w: 3 + Math.random() * 6,
      h: 2 + Math.random() * 5,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      color: colors[i % colors.length],
      life: 1
    });
  }
  if (!raf) loop();
}

function loop() {
  const r = canvas.getBoundingClientRect();
  ctx.clearRect(0, 0, r.width, r.height);
  particles.forEach((p) => {
    p.vy += 0.16;
    p.vx *= 0.995;
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vr;
    p.life -= 0.006;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();
  });
  particles = particles.filter((p) => p.life > 0 && p.y < r.height + 20);
  if (particles.length) {
    raf = requestAnimationFrame(loop);
  } else {
    raf = null;
    ctx.clearRect(0, 0, r.width, r.height);
  }
}
btn.addEventListener('click', burst);`
    }

  ]);
})();
