/* core/share.js
 * 零外部依赖的 URL 哈希配置压缩与编解码工具（用于静态网页一键生成微信直开分享链接）
 * 挂载到 window.XmasStudio.share
 */
window.XmasStudio = window.XmasStudio || {};
window.XmasStudio.share = (function () {
  'use strict';

  var VALID_THEMES = { theme01: 1, theme02: 1, theme03: 1, theme04: 1, theme05: 1, theme06: 1 };

  function bytesToB64Url(bytes) {
    var bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function b64UrlToBytes(str) {
    var b64 = str.replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    var bin = atob(b64);
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function strToUtf8(str) {
    if (window.TextEncoder) return new TextEncoder().encode(str);
    var utf8 = unescape(encodeURIComponent(str));
    var out = new Uint8Array(utf8.length);
    for (var i = 0; i < utf8.length; i++) out[i] = utf8.charCodeAt(i);
    return out;
  }

  function utf8ToStr(bytes) {
    if (window.TextDecoder) return new TextDecoder('utf-8').decode(bytes);
    var bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return decodeURIComponent(escape(bin));
  }

  function packConfig(cfg) {
    cfg = cfg || {};
    var ring = cfg.ring || {};
    var orns = Array.isArray(cfg.ornaments) ? cfg.ornaments : [];
    var oList = [];
    for (var i = 0; i < Math.min(6, orns.length); i++) {
      oList.push(String((orns[i] && orns[i].text) || '').slice(0, 200));
    }
    if (!oList.length) oList.push('圣诞快乐呀');
    var slim = {
      t: VALID_THEMES[cfg.themeId] ? cfg.themeId : 'theme04',
      ti: String(cfg.title || '圣诞快乐').slice(0, 40),
      to: String(cfg.to || '').slice(0, 40),
      fr: String(cfg.from || '').slice(0, 40),
      m: String(cfg.message || '').slice(0, 800),
      mu: cfg.music === false ? 0 : 1,
      re: ring.enabled === false ? 0 : 1,
      rt: String(ring.text || '').slice(0, 80),
      rs: Math.round((ring.speed == null ? 1 : +ring.speed) * 10) / 10,
      o: oList
    };
    return JSON.stringify(slim);
  }

  function unpackConfig(jsonStr) {
    var d = JSON.parse(jsonStr);
    if (!d || typeof d !== 'object') return null;
    var orns = [];
    if (Array.isArray(d.o)) {
      for (var i = 0; i < Math.min(6, d.o.length); i++) {
        orns.push({ text: String(d.o[i] || ''), photo: '' });
      }
    }
    if (!orns.length) orns.push({ text: '圣诞快乐呀', photo: '' });
    return {
      themeId: VALID_THEMES[d.t] ? d.t : 'theme04',
      title: typeof d.ti === 'string' ? d.ti : '圣诞快乐',
      to: typeof d.to === 'string' ? d.to : '',
      from: typeof d.fr === 'string' ? d.fr : '',
      message: typeof d.m === 'string' ? d.m : '',
      music: d.mu !== 0,
      ring: {
        enabled: d.re !== 0,
        text: typeof d.rt === 'string' ? d.rt : '',
        speed: typeof d.rs === 'number' && !isNaN(d.rs) ? d.rs : 1
      },
      ornaments: orns
    };
  }

  function compressRaw(bytes) {
    if (typeof CompressionStream !== 'function') return Promise.resolve(null);
    try {
      var cs = new CompressionStream('deflate-raw');
      var writer = cs.writable.getWriter();
      writer.write(bytes);
      writer.close();
      return new Response(cs.readable).arrayBuffer().then(function (ab) {
        return new Uint8Array(ab);
      }).catch(function () { return null; });
    } catch (e) {
      return Promise.resolve(null);
    }
  }

  function decompressRaw(bytes) {
    if (typeof DecompressionStream !== 'function') return Promise.reject(new Error('No DecompressionStream'));
    var ds = new DecompressionStream('deflate-raw');
    var writer = ds.writable.getWriter();
    writer.write(bytes);
    writer.close();
    return new Response(ds.readable).arrayBuffer().then(function (ab) {
      return new Uint8Array(ab);
    });
  }

  function encode(cfg) {
    var raw = strToUtf8(packConfig(cfg));
    var plainToken = 'p.' + bytesToB64Url(raw);
    return compressRaw(raw).then(function (zBytes) {
      if (zBytes && zBytes.length + 2 < raw.length) {
        return 'z.' + bytesToB64Url(zBytes);
      }
      return plainToken;
    });
  }

  function decode(token) {
    if (!token || typeof token !== 'string') return Promise.resolve(null);
    try {
      if (token.indexOf('z.') === 0) {
        var zb = b64UrlToBytes(token.slice(2));
        return decompressRaw(zb).then(function (raw) {
          return unpackConfig(utf8ToStr(raw));
        }).catch(function () { return null; });
      }
      if (token.indexOf('p.') === 0) {
        var pb = b64UrlToBytes(token.slice(2));
        return Promise.resolve(unpackConfig(utf8ToStr(pb)));
      }
      return Promise.resolve(null);
    } catch (e) {
      return Promise.resolve(null);
    }
  }

  function parseHash(hashStr) {
    var h = hashStr != null ? String(hashStr) : (window.location.hash || '');
    var m = h.match(/(?:^#|&)x=([zp]\.[A-Za-z0-9\-_]+)/);
    if (!m) return Promise.resolve(null);
    return decode(m[1]);
  }

  function buildUrl(cfg) {
    return encode(cfg).then(function (tok) {
      var base = window.location.href.split('#')[0];
      return base + '#x=' + tok;
    });
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () {
        return fallbackCopy(text);
      });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return !!ok;
    } catch (e) {
      return false;
    }
  }

  return {
    encode: encode,
    decode: decode,
    parseHash: parseHash,
    buildUrl: buildUrl,
    copyText: copyText
  };
})();
