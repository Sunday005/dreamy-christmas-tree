/* core/exporter.js
 * 一键打包导出客户专属单文件 HTML
 * 严禁 fetch：通过 fn.toString() 拼接 createAudio / createRuntime / 当前主题工厂 + CONFIG(JSON)
 * 导出文件完全不含工作台代码
 */
window.XmasStudio = window.XmasStudio || {};
window.XmasStudio.exporter = (function () {
  'use strict';
  var XS = window.XmasStudio;

  function factoryName(themeId) { return 'createTheme' + String(themeId || '').replace(/^theme/, ''); }

  function escHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function safeJSON(o) {
    return JSON.stringify(o)
      .replace(/</g, '\\u003c').replace(/>/g, '\\u003e')
      .replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
  }
  function src(fn) { return fn.toString().replace(/<\/(script)/gi, '<\\/$1'); }

  function cleanConfig(cfg) {
    var c = JSON.parse(JSON.stringify(cfg || {}));
    c.ornaments = (c.ornaments || []).slice(0, 6).map(function (o) {
      return { text: String(o.text || ''), photo: o.photo || '' };
    });
    return c;
  }

  function build(cfg) {
    var fname = factoryName(cfg.themeId);
    var themeFn = XS[fname];
    if (typeof themeFn !== 'function') throw new Error('\u4e3b\u9898\u672a\u52a0\u8f7d\uff1a' + fname);
    if (typeof XS.createAudio !== 'function' || typeof XS.createRuntime !== 'function') throw new Error('\u6838\u5fc3\u5f15\u64ce\u672a\u52a0\u8f7d');
    var conf = cleanConfig(cfg);
    var title = (conf.title || '\u5723\u8bde\u5feb\u4e50') + (conf.to ? ' \u00b7 To ' + conf.to : '');
    var js = [
      '(function(){',
      '"use strict";',
      'var createAudio = ' + src(XS.createAudio) + ';',
      'var createRuntime = ' + src(XS.createRuntime) + ';',
      'var createTheme = ' + src(themeFn) + ';',
      'var CONFIG = ' + safeJSON(conf) + ';',
      'function boot(){',
      '  try {',
      '    var host = document.getElementById("app");',
      '    createRuntime().mount(host, createTheme(), CONFIG, createAudio(), { standalone: true });',
      '  } catch (e) { if (window.console) console.error(e); }',
      '}',
      'if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();',
      '})();'
    ].join('\n');

    return [
      '<!DOCTYPE html>',
      '<html lang="zh-CN">',
      '<head>',
      '<meta charset="utf-8">',
      '<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,minimum-scale=1,user-scalable=no,viewport-fit=cover">',
      '<meta name="format-detection" content="telephone=no">',
      '<meta name="apple-mobile-web-app-capable" content="yes">',
      '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">',
      '<meta name="theme-color" content="#05040f">',
      '<title>' + escHtml(title) + '</title>',
      '<style>',
      'html,body{margin:0;padding:0;width:100%;height:100%;overflow:hidden;background:#05040f;overscroll-behavior:none;-webkit-text-size-adjust:100%;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}',
      '#app{position:fixed;left:0;top:0;width:100%;height:100vh;height:100dvh;overflow:hidden;touch-action:none}',
      '</style>',
      '</head>',
      '<body>',
      '<div id="app"></div>',
      '<script>',
      js,
      '</script>',
      '</body>',
      '</html>'
    ].join('\n');
  }

  function fileName(cfg) {
    var n = String((cfg && cfg.to) || '').trim().replace(/[\\\/:*?"<>|\r\n\t]+/g, '').slice(0, 40);
    return (n || '\u5ba2\u6237') + '_\u4e13\u5c5e\u5723\u8bde\u6811.html';
  }

  function size(cfg) {
    var html = build(cfg);
    return window.Blob ? new Blob([html]).size : html.length;
  }

  function download(cfg) {
    var html = build(cfg);
    var blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    var name = fileName(cfg);
    if (window.navigator && window.navigator.msSaveOrOpenBlob) { window.navigator.msSaveOrOpenBlob(blob, name); return; }
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = name; a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(url); if (a.parentNode) a.parentNode.removeChild(a); }, 2000);
    return name;
  }

  return { build: build, size: size, download: download, fileName: fileName, factoryName: factoryName };
})();
