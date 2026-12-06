/* ============================================================
   Dashboards — 8 компонентов
   ============================================================ */
(function () {
  FORMA.addComponents([

    {
      id: 'dash-kpi',
      name: 'KPI Strip',
      cat: 'dashboards',
      tags: ['metrics', 'tiles', 'sparkline'],
      desc: 'Полоса из трёх ключевых показателей: значение, дельта и мини-график из полос. Плотная, но читаемая.',
      added: '2026-11-13',
      pop: 87,
      height: 300,
      fit: 'fill',
      notes: ['Три плитки в одной сетке', 'Дельты вверх/вниз', 'Мини-график на CSS'],
      html: `<div class="kpi">
  <div class="kpi__head">
    <b>Обзор студии</b>
    <span>ноябрь · 2026</span>
  </div>
  <div class="kpi__grid">
    <article>
      <span>Выручка</span>
      <b>1.24<small>млн ₽</small></b>
      <i class="up">+18,2%</i>
      <div class="kpi__spark"><em style="--h:30%"></em><em style="--h:44%"></em><em style="--h:38%"></em><em style="--h:62%"></em><em style="--h:55%"></em><em style="--h:78%"></em><em style="--h:100%"></em></div>
    </article>
    <article>
      <span>Проекты</span>
      <b>24<small>активных</small></b>
      <i class="up">+3</i>
      <div class="kpi__spark"><em style="--h:50%"></em><em style="--h:62%"></em><em style="--h:46%"></em><em style="--h:70%"></em><em style="--h:58%"></em><em style="--h:84%"></em><em style="--h:76%"></em></div>
    </article>
    <article>
      <span>Отток</span>
      <b>2,1<small>%</small></b>
      <i class="down">−0,4%</i>
      <div class="kpi__spark"><em style="--h:80%"></em><em style="--h:70%"></em><em style="--h:74%"></em><em style="--h:56%"></em><em style="--h:60%"></em><em style="--h:40%"></em><em style="--h:34%"></em></div>
    </article>
  </div>
</div>`,
      css: `.kpi{
  width:100%;
  max-width:400px;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
}
.kpi__head{
  display:flex;
  justify-content:space-between;
  align-items:baseline;
  padding:10px 12px;
  border-bottom:1px solid #1D1B17;
}
.kpi__head b{font-size:12.5px;font-weight:600}
.kpi__head span{
  font-family:'IBM Plex Mono',monospace;
  font-size:7.5px;
  letter-spacing:.08em;
  text-transform:uppercase;
  color:#A1988A;
}
.kpi__grid{display:grid;grid-template-columns:repeat(3,1fr)}
.kpi article{
  padding:12px;
  border-right:1px solid #D9CDB9;
  min-width:0;
}
.kpi article:last-child{border-right:0}
.kpi article > span{
  display:block;
  font-family:'IBM Plex Mono',monospace;
  font-size:7.5px;
  letter-spacing:.1em;
  text-transform:uppercase;
  color:#756E61;
}
.kpi article > b{
  display:block;
  font-family:'Archivo',sans-serif;
  font-size:23px;
  font-weight:800;
  letter-spacing:-.04em;
  line-height:1;
  margin:7px 0 5px;
  white-space:nowrap;
}
.kpi article > b small{
  font-family:'IBM Plex Sans',sans-serif;
  font-size:8px;
  font-weight:400;
  letter-spacing:0;
  color:#756E61;
  margin-left:2px;
}
.kpi article > i{
  font-style:normal;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
}
.kpi .up{color:#5C6748}
.kpi .down{color:#BC5233}
.kpi__spark{
  display:flex;
  align-items:flex-end;
  gap:2px;
  height:26px;
  margin-top:9px;
}
.kpi__spark em{
  flex:1;
  height:var(--h);
  background:#D9CDB9;
  transition:background .2s ease;
}
.kpi__spark em:last-child{background:#BC5233}
.kpi article:hover .kpi__spark em{background:#C7B9A2}
.kpi article:hover .kpi__spark em:last-child{background:#9A3F25}`
    },

    {
      id: 'dash-barchart',
      name: 'Bar Chart',
      cat: 'dashboards',
      tags: ['chart', 'bars', 'data'],
      desc: 'Столбчатая диаграмма за семь дней с подписями и осью. При наведении столбец подсвечивается.',
      added: '2026-11-09',
      pop: 82,
      height: 330,
      fit: 'fill',
      notes: ['Высота через CSS-переменную', 'Горизонтальная ось', 'Акцент на максимуме'],
      html: `<div class="bchart">
  <div class="bchart__head">
    <div><b>Просмотры</b><span>за неделю</span></div>
    <strong>18 420</strong>
  </div>
  <div class="bchart__plot">
    <div class="bchart__axis"><span>6k</span><span>4k</span><span>2k</span><span>0</span></div>
    <div class="bchart__bars">
      <div class="bchart__col"><em style="--h:36%"><u>2 180</u></em><span>пн</span></div>
      <div class="bchart__col"><em style="--h:52%"><u>3 120</u></em><span>вт</span></div>
      <div class="bchart__col"><em style="--h:44%"><u>2 640</u></em><span>ср</span></div>
      <div class="bchart__col"><em style="--h:68%"><u>4 080</u></em><span>чт</span></div>
      <div class="bchart__col is-max"><em style="--h:92%"><u>5 520</u></em><span>пт</span></div>
      <div class="bchart__col"><em style="--h:38%"><u>2 280</u></em><span>сб</span></div>
      <div class="bchart__col"><em style="--h:24%"><u>1 440</u></em><span>вс</span></div>
    </div>
  </div>
</div>`,
      css: `.bchart{
  width:100%;
  max-width:400px;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  padding:12px;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
}
.bchart__head{
  display:flex;
  justify-content:space-between;
  align-items:flex-start;
  padding-bottom:10px;
  border-bottom:1px solid #C7B9A2;
}
.bchart__head b{display:block;font-size:12.5px;font-weight:600}
.bchart__head span{
  font-family:'IBM Plex Mono',monospace;
  font-size:7.5px;
  letter-spacing:.08em;
  text-transform:uppercase;
  color:#A1988A;
}
.bchart__head strong{
  font-family:'Archivo',sans-serif;
  font-size:22px;
  font-weight:800;
  letter-spacing:-.03em;
}
.bchart__plot{display:flex;gap:8px;height:150px;padding-top:14px}
.bchart__axis{
  display:flex;
  flex-direction:column;
  justify-content:space-between;
  font-family:'IBM Plex Mono',monospace;
  font-size:7px;
  color:#A1988A;
  padding-bottom:18px;
  flex:none;
}
.bchart__bars{
  flex:1;
  display:flex;
  align-items:flex-end;
  gap:5px;
  border-bottom:1px solid #1D1B17;
  background:repeating-linear-gradient(0deg,#EDE4D4 0 1px,transparent 1px 32px);
  padding-bottom:0;
}
.bchart__col{
  flex:1;
  display:flex;
  flex-direction:column;
  justify-content:flex-end;
  height:100%;
  position:relative;
}
.bchart__col em{
  position:relative;
  display:block;
  height:var(--h);
  background:#D9CDB9;
  transition:background .2s ease;
  margin-bottom:0;
}
.bchart__col span{
  position:absolute;
  left:0;right:0;
  bottom:-16px;
  text-align:center;
  font-family:'IBM Plex Mono',monospace;
  font-size:7px;
  color:#756E61;
}
.bchart__col u{
  position:absolute;
  left:50%;
  bottom:calc(100% + 5px);
  transform:translateX(-50%) translateY(3px);
  text-decoration:none;
  background:#1D1B17;
  color:#F4EEE4;
  font-family:'IBM Plex Mono',monospace;
  font-size:7px;
  padding:2px 4px;
  opacity:0;
  pointer-events:none;
  transition:opacity .18s ease, transform .18s ease;
  white-space:nowrap;
}
.bchart__col:hover em{background:#BC5233}
.bchart__col:hover u{opacity:1;transform:translateX(-50%)}
.bchart__col.is-max em{background:#1D1B17}
.bchart__col.is-max:hover em{background:#BC5233}`
    },

    {
      id: 'dash-donut',
      name: 'Donut Split',
      cat: 'dashboards',
      tags: ['chart', 'donut', 'svg'],
      desc: 'Кольцевая диаграмма распределения с легендой. Сегменты нарисованы через stroke-dasharray.',
      added: '2026-11-05',
      pop: 78,
      height: 300,
      fit: 'fill',
      notes: ['Три сегмента на SVG', 'Легенда с долями', 'Центр показывает сумму'],
      html: `<div class="donut">
  <div class="donut__head"><b>Источники трафика</b><span>октябрь</span></div>
  <div class="donut__body">
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="38" fill="none" stroke="#E3D7C2" stroke-width="12"/>
      <circle class="seg seg--1" cx="50" cy="50" r="38" fill="none" stroke="#BC5233" stroke-width="12" pathLength="100"/>
      <circle class="seg seg--2" cx="50" cy="50" r="38" fill="none" stroke="#D89A4C" stroke-width="12" pathLength="100"/>
      <circle class="seg seg--3" cx="50" cy="50" r="38" fill="none" stroke="#1D1B17" stroke-width="12" pathLength="100"/>
    </svg>
    <div class="donut__center"><b>24k</b><span>визитов</span></div>
    <ul class="donut__legend">
      <li><i style="background:#BC5233"></i><span>Поиск</span><b>46%</b></li>
      <li><i style="background:#D89A4C"></i><span>Прямые</span><b>31%</b></li>
      <li><i style="background:#1D1B17"></i><span>Соцсети</span><b>23%</b></li>
    </ul>
  </div>
</div>`,
      css: `.donut{
  width:100%;
  max-width:380px;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  padding:12px;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
}
.donut__head{
  display:flex;
  justify-content:space-between;
  align-items:baseline;
  padding-bottom:10px;
  border-bottom:1px solid #C7B9A2;
}
.donut__head b{font-size:12.5px;font-weight:600}
.donut__head span{font-family:'IBM Plex Mono',monospace;font-size:7.5px;letter-spacing:.08em;text-transform:uppercase;color:#A1988A}
.donut__body{position:relative;display:flex;align-items:center;gap:14px;padding-top:12px}
.donut__body svg{width:120px;height:120px;transform:rotate(-90deg);flex:none}
.seg{stroke-dasharray:0 100;transition:stroke-dasharray .8s cubic-bezier(.16,1,.3,1)}
.seg--1{stroke-dasharray:46 100;stroke-dashoffset:0}
.seg--2{stroke-dasharray:31 100;stroke-dashoffset:-46}
.seg--3{stroke-dasharray:23 100;stroke-dashoffset:-77}
.donut__center{
  position:absolute;
  left:60px;top:50%;
  transform:translate(-50%,calc(-50% + 6px));
  text-align:center;
  pointer-events:none;
}
.donut__center b{display:block;font-family:'Archivo',sans-serif;font-size:20px;font-weight:800;letter-spacing:-.04em;line-height:1}
.donut__center span{font-family:'IBM Plex Mono',monospace;font-size:6.5px;letter-spacing:.08em;text-transform:uppercase;color:#A1988A}
.donut__legend{flex:1;display:grid;gap:8px}
.donut__legend li{display:flex;align-items:center;gap:7px;font-size:10px}
.donut__legend i{width:7px;height:7px;flex:none}
.donut__legend span{color:#756E61}
.donut__legend b{margin-left:auto;font-family:'IBM Plex Mono',monospace;font-size:9px;font-weight:500}`
    },

    {
      id: 'dash-activity',
      name: 'Activity Timeline',
      cat: 'dashboards',
      tags: ['feed', 'timeline', 'team'],
      desc: 'Лента событий команды с инициалами, действием и временем. Вертикальная линия связывает записи.',
      added: '2026-10-31',
      pop: 71,
      height: 340,
      fit: 'fill',
      notes: ['Линия через псевдоэлемент', 'Инициалы вместо фото', 'Сегодня и вчера разделены'],
      html: `<div class="act">
  <div class="act__head"><b>Активность</b><span>сегодня</span></div>
  <ul>
    <li>
      <span class="act__ava">АК</span>
      <div><p><b>Анна</b> опубликовала <u>Ink Switch</u></p><small>14:42 · компоненты</small></div>
    </li>
    <li>
      <span class="act__ava act__ava--alt">МП</span>
      <div><p><b>Максим</b> добавил 3 замечания к <u>Bar Chart</u></p><small>13:10 · ревью</small></div>
    </li>
    <li>
      <span class="act__ava">АК</span>
      <div><p><b>Анна</b> обновила токены цвета</p><small>11:26 · дизайн-система</small></div>
    </li>
    <li>
      <span class="act__ava act__ava--line"></span>
      <div><p><b>Сборка</b> прошла успешно</p><small>09:00 · 42 компонента</small></div>
    </li>
  </ul>
</div>`,
      css: `.act{
  width:100%;
  max-width:380px;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
}
.act__head{
  display:flex;
  justify-content:space-between;
  padding:10px 12px;
  border-bottom:1px solid #1D1B17;
}
.act__head b{font-size:12.5px;font-weight:600}
.act__head span{font-family:'IBM Plex Mono',monospace;font-size:7.5px;letter-spacing:.1em;text-transform:uppercase;color:#A1988A}
.act ul{position:relative;padding:10px 12px 4px}
.act ul::before{
  content:"";
  position:absolute;
  left:24px;
  top:18px;
  bottom:14px;
  width:1px;
  background:#D9CDB9;
}
.act li{
  position:relative;
  display:flex;
  gap:10px;
  padding:7px 0;
}
.act__ava{
  position:relative;
  z-index:1;
  width:25px;height:25px;
  flex:none;
  background:#EDE4D4;
  border:1px solid #1D1B17;
  display:grid;
  place-items:center;
  font-family:'IBM Plex Mono',monospace;
  font-size:7px;
  letter-spacing:.02em;
}
.act__ava--alt{background:#1D1B17;color:#F4EEE4}
.act__ava--line{
  background:#FBF7EF;
  border:1px dashed #A1988A;
}
.act__ava--line::after{
  content:"";
  width:7px;height:7px;
  background:#BC5233;
  transform:rotate(45deg);
}
.act li p{font-size:10.5px;line-height:1.4;color:#47433B}
.act li p b{font-weight:600;color:#1D1B17}
.act li p u{
  text-decoration:none;
  border-bottom:1px solid #BC5233;
  color:#BC5233;
}
.act li small{
  display:block;
  font-family:'IBM Plex Mono',monospace;
  font-size:7px;
  letter-spacing:.04em;
  color:#A1988A;
  margin-top:2px;
}`
    },

    {
      id: 'dash-tasks',
      name: 'Task Progress',
      cat: 'dashboards',
      tags: ['tasks', 'progress', 'js'],
      desc: 'Список задач с чекбоксами и живым прогрессом. Отметка задачи обновляет полосу и счётчик.',
      added: '2026-11-11',
      pop: 85,
      height: 330,
      fit: 'fill',
      notes: ['Прогресс пересчитывается', 'Готовые задачи зачёркнуты', 'Полоса заполняется по доле'],
      html: `<div class="dtask">
  <div class="dtask__head">
    <div><b>Релиз 1.4</b><span data-dtask-count>3 из 5</span></div>
    <strong data-dtask-pct>60%</strong>
  </div>
  <div class="dtask__bar"><i data-dtask-bar style="width:60%"></i></div>
  <ul>
    <li class="is-done"><label><input type="checkbox" checked><span></span><b>Собрать токены</b></label><em>дизайн</em></li>
    <li class="is-done"><label><input type="checkbox" checked><span></span><b>Проверить контраст</b></label><em>a11y</em></li>
    <li class="is-done"><label><input type="checkbox" checked><span></span><b>Адаптив каталога</b></label><em>код</em></li>
    <li><label><input type="checkbox"><span></span><b>Экспорт ZIP</b></label><em>код</em></li>
    <li><label><input type="checkbox"><span></span><b>Записать демо</b></label><em>видео</em></li>
  </ul>
</div>`,
      css: `.dtask{
  width:100%;
  max-width:380px;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  padding:12px;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
}
.dtask__head{display:flex;justify-content:space-between;align-items:flex-start}
.dtask__head b{display:block;font-size:13px;font-weight:600}
.dtask__head span{font-family:'IBM Plex Mono',monospace;font-size:7.5px;letter-spacing:.06em;color:#A1988A}
.dtask__head strong{
  font-family:'Archivo',sans-serif;
  font-size:22px;
  font-weight:800;
  letter-spacing:-.04em;
  font-variant-numeric:tabular-nums;
}
.dtask__bar{height:3px;background:#E3D7C2;margin:10px 0 8px}
.dtask__bar i{display:block;height:100%;background:#BC5233;transition:width .35s cubic-bezier(.16,1,.3,1)}
.dtask ul{display:grid}
.dtask li{
  display:flex;
  align-items:center;
  gap:8px;
  padding:8px 0;
  border-bottom:1px solid #EDE4D4;
}
.dtask li:last-child{border-bottom:0}
.dtask label{display:flex;align-items:center;gap:8px;flex:1;cursor:pointer;min-width:0}
.dtask input{position:absolute;opacity:0;width:0;height:0}
.dtask label > span{
  width:14px;height:14px;
  border:1px solid #1D1B17;
  flex:none;
  position:relative;
  transition:background .2s ease;
}
.dtask label > span::after{
  content:"";
  position:absolute;
  left:3.5px;top:1px;
  width:4px;height:7px;
  border:solid #FBF7EF;
  border-width:0 1.5px 1.5px 0;
  transform:rotate(45deg) scale(0);
  transition:transform .2s ease;
}
.dtask li b{font-size:11px;font-weight:400;color:#756E61;transition:color .2s ease;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dtask li em{
  font-style:normal;
  font-family:'IBM Plex Mono',monospace;
  font-size:7px;
  letter-spacing:.06em;
  text-transform:uppercase;
  color:#A1988A;
}
.dtask li.is-done label > span{background:#1D1B17}
.dtask li.is-done label > span::after{transform:rotate(45deg) scale(1)}
.dtask li.is-done b{color:#A1988A;text-decoration:line-through}`,
      js: `const list = root.querySelector('.dtask ul');
const bar = root.querySelector('[data-dtask-bar]');
const pct = root.querySelector('[data-dtask-pct]');
const count = root.querySelector('[data-dtask-count]');

list.addEventListener('change', () => {
  const items = Array.from(list.querySelectorAll('li'));
  const done = items.filter((li) => li.querySelector('input').checked);
  items.forEach((li) => li.classList.toggle('is-done', li.querySelector('input').checked));
  const p = Math.round(done.length / items.length * 100);
  bar.style.width = p + '%';
  pct.textContent = p + '%';
  count.textContent = done.length + ' из ' + items.length;
});`
    },

    {
      id: 'dash-revenue',
      name: 'Revenue Card',
      cat: 'dashboards',
      tags: ['area', 'chart', 'period'],
      desc: 'Карточка выручки с переключателем периода и площадным графиком. Значения и линия меняются вместе с периодом.',
      added: '2026-11-15',
      pop: 88,
      height: 320,
      fit: 'fill',
      notes: ['Три периода', 'Точки пересчитываются', 'Подпись прироста'],
      html: `<div class="rev">
  <div class="rev__head">
    <div class="rev__sum">
      <span>Выручка</span>
      <b data-rev-sum>842 400 ₽</b>
      <i data-rev-delta>+14,6% к прошлому периоду</i>
    </div>
    <div class="rev__tabs">
      <button type="button" class="is-active" data-rev="week">Нед</button>
      <button type="button" data-rev="month">Мес</button>
      <button type="button" data-rev="year">Год</button>
    </div>
  </div>
  <div class="rev__chart">
    <svg viewBox="0 0 300 90" preserveAspectRatio="none" aria-hidden="true">
      <polyline class="rev__area" points="0,90 0,70 40,62 80,66 120,44 160,50 200,28 240,34 280,12 300,16 300,90"/>
      <polyline class="rev__line" data-rev-line points="0,70 40,62 80,66 120,44 160,50 200,28 240,34 280,12 300,16"/>
    </svg>
    <div class="rev__axis"><span>пн</span><span>ср</span><span>пт</span><span>вс</span></div>
  </div>
</div>`,
      css: `.rev{
  width:100%;
  max-width:400px;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
}
.rev__head{display:flex;justify-content:space-between;align-items:flex-start;padding:12px;gap:10px}
.rev__sum span{
  display:block;
  font-family:'IBM Plex Mono',monospace;
  font-size:7.5px;
  letter-spacing:.1em;
  text-transform:uppercase;
  color:#756E61;
}
.rev__sum b{
  display:block;
  font-family:'Archivo',sans-serif;
  font-size:25px;
  font-weight:800;
  letter-spacing:-.04em;
  line-height:1.1;
  margin:3px 0 3px;
  white-space:nowrap;
}
.rev__sum i{font-style:normal;font-family:'IBM Plex Mono',monospace;font-size:7.5px;color:#5C6748}
.rev__tabs{display:flex;border:1px solid #C7B9A2;flex:none}
.rev__tabs button{
  padding:5px 7px;
  border:0;
  background:none;
  font-family:'IBM Plex Mono',monospace;
  font-size:7px;
  letter-spacing:.06em;
  text-transform:uppercase;
  color:#756E61;
  cursor:pointer;
}
.rev__tabs button.is-active{background:#1D1B17;color:#F4EEE4}
.rev__chart{padding:0 12px 10px;position:relative}
.rev__chart svg{width:100%;height:100px;display:block;overflow:visible}
.rev__area{fill:#EDE4D4;stroke:none}
.rev__line{
  fill:none;
  stroke:#BC5233;
  stroke-width:1.5;
  vector-effect:non-scaling-stroke;
  transition:d .5s ease;
}
.rev__axis{
  display:flex;
  justify-content:space-between;
  font-family:'IBM Plex Mono',monospace;
  font-size:7px;
  color:#A1988A;
  border-top:1px solid #D9CDB9;
  padding-top:4px;
  margin-top:2px;
}`
    },

    {
      id: 'dash-orders',
      name: 'Orders Panel',
      cat: 'dashboards',
      tags: ['table', 'orders', 'status'],
      desc: 'Панель последних заказов: номер, клиент, сумма и статус. Строки подсвечиваются при наведении.',
      added: '2026-11-04',
      pop: 74,
      height: 320,
      fit: 'fill',
      notes: ['Компактная таблица', 'Статусы плашками', 'Моноширинные суммы'],
      html: `<div class="ord">
  <div class="ord__head">
    <b>Последние заказы</b>
    <button type="button">Все 128 →</button>
  </div>
  <div class="ord__row ord__row--ttl"><span>№</span><span>Клиент</span><span>Сумма</span><span>Статус</span></div>
  <div class="ord__row"><span>#4821</span><span>Мастерская «Клин»</span><span>12 400 ₽</span><span><i class="s-ok">оплачен</i></span></div>
  <div class="ord__row"><span>#4820</span><span>Студия Орлов</span><span>8 900 ₽</span><span><i class="s-wait">ждёт</i></span></div>
  <div class="ord__row"><span>#4819</span><span>ИП Соколова</span><span>24 100 ₽</span><span><i class="s-ok">оплачен</i></span></div>
  <div class="ord__row"><span>#4818</span><span>Керамика Даша</span><span>3 200 ₽</span><span><i class="s-err">отмена</i></span></div>
</div>`,
      css: `.ord{
  width:100%;
  max-width:400px;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
}
.ord__head{
  display:flex;
  justify-content:space-between;
  align-items:center;
  padding:11px 12px;
  border-bottom:1px solid #1D1B17;
}
.ord__head b{font-size:12.5px;font-weight:600}
.ord__head button{
  border:0;background:none;
  font-family:'IBM Plex Mono',monospace;
  font-size:7px;
  letter-spacing:.08em;
  text-transform:uppercase;
  color:#BC5233;
  cursor:pointer;
}
.ord__row{
  display:grid;
  grid-template-columns:38px 1fr auto 62px;
  gap:8px;
  align-items:center;
  padding:9px 12px;
  border-bottom:1px solid #EDE4D4;
  font-size:10px;
  transition:background .15s ease;
}
.ord__row:last-child{border-bottom:0}
.ord__row:not(.ord__row--ttl):hover{background:#EDE4D4}
.ord__row span:nth-child(3){font-family:'IBM Plex Mono',monospace;font-size:9px;text-align:right}
.ord__row span:first-child{font-family:'IBM Plex Mono',monospace;font-size:8px;color:#A1988A}
.ord__row span:nth-child(2){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ord__row--ttl{
  padding:6px 12px;
  background:#EDE4D4;
  font-family:'IBM Plex Mono',monospace;
  font-size:7px;
  letter-spacing:.1em;
  text-transform:uppercase;
  color:#756E61;
}
.ord__row--ttl span:nth-child(3){text-align:right}
.ord__row i{
  display:inline-block;
  font-style:normal;
  font-family:'IBM Plex Mono',monospace;
  font-size:6.5px;
  letter-spacing:.06em;
  text-transform:uppercase;
  padding:2px 4px;
  border:1px solid currentColor;
  white-space:nowrap;
}
.s-ok{color:#5C6748}
.s-wait{color:#B07A2E}
.s-err{color:#BC5233}`
    },

    {
      id: 'dash-bento',
      name: 'Bento Metrics',
      cat: 'dashboards',
      tags: ['bento', 'grid', 'overview'],
      desc: 'Асимметричная сетка обзора: крупная метрика слева, список и мини-график справа. Разные веса ячеек.',
      added: '2026-11-16',
      pop: 86,
      height: 340,
      fit: 'fill',
      notes: ['Сетка 2×2 с разными размерами', 'Одна ячейка инвертирована', 'Плотность выше, чем в обычном дашборде'],
      html: `<div class="bento">
  <div class="bento__cell bento__cell--big">
    <span>Скорость сборки</span>
    <b>0.84<small>с</small></b>
    <p>−0.12 с после оптимизации</p>
    <div class="bento__bars"><i style="--h:30%"></i><i style="--h:44%"></i><i style="--h:38%"></i><i style="--h:52%"></i><i style="--h:46%"></i><i style="--h:66%"></i><i style="--h:60%"></i><i style="--h:82%"></i><i style="--h:74%"></i><i style="--h:95%"></i></div>
  </div>
  <div class="bento__cell bento__cell--dark">
    <span>Свободные слоты</span>
    <b>06</b>
    <p>на этой неделе</p>
  </div>
  <div class="bento__cell">
    <span>Топ тег</span>
    <b class="bento__tag">#hover</b>
    <p>38 компонентов</p>
  </div>
  <div class="bento__cell">
    <span>Авторы</span>
    <div class="bento__avs"><i>АК</i><i>МП</i><i>+9</i></div>
  </div>
</div>`,
      css: `.bento{
  width:100%;
  max-width:390px;
  display:grid;
  grid-template-columns:1.5fr 1fr;
  grid-template-rows:1.2fr 1fr;
  gap:1px;
  background:#1D1B17;
  border:1px solid #1D1B17;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
}
.bento__cell{
  background:#FBF7EF;
  padding:11px;
  display:flex;
  flex-direction:column;
  min-width:0;
}
.bento__cell--big{
  grid-row:1 / 3;
  background:#EDE4D4;
}
.bento__cell--dark{background:#1D1B17;color:#F4EEE4}
.bento__cell > span{
  font-family:'IBM Plex Mono',monospace;
  font-size:7px;
  letter-spacing:.1em;
  text-transform:uppercase;
  color:#756E61;
}
.bento__cell--dark > span{color:#D89A4C}
.bento__cell > b{
  font-family:'Archivo',sans-serif;
  font-size:34px;
  font-weight:800;
  letter-spacing:-.05em;
  line-height:1;
  margin-top:auto;
}
.bento__cell--big > b{font-size:54px;margin-top:14px}
.bento__cell > b small{font-size:15px;font-weight:500;margin-left:1px;color:#756E61}
.bento__cell > p{font-size:8px;color:#756E61;margin-top:4px}
.bento__cell--dark > p{color:#A1988A}
.bento__bars{
  display:flex;
  align-items:flex-end;
  gap:3px;
  height:48px;
  margin-top:14px;
  padding-top:8px;
  border-top:1px solid #C7B9A2;
}
.bento__bars i{flex:1;height:var(--h);background:#C7B9A2}
.bento__bars i:nth-child(n+8){background:#BC5233}
.bento__tag{
  font-size:17px !important;
  font-family:'IBM Plex Mono',monospace !important;
  font-weight:500 !important;
  letter-spacing:-.02em !important;
  color:#BC5233;
}
.bento__avs{display:flex;margin-top:auto;gap:-4px}
.bento__avs i{
  font-style:normal;
  width:22px;height:22px;
  display:grid;
  place-items:center;
  border:1px solid #1D1B17;
  background:#EDE4D4;
  font-family:'IBM Plex Mono',monospace;
  font-size:6.5px;
  margin-right:-4px;
}
.bento__avs i:nth-child(2){background:#1D1B17;color:#F4EEE4}
.bento__avs i:nth-child(3){background:#BC5233;border-color:#BC5233;color:#FBF7EF}`
    },

    {
      id: 'dash-gauges',
      name: 'Gauge Row',
      cat: 'dashboards',
      tags: ['gauge', 'radial', 'score'],
      desc: 'Три полукруглых индикатора с оценками. Заполнение через stroke-dashoffset, подписи под шкалой.',
      added: '2026-10-28',
      pop: 69,
      height: 260,
      fit: 'fill',
      notes: ['Полукруг через поворот', 'Три разных значения', 'Оценка в центре'],
      html: `<div class="gauges">
  <div class="gauge">
    <svg viewBox="0 0 100 58"><circle cx="50" cy="50" r="42" pathLength="100" fill="none" stroke="#E3D7C2" stroke-width="7" stroke-dasharray="50 100"/><circle class="gauge__arc" cx="50" cy="50" r="42" pathLength="100" fill="none" stroke="#BC5233" stroke-width="7" stroke-dasharray="39 100"/></svg>
    <b>78</b><span>Доступность</span>
  </div>
  <div class="gauge">
    <svg viewBox="0 0 100 58"><circle cx="50" cy="50" r="42" pathLength="100" fill="none" stroke="#E3D7C2" stroke-width="7" stroke-dasharray="50 100"/><circle class="gauge__arc" cx="50" cy="50" r="42" pathLength="100" fill="none" stroke="#D89A4C" stroke-width="7" stroke-dasharray="46 100"/></svg>
    <b>92</b><span>Скорость</span>
  </div>
  <div class="gauge">
    <svg viewBox="0 0 100 58"><circle cx="50" cy="50" r="42" pathLength="100" fill="none" stroke="#E3D7C2" stroke-width="7" stroke-dasharray="50 100"/><circle class="gauge__arc" cx="50" cy="50" r="42" pathLength="100" fill="none" stroke="#5C6748" stroke-width="7" stroke-dasharray="31 100"/></svg>
    <b>62</b><span>SEO</span>
  </div>
</div>`,
      css: `.gauges{
  width:100%;
  max-width:380px;
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:6px;
  background:#FBF7EF;
  border:1px solid #1D1B17;
  padding:12px;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
}
.gauge{text-align:center;min-width:0}
.gauge svg{width:100%;height:auto;display:block}
.gauge__arc{transform:rotate(180deg);transform-origin:50px 50px;transition:stroke-dasharray .8s cubic-bezier(.16,1,.3,1)}
.gauge b{
  display:block;
  font-family:'Archivo',sans-serif;
  font-size:21px;
  font-weight:800;
  letter-spacing:-.04em;
  margin-top:-8px;
}
.gauge span{
  display:block;
  font-family:'IBM Plex Mono',monospace;
  font-size:6.5px;
  letter-spacing:.05em;
  text-transform:uppercase;
  color:#A1988A;
  margin-top:1px;
  white-space:nowrap;
}`
    }

  ]);
})();
