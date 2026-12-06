/* ============================================================
   Backgrounds — 10 компонентов
   ============================================================ */
(function () {
  FORMA.addComponents([

    {
      id: 'bg-graph',
      name: 'Millimeter Grid',
      cat: 'backgrounds',
      tags: ['grid', 'paper', 'pattern'],
      desc: 'Милиметровка: мелкая сетка в 20px и крупная в 100px. Основа для схем, графиков и технических макетов.',
      added: '2026-11-10',
      pop: 78,
      height: 250,
      notes: ['Два размера клетки', 'Цвет линий задан отдельно', 'Не требует SVG'],
      html: `<div class="bggraph">
  <span class="bggraph__label">GRID / 20</span>
  <div class="bggraph__chip">x: 240<br>y: 118</div>
</div>`,
      css: `.bggraph{
  position:relative;
  width:300px;
  height:170px;
  border:1px solid #1D1B17;
  background-color:#FBF7EF;
  background-image:
    linear-gradient(#D9CDB9 1px, transparent 1px),
    linear-gradient(90deg, #D9CDB9 1px, transparent 1px),
    linear-gradient(#C7B9A2 1px, transparent 1px),
    linear-gradient(90deg, #C7B9A2 1px, transparent 1px);
  background-size:20px 20px, 20px 20px, 100px 100px, 100px 100px;
  font-family:'IBM Plex Mono',monospace;
}
.bggraph__label{
  position:absolute;
  top:10px;left:10px;
  font-size:7.5px;
  letter-spacing:.14em;
  color:#A1988A;
  background:#FBF7EF;
  padding:2px 4px;
}
.bggraph__chip{
  position:absolute;
  right:26px;
  bottom:24px;
  background:#1D1B17;
  color:#F4EEE4;
  padding:8px 10px;
  font-size:8px;
  line-height:1.5;
  letter-spacing:.06em;
}`
    },

    {
      id: 'bg-halftone',
      name: 'Halftone Fade',
      cat: 'backgrounds',
      tags: ['dots', 'halftone', 'mask'],
      desc: 'Точечный растр, плотность которого меняется по маске. Печатная фактура без изображений.',
      added: '2026-11-06',
      pop: 74,
      height: 240,
      notes: ['radial-gradient как точка', 'Плотность через mask-image', 'Фон остаётся плоским'],
      html: `<div class="bghalf">
  <span>60 lpi</span>
</div>`,
      css: `.bghalf{
  position:relative;
  width:300px;
  height:170px;
  border:1px solid #1D1B17;
  background:#EDE4D4;
  overflow:hidden;
}
.bghalf::before{
  content:"";
  position:absolute;
  inset:0;
  background-image:radial-gradient(circle at center, #BC5233 1.6px, transparent 1.9px);
  background-size:9px 9px;
  -webkit-mask-image:radial-gradient(circle at 30% 40%, #000 0%, transparent 72%);
  mask-image:radial-gradient(circle at 30% 40%, #000 0%, transparent 72%);
}
.bghalf::after{
  content:"";
  position:absolute;
  inset:0;
  background-image:radial-gradient(circle at center, #1D1B17 1.2px, transparent 1.5px);
  background-size:9px 9px;
  background-position:4.5px 4.5px;
  -webkit-mask-image:radial-gradient(circle at 78% 74%, #000 0%, transparent 58%);
  mask-image:radial-gradient(circle at 78% 74%, #000 0%, transparent 58%);
}
.bghalf span{
  position:absolute;
  right:10px;bottom:8px;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.12em;
  text-transform:uppercase;
  color:#756E61;
}`
    },

    {
      id: 'bg-diagonal',
      name: 'Diagonal Stripes',
      cat: 'backgrounds',
      tags: ['stripes', 'diagonal', 'contrast'],
      desc: 'Диагональная штриховка под 45° с шагом 9px. Часто используется как «опасная зона» или подложка под акцию.',
      added: '2026-10-30',
      pop: 68,
      height: 220,
      notes: ['repeating-linear-gradient', 'Две толщины штриха', 'Тёмная и светлая версии'],
      html: `<div class="bgdiag">
  <div class="bgdiag__dark"><span>−50%</span></div>
  <div class="bgdiag__light"><span>Hover</span></div>
</div>`,
      css: `.bgdiag{display:flex;flex-wrap:wrap;gap:6px;font-family:'Archivo',sans-serif}
.bgdiag > div{
  width:146px;
  height:122px;
  border:1px solid #1D1B17;
  display:grid;
  place-items:center;
}
.bgdiag__dark{
  background:repeating-linear-gradient(45deg,#1D1B17 0 5px,#2C2923 5px 10px);
}
.bgdiag__light{
  background:repeating-linear-gradient(-45deg,#FBF7EF 0 6px,#E3D7C2 6px 13px);
}
.bgdiag span{
  background:#BC5233;
  color:#FBF7EF;
  padding:5px 9px;
  font-size:11px;
  font-weight:700;
  letter-spacing:.02em;
}
.bgdiag__light span{background:#1D1B17}`
    },

    {
      id: 'bg-blueprint',
      name: 'Blueprint Corner',
      cat: 'backgrounds',
      tags: ['technical', 'grid', 'corner'],
      desc: 'Чертёжная подложка с крупной сеткой, угловыми засечками и подписью координат. Строгая техническая эстетика.',
      added: '2026-11-08',
      pop: 72,
      height: 240,
      notes: ['Крупная сетка 40px', 'Угловые линии на псевдоэлементах', 'Подпись моноширинным'],
      html: `<div class="bgblue">
  <div class="bgblue__frame"></div>
  <span class="bgblue__coord">52°N / 21°E</span>
  <span class="bgblue__scale">0 ——— 100</span>
</div>`,
      css: `.bgblue{
  position:relative;
  width:300px;
  height:170px;
  border:1px solid #C7B9A2;
  background-color:#FBF7EF;
  background-image:
    linear-gradient(#E3D7C2 1px, transparent 1px),
    linear-gradient(90deg,#E3D7C2 1px, transparent 1px);
  background-size:40px 40px;
  background-position:center;
  font-family:'IBM Plex Mono',monospace;
}
.bgblue__frame{
  position:absolute;
  inset:14px;
  border:1px solid #1D1B17;
}
.bgblue__frame::before,.bgblue__frame::after{
  content:"";
  position:absolute;
  background:#1D1B17;
}
.bgblue__frame::before{left:-15px;top:-1px;width:15px;height:1px}
.bgblue__frame::after{right:-15px;bottom:-1px;width:15px;height:1px}
.bgblue__coord{
  position:absolute;
  left:50%;
  top:50%;
  transform:translate(-50%,-50%);
  background:#BC5233;
  color:#FBF7EF;
  font-size:8px;
  letter-spacing:.14em;
  padding:4px 8px;
}
.bgblue__scale{
  position:absolute;
  left:22px;
  bottom:22px;
  font-size:7px;
  letter-spacing:.1em;
  color:#756E61;
}`
    },

    {
      id: 'bg-grain',
      name: 'Paper Grain',
      cat: 'backgrounds',
      tags: ['texture', 'noise', 'paper'],
      desc: 'Шумовая фактура поверх тёплой бумаги. Накладывается SVG-фильтром и не влияет на резкость текста.',
      added: '2026-11-12',
      pop: 76,
      height: 230,
      notes: ['feTurbulence в data-URI', 'opacity 0.08', 'Внутренний контент не размывается'],
      html: `<div class="bggrain">
  <div class="bggrain__in">
    <b>Paper<br>Noise</b>
    <span>текстура без картинок</span>
  </div>
</div>`,
      css: `.bggrain{
  position:relative;
  width:300px;
  height:165px;
  background:#E9DDC8;
  border:1px solid #1D1B17;
  overflow:hidden;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
}
.bggrain::after{
  content:"";
  position:absolute;
  inset:0;
  pointer-events:none;
  opacity:.35;
  mix-blend-mode:multiply;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='.5'/%3E%3C/svg%3E");
}
.bggrain__in{
  position:relative;
  z-index:1;
  padding:18px;
  display:flex;
  flex-direction:column;
  height:100%;
}
.bggrain__in b{
  font-family:'Archivo',sans-serif;
  font-size:30px;
  font-weight:800;
  letter-spacing:-.04em;
  line-height:.92;
}
.bggrain__in span{
  margin-top:auto;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.12em;
  text-transform:uppercase;
  color:#756E61;
}`
    },

    {
      id: 'bg-arcs',
      name: 'Concentric Arc',
      cat: 'backgrounds',
      tags: ['circles', 'radial', 'geometry'],
      desc: 'Концентрические окружности, расходящиеся из угла. Создают оптический центр и глубину на плоском фоне.',
      added: '2026-11-02',
      pop: 70,
      height: 240,
      notes: ['repeating-radial-gradient', 'Центр вынесен за пределы блока', 'Одна линия каждые 18px'],
      html: `<div class="bgarc">
  <span class="bgarc__tag">радиус / 18</span>
</div>`,
      css: `.bgarc{
  position:relative;
  width:300px;
  height:170px;
  border:1px solid #1D1B17;
  background:
    repeating-radial-gradient(circle at 8% 110%, #C7B9A2 0 1px, transparent 1px 18px),
    #FBF7EF;
  overflow:hidden;
}
.bgarc::after{
  content:"";
  position:absolute;
  width:150px;height:150px;
  right:-30px;top:-30px;
  border:1px solid #BC5233;
  border-radius:50%;
}
.bgarc__tag{
  position:absolute;
  left:16px;
  bottom:12px;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.14em;
  text-transform:uppercase;
  color:#756E61;
}`
    },

    {
      id: 'bg-checker',
      name: 'Checker Offset',
      cat: 'backgrounds',
      tags: ['checker', 'contrast', 'pattern'],
      desc: 'Шахматная подложка с акцентным квадратом поверх. Простая геометрия, которая держит композицию.',
      added: '2026-10-24',
      pop: 62,
      height: 220,
      notes: ['conic-gradient для шахматки', 'Крупная клетка 32px', 'Акцентный блок с подписью'],
      html: `<div class="bgcheck">
  <span>2 × 2</span>
</div>`,
      css: `.bgcheck{
  position:relative;
  width:300px;
  height:170px;
  border:1px solid #1D1B17;
  background:
    conic-gradient(#EDE4D4 25%, #FBF7EF 0 50%, #EDE4D4 0 75%, #FBF7EF 0)
    0 0 / 64px 64px;
  overflow:hidden;
}
.bgcheck span{
  position:absolute;
  left:32px;
  top:32px;
  width:96px;
  height:96px;
  background:#1D1B17;
  color:#F4EEE4;
  display:grid;
  place-items:center;
  font-family:'Archivo',sans-serif;
  font-size:19px;
  font-weight:700;
  letter-spacing:-.02em;
}`
    },

    {
      id: 'bg-ruled',
      name: 'Ruled Columns',
      cat: 'backgrounds',
      tags: ['editorial', 'columns', 'lines'],
      desc: 'Вертикальные линейки редакционной сетки. Внутри — короткий текст, выровненный по колонкам.',
      added: '2026-10-19',
      pop: 66,
      height: 240,
      notes: ['Линии каждые 32px', 'Контент поверх сетки', 'Подходит для манифестов'],
      html: `<div class="bgruled">
  <p><b>Сетка</b> держит текст ровно, даже когда контента мало. Четыре колонки и один ритм.</p>
</div>`,
      css: `.bgruled{
  width:300px;
  height:160px;
  border:1px solid #1D1B17;
  background-color:#FBF7EF;
  background-image:repeating-linear-gradient(90deg, transparent 0 31px, #E3D7C2 31px 32px);
  background-position:left center;
  padding:20px 18px;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
  overflow:hidden;
}
.bgruled p{
  font-size:11.5px;
  line-height:1.6;
  max-width:23ch;
}
.bgruled b{
  font-family:'Archivo',sans-serif;
  font-size:15px;
  letter-spacing:-.02em;
  display:block;
  margin-bottom:6px;
}`
    },

    {
      id: 'bg-contour',
      name: 'Contour Map',
      cat: 'backgrounds',
      tags: ['topography', 'rings', 'organic'],
      desc: 'Топографические линии, расходящиеся эллипсами. Напоминает карту высот и добавляет глубину без цвета.',
      added: '2026-11-04',
      pop: 69,
      height: 240,
      notes: ['repeating-radial-gradient с эллипсом', 'Две частоты линий', 'Поверх — координатная метка'],
      html: `<div class="bgcont">
  <span class="bgcont__pin"></span>
  <span class="bgcont__text">1240 м</span>
</div>`,
      css: `.bgcont{
  position:relative;
  width:300px;
  height:170px;
  border:1px solid #1D1B17;
  background:
    repeating-radial-gradient(ellipse 120% 80% at 78% 30%, #C7B9A2 0 1px, transparent 1px 17px),
    repeating-radial-gradient(ellipse 150% 110% at 10% 100%, #D9CDB9 0 1px, transparent 1px 29px),
    #FBF7EF;
  overflow:hidden;
}
.bgcont__pin{
  position:absolute;
  left:78%;top:30%;
  width:9px;height:9px;
  background:#BC5233;
  transform:translate(-50%,-50%) rotate(45deg);
}
.bgcont__pin::after{
  content:"";
  position:absolute;
  inset:-9px;
  border:1px solid #BC5233;
  opacity:.5;
}
.bgcont__text{
  position:absolute;
  left:14px;
  bottom:12px;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.12em;
  color:#756E61;
  text-transform:uppercase;
}`
    },

    {
      id: 'bg-accent-grid',
      name: 'Accent Grid',
      cat: 'backgrounds',
      tags: ['grid', 'accent', 'structure'],
      desc: 'Сетка, в которой каждая четвёртая линия становится терракотовой. Тонкий способ добавить цвет в структуру.',
      added: '2026-10-21',
      pop: 58,
      height: 230,
      notes: ['Три слоя линий', 'Акцент каждые 80px', 'Содержимое в отдельном слое'],
      html: `<div class="bgaccent">
  <div class="bgaccent__card"><b>12</b><span>колонок</span></div>
</div>`,
      css: `.bgaccent{
  position:relative;
  width:300px;
  height:170px;
  border:1px solid #1D1B17;
  background-color:#FBF7EF;
  background-image:
    linear-gradient(90deg, rgba(188,82,51,.75) 1px, transparent 1px),
    linear-gradient(rgba(29,27,23,.12) 1px, transparent 1px),
    linear-gradient(90deg, rgba(29,27,23,.12) 1px, transparent 1px);
  background-size:80px 100%, 100% 20px, 20px 100%;
  overflow:hidden;
}
.bgaccent__card{
  position:absolute;
  right:20px;
  bottom:20px;
  background:#EDE4D4;
  border:1px solid #1D1B17;
  padding:9px 14px;
  display:flex;
  align-items:baseline;
  gap:7px;
  font-family:'IBM Plex Sans',sans-serif;
}
.bgaccent__card b{
  font-family:'Archivo',sans-serif;
  font-size:22px;
  font-weight:800;
  letter-spacing:-.03em;
}
.bgaccent__card span{
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.1em;
  text-transform:uppercase;
  color:#756E61;
}`
    }

  ]);
})();
