/* ============================================================
   Modals — 8 компонентов
   ============================================================ */
(function () {
  FORMA.addComponents([

    {
      id: 'modal-dialog',
      name: 'Center Dialog',
      cat: 'modals',
      tags: ['dialog', 'overlay', 'js'],
      desc: 'Центральный диалог с затемнением, заголовком и двумя действиями. Закрывается по фону, крестику и Escape.',
      added: '2026-11-14',
      pop: 91,
      height: 300,
      notes: ['Оверлей перекрывает только демо-область', 'Три способа закрытия', 'Анимация масштаба и прозрачности'],
      html: `<div class="mdlg">
  <button class="mdlg__open" type="button">Открыть диалог</button>
  <div class="mdlg__overlay" aria-hidden="true">
    <div class="mdlg__panel" role="dialog" aria-modal="true" aria-labelledby="mdlgTitle">
      <div class="mdlg__head">
        <span>FORMA / DIALOG</span>
        <button type="button" data-close aria-label="Закрыть">✕</button>
      </div>
      <h3 id="mdlgTitle">Опубликовать компонент?</h3>
      <p>Он появится в каталоге сразу и будет доступен всем без регистрации.</p>
      <div class="mdlg__actions">
        <button type="button" class="mdlg__ghost" data-close>Отмена</button>
        <button type="button" class="mdlg__primary" data-close>Публиковать →</button>
      </div>
    </div>
  </div>
</div>`,
      css: `.mdlg{font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.mdlg__open{
  padding:12px 22px;
  border:1px solid #1D1B17;
  background:#1D1B17;
  color:#F4EEE4;
  font-family:'IBM Plex Mono',monospace;
  font-size:9.5px;
  letter-spacing:.12em;
  text-transform:uppercase;
  cursor:pointer;
}
.mdlg__open:hover{background:#BC5233;border-color:#BC5233}
.mdlg__overlay{
  position:absolute;
  inset:0;
  background:rgba(29,27,23,.42);
  display:grid;
  place-items:center;
  padding:16px;
  opacity:0;
  visibility:hidden;
  transition:opacity .25s ease, visibility .25s;
  z-index:10;
}
.mdlg.is-open .mdlg__overlay{opacity:1;visibility:visible}
.mdlg__panel{
  width:min(340px,100%);
  background:#FBF7EF;
  border:1px solid #1D1B17;
  padding:16px 18px 18px;
  transform:translateY(10px) scale(.98);
  transition:transform .35s cubic-bezier(.16,1,.3,1);
  box-shadow:8px 8px 0 rgba(29,27,23,.18);
}
.mdlg.is-open .mdlg__panel{transform:none}
.mdlg__head{
  display:flex;
  justify-content:space-between;
  align-items:center;
  padding-bottom:9px;
  border-bottom:1px solid #D9CDB9;
  margin-bottom:12px;
}
.mdlg__head span{
  font-family:'IBM Plex Mono',monospace;
  font-size:7.5px;
  letter-spacing:.14em;
  color:#A1988A;
}
.mdlg__head button{
  border:0;background:none;
  color:#756E61;
  font-size:12px;
  cursor:pointer;
  line-height:1;
  padding:2px;
}
.mdlg__head button:hover{color:#BC5233}
.mdlg__panel h3{font-size:21px;font-weight:700;letter-spacing:-.03em;line-height:1.15}
.mdlg__panel p{font-size:12px;line-height:1.55;color:#756E61;margin-top:7px}
.mdlg__actions{display:flex;gap:6px;margin-top:16px}
.mdlg__actions button{
  flex:1;
  padding:10px;
  font-family:'IBM Plex Mono',monospace;
  font-size:8.5px;
  letter-spacing:.1em;
  text-transform:uppercase;
  cursor:pointer;
  transition:background .2s ease, color .2s ease;
}
.mdlg__ghost{border:1px solid #C7B9A2;background:transparent;color:#47433B}
.mdlg__ghost:hover{border-color:#1D1B17}
.mdlg__primary{border:1px solid #1D1B17;background:#1D1B17;color:#F4EEE4}
.mdlg__primary:hover{background:#BC5233;border-color:#BC5233}`,
      js: `const box = root.querySelector('.mdlg');
const overlay = root.querySelector('.mdlg__overlay');
const open = root.querySelector('.mdlg__open');

function setOpen(state) {
  box.classList.toggle('is-open', state);
  overlay.setAttribute('aria-hidden', String(!state));
}
open.addEventListener('click', () => setOpen(true));
root.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => setOpen(false)));
overlay.addEventListener('click', (e) => { if (e.target === overlay) setOpen(false); });
root.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });`
    },

    {
      id: 'modal-sheet',
      name: 'Bottom Sheet',
      cat: 'modals',
      tags: ['sheet', 'mobile', 'slide'],
      desc: 'Нижняя шторка с ручкой и списком действий. Выезжает снизу и закрывается в обратном направлении.',
      added: '2026-11-11',
      pop: 83,
      height: 320,
      notes: ['Ручка как визуальный индикатор', 'Панель прижата к низу', 'Пункт «Отмена» выделен'],
      html: `<div class="msheet">
  <button class="msheet__open" type="button">Показать действия</button>
  <div class="msheet__overlay" aria-hidden="true">
    <div class="msheet__panel" role="dialog" aria-modal="true" aria-label="Действия">
      <span class="msheet__grip" aria-hidden="true"></span>
      <div class="msheet__head"><b>Действия с проектом</b><small>3 варианта</small></div>
      <button type="button">Дублировать</button>
      <button type="button">Скачать архив</button>
      <button type="button" class="is-danger">Удалить безвозвратно</button>
      <button type="button" class="is-cancel" data-close>Отмена</button>
    </div>
  </div>
</div>`,
      css: `.msheet{font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.msheet__open{
  padding:12px 22px;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  font-family:'IBM Plex Mono',monospace;
  font-size:9.5px;
  letter-spacing:.12em;
  text-transform:uppercase;
  cursor:pointer;
}
.msheet__open:hover{background:#EDE4D4}
.msheet__overlay{
  position:absolute;
  inset:0;
  background:rgba(29,27,23,.35);
  display:flex;
  align-items:flex-end;
  opacity:0;
  visibility:hidden;
  transition:opacity .25s ease, visibility .25s;
  z-index:10;
}
.msheet.is-open .msheet__overlay{opacity:1;visibility:visible}
.msheet__panel{
  width:100%;
  background:#FBF7EF;
  border-top:1px solid #1D1B17;
  padding:10px 14px 14px;
  transform:translateY(100%);
  transition:transform .4s cubic-bezier(.16,1,.3,1);
  display:flex;
  flex-direction:column;
}
.msheet.is-open .msheet__panel{transform:none}
.msheet__grip{
  width:36px;height:3px;
  background:#C7B9A2;
  margin:0 auto 12px;
}
.msheet__head{
  display:flex;
  justify-content:space-between;
  padding-bottom:10px;
  border-bottom:1px solid #D9CDB9;
  margin-bottom:6px;
}
.msheet__head b{font-size:13px;font-weight:600}
.msheet__head small{font-family:'IBM Plex Mono',monospace;font-size:8px;color:#A1988A}
.msheet__panel > button{
  padding:11px 2px;
  border:0;
  border-bottom:1px solid #E3D7C2;
  background:none;
  text-align:left;
  font-size:12.5px;
  color:#1D1B17;
  cursor:pointer;
}
.msheet__panel > button:hover{color:#BC5233;padding-left:6px}
.msheet__panel > button.is-danger{color:#BC5233}
.msheet__panel > button.is-cancel{
  border:1px solid #C7B9A2;
  text-align:center;
  margin-top:10px;
  padding:9px;
  font-family:'IBM Plex Mono',monospace;
  font-size:9px;
  letter-spacing:.1em;
  text-transform:uppercase;
}`,
      js: `const box = root.querySelector('.msheet');
const overlay = root.querySelector('.msheet__overlay');
function setOpen(state) {
  box.classList.toggle('is-open', state);
  overlay.setAttribute('aria-hidden', String(!state));
}
root.querySelector('.msheet__open').addEventListener('click', () => setOpen(true));
root.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => setOpen(false)));
overlay.addEventListener('click', (e) => { if (e.target === overlay) setOpen(false); });
root.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });`
    },

    {
      id: 'modal-drawer',
      name: 'Side Drawer',
      cat: 'modals',
      tags: ['drawer', 'side', 'navigation'],
      desc: 'Панель, выезжающая справа: заголовок, список разделов и подвал. Подходит для настроек и фильтров.',
      added: '2026-11-08',
      pop: 79,
      height: 320,
      notes: ['Ширина 260px', 'Пункты с номерами', 'Закрытие по фону'],
      html: `<div class="mdraw">
  <button class="mdraw__open" type="button">Фильтры →</button>
  <div class="mdraw__overlay" aria-hidden="true">
    <aside class="mdraw__panel" role="dialog" aria-modal="true" aria-label="Фильтры">
      <div class="mdraw__head">
        <b>Фильтры</b>
        <button type="button" data-close aria-label="Закрыть">✕</button>
      </div>
      <div class="mdraw__body">
        <span class="mdraw__label">Категория</span>
        <label><input type="checkbox" checked><span>Кнопки</span><i>12</i></label>
        <label><input type="checkbox" checked><span>Карточки</span><i>11</i></label>
        <label><input type="checkbox"><span>Формы</span><i>12</i></label>
        <label><input type="checkbox"><span>Таблицы</span><i>8</i></label>
      </div>
      <div class="mdraw__foot">
        <button type="button" class="ghost" data-close>Сбросить</button>
        <button type="button" class="solid" data-close>Показать 23</button>
      </div>
    </aside>
  </div>
</div>`,
      css: `.mdraw{font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.mdraw__open{
  padding:11px 20px;
  border:1px solid #1D1B17;
  background:#EDE4D4;
  font-family:'IBM Plex Mono',monospace;
  font-size:9.5px;
  letter-spacing:.12em;
  text-transform:uppercase;
  cursor:pointer;
}
.mdraw__open:hover{background:#1D1B17;color:#F4EEE4}
.mdraw__overlay{
  position:absolute;
  inset:0;
  background:rgba(29,27,23,.35);
  opacity:0;
  visibility:hidden;
  transition:opacity .25s ease, visibility .25s;
  z-index:10;
}
.mdraw.is-open .mdraw__overlay{opacity:1;visibility:visible}
.mdraw__panel{
  position:absolute;
  top:0;right:0;bottom:0;
  width:min(260px,86%);
  background:#FBF7EF;
  border-left:1px solid #1D1B17;
  transform:translateX(100%);
  transition:transform .4s cubic-bezier(.16,1,.3,1);
  display:flex;
  flex-direction:column;
}
.mdraw.is-open .mdraw__panel{transform:none}
.mdraw__head{
  display:flex;
  justify-content:space-between;
  align-items:center;
  padding:13px 14px;
  border-bottom:1px solid #1D1B17;
}
.mdraw__head b{font-family:'Archivo',sans-serif;font-size:16px;font-weight:700;letter-spacing:-.02em}
.mdraw__head button{border:0;background:none;font-size:12px;color:#756E61;cursor:pointer}
.mdraw__body{padding:14px;flex:1}
.mdraw__label{
  display:block;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.12em;
  text-transform:uppercase;
  color:#A1988A;
  margin-bottom:8px;
}
.mdraw__body label{
  display:flex;
  align-items:center;
  gap:9px;
  padding:8px 0;
  border-bottom:1px solid #E3D7C2;
  cursor:pointer;
  font-size:12.5px;
}
.mdraw__body input{
  appearance:none;
  -webkit-appearance:none;
  width:14px;height:14px;
  border:1px solid #1D1B17;
  margin:0;
  cursor:pointer;
  position:relative;
}
.mdraw__body input:checked{background:#1D1B17}
.mdraw__body input:checked::after{
  content:"";
  position:absolute;
  left:4px;top:1px;
  width:4px;height:7px;
  border:solid #FBF7EF;
  border-width:0 1.5px 1.5px 0;
  transform:rotate(45deg);
}
.mdraw__body i{
  margin-left:auto;
  font-style:normal;
  font-family:'IBM Plex Mono',monospace;
  font-size:8.5px;
  color:#A1988A;
}
.mdraw__foot{
  display:flex;
  gap:6px;
  padding:12px;
  border-top:1px solid #D9CDB9;
}
.mdraw__foot button{
  flex:1;
  padding:9px;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.08em;
  text-transform:uppercase;
  cursor:pointer;
}
.mdraw__foot .ghost{border:1px solid #C7B9A2;background:none}
.mdraw__foot .solid{border:1px solid #1D1B17;background:#1D1B17;color:#F4EEE4}`,
      js: `const box = root.querySelector('.mdraw');
const overlay = root.querySelector('.mdraw__overlay');
function setOpen(state) {
  box.classList.toggle('is-open', state);
  overlay.setAttribute('aria-hidden', String(!state));
}
root.querySelector('.mdraw__open').addEventListener('click', () => setOpen(true));
root.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => setOpen(false)));
overlay.addEventListener('click', (e) => { if (e.target === overlay) setOpen(false); });
root.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });`
    },

    {
      id: 'modal-confirm',
      name: 'Danger Confirm',
      cat: 'modals',
      tags: ['confirm', 'destructive', 'dialog'],
      desc: 'Диалог подтверждения удаления: номер объекта, предупреждение и две кнопки с разным весом.',
      added: '2026-11-05',
      pop: 80,
      height: 300,
      notes: ['Акцентная полоса сверху', 'Второстепенное действие слева', 'Необратимое — терракотой'],
      html: `<div class="mconf">
  <button class="mconf__open" type="button">Удалить компонент</button>
  <div class="mconf__overlay" aria-hidden="true">
    <div class="mconf__panel" role="alertdialog" aria-modal="true" aria-labelledby="mcTitle">
      <div class="mconf__bar"></div>
      <span class="mconf__code">ID / btn-scramble</span>
      <h3 id="mcTitle">Удалить без возможности восстановления?</h3>
      <p>Компонент исчезнет из каталога и из вашей коллекции. Исходный код останется в архивах за прошлые месяцы.</p>
      <div class="mconf__actions">
        <button type="button" class="mconf__keep" data-close>Оставить</button>
        <button type="button" class="mconf__del" data-close>Удалить</button>
      </div>
    </div>
  </div>
</div>`,
      css: `.mconf{font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.mconf__open{
  padding:11px 20px;
  border:1px solid #BC5233;
  background:transparent;
  color:#BC5233;
  font-family:'IBM Plex Mono',monospace;
  font-size:9px;
  letter-spacing:.12em;
  text-transform:uppercase;
  cursor:pointer;
}
.mconf__open:hover{background:#BC5233;color:#FBF7EF}
.mconf__overlay{
  position:absolute;
  inset:0;
  background:rgba(29,27,23,.45);
  display:grid;
  place-items:center;
  padding:16px;
  opacity:0;
  visibility:hidden;
  transition:opacity .25s ease, visibility .25s;
  z-index:10;
}
.mconf.is-open .mconf__overlay{opacity:1;visibility:visible}
.mconf__panel{
  width:min(330px,100%);
  background:#FBF7EF;
  border:1px solid #1D1B17;
  padding:0 18px 16px;
  transform:translateY(8px);
  transition:transform .3s cubic-bezier(.16,1,.3,1);
  box-shadow:8px 8px 0 rgba(29,27,23,.18);
}
.mconf.is-open .mconf__panel{transform:none}
.mconf__bar{height:4px;background:#BC5233;margin:0 -18px 14px}
.mconf__code{
  font-family:'IBM Plex Mono',monospace;
  font-size:7.5px;
  letter-spacing:.1em;
  color:#A1988A;
}
.mconf h3{font-size:19px;font-weight:700;letter-spacing:-.03em;line-height:1.2;margin-top:6px}
.mconf p{font-size:11.5px;line-height:1.5;color:#756E61;margin-top:7px}
.mconf__actions{display:flex;gap:6px;margin-top:16px}
.mconf__actions button{
  flex:1;
  padding:10px;
  font-family:'IBM Plex Mono',monospace;
  font-size:8.5px;
  letter-spacing:.08em;
  text-transform:uppercase;
  cursor:pointer;
}
.mconf__keep{border:1px solid #C7B9A2;background:none}
.mconf__keeep:hover{border-color:#1D1B17}
.mconf__del{border:1px solid #9A3F25;background:#9A3F25;color:#FBF7EF}
.mconf__del:hover{background:#BC5233;border-color:#BC5233}`,
      js: `const box = root.querySelector('.mconf');
const overlay = root.querySelector('.mconf__overlay');
function setOpen(state) {
  box.classList.toggle('is-open', state);
  overlay.setAttribute('aria-hidden', String(!state));
}
root.querySelector('.mconf__open').addEventListener('click', () => setOpen(true));
root.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => setOpen(false)));
overlay.addEventListener('click', (e) => { if (e.target === overlay) setOpen(false); });
root.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });`
    },

    {
      id: 'modal-alert',
      name: 'Status Alert',
      cat: 'modals',
      tags: ['alert', 'status', 'dialog'],
      desc: 'Диалог статуса с геометрической иконкой и одной кнопкой. Может быть успешным или предупреждающим.',
      added: '2026-10-31',
      pop: 72,
      height: 300,
      notes: ['Иконка из чистого CSS', 'Три тона: успех, внимание, ошибка', 'Кнопка меняется вместе с тоном'],
      html: `<div class="malert">
  <div class="malert__tabs">
    <button type="button" class="is-active" data-tone="ok">успех</button>
    <button type="button" data-tone="warn">внимание</button>
    <button type="button" data-tone="err">ошибка</button>
  </div>
  <div class="malert__overlay" aria-hidden="true">
    <div class="malert__panel" role="alertdialog" aria-modal="true">
      <span class="malert__ico"></span>
      <h3 data-malert-title>Изменения сохранены</h3>
      <p data-malert-text>Новая версия компонента уже доступна в каталоге.</p>
      <button type="button" data-close>Понятно</button>
    </div>
  </div>
</div>`,
      css: `.malert{font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.malert__tabs{display:flex;gap:4px;margin-bottom:12px}
.malert__tabs button{
  padding:6px 10px;
  border:1px solid #C7B9A2;
  background:none;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.08em;
  text-transform:uppercase;
  color:#756E61;
  cursor:pointer;
}
.malert__tabs button.is-active{background:#1D1B17;color:#F4EEE4;border-color:#1D1B17}
.malert__overlay{
  position:absolute;
  inset:0;
  background:rgba(29,27,23,.42);
  display:grid;
  place-items:center;
  padding:16px;
  opacity:0;
  visibility:hidden;
  transition:opacity .25s ease, visibility .25s;
  z-index:10;
}
.malert.is-open .malert__overlay{opacity:1;visibility:visible}
.malert__panel{
  width:min(280px,100%);
  background:#FBF7EF;
  border:1px solid #1D1B17;
  padding:18px;
  text-align:left;
  transform:scale(.97);
  transition:transform .3s cubic-bezier(.16,1,.3,1);
}
.malert.is-open .malert__panel{transform:none}
.malert__ico{
  display:block;
  width:34px;height:34px;
  background:#5C6748;
  position:relative;
  margin-bottom:12px;
}
.malert__ico::after{
  content:"";
  position:absolute;
  left:11px;top:7px;
  width:8px;height:14px;
  border:solid #FBF7EF;
  border-width:0 2px 2px 0;
  transform:rotate(45deg);
}
.malert[data-tone="warn"] .malert__ico{background:#D89A4C}
.malert[data-tone="err"] .malert__ico{background:#BC5233}
.malert[data-tone="warn"] .malert__ico::after{
  border:0;
  left:15px;top:7px;
  width:2px;height:16px;
  background:#FBF7EF;
  transform:none;
  box-shadow:0 12px 0 -0.5px #FBF7EF;
}
.malert[data-tone="err"] .malert__ico::after{
  border:0;
  left:7px;top:15px;
  width:18px;height:2px;
  background:#FBF7EF;
  transform:rotate(45deg);
  box-shadow:none;
}
.malert[data-tone="err"] .malert__ico::before{
  content:"";
  position:absolute;
  left:7px;top:15px;
  width:18px;height:2px;
  background:#FBF7EF;
  transform:rotate(-45deg);
}
.malert h3{font-size:19px;font-weight:700;letter-spacing:-.02em;line-height:1.2}
.malert p{font-size:11.5px;line-height:1.5;color:#756E61;margin:6px 0 16px}
.malert__panel button{
  width:100%;
  padding:10px;
  border:1px solid #1D1B17;
  background:#1D1B17;
  color:#F4EEE4;
  font-family:'IBM Plex Mono',monospace;
  font-size:9px;
  letter-spacing:.1em;
  text-transform:uppercase;
  cursor:pointer;
}
.malert[data-tone="err"] .malert__panel button{background:#9A3F25;border-color:#9A3F25}`,
      js: `const box = root.querySelector('.malert');
const overlay = root.querySelector('.malert__overlay');
const title = root.querySelector('[data-malert-title]');
const text = root.querySelector('[data-malert-text]');
const tones = {
  ok: ['Изменения сохранены', 'Новая версия компонента уже доступна в каталоге.'],
  warn: ['Не хватает данных', 'Заполните описание и добавьте хотя бы один тег.'],
  err: ['Не удалось сохранить', 'Проверьте соединение и попробуйте ещё раз.']
};
function setOpen(state) {
  box.classList.toggle('is-open', state);
  overlay.setAttribute('aria-hidden', String(!state));
}
root.querySelectorAll('.malert__tabs button').forEach((btn) => {
  btn.addEventListener('click', () => {
    root.querySelectorAll('.malert__tabs button').forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    const tone = btn.dataset.tone;
    box.dataset.tone = tone;
    title.textContent = tones[tone][0];
    text.textContent = tones[tone][1];
    setOpen(true);
  });
});
root.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => setOpen(false)));
overlay.addEventListener('click', (e) => { if (e.target === overlay) setOpen(false); });
root.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
setOpen(true);`
    },

    {
      id: 'modal-steps',
      name: 'Two Step Dialog',
      cat: 'modals',
      tags: ['wizard', 'steps', 'form'],
      desc: 'Диалог из двух шагов: ввод адреса, затем подтверждение. Прогресс показан полоской, шаги реально переключаются.',
      added: '2026-11-13',
      pop: 75,
      height: 330,
      notes: ['Два экрана в одном диалоге', 'Валидация на первом шаге', 'Кнопка «Назад» сохраняет ввод'],
      html: `<div class="mstep">
  <button class="mstep__open" type="button">Получить доступ</button>
  <div class="mstep__overlay" aria-hidden="true">
    <div class="mstep__panel" role="dialog" aria-modal="true" aria-label="Получить доступ">
      <div class="mstep__progress"><i data-mstep-bar></i></div>
      <div class="mstep__page" data-mstep-page="1">
        <span class="mstep__kicker">Шаг 1 из 2</span>
        <h3>Куда прислать код?</h3>
        <input type="email" placeholder="name@studio.ru" data-mstep-mail>
        <p class="mstep__err" data-mstep-err></p>
        <div class="mstep__actions">
          <button type="button" class="ghost" data-close>Закрыть</button>
          <button type="button" class="solid" data-mstep-next>Далее →</button>
        </div>
      </div>
      <div class="mstep__page" data-mstep-page="2" hidden>
        <span class="mstep__kicker">Шаг 2 из 2</span>
        <h3>Проверьте адрес</h3>
        <p class="mstep__mail" data-mstep-show></p>
        <div class="mstep__actions">
          <button type="button" class="ghost" data-mstep-back>← Назад</button>
          <button type="button" class="solid" data-close>Отправить</button>
        </div>
      </div>
    </div>
  </div>
</div>`,
      css: `.mstep{font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.mstep__open{
  padding:12px 22px;
  border:1px solid #1D1B17;
  background:#BC5233;
  color:#FBF7EF;
  font-family:'IBM Plex Mono',monospace;
  font-size:9.5px;
  letter-spacing:.12em;
  text-transform:uppercase;
  cursor:pointer;
}
.mstep__open:hover{background:#9A3F25}
.mstep__overlay{
  position:absolute;
  inset:0;
  background:rgba(29,27,23,.42);
  display:grid;
  place-items:center;
  padding:16px;
  opacity:0;
  visibility:hidden;
  transition:opacity .25s ease, visibility .25s;
  z-index:10;
}
.mstep.is-open .mstep__overlay{opacity:1;visibility:visible}
.mstep__panel{
  width:min(320px,100%);
  background:#FBF7EF;
  border:1px solid #1D1B17;
  transform:translateY(8px);
  transition:transform .3s cubic-bezier(.16,1,.3,1);
}
.mstep.is-open .mstep__panel{transform:none}
.mstep__progress{height:3px;background:#E3D7C2}
.mstep__progress i{display:block;height:100%;width:50%;background:#BC5233;transition:width .35s ease}
.mstep__page{padding:16px 18px 18px}
.mstep__kicker{
  font-family:'IBM Plex Mono',monospace;
  font-size:7.5px;
  letter-spacing:.14em;
  text-transform:uppercase;
  color:#A1988A;
}
.mstep h3{font-size:20px;font-weight:700;letter-spacing:-.03em;margin:6px 0 12px}
.mstep input{
  width:100%;
  padding:11px 12px;
  border:1px solid #C7B9A2;
  background:#FFFDF8;
  font-size:13px;
  outline:none;
  transition:border-color .2s ease;
}
.mstep input:focus{border-color:#1D1B17}
.mstep input.is-error{border-color:#BC5233}
.mstep__err{
  min-height:14px;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  color:#BC5233;
  padding-top:4px;
}
.mstep__mail{
  font-family:'IBM Plex Mono',monospace;
  font-size:12px;
  padding:12px;
  background:#EDE4D4;
  border-left:2px solid #BC5233;
  margin-bottom:14px;
}
.mstep__actions{display:flex;gap:6px;margin-top:8px}
.mstep__actions button{
  flex:1;
  padding:10px;
  font-family:'IBM Plex Mono',monospace;
  font-size:8.5px;
  letter-spacing:.08em;
  text-transform:uppercase;
  cursor:pointer;
}
.mstep__actions .ghost{border:1px solid #C7B9A2;background:none}
.mstep__actions .solid{border:1px solid #1D1B17;background:#1D1B17;color:#F4EEE4}`,
      js: `const box = root.querySelector('.mstep');
const overlay = root.querySelector('.mstep__overlay');
const mail = root.querySelector('[data-mstep-mail]');
const err = root.querySelector('[data-mstep-err]');
const bar = root.querySelector('[data-mstep-bar]');
const pages = Array.from(root.querySelectorAll('[data-mstep-page]'));

function show(n) {
  pages.forEach((p) => { p.hidden = Number(p.dataset.mstepPage) !== n; });
  bar.style.width = n === 1 ? '50%' : '100%';
}
function setOpen(state) {
  box.classList.toggle('is-open', state);
  overlay.setAttribute('aria-hidden', String(!state));
  if (!state) show(1);
}
root.querySelector('.mstep__open').addEventListener('click', () => setOpen(true));
root.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => setOpen(false)));
root.querySelector('[data-mstep-next]').addEventListener('click', () => {
  const value = mail.value.trim();
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(value)) {
    mail.classList.add('is-error');
    err.textContent = 'Похоже, в адресе опечатка';
    return;
  }
  mail.classList.remove('is-error');
  err.textContent = '';
  root.querySelector('[data-mstep-show]').textContent = value;
  show(2);
});
root.querySelector('[data-mstep-back]').addEventListener('click', () => show(1));
overlay.addEventListener('click', (e) => { if (e.target === overlay) setOpen(false); });
root.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });`
    },

    {
      id: 'modal-lightbox',
      name: 'Lightbox Gallery',
      cat: 'modals',
      tags: ['gallery', 'viewer', 'slides'],
      desc: 'Просмотрщик с геометрическими «слайдами», стрелками и миниатюрами. Открывается на весь демо-блок.',
      added: '2026-11-09',
      pop: 81,
      height: 330,
      notes: ['Три слайда с разной геометрией', 'Счётчик и миниатюры', 'Стрелки и клавиши ← →'],
      html: `<div class="lbox">
  <button class="lbox__open" type="button">Смотреть серию</button>
  <div class="lbox__overlay" aria-hidden="true">
    <div class="lbox__panel" role="dialog" aria-modal="true" aria-label="Просмотр серии">
      <div class="lbox__top">
        <span>Серия / <b data-lbox-idx>01</b> из 03</span>
        <button type="button" data-close aria-label="Закрыть">✕</button>
      </div>
      <div class="lbox__stage">
        <div class="lbox__slide" style="--bg:#BC5233;--fg:#FBF7EF">
          <span class="lb-sq"></span><span class="lb-circ"></span><b>Форма 01</b>
        </div>
        <div class="lbox__slide" style="--bg:#1D1B17;--fg:#F4EEE4">
          <span class="lb-bar"></span><span class="lb-ring"></span><b>Форма 02</b>
        </div>
        <div class="lbox__slide" style="--bg:#D89A4C;--fg:#1D1B17">
          <span class="lb-dia"></span><span class="lb-line"></span><b>Форма 03</b>
        </div>
      </div>
      <div class="lbox__foot">
        <button type="button" data-lbox-prev aria-label="Назад">←</button>
        <div class="lbox__thumbs">
          <button type="button" class="is-active" data-goto="0"></button>
          <button type="button" data-goto="1"></button>
          <button type="button" data-goto="2"></button>
        </div>
        <button type="button" data-lbox-next aria-label="Вперёд">→</button>
      </div>
    </div>
  </div>
</div>`,
      css: `.lbox{font-family:'IBM Plex Sans',sans-serif;color:#1D1B17}
.lbox__open{
  padding:12px 22px;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  font-family:'IBM Plex Mono',monospace;
  font-size:9.5px;
  letter-spacing:.12em;
  text-transform:uppercase;
  cursor:pointer;
}
.lbox__open:hover{background:#EDE4D4}
.lbox__overlay{
  position:absolute;
  inset:0;
  background:rgba(29,27,23,.6);
  display:grid;
  place-items:center;
  padding:10px;
  opacity:0;
  visibility:hidden;
  transition:opacity .25s ease, visibility .25s;
  z-index:10;
}
.lbox.is-open .lbox__overlay{opacity:1;visibility:visible}
.lbox__panel{
  width:min(340px,100%);
  background:#FBF7EF;
  border:1px solid #1D1B17;
  transform:scale(.98);
  transition:transform .3s var(--ease,none);
}
.lbox.is-open .lbox__panel{transform:none}
.lbox__top{
  display:flex;
  justify-content:space-between;
  align-items:center;
  padding:8px 10px;
  border-bottom:1px solid #1D1B17;
  font-family:'IBM Plex Mono',monospace;
  font-size:7.5px;
  letter-spacing:.1em;
  text-transform:uppercase;
  color:#756E61;
}
.lbox__top b{color:#BC5233;font-weight:500}
.lbox__top button{border:0;background:none;font-size:11px;color:#756E61;cursor:pointer;padding:0}
.lbox__stage{position:relative;aspect-ratio:16/10;overflow:hidden;background:#E3D7C2}
.lbox__slide{
  position:absolute;
  inset:0;
  background:var(--bg);
  color:var(--fg);
  opacity:0;
  transition:opacity .35s ease;
  overflow:hidden;
}
.lbox__slide.is-active{opacity:1}
.lbox__slide b{
  position:absolute;
  left:14px;bottom:12px;
  font-family:'Archivo',sans-serif;
  font-size:21px;
  font-weight:800;
  letter-spacing:-.03em;
}
.lb-sq{position:absolute;width:74px;height:74px;border:1px solid var(--fg);left:20px;top:20px;opacity:.7}
.lb-circ{position:absolute;width:104px;height:104px;border-radius:50%;background:var(--fg);right:-20px;bottom:-30px;opacity:.18}
.lb-bar{position:absolute;width:8px;height:120%;background:#D89A4C;left:34%;top:-10%;transform:rotate(22deg)}
.lb-ring{position:absolute;width:110px;height:110px;border:1px solid #756E61;border-radius:50%;right:20px;top:20px}
.lb-dia{position:absolute;width:70px;height:70px;background:#1D1B17;transform:rotate(45deg);left:50%;top:50%;margin:-35px 0 0 -35px}
.lb-line{position:absolute;left:0;right:0;top:32%;height:1px;background:#1D1B17;opacity:.5}
.lbox__foot{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:10px;
  padding:8px 10px;
  border-top:1px solid #1D1B17;
}
.lbox__foot > button{
  width:28px;height:28px;
  border:1px solid #C7B9A2;
  background:none;
  cursor:pointer;
  font-size:12px;
}
.lbox__foot > button:hover{border-color:#1D1B17}
.lbox__thumbs{display:flex;gap:5px}
.lbox__thumbs button{
  width:26px;height:20px;
  border:1px solid #C7B9A2;
  background:#E3D7C2;
  cursor:pointer;
  padding:0;
}
.lbox__thumbs button:nth-child(2){background:#1D1B17}
.lbox__thumbs button:nth-child(3){background:#D89A4C}
.lbox__thumbs button.is-active{outline:1px solid #BC5233;outline-offset:2px}`,
      js: `const box = root.querySelector('.lbox');
const overlay = root.querySelector('.lbox__overlay');
const slides = Array.from(root.querySelectorAll('.lbox__slide'));
const thumbs = Array.from(root.querySelectorAll('[data-goto]'));
const idx = root.querySelector('[data-lbox-idx]');
let current = 0;

function paint(n) {
  current = (n + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle('is-active', i === current));
  thumbs.forEach((t, i) => t.classList.toggle('is-active', i === current));
  idx.textContent = String(current + 1).padStart(2, '0');
}
function setOpen(state) {
  box.classList.toggle('is-open', state);
  overlay.setAttribute('aria-hidden', String(!state));
}
root.querySelector('.lbox__open').addEventListener('click', () => { paint(0); setOpen(true); });
root.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => setOpen(false)));
root.querySelector('[data-lbox-prev]').addEventListener('click', () => paint(current - 1));
root.querySelector('[data-lbox-next]').addEventListener('click', () => paint(current + 1));
thumbs.forEach((t, i) => t.addEventListener('click', () => paint(i)));
root.addEventListener('keydown', (e) => {
  if (!box.classList.contains('is-open')) return;
  if (e.key === 'ArrowLeft') paint(current - 1);
  if (e.key === 'ArrowRight') paint(current + 1);
  if (e.key === 'Escape') setOpen(false);
});
paint(0);`
    },

    {
      id: 'modal-consent',
      name: 'Consent Bar',
      cat: 'modals',
      tags: ['cookie', 'consent', 'banner'],
      desc: 'Полоса согласия поверх контента с двумя кнопками и раскрывающимися настройками категорий.',
      added: '2026-10-27',
      pop: 64,
      height: 320,
      notes: ['Разворачиваемые настройки', 'Кнопки разного веса', 'Состояние принятия'],
      html: `<div class="cons">
  <div class="cons__preview"><span>Страница под полосой</span></div>
  <div class="cons__bar">
    <div class="cons__text">
      <b>Печенье, но не то</b>
      <p>Мы храним только настройки интерфейса. Никаких трекеров.</p>
    </div>
    <div class="cons__actions">
      <button type="button" class="cons__more" data-cons-more>Настроить</button>
      <button type="button" class="cons__ok" data-cons-ok>Принять</button>
    </div>
    <div class="cons__opts" data-cons-opts>
      <label><input type="checkbox" checked disabled><span>Необходимые</span><i>всегда</i></label>
      <label><input type="checkbox" checked><span>Тема и размер</span><i></i></label>
      <label><input type="checkbox"><span>Аналитика</span><i></i></label>
    </div>
  </div>
</div>`,
      css: `.cons{
  position:relative;
  width:310px;
  height:190px;
  border:1px solid #1D1B17;
  background:#FBF7EF;
  overflow:hidden;
  font-family:'IBM Plex Sans',sans-serif;
  color:#1D1B17;
}
.cons__preview{
  padding:14px;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.12em;
  text-transform:uppercase;
  color:#A1988A;
  background:
    repeating-linear-gradient(0deg,#EDE4D4 0 1px,transparent 1px 16px);
  height:100%;
}
.cons__bar{
  position:absolute;
  left:0;bottom:0;right:0;
  background:#1D1B17;
  color:#F4EEE4;
  padding:12px 14px;
  transition:transform .35s cubic-bezier(.16,1,.3,1);
}
.cons.is-hidden .cons__bar{transform:translateY(110%)}
.cons__text b{display:block;font-size:12px;font-weight:600;letter-spacing:-.01em}
.cons__text p{font-size:10px;color:#A1988A;margin-top:3px;line-height:1.4;max-width:26ch}
.cons__actions{display:flex;gap:6px;margin-top:10px}
.cons__actions button{
  padding:7px 12px;
  font-family:'IBM Plex Mono',monospace;
  font-size:8px;
  letter-spacing:.08em;
  text-transform:uppercase;
  cursor:pointer;
}
.cons__more{border:1px solid #756E61;background:none;color:#D9CDB9}
.cons__ok{border:1px solid #F4EEE4;background:#F4EEE4;color:#1D1B17}
.cons__ok:hover{background:#D89A4C;border-color:#D89A4C}
.cons__opts{
  display:grid;
  grid-template-rows:0fr;
  transition:grid-template-rows .35s ease;
}
.cons__opts > label{overflow:hidden}
.cons.is-opts .cons__opts{grid-template-rows:1fr;margin-top:10px;border-top:1px solid #47433B;padding-top:8px}
.cons__opts label{
  display:flex;
  align-items:center;
  gap:8px;
  padding:4px 0;
  font-size:10px;
  color:#D9CDB9;
}
.cons__opts input{
  appearance:none;
  -webkit-appearance:none;
  width:12px;height:12px;
  border:1px solid #756E61;
  margin:0;
  position:relative;
  cursor:pointer;
}
.cons__opts input:checked{background:#F4EEE4;border-color:#F4EEE4}
.cons__opts input:checked::after{
  content:"";
  position:absolute;
  left:3px;top:0px;
  width:3.5px;height:6px;
  border:solid #1D1B17;
  border-width:0 1.5px 1.5px 0;
  transform:rotate(45deg);
}
.cons__opts i{
  margin-left:auto;
  font-style:normal;
  font-family:'IBM Plex Mono',monospace;
  font-size:7px;
  letter-spacing:.08em;
  text-transform:uppercase;
  color:#756E61;
}`,
      js: `const bar = root.querySelector('.cons');
root.querySelector('[data-cons-more]').addEventListener('click', () => {
  bar.classList.toggle('is-opts');
});
root.querySelector('[data-cons-ok]').addEventListener('click', () => {
  bar.classList.add('is-hidden');
  setTimeout(() => bar.classList.remove('is-hidden', 'is-opts'), 2200);
});`
    }

  ]);
})();
