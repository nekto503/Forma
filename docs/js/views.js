/* ============================================================
   FORMA — views
   Разметка страниц. Данные компонентов не зависят от вида.
   ============================================================ */

window.FORMA_Views = (function () {
  'use strict';

  const esc = FORMA.escapeHtml;
  const CAT_ORDER = FORMA.categories.map((c) => c.id);

  const ICONS = {
    heart: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 17S2.5 12.4 2.5 7.3A4.1 4.1 0 0 1 10 4.9a4.1 4.1 0 0 1 7.5 2.4C17.5 12.4 10 17 10 17Z" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
    copy: '<svg viewBox="0 0 18 18" aria-hidden="true" width="16" height="16"><rect x="6" y="6" width="9" height="9" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M12 3.5H3.5V12" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>',
    arrow: '<svg viewBox="0 0 18 18" aria-hidden="true" width="16" height="16"><path d="M3 9h12M10 4l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
    download: '<svg viewBox="0 0 18 18" aria-hidden="true" width="15" height="15"><path d="M9 2v9m0 0 4-4m-4 4L5 7M3 15h12" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
    check: '<svg viewBox="0 0 18 18" aria-hidden="true" width="16" height="16"><path d="m3 9.5 4 4 8-9" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'
  };

  function catOf(comp) {
    return FORMA.getCategory(comp.cat) || { id: comp.cat, name: comp.cat, en: '' };
  }

  function plural(n) {
    return FORMA.plural(n, 'компонент', 'компонента', 'компонентов');
  }

  function avatar(letter) {
    return '<span class="av">' + esc(letter) + '</span>';
  }

  /* ---------------- card ---------------- */

  function card(comp, opts) {
    opts = opts || {};
    const cat = catOf(comp);
    const fav = FORMA.isFavorite(comp.id);
    const height = opts.height || comp.height;

    return '' +
      '<article class="card" data-card="' + comp.id + '">' +
        '<div class="card__stage">' +
          '<div class="pv" data-pv="' + comp.id + '" style="height:' + height + 'px"></div>' +
          '<span class="card__cat">' + esc(cat.name) + '</span>' +
          '<button class="card__fav' + (fav ? ' is-on' : '') + '" type="button" data-fav="' + comp.id + '" aria-pressed="' + fav + '" aria-label="Избранное">' + ICONS.heart + '</button>' +
        '</div>' +
        '<div class="card__foot">' +
          '<div class="card__txt">' +
            '<h3><a href="#/component/' + comp.id + '">' + esc(comp.name) + '</a></h3>' +
            '<p>' + comp.tags.slice(0, 2).map((t) => '#' + esc(t)).join(' · ') + '</p>' +
          '</div>' +
          '<div class="card__acts">' +
            '<button type="button" data-copy-comp="' + comp.id + '" aria-label="Скопировать код" title="Скопировать код">' + ICONS.copy + '</button>' +
            '<a href="#/component/' + comp.id + '" aria-label="Открыть компонент" title="Открыть">' + ICONS.arrow + '</a>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function miniCard(comp) {
    const cat = catOf(comp);
    return '' +
      '<article class="mini">' +
        '<div class="mini__stage"><div class="pv" data-pv="' + comp.id + '" style="height:132px"></div></div>' +
        '<div class="mini__meta"><span>' + esc(cat.name) + '</span><time>' + FORMA.formatDate(comp.added) + '</time></div>' +
        '<h3><a href="#/component/' + comp.id + '">' + esc(comp.name) + '</a></h3>' +
      '</article>';
  }

  /* ---------------- home ---------------- */

  function home() {
    const popular = FORMA.sortList(FORMA.components, 'popular').slice(0, 4);
    const recent = FORMA.sortList(FORMA.components, 'new').slice(0, 4);
    const total = FORMA.components.length;
    const cats = FORMA.categories;

    const heroFrames = [
      { id: 'btn-sweep', label: 'Кнопка · 01', cls: 'a' },
      { id: 'form-toggle', label: 'Форма · 04', cls: 'b' },
      { id: 'loader-ring', label: 'Загрузчик · 03', cls: 'c' }
    ];

    return '' +
      '<section class="hero">' +
        '<div class="hero__inner">' +
          '<div class="hero__copy">' +
            '<span class="eyebrow">Выпуск 001 · ноябрь 2026</span>' +
            '<h1 class="hero__title">Собери интерфейс<br>из готовых <em>форм</em>.</h1>' +
            '<p class="hero__lede">FORMA — открытая библиотека интерактивных веб-компонентов. Живые демонстрации, чистый HTML, CSS и JavaScript, свободное использование в любом проекте.</p>' +
            '<div class="hero__actions">' +
              '<a class="btn btn--solid" href="#/library">Открыть библиотеку <span aria-hidden="true">→</span></a>' +
              '<a class="btn btn--ghost" href="#/categories">15 категорий</a>' +
            '</div>' +
            '<dl class="hero__stats">' +
              '<div><dt>' + total + '</dt><dd>компонентов</dd></div>' +
              '<div><dt>15</dt><dd>категорий</dd></div>' +
              '<div><dt>0 ₽</dt><dd>навсегда</dd></div>' +
              '<div><dt>MIT</dt><dd>лицензия</dd></div>' +
            '</dl>' +
          '</div>' +
          '<div class="hero__art" aria-label="Примеры компонентов">' +
            '<span class="hero__figure" aria-hidden="true">' + total + '</span>' +
            heroFrames.map((f) => {
              const comp = FORMA.getComponent(f.id);
              return '<div class="hframe hframe--' + f.cls + '">' +
                '<span class="hframe__label">' + f.label + '</span>' +
                '<div class="pv" data-pv="' + comp.id + '" style="height:100%"></div>' +
              '</div>';
            }).join('') +
            '<span class="hero__plus" aria-hidden="true">+</span>' +
          '</div>' +
        '</div>' +
        '<div class="hero__rule"><span>листайте</span></div>' +
      '</section>' +

      '<div class="banner-strip" aria-hidden="true"><div class="banner-strip__track">' +
        ['Кнопки', 'Карточки', 'Формы', 'Анимации', 'Таблицы', 'Фоны', 'Загрузчики', 'Модальные окна', 'Слайдеры', 'Навигация'].map((n, i) =>
          '<span' + (i % 3 === 1 ? ' class="is-serif"' : '') + '>' + n + '</span><i>◆</i>'
        ).join('') +
      '</div></div>' +

      '<section class="sec" id="popular">' +
        '<div class="sec-head">' +
          '<div><span class="sec-head__idx">01 — Популярное</span><h2>Чаще всего <em>забирают</em></h2></div>' +
          '<div class="sec-head__aside"><a href="#/library?sort=popular">Все по популярности →</a></div>' +
        '</div>' +
        '<div class="poplist">' +
          popular.map((comp, i) => {
            const cat = catOf(comp);
            return '<article class="poprow">' +
              '<span class="poprow__no">' + String(i + 1).padStart(2, '0') + '</span>' +
              '<div class="poprow__pv"><div class="pv" data-pv="' + comp.id + '" style="height:190px"></div></div>' +
              '<div class="poprow__info">' +
                '<span class="poprow__cat">' + esc(cat.name) + ' / ' + esc(cat.en) + '</span>' +
                '<h3><a href="#/component/' + comp.id + '">' + esc(comp.name) + '</a></h3>' +
                '<p>' + esc(comp.desc) + '</p>' +
                '<a class="poprow__more" href="#/component/' + comp.id + '">Смотреть код ' + ICONS.arrow + '</a>' +
              '</div>' +
            '</article>';
          }).join('') +
        '</div>' +
      '</section>' +

      '<section class="sec sec--cats" id="categories">' +
        '<div class="sec-head">' +
          '<div><span class="sec-head__idx">02 — Категории</span><h2>Пятнадцать <em>разделов</em></h2></div>' +
          '<div class="sec-head__aside"><a href="#/categories">Все категории →</a></div>' +
        '</div>' +
        '<div class="catbento">' +
          cats.map((c, i) => {
            const count = FORMA.countInCategory(c.id);
            const size = [0, 5, 10].includes(i) ? 'is-wide' : '';
            return '<a class="catbento__item ' + size + '" href="#/library?cat=' + c.id + '">' +
              '<span class="catbento__idx">' + String(i + 1).padStart(2, '0') + '</span>' +
              '<span class="catbento__art" aria-hidden="true"><i></i><i></i></span>' +
              '<span class="catbento__name">' + esc(c.name) + '</span>' +
              '<span class="catbento__en">' + esc(c.en) + ' · ' + count + '</span>' +
            '</a>';
          }).join('') +
            '<a class="catbento__item catbento__item--all" href="#/categories">' +
              '<span class="catbento__idx">15 / 15</span>' +
              '<span class="catbento__name">Все<br>разделы</span>' +
              '<span class="catbento__en">Навигатор →</span>' +
            '</a>' +
          '</div>' +
      '</section>' +

      '<section class="sec" id="recent">' +
        '<div class="sec-head">' +
          '<div><span class="sec-head__idx">03 — Недавно добавленные</span><h2>Свежие <em>поступления</em></h2></div>' +
          '<div class="sec-head__aside"><a href="#/library?sort=new">Все новые →</a></div>' +
        '</div>' +
        '<div class="minigrid">' + recent.map(miniCard).join('') + '</div>' +
      '</section>' +

      '<section class="benefits">' +
        '<div class="benefits__inner">' +
          '<div class="benefits__lead">' +
            '<span class="eyebrow">04 — Почему FORMA</span>' +
            '<h2>Бесплатно.<br>Без условий.<br><em>Насовсем.</em></h2>' +
            '<p>Библиотека существует как открытый проект. Никаких тарифов, регистрации и скрытых ограничений — только код, который можно забрать.</p>' +
          '</div>' +
          '<ol class="benefits__list">' +
            '<li><span>01</span><div><b>Лицензия MIT</b><p>Используйте в личных, коммерческих и закрытых проектах. Атрибуция не требуется.</p></div></li>' +
            '<li><span>02</span><div><b>Код без зависимостей</b><p>Только HTML, CSS и ванильный JavaScript. Никаких сборщиков и фреймворков.</p></div></li>' +
            '<li><span>03</span><div><b>Настройка через токены</b><p>Цвета и отступы вынесены в переменные — компонент подстраивается под вашу систему.</p></div></li>' +
            '<li><span>04</span><div><b>Живые демо</b><p>Каждый элемент работает прямо в каталоге и на странице компонента. Не картинка.</p></div></li>' +
          '</ol>' +
        '</div>' +
        '<div class="benefits__quote">' +
          '<p>«Ограничение — это не запрет, а рамка,<br>внутри которой появляется форма».</p>' +
          '<span>Принцип библиотеки · F / 001</span>' +
        '</div>' +
      '</section>' +

      '<section class="cta">' +
        '<div class="cta__inner">' +
          '<span class="eyebrow">Готовы начать</span>' +
          '<h2>Соберите первый экран<br>за <em>один вечер</em>.</h2>' +
          '<div class="cta__actions">' +
            '<a class="btn btn--clay" href="#/library">Перейти в библиотеку →</a>' +
            '<a class="btn" href="#/about">Как устроен проект</a>' +
          '</div>' +
        '</div>' +
        '<div class="cta__mark" aria-hidden="true">F</div>' +
      '</section>';
  }

  /* ---------------- library ---------------- */

  function library(query) {
    const state = {
      cat: query.cat && FORMA.getCategory(query.cat) ? query.cat : 'all',
      sort: ['popular', 'new', 'alpha'].includes(query.sort) ? query.sort : 'popular',
      q: query.q || '',
      shown: 12
    };

    const activeCat = state.cat === 'all' ? { name: 'Все компоненты', en: 'All', blurb: 'Полный каталог: от кнопок до панелей управления' } : FORMA.getCategory(state.cat);

    return '' +
      '<section class="page page--library">' +
        '<header class="phead">' +
          '<div class="phead__row">' +
            '<div>' +
              '<span class="eyebrow">Каталог · ' + FORMA.components.length + ' ' + plural(FORMA.components.length) + '</span>' +
              '<h1>' + (state.cat === 'all' ? 'Библиотека' : esc(activeCat.name)) + '</h1>' +
            '</div>' +
            '<p class="phead__lede">' + esc(activeCat.blurb || '') + '</p>' +
          '</div>' +
        '</header>' +

        '<div class="lib">' +
          '<aside class="lib__side">' +
            '<div class="lib__sidehead"><span>Категории</span><i>' + CAT_ORDER.length + '</i></div>' +
            '<button type="button" class="fcat' + (state.cat === 'all' ? ' is-active' : '') + '" data-cat="all"><span>Все</span><b>' + FORMA.components.length + '</b></button>' +
            FORMA.categories.map((c, i) =>
              '<button type="button" class="fcat' + (state.cat === c.id ? ' is-active' : '') + '" data-cat="' + c.id + '"><span><i>' + String(i + 1).padStart(2, '0') + '</i>' + esc(c.name) + '</span><b>' + FORMA.countInCategory(c.id) + '</b></button>'
            ).join('') +
            '<div class="lib__note">' +
              '<b>Нужен другой срез?</b>' +
              '<p>Поиск ищет по названию, описанию, категории и тегам одновременно.</p>' +
              '<button type="button" data-lib-random>Случайный компонент →</button>' +
            '</div>' +
          '</aside>' +

          '<div class="lib__main">' +
            '<div class="lib__tools">' +
              '<label class="field lib__search">' +
                '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="7" cy="7" r="5" stroke="currentColor" stroke-width="1.5"/><path d="m11 11 3.5 3.5" stroke="currentColor" stroke-width="1.5"/></svg>' +
                '<input type="search" placeholder="Найти компонент, тег или категорию…" value="' + esc(state.q) + '" data-lib-search aria-label="Поиск по библиотеке">' +
              '</label>' +
              '<div class="sorter" role="group" aria-label="Сортировка">' +
                '<span>Сортировка</span>' +
                '<button type="button" data-sort="popular"' + (state.sort === 'popular' ? ' class="is-active"' : '') + '>Популярные</button>' +
                '<button type="button" data-sort="new"' + (state.sort === 'new' ? ' class="is-active"' : '') + '>Новые</button>' +
                '<button type="button" data-sort="alpha"' + (state.sort === 'alpha' ? ' class="is-active"' : '') + '>А–Я</button>' +
              '</div>' +
            '</div>' +
            '<div class="lib__meta">' +
              '<span data-lib-count></span>' +
              '<button type="button" class="lib__reset" data-lib-reset>Сбросить фильтры</button>' +
            '</div>' +
            '<div class="grid" data-lib-grid></div>' +
            '<div class="lib__morewrap"><button type="button" class="btn btn--ghost" data-lib-more>Показать ещё <span data-lib-more-count></span></button></div>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  function initLibrary(scope, query) {
    const grid = scope.querySelector('[data-lib-grid]');
    if (!grid) return;
    const state = {
      cat: query.cat && FORMA.getCategory(query.cat) ? query.cat : 'all',
      sort: ['popular', 'new', 'alpha'].includes(query.sort) ? query.sort : 'popular',
      q: query.q || '',
      shown: 12
    };
    const searchInput = scope.querySelector('[data-lib-search]');
    const countNode = scope.querySelector('[data-lib-count]');
    const moreWrap = scope.querySelector('.lib__morewrap');
    const moreBtn = scope.querySelector('[data-lib-more]');
    const moreCount = scope.querySelector('[data-lib-more-count]');
    const resetBtn = scope.querySelector('[data-lib-reset]');
    const catButtons = Array.from(scope.querySelectorAll('.fcat'));

    function results() {
      return FORMA.search(state.q, { cat: state.cat, sort: state.sort });
    }

    function syncURL() {
      const parts = [];
      if (state.cat !== 'all') parts.push('cat=' + encodeURIComponent(state.cat));
      if (state.sort !== 'popular') parts.push('sort=' + state.sort);
      if (state.q) parts.push('q=' + encodeURIComponent(state.q));
      const url = '#/library' + (parts.length ? '?' + parts.join('&') : '');
      try { history.replaceState(null, '', url); } catch (e) { /* ignore */ }
    }

    function paint() {
      const list = results();
      const slice = list.slice(0, state.shown);
      grid.innerHTML = slice.map((c) => card(c)).join('');

      if (!list.length) {
        grid.innerHTML = '<div class="empty"><span>∅</span><b>Ничего не найдено</b><p>Попробуйте другой запрос или сбросьте фильтры.</p></div>';
      } else {
        FORMA_Preview.mountAll(grid);
      }

      countNode.innerHTML = 'Найдено <b>' + list.length + '</b> ' + plural(list.length) +
        (state.q ? ' по запросу «' + esc(state.q) + '»' : '');
      const rest = list.length - slice.length;
      moreWrap.hidden = rest <= 0;
      moreCount.textContent = rest > 0 ? '(' + rest + ')' : '';
      resetBtn.classList.toggle('is-visible', state.q !== '' || state.cat !== 'all' || state.sort !== 'popular');
    }

    catButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.cat = btn.dataset.cat;
        state.shown = 12;
        catButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
        syncURL();
        paint();
      });
    });

    searchInput.addEventListener('input', FORMA.debounce(() => {
      state.q = searchInput.value.trim();
      state.shown = 12;
      syncURL();
      paint();
    }, 130));

    Array.from(scope.querySelectorAll('[data-sort]')).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.sort = btn.dataset.sort;
        state.shown = 12;
        scope.querySelectorAll('[data-sort]').forEach((b) => b.classList.toggle('is-active', b === btn));
        syncURL();
        paint();
      });
    });

    moreBtn.addEventListener('click', () => {
      state.shown += 12;
      paint();
    });

    resetBtn.addEventListener('click', () => {
      state.cat = 'all';
      state.sort = 'popular';
      state.q = '';
      state.shown = 12;
      searchInput.value = '';
      catButtons.forEach((b) => b.classList.toggle('is-active', b.dataset.cat === 'all'));
      scope.querySelectorAll('[data-sort]').forEach((b) => b.classList.toggle('is-active', b.dataset.sort === 'popular'));
      syncURL();
      paint();
    });

    const randomBtn = scope.querySelector('[data-lib-random]');
    if (randomBtn) {
      randomBtn.addEventListener('click', () => {
        const list = FORMA.components;
        const pick = list[Math.floor(Math.random() * list.length)];
        if (pick) location.hash = '#/component/' + pick.id;
      });
    }

    paint();
  }

  /* ---------------- detail ---------------- */

  function detail(comp) {
    if (!comp) return notFound();
    const cat = catOf(comp);
    const fav = FORMA.isFavorite(comp.id);
    const langs = [
      { id: 'html', label: 'HTML', file: 'component.html', code: comp.html },
      { id: 'css', label: 'CSS', file: 'style.css', code: comp.css },
      { id: 'js', label: 'JS', file: 'script.js', code: comp.js }
    ].filter((l) => l.code && l.code.trim());

    const related = FORMA.components
      .filter((c) => c.cat === comp.cat && c.id !== comp.id)
      .sort((a, b) => b.pop - a.pop)
      .slice(0, 3);
    const fill = FORMA.components.filter((c) => c.cat !== comp.cat).sort((a, b) => b.pop - a.pop).slice(0, 3 - related.length);
    const others = related.concat(fill);

    const first = langs[0];
    const firstCode = FORMA_Preview.sourceCode(comp, first.id);
    const firstLines = firstCode.split('\n').length;

    return '' +
      '<section class="page page--comp">' +
        '<nav class="crumbs" aria-label="Хлебные крошки">' +
          '<a href="#/">Главная</a><span>/</span>' +
          '<a href="#/library">Библиотека</a><span>/</span>' +
          '<a href="#/library?cat=' + cat.id + '">' + esc(cat.name) + '</a><span>/</span>' +
          '<b>' + esc(comp.name) + '</b>' +
        '</nav>' +

        '<header class="comphead">' +
          '<div class="comphead__main">' +
            '<span class="eyebrow">' + esc(cat.name) + ' · ' + esc(cat.en) + ' · F/' + String(comp.pop).padStart(3, '0') + '</span>' +
            '<h1>' + esc(comp.name) + '</h1>' +
            '<p class="comphead__desc">' + esc(comp.desc) + '</p>' +
            '<div class="comphead__meta">' +
              comp.tags.map((t) => '<span class="tag">' + esc(t) + '</span>').join('') +
              '<time>добавлен ' + FORMA.formatDate(comp.added) + '</time>' +
            '</div>' +
          '</div>' +
          '<div class="comphead__acts">' +
            '<button class="btn' + (fav ? ' btn--solid' : '') + '" type="button" data-fav="' + comp.id + '" aria-pressed="' + fav + '">' +
              ICONS.heart + '<span data-fav-label>' + (fav ? 'В избранном' : 'В избранное') + '</span>' +
            '</button>' +
            '<button class="btn btn--clay" type="button" data-download="' + comp.id + '">' + ICONS.download + 'Скачать .zip</button>' +
          '</div>' +
        '</header>' +

        '<div class="comp">' +
          '<aside class="comp__side">' +
            '<div class="sideblock">' +
              '<h3>Описание</h3>' +
              '<p>' + esc(comp.desc) + '</p>' +
            '</div>' +
            '<div class="sideblock">' +
              '<h3>Возможности</h3>' +
              '<ul class="sidelist">' + comp.notes.map((n) => '<li>' + esc(n) + '</li>').join('') + '</ul>' +
            '</div>' +
            '<dl class="sidemeta">' +
              '<div><dt>Категория</dt><dd><a href="#/library?cat=' + cat.id + '">' + esc(cat.name) + '</a></dd></div>' +
              '<div><dt>Добавлен</dt><dd>' + FORMA.formatDate(comp.added) + '</dd></div>' +
              '<div><dt>Индекс</dt><dd>' + esc(comp.id) + '</dd></div>' +
              '<div><dt>Зависимости</dt><dd>нет</dd></div>' +
              '<div><dt>Лицензия</dt><dd>MIT</dd></div>' +
            '</dl>' +
            '<div class="sideblock sideblock--note">' +
              '<h3>Как использовать</h3>' +
              '<p>Скопируйте разметку и стили. Если у компонента есть скрипт, он инициализируется относительно корневого элемента <code>root</code>.</p>' +
              '<p>Скачайте архив — внутри <code>index.html</code>, <code>style.css</code> и <code>script.js</code>.</p>' +
            '</div>' +
          '</aside>' +

          '<div class="comp__main">' +
            '<div class="demo-frame" data-demo-frame data-size="wide">' +
              '<div class="demo-frame__bar">' +
                '<span class="demo-frame__label"><i></i>Живая демонстрация</span>' +
                '<div class="sizes" role="group" aria-label="Размер области просмотра">' +
                  '<button type="button" data-size-btn="narrow" title="Узкий экран">S</button>' +
                  '<button type="button" data-size-btn="medium" title="Планшет">M</button>' +
                  '<button type="button" data-size-btn="wide" class="is-active" title="Ноутбук">L</button>' +
                  '<button type="button" data-size-btn="full" title="Во всю ширину">∞</button>' +
                '</div>' +
              '</div>' +
              '<div class="demo-frame__stage" data-demo-stage>' +
                '<div class="pv" data-pv="' + comp.id + '" style="height:' + Math.max(comp.height, 260) + 'px"></div>' +
              '</div>' +
              '<div class="demo-frame__foot">' +
                '<span>Компонент полностью интерактивен — нажимайте, вводите, переключайте.</span>' +
                '<button type="button" data-demo-reset>Сбросить демо ↻</button>' +
              '</div>' +
            '</div>' +

            '<div class="codebox" data-codebox>' +
              '<div class="codebox__bar">' +
                '<div class="codebox__tabs" role="tablist">' +
                  langs.map((l, i) =>
                    '<button type="button" role="tab" data-code-tab="' + l.id + '" aria-selected="' + (i === 0) + '" class="' + (i === 0 ? 'is-active' : '') + '">' + l.label + '</button>'
                  ).join('') +
                '</div>' +
                '<div class="codebox__acts">' +
                  '<span class="codebox__file" data-code-file>' + first.file + '</span>' +
                  '<button type="button" class="codebox__copy" data-copy-code>' + ICONS.copy + '<span>Копировать</span></button>' +
                  '<button type="button" class="codebox__dl" data-download="' + comp.id + '">' + ICONS.download + '<span>ZIP</span></button>' +
                '</div>' +
              '</div>' +
              '<div class="codebox__body">' +
                '<div class="code__gutter" data-code-gutter>' + gutter(firstLines) + '</div>' +
                '<pre class="code__pre"><code data-code-content>' + FORMAHighlight.highlight(firstCode, first.id) + '</code></pre>' +
              '</div>' +
              '<div class="codebox__foot">' +
                '<span data-code-lines>' + firstLines + ' строк</span>' +
                '<span>' + (comp.js ? 'JS инициализируется относительно root' : 'Компоненту не нужен JavaScript') + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<section class="related">' +
          '<div class="sec-head sec-head--sm">' +
            '<div><span class="sec-head__idx">Дальше</span><h2>Ещё из <em>' + esc(cat.name.toLowerCase()) + '</em></h2></div>' +
            '<div class="sec-head__aside"><a href="#/library?cat=' + cat.id + '">Все ' + FORMA.countInCategory(cat.id) + ' →</a></div>' +
          '</div>' +
          '<div class="grid grid--3">' + others.map((c) => card(c)).join('') + '</div>' +
        '</section>' +
      '</section>';
  }

  function gutter(lines) {
    let out = '';
    for (let i = 1; i <= lines; i++) out += '<span>' + i + '</span>';
    return out;
  }

  function initDetail(scope, comp) {
    if (!comp) return;
    const frame = scope.querySelector('[data-demo-frame]');
    if (frame) {
      frame.querySelectorAll('[data-size-btn]').forEach((btn) => {
        btn.addEventListener('click', () => {
          frame.dataset.size = btn.dataset.sizeBtn;
          frame.querySelectorAll('[data-size-btn]').forEach((b) => b.classList.toggle('is-active', b === btn));
        });
      });
      const reset = frame.querySelector('[data-demo-reset]');
      const host = frame.querySelector('[data-pv]');
      if (reset && host) {
        reset.addEventListener('click', () => {
          FORMA_Preview.mount(host, comp);
          FORMA.toast('Демонстрация перезапущена');
        });
      }
    }

    const box = scope.querySelector('[data-codebox]');
    if (!box) return;
    const tabs = Array.from(box.querySelectorAll('[data-code-tab]'));
    const content = box.querySelector('[data-code-content]');
    const gutterNode = box.querySelector('[data-code-gutter]');
    const fileNode = box.querySelector('[data-code-file]');
    const linesNode = box.querySelector('[data-code-lines]');
    const copyBtn = box.querySelector('[data-copy-code]');
    let active = tabs.length ? tabs[0].dataset.codeTab : 'html';

    const source = {
      html: FORMA_Preview.sourceCode(comp, 'html'),
      css: FORMA_Preview.sourceCode(comp, 'css'),
      js: FORMA_Preview.sourceCode(comp, 'js')
    };
    const files = { html: 'component.html', css: 'style.css', js: 'script.js' };

    function paint() {
      const code = (source[active] || '').trim();
      content.innerHTML = FORMAHighlight.highlight(code, active);
      const lines = code.split('\n').length;
      gutterNode.innerHTML = gutter(lines);
      fileNode.textContent = files[active];
      linesNode.textContent = lines + ' ' + FORMA.plural(lines, 'строка', 'строки', 'строк');
      tabs.forEach((t) => {
        const on = t.dataset.codeTab === active;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        active = tab.dataset.codeTab;
        paint();
      });
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const ok = await FORMA.copy((source[active] || '').trim());
        const label = copyBtn.querySelector('span');
        if (ok) {
          copyBtn.classList.add('is-done');
          label.textContent = 'Скопировано';
          FORMA.toast(files[active] + ' скопирован');
          setTimeout(() => {
            copyBtn.classList.remove('is-done');
            label.textContent = 'Копировать';
          }, 1600);
        } else {
          FORMA.toast('Не удалось скопировать — выделите код вручную');
        }
      });
    }
  }

  /* ---------------- categories ---------------- */

  function categories() {
    return '' +
      '<section class="page page--cats">' +
        '<header class="phead">' +
          '<div class="phead__row">' +
            '<div><span class="eyebrow">Навигатор · 15 разделов</span><h1>Категории</h1></div>' +
            '<p class="phead__lede">Каждый раздел — самостоятельная коллекция с общей логикой. Выберите направление и работайте внутри него.</p>' +
          '</div>' +
        '</header>' +
        '<div class="catlist">' +
          FORMA.categories.map((c, i) => {
            const count = FORMA.countInCategory(c.id);
            return '<a class="catrow" href="#/library?cat=' + c.id + '">' +
              '<span class="catrow__idx">' + String(i + 1).padStart(2, '0') + '</span>' +
              '<div class="catrow__name"><h2>' + esc(c.name) + '</h2><span>' + esc(c.en) + '</span></div>' +
              '<p class="catrow__blurb">' + esc(c.blurb) + '</p>' +
              '<div class="catrow__art" aria-hidden="true"><i></i><i></i><i></i></div>' +
              '<span class="catrow__count"><b>' + count + '</b>' + plural(count) + '</span>' +
              '<span class="catrow__go">→</span>' +
            '</a>';
          }).join('') +
        '</div>' +
      '</section>';
  }

  /* ---------------- favorites ---------------- */

  function favorites() {
    const list = FORMA.favoriteComponents().sort((a, b) => b.pop - a.pop);
    return '' +
      '<section class="page page--fav">' +
        '<header class="phead">' +
          '<div class="phead__row">' +
            '<div><span class="eyebrow">Личная коллекция</span><h1>Избранное</h1></div>' +
            '<p class="phead__lede">Компоненты сохраняются в этом браузере и остаются на месте после перезагрузки. Никакой регистрации.</p>' +
          '</div>' +
        '</header>' +
        '<div class="fav__bar">' +
          '<span data-fav-page-count>' + list.length + ' ' + plural(list.length) + ' в коллекции</span>' +
          (list.length ? '<button type="button" class="fav__clear" data-fav-clear>Очистить коллекцию</button>' : '') +
        '</div>' +
        (list.length
          ? '<div class="grid grid--3">' + list.map((c) => card(c)).join('') + '</div>'
          : '<div class="empty empty--big"><span>♡</span><b>Коллекция пока пуста</b><p>Нажмите на сердце в карточке компонента — он появится здесь и сохранится в браузере.</p><a class="btn btn--solid" href="#/library">Перейти в библиотеку →</a></div>') +
      '</section>';
  }

  function initFavorites(scope) {
    const clear = scope.querySelector('[data-fav-clear]');
    if (!clear) return;
    clear.addEventListener('click', () => {
      FORMA.favoriteIds().slice().forEach((id) => FORMA.toggleFavorite(id));
      FORMA.toast('Коллекция очищена');
      location.hash = '#/favorites';
      if (location.hash === '#/favorites') window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
  }

  /* ---------------- about ---------------- */

  function about() {
    return '' +
      '<section class="page page--about">' +
        '<header class="phead phead--about">' +
          '<span class="eyebrow">О проекте · F / 001</span>' +
          '<h1>Библиотека,<br>которую можно<br><em>разобрать</em>.</h1>' +
          '<p class="about__lede">FORMA — независимый открытый проект. Мы собираем интерфейсные решения в одном месте и показываем, как они устроены внутри. Без аккаунтов, без рекламы, без «премиум-доступа».</p>' +
          '<dl class="about__stats">' +
            '<div><dt>' + FORMA.components.length + '</dt><dd>компонентов</dd></div>' +
            '<div><dt>15</dt><dd>категорий</dd></div>' +
            '<div><dt>0</dt><dd>зависимостей</dd></div>' +
            '<div><dt>MIT</dt><dd>лицензия</dd></div>' +
          '</dl>' +
        '</header>' +

        '<div class="about__grid">' +
          '<article class="about__text">' +
            '<span class="about__kicker">01 — Принципы</span>' +
            '<h2>Сначала форма,<br>потом эффект</h2>' +
            '<p>Каждый компонент начинается с задачи, а не с желания показать приём. Кнопка должна быть удобной, таблица — читаемой, модальное окно — закрываемым.</p>' +
            '<p>Мы избегаем декоративного шума: скруглений, градиентов и теней там, где они ничего не объясняют. Геометрия и типографика делают работу лучше.</p>' +
            '<p>Все элементы строятся на общей палитре — молоко, песок, терракота, графит — и на общей сетке отступов.</p>' +
          '</article>' +
          '<aside class="about__tokens">' +
            '<span class="about__kicker">02 — Токены</span>' +
            '<div class="swatches">' +
              '<div><i style="background:#F4EEE4"></i><b>#F4EEE4</b><span>paper</span></div>' +
              '<div><i style="background:#EDE4D4"></i><b>#EDE4D4</b><span>sand</span></div>' +
              '<div><i style="background:#1D1B17"></i><b>#1D1B17</b><span>ink</span></div>' +
              '<div><i style="background:#BC5233"></i><b>#BC5233</b><span>clay</span></div>' +
              '<div><i style="background:#D89A4C"></i><b>#D89A4C</b><span>ochre</span></div>' +
              '<div><i style="background:#8B9368"></i><b>#8B9368</b><span>olive</span></div>' +
            '</div>' +
            '<div class="type-sample">' +
              '<div><span>Display</span><b>Archivo</b></div>' +
              '<div><span>Text</span><b class="type-sample__sans">IBM Plex Sans</b></div>' +
              '<div><span>Editorial</span><b class="type-sample__serif">Instrument Serif</b></div>' +
              '<div><span>Code</span><b class="type-sample__mono">IBM Plex Mono</b></div>' +
            '</div>' +
          '</aside>' +
        '</div>' +

        '<div class="about__steps">' +
          '<span class="about__kicker">03 — Как добавить компонент</span>' +
          '<ol>' +
            '<li><span>01</span><div><b>Создайте запись</b><p>Добавьте объект в один из файлов <code>js/data/*.js</code>: id, название, категория, описание, теги.</p></div></li>' +
            '<li><span>02</span><div><b>Приложите код</b><p>HTML, CSS и, если нужно, JavaScript. Скрипт получает корневой узел <code>root</code>.</p></div></li>' +
            '<li><span>03</span><div><b>Готово</b><p>Каталог, поиск, страницы и счётчики обновятся автоматически — интерфейс не нужно править.</p></div></li>' +
          '</ol>' +
        '</div>' +

        '<div class="about__license" id="license">' +
          '<div><span class="about__kicker">04 — Лицензия</span><h2>MIT.<br>Берите и делайте.</h2></div>' +
          '<p>Разрешается использовать, копировать, изменять и распространять компоненты, в том числе в коммерческих и закрытых продуктах. Единственное условие — сохранить текст лицензии при распространении самой библиотеки. Указывать авторство в интерфейсе не нужно.</p>' +
          '<a class="btn" href="#/library">Перейти к библиотеке →</a>' +
        '</div>' +
      '</section>';
  }

  function notFound() {
    return '<section class="page"><div class="empty empty--big"><span>404</span><b>Компонент не найден</b><p>Возможно, он был переименован или удалён.</p><a class="btn btn--solid" href="#/library">Вернуться в библиотеку →</a></div></section>';
  }

  /* ---------------- export ---------------- */

  return {
    home: home,
    library: library,
    initLibrary: initLibrary,
    detail: detail,
    initDetail: initDetail,
    categories: categories,
    favorites: favorites,
    initFavorites: initFavorites,
    about: about,
    notFound: notFound,
    card: card,
    gutter: gutter
  };
})();
