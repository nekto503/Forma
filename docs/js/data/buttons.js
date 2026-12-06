/* ============================================================
   Buttons — 12 компонентов
   ============================================================ */
(function () {
  FORMA.addComponents([

    {
      id: 'btn-sweep',
      name: 'Sweep Fill',
      cat: 'buttons',
      tags: ['hover', 'fill', 'primary'],
      desc: 'Кнопка с заливкой снизу и уезжающей стрелкой. Строгий прямоугольник, меняющий состояние заливки при наведении.',
      added: '2026-11-14',
      pop: 96,
      notes: ['Заливка через ::before с transform', 'Стрелка смещается по горизонтали', 'Не нужен JavaScript'],
      html: '<a class="sweep-btn" href="#"><span>Смотреть каталог</span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 4.5 16.5 10 11 15.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></a>',
      css: `.sweep-btn{
  --ink:#1D1B17;
  --clay:#BC5233;
  position:relative;
  display:inline-flex;
  align-items:center;
  gap:14px;
  padding:16px 26px;
  border:1px solid var(--ink);
  color:var(--ink);
  background:transparent;
  font-family:'IBM Plex Mono',monospace;
  font-size:11px;
  letter-spacing:.14em;
  text-transform:uppercase;
  text-decoration:none;
  overflow:hidden;
  transition:color .35s ease;
}
.sweep-btn::before{
  content:"";
  position:absolute;
  inset:100% 0 0 0;
  background:var(--ink);
  transition:inset .35s cubic-bezier(.16,1,.3,1);
  z-index:0;
}
.sweep-btn span,.sweep-btn svg{position:relative;z-index:1}
.sweep-btn svg{width:18px;height:18px;transition:transform .35s cubic-bezier(.16,1,.3,1)}
.sweep-btn:hover{color:#F4EEE4}
.sweep-btn:hover::before{inset:0}
.sweep-btn:hover svg{transform:translateX(6px)}
.sweep-btn:active{transform:translateY(1px)}`
    },

    {
      id: 'btn-arrow-trail',
      name: 'Arrow Trail',
      cat: 'buttons',
      tags: ['hover', 'arrow', 'micro'],
      desc: 'Кнопка-ссылка с двойной стрелкой: одна уходит, вторая приходит на её место. Линия подчёркивания растёт вместе с движением.',
      added: '2026-11-09',
      pop: 88,
      notes: ['Две стрелки в одном контейнере', 'Анимация cubic-bezier без JS', 'Подходит для текстовых CTA'],
      html: '<button class="trail-btn" type="button"><span>Перейти к коду</span><span class="trail-btn__icon"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 10h14M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.7"/></svg><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 10h14M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.7"/></svg></span></button>',
      css: `.trail-btn{
  display:inline-flex;
  align-items:center;
  gap:12px;
  padding:8px 2px 10px;
  border:0;
  border-bottom:1px solid #1D1B17;
  background:none;
  color:#1D1B17;
  font-family:'Archivo',sans-serif;
  font-size:15px;
  font-weight:600;
  letter-spacing:-.01em;
  cursor:pointer;
}
.trail-btn__icon{
  position:relative;
  width:20px;
  height:20px;
  overflow:hidden;
  display:block;
}
.trail-btn__icon svg{
  position:absolute;
  inset:0;
  width:20px;
  height:20px;
  transition:transform .4s cubic-bezier(.16,1,.3,1);
}
.trail-btn__icon svg:last-child{transform:translateX(-140%)}
.trail-btn:hover .trail-btn__icon svg:first-child{transform:translateX(140%)}
.trail-btn:hover .trail-btn__icon svg:last-child{transform:translateX(0)}`
    },

    {
      id: 'btn-hard',
      name: 'Hard Press',
      cat: 'buttons',
      tags: ['3d', 'press', 'bold'],
      desc: 'Конструктивистская кнопка с жёсткой тенью. На нажатии тень схлопывается, и кнопка физически «вдавливается» в страницу.',
      added: '2026-10-28',
      pop: 91,
      notes: ['Тень через box-shadow без блюра', 'Смещение на 4px при :active', 'Отлично работает как primary-кнопка'],
      html: '<button class="hard-btn" type="button">Забрать <span aria-hidden="true">→</span></button>',
      css: `.hard-btn{
  padding:16px 32px;
  border:2px solid #1D1B17;
  background:#BC5233;
  color:#FBF7EF;
  font-family:'Archivo',sans-serif;
  font-size:15px;
  font-weight:700;
  letter-spacing:.02em;
  box-shadow:6px 6px 0 #1D1B17;
  cursor:pointer;
  transition:transform .12s ease, box-shadow .12s ease, background .25s ease;
}
.hard-btn:hover{background:#9A3F25}
.hard-btn:active{
  transform:translate(6px,6px);
  box-shadow:0 0 0 #1D1B17;
}
.hard-btn span{display:inline-block;transition:transform .2s ease}
.hard-btn:hover span{transform:translateX(4px)}`
    },

    {
      id: 'btn-loading',
      name: 'Loading to Success',
      cat: 'buttons',
      tags: ['state', 'loader', 'js'],
      desc: 'Кнопка с тремя состояниями: покой, отправка, успех. Спиннер и галочка встроены в поток — ширина не прыгает.',
      added: '2026-11-16',
      pop: 94,
      notes: ['Состояния на data-атрибуте', 'Спиннер и галочка в одной ячейке', 'Автовозврат в исходное состояние'],
      html: '<button class="load-btn" type="button" data-state="">\n  <span class="load-btn__icon"><i class="spin"></i><svg class="check" viewBox="0 0 16 16"><path d="m2.5 8.5 3.5 3.5 7.5-8" fill="none" stroke="currentColor" stroke-width="2"/></svg></span>\n  <span class="load-btn__label">Опубликовать</span>\n</button>',
      css: `.load-btn{
  display:inline-flex;
  align-items:center;
  gap:11px;
  min-width:190px;
  justify-content:center;
  padding:15px 26px;
  border:1px solid #1D1B17;
  background:#1D1B17;
  color:#F4EEE4;
  font-family:'IBM Plex Mono',monospace;
  font-size:11px;
  letter-spacing:.12em;
  text-transform:uppercase;
  cursor:pointer;
  transition:background .3s ease, color .3s ease;
}
.load-btn__icon{
  position:relative;
  width:16px;
  height:16px;
}
.spin,.check{
  position:absolute;
  inset:0;
  width:16px;
  height:16px;
  opacity:0;
  transition:opacity .2s ease;
}
.spin{
  border:1.6px solid rgba(244,238,228,.28);
  border-top-color:#F4EEE4;
  border-radius:50%;
}
.check{stroke:#CBD3B0}
.load-btn[data-state="loading"] .spin{opacity:1;animation:ld-rotate .7s linear infinite}
.load-btn[data-state="done"]{background:#5C6748}
.load-btn[data-state="done"] .check{opacity:1}
@keyframes ld-rotate{to{transform:rotate(360deg)}}`,
      js: `const btn = root.querySelector('.load-btn');
const label = btn.querySelector('.load-btn__label');
const base = label.textContent;

btn.addEventListener('click', () => {
  if (btn.dataset.state) return;
  btn.dataset.state = 'loading';
  label.textContent = 'Публикуем';
  setTimeout(() => {
    btn.dataset.state = 'done';
    label.textContent = 'Готово';
    setTimeout(() => {
      btn.dataset.state = '';
      label.textContent = base;
    }, 1500);
  }, 1300);
});`
    },

    {
      id: 'btn-copy',
      name: 'Copy Command',
      cat: 'buttons',
      tags: ['clipboard', 'code', 'js'],
      desc: 'Кнопка копирования команды: слева шелл-подсказка, справа иконка, которая превращается в галочку после клика.',
      added: '2026-11-11',
      pop: 86,
      notes: ['navigator.clipboard с фолбэком', 'Иконка меняется на галочку', 'Состояние живёт 1.6 секунды'],
      html: '<button class="copy-cmd" type="button" aria-label="Скопировать команду">\n  <code>npm i forma-ui</code>\n  <span class="copy-cmd__ico">\n    <svg class="ico-copy" viewBox="0 0 18 18"><rect x="6" y="6" width="9" height="9" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M12 3.5H3.5V12" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>\n    <svg class="ico-check" viewBox="0 0 18 18"><path d="m3 9.5 4 4 8-9" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>\n  </span>\n</button>',
      css: `.copy-cmd{
  display:inline-flex;
  align-items:center;
  gap:18px;
  padding:12px 14px 12px 18px;
  border:1px solid #C7B9A2;
  background:#FBF7EF;
  color:#1D1B17;
  cursor:pointer;
  transition:border-color .2s ease, box-shadow .25s ease;
}
.copy-cmd:hover{border-color:#1D1B17}
.copy-cmd.is-copied{border-color:#5C6748; box-shadow:0 0 0 3px rgba(92,103,72,.12)}
.copy-cmd code{
  font-family:'IBM Plex Mono',monospace;
  font-size:13px;
  letter-spacing:-.01em;
}
.copy-cmd__ico{
  position:relative;
  width:18px;
  height:18px;
  color:#756E61;
  flex:none;
}
.copy-cmd__ico svg{position:absolute;inset:0;width:18px;height:18px;transition:opacity .2s ease, transform .25s ease}
.ico-check{opacity:0;transform:scale(.6);color:#5C6748}
.copy-cmd.is-copied .ico-copy{opacity:0;transform:scale(.6)}
.copy-cmd.is-copied .ico-check{opacity:1;transform:scale(1)}`,
      js: `const btn = root.querySelector('.copy-cmd');
btn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('npm i forma-ui');
    btn.classList.add('is-copied');
    setTimeout(() => btn.classList.remove('is-copied'), 1600);
  } catch (e) {
    btn.classList.add('is-copied');
    setTimeout(() => btn.classList.remove('is-copied'), 1600);
  }
});`
    },

    {
      id: 'btn-outline-slide',
      name: 'Outline Slide',
      cat: 'buttons',
      tags: ['outline', 'hover', 'minimal'],
      desc: 'Тонкая кнопка-контур, внутри которой при наведении проезжает прямоугольная плашка с текстом-дублем.',
      added: '2026-10-21',
      pop: 74,
      notes: ['Дубль текста для эффекта скольжения', 'Без border-radius: строгая геометрия', 'Инвертирует цвет текста в движении'],
      html: '<a class="oslide" href="#">\n  <span class="oslide__layer"><span>Открыть демо</span><span>Открыть демо</span></span>\n</a>',
      css: `.oslide{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  width:200px;
  height:56px;
  border:1px solid #1D1B17;
  overflow:hidden;
  text-decoration:none;
  background:linear-gradient(#BC5233,#BC5233) no-repeat left center / 0% 100%;
  transition:background-size .45s cubic-bezier(.16,1,.3,1);
}
.oslide:hover{background-size:100% 100%}
.oslide__layer{
  display:flex;
  flex-direction:column;
  transition:transform .45s cubic-bezier(.16,1,.3,1);
}
.oslide__layer span{
  height:56px;
  display:flex;
  align-items:center;
  padding:0 26px;
  font-family:'IBM Plex Mono',monospace;
  font-size:11px;
  letter-spacing:.13em;
  text-transform:uppercase;
  color:#1D1B17;
  white-space:nowrap;
  transition:color .3s ease;
}
.oslide:hover .oslide__layer{transform:translateY(-56px)}
.oslide:hover .oslide__layer span{color:#FBF7EF}`
    },

    {
      id: 'btn-magnetic',
      name: 'Magnetic Pull',
      cat: 'buttons',
      tags: ['cursor', 'motion', 'js'],
      desc: 'Кнопка притягивается к курсору: смещение рассчитывается от центра, содержимое тянется за ней с меньшей амплитудой.',
      added: '2026-11-07',
      pop: 89,
      notes: ['Смещение от центра кнопки', 'Внутренний слой движется вполовину', 'Сброс с плавным возвратом'],
      html: '<button class="mag" type="button">\n  <span class="mag__in">Притяжение <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="8" r="2" fill="currentColor"/></svg></span>\n</button>',
      css: `.mag{
  padding:22px 36px;
  border:1px solid #1D1B17;
  background:#EDE4D4;
  cursor:pointer;
  will-change:transform;
  transition:transform .35s cubic-bezier(.16,1,.3,1);
}
.mag__in{
  display:flex;
  align-items:center;
  gap:10px;
  font-family:'Archivo',sans-serif;
  font-size:14px;
  font-weight:600;
  letter-spacing:.01em;
  transition:transform .35s cubic-bezier(.16,1,.3,1);
}
.mag svg{width:15px;height:15px}
.mag:hover{background:#FBF7EF}`,
      js: `const btn = root.querySelector('.mag');
const inner = root.querySelector('.mag__in');

btn.addEventListener('mousemove', (e) => {
  const r = btn.getBoundingClientRect();
  const x = (e.clientX - r.left - r.width / 2) * 0.28;
  const y = (e.clientY - r.top - r.height / 2) * 0.32;
  btn.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
  inner.style.transform = 'translate(' + (x * 0.5).toFixed(1) + 'px,' + (y * 0.5).toFixed(1) + 'px)';
});
btn.addEventListener('mouseleave', () => {
  btn.style.transform = '';
  inner.style.transform = '';
});`
    },

    {
      id: 'btn-stamp',
      name: 'Stamp',
      cat: 'buttons',
      tags: ['hover', 'rotation', 'shadow'],
      desc: 'Кнопка-штамп: лёгкий наклон в покое, при наведении выпрямляется и отбрасывает смещённую тень.',
      added: '2026-10-17',
      pop: 68,
      notes: ['Поворот -2deg в покое', 'Тень без размытия', 'Курсор-акцент на :active'],
      html: '<button class="stamp" type="button">Одобрено</button>',
      css: `.stamp{
  padding:14px 30px;
  border:2px solid #BC5233;
  background:transparent;
  color:#BC5233;
  font-family:'Archivo',sans-serif;
  font-size:14px;
  font-weight:800;
  letter-spacing:.16em;
  text-transform:uppercase;
  transform:rotate(-2.2deg);
  box-shadow:4px 4px 0 rgba(188,82,51,.18);
  cursor:pointer;
  transition:transform .3s cubic-bezier(.16,1,.3,1), box-shadow .3s ease, background .3s ease, color .3s ease;
}
.stamp:hover{
  transform:rotate(0deg) scale(1.03);
  background:#BC5233;
  color:#FBF7EF;
  box-shadow:7px 7px 0 rgba(29,27,23,.9);
}
.stamp:active{transform:rotate(0) scale(.98)}`
    },

    {
      id: 'btn-textsplit',
      name: 'Text Split',
      cat: 'buttons',
      tags: ['hover', 'text', 'micro'],
      desc: 'Две строки текста меняются местами в узкой маске. Простой приём, который делает кнопку заметно живее.',
      added: '2026-10-24',
      pop: 71,
      notes: ['Маска по высоте строки', 'translateY на двух слоях', 'Работает без JS'],
      html: '<button class="tsplit" type="button"><span class="tsplit__box"><span>Купить сейчас</span><span>Купить сейчас</span></span></button>',
      css: `.tsplit{
  padding:15px 28px;
  border:1px solid #1D1B17;
  background:#1D1B17;
  color:#F4EEE4;
  cursor:pointer;
  transition:background .25s ease;
}
.tsplit:hover{background:#BC5233}
.tsplit__box{
  display:block;
  height:20px;
  overflow:hidden;
  position:relative;
}
.tsplit__box span{
  display:block;
  font-family:'IBM Plex Mono',monospace;
  font-size:11px;
  line-height:20px;
  letter-spacing:.12em;
  text-transform:uppercase;
  transition:transform .4s cubic-bezier(.16,1,.3,1);
}
.tsplit__box span:last-child{position:absolute;top:20px;left:0;width:100%}
.tsplit:hover .tsplit__box span:first-child{transform:translateY(-20px)}
.tsplit:hover .tsplit__box span:last-child{transform:translateY(-20px)}`
    },

    {
      id: 'btn-iconmorph',
      name: 'Icon Morph',
      cat: 'buttons',
      tags: ['hover', 'expand', 'icon'],
      desc: 'Круглая иконка раскрывается в подписанную кнопку. Хорошо для «добавить в корзину» и второстепенных действий.',
      added: '2026-11-02',
      pop: 79,
      notes: ['Ширина и фон переходят на hover', 'Подпись появляется из маски', 'Иконка фиксируется слева'],
      html: '<button class="imorph" type="button">\n  <span class="imorph__ico"><svg viewBox="0 0 18 18"><path d="M9 3v12M3 9h12" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></span>\n  <span class="imorph__label">В коллекцию</span>\n</button>',
      css: `.imorph{
  display:inline-flex;
  align-items:center;
  height:52px;
  width:52px;
  padding:0;
  border:1px solid #1D1B17;
  border-radius:999px;
  background:#FBF7EF;
  color:#1D1B17;
  overflow:hidden;
  cursor:pointer;
  transition:width .45s cubic-bezier(.16,1,.3,1), background .3s ease, color .3s ease;
}
.imorph__ico{
  width:50px;
  height:50px;
  flex:0 0 50px;
  display:grid;
  place-items:center;
}
.imorph__ico svg{width:16px;height:16px;transition:transform .45s cubic-bezier(.16,1,.3,1)}
.imorph__label{
  font-family:'IBM Plex Mono',monospace;
  font-size:10.5px;
  letter-spacing:.12em;
  text-transform:uppercase;
  white-space:nowrap;
  opacity:0;
  transform:translateX(-8px);
  transition:opacity .3s ease .08s, transform .35s ease .08s;
}
.imorph:hover{width:196px;background:#1D1B17;color:#F4EEE4}
.imorph:hover .imorph__ico svg{transform:rotate(90deg)}
.imorph:hover .imorph__label{opacity:1;transform:none}`
    },

    {
      id: 'btn-trace',
      name: 'Border Trace',
      cat: 'buttons',
      tags: ['svg', 'outline', 'hover'],
      desc: 'По периметру кнопки прочерчивается линия — от угла к углу, за один оборот. Кнопка остаётся прозрачной внутри.',
      added: '2026-11-05',
      pop: 76,
      notes: ['SVG rect с pathLength=100', 'Анимация stroke-dashoffset', 'Двойной контур: база + след'],
      html: '<button class="trace" type="button">\n  <svg class="trace__svg" viewBox="0 0 220 56" preserveAspectRatio="none" aria-hidden="true">\n    <rect x=".5" y=".5" width="219" height="55" fill="none" stroke="#D9CDB9"/>\n    <rect class="trace__line" x=".5" y=".5" width="219" height="55" pathLength="100" fill="none" stroke="#BC5233" stroke-width="1.5"/>\n  </svg>\n  <span>Начертить</span>\n</button>',
      css: `.trace{
  position:relative;
  width:220px;
  height:56px;
  border:0;
  background:transparent;
  cursor:pointer;
}
.trace__svg{
  position:absolute;
  inset:0;
  width:100%;
  height:100%;
  overflow:visible;
}
.trace__line{
  stroke-dasharray:100;
  stroke-dashoffset:100;
  transition:stroke-dashoffset .7s cubic-bezier(.65,0,.35,1);
}
.trace:hover .trace__line{stroke-dashoffset:0}
.trace span{
  position:relative;
  font-family:'IBM Plex Mono',monospace;
  font-size:11px;
  letter-spacing:.14em;
  text-transform:uppercase;
  color:#1D1B17;
}`
    },

    {
      id: 'btn-scramble',
      name: 'Scramble Text',
      cat: 'buttons',
      tags: ['text', 'js', 'hover'],
      desc: 'Буквы подписи на мгновение рассыпаются в случайные символы и собираются обратно. Терминальная эстетика без неона.',
      added: '2026-11-15',
      pop: 83,
      notes: ['Символы заменяются по таймеру', 'Скорость затухает к концу', 'Исходный текст хранится в dataset'],
      html: '<button class="scr" type="button" data-text="Открыть исходник">Открыть исходник</button>',
      css: `.scr{
  padding:16px 30px;
  border:1px dashed #1D1B17;
  background:#FBF7EF;
  color:#1D1B17;
  font-family:'IBM Plex Mono',monospace;
  font-size:12px;
  letter-spacing:.1em;
  text-transform:uppercase;
  min-width:236px;
  cursor:pointer;
  transition:border-style .2s ease, background .3s ease;
}
.scr:hover{border-style:solid;background:#EDE4D4}`,
      js: `const btn = root.querySelector('.scr');
const glyphs = '!<>-_\\\\/[]{}—=+*^?#________';
let frame = 0, timer = null;

function run() {
  const target = btn.dataset.text;
  clearInterval(timer);
  frame = 0;
  timer = setInterval(() => {
    frame++;
    const out = target.split('').map((ch, i) => {
      if (ch === ' ') return ' ';
      if (i < frame * 0.6) return target[i];
      return glyphs[Math.floor(Math.random() * glyphs.length)];
    }).join('');
    btn.textContent = out;
    if (frame > target.length * 1.4) {
      clearInterval(timer);
      btn.textContent = target;
    }
  }, 34);
}
btn.addEventListener('mouseenter', run);
btn.addEventListener('focus', run);`
    }

  ]);
})();
