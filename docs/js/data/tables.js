/* ============================================================
   Tables — 8 компонентов
   ============================================================ */
(function () {
  FORMA.addComponents([

    {
      id: 'table-sortable',
      name: 'Sortable Table',
      cat: 'tables',
      tags: ['sort', 'data', 'js'],
      desc: 'Таблица с сортировкой по клику на заголовок. Числовые и текстовые колонки сортируются по-разному, направление переключается.',
      added: '2026-11-13',
      pop: 89,
      height: 330,
      fit: 'fill',
      notes: ['Числа и строки различаются', 'Стрелка показывает порядок', 'Data-атрибуты для значений'],
      html: `<div class="tsort">
  <div class="tsort__head"><b>Публикации</b><span>147 компонентов</span></div>
  <table>
    <thead>
      <tr>
        <th data-sort="name">Компонент <i>↕</i></th>
        <th data-sort="cat">Категория <i>↕</i></th>
        <th data-sort="views" data-type="num" class="num">Просмотры <i>↕</i></th>
      </tr>
    </thead>
    <tbody>
      <tr data-name="Sweep Fill" data-cat="Кнопки" data-views="18400"><td>Sweep Fill</td><td>Кнопки</td><td class="num">18 400</td></tr>
      <tr data-name="Hard Press" data-cat="Кнопки" data-views="12100"><td>Hard Press</td><td>Кнопки</td><td class="num">12 100</td></tr>
      <tr data-name="Card Deck" data-cat="Карточки" data-views="9600"><td>Card Deck</td><td>Карточки</td><td class="num">9 600</td></tr>
      <tr data-name="Morphing Square" data-cat="Загрузчики" data-views="7300"><td>Morphing Square</td><td>Загрузчики</td><td class="num">7 300</td></tr>
      <tr data-name="Boxed Tabs" data-cat="Элементы" data-views="5100"><td>Boxed Tabs</td><td>Элементы</td><td class="num">5 100</td></tr>
    </tbody>
  </table>
</div>`,
      css: `.tsort{width:100%;max-width:400px;border:1px solid #1D1B17;background:#FBF7EF;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.tsort__head{display:flex;justify-content:space-between;align-items:baseline;padding:11px 12px;border-bottom:1px solid #1D1B17}
.tsort__head b{font-size:12.5px;font-weight:600}
.tsort__head span{font-family:'IBM Plex Mono',monospace;font-size:7px;letter-spacing:.08em;text-transform:uppercase;color:#A1988A}
.tsort table{width:100%;border-collapse:collapse;font-size:10px}
.tsort th{
  text-align:left;
  padding:7px 10px;
  background:#EDE4D4;
  border-bottom:1px solid #C7B9A2;
  font-family:'IBM Plex Mono',monospace;
  font-size:7px;
  font-weight:400;
  letter-spacing:.08em;
  text-transform:uppercase;
  color:#756E61;
  cursor:pointer;
  user-select:none;
  white-space:nowrap;
}
.tsort th:hover{color:#1D1B17}
.tsort th i{
  font-style:normal;
  color:#A1988A;
  margin-left:2px;
  font-size:7px;
}
.tsort th.is-asc i,.tsort th.is-desc i{color:#BC5233}
.tsort td{padding:9px 10px;border-bottom:1px solid #EDE4D4;white-space:nowrap}
.tsort tbody tr:last-child td{border-bottom:0}
.tsort tbody tr:hover td{background:#F6EFE3}
.tsort .num{text-align:right;font-family:'IBM Plex Mono',monospace;font-size:9px}`,
      js: `const table = root.querySelector('.tsort table');
const tbody = table.querySelector('tbody');
const heads = Array.from(table.querySelectorAll('th'));
let current = -1;
let dir = 1;

heads.forEach((th, index) => {
  th.addEventListener('click', () => {
    const rows = Array.from(tbody.querySelectorAll('tr'));
    if (current === index) dir = -dir; else { current = index; dir = 1; }
    heads.forEach((h) => h.classList.remove('is-asc', 'is-desc'));
    th.classList.add(dir === 1 ? 'is-asc' : 'is-desc');
    const key = th.dataset.sort;
    const numeric = th.dataset.type === 'num';
    rows.sort((a, b) => {
      const av = a.dataset[key];
      const bv = b.dataset[key];
      if (numeric) return (Number(av) - Number(bv)) * dir;
      return av.localeCompare(bv, 'ru') * dir;
    });
    rows.forEach((r) => tbody.appendChild(r));
  });
});`
    },

    {
      id: 'table-striped',
      name: 'Striped Ledger',
      cat: 'tables',
      tags: ['striped', 'ledger', 'readable'],
      desc: 'Полосатая таблица для длинных списков. Строки чередуются фоном, наведение добавляет акцентную границу.',
      added: '2026-11-08',
      pop: 71,
      height: 320,
      fit: 'fill',
      notes: ['Ровные полосы', 'Левая граница по hover', 'Моноширинные коды'],
      html: `<div class="tstripe">
  <div class="tstripe__cap">
    <span>Склад / ноябрь</span>
    <b>6 позиций</b>
  </div>
  <table>
    <thead><tr><th>Код</th><th>Наименование</th><th>Остаток</th></tr></thead>
    <tbody>
      <tr><td>AR-018</td><td>Плитка терракотовая</td><td>142</td></tr>
      <tr><td>AR-019</td><td>Плитка песочная</td><td>86</td></tr>
      <tr><td>BR-204</td><td>Профиль латунный</td><td>23</td></tr>
      <tr><td>BR-205</td><td>Профиль стальной</td><td>64</td></tr>
      <tr><td>CL-091</td><td>Клей минеральный</td><td>8</td></tr>
    </tbody>
  </table>
</div>`,
      css: `.tstripe{width:100%;max-width:390px;border:1px solid #1D1B17;background:#FBF7EF;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.tstripe__cap{display:flex;justify-content:space-between;align-items:baseline;padding:10px 12px;border-bottom:1px solid #1D1B17}
.tstripe__cap span{font-size:11.5px;font-weight:500}
.tstripe__cap b{font-family:'IBM Plex Mono',monospace;font-size:7px;font-weight:400;letter-spacing:.08em;text-transform:uppercase;color:#BC5233}
.tstripe table{width:100%;border-collapse:collapse;font-size:10.5px}
.tstripe th{
  padding:6px 10px;
  text-align:left;
  font-family:'IBM Plex Mono',monospace;
  font-size:6.5px;
  font-weight:400;
  letter-spacing:.1em;
  text-transform:uppercase;
  color:#A1988A;
  border-bottom:1px solid #D9CDB9;
}
.tstripe th:last-child,.tstripe td:last-child{text-align:right}
.tstripe td{padding:8px 10px;border-left:2px solid transparent}
.tstripe tbody tr:nth-child(odd) td{background:#F6EFE3}
.tstripe tbody tr:hover td{border-left-color:#BC5233}
.tstripe td:first-child{font-family:'IBM Plex Mono',monospace;font-size:8.5px;color:#756E61}
.tstripe td:last-child{font-family:'IBM Plex Mono',monospace;font-size:9px}
.tstripe tbody tr:last-child td:last-child{color:#BC5233}`
    },

    {
      id: 'table-compact',
      name: 'Dense Matrix',
      cat: 'tables',
      tags: ['compact', 'matrix', 'dense'],
      desc: 'Плотная таблица с числами в ячейках и цветовой градацией. Подходит для отчётов и матриц.',
      added: '2026-10-30',
      pop: 64,
      height: 330,
      fit: 'fill',
      notes: ['Числа по центру', 'Три уровня интенсивности', 'Без лишних подписей'],
      html: `<table class="tmatrix">
  <thead>
    <tr><th>Показатель</th><th>Пн</th><th>Вт</th><th>Ср</th><th>Чт</th><th>Пт</th></tr>
  </thead>
  <tbody>
    <tr><th>Сборка</th><td>12</td><td class="l1">18</td><td class="l2">24</td><td class="l3">31</td><td class="l2">26</td></tr>
    <tr><th>Ошибки</th><td class="l0">0</td><td>1</td><td class="l1">3</td><td class="l1">2</td><td class="l2">6</td></tr>
    <tr><th>Ревью</th><td class="l1">4</td><td class="l1">5</td><td class="l2">7</td><td class="l3">9</td><td class="l2">8</td></tr>
    <tr><th>Релизы</th><td>0</td><td class="l1">1</td><td>0</td><td class="l2">2</td><td>0</td></tr>
  </tbody>
</table>`,
      css: `.tmatrix{
  width:100%;
  max-width:380px;
  border-collapse:collapse;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
  font-size:10px;
}
.tmatrix th{
  padding:8px 9px;
  border:1px solid #D9CDB9;
  font-family:'IBM Plex Mono',monospace;
  font-size:7px;
  font-weight:400;
  letter-spacing:.06em;
  text-transform:uppercase;
  color:#756E61;
  background:#EDE4D4;
  text-align:center;
}
.tmatrix tbody th{
  text-align:left;
  background:#EDE4D4;
  color:#1D1B17;
  text-transform:none;
  font-size:9px;
  letter-spacing:0;
  white-space:nowrap;
}
.tmatrix td{
  padding:9px;
  text-align:center;
  border:1px solid #D9CDB9;
  font-family:'IBM Plex Mono',monospace;
  font-size:9.5px;
}
.tmatrix td.l0{color:#A1988A}
.tmatrix td.l1{background:#F3E9DA}
.tmatrix td.l2{background:#EAD9C1}
.tmatrix td.l3{background:#DCC3A3;font-weight:500}
.tmatrix tbody tr:hover th{background:#1D1B17;color:#F4EEE4}`
    },

    {
      id: 'table-compare',
      name: 'Compare Matrix',
      cat: 'tables',
      tags: ['comparison', 'features', 'pricing'],
      desc: 'Сравнение двух тарифов по возможностям. Нативные символы заменены на геометрические метки.',
      added: '2026-11-04',
      pop: 68,
      height: 330,
      fit: 'fill',
      notes: ['Метки CSS вместо иконок', 'Выделенная колонка', 'Строки с пояснениями'],
      html: `<table class="tcompare">
  <thead>
    <tr><th>Возможность</th><th>База</th><th class="hi">Студия</th></tr>
  </thead>
  <tbody>
    <tr><td>Каталог компонентов</td><td><i class="yes"></i></td><td class="hi"><i class="yes"></i></td></tr>
    <tr><td>Экспорт ZIP</td><td><i class="yes"></i></td><td class="hi"><i class="yes"></i></td></tr>
    <tr><td>Собственные токены</td><td><i class="no"></i></td><td class="hi"><i class="yes"></i></td></tr>
    <tr><td>Командная коллекция</td><td><i class="no"></i></td><td class="hi"><i class="yes"></i></td></tr>
    <tr><td>Приоритетная поддержка</td><td><i class="no"></i></td><td class="hi"><i class="no"></i></td></tr>
  </tbody>
</table>`,
      css: `.tcompare{
  width:100%;
  max-width:360px;
  border-collapse:collapse;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
  font-size:10.5px;
}
.tcompare th{
  padding:9px 11px;
  text-align:left;
  font-family:'IBM Plex Mono',monospace;
  font-size:7px;
  font-weight:400;
  letter-spacing:.08em;
  text-transform:uppercase;
  color:#756E61;
  border-bottom:1px solid #1D1B17;
}
.tcompare th:nth-child(n+2){text-align:center;width:60px}
.tcompare th.hi{background:#1D1B17;color:#F4EEE4}
.tcompare td{padding:9px 11px;border-bottom:1px solid #EDE4D4}
.tcompare td:nth-child(n+2){text-align:center}
.tcompare td.hi{background:#EDE4D4}
.tcompare tr:last-child td{border-bottom:0}
.tcompare i{display:inline-block;position:relative;width:12px;height:12px}
.tcompare i.yes::after{
  content:"";
  position:absolute;
  left:3px;top:0;
  width:5px;height:9px;
  border:solid #1D1B17;
  border-width:0 1.5px 1.5px 0;
  transform:rotate(45deg);
}
.tcompare i.no::before{
  content:"";
  position:absolute;
  left:0;top:5.5px;
  width:12px;height:1px;
  background:#A1988A;
}`
    },

    {
      id: 'table-status',
      name: 'Status Table',
      cat: 'tables',
      tags: ['status', 'pills', 'team'],
      desc: 'Таблица задач с плашками статусов, исполнителями и дедлайнами. Строка с просрочкой получает акцент.',
      added: '2026-11-02',
      pop: 74,
      height: 330,
      fit: 'fill',
      notes: ['Плашки статусов', 'Акцент на просрочке', 'Компактные инициалы'],
      html: `<table class="tstatus">
  <thead><tr><th>Задача</th><th>Статус</th><th>Кто</th><th>Срок</th></tr></thead>
  <tbody>
    <tr><td>Проверить сетку каталога</td><td><i class="pill pill--go">в работе</i></td><td><b>АК</b></td><td>18.11</td></tr>
    <tr><td>Собрать токены тени</td><td><i class="pill pill--wait">на ревью</i></td><td><b>МП</b></td><td>20.11</td></tr>
    <tr class="is-late"><td>Обновить документацию</td><td><i class="pill pill--late">просрочено</i></td><td><b>СО</b></td><td>12.11</td></tr>
    <tr><td>Экспорт исходников</td><td><i class="pill pill--done">готово</i></td><td><b>АК</b></td><td>16.11</td></tr>
  </tbody>
</table>`,
      css: `.tstatus{
  width:100%;
  max-width:390px;
  border-collapse:collapse;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
  font-size:10px;
}
.tstatus th{
  padding:7px 9px;
  text-align:left;
  background:#EDE4D4;
  border-bottom:1px solid #1D1B17;
  font-family:'IBM Plex Mono',monospace;
  font-size:6.5px;
  font-weight:400;
  letter-spacing:.08em;
  text-transform:uppercase;
  color:#756E61;
}
.tstatus td{padding:9px;border-bottom:1px solid #EDE4D4}
.tstatus tr:last-child td{border-bottom:0}
.tstatus tbody tr:hover td{background:#F7F0E4}
.tstatus .is-late td{background:#FBF1ED}
.tstatus .is-late td:first-child{border-left:2px solid #BC5233}
.tstatus td:nth-child(3) b{
  display:grid;
  place-items:center;
  width:22px;height:22px;
  border:1px solid #1D1B17;
  font-family:'IBM Plex Mono',monospace;
  font-size:6.5px;
  font-weight:400;
}
.tstatus td:last-child{font-family:'IBM Plex Mono',monospace;font-size:8.5px;color:#756E61;white-space:nowrap}
.pill{
  font-style:normal;
  font-family:'IBM Plex Mono',monospace;
  font-size:6.5px;
  letter-spacing:.06em;
  text-transform:uppercase;
  padding:2px 5px;
  border:1px solid currentColor;
  white-space:nowrap;
}
.pill--go{color:#1D1B17}
.pill--wait{color:#B07A2E}
.pill--late{color:#BC5233;background:#FBF1ED}
.pill--done{color:#5C6748}`
    },

    {
      id: 'table-finance',
      name: 'Finance Ledger',
      cat: 'tables',
      tags: ['finance', 'numbers', 'totals'],
      desc: 'Финансовая таблица с выровненными цифрами, отрицательными значениями и итоговой строкой.',
      added: '2026-10-27',
      pop: 67,
      height: 320,
      fit: 'fill',
      notes: ['tabular-nums выравнивает цифры', 'Минус в терракоте', 'Итог жирным и линейкой'],
      html: `<table class="tfin">
  <thead>
    <tr><th>Статья</th><th>План</th><th>Факт</th><th>Δ</th></tr>
  </thead>
  <tbody>
    <tr><td>Разработка</td><td>420 000</td><td>398 400</td><td class="neg">−21 600</td></tr>
    <tr><td>Дизайн</td><td>180 000</td><td>182 000</td><td>+2 000</td></tr>
    <tr><td>Инфраструктура</td><td>64 000</td><td>58 800</td><td class="neg">−5 200</td></tr>
    <tr><td>Маркетинг</td><td>90 000</td><td>104 000</td><td>+14 000</td></tr>
  </tbody>
  <tfoot>
    <tr><td>Итого</td><td>754 000</td><td>743 200</td><td class="neg">−10 800</td></tr>
  </tfoot>
</table>`,
      css: `.tfin{
  width:100%;
  max-width:380px;
  border-collapse:collapse;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
  font-size:10.5px;
}
.tfin th{
  padding:8px 10px;
  text-align:right;
  font-family:'IBM Plex Mono',monospace;
  font-size:6.5px;
  font-weight:400;
  letter-spacing:.08em;
  text-transform:uppercase;
  color:#A1988A;
  border-bottom:1px solid #C7B9A2;
}
.tfin th:first-child,.tfin td:first-child{text-align:left}
.tfin td{
  padding:9px 10px;
  text-align:right;
  font-family:'IBM Plex Mono',monospace;
  font-size:9px;
  font-variant-numeric:tabular-nums;
  border-bottom:1px solid #EDE4D4;
}
.tfin td:first-child{font-family:'IBM Plex Sans',sans-serif;font-size:10px}
.tfin .neg{color:#BC5233}
.tfin tbody tr:hover td{background:#F7F0E4}
.tfin tfoot td{
  border-top:1px solid #1D1B17;
  border-bottom:0;
  padding-top:10px;
  padding-bottom:10px;
  font-weight:600;
  background:#EDE4D4;
}
.tfin tfoot td:first-child{font-family:'IBM Plex Mono',monospace;font-size:8px;text-transform:uppercase;letter-spacing:.08em}`
    },

    {
      id: 'table-sticky',
      name: 'Sticky Header',
      cat: 'tables',
      tags: ['sticky', 'scroll', 'long'],
      desc: 'Длинная таблица в прокручиваемой области: заголовок остаётся сверху, строки уходят под него.',
      added: '2026-11-07',
      pop: 65,
      height: 330,
      fit: 'fill',
      notes: ['position: sticky на thead', 'Тень появляется при прокрутке', 'Внутренний скролл с подсказкой'],
      html: `<div class="tstick">
  <div class="tstick__head">
    <span>Журнал изменений</span>
    <i>прокрутите ↓</i>
  </div>
  <div class="tstick__scroll">
    <table>
      <thead><tr><th>Дата</th><th>Автор</th><th>Действие</th></tr></thead>
      <tbody>
        <tr><td>18.11</td><td>АК</td><td>Добавлен Ink Switch</td></tr>
        <tr><td>17.11</td><td>МП</td><td>Card Deck: правки</td></tr>
        <tr><td>16.11</td><td>АК</td><td>Новая категория</td></tr>
        <tr><td>15.11</td><td>СО</td><td>Scramble Text</td></tr>
        <tr><td>14.11</td><td>МП</td><td>Токены обновлены</td></tr>
        <tr><td>13.11</td><td>АК</td><td>KPI Strip</td></tr>
        <tr><td>12.11</td><td>ДЛ</td><td>Floating Geometry</td></tr>
        <tr><td>11.11</td><td>СО</td><td>Copy Command</td></tr>
      </tbody>
    </table>
  </div>
</div>`,
      css: `.tstick{width:100%;max-width:380px;border:1px solid #1D1B17;background:#FBF7EF;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.tstick__head{display:flex;justify-content:space-between;align-items:baseline;padding:10px 12px;border-bottom:1px solid #1D1B17}
.tstick__head span{font-size:12px;font-weight:500}
.tstick__head i{font-style:normal;font-family:'IBM Plex Mono',monospace;font-size:7px;letter-spacing:.08em;text-transform:uppercase;color:#BC5233}
.tstick__scroll{max-height:190px;overflow-y:auto;scrollbar-width:thin;scrollbar-color:#C7B9A2 transparent}
.tstick table{width:100%;border-collapse:collapse;font-size:10px}
.tstick thead th{
  position:sticky;
  top:0;
  z-index:1;
  background:#EDE4D4;
  padding:7px 10px;
  text-align:left;
  font-family:'IBM Plex Mono',monospace;
  font-size:6.5px;
  font-weight:400;
  letter-spacing:.1em;
  text-transform:uppercase;
  color:#756E61;
  border-bottom:1px solid #1D1B17;
}
.tstick td{padding:8px 10px;border-bottom:1px solid #EDE4D4}
.tstick td:first-child{font-family:'IBM Plex Mono',monospace;font-size:8.5px;color:#756E61}
.tstick tbody tr:hover td{background:#F7F0E4}`
    },

    {
      id: 'table-leaderboard',
      name: 'Leaderboard',
      cat: 'tables',
      tags: ['rank', 'bars', 'gamification'],
      desc: 'Рейтинг авторов с полосами активности. Полоса показывает долю от лидера, а не абсолютное число.',
      added: '2026-10-24',
      pop: 62,
      height: 330,
      fit: 'fill',
      notes: ['Полосы шириной в процентах', 'Первое место инвертировано', 'Значения моноширинные'],
      html: `<div class="trank">
  <div class="trank__head"><b>Авторы месяца</b><span>по публикациям</span></div>
  <ol>
    <li><span class="trank__no">1</span><div><b>Анна Ковалёва</b><i style="width:100%"></i></div><em>24</em></li>
    <li><span class="trank__no">2</span><div><b>Максим Петров</b><i style="width:78%"></i></div><em>19</em></li>
    <li><span class="trank__no">3</span><div><b>Софья Орлова</b><i style="width:54%"></i></div><em>13</em></li>
    <li><span class="trank__no">4</span><div><b>Дарья Лебедева</b><i style="width:33%"></i></div><em>8</em></li>
  </ol>
</div>`,
      css: `.trank{width:100%;max-width:380px;border:1px solid #1D1B17;background:#FBF7EF;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.trank__head{display:flex;justify-content:space-between;align-items:baseline;padding:11px 12px;border-bottom:1px solid #1D1B17}
.trank__head b{font-size:12.5px;font-weight:600}
.trank__head span{font-family:'IBM Plex Mono',monospace;font-size:7px;letter-spacing:.08em;text-transform:uppercase;color:#A1988A}
.trank ol{padding:4px 0}
.trank li{display:flex;align-items:center;gap:10px;padding:9px 12px;border-bottom:1px solid #EDE4D4}
.trank li:last-child{border-bottom:0}
.trank li:first-child{background:#1D1B17;color:#F4EEE4}
.trank__no{
  width:16px;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  color:#A1988A;
  flex:none;
}
.trank li:first-child .trank__no{color:#D89A4C}
.trank li > div{flex:1;min-width:0}
.trank b{display:block;font-size:10.5px;font-weight:500;margin-bottom:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.trank i{display:block;height:3px;background:#D9CDB9;position:relative;max-width:100%}
.trank i::after{content:"";position:absolute;inset:0;background:inherit}
.trank li > div i{background:#E3D7C2}
.trank li:not(:first-child) > div i{box-shadow:inset 0 0 0 100px #BC5233}
.trank li:first-child > div i{background:#D89A4C}
.trank em{
  font-style:normal;
  font-family:'IBM Plex Mono',monospace;
  font-size:10px;
  width:24px;
  text-align:right;
  color:#756E61;
  flex:none;
}
.trank li:first-child em{color:#F4EEE4}`
    },

    {
      id: 'table-expand',
      name: 'Expandable Rows',
      cat: 'tables',
      tags: ['expand', 'details', 'js'],
      desc: 'Таблица заказов с раскрывающимися строками. Клик по строке показывает состав заказа.',
      added: '2026-11-10',
      pop: 77,
      height: 340,
      fit: 'fill',
      notes: ['Скрытая детализация под строкой', 'Плюс меняется на минус', 'Раскрыта только одна строка'],
      html: `<table class="texp">
  <thead><tr><th>Заказ</th><th>Сумма</th><th></th></tr></thead>
  <tbody>
    <tr class="texp__row" data-row>
      <td><b>#4821</b><span>Мастерская «Клин»</span></td>
      <td class="texp__sum">12 400 ₽</td>
      <td class="texp__toggle">+</td>
    </tr>
    <tr class="texp__detail"><td colspan="3"><div>2 × Стул «Сетка» — 9 800 ₽<br>1 × Доставка — 2 600 ₽</div></td></tr>
    <tr class="texp__row" data-row>
      <td><b>#4820</b><span>Студия Орлов</span></td>
      <td class="texp__sum">8 900 ₽</td>
      <td class="texp__toggle">+</td>
    </tr>
    <tr class="texp__detail"><td colspan="3"><div>1 × Стол «Плита» — 8 900 ₽</div></td></tr>
    <tr class="texp__row" data-row>
      <td><b>#4819</b><span>ИП Соколова</span></td>
      <td class="texp__sum">24 100 ₽</td>
      <td class="texp__toggle">+</td>
    </tr>
    <tr class="texp__detail"><td colspan="3"><div>3 × Светильник — 21 500 ₽<br>1 × Монтаж — 2 600 ₽</div></td></tr>
  </tbody>
</table>`,
      css: `.texp{
  width:100%;
  max-width:390px;
  border-collapse:collapse;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
  font-size:10px;
}
.texp th{
  padding:7px 11px;
  text-align:left;
  background:#EDE4D4;
  border-bottom:1px solid #1D1B17;
  font-family:'IBM Plex Mono',monospace;
  font-size:6.5px;
  font-weight:400;
  letter-spacing:.1em;
  text-transform:uppercase;
  color:#756E61;
}
.texp th:last-child{width:24px}
.texp td{padding:9px 11px}
.texp__row{cursor:pointer}
.texp__row:hover td{background:#F7F0E4}
.texp__row td:first-child b{
  display:block;
  font-family:'IBM Plex Mono',monospace;
  font-size:9px;
  font-weight:500;
}
.texp__row td:first-child span{display:block;font-size:8.5px;color:#A1988A;margin-top:1px}
.texp__sum{font-family:'IBM Plex Mono',monospace;font-size:9px;text-align:right;white-space:nowrap}
.texp__toggle{
  font-family:'IBM Plex Mono',monospace;
  font-size:12px;
  color:#A1988A;
  text-align:center;
  width:24px;
}
.texp__row.is-open .texp__toggle{color:#BC5233}
.texp__detail{display:none}
.texp__detail.is-open{display:table-row}
.texp__detail td{
  background:#EDE4D4;
  border-bottom:1px solid #C7B9A2;
  padding:0;
}
.texp__detail div{
  padding:9px 11px;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  line-height:1.7;
  color:#756E61;
  border-left:2px solid #BC5233;
}`,
      js: `const rows = Array.from(root.querySelectorAll('.texp__row'));
rows.forEach((row) => {
  row.addEventListener('click', () => {
    const detail = row.nextElementSibling;
    const wasOpen = row.classList.contains('is-open');
    rows.forEach((r) => {
      r.classList.remove('is-open');
      r.querySelector('.texp__toggle').textContent = '+';
      r.nextElementSibling.classList.remove('is-open');
    });
    if (!wasOpen) {
      row.classList.add('is-open');
      row.querySelector('.texp__toggle').textContent = '−';
      detail.classList.add('is-open');
    }
  });
});`
    }

  ]);
})();
