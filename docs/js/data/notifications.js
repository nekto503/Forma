/* ============================================================
   Notifications — 9 компонентов
   ============================================================ */
(function () {
  FORMA.addComponents([

    {
      id: 'notif-stack',
      name: 'Toast Stack',
      cat: 'notifications',
      tags: ['toast', 'stack', 'js'],
      desc: 'Стопка уведомлений в углу с полосой времени жизни. Новые появляются сверху, старые уходят сами.',
      added: '2026-11-15',
      pop: 92,
      height: 310,
      notes: ['Полоса жизни через scaleX', 'Три типа сообщений', 'Каждый тост закрывается отдельно'],
      html: `<div class="tstack">
  <button class="tstack__add" type="button">Показать уведомление +</button>
  <div class="tstack__zone" aria-live="polite"></div>
</div>`,
      css: `.tstack{
  position:relative;
  width:300px;
  height:210px;
  border:1px solid #C7B9A2;
  background:#EDE4D4;
  font-family:'IBM Plex Sans',sans-serif;
  overflow:hidden;
}
.tstack__add{
  position:absolute;
  left:50%;top:50%;
  transform:translate(-50%,-50%);
  padding:9px 14px;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  font-family:'IBM Plex Mono',monospace;
  font-size:8.5px;
  letter-spacing:.08em;
  text-transform:uppercase;
  cursor:pointer;
  white-space:nowrap;
  z-index:1;
}
.tstack__add:hover{background:#1D1B17;color:#F4EEE4}
.tstack__zone{
  position:absolute;
  left:10px;right:10px;top:10px;
  display:flex;
  flex-direction:column;
  gap:5px;
  z-index:2;
  pointer-events:none;
}
.tstack__toast{
  position:relative;
  display:flex;
  gap:8px;
  align-items:flex-start;
  padding:9px 10px 10px;
  background:#FBF7EF;
  border:1px solid #1D1B17;
  box-shadow:3px 3px 0 rgba(29,27,23,.14);
  pointer-events:auto;
  animation:ts-in .3s cubic-bezier(.16,1,.3,1) both;
  overflow:hidden;
}
.tstack__dot{
  width:5px;height:5px;
  background:#5C6748;
  margin-top:5px;
  flex:none;
}
.tstack__toast.is-warn .tstack__dot{background:#D89A4C}
.tstack__toast.is-err .tstack__dot{background:#BC5233}
.tstack__body{flex:1;min-width:0}
.tstack__body b{display:block;font-size:11px;font-weight:600;letter-spacing:-.01em}
.tstack__body span{display:block;font-family:'IBM Plex Mono',monospace;font-size:8px;color:#756E61;margin-top:1px}
.tstack__close{
  border:0;background:none;
  color:#A1988A;
  font-size:10px;
  cursor:pointer;
  padding:0 1px;
  line-height:1;
}
.tstack__close:hover{color:#BC5233}
.tstack__time{
  position:absolute;
  left:0;bottom:0;
  height:2px;
  width:100%;
  background:#BC5233;
  transform-origin:left;
  animation:ts-life 4s linear forwards;
}
.tstack__toast.is-warn .tstack__time{background:#D89A4C}
@keyframes ts-in{from{opacity:0;transform:translateY(-8px)}}
@keyframes ts-life{to{transform:scaleX(0)}}`,
      js: `const zone = root.querySelector('.tstack__zone');
const add = root.querySelector('.tstack__add');
const types = [
  ['Компонент скопирован', 'в буфер обмена', 'ok'],
  ['Черновик сохранён', 'только что', 'warn'],
  ['Нужна проверка', '3 замечания в коде', 'err']
];
let count = 0;

function push(transient) {
  const t = types[count % types.length];
  count++;
  const node = document.createElement('div');
  node.className = 'tstack__toast' + (t[2] !== 'ok' ? ' is-' + t[2] : '');
  node.innerHTML =
    '<span class="tstack__dot"></span>' +
    '<div class="tstack__body"><b>' + t[0] + '</b><span>' + t[1] + '</span></div>' +
    '<button class="tstack__close" aria-label="Закрыть">✕</button>' +
    (transient ? '<span class="tstack__time"></span>' : '');
  zone.prepend(node);
  const kill = () => {
    node.style.transition = 'opacity .2s ease';
    node.style.opacity = '0';
    setTimeout(() => node.remove(), 220);
  };
  node.querySelector('.tstack__close').addEventListener('click', kill);
  if (transient) setTimeout(kill, 4000);
  if (zone.children.length > 3) zone.lastElementChild.remove();
}
add.addEventListener('click', () => push(true));
push(false);
push(false);`
    },

    {
      id: 'notif-banner',
      name: 'Dismissible Banner',
      cat: 'notifications',
      tags: ['banner', 'dismiss', 'announcement'],
      desc: 'Полоса объявления с меткой, текстом и действием. Закрывается, оставляя ссылку «вернуть».',
      added: '2026-11-12',
      pop: 76,
      height: 230,
      notes: ['Состояние возврата', 'Акцентная левая граница', 'Кнопка действия — ссылка'],
      html: `<div class="nbanner">
  <div class="nbanner__bar">
    <span class="nbanner__flag">New</span>
    <p>В библиотеке появилось 12 компонентов для панелей управления.</p>
    <a href="#">Смотреть →</a>
    <button type="button" aria-label="Закрыть" data-nb-close>✕</button>
  </div>
  <div class="nbanner__preview">контент страницы</div>
  <button class="nbanner__restore" type="button" data-nb-restore hidden>Вернуть объявление</button>
</div>`,
      css: `.nbanner{width:310px;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.nbanner__bar{
  display:flex;
  align-items:center;
  gap:9px;
  padding:11px 12px;
  background:#EDE4D4;
  border:1px solid #1D1B17;
  border-left:3px solid #BC5233;
  transition:opacity .2s ease, transform .25s ease;
}
.nbanner__bar.is-out{opacity:0;transform:translateY(-6px)}
.nbanner__flag{
  font-family:'IBM Plex Mono',monospace;
  font-size:7.5px;
  letter-spacing:.1em;
  text-transform:uppercase;
  background:#BC5233;
  color:#FBF7EF;
  padding:2px 5px;
  flex:none;
}
.nbanner__bar p{font-size:10.5px;line-height:1.35;flex:1}
.nbanner__bar a{
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.06em;
  white-space:nowrap;
  border-bottom:1px solid #1D1B17;
}
.nbanner__bar a:hover{color:#BC5233;border-color:#BC5233}
.nbanner__bar button{
  border:0;background:none;
  color:#756E61;
  font-size:10px;
  cursor:pointer;
  padding:2px;
  flex:none;
}
.nbanner__bar button:hover{color:#BC5233}
.nbanner__preview{
  margin-top:8px;
  height:90px;
  border:1px dashed #C7B9A2;
  display:grid;
  place-items:center;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.12em;
  text-transform:uppercase;
  color:#A1988A;
  background:repeating-linear-gradient(45deg,#FBF7EF 0 8px,#F7F1E6 8px 16px);
}
.nbanner__restore{
  margin-top:8px;
  border:0;background:none;padding:0;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.08em;
  text-transform:uppercase;
  color:#756E61;
  border-bottom:1px solid #C7B9A2;
  cursor:pointer;
}
.nbanner__restore:hover{color:#BC5233}`,
      js: `const bar = root.querySelector('.nbanner__bar');
const restore = root.querySelector('[data-nb-restore]');
root.querySelector('[data-nb-close]').addEventListener('click', () => {
  bar.classList.add('is-out');
  setTimeout(() => { bar.hidden = true; restore.hidden = false; }, 220);
});
restore.addEventListener('click', () => {
  restore.hidden = true;
  bar.hidden = false;
  bar.classList.remove('is-out');
});`
    },

    {
      id: 'notif-inline',
      name: 'Inline Notices',
      cat: 'notifications',
      tags: ['alert', 'inline', 'variants'],
      desc: 'Три встроенных уведомления: успех, предупреждение и ошибка. Одинаковая структура, разный акцент.',
      added: '2026-11-06',
      pop: 70,
      height: 300,
      notes: ['Общая структура с data-tone', 'Цвет только в метке и полосе', 'Закрытие по клику на крестик'],
      html: `<div class="inl">
  <div class="inl__row" data-tone="ok">
    <span class="inl__mark"></span>
    <div><b>Сохранено</b><p>Версия 1.4 отправлена в каталог.</p></div>
    <button type="button" aria-label="Закрыть">✕</button>
  </div>
  <div class="inl__row" data-tone="warn">
    <span class="inl__mark"></span>
    <div><b>Проверьте контраст</b><p>Текст на акцентном фоне ниже 4.5:1.</p></div>
    <button type="button" aria-label="Закрыть">✕</button>
  </div>
  <div class="inl__row" data-tone="err">
    <span class="inl__mark"></span>
    <div><b>Не удалось собрать</b><p>Ошибка в строке 42 файла tokens.css.</p></div>
    <button type="button" aria-label="Закрыть">✕</button>
  </div>
</div>`,
      css: `.inl{width:300px;display:grid;gap:5px;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.inl__row{
  display:flex;
  gap:9px;
  padding:10px;
  background:#FBF7EF;
  border:1px solid #D9CDB9;
  border-left:3px solid #5C6748;
  transition:opacity .2s ease, transform .2s ease;
}
.inl__row[data-tone="warn"]{border-left-color:#D89A4C}
.inl__row[data-tone="err"]{border-left-color:#BC5233;background:#FBF3EF}
.inl__mark{
  width:8px;height:8px;
  background:#5C6748;
  flex:none;
  margin-top:4px;
  transform:rotate(45deg);
}
.inl__row[data-tone="warn"] .inl__mark{background:#D89A4C;transform:rotate(0)}
.inl__row[data-tone="err"] .inl__mark{background:#BC5233;border-radius:50%}
.inl__row > div{flex:1;min-width:0}
.inl__row b{display:block;font-size:11px;font-weight:600}
.inl__row p{font-size:10px;line-height:1.4;color:#756E61;margin-top:2px}
.inl__row button{
  border:0;background:none;
  color:#A1988A;
  font-size:9px;
  cursor:pointer;
  padding:0;
  align-self:flex-start;
}
.inl__row button:hover{color:#BC5233}
.inl__row.is-gone{opacity:0;transform:translateX(8px)}`,
      js: `root.querySelectorAll('.inl__row button').forEach((btn) => {
  btn.addEventListener('click', () => {
    const row = btn.closest('.inl__row');
    row.classList.add('is-gone');
    setTimeout(() => row.remove(), 220);
  });
});`
    },

    {
      id: 'notif-snackbar',
      name: 'Snackbar Undo',
      cat: 'notifications',
      tags: ['snackbar', 'undo', 'action'],
      desc: 'Нижняя плашка о действии с отменой и таймером. Отмена действительно возвращает удалённый элемент.',
      added: '2026-11-09',
      pop: 83,
      height: 260,
      notes: ['Таймер 5 секунд', 'Отмена возвращает строку', 'Кнопка снова запускает сценарий'],
      html: `<div class="snack">
  <div class="snack__list">
    <div class="snack__item" data-snack-item><i></i>Компонент «Sweep Fill»</div>
    <button class="snack__del" type="button" data-snack-del>Удалить</button>
  </div>
  <div class="snack__bar" data-snack-bar>
    <span>Компонент удалён</span>
    <button type="button" data-snack-undo>Отменить</button>
    <i class="snack__timer"></i>
  </div>
</div>`,
      css: `.snack{width:300px;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.snack__list{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:10px;
  padding:12px;
  border:1px solid #C7B9A2;
  background:#FBF7EF;
  min-height:52px;
}
.snack__item{
  font-size:11px;
  display:flex;
  align-items:center;
  gap:8px;
  transition:opacity .25s ease;
}
.snack__item i{
  width:9px;height:9px;
  background:#BC5233;
}
.snack__item.is-gone{opacity:.25;text-decoration:line-through}
.snack__del{
  border:0;
  background:none;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.08em;
  text-transform:uppercase;
  color:#BC5233;
  cursor:pointer;
  flex:none;
}
.snack__del:hover{text-decoration:underline}
.snack__bar{
  position:relative;
  display:flex;
  align-items:center;
  justify-content:space-between;
  margin-top:8px;
  background:#1D1B17;
  color:#F4EEE4;
  padding:11px 12px;
  transform:translateY(6px);
  opacity:0;
  pointer-events:none;
  transition:opacity .25s ease, transform .25s ease;
  overflow:hidden;
}
.snack__bar.is-on{opacity:1;transform:none;pointer-events:auto}
.snack__bar span{font-size:11px}
.snack__bar button{
  border:1px solid #756E61;
  background:none;
  color:#F4EEE4;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.08em;
  text-transform:uppercase;
  padding:4px 8px;
  cursor:pointer;
}
.snack__bar button:hover{background:#F4EEE4;color:#1D1B17}
.snack__timer{
  position:absolute;
  left:0;bottom:0;
  height:2px;
  width:100%;
  background:#D89A4C;
  transform-origin:left;
}
.snack__bar.is-on .snack__timer{animation:snack-life 5s linear forwards}
@keyframes snack-life{to{transform:scaleX(0)}}`,
      js: `const bar = root.querySelector('[data-snack-bar]');
const item = root.querySelector('[data-snack-item]');
const del = root.querySelector('[data-snack-del]');
const undo = root.querySelector('[data-snack-undo]');

function remove() {
  item.classList.add('is-gone');
  bar.classList.remove('is-on');
  void bar.offsetWidth;
  bar.classList.add('is-on');
  clearTimeout(remove.timer);
  remove.timer = setTimeout(reset, 5000);
}
function reset() {
  item.classList.remove('is-gone');
  bar.classList.remove('is-on');
}
del.addEventListener('click', remove);
undo.addEventListener('click', () => {
  clearTimeout(remove.timer);
  reset();
});`
    },

    {
      id: 'notif-badges',
      name: 'Badge Set',
      cat: 'notifications',
      tags: ['badge', 'count', 'status'],
      desc: 'Набор счётчиков и статусных точек: цифра, точка, галочка и предупреждение. Нажмите, чтобы увеличить счётчик.',
      added: '2026-11-03',
      pop: 67,
      height: 220,
      notes: ['Позиционирование в углу', 'Число капсулой', 'Клик добавляет уведомление'],
      html: `<div class="badges">
  <button class="badges__item" type="button" data-count>
    <span class="badges__ico"></span>
    <b class="badges__num">3</b>
    <small>Сообщения</small>
  </button>
  <button class="badges__item" type="button" data-count>
    <span class="badges__ico badges__ico--sq"></span>
    <b class="badges__num">12</b>
    <small>Задачи</small>
  </button>
  <button class="badges__item" type="button">
    <span class="badges__ico"></span>
    <i class="badges__dot"></i>
    <small>Статус</small>
  </button>
  <button class="badges__item" type="button">
    <span class="badges__ico badges__ico--sq"></span>
    <i class="badges__check">✓</i>
    <small>Готово</small>
  </button>
</div>`,
      css: `.badges{display:flex;gap:18px;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.badges__item{
  position:relative;
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:8px;
  border:0;
  background:none;
  cursor:pointer;
  padding:0;
}
.badges__ico{
  width:42px;height:42px;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  position:relative;
  transition:background .2s ease;
}
.badges__ico::after{
  content:"";
  position:absolute;
  left:12px;top:12px;
  width:16px;height:16px;
  border:1px solid #1D1B17;
}
.badges__ico--sq::after{background:#1D1B17;border:0}
.badges__item:hover .badges__ico{background:#EDE4D4}
.badges__num{
  position:absolute;
  top:-7px;right:-7px;
  min-width:18px;
  height:16px;
  padding:0 4px;
  display:grid;
  place-items:center;
  background:#BC5233;
  color:#FBF7EF;
  font-family:'IBM Plex Mono',monospace;
  font-size:8.5px;
  font-weight:500;
  line-height:1;
}
.badges__dot{
  position:absolute;
  top:1px;right:2px;
  width:8px;height:8px;
  background:#D89A4C;
  border:1px solid #F4EEE4;
}
.badges__check{
  position:absolute;
  top:-6px;right:-6px;
  width:16px;height:16px;
  display:grid;
  place-items:center;
  background:#5C6748;
  color:#FBF7EF;
  font-style:normal;
  font-size:8px;
}
.badges__item small{
  font-family:'IBM Plex Mono',monospace;
  font-size:7.5px;
  letter-spacing:.08em;
  text-transform:uppercase;
  color:#756E61;
}`,
      js: `root.querySelectorAll('[data-count]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const num = btn.querySelector('.badges__num');
    num.textContent = Number(num.textContent) + 1;
    num.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.35)' }, { transform: 'scale(1)' }],
      { duration: 260, easing: 'ease-out' }
    );
  });
});`
    },

    {
      id: 'notif-list',
      name: 'Unread Feed',
      cat: 'notifications',
      tags: ['feed', 'unread', 'list'],
      desc: 'Лента уведомлений с точками непрочитанного. Клик по строке отмечает её прочитанной и уменьшает счётчик.',
      added: '2026-11-10',
      pop: 78,
      height: 300,
      notes: ['Счётчик пересчитывается', 'Непрочитанные жирнее', 'Кнопка «прочитать всё»'],
      html: `<div class="nfeed">
  <div class="nfeed__head">
    <b>Уведомления</b>
    <span data-nfeed-count>3 новых</span>
  </div>
  <ul class="nfeed__list">
    <li class="is-unread"><i></i><div><b>Новая версия компонента</b><span>Sweep Fill · 2 часа назад</span></div></li>
    <li class="is-unread"><i></i><div><b>Ответ в обсуждении</b><span>Тема «Ритм сетки» · 5 часов назад</span></div></li>
    <li class="is-unread"><i></i><div><b>Еженедельная сводка</b><span>12 компонентов · вчера</span></div></li>
    <li><i></i><div><b>Публикация одобрена</b><span>После проверки · 2 дня назад</span></div></li>
  </ul>
  <button class="nfeed__all" type="button">Отметить всё прочитанным</button>
</div>`,
      css: `.nfeed{width:300px;border:1px solid #1D1B17;background:#FBF7EF;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.nfeed__head{
  display:flex;
  justify-content:space-between;
  align-items:baseline;
  padding:12px 13px;
  border-bottom:1px solid #1D1B17;
}
.nfeed__head b{font-size:13px;font-weight:600}
.nfeed__head span{font-family:'IBM Plex Mono',monospace;font-size:8px;letter-spacing:.06em;color:#BC5233}
.nfeed__list{max-height:190px;overflow-y:auto}
.nfeed__list li{
  display:flex;
  gap:9px;
  padding:10px 13px;
  border-bottom:1px solid #E3D7C2;
  cursor:pointer;
  transition:background .2s ease;
}
.nfeed__list li:hover{background:#EDE4D4}
.nfeed__list i{
  width:5px;height:5px;
  margin-top:5px;
  flex:none;
  border-radius:50%;
  background:transparent;
  border:1px solid #C7B9A2;
}
.nfeed__list li.is-unread i{background:#BC5233;border-color:#BC5233}
.nfeed__list b{display:block;font-size:11px;font-weight:400;color:#756E61;line-height:1.35}
.nfeed__list li.is-unread b{font-weight:600;color:#1D1B17}
.nfeed__list span{display:block;font-family:'IBM Plex Mono',monospace;font-size:7.5px;letter-spacing:.04em;color:#A1988A;margin-top:2px}
.nfeed__all{
  width:100%;
  padding:9px;
  border:0;
  border-top:1px solid #1D1B17;
  background:#EDE4D4;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.08em;
  text-transform:uppercase;
  cursor:pointer;
}
.nfeed__all:hover{background:#1D1B17;color:#F4EEE4}`,
      js: `const list = root.querySelector('.nfeed__list');
const count = root.querySelector('[data-nfeed-count]');

function sync() {
  const n = list.querySelectorAll('.is-unread').length;
  count.textContent = n === 0 ? 'всё прочитано' : n + ' ' + (n === 1 ? 'новое' : 'новых');
}
list.addEventListener('click', (e) => {
  const li = e.target.closest('li');
  if (li) { li.classList.remove('is-unread'); sync(); }
});
root.querySelector('.nfeed__all').addEventListener('click', () => {
  list.querySelectorAll('li').forEach((li) => li.classList.remove('is-unread'));
  sync();
});`
    },

    {
      id: 'notif-push',
      name: 'Push Preview',
      cat: 'notifications',
      tags: ['push', 'mobile', 'card'],
      desc: 'Карточка пуш-уведомления с геометрической иконкой, временем и двумя действиями. Нажатие на «Позже» скрывает её.',
      added: '2026-11-07',
      pop: 73,
      height: 250,
      notes: ['Верхняя строка «сейчас»', 'Действия снизу', 'Мягкая тень вместо рамки'],
      html: `<div class="push">
  <div class="push__top"><span>Сейчас</span><b>FORMA</b></div>
  <div class="push__body">
    <span class="push__icon"></span>
    <div>
      <b>Новая подборка недели</b>
      <p>9 компонентов для таблиц и дашбордов — без зависимостей.</p>
    </div>
  </div>
  <div class="push__actions">
    <button type="button" data-push-later>Позже</button>
    <button type="button" data-push-open>Открыть</button>
  </div>
</div>`,
      css: `.push{
  width:280px;
  background:#FBF7EF;
  border:1px solid #D9CDB9;
  box-shadow:0 16px 30px -24px rgba(29,27,23,.8);
  padding:12px;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
  transition:opacity .25s ease, transform .25s ease;
}
.push.is-gone{opacity:0;transform:translateY(-6px)}
.push__top{
  display:flex;
  justify-content:space-between;
  font-family:'IBM Plex Mono',monospace;
  font-size:7.5px;
  letter-spacing:.1em;
  text-transform:uppercase;
  color:#A1988A;
  margin-bottom:9px;
}
.push__top b{color:#BC5233;font-weight:500}
.push__body{display:flex;gap:9px}
.push__icon{
  width:30px;height:30px;
  background:#1D1B17;
  flex:none;
  position:relative;
}
.push__icon::after{
  content:"";
  position:absolute;
  inset:9px;
  background:#D89A4C;
}
.push__body b{display:block;font-size:11.5px;font-weight:600;line-height:1.3}
.push__body p{font-size:10px;line-height:1.4;color:#756E61;margin-top:2px}
.push__actions{display:flex;gap:5px;margin-top:11px}
.push__actions button{
  flex:1;
  padding:7px;
  font-family:'IBM Plex Mono',monospace;
  font-size:7.5px;
  letter-spacing:.08em;
  text-transform:uppercase;
  cursor:pointer;
  border:1px solid #C7B9A2;
  background:none;
}
.push__actions button:last-child{border-color:#1D1B17;background:#1D1B17;color:#F4EEE4}
.push__actions button:hover{border-color:#BC5233}`,
      js: `const push = root.querySelector('.push');
root.querySelector('[data-push-later]').addEventListener('click', () => {
  push.classList.add('is-gone');
  setTimeout(() => push.classList.remove('is-gone'), 1600);
});
root.querySelector('[data-push-open]').addEventListener('click', () => {
  push.classList.add('is-gone');
  setTimeout(() => push.classList.remove('is-gone'), 1600);
});`
    },

    {
      id: 'notif-status',
      name: 'Status Pills',
      cat: 'notifications',
      tags: ['status', 'pill', 'states'],
      desc: 'Статусы разной степени готовности: черновик, на проверке, опубликовано, отклонено. Клик меняет статус.',
      added: '2026-10-29',
      pop: 61,
      height: 210,
      notes: ['Четыре состояния в одном месте', 'Цвет только в точке и тексте', 'Циклическое переключение'],
      html: `<div class="spills">
  <button class="spill" type="button" data-state="draft"><i></i>Черновик</button>
  <button class="spill" type="button" data-state="review"><i></i>На проверке</button>
  <button class="spill" type="button" data-state="live"><i></i>Опубликовано</button>
  <button class="spill" type="button" data-state="rejected"><i></i>Отклонено</button>
</div>`,
      css: `.spills{display:grid;gap:6px;width:200px;font-family:'IBM Plex Sans',sans-serif}
.spill{
  display:flex;
  align-items:center;
  gap:8px;
  padding:8px 11px;
  border:1px solid #C7B9A2;
  background:#FBF7EF;
  color:#47433B;
  font-size:11px;
  text-align:left;
  cursor:pointer;
  transition:border-color .2s ease, background .2s ease;
}
.spill i{
  width:6px;height:6px;
  background:#A1988A;
  flex:none;
}
.spill[data-state="review"] i{background:#D89A4C;border-radius:50%}
.spill[data-state="live"] i{background:#5C6748;border-radius:50%;box-shadow:0 0 0 2px rgba(92,103,72,.16)}
.spill[data-state="rejected"] i{background:#BC5233;transform:rotate(45deg)}
.spill[data-state="live"]{border-color:#5C6748;color:#3F4734}
.spill[data-state="rejected"]{border-color:#BC5233;color:#9A3F25}
.spill[data-state="review"]{border-color:#D89A4C}
.spill:hover{background:#EDE4D4}`,
      js: `const states = ['draft', 'review', 'live', 'rejected'];
const names = { draft: 'Черновик', review: 'На проверке', live: 'Опубликовано', rejected: 'Отклонено' };
root.querySelectorAll('.spill').forEach((pill) => {
  pill.addEventListener('click', () => {
    const i = (states.indexOf(pill.dataset.state) + 1) % states.length;
    pill.dataset.state = states[i];
    pill.lastChild.textContent = names[states[i]];
  });
});`
    },

    {
      id: 'notif-inbox',
      name: 'Inbox Popover',
      cat: 'notifications',
      tags: ['inbox', 'popover', 'count'],
      desc: 'Кнопка со счётчиком раскрывает поповер с последними событиями. Счётчик обнуляется после прочтения.',
      added: '2026-11-14',
      pop: 84,
      height: 300,
      notes: ['Поповер с якорем', 'Счётчик на кнопке', 'Пункт «показать все»'],
      html: `<div class="inbox">
  <button class="inbox__btn" type="button" aria-expanded="false">
    <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 6h14v10H3z" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="m3 7 7 5 7-5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>
    <b data-inbox-count>2</b>
  </button>
  <div class="inbox__panel">
    <div class="inbox__head"><span>Входящие</span><button type="button" data-inbox-close>✕</button></div>
    <a href="#"><i></i><div><b>Комментарий к карточке</b><span>1 мин назад</span></div></a>
    <a href="#"><i></i><div><b>Запрос на доступ</b><span>20 мин назад</span></div></a>
    <a href="#"><div><b>Дайджест за неделю</b><span>вчера</span></div></a>
    <button class="inbox__all" type="button">Все уведомления →</button>
  </div>
</div>`,
      css: `.inbox{position:relative;width:260px;font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.inbox__btn{
  position:relative;
  width:46px;height:46px;
  display:grid;
  place-items:center;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  cursor:pointer;
}
.inbox__btn svg{width:18px;height:18px}
.inbox__btn:hover{background:#EDE4D4}
.inbox__btn b{
  position:absolute;
  top:-6px;right:-6px;
  min-width:17px;height:16px;
  display:grid;place-items:center;
  background:#BC5233;
  color:#FBF7EF;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  font-weight:500;
}
.inbox__btn b[hidden]{display:none}
.inbox__panel{
  position:absolute;
  left:0;top:calc(100% + 6px);
  width:270px;
  background:#FBF7EF;
  border:1px solid #1D1B17;
  box-shadow:6px 6px 0 rgba(29,27,23,.14);
  z-index:5;
  opacity:0;
  visibility:hidden;
  transform:translateY(-6px);
  transition:opacity .2s ease, transform .25s ease, visibility .2s;
}
.inbox.is-open .inbox__panel{opacity:1;visibility:visible;transform:none}
.inbox__head{
  display:flex;
  justify-content:space-between;
  align-items:center;
  padding:10px 12px;
  border-bottom:1px solid #1D1B17;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.12em;
  text-transform:uppercase;
  color:#756E61;
}
.inbox__head button{border:0;background:none;color:#756E61;cursor:pointer;font-size:9px;padding:0}
.inbox__panel a{
  display:flex;
  gap:8px;
  padding:10px 12px;
  border-bottom:1px solid #E3D7C2;
  text-decoration:none;
  color:#1D1B17;
}
.inbox__panel a:hover{background:#EDE4D4}
.inbox__panel a i{
  width:5px;height:5px;
  background:#BC5233;
  margin-top:5px;
  flex:none;
}
.inbox__panel b{display:block;font-size:11px;font-weight:500}
.inbox__panel span{display:block;font-family:'IBM Plex Mono',monospace;font-size:7.5px;color:#A1988A;margin-top:2px}
.inbox__all{
  width:100%;
  padding:9px;
  border:0;
  background:none;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.08em;
  text-transform:uppercase;
  color:#BC5233;
  cursor:pointer;
  text-align:left;
}`,
      js: `const box = root.querySelector('.inbox');
const btn = root.querySelector('.inbox__btn');
const count = root.querySelector('[data-inbox-count]');

btn.addEventListener('click', () => {
  const open = box.classList.toggle('is-open');
  btn.setAttribute('aria-expanded', String(open));
  if (open) {
    count.hidden = true;
    root.querySelectorAll('.inbox__panel a i').forEach((i) => { i.style.background = 'transparent'; });
  }
});
root.querySelector('[data-inbox-close]').addEventListener('click', () => box.classList.remove('is-open'));
root.addEventListener('click', (e) => {
  if (box.classList.contains('is-open') && !e.composedPath().includes(box)) box.classList.remove('is-open');
});`
    }

  ]);
})();
