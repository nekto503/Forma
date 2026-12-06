/* ============================================================
   FORMA — preview engine
   Каждый компонент рендерится в изолированном Shadow DOM.
   ============================================================ */

window.FORMA_Preview = (function () {
  'use strict';

  const BASE_CSS = `
:host{
  display:block;
  height:100%;
  color:#1D1B17;
  font-family:'IBM Plex Sans','Segoe UI',system-ui,sans-serif;
  font-size:14px;
  line-height:1.5;
  -webkit-font-smoothing:antialiased;
}
*,*::before,*::after{box-sizing:border-box}
h1,h2,h3,h4,p,blockquote,figure{margin:0}
a{color:inherit}
button{font:inherit;color:inherit}
img,svg{display:block;max-width:100%}
.demo{
  position:relative;
  width:100%;
  height:100%;
  overflow:hidden;
}
.demo--center{display:flex;align-items:center;justify-content:center;padding:24px}
.demo--top{display:flex;align-items:flex-start;justify-content:center;padding:20px}
.demo--fill{display:grid;place-items:center;padding:14px}
`;

  function mount(host, comp) {
    if (!host || !comp) return;
    host.innerHTML = '';
    const shadow = host.shadowRoot || host.attachShadow({ mode: 'open' });
    shadow.innerHTML =
      '<style>' + BASE_CSS + '\n' + (comp.css || '') + '</style>' +
      '<div class="demo demo--' + (comp.fit || 'center') + '">' + (comp.html || '') + '</div>';

    if (comp.js) {
      try {
        const fn = new Function('root', '"use strict";\n' + comp.js);
        fn(shadow);
      } catch (err) {
        console.error('FORMA · preview error [' + comp.id + ']', err);
        host.setAttribute('data-preview-error', '1');
      }
    }

    fitPreview(host, comp);
  }

  /* Вписывает широкие компоненты в узкие карточки каталога */
  function fitPreview(host, comp) {
    if (comp.fit && comp.fit !== 'center') return;

    const measure = () => {
      const shadow = host.shadowRoot;
      if (!shadow) return;
      const demo = shadow.querySelector('.demo');
      if (!demo) return;
      const kids = Array.from(demo.children);
      if (!kids.length) return;
      const widest = kids.reduce((max, kid) => Math.max(max, kid.offsetWidth), 0);
      const avail = host.clientWidth;
      if (!widest || !avail) return;
      const scale = Math.min(1, (avail - 4) / widest);
      if (scale < 0.995) {
        host.style.transform = 'scale(' + scale.toFixed(3) + ')';
        host.style.transformOrigin = 'center';
        host.dataset.scaled = '1';
      } else {
        host.style.transform = '';
        delete host.dataset.scaled;
      }
    };

    requestAnimationFrame(measure);

    if (window.ResizeObserver) {
      if (host.__pvObserver) host.__pvObserver.disconnect();
      host.__pvObserver = new ResizeObserver(measure);
      host.__pvObserver.observe(host);
    }
  }

  function mountAll(scope) {
    (scope || document).querySelectorAll('[data-pv]').forEach((host) => {
      const comp = FORMA.getComponent(host.dataset.pv);
      if (comp) mount(host, comp);
    });
  }

  function wrappedJS(comp) {
    if (!comp.js) return '';
    return '/* root — корневой элемент компонента */\n(function () {\n  const root = document.querySelector(\'.demo\');\n\n' +
      comp.js.split('\n').map((line) => line ? '  ' + line : line).join('\n') +
      '\n})();\n';
  }

  /* ---------------- formatting ---------------- */

  const BLOCK_TAGS = /^(div|section|article|header|footer|aside|nav|ul|ol|li|table|thead|tbody|tr|form|fieldset|dl|blockquote|figure|p|h[1-6]|style|script|template|canvas|pre|main)$/i;

  function formatHTML(src) {
    const tokens = src.match(/<!--[\s\S]*?-->|<\/?[a-zA-Z][^>]*>|[^<]+/g) || [];
    const out = [];
    let depth = 0;
    let line = '';

    function flush() {
      if (line.trim()) out.push('  '.repeat(depth) + line.trim());
      line = '';
    }

    tokens.forEach((tok) => {
      if (tok.startsWith('<!--')) {
        flush();
        out.push('  '.repeat(depth) + tok);
        return;
      }
      if (tok[0] === '<') {
        const closing = tok.startsWith('</');
        const name = (tok.match(/^<\/?([\w-]+)/) || [])[1] || '';
        const selfClosing = /\/>$/.test(tok);
        const inline = !BLOCK_TAGS.test(name);

        if (closing) depth = Math.max(0, depth - 1);
        if (inline) {
          line += tok;
        } else {
          flush();
          out.push('  '.repeat(depth) + tok);
          if (!closing && !selfClosing) depth++;
        }
      } else {
        line += tok.replace(/\s+/g, ' ');
      }
    });
    flush();
    return out.join('\n');
  }

  function formatCSS(src) {
    const raw = src
      .replace(/\s*\{\s*/g, ' {\n')
      .replace(/;\s*/g, ';\n')
      .replace(/\s*\}\s*/g, '\n}\n')
      .trim();
    let depth = 0;
    return raw.split('\n').map((row) => {
      const line = row.trim();
      if (!line) return '';
      if (line.startsWith('}')) depth = Math.max(0, depth - 1);
      const out = '  '.repeat(depth) + line;
      if (line.endsWith('{')) depth++;
      return out;
    }).filter((l, i, arr) => l !== '' || (arr[i - 1] !== '' && i > 0)).join('\n');
  }

  function format(code, lang) {
    if (lang === 'html') return formatHTML(code);
    if (lang === 'css') return formatCSS(code);
    return code;
  }

  function sourceCode(comp, lang) {
    if (lang === 'html') return formatHTML(comp.html || '');
    if (lang === 'css') return formatCSS(comp.css || '');
    return (comp.js || '').trim();
  }

  /* Готовый сниппет для вставки в проект */
  function fullCode(comp) {
    const parts = [];
    parts.push('<!-- FORMA · ' + comp.name + ' -->');
    parts.push(formatHTML(comp.html || '').trim());
    if ((comp.css || '').trim()) {
      parts.push('<style>\n' + formatCSS(comp.css).trim() + '\n</style>');
    }
    if (comp.js.trim()) {
      parts.push('<script>\n' + wrappedJS(comp).trim() + '\n</script>');
    }
    return parts.join('\n\n') + '\n';
  }

  function standalone(comp) {
    const pageCSS = `body{margin:0;min-height:100vh;display:grid;place-items:center;background:#F4EEE4;padding:40px 20px;font-family:'IBM Plex Sans',system-ui,sans-serif;color:#1D1B17}
*,*::before,*::after{box-sizing:border-box}
h1,h2,h3,p{margin:0}
button{font:inherit;color:inherit}
.demo{width:100%;max-width:760px}
.demo-credit{position:fixed;left:16px;bottom:12px;font:10px/1.4 'IBM Plex Mono',monospace;letter-spacing:.1em;text-transform:uppercase;color:#756E61}
.demo-credit a{color:#1D1B17}`;

    return '<!doctype html>\n<html lang="ru">\n<head>\n<meta charset="utf-8">\n' +
      '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
      '<title>' + comp.name + ' — FORMA</title>\n' +
      '<style>\n' + pageCSS + '\n\n' + formatCSS(comp.css).trim() + '\n</style>\n' +
      '</head>\n<body>\n<div class="demo">\n' + formatHTML(comp.html || '').trim() + '\n</div>\n' +
      (comp.js.trim() ? '<script>\n' + wrappedJS(comp).trim() + '\n</script>\n' : '') +
      '<div class="demo-credit">FORMA · свободная библиотека компонентов</div>\n' +
      '</body>\n</html>\n';
  }

  function readme(comp) {
    return [
      'FORMA · ' + comp.name,
      'Категория: ' + ((FORMA.getCategory(comp.cat) || {}).name || comp.cat),
      'Страница: forma.dev/#/component/' + comp.id,
      '',
      'Использование',
      '1. Откройте index.html в браузере — компонент работает без сборки.',
      '2. Перенесите разметку из index.html в свой проект.',
      '3. Сохраните стили из style.css и скрипт из script.js.',
      '4. Скрипт инициализируется относительно элемента .demo — замените селектор на свой корень.',
      '',
      'Лицензия MIT. Атрибуция не требуется.'
    ].join('\n');
  }

  function files(comp) {
    const script = comp.js.trim()
      ? '/* FORMA · ' + comp.name + ' */\n' + wrappedJS(comp)
      : '/* Компоненту не нужен JavaScript */\n';

    return [
      { name: 'index.html', content: standalone(comp) },
      { name: 'style.css', content: '/* FORMA · ' + comp.name + ' */\n' + formatCSS(comp.css).trim() + '\n' },
      { name: 'script.js', content: script },
      { name: 'README.txt', content: readme(comp) }
    ];
  }

  return {
    mount: mount,
    mountAll: mountAll,
    fullCode: fullCode,
    standalone: standalone,
    files: files,
    wrappedJS: wrappedJS,
    sourceCode: sourceCode,
    formatHTML: formatHTML,
    formatCSS: formatCSS
  };
})();
