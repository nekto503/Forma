/* ============================================================
   FORMA — application shell & router
   ============================================================ */

(function () {
  'use strict';

  const main = document.getElementById('main');
  const hdr = document.getElementById('hdr');
  const search = document.querySelector('[data-search]');
  const searchInput = document.querySelector('[data-search-input]');
  const searchResults = document.querySelector('[data-search-results]');
  const searchTotal = document.querySelector('[data-search-total]');
  const favCount = document.querySelector('[data-fav-count]');
  const favBtn = document.querySelector('.favbtn');

  let route = { path: '/', query: {}, anchor: '' };
  let lastPath = '';
  let searchIndex = -1;
  let searchRows = [];

  const TITLES = {
    '/': 'FORMA — свободная библиотека веб-компонентов',
    '/library': 'Библиотека компонентов — FORMA',
    '/categories': 'Категории — FORMA',
    '/favorites': 'Избранное — FORMA',
    '/about': 'О проекте — FORMA'
  };

  /* ---------------- routing ---------------- */

  function parseHash() {
    const raw = location.hash.replace(/^#/, '') || '/';
    const qIndex = raw.indexOf('?');
    const beforeQuery = qIndex === -1 ? raw : raw.slice(0, qIndex);
    const queryStr = qIndex === -1 ? '' : raw.slice(qIndex + 1);
    const aIndex = beforeQuery.indexOf('#');
    const path = (aIndex === -1 ? beforeQuery : beforeQuery.slice(0, aIndex)) || '/';
    const anchor = aIndex === -1 ? '' : beforeQuery.slice(aIndex + 1);
    return { path: path, query: FORMA.params(queryStr), anchor: anchor };
  }

  function render() {
    route = parseHash();
    const compMatch = route.path.match(/^\/component\/([\w-]+)$/);
    let html = '';

    if (route.path === '/') {
      html = FORMA_Views.home();
    } else if (route.path === '/library') {
      html = FORMA_Views.library(route.query);
    } else if (route.path === '/categories') {
      html = FORMA_Views.categories();
    } else if (route.path === '/favorites') {
      html = FORMA_Views.favorites();
    } else if (route.path === '/about') {
      html = FORMA_Views.about();
    } else if (compMatch) {
      html = FORMA_Views.detail(FORMA.getComponent(compMatch[1]));
    } else {
      html = FORMA_Views.notFound();
    }

    main.innerHTML = html;

    // заголовок документа
    if (compMatch && FORMA.getComponent(compMatch[1])) {
      document.title = FORMA.getComponent(compMatch[1]).name + ' — FORMA';
    } else {
      document.title = TITLES[route.path] || 'FORMA — библиотека компонентов';
    }

    // активный пункт меню
    document.querySelectorAll('[data-nav]').forEach((link) => {
      const navPath = link.getAttribute('data-nav');
      const active = route.path === navPath || (navPath !== '/' && route.path.indexOf(navPath) === 0);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });

    FORMA_Preview.mountAll(main);

    if (route.path === '/library') FORMA_Views.initLibrary(main, route.query);
    if (compMatch) FORMA_Views.initDetail(main, FORMA.getComponent(compMatch[1]));
    if (route.path === '/favorites') FORMA_Views.initFavorites(main);

    closeMenu();
    closeSearch();

    if (route.anchor) {
      const target = document.getElementById(route.anchor.replace(/[^\w-]/g, ''));
      if (target) {
        requestAnimationFrame(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }));
      }
    } else if (route.path !== lastPath) {
      FORMA.scrollTop(false);
    }
    lastPath = route.path;
  }

  window.addEventListener('hashchange', render);

  /* ---------------- favorites ---------------- */

  function updateFavCount() {
    const n = FORMA.favoriteIds().length;
    if (favCount) favCount.textContent = n;
    if (favBtn) favBtn.classList.toggle('has-items', n > 0);
    const pageCount = document.querySelector('[data-fav-page-count]');
    if (pageCount) pageCount.textContent = n + ' ' + FORMA.plural(n, 'компонент', 'компонента', 'компонентов') + ' в коллекции';
  }

  function syncFavUI(id, on) {
    document.querySelectorAll('[data-fav="' + id + '"]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(on));
      btn.classList.toggle('is-on', on);
      if (btn.classList.contains('btn')) btn.classList.toggle('btn--solid', on);
      const label = btn.querySelector('[data-fav-label]');
      if (label) label.textContent = on ? 'В избранном' : 'В избранное';
    });
    updateFavCount();
  }

  /* ---------------- global actions ---------------- */

  document.addEventListener('click', async (e) => {
    const fav = e.target.closest('[data-fav]');
    if (fav) {
      const id = fav.dataset.fav;
      const added = FORMA.toggleFavorite(id);
      syncFavUI(id, added);
      FORMA.toast(added ? 'Добавлено в избранное' : 'Удалено из избранного', { tone: added ? '' : 'clay' });

      if (route.path === '/favorites' && !added) {
        const card = fav.closest('.card');
        if (card) card.remove();
        if (!document.querySelector('.grid .card')) render();
      }
      return;
    }

    const copyBtn = e.target.closest('[data-copy-comp]');
    if (copyBtn) {
      const comp = FORMA.getComponent(copyBtn.dataset.copyComp);
      if (!comp) return;
      const ok = await FORMA.copy(FORMA_Preview.fullCode(comp));
      if (ok) {
        copyBtn.classList.add('is-done');
        const original = copyBtn.innerHTML;
        copyBtn.innerHTML = '<svg viewBox="0 0 18 18" width="16" height="16" aria-hidden="true"><path d="m3 9.5 4 4 8-9" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
        setTimeout(() => { copyBtn.innerHTML = original; copyBtn.classList.remove('is-done'); }, 1500);
        FORMA.toast(comp.name + ' — код скопирован');
      } else {
        FORMA.toast('Не удалось скопировать код', { tone: 'clay' });
      }
      return;
    }

    const dl = e.target.closest('[data-download]');
    if (dl) {
      const comp = FORMA.getComponent(dl.dataset.download);
      if (!comp) return;
      const files = FORMA_Preview.files(comp);
      const ok = FORMA_Zip.download('forma-' + comp.id + '.zip', files);
      FORMA.toast(ok ? 'Архив формируется: forma-' + comp.id + '.zip' : 'Не удалось собрать архив', { tone: ok ? '' : 'clay' });
      return;
    }

    const navLink = e.target.closest('.sheet a');
    if (navLink) closeMenu();
  });

  document.addEventListener('forma:favorites', updateFavCount);

  /* ---------------- mobile menu ---------------- */

  const burger = document.querySelector('[data-burger]');
  const menuCats = document.querySelector('[data-menu-cats]');

  function closeMenu() {
    document.body.classList.remove('menu-open');
    if (burger) {
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-label', 'Меню');
    }
    const sheet = document.querySelector('[data-mobile-menu]');
    if (sheet) sheet.setAttribute('aria-hidden', 'true');
  }

  function toggleMenu() {
    const open = !document.body.classList.contains('menu-open');
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Меню');
    const sheet = document.querySelector('[data-mobile-menu]');
    if (sheet) sheet.setAttribute('aria-hidden', String(!open));
    if (open) closeSearch();
  }

  if (burger) burger.addEventListener('click', toggleMenu);
  document.querySelectorAll('[data-close-menu]').forEach((b) => b.addEventListener('click', closeMenu));

  if (menuCats) {
    menuCats.innerHTML = FORMA.categories.map((c) =>
      '<a href="#/library?cat=' + c.id + '">' + FORMA.escapeHtml(c.name) + '</a>'
    ).join('');
  }

  /* ---------------- search overlay ---------------- */

  function highlightMatch(text, query) {
    if (!query) return FORMA.escapeHtml(text);
    const safe = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return FORMA.escapeHtml(text).replace(new RegExp('(' + safe + ')', 'gi'), '<mark>$1</mark>');
  }

  function renderSearch() {
    const q = searchInput.value.trim();
    const list = q ? FORMA.search(q, {}).slice(0, 8) : FORMA.sortList(FORMA.components, 'popular').slice(0, 6);
    searchRows = list;
    searchIndex = list.length ? 0 : -1;

    let html = '<div class="search__group">' + (q ? 'Результаты' : 'Популярное сейчас') + '</div>';
    if (!list.length) {
      html = '<div class="search__empty"><b>Ничего не нашлось</b><span>Попробуйте «кнопка», «модалка», «таблица» или имя компонента.</span></div>';
    } else {
      html += list.map((comp, i) => {
        const cat = FORMA.getCategory(comp.cat);
        return '<div class="search__row' + (i === 0 ? ' is-active' : '') + '" role="option" data-goto="' + comp.id + '" data-index="' + i + '">' +
          '<span class="mono">F/' + String(comp.pop).padStart(3, '0') + '</span>' +
          '<div><b>' + highlightMatch(comp.name, q) + '</b><span>' + (cat ? FORMA.escapeHtml(cat.name) : '') + '</span></div>' +
          '<i>' + (cat ? FORMA.escapeHtml(cat.en) : '') + '</i>' +
        '</div>';
      }).join('');
    }
    searchResults.innerHTML = html;
  }

  function openSearch() {
    search.classList.add('is-open');
    search.setAttribute('aria-hidden', 'false');
    searchInput.value = '';
    renderSearch();
    setTimeout(() => searchInput.focus(), 60);
    closeMenu();
  }

  function closeSearch() {
    if (!search) return;
    search.classList.remove('is-open');
    search.setAttribute('aria-hidden', 'true');
  }

  function moveSearch(delta) {
    if (!searchRows.length) return;
    searchIndex = (searchIndex + delta + searchRows.length) % searchRows.length;
    searchResults.querySelectorAll('.search__row').forEach((row, i) => {
      row.classList.toggle('is-active', i === searchIndex);
    });
  }

  function goSearch() {
    const comp = searchRows[searchIndex];
    if (!comp) return;
    location.hash = '#/component/' + comp.id;
    closeSearch();
  }

  document.querySelectorAll('[data-open-search]').forEach((b) => b.addEventListener('click', openSearch));
  document.querySelectorAll('[data-search-close]').forEach((b) => b.addEventListener('click', closeSearch));
  if (searchTotal) searchTotal.textContent = FORMA.components.length;

  if (searchInput) {
    searchInput.addEventListener('input', renderSearch);
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); moveSearch(1); }
      if (e.key === 'ArrowUp') { e.preventDefault(); moveSearch(-1); }
      if (e.key === 'Enter') { e.preventDefault(); goSearch(); }
    });
  }

  if (searchResults) {
    searchResults.addEventListener('click', (e) => {
      const row = e.target.closest('[data-goto]');
      if (!row) return;
      location.hash = '#/component/' + row.dataset.goto;
      closeSearch();
    });
  }

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (search.classList.contains('is-open')) closeSearch(); else openSearch();
    }
    if (e.key === 'Escape') {
      closeSearch();
      closeMenu();
    }
  });

  /* ---------------- header state ---------------- */

  window.addEventListener('scroll', () => {
    if (hdr) hdr.classList.toggle('is-scrolled', window.scrollY > 8);
  }, { passive: true });

  /* ---------------- boot ---------------- */

  updateFavCount();
  if (!location.hash) {
    try { history.replaceState(null, '', '#/'); } catch (e) { /* ignore */ }
  }
  render();
})();
