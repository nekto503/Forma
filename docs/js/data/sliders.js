/* ============================================================
   Sliders — 8 компонентов
   ============================================================ */
(function () {
  FORMA.addComponents([

    {
      id: 'slider-carousel',
      name: 'Numeric Carousel',
      cat: 'sliders',
      tags: ['carousel', 'dots', 'js'],
      desc: 'Карусель из трёх геометрических слайдов со стрелками и точками. Счётчик показывает текущий номер.',
      added: '2026-11-12',
      pop: 88,
      height: 330,
      fit: 'fill',
      notes: ['Кнопки и точки синхронизированы', 'Зацикливание по кругу', 'Активный слайд крупнее'],
      html: `<div class="caro">
  <div class="caro__viewport">
    <div class="caro__track">
      <div class="caro__slide caro__slide--1"><span>01</span><b>Сетка<br>и воздух</b></div>
      <div class="caro__slide caro__slide--2"><span>02</span><b>Тишина<br>в контенте</b></div>
      <div class="caro__slide caro__slide--3"><span>03</span><b>Один<br>акцент</b></div>
    </div>
  </div>
  <div class="caro__ui">
    <button type="button" data-caro-prev aria-label="Назад">←</button>
    <div class="caro__dots">
      <button type="button" class="is-active" data-caro-dot="0"></button>
      <button type="button" data-caro-dot="1"></button>
      <button type="button" data-caro-dot="2"></button>
    </div>
    <button type="button" data-caro-next aria-label="Вперёд">→</button>
  </div>
</div>`,
      css: `.caro{width:100%;max-width:360px;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.caro__viewport{overflow:hidden;border:1px solid #1D1B17}
.caro__track{display:flex;transition:transform .5s cubic-bezier(.16,1,.3,1)}
.caro__slide{
  flex:0 0 100%;
  height:190px;
  padding:14px;
  display:flex;
  flex-direction:column;
  justify-content:space-between;
}
.caro__slide span{
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.14em;
}
.caro__slide b{
  font-family:'Archivo',sans-serif;
  font-size:28px;
  font-weight:800;
  letter-spacing:-.04em;
  line-height:.95;
}
.caro__slide--1{background:#EDE4D4}
.caro__slide--1 span{color:#BC5233}
.caro__slide--2{background:#1D1B17;color:#F4EEE4}
.caro__slide--2 span{color:#D89A4C}
.caro__slide--3{background:#BC5233;color:#FBF7EF}
.caro__slide--3 span{color:#F1D9CF}
.caro__ui{display:flex;align-items:center;justify-content:space-between;margin-top:8px}
.caro__ui > button{
  width:30px;height:30px;
  border:1px solid #C7B9A2;
  background:none;
  cursor:pointer;
  font-size:12px;
  transition:background .2s ease, color .2s ease;
}
.caro__ui > button:hover{background:#1D1B17;color:#F4EEE4;border-color:#1D1B17}
.caro__dots{display:flex;gap:5px}
.caro__dots button{
  width:18px;height:3px;
  border:0;
  background:#D9CDB9;
  cursor:pointer;
  padding:0;
  transition:background .2s ease, width .25s ease;
}
.caro__dots button.is-active{background:#BC5233;width:28px}`,
      js: `const track = root.querySelector('.caro__track');
const dots = Array.from(root.querySelectorAll('[data-caro-dot]'));
const total = dots.length;
let index = 0;

function go(n) {
  index = (n + total) % total;
  track.style.transform = 'translateX(-' + index * 100 + '%)';
  dots.forEach((d, i) => d.classList.toggle('is-active', i === index));
}
root.querySelector('[data-caro-prev]').addEventListener('click', () => go(index - 1));
root.querySelector('[data-caro-next]').addEventListener('click', () => go(index + 1));
dots.forEach((d, i) => d.addEventListener('click', () => go(i)));`
    },

    {
      id: 'slider-testimonial',
      name: 'Quote Slider',
      cat: 'sliders',
      tags: ['testimonial', 'quote', 'js'],
      desc: 'Отзывы в виде редакционных цитат: крупная антиква, подпись и порядковый номер. Переключение по стрелкам.',
      added: '2026-11-06',
      pop: 79,
      height: 330,
      fit: 'fill',
      notes: ['Три отзыва', 'Антиква для цитаты', 'Точки под цитатой'],
      html: `<div class="qslider">
  <div class="qslider__top"><span>Отзывы</span><i data-q-index>01 / 03</i></div>
  <div class="qslider__stage">
    <blockquote class="is-active">
      <p>«Наконец-то каталог, где можно потрогать компонент до того, как скачаешь код».</p>
      <footer><b>Анна Ковалёва</b><span>интерфейсный дизайнер</span></footer>
    </blockquote>
    <blockquote>
      <p>«Взял четыре блока для админки и не написал ни строчки стилей».</p>
      <footer><b>Максим Петров</b><span>фронтенд-разработчик</span></footer>
    </blockquote>
    <blockquote>
      <p>«Сдержанная палитра и понятная типографика — редкость в бесплатных библиотеках».</p>
      <footer><b>Софья Орлова</b><span>арт-директор</span></footer>
    </blockquote>
  </div>
  <div class="qslider__nav">
    <button type="button" data-q-prev aria-label="Предыдущий отзыв">←</button>
    <div class="qslider__dots"><i class="is-active"></i><i></i><i></i></div>
    <button type="button" data-q-next aria-label="Следующий отзыв">→</button>
  </div>
</div>`,
      css: `.qslider{width:100%;max-width:360px;border:1px solid #1D1B17;background:#FBF7EF;padding:12px;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.qslider__top{display:flex;justify-content:space-between;padding-bottom:9px;border-bottom:1px solid #C7B9A2}
.qslider__top span{font-family:'IBM Plex Mono',monospace;font-size:7.5px;letter-spacing:.12em;text-transform:uppercase;color:#756E61}
.qslider__top i{font-style:normal;font-family:'IBM Plex Mono',monospace;font-size:7.5px;color:#BC5233}
.qslider__stage{position:relative;min-height:150px;padding-top:12px}
.qslider__stage blockquote{
  position:absolute;
  inset:12px 0 0;
  margin:0;
  opacity:0;
  transform:translateY(6px);
  transition:opacity .35s ease, transform .35s cubic-bezier(.16,1,.3,1);
  pointer-events:none;
  display:flex;
  flex-direction:column;
  justify-content:space-between;
}
.qslider__stage blockquote.is-active{opacity:1;transform:none;pointer-events:auto}
.qslider__stage p{
  font-family:'Instrument Serif',serif;
  font-size:19px;
  line-height:1.2;
  letter-spacing:-.01em;
}
.qslider__stage footer{display:flex;flex-direction:column;gap:1px;margin-top:10px}
.qslider__stage footer b{font-size:10px;font-weight:600}
.qslider__stage footer span{
  font-family:'IBM Plex Mono',monospace;
  font-size:7px;
  letter-spacing:.08em;
  text-transform:uppercase;
  color:#A1988A;
}
.qslider__nav{display:flex;align-items:center;justify-content:space-between;margin-top:10px;padding-top:9px;border-top:1px solid #E3D7C2}
.qslider__nav button{
  width:26px;height:26px;
  border:1px solid #C7B9A2;
  background:none;
  cursor:pointer;
  font-size:11px;
}
.qslider__nav button:hover{background:#1D1B17;color:#F4EEE4;border-color:#1D1B17}
.qslider__dots{display:flex;gap:4px}
.qslider__dots i{width:5px;height:5px;background:#D9CDB9;transition:background .2s}
.qslider__dots i.is-active{background:#BC5233}`,
      js: `const quotes = Array.from(root.querySelectorAll('.qslider__stage blockquote'));
const dots = Array.from(root.querySelectorAll('.qslider__dots i'));
const counter = root.querySelector('[data-q-index]');
let i = 0;

function show(n) {
  i = (n + quotes.length) % quotes.length;
  quotes.forEach((q, k) => q.classList.toggle('is-active', k === i));
  dots.forEach((d, k) => d.classList.toggle('is-active', k === i));
  counter.textContent = '0' + (i + 1) + ' / 0' + quotes.length;
}
root.querySelector('[data-q-prev]').addEventListener('click', () => show(i - 1));
root.querySelector('[data-q-next]').addEventListener('click', () => show(i + 1));
dots.forEach((d, k) => d.addEventListener('click', () => show(k)));`
    },

    {
      id: 'slider-peek',
      name: 'Peek Scroller',
      cat: 'sliders',
      tags: ['scroll', 'peek', 'cards'],
      desc: 'Горизонтальная лента карточек с частично видимым следующим элементом. Прокрутка кнопками и жестом.',
      added: '2026-11-09',
      pop: 81,
      height: 300,
      fit: 'fill',
      notes: ['scroll-snap по карточкам', 'Кнопки scrollBy', 'Край показывает следующий слайд'],
      html: `<div class="peek">
  <div class="peek__head">
    <b>Подборка</b>
    <div><button type="button" data-peek-prev aria-label="Назад">←</button><button type="button" data-peek-next aria-label="Вперёд">→</button></div>
  </div>
  <div class="peek__track" data-peek-track>
    <article><span>01</span><b>Buttons</b><small>12 компонентов</small></article>
    <article><span>02</span><b>Cards</b><small>11 компонентов</small></article>
    <article><span>03</span><b>Forms</b><small>12 компонентов</small></article>
    <article><span>04</span><b>Tables</b><small>8 компонентов</small></article>
  </div>
</div>`,
      css: `.peek{width:100%;max-width:380px;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.peek__head{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}
.peek__head b{font-size:12.5px;font-weight:600}
.peek__head div{display:flex;gap:4px}
.peek__head button{
  width:26px;height:26px;
  border:1px solid #C7B9A2;
  background:#FBF7EF;
  cursor:pointer;
  font-size:11px;
}
.peek__head button:hover{background:#1D1B17;color:#F4EEE4;border-color:#1D1B17}
.peek__track{
  display:flex;
  gap:8px;
  overflow-x:auto;
  scroll-snap-type:x mandatory;
  scrollbar-width:none;
  padding-bottom:2px;
}
.peek__track::-webkit-scrollbar{display:none}
.peek__track article{
  flex:0 0 68%;
  scroll-snap-align:start;
  height:150px;
  padding:12px;
  border:1px solid #1D1B17;
  background:#EDE4D4;
  display:flex;
  flex-direction:column;
  transition:background .2s ease;
}
.peek__track article:nth-child(2){background:#FBF7EF}
.peek__track article:nth-child(3){background:#1D1B17;color:#F4EEE4}
.peek__track article:nth-child(4){background:#BC5233;color:#FBF7EF}
.peek__track article span{
  font-family:'IBM Plex Mono',monospace;
  font-size:7.5px;
  letter-spacing:.12em;
  opacity:.7;
}
.peek__track article b{
  font-family:'Archivo',sans-serif;
  font-size:23px;
  font-weight:800;
  letter-spacing:-.03em;
  margin-top:auto;
}
.peek__track article small{
  font-family:'IBM Plex Mono',monospace;
  font-size:7.5px;
  letter-spacing:.06em;
  text-transform:uppercase;
  opacity:.65;
  margin-top:2px;
}`,
      js: `const track = root.querySelector('[data-peek-track]');
const step = () => track.querySelector('article').offsetWidth + 8;
root.querySelector('[data-peek-prev]').addEventListener('click', () => {
  track.scrollBy({ left: -step(), behavior: 'smooth' });
});
root.querySelector('[data-peek-next]').addEventListener('click', () => {
  track.scrollBy({ left: step(), behavior: 'smooth' });
});`
    },

    {
      id: 'slider-beforeafter',
      name: 'Before / After',
      cat: 'sliders',
      tags: ['compare', 'drag', 'range'],
      desc: 'Сравнение двух состояний: ползунок открывает «после» поверх «до». Двигается мышью, пальцем и стрелками.',
      added: '2026-11-11',
      pop: 84,
      height: 300,
      fit: 'fill',
      notes: ['Нативный range для доступности', 'clip-path по значению', 'Подписи у краёв'],
      html: `<div class="ba">
  <div class="ba__stage">
    <div class="ba__before">
      <span class="ba__tag">до</span>
      <div class="ba__art ba__art--before"><i></i><i></i><i></i></div>
    </div>
    <div class="ba__after" data-ba-after>
      <span class="ba__tag">после</span>
      <div class="ba__art ba__art--after"><i></i><i></i><i></i></div>
    </div>
    <div class="ba__handle" data-ba-handle><span></span></div>
    <input type="range" min="0" max="100" value="52" aria-label="Сравнение до и после" data-ba-range>
  </div>
  <p class="ba__caption"><b>Сетка 8pt</b> вместо свободных отступов</p>
</div>`,
      css: `.ba{width:100%;max-width:380px;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.ba__stage{position:relative;height:190px;border:1px solid #1D1B17;overflow:hidden}
.ba__before,.ba__after{position:absolute;inset:0;padding:12px;display:flex;flex-direction:column}
.ba__before{background:#F2EFE6}
.ba__after{background:#EDE4D4;clip-path:inset(0 0 0 52%)}
.ba__tag{
  align-self:flex-start;
  font-family:'IBM Plex Mono',monospace;
  font-size:7px;
  letter-spacing:.14em;
  text-transform:uppercase;
  color:#756E61;
  z-index:1;
}
.ba__art{margin-top:auto;display:flex;flex-direction:column;gap:6px}
.ba__art i{display:block;height:7px;background:#C7B9A2}
.ba__art--before i:nth-child(1){width:78%;margin-left:22%}
.ba__art--before i:nth-child(2){width:52%;margin-left:48%}
.ba__art--before i:nth-child(3){width:90%;margin-left:10%}
.ba__art--after i{background:#BC5233;height:8px}
.ba__art--after i:nth-child(1){width:60%}
.ba__art--after i:nth-child(2){width:100%}
.ba__art--after i:nth-child(3){width:40%}
.ba__handle{
  position:absolute;
  top:0;bottom:0;
  left:52%;
  width:1px;
  background:#1D1B17;
  z-index:2;
}
.ba__handle span{
  position:absolute;
  left:50%;top:50%;
  transform:translate(-50%,-50%);
  width:28px;height:28px;
  background:#FBF7EF;
  border:1px solid #1D1B17;
}
.ba__handle span::before,.ba__handle span::after{
  content:"";
  position:absolute;
  top:50%;
  width:5px;height:1px;
  background:#1D1B17;
}
.ba__handle span::before{left:7px;transform:rotate(-30deg)}
.ba__handle span::after{right:7px;transform:rotate(-30deg)}
.ba__stage input{
  position:absolute;
  inset:0;
  width:100%;
  height:100%;
  opacity:0;
  cursor:ew-resize;
  z-index:3;
  margin:0;
}
.ba__caption{
  margin-top:8px;
  font-family:'IBM Plex Mono',monospace;
  font-size:7.5px;
  letter-spacing:.05em;
  color:#756E61;
}
.ba__caption b{color:#1D1B17;font-weight:500}`,
      js: `const range = root.querySelector('[data-ba-range]');
const after = root.querySelector('[data-ba-after]');
const handle = root.querySelector('[data-ba-handle]');

function sync() {
  const v = range.value;
  after.style.clipPath = 'inset(0 0 0 ' + v + '%)';
  handle.style.left = v + '%';
}
range.addEventListener('input', sync);
sync();`
    },

    {
      id: 'slider-coverflow',
      name: 'Cover Flow',
      cat: 'sliders',
      tags: ['3d', 'cards', 'js'],
      desc: 'Три карточки в псевдо-3D: активная в центре, соседние уменьшены и сдвинуты. Переключение точками и кнопками.',
      added: '2026-11-15',
      pop: 86,
      height: 320,
      fit: 'fill',
      notes: ['Наклон и масштаб по расстоянию', 'Соседние карточки видны', 'Плавный переход transform'],
      html: `<div class="cf">
  <div class="cf__stage">
    <div class="cf__card cf__card--1"><span>01</span><b>Токены</b><small>цвет и ритм</small></div>
    <div class="cf__card cf__card--2"><span>02</span><b>Сетка</b><small>структура</small></div>
    <div class="cf__card cf__card--3"><span>03</span><b>Типы</b><small>иерархия</small></div>
  </div>
  <div class="cf__nav">
    <button type="button" data-cf-prev aria-label="Назад">←</button>
    <span data-cf-count>02 / 03</span>
    <button type="button" data-cf-next aria-label="Вперёд">→</button>
  </div>
</div>`,
      css: `.cf{width:100%;max-width:360px;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.cf__stage{position:relative;height:180px;perspective:900px}
.cf__card{
  position:absolute;
  left:50%;top:0;
  width:190px;height:170px;
  margin-left:-95px;
  padding:12px;
  border:1px solid #1D1B17;
  background:#EDE4D4;
  display:flex;
  flex-direction:column;
  transition:transform .5s cubic-bezier(.16,1,.3,1), opacity .4s ease, background .3s ease;
  transform-origin:center;
  cursor:pointer;
}
.cf__card span{font-family:'IBM Plex Mono',monospace;font-size:7.5px;letter-spacing:.12em;color:#BC5233}
.cf__card b{font-family:'Archivo',sans-serif;font-size:25px;font-weight:800;letter-spacing:-.04em;margin-top:auto;line-height:1}
.cf__card small{font-family:'IBM Plex Mono',monospace;font-size:7px;letter-spacing:.08em;text-transform:uppercase;color:#756E61;margin-top:3px}
.cf__card.is-active{background:#1D1B17;color:#F4EEE4;z-index:3}
.cf__card.is-active span{color:#D89A4C}
.cf__card.is-active small{color:#A1988A}
.cf__card.is-prev{opacity:.55;z-index:2}
.cf__card.is-next{opacity:.55;z-index:2}
.cf__nav{display:flex;align-items:center;justify-content:center;gap:13px;margin-top:6px}
.cf__nav button{
  width:26px;height:26px;
  border:1px solid #C7B9A2;
  background:none;
  cursor:pointer;
  font-size:11px;
}
.cf__nav button:hover{background:#1D1B17;color:#F4EEE4;border-color:#1D1B17}
.cf__nav span{font-family:'IBM Plex Mono',monospace;font-size:8px;letter-spacing:.06em;color:#756E61}`,
      js: `const cards = Array.from(root.querySelectorAll('.cf__card'));
const count = root.querySelector('[data-cf-count]');
let index = 1;

function paint() {
  cards.forEach((card, i) => {
    card.classList.remove('is-active', 'is-prev', 'is-next');
    const offset = i - index;
    if (offset === 0) {
      card.classList.add('is-active');
      card.style.transform = 'rotateY(0) scale(1)';
      card.style.opacity = '1';
    } else if (offset < 0) {
      card.classList.add('is-prev');
      card.style.transform = 'translateX(-64%) rotateY(34deg) scale(.82)';
      card.style.opacity = '0.5';
    } else {
      card.classList.add('is-next');
      card.style.transform = 'translateX(64%) rotateY(-34deg) scale(.82)';
      card.style.opacity = '0.5';
    }
  });
  count.textContent = '0' + (index + 1) + ' / 0' + cards.length;
}
root.querySelector('[data-cf-prev]').addEventListener('click', () => { index = Math.max(0, index - 1); paint(); });
root.querySelector('[data-cf-next]').addEventListener('click', () => { index = Math.min(cards.length - 1, index + 1); paint(); });
cards.forEach((card, i) => card.addEventListener('click', () => { index = i; paint(); }));
paint();`
    },

    {
      id: 'slider-thumbs',
      name: 'Thumb Gallery',
      cat: 'sliders',
      tags: ['gallery', 'thumbs', 'js'],
      desc: 'Галерея с крупным кадром и миниатюрами. Миниатюры показывают палитру, активная выделена.',
      added: '2026-11-03',
      pop: 74,
      height: 320,
      fit: 'fill',
      notes: ['Четыре кадра', 'Миниатюры повторяют композицию', 'Клавиши ← → работают'],
      html: `<div class="gal">
  <div class="gal__main" data-gal-main>
    <span class="gal__idx" data-gal-idx>01</span>
    <div class="gal__art gal__art--1"><i></i><i></i></div>
    <b data-gal-title>Терракота</b>
  </div>
  <div class="gal__thumbs">
    <button type="button" class="is-active" data-gal="0"><i style="background:#BC5233"></i></button>
    <button type="button" data-gal="1"><i style="background:#1D1B17"></i></button>
    <button type="button" data-gal="2"><i style="background:#D89A4C"></i></button>
    <button type="button" data-gal="3"><i style="background:#EDE4D4"></i></button>
  </div>
</div>`,
      css: `.gal{width:100%;max-width:340px;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.gal__main{
  position:relative;
  height:170px;
  border:1px solid #1D1B17;
  overflow:hidden;
  background:#EDE4D4;
  transition:background .35s ease;
}
.gal__main b{
  position:absolute;
  left:12px;bottom:10px;
  font-family:'Archivo',sans-serif;
  font-size:20px;
  font-weight:800;
  letter-spacing:-.03em;
  color:#1D1B17;
  z-index:1;
}
.gal__idx{
  position:absolute;
  right:10px;top:8px;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.1em;
  color:#756E61;
  z-index:1;
}
.gal__art{position:absolute;inset:0}
.gal__art i{position:absolute;display:block;transition:all .45s cubic-bezier(.16,1,.3,1)}
.gal__art i:first-child{width:110px;height:110px;left:24px;top:26px;background:#BC5233}
.gal__art i:last-child{width:110px;height:110px;right:24px;top:40px;border:1px solid #1D1B17}
.gal__thumbs{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-top:5px}
.gal__thumbs button{
  height:44px;
  border:1px solid #C7B9A2;
  background:#FBF7EF;
  padding:4px;
  cursor:pointer;
  transition:border-color .2s ease;
}
.gal__thumbs button i{display:block;width:100%;height:100%}
.gal__thumbs button:hover{border-color:#1D1B17}
.gal__thumbs button.is-active{border:1px solid #BC5233;box-shadow:inset 0 -2px 0 #BC5233}`,
      js: `const data = [
  { n: '01', title: 'Терракота', bg: '#EDE4D4', a: '#BC5233', b: '#1D1B17', rot: 0 },
  { n: '02', title: 'Тушь', bg: '#1D1B17', a: '#D89A4C', b: '#F4EEE4', rot: 12 },
  { n: '03', title: 'Охра', bg: '#D89A4C', a: '#1D1B17', b: '#FBF7EF', rot: -8 },
  { n: '04', title: 'Бумага', bg: '#FBF7EF', a: '#C7B9A2', b: '#BC5233', rot: 4 }
];
const main = root.querySelector('[data-gal-main]');
const idx = root.querySelector('[data-gal-idx]');
const title = root.querySelector('[data-gal-title]');
const art1 = root.querySelector('.gal__art i:first-child');
const art2 = root.querySelector('.gal__art i:last-child');
const thumbs = Array.from(root.querySelectorAll('[data-gal]'));

function show(i) {
  const d = data[i];
  main.style.background = d.bg;
  idx.textContent = d.n;
  title.textContent = d.title;
  title.style.color = i === 1 ? '#F4EEE4' : '#1D1B17';
  idx.style.color = i === 1 ? '#A1988A' : '#756E61';
  art1.style.background = d.a;
  art1.style.transform = 'rotate(' + d.rot + 'deg)';
  art2.style.borderColor = d.b;
  art2.style.transform = 'rotate(' + (-d.rot) + 'deg)';
  thumbs.forEach((t, k) => t.classList.toggle('is-active', k === i));
}
thumbs.forEach((t, i) => t.addEventListener('click', () => show(i)));
let current = 0;
root.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') { current = (current + 1) % data.length; show(current); }
  if (e.key === 'ArrowLeft') { current = (current + 3) % data.length; show(current); }
});`
    },

    {
      id: 'slider-fade',
      name: 'Fade Chapters',
      cat: 'sliders',
      tags: ['fade', 'chapters', 'progress'],
      desc: 'Слайды сменяются наплывом, без сдвига. Внизу — прогресс-полоса и подписи глав.',
      added: '2026-10-31',
      pop: 70,
      height: 330,
      fit: 'fill',
      notes: ['Абсолютные слайды', 'Прогресс заполняется', 'Подписи кликабельны'],
      html: `<div class="fade">
  <div class="fade__stage">
    <div class="fade__slide is-active" style="--bg:#1D1B17;--fg:#F4EEE4">
      <span>Глава 01</span><b>Форма<br>следует<br>за <em>функцией</em></b>
    </div>
    <div class="fade__slide" style="--bg:#BC5233;--fg:#FBF7EF">
      <span>Глава 02</span><b>Один<br>акцент<br>на <em>экран</em></b>
    </div>
    <div class="fade__slide" style="--bg:#EDE4D4;--fg:#1D1B17">
      <span>Глава 03</span><b>Пустота<br>как <em>материал</em></b>
    </div>
  </div>
  <div class="fade__bar"><i data-fade-bar></i></div>
  <div class="fade__labels">
    <button type="button" class="is-active" data-fade="0">Начало</button>
    <button type="button" data-fade="1">Акцент</button>
    <button type="button" data-fade="2">Воздух</button>
  </div>
</div>`,
      css: `.fade{width:100%;max-width:350px;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.fade__stage{position:relative;height:200px;border:1px solid #1D1B17;overflow:hidden;background:#1D1B17}
.fade__slide{
  position:absolute;
  inset:0;
  padding:14px;
  background:var(--bg);
  color:var(--fg);
  opacity:0;
  transition:opacity .55s ease;
  display:flex;
  flex-direction:column;
  justify-content:space-between;
}
.fade__slide.is-active{opacity:1}
.fade__slide span{
  font-family:'IBM Plex Mono',monospace;
  font-size:7px;
  letter-spacing:.14em;
  text-transform:uppercase;
  opacity:.65;
}
.fade__slide b{
  font-family:'Archivo',sans-serif;
  font-size:27px;
  font-weight:800;
  letter-spacing:-.04em;
  line-height:.92;
}
.fade__slide b em{font-family:'Instrument Serif',serif;font-style:italic;font-weight:400}
.fade__bar{height:2px;background:#D9CDB9;margin-top:7px}
.fade__bar i{display:block;height:100%;width:33.33%;background:#BC5233;transition:width .45s cubic-bezier(.16,1,.3,1)}
.fade__labels{display:flex;gap:14px;margin-top:7px}
.fade__labels button{
  border:0;background:none;padding:0;
  font-family:'IBM Plex Mono',monospace;
  font-size:7.5px;
  letter-spacing:.1em;
  text-transform:uppercase;
  color:#A1988A;
  cursor:pointer;
  transition:color .2s ease;
}
.fade__labels button.is-active{color:#1D1B17}`,
      js: `const slides = Array.from(root.querySelectorAll('.fade__slide'));
const labels = Array.from(root.querySelectorAll('[data-fade]'));
const bar = root.querySelector('[data-fade-bar]');

labels.forEach((label, i) => {
  label.addEventListener('click', () => {
    slides.forEach((s, k) => s.classList.toggle('is-active', k === i));
    labels.forEach((l, k) => l.classList.toggle('is-active', k === i));
    bar.style.width = ((i + 1) / slides.length * 100) + '%';
  });
});`
    },

    {
      id: 'slider-split',
      name: 'Split Compare',
      cat: 'sliders',
      tags: ['split', 'variants', 'toggle'],
      desc: 'Переключатель двух вариантов оформления: половинки экрана меняются местами и перекрашиваются.',
      added: '2026-10-25',
      pop: 66,
      height: 300,
      fit: 'fill',
      notes: ['Две панели 50/50', 'Клик меняет приоритет', 'Подписи сохраняют позиции'],
      html: `<div class="split">
  <div class="split__panes">
    <button type="button" class="split__pane is-active" data-split="0">
      <span>Вариант A</span>
      <b>Контраст</b>
      <i>чёрный текст на молочном</i>
    </button>
    <button type="button" class="split__pane split__pane--b" data-split="1">
      <span>Вариант B</span>
      <b>Реверс</b>
      <i>молочный текст на тёмном</i>
    </button>
  </div>
  <p data-split-note>Выбран высокий контраст для основного контента</p>
</div>`,
      css: `.split{width:100%;max-width:360px;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.split__panes{display:grid;grid-template-columns:1fr 1fr;border:1px solid #1D1B17}
.split__pane{
  display:flex;
  flex-direction:column;
  align-items:flex-start;
  gap:3px;
  padding:12px;
  height:165px;
  border:0;
  background:#FBF7EF;
  color:#1D1B17;
  text-align:left;
  cursor:pointer;
  position:relative;
  transition:flex .3s ease, background .3s ease, color .3s ease;
}
.split__pane + .split__pane{border-left:1px solid #1D1B17}
.split__pane span{
  font-family:'IBM Plex Mono',monospace;
  font-size:7px;
  letter-spacing:.12em;
  text-transform:uppercase;
  color:#A1988A;
}
.split__pane b{
  font-family:'Archivo',sans-serif;
  font-size:25px;
  font-weight:800;
  letter-spacing:-.04em;
  margin-top:auto;
  line-height:1;
}
.split__pane i{
  font-style:normal;
  font-size:8.5px;
  color:#756E61;
  line-height:1.3;
}
.split__pane--b{background:#1D1B17;color:#F4EEE4}
.split__pane--b i{color:#A1988A}
.split__pane.is-active::after{
  content:"";
  position:absolute;
  left:0;right:0;bottom:0;
  height:3px;
  background:#BC5233;
}
.split p{
  margin-top:8px;
  font-family:'IBM Plex Mono',monospace;
  font-size:7.5px;
  letter-spacing:.04em;
  color:#756E61;
}`,
      js: `const panes = Array.from(root.querySelectorAll('.split__pane'));
const note = root.querySelector('[data-split-note]');
const notes = [
  'Выбран высокий контраст для основного контента',
  'Выбран реверс — подходит для акцентных блоков'
];
panes.forEach((pane, i) => pane.addEventListener('click', () => {
  panes.forEach((p) => p.classList.remove('is-active'));
  pane.classList.add('is-active');
  note.textContent = notes[i];
}));`
    }

  ]);
})();
