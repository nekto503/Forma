/* ============================================================
   FORMA — core: registry, search, favorites, toast, utils
   Глобальный объект FORMA доступен всем скриптам библиотеки.
   ============================================================ */

window.FORMA = (function () {
  'use strict';

  const categories = [];
  const components = [];
  const FAV_KEY = 'forma.favorites.v1';

  /* ---------------- registry ---------------- */

  function addCategories(list) {
    list.forEach((c) => {
      if (categories.some((x) => x.id === c.id)) return;
      categories.push(c);
    });
  }

  function addComponents(list) {
    list.forEach((raw) => {
      if (!raw || !raw.id) return;
      if (components.some((c) => c.id === raw.id)) return;
      const comp = Object.assign({
        tags: [],
        js: '',
        notes: [],
        height: 220,
        fit: 'center',
        stage: 'plain',
        pop: 50,
        added: '2026-01-01'
      }, raw);
      comp.search = [
        comp.name, comp.desc, comp.cat,
        (categories.find((x) => x.id === comp.cat) || {}).name || '',
        comp.tags.join(' ')
      ].join(' ').toLowerCase();
      components.push(comp);
    });
  }

  function getComponent(id) {
    return components.find((c) => c.id === id) || null;
  }

  function getCategory(id) {
    return categories.find((c) => c.id === id) || null;
  }

  function countInCategory(id) {
    return components.filter((c) => c.cat === id).length;
  }

  /* ---------------- search & sorting ---------------- */

  function search(query, opts) {
    opts = opts || {};
    const q = String(query || '').trim().toLowerCase();
    let list = components.slice();

    if (opts.cat && opts.cat !== 'all') list = list.filter((c) => c.cat === opts.cat);
    if (opts.tag) list = list.filter((c) => c.tags.includes(opts.tag));

    if (q) {
      const words = q.split(/\s+/).filter(Boolean);
      list = list.filter((c) => words.every((w) => c.search.includes(w)));
      list.sort((a, b) => score(b, q) - score(a, q));
    } else {
      list = sortList(list, opts.sort || 'popular');
    }
    return list;
  }

  function score(c, q) {
    let s = 0;
    if (c.name.toLowerCase().startsWith(q)) s += 40;
    if (c.name.toLowerCase().includes(q)) s += 20;
    if (c.tags.join(' ').includes(q)) s += 8;
    return s + c.pop / 10;
  }

  function sortList(list, mode) {
    const arr = list.slice();
    if (mode === 'new') {
      arr.sort((a, b) => b.added.localeCompare(a.added) || b.pop - a.pop);
    } else if (mode === 'alpha') {
      arr.sort((a, b) => a.name.localeCompare(b.name, 'en'));
    } else {
      arr.sort((a, b) => b.pop - a.pop || b.added.localeCompare(a.added));
    }
    return arr;
  }

  /* ---------------- favorites ---------------- */

  let favorites = loadFavorites();

  function loadFavorites() {
    try {
      const raw = localStorage.getItem(FAV_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : []);
    } catch (err) {
      console.warn('FORMA: не удалось прочитать избранное', err);
      return new Set();
    }
  }

  function saveFavorites() {
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify(Array.from(favorites)));
    } catch (err) {
      console.warn('FORMA: не удалось сохранить избранное', err);
    }
  }

  function isFavorite(id) { return favorites.has(id); }

  function toggleFavorite(id) {
    if (!getComponent(id)) return false;
    const added = !favorites.has(id);
    if (added) favorites.add(id); else favorites.delete(id);
    saveFavorites();
    document.dispatchEvent(new CustomEvent('forma:favorites', { detail: { id, added } }));
    return added;
  }

  function favoriteIds() { return Array.from(favorites); }

  function favoriteComponents() {
    return components.filter((c) => favorites.has(c.id));
  }

  /* ---------------- clipboard ---------------- */

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      ta.remove();
      return ok;
    }
  }

  /* ---------------- toasts ---------------- */

  function toast(message, opts) {
    opts = opts || {};
    const box = document.querySelector('[data-toasts]');
    if (!box) return;
    const node = document.createElement('div');
    node.className = 'toast' + (opts.tone === 'clay' ? ' toast--clay' : '');
    node.innerHTML = '<span class="toast__dot"></span><span>' + escapeHtml(message) + '</span>';
    box.appendChild(node);
    const life = opts.duration || 2600;
    setTimeout(() => {
      node.classList.add('is-out');
      setTimeout(() => node.remove(), 320);
    }, life);
  }

  /* ---------------- utils ---------------- */

  const MONTHS = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];

  function formatDate(iso) {
    if (!iso) return '';
    const d = new Date(iso + 'T00:00:00');
    if (isNaN(d)) return iso;
    return d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear();
  }

  function plural(n, one, few, many) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few;
    return many;
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function debounce(fn, wait) {
    let t;
    return function () {
      const args = arguments;
      clearTimeout(t);
      t = setTimeout(() => fn.apply(this, args), wait);
    };
  }

  function params(str) {
    const out = {};
    String(str || '').replace(/^\?/, '').split('&').forEach((pair) => {
      if (!pair) return;
      const i = pair.indexOf('=');
      const k = decodeURIComponent(i < 0 ? pair : pair.slice(0, i));
      const v = i < 0 ? '' : decodeURIComponent(pair.slice(i + 1));
      out[k] = v;
    });
    return out;
  }

  function scrollTop(smooth) {
    window.scrollTo({ top: 0, behavior: smooth === false ? 'auto' : 'smooth' });
  }

  /* ---------------- public ---------------- */

  return {
    addCategories, addComponents,
    getComponent, getCategory, countInCategory,
    search, sortList,
    isFavorite, toggleFavorite, favoriteIds, favoriteComponents,
    copy, toast,
    formatDate, plural, escapeHtml, debounce, params, scrollTop,
    get components() { return components; },
    get categories() { return categories; }
  };
})();
