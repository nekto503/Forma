/* ============================================================
   FORMA — lightweight syntax highlighting
   Подсветка HTML / CSS / JS без внешних зависимостей.
   ============================================================ */

window.FORMAHighlight = (function () {
  'use strict';

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function wrap(cls, text) {
    return '<span class="tok-' + cls + '">' + esc(text) + '</span>';
  }

  /* ---------------- HTML ---------------- */

  const TAG_RE = /<!--[\s\S]*?-->|<\/?[a-zA-Z][\w:-]*(?:\s[^<>]*?)?\/?>/g;

  function highlightAttrs(str) {
    return str.replace(/([a-zA-Z_:][-\w:.]*)(\s*=\s*)("[^"]*"|'[^']*'|[^\s"'=<>`]+)?/g, function (m, name, eq, value) {
      let out = wrap('attr', name);
      if (eq) out += esc(eq);
      if (value) {
        const isString = value[0] === '"' || value[0] === "'";
        out += isString ? wrap('str', value) : wrap('val', value);
      }
      return out;
    });
  }

  function html(code) {
    let result = '';
    let last = 0;
    let m;
    TAG_RE.lastIndex = 0;
    while ((m = TAG_RE.exec(code))) {
      result += esc(code.slice(last, m.index));
      const tag = m[0];
      if (tag.startsWith('<!--')) {
        result += wrap('com', tag);
      } else {
        const parts = tag.match(/^(<\/?)([a-zA-Z][\w:-]*)([\s\S]*?)(\/?>)$/);
        if (!parts) {
          result += esc(tag);
        } else {
          result += wrap('punc', parts[1]);
          result += wrap('tag', parts[2]);
          result += highlightAttrs(parts[3]);
          result += wrap('punc', parts[4]);
        }
      }
      last = m.index + tag.length;
    }
    result += esc(code.slice(last));
    return result;
  }

  /* ---------------- CSS ---------------- */

  function cssValue(value) {
    let out = '';
    const re = /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(#[0-9a-fA-F]{3,8}\b)|(-?\d*\.?\d+(?:px|rem|em|%|s|ms|deg|vh|vw|fr|ch)?)|([a-zA-Z-]+)(?=\()|(!important)/g;
    let last = 0;
    let m;
    while ((m = re.exec(value))) {
      out += esc(value.slice(last, m.index));
      if (m[1]) out += wrap('str', m[1]);
      else if (m[2]) out += wrap('num', m[2]);
      else if (m[3]) out += wrap('num', m[3]);
      else if (m[4]) out += wrap('fn', m[4]);
      else if (m[5]) out += wrap('kw', m[5]);
      last = m.index + m[0].length;
    }
    out += esc(value.slice(last));
    return out;
  }

  function css(code) {
    let out = '';
    let i = 0;
    let buffer = '';
    let depth = 0;
    const n = code.length;

    function flush() {
      const text = buffer;
      buffer = '';
      if (!text || !text.trim()) {
        out += esc(text);
        return;
      }
      const indentMatch = text.match(/^(\s*)([\s\S]*)$/);
      const indent = indentMatch[1];
      const body = indentMatch[2];
      if (body.startsWith('@')) {
        out += esc(indent) + wrap('kw', body);
      } else if (depth === 0) {
        out += esc(indent) + wrap('sel', body);
      } else {
        const idx = body.indexOf(':');
        if (idx > -1 && !body.includes('{')) {
          out += esc(indent) + wrap('prop', body.slice(0, idx)) + wrap('punc', ':') + cssValue(body.slice(idx + 1));
        } else {
          out += esc(text);
        }
      }
    }

    while (i < n) {
      const ch = code[i];
      if (ch === '/' && code[i + 1] === '*') {
        flush();
        const end = code.indexOf('*/', i + 2);
        const stop = end === -1 ? n : end + 2;
        out += wrap('com', code.slice(i, stop));
        i = stop;
      } else if (ch === '"' || ch === "'") {
        flush();
        let j = i + 1;
        while (j < n && code[j] !== ch) {
          if (code[j] === '\\') j++;
          j++;
        }
        out += wrap('str', code.slice(i, j + 1));
        i = j + 1;
      } else if (ch === '{') {
        flush();
        out += wrap('punc', '{');
        depth++;
        i++;
      } else if (ch === '}') {
        flush();
        out += wrap('punc', '}');
        depth = Math.max(0, depth - 1);
        i++;
      } else if (ch === ';') {
        flush();
        out += wrap('punc', ';');
        i++;
      } else {
        buffer += ch;
        i++;
      }
    }
    flush();
    return out;
  }

  /* ---------------- JavaScript ---------------- */

  const JS_RE = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*)|('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`)|(\b(?:const|let|var|function|return|if|else|for|of|in|new|class|this|true|false|null|undefined|typeof|async|await|try|catch|finally|throw|switch|case|break|continue|while|do|delete|instanceof|void|yield|import|export|default|from)\b)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)(?=\s*\()|([+\-*/%=<>!&|?:]+)/g;

  function js(code) {
    let out = '';
    let last = 0;
    let m;
    JS_RE.lastIndex = 0;
    while ((m = JS_RE.exec(code))) {
      out += esc(code.slice(last, m.index));
      if (m[1]) out += wrap('com', m[1]);
      else if (m[2]) out += wrap('str', m[2]);
      else if (m[3]) out += wrap('kw', m[3]);
      else if (m[4]) out += wrap('num', m[4]);
      else if (m[5]) out += wrap('fn', m[5]);
      else if (m[6]) out += wrap('op', m[6]);
      last = m.index + m[0].length;
    }
    out += esc(code.slice(last));
    return out;
  }

  function highlight(code, lang) {
    if (lang === 'html') return html(code);
    if (lang === 'css') return css(code);
    if (lang === 'js') return js(code);
    return esc(code);
  }

  return { highlight: highlight, escape: esc };
})();
