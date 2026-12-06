/* ============================================================
   Hover — 10 компонентов
   ============================================================ */
(function () {
  FORMA.addComponents([

    {
      id: 'hover-block-link',
      name: 'Block Slide Link',
      cat: 'hover',
      tags: ['link', 'fill', 'typography'],
      desc: 'Ссылка-строка, за которой при наведении проезжает тёмная плашка. Текст остаётся на месте, меняя цвет.',
      added: '2026-11-14',
      pop: 80,
      height: 200,
      notes: ['Плашка расширяется слева направо', 'Внутренние отступы расширяются', 'Работает на любой длине строки'],
      html: `<a class="bslink" href="#"><span>Смотреть все категории</span><i aria-hidden="true">→</i></a>`,
      css: `.bslink{
  position:relative;
  display:inline-flex;
  align-items:center;
  gap:14px;
  padding:10px 0;
  color:#1D1B17;
  text-decoration:none;
  font-family:'Archivo',sans-serif;
  font-size:20px;
  font-weight:600;
  letter-spacing:-.02em;
  isolation:isolate;
}
.bslink::before{
  content:"";
  position:absolute;
  inset:0;
  background:#1D1B17;
  transform:scaleX(0);
  transform-origin:left;
  transition:transform .45s cubic-bezier(.16,1,.3,1);
  z-index:-1;
}
.bslink span{transition:transform .45s cubic-bezier(.16,1,.3,1), color .3s ease}
.bslink i{
  font-style:normal;
  transition:transform .45s cubic-bezier(.16,1,.3,1), color .3s ease;
}
.bslink:hover::before{transform:scaleX(1)}
.bslink:hover span{transform:translateX(12px);color:#F4EEE4}
.bslink:hover i{transform:translateX(-12px) rotate(-45deg);color:#D89A4C}`
    },

    {
      id: 'hover-corners',
      name: 'Corner Brackets',
      cat: 'hover',
      tags: ['frame', 'corners', 'minimal'],
      desc: 'Рамка с четырьмя уголками, которые сходятся к центру при наведении. Внутри — номер и название.',
      added: '2026-11-09',
      pop: 73,
      height: 240,
      notes: ['Уголки на псевдоэлементах', 'Смещение внутрь по hover', 'Заливка появляется позже'],
      html: `<a class="brk" href="#">
  <span class="brk__in">
    <i>04 / 15</i>
    <b>Компоненты<br>наведения</b>
    <em>открыть →</em>
  </span>
</a>`,
      css: `.brk{
  position:relative;
  display:block;
  width:240px;
  height:150px;
  text-decoration:none;
  color:#1D1B17;
  background:#FBF7EF;
  transition:background .35s ease;
}
.brk::before,.brk::after,.brk__in::before,.brk__in::after{
  content:"";
  position:absolute;
  width:18px;height:18px;
  border:1.5px solid #1D1B17;
  transition:all .4s cubic-bezier(.16,1,.3,1);
  z-index:2;
}
.brk::before{left:0;top:0;border-right:0;border-bottom:0}
.brk::after{right:0;top:0;border-left:0;border-bottom:0}
.brk__in::before{left:0;bottom:0;border-right:0;border-top:0}
.brk__in::after{right:0;bottom:0;border-left:0;border-top:0}
.brk:hover::before{left:12px;top:12px}
.brk:hover::after{right:12px;top:12px}
.brk:hover .brk__in::before{left:12px;bottom:12px}
.brk:hover .brk__in::after{right:12px;bottom:12px}
.brk__in{
  position:absolute;
  inset:0;
  display:flex;
  flex-direction:column;
  padding:22px;
  font-family:'IBM Plex Sans',sans-serif;
}
.brk__in i{
  font-style:normal;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.12em;
  color:#BC5233;
}
.brk__in b{
  font-family:'Archivo',sans-serif;
  font-size:19px;
  font-weight:700;
  letter-spacing:-.03em;
  line-height:1.05;
  margin-top:auto;
}
.brk__in em{
  font-style:normal;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.1em;
  text-transform:uppercase;
  color:#756E61;
  margin-top:6px;
  transition:color .3s ease;
}
.brk:hover .brk__in em{color:#BC5233}`
    },

    {
      id: 'hover-spotlight',
      name: 'Spotlight Surface',
      cat: 'hover',
      tags: ['cursor', 'glow', 'js'],
      desc: 'Тёмная поверхность, по которой ходит мягкое пятно света. Координаты курсора обновляют позицию пятна.',
      added: '2026-11-11',
      pop: 86,
      height: 240,
      notes: ['CSS-переменные --x и --y', 'Пятно через radial-gradient', 'Не мешает клику: pointer-events none'],
      html: `<div class="spot">
  <span class="spot__light" aria-hidden="true"></span>
  <div class="spot__in">
    <i>Курсор</i>
    <b>Свет идёт<br>за рукой</b>
    <span>наведите и подвигайте</span>
  </div>
</div>`,
      css: `.spot{
  position:relative;
  width:280px;
  height:170px;
  background:#1D1B17;
  color:#F4EEE4;
  overflow:hidden;
  border:1px solid #1D1B17;
  font-family:'IBM Plex Sans',sans-serif;
  cursor:crosshair;
}
.spot__light{
  position:absolute;
  inset:0;
  background:radial-gradient(circle 140px at var(--x,50%) var(--y,50%), rgba(216,154,76,.22), transparent 70%);
  transition:opacity .3s ease;
  opacity:0;
}
.spot:hover .spot__light{opacity:1}
.spot__in{position:absolute;inset:20px;display:flex;flex-direction:column}
.spot__in i{
  font-style:normal;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.14em;
  text-transform:uppercase;
  color:#D89A4C;
}
.spot__in b{
  font-family:'Archivo',sans-serif;
  font-size:27px;
  font-weight:800;
  letter-spacing:-.03em;
  line-height:1;
  margin-top:auto;
}
.spot__in span{
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.08em;
  text-transform:uppercase;
  color:#756E61;
  margin-top:7px;
}`,
      js: `const spot = root.querySelector('.spot');
spot.addEventListener('mousemove', (e) => {
  const r = spot.getBoundingClientRect();
  spot.style.setProperty('--x', ((e.clientX - r.left) / r.width * 100) + '%');
  spot.style.setProperty('--y', ((e.clientY - r.top) / r.height * 100) + '%');
});`
    },

    {
      id: 'hover-row',
      name: 'Row Reveal',
      cat: 'hover',
      tags: ['list', 'row', 'motion'],
      desc: 'Строка таблицы-списка: при наведении слева появляется плашка, содержимое сдвигается, справа раскрывается подпись.',
      added: '2026-11-05',
      pop: 68,
      height: 270,
      notes: ['Плашка на ::before', 'Подпись выезжает из-за края', 'Границы остаются на месте'],
      html: `<ul class="hrow">
  <li><span class="hrow__idx">01</span><b>Кнопки</b><span class="hrow__meta">12 шт.</span><em>открыть</em></li>
  <li><span class="hrow__idx">02</span><b>Карточки</b><span class="hrow__meta">11 шт.</span><em>открыть</em></li>
  <li><span class="hrow__idx">03</span><b>Формы</b><span class="hrow__meta">12 шт.</span><em>открыть</em></li>
</ul>`,
      css: `.hrow{
  width:300px;
  list-style:none;
  margin:0;
  padding:0;
  border-top:1px solid #C7B9A2;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
}
.hrow li{
  position:relative;
  display:flex;
  align-items:center;
  gap:12px;
  padding:13px 10px;
  border-bottom:1px solid #C7B9A2;
  cursor:pointer;
  overflow:hidden;
  transition:padding-left .35s cubic-bezier(.16,1,.3,1);
}
.hrow li::before{
  content:"";
  position:absolute;
  left:0;top:0;bottom:0;
  width:4px;
  background:#BC5233;
  transform:scaleY(0);
  transition:transform .3s ease;
}
.hrow li:hover::before{transform:scaleY(1)}
.hrow__idx{
  font-family:'IBM Plex Mono',monospace;
  font-size:8.5px;
  color:#A1988A;
  width:18px;
  flex:none;
}
.hrow b{font-size:13px;font-weight:600;letter-spacing:-.01em}
.hrow__meta{
  margin-left:auto;
  font-family:'IBM Plex Mono',monospace;
  font-size:9px;
  color:#756E61;
  transition:opacity .2s ease;
}
.hrow em{
  position:absolute;
  right:10px;
  font-style:normal;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.1em;
  text-transform:uppercase;
  color:#FBF7EF;
  opacity:0;
  transform:translateX(100%);
  transition:opacity .25s ease, transform .3s ease;
  z-index:1;
}
.hrow li:hover{padding-left:16px;background:#1D1B17;color:#F4EEE4}
.hrow li:hover .hrow__idx{color:#D89A4C}
.hrow li:hover .hrow__meta{opacity:0}
.hrow li:hover em{opacity:1;transform:none}`
    },

    {
      id: 'hover-split',
      name: 'Parting Panes',
      cat: 'hover',
      tags: ['split', 'reveal', 'grid'],
      desc: 'Четыре панели расходятся в стороны и открывают подпись на фоне. Эффект собран на clip-path и transform.',
      added: '2026-11-07',
      pop: 82,
      height: 250,
      notes: ['Четыре панели с общим контейнером', 'Каждая панель уходит в свой угол', 'Подложка с акцентным фоном'],
      html: `<div class="part">
  <span class="part__bg">F<br>O<br>R<br>M<br>A</span>
  <div class="part__panes">
    <i></i><i></i><i></i><i></i>
  </div>
  <div class="part__head">
    <b>Наведите</b>
    <small>чтобы раскрыть</small>
  </div>
</div>`,
      css: `.part{
  position:relative;
  width:260px;
  height:160px;
  border:1px solid #1D1B17;
  overflow:hidden;
  background:#BC5233;
  color:#FBF7EF;
}
.part__bg{
  position:absolute;
  inset:0;
  display:flex;
  align-items:center;
  justify-content:center;
  font-family:'Archivo',sans-serif;
  font-size:11px;
  font-weight:800;
  line-height:1.15;
  letter-spacing:.2em;
  color:rgba(251,247,239,.35);
  padding:14px;
  text-align:center;
}
.part__panes{
  position:absolute;
  inset:0;
  display:grid;
  grid-template-columns:1fr 1fr;
  grid-template-rows:1fr 1fr;
}
.part__panes i{
  background:#EDE4D4;
  border:1px solid #1D1B17;
  transition:transform .5s cubic-bezier(.16,1,.3,1);
}
.part:hover .part__panes i:nth-child(1){transform:translate(-100%,-100%)}
.part:hover .part__panes i:nth-child(2){transform:translate(100%,-100%)}
.part:hover .part__panes i:nth-child(3){transform:translate(-100%,100%)}
.part:hover .part__panes i:nth-child(4){transform:translate(100%,100%)}
.part__head{
  position:absolute;
  left:16px;bottom:14px;
  font-family:'IBM Plex Sans',sans-serif;
  transition:color .3s ease;
}
.part__head b{display:block;font-size:13px;font-weight:600}
.part__head small{
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.1em;
  text-transform:uppercase;
  color:#756E61;
}
.part:hover .part__head{color:#FBF7EF}`
    },

    {
      id: 'hover-number',
      name: 'Number Swap',
      cat: 'hover',
      tags: ['counter', 'text', 'swap'],
      desc: 'Номер категории меняется на стрелку, а подпись уезжает вверх. Компактный приём для индексов и ссылок.',
      added: '2026-10-27',
      pop: 60,
      height: 200,
      notes: ['Две маски по высоте строки', 'Номер и стрелка меняются местами', 'Сдвиг подписи на hover'],
      html: `<a class="nswap" href="#">
  <span class="nswap__num">
    <b>07</b><i>→</i>
  </span>
  <span class="nswap__label">
    <span>Таблицы</span>
    <span>8 компонентов</span>
  </span>
</a>`,
      css: `.nswap{
  display:flex;
  align-items:center;
  gap:16px;
  padding:16px 0;
  border-top:1px solid #1D1B17;
  border-bottom:1px solid #1D1B17;
  width:250px;
  text-decoration:none;
  color:#1D1B17;
  font-family:'IBM Plex Sans',sans-serif;
}
.nswap__num{
  position:relative;
  width:46px;
  height:46px;
  overflow:hidden;
  border:1px solid #1D1B17;
  flex:none;
}
.nswap__num b,.nswap__num i{
  position:absolute;
  inset:0;
  display:grid;
  place-items:center;
  font-family:'Archivo',sans-serif;
  transition:transform .35s cubic-bezier(.16,1,.3,1);
}
.nswap__num b{font-size:17px;font-weight:700}
.nswap__num i{
  font-style:normal;
  background:#BC5233;
  color:#FBF7EF;
  transform:translateY(100%);
  font-size:17px;
}
.nswap:hover .nswap__num b{transform:translateY(-100%)}
.nswap:hover .nswap__num i{transform:none}
.nswap__label{
  display:flex;
  flex-direction:column;
  height:38px;
  overflow:hidden;
}
.nswap__label span{
  font-size:15px;
  font-weight:600;
  line-height:19px;
  transition:transform .35s cubic-bezier(.16,1,.3,1);
}
.nswap__label span:last-child{
  font-family:'IBM Plex Mono',monospace;
  font-size:9px;
  font-weight:400;
  color:#756E61;
  letter-spacing:.06em;
  text-transform:uppercase;
}
.nswap:hover .nswap__label span:first-child{transform:translateY(-19px)}
.nswap:hover .nswap__label span:last-child{transform:translateY(-19px)}`
    },

    {
      id: 'hover-tiles',
      name: 'Tile Fill',
      cat: 'hover',
      tags: ['grid', 'fill', 'minimal'],
      desc: 'Сетка 3×2 из плиток: наведение заливает клетку снизу и меняет подпись. Отлично для категорий.',
      added: '2026-10-21',
      pop: 64,
      height: 230,
      notes: ['Заливка через scaleY', 'Шесть разных подписей', 'Никаких иконок — только текст'],
      html: `<div class="tiles">
  <a href="#"><span>01</span><b>Токены</b></a>
  <a href="#"><span>02</span><b>Сетки</b></a>
  <a href="#"><span>03</span><b>Ритм</b></a>
  <a href="#"><span>04</span><b>Цвет</b></a>
  <a href="#"><span>05</span><b>Типы</b></a>
  <a href="#"><span>06</span><b>Тени</b></a>
</div>`,
      css: `.tiles{
  display:grid;
  grid-template-columns:repeat(3,76px);
  gap:4px;
}
.tiles a{
  position:relative;
  display:flex;
  flex-direction:column;
  justify-content:space-between;
  height:76px;
  padding:8px;
  border:1px solid #C7B9A2;
  background:#FBF7EF;
  color:#1D1B17;
  text-decoration:none;
  overflow:hidden;
  font-family:'IBM Plex Sans',sans-serif;
}
.tiles a::before{
  content:"";
  position:absolute;
  inset:0;
  background:#1D1B17;
  transform:scaleY(0);
  transform-origin:bottom;
  transition:transform .3s cubic-bezier(.16,1,.3,1);
}
.tiles span,.tiles b{position:relative;z-index:1;transition:color .3s ease}
.tiles span{
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.08em;
  color:#A1988A;
}
.tiles b{font-size:10.5px;font-weight:500}
.tiles a:hover::before{transform:scaleY(1)}
.tiles a:hover b{color:#F4EEE4}
.tiles a:hover span{color:#D89A4C}`
    },

    {
      id: 'hover-skew',
      name: 'Skew Strip',
      cat: 'hover',
      tags: ['skew', 'badge', 'motion'],
      desc: 'Плашка-ярлык выпрямляется и смещается при наведении, оставляя за собой тонкую линию-тень.',
      added: '2026-10-18',
      pop: 56,
      height: 180,
      notes: ['Исходный skew -6deg', 'Смещение и жесткая тень', 'Цвет меняется на акцентный'],
      html: `<button class="skew" type="button">
  <span>Черновик</span>
  <i>нажмите, чтобы опубликовать</i>
</button>`,
      css: `.skew{
  position:relative;
  display:flex;
  flex-direction:column;
  gap:5px;
  padding:14px 22px;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  color:#1D1B17;
  text-align:left;
  cursor:pointer;
  transform:skewX(-6deg);
  transition:transform .35s cubic-bezier(.16,1,.3,1), background .3s ease, color .3s ease;
}
.skew > *{transform:skewX(6deg);transition:transform .35s cubic-bezier(.16,1,.3,1)}
.skew span{font-family:'Archivo',sans-serif;font-size:22px;font-weight:700;letter-spacing:-.02em;line-height:1}
.skew i{font-style:normal;font-family:'IBM Plex Mono',monospace;font-size:8px;letter-spacing:.1em;text-transform:uppercase;color:#756E61}
.skew:hover{transform:skewX(0) translateX(6px);background:#BC5233;color:#FBF7EF;box-shadow:-6px 6px 0 #1D1B17}
.skew:hover i{color:#F1D9CF}
.skew:hover > *{transform:skewX(0)}`
    },

    {
      id: 'hover-parallax',
      name: 'Parallax Layers',
      cat: 'hover',
      tags: ['parallax', 'cursor', 'js'],
      desc: 'Три слоя геометрии двигаются с разной скоростью вслед за курсором. Ощущение глубины без изображений.',
      added: '2026-11-13',
      pop: 85,
      height: 240,
      notes: ['Коэффициент глубины на каждом слое', 'Сдвиг ограничен 10px', 'Сброс при уходе курсора'],
      html: `<div class="plx">
  <span class="plx__back"></span>
  <span class="plx__mid"></span>
  <span class="plx__front"></span>
  <div class="plx__label">глубина<br><small>10 / 24</small></div>
</div>`,
      css: `.plx{
  position:relative;
  width:270px;
  height:170px;
  border:1px solid #1D1B17;
  background:#EDE4D4;
  overflow:hidden;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
}
.plx span{position:absolute;transition:transform .25s cubic-bezier(.16,1,.3,1)}
.plx__back{
  width:120px;height:120px;
  border:1px solid #C7B9A2;
  left:20px;top:24px;
}
.plx__mid{
  width:80px;height:80px;
  background:#D89A4C;
  right:32px;top:40px;
}
.plx__front{
  width:56px;height:56px;
  background:#BC5233;
  left:50%;top:50%;
  margin:-28px 0 0 -28px;
}
.plx__label{
  position:absolute;
  left:14px;bottom:12px;
  font-family:'Archivo',sans-serif;
  font-size:19px;
  font-weight:700;
  letter-spacing:-.03em;
  line-height:1;
}
.plx__label small{
  font-family:'IBM Plex Mono',monospace;
  font-size:7.5px;
  font-weight:400;
  letter-spacing:.1em;
  color:#756E61;
}`,
      js: `const box = root.querySelector('.plx');
const layers = [
  [root.querySelector('.plx__back'), 4],
  [root.querySelector('.plx__mid'), 9],
  [root.querySelector('.plx__front'), 15]
];
box.addEventListener('mousemove', (e) => {
  const r = box.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  layers.forEach(([el, k]) => {
    el.style.transform = 'translate(' + (x * k).toFixed(1) + 'px,' + (y * k).toFixed(1) + 'px)';
  });
});
box.addEventListener('mouseleave', () => {
  layers.forEach(([el]) => { el.style.transform = ''; });
});`
    },

    {
      id: 'hover-line-grow',
      name: 'Center Line',
      cat: 'hover',
      tags: ['link', 'line', 'minimal'],
      desc: 'Подчёркивание растёт от центра, а надпись слегка приподнимается. Сдержанный эффект для текстовых ссылок.',
      added: '2026-10-15',
      pop: 52,
      height: 170,
      notes: ['transform-origin: center', 'Линия в 2px', 'Подъём текста на 2px'],
      html: `<div class="cline">
  <a href="#">Документация</a>
  <a href="#">Исходники</a>
  <a href="#">Лицензия</a>
</div>`,
      css: `.cline{
  display:flex;
  gap:26px;
  font-family:'IBM Plex Mono',monospace;
  flex-wrap:wrap;
}
.cline a{
  position:relative;
  padding:4px 0;
  font-size:10px;
  letter-spacing:.12em;
  text-transform:uppercase;
  color:#1D1B17;
  text-decoration:none;
  transition:transform .3s cubic-bezier(.16,1,.3,1), color .3s ease;
}
.cline a::after{
  content:"";
  position:absolute;
  left:0;right:0;bottom:0;
  height:2px;
  background:#BC5233;
  transform:scaleX(0);
  transition:transform .35s cubic-bezier(.16,1,.3,1);
}
.cline a:hover{transform:translateY(-2px);color:#BC5233}
.cline a:hover::after{transform:scaleX(1)}`
    }

  ]);
})();
