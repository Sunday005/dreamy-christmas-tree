/* core/runtime.js
 * 通用 Canvas 渲染调度器 / 入场时间轴 / 3 大通用互动 / 移动端适配
 * 自包含工厂函数：不依赖任何外部闭包，可被 exporter 通过 toString() 原样打包
 *
 * 主题对象约定（由 createThemeXX() 返回）：
 *   id, name, introDuration, ui{accent,accent2,ink,pulse,hint}, ringStyle{color,glow},
 *   burstColors[[r,g,b]...], ornamentSlots[{u,v}...], layout{tree{cx,baseY,topY,halfW}, gift{x,y,w,h}, ring?}
 *   init(env), resize(env), drawBackground(ctx,env), drawTree(ctx,env),
 *   drawForeground(ctx,env), drawGift(ctx,env), drawOrnament(ctx,x,y,s,i,env,vis)
 */
window.XmasStudio = window.XmasStudio || {};
window.XmasStudio.createRuntime = function () {
  'use strict';
  var PI2 = Math.PI * 2;
  var FONT = '"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans CJK SC","Source Han Sans SC",sans-serif';

  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  var E = {
    clamp: clamp,
    lerp: function (a, b, t) { return a + (b - a) * t; },
    seg: function (t, a, b) { return clamp((t - a) / (b - a), 0, 1); },
    smooth: function (a, b, x) { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); },
    easeOutCubic: function (x) { x = clamp(x, 0, 1); return 1 - Math.pow(1 - x, 3); },
    easeInOutQuart: function (x) { x = clamp(x, 0, 1); return x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2; },
    easeOutBack: function (x) { x = clamp(x, 0, 1); var c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); }
  };

  /* ---------- 发光贴图缓存（多层径向渐变预渲染，保证移动端 60fps） ---------- */
  var spriteCache = {};
  function makeSprite(col, kind) {
    var S = 128, h = S / 2, c = document.createElement('canvas');
    c.width = c.height = S;
    var g = c.getContext('2d');
    var rgb = col[0] + ',' + col[1] + ',' + col[2];
    function rad(stops, r) {
      var grd = g.createRadialGradient(h, h, 0, h, h, r || h);
      for (var i = 0; i < stops.length; i++) grd.addColorStop(stops[i][0], 'rgba(' + rgb + ',' + stops[i][1] + ')');
      g.fillStyle = grd;
      g.fillRect(0, 0, S, S);
    }
    if (kind === 'glow') {
      rad([[0, 1], [0.1, 0.8], [0.25, 0.36], [0.5, 0.11], [0.75, 0.03], [1, 0]]);
    } else if (kind === 'soft') {
      rad([[0, 0.5], [0.3, 0.33], [0.6, 0.12], [0.85, 0.03], [1, 0]]);
    } else if (kind === 'bokeh') {
      rad([[0, 0.16], [0.6, 0.22], [0.8, 0.36], [0.9, 0.2], [1, 0]]);
    } else if (kind === 'spark') {
      g.globalCompositeOperation = 'lighter';
      rad([[0, 1], [0.06, 0.85], [0.16, 0.25], [0.4, 0]]);
      var lg = g.createLinearGradient(0, 0, S, 0);
      lg.addColorStop(0, 'rgba(' + rgb + ',0)'); lg.addColorStop(0.5, 'rgba(' + rgb + ',0.95)'); lg.addColorStop(1, 'rgba(' + rgb + ',0)');
      g.fillStyle = lg; g.fillRect(0, h - 1, S, 2);
      var vg = g.createLinearGradient(0, 0, 0, S);
      vg.addColorStop(0, 'rgba(' + rgb + ',0)'); vg.addColorStop(0.5, 'rgba(' + rgb + ',0.95)'); vg.addColorStop(1, 'rgba(' + rgb + ',0)');
      g.fillStyle = vg; g.fillRect(h - 1, 0, 2, S);
    }
    return c;
  }
  function sprite(col, kind) {
    var k = kind + col[0] + '_' + col[1] + '_' + col[2];
    return spriteCache[k] || (spriteCache[k] = makeSprite(col, kind));
  }
  function drawSprite(ctx, img, x, y, rx, ry, a) {
    if (a <= 0.004 || rx <= 0) return;
    var prev = ctx.globalAlpha;
    ctx.globalAlpha = a > 1 ? 1 : a;
    ctx.drawImage(img, x - rx, y - ry, rx * 2, ry * 2);
    ctx.globalAlpha = prev;
  }
  function rr(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  /* 跨浏览器光学高斯模糊（优先硬件 ctx.filter，不支持时自动退化为双线性金字塔柔化，100% 兼容 iOS/微信） */
  var hasFilterBlur = (function () {
    try {
      var t = document.createElement('canvas'); t.width = t.height = 9;
      var g = t.getContext('2d');
      g.filter = 'blur(2px)';
      if (g.filter !== 'blur(2px)') return false;
      g.fillStyle = '#fff'; g.fillRect(4, 4, 1, 1);
      return g.getImageData(2, 4, 1, 1).data[3] > 0;
    } catch (e) { return false; }
  })();

  function blurSurface(srcCanvas, w, h, radiusPx, dpr) {
    var out = document.createElement('canvas');
    out.width = srcCanvas.width;
    out.height = srcCanvas.height;
    var g = out.getContext('2d');
    if (hasFilterBlur) {
      g.filter = 'blur(' + (radiusPx * (dpr || 1)).toFixed(1) + 'px)';
      g.drawImage(srcCanvas, 0, 0);
      g.filter = 'none';
      g.scale(dpr || 1, dpr || 1);
      return { canvas: out, ctx: g, w: w, h: h };
    }
    var scale = Math.max(0.08, Math.min(0.5, 2.2 / Math.max(1, radiusPx)));
    var tmp = document.createElement('canvas');
    tmp.width = Math.max(2, Math.round(srcCanvas.width * scale));
    tmp.height = Math.max(2, Math.round(srcCanvas.height * scale));
    var tg = tmp.getContext('2d');
    tg.imageSmoothingEnabled = true;
    g.imageSmoothingEnabled = true;
    tg.drawImage(srcCanvas, 0, 0, tmp.width, tmp.height);
    g.drawImage(tmp, 0, 0, out.width, out.height);
    tg.clearRect(0, 0, tmp.width, tmp.height);
    tg.drawImage(out, 0, 0, tmp.width, tmp.height);
    g.clearRect(0, 0, out.width, out.height);
    g.drawImage(tmp, 0, 0, out.width, out.height);
    g.scale(dpr || 1, dpr || 1);
    return { canvas: out, ctx: g, w: w, h: h };
  }

  /* 四芒星光点绘制（绘本与梦幻星河通用） */
  function drawStar4(ctx, x, y, r, rot, col, a) {
    if (a <= 0.01 || r <= 0.5) return;
    ctx.save();
    ctx.translate(x, y);
    if (rot) ctx.rotate(rot);
    ctx.fillStyle = 'rgba(' + col[0] + ',' + col[1] + ',' + col[2] + ',' + Math.min(1, a).toFixed(3) + ')';
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.quadraticCurveTo(r * 0.14, -r * 0.14, r * 0.88, 0);
    ctx.quadraticCurveTo(r * 0.14, r * 0.14, 0, r);
    ctx.quadraticCurveTo(-r * 0.14, r * 0.14, -r * 0.88, 0);
    ctx.quadraticCurveTo(-r * 0.14, -r * 0.14, 0, -r);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  /* 精致六角雪花绘制 */
  function drawSnowflake(ctx, x, y, r, rot, col, a) {
    if (a <= 0.01 || r <= 1) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.strokeStyle = 'rgba(' + col[0] + ',' + col[1] + ',' + col[2] + ',' + Math.min(1, a).toFixed(3) + ')';
    ctx.lineWidth = Math.max(0.8, r * 0.11);
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (var i = 0; i < 6; i++) {
      var ang = i * Math.PI / 3, ca = Math.cos(ang), sa = Math.sin(ang);
      ctx.moveTo(0, 0);
      ctx.lineTo(ca * r, sa * r);
      for (var k = 1; k <= 2; k++) {
        var d = r * (k === 1 ? 0.48 : 0.74), bl = r * (k === 1 ? 0.30 : 0.20);
        var bx = ca * d, by = sa * d;
        var a1 = ang + 0.62, a2 = ang - 0.62;
        ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(a1) * bl, by + Math.sin(a1) * bl);
        ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(a2) * bl, by + Math.sin(a2) * bl);
      }
    }
    ctx.stroke();
    ctx.restore();
  }

  /* 3D 等轴透视立体礼盒（支持萌系缎面/彩虹马卡龙 与 空灵半透明内发光水晶礼盒） */
  function drawIsoGift(ctx, env, o) {
    var x = o.x, y = o.y, w = o.w, h = o.h;
    var a = o.alpha == null ? 1 : o.alpha;
    if (a <= 0.005) return;
    var lid = o.lid || 0;
    var crystal = !!o.crystal;
    var hw = w * 0.50;
    var skew = h * 0.21;
    var bodyH = h * 0.60;
    var byTop = y - h * 0.16;
    var byBot = byTop + bodyH;

    ctx.save();
    /* 1. 底部阴影或发光光池 */
    if (crystal) {
      var gc = o.glowCol || [255, 194, 106];
      ctx.globalCompositeOperation = 'source-over';
      var csg = ctx.createRadialGradient(x, byBot + skew * 0.78, 2, x, byBot + skew * 0.78, w * 0.92);
      csg.addColorStop(0, 'rgba(255,214,142,' + (0.42 * a).toFixed(3) + ')');
      csg.addColorStop(0.55, 'rgba(255,190,108,' + (0.16 * a).toFixed(3) + ')');
      csg.addColorStop(1, 'rgba(255,190,108,0)');
      ctx.fillStyle = csg;
      ctx.beginPath();
      ctx.ellipse(x, byBot + skew * 0.78, w * 0.92, skew * 1.35, 0, 0, PI2);
      ctx.fill();
      ctx.globalCompositeOperation = 'lighter';
      env.haze(ctx, x, byBot + skew * 0.65, w * 1.05, skew * 1.6, gc, a * (0.28 + (o.breath || 0) * 0.12));
    } else if (o.shadow !== false) {
      ctx.globalCompositeOperation = 'source-over';
      var sg = ctx.createRadialGradient(x, byBot + skew * 0.85, 2, x, byBot + skew * 0.85, w * 0.78);
      sg.addColorStop(0, o.shadowCol || 'rgba(54,32,68,0.34)');
      sg.addColorStop(0.65, 'rgba(54,32,68,0.10)');
      sg.addColorStop(1, 'rgba(54,32,68,0)');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.ellipse(x, byBot + skew * 0.85, w * 0.78, skew * 1.15, 0, 0, PI2);
      ctx.fill();
    }

    /* 2. 水晶盒后壁与内部璀璨暖光核心 */
    if (crystal) {
      var ic = o.coreCol || [255, 224, 156];
      var oc = o.glowCol || [255, 182, 88];
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = a * 0.28;
      ctx.fillStyle = o.tintBack || 'rgba(185,215,255,0.45)';
      ctx.beginPath();
      ctx.moveTo(x, byTop - skew);
      ctx.lineTo(x + hw, byTop);
      ctx.lineTo(x + hw, byBot);
      ctx.lineTo(x, byBot + skew);
      ctx.lineTo(x - hw, byBot);
      ctx.lineTo(x - hw, byTop);
      ctx.closePath();
      ctx.fill();

      /* 内部火焰般温暖琥珀星核（凝聚于盒心偏下，避免冲白顶部蝴蝶结） */
      ctx.globalCompositeOperation = 'source-over';
      var ig = ctx.createRadialGradient(x, byTop + bodyH * 0.56, 1, x, byTop + bodyH * 0.56, w * 0.50);
      ig.addColorStop(0, 'rgba(255,248,220,' + (0.95 * a).toFixed(3) + ')');
      ig.addColorStop(0.35, 'rgba(' + ic[0] + ',' + ic[1] + ',' + ic[2] + ',' + (0.78 * a).toFixed(3) + ')');
      ig.addColorStop(0.72, 'rgba(' + oc[0] + ',' + oc[1] + ',' + oc[2] + ',' + (0.34 * a).toFixed(3) + ')');
      ig.addColorStop(1, 'rgba(32,42,82,0)');
      ctx.fillStyle = ig;
      ctx.beginPath();
      ctx.arc(x, byTop + bodyH * 0.56, w * 0.50, 0, PI2);
      ctx.fill();

      ctx.globalCompositeOperation = 'lighter';
      env.glow(ctx, x, byTop + bodyH * 0.60, w * 0.44, oc, a * 0.62);
      for (var sp = 0; sp < 8; sp++) {
        var sa = sp * 1.7 + env.t * 1.4;
        var sx2 = x + Math.cos(sa) * hw * 0.48;
        var sy2 = byTop + bodyH * (0.36 + 0.42 * ((sp * 0.37) % 1)) + Math.sin(sa) * 3;
        env.glow(ctx, sx2, sy2, 4.0, ic, a * (0.42 + 0.42 * Math.sin(env.t * 3 + sp)));
      }
    }

    /* 3. 左前侧面 & 右前侧面 */
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = a;

    /* 左面 (x-hw, byTop) -> (x, byTop+skew) -> (x, byBot+skew) -> (x-hw, byBot) */
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x - hw, byTop);
    ctx.lineTo(x, byTop + skew);
    ctx.lineTo(x, byBot + skew);
    ctx.lineTo(x - hw, byBot);
    ctx.closePath();
    if (crystal) {
      var clg = ctx.createLinearGradient(x - hw, byTop, x, byBot + skew);
      clg.addColorStop(0, o.leftTop || 'rgba(225,244,255,0.42)');
      clg.addColorStop(0.55, 'rgba(185,214,255,0.16)');
      clg.addColorStop(1, o.leftBot || 'rgba(255,220,178,0.34)');
      ctx.fillStyle = clg;
      ctx.fill();
    } else if (o.stripes) {
      ctx.clip();
      var stCols = o.stripes;
      for (var s1 = 0; s1 < 4; s1++) {
        ctx.fillStyle = stCols[s1 % stCols.length];
        var x0 = x - hw + (hw * s1 / 4);
        ctx.beginPath();
        ctx.moveTo(x0, byTop - 10);
        ctx.lineTo(x0 + hw / 4 + 1, byTop - 10);
        ctx.lineTo(x0 + hw / 4 + 1, byBot + skew + 10);
        ctx.lineTo(x0, byBot + skew + 10);
        ctx.closePath();
        ctx.fill();
      }
    } else {
      var slg = ctx.createLinearGradient(x - hw, byTop, x, byBot + skew);
      slg.addColorStop(0, o.leftTop || '#ffdce6');
      slg.addColorStop(1, o.leftBot || '#eba8bc');
      ctx.fillStyle = slg;
      ctx.fill();
    }
    ctx.restore();

    /* 右面 (x, byTop+skew) -> (x+hw, byTop) -> (x+hw, byBot) -> (x, byBot+skew) */
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x, byTop + skew);
    ctx.lineTo(x + hw, byTop);
    ctx.lineTo(x + hw, byBot);
    ctx.lineTo(x, byBot + skew);
    ctx.closePath();
    if (crystal) {
      var crg = ctx.createLinearGradient(x, byTop + skew, x + hw, byBot);
      crg.addColorStop(0, o.rightTop || 'rgba(205,228,255,0.30)');
      crg.addColorStop(0.55, 'rgba(162,190,248,0.14)');
      crg.addColorStop(1, o.rightBot || 'rgba(255,208,162,0.28)');
      ctx.fillStyle = crg;
      ctx.fill();
    } else if (o.stripes) {
      ctx.clip();
      var stCols2 = o.stripesRight || o.stripes;
      for (var s2 = 0; s2 < 4; s2++) {
        ctx.fillStyle = stCols2[(s2 + 2) % stCols2.length];
        var rx0 = x + (hw * s2 / 4);
        ctx.fillRect(rx0, byTop - 10, hw / 4 + 1, bodyH + skew + 20);
      }
    } else {
      var srg = ctx.createLinearGradient(x, byTop + skew, x + hw, byBot);
      srg.addColorStop(0, o.rightTop || '#f5b8ca');
      srg.addColorStop(1, o.rightBot || '#d6869e');
      ctx.fillStyle = srg;
      ctx.fill();
    }
    ctx.restore();

    /* 4. 左右面中央竖向丝带 */
    var rw = hw * 0.24;
    var ribL = o.ribbonLeft || (crystal ? 'rgba(255,238,208,0.42)' : '#ffe5c4');
    var ribR = o.ribbonRight || (crystal ? 'rgba(255,224,182,0.34)' : '#eec28e');
    ctx.fillStyle = ribL;
    ctx.beginPath();
    ctx.moveTo(x - hw * 0.5 - rw * 0.5, byTop + skew * 0.5 - rw * 0.5 * (skew / hw));
    ctx.lineTo(x - hw * 0.5 + rw * 0.5, byTop + skew * 0.5 + rw * 0.5 * (skew / hw));
    ctx.lineTo(x - hw * 0.5 + rw * 0.5, byBot + skew * 0.5 + rw * 0.5 * (skew / hw));
    ctx.lineTo(x - hw * 0.5 - rw * 0.5, byBot + skew * 0.5 - rw * 0.5 * (skew / hw));
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = ribR;
    ctx.beginPath();
    ctx.moveTo(x + hw * 0.5 - rw * 0.5, byTop + skew * 0.5 + rw * 0.5 * (skew / hw));
    ctx.lineTo(x + hw * 0.5 + rw * 0.5, byTop + skew * 0.5 - rw * 0.5 * (skew / hw));
    ctx.lineTo(x + hw * 0.5 + rw * 0.5, byBot + skew * 0.5 - rw * 0.5 * (skew / hw));
    ctx.lineTo(x + hw * 0.5 - rw * 0.5, byBot + skew * 0.5 + rw * 0.5 * (skew / hw));
    ctx.closePath();
    ctx.fill();

    /* 盒体棱线高光 */
    ctx.strokeStyle = crystal ? (o.edgeCol || 'rgba(235,248,255,0.82)') : (o.edgeCol || 'rgba(130,82,102,0.28)');
    ctx.lineWidth = crystal ? 1.15 : 0.95;
    ctx.beginPath();
    ctx.moveTo(x - hw, byTop); ctx.lineTo(x - hw, byBot); ctx.lineTo(x, byBot + skew); ctx.lineTo(x + hw, byBot); ctx.lineTo(x + hw, byTop);
    ctx.moveTo(x, byTop + skew); ctx.lineTo(x, byBot + skew);
    ctx.stroke();

      if (crystal) {
        ctx.globalCompositeOperation = 'lighter';
        /* 厚水晶内壁折射双边线与斜向反光面 */
        ctx.strokeStyle = 'rgba(255,255,255,0.62)';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(x, byTop + skew); ctx.lineTo(x, byBot + skew);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(220,242,255,0.34)';
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(x - hw + 3.5, byTop + 3); ctx.lineTo(x - hw + 3.5, byBot - 2.5); ctx.lineTo(x - 2, byBot + skew - 3);
        ctx.moveTo(x + hw - 3.5, byTop + 3); ctx.lineTo(x + hw - 3.5, byBot - 2.5); ctx.lineTo(x + 2, byBot + skew - 3);
        ctx.moveTo(x - hw * 0.82, byTop + skew * 0.35); ctx.lineTo(x - hw * 0.22, byBot + skew * 0.72);
        ctx.moveTo(x + hw * 0.76, byTop + skew * 0.35); ctx.lineTo(x + hw * 0.28, byBot + skew * 0.68);
        ctx.stroke();
      }

    /* 开盒迸发暖金体积光柱 */
    if (lid > 0.01) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      var bmg = ctx.createLinearGradient(0, byTop + skew, 0, byTop - h * 2.1);
      bmg.addColorStop(0, 'rgba(255,222,152,' + (0.52 * lid * a).toFixed(3) + ')');
      bmg.addColorStop(1, 'rgba(255,222,152,0)');
      ctx.fillStyle = bmg;
      ctx.beginPath();
      ctx.moveTo(x - hw * 0.85, byTop);
      ctx.lineTo(x, byTop + skew);
      ctx.lineTo(x + hw * 0.85, byTop);
      ctx.lineTo(x + w * 0.92, byTop - h * 2.1);
      ctx.lineTo(x - w * 0.92, byTop - h * 2.1);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    /* 5. 3D 立体盒盖 + 十字交叉丝带 + 饱满立体蝴蝶结 */
    var lhw = hw * 1.07;
    var lskew = skew * 1.07;
    var rimH = h * 0.15;
    ctx.save();
    ctx.translate(x, byTop - lid * h * 0.56);
    ctx.rotate(-0.28 * lid);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = a;

    var ly = -rimH * 0.45;
    /* 盖顶菱形面 */
    ctx.beginPath();
    ctx.moveTo(0, ly - lskew);
    ctx.lineTo(lhw, ly);
    ctx.lineTo(0, ly + lskew);
    ctx.lineTo(-lhw, ly);
    ctx.closePath();
    ctx.fillStyle = crystal ? (o.lidTop || 'rgba(236,248,255,0.48)') : (o.lidTop || '#fff4f7');
    ctx.fill();

    /* 盖左前侧边 */
    ctx.beginPath();
    ctx.moveTo(-lhw, ly);
    ctx.lineTo(0, ly + lskew);
    ctx.lineTo(0, ly + lskew + rimH);
    ctx.lineTo(-lhw, ly + rimH);
    ctx.closePath();
    ctx.fillStyle = crystal ? 'rgba(218,240,255,0.38)' : (o.lidLeft || '#fbe0e8');
    ctx.fill();

    /* 盖右前侧边 */
    ctx.beginPath();
    ctx.moveTo(0, ly + lskew);
    ctx.lineTo(lhw, ly);
    ctx.lineTo(lhw, ly + rimH);
    ctx.lineTo(0, ly + lskew + rimH);
    ctx.closePath();
    ctx.fillStyle = crystal ? 'rgba(192,218,252,0.30)' : (o.lidRight || '#ecc2d0');
    ctx.fill();

    /* 盖顶十字交叉丝带 */
    ctx.fillStyle = crystal ? 'rgba(255,242,216,0.48)' : (o.ribbonTop || '#fff0d6');
    var trw = rw * 0.52;
    ctx.beginPath();
    ctx.moveTo(-lhw * 0.5 - trw, ly - lskew * 0.5 + trw * (lskew / lhw));
    ctx.lineTo(-lhw * 0.5 + trw, ly - lskew * 0.5 - trw * (lskew / lhw));
    ctx.lineTo(lhw * 0.5 + trw, ly + lskew * 0.5 - trw * (lskew / lhw));
    ctx.lineTo(lhw * 0.5 - trw, ly + lskew * 0.5 + trw * (lskew / lhw));
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(lhw * 0.5 - trw, ly - lskew * 0.5 - trw * (lskew / lhw));
    ctx.lineTo(lhw * 0.5 + trw, ly - lskew * 0.5 + trw * (lskew / lhw));
    ctx.lineTo(-lhw * 0.5 + trw, ly + lskew * 0.5 + trw * (lskew / lhw));
    ctx.lineTo(-lhw * 0.5 - trw, ly + lskew * 0.5 - trw * (lskew / lhw));
    ctx.closePath();
    ctx.fill();

    /* 盖侧丝带延续 */
    ctx.fillStyle = ribL;
    ctx.beginPath();
    ctx.moveTo(-lhw * 0.5 - trw, ly + lskew * 0.5 - trw * (lskew / lhw));
    ctx.lineTo(-lhw * 0.5 + trw, ly + lskew * 0.5 + trw * (lskew / lhw));
    ctx.lineTo(-lhw * 0.5 + trw, ly + lskew * 0.5 + trw * (lskew / lhw) + rimH);
    ctx.lineTo(-lhw * 0.5 - trw, ly + lskew * 0.5 - trw * (lskew / lhw) + rimH);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = ribR;
    ctx.beginPath();
    ctx.moveTo(lhw * 0.5 - trw, ly + lskew * 0.5 + trw * (lskew / lhw));
    ctx.lineTo(lhw * 0.5 + trw, ly + lskew * 0.5 - trw * (lskew / lhw));
    ctx.lineTo(lhw * 0.5 + trw, ly + lskew * 0.5 - trw * (lskew / lhw) + rimH);
    ctx.lineTo(lhw * 0.5 - trw, ly + lskew * 0.5 + trw * (lskew / lhw) + rimH);
    ctx.closePath();
    ctx.fill();

    /* 盒盖边线 */
    ctx.strokeStyle = crystal ? (o.edgeCol || 'rgba(240,250,255,0.9)') : (o.edgeCol || 'rgba(130,82,102,0.28)');
    ctx.lineWidth = crystal ? 1.15 : 0.95;
    ctx.beginPath();
    ctx.moveTo(0, ly - lskew); ctx.lineTo(lhw, ly); ctx.lineTo(0, ly + lskew); ctx.lineTo(-lhw, ly); ctx.closePath();
    ctx.moveTo(-lhw, ly); ctx.lineTo(-lhw, ly + rimH); ctx.lineTo(0, ly + lskew + rimH); ctx.lineTo(lhw, ly + rimH); ctx.lineTo(lhw, ly);
    ctx.moveTo(0, ly + lskew); ctx.lineTo(0, ly + lskew + rimH);
    ctx.stroke();

    /* 饱满双层立体蝴蝶结 + 垂落飘带 */
    var by0 = ly - 1;
    var bw2 = w * (o.bowScale || 0.38), bh2 = h * (o.bowScale ? o.bowScale * 0.56 : 0.21);
    var bowFill = o.bowCol || '#ffd9b3';
    var bowStroke = crystal ? (o.bowStroke || 'rgba(255,252,244,0.92)') : (o.bowStroke || 'rgba(168,108,74,0.42)');
    if (crystal) {
      var cbg = ctx.createLinearGradient(-bw2, by0 - bh2, bw2, by0 + bh2);
      cbg.addColorStop(0, o.bowCol || 'rgba(214,222,246,0.72)');
      cbg.addColorStop(0.5, o.bowCol2 || 'rgba(255,248,238,0.88)');
      cbg.addColorStop(1, o.bowCol || 'rgba(186,196,232,0.68)');
      bowFill = cbg;
    } else if (o.bowCol2) {
      var bwg = ctx.createLinearGradient(-bw2, by0 - bh2, bw2, by0 + bh2);
      bwg.addColorStop(0, o.bowCol);
      bwg.addColorStop(0.5, o.bowCol2);
      bwg.addColorStop(1, o.bowCol);
      bowFill = bwg;
    }
    if (crystal) {
      /* 蝴蝶结底部微暗投影，让半透明冰晶丝带结立体分明不发白 */
      ctx.fillStyle = 'rgba(38,46,84,0.34)';
      ctx.beginPath();
      ctx.ellipse(0, by0 + 3, bw2 * 0.78, bh2 * 0.42, 0, 0, PI2);
      ctx.fill();
    }
    ctx.fillStyle = bowFill;
    ctx.strokeStyle = bowStroke;
    ctx.lineWidth = crystal ? 1.15 : 0.95;

    /* 两条垂落飘带尾 */
    ctx.beginPath();
    ctx.moveTo(-2, by0);
    ctx.quadraticCurveTo(-bw2 * 0.52, by0 + bh2 * 0.5, -bw2 * 0.68, by0 + bh2 * 1.45);
    ctx.lineTo(-bw2 * 0.32, by0 + bh2 * 1.38);
    ctx.quadraticCurveTo(-bw2 * 0.2, by0 + bh2 * 0.6, 0, by0 + 2);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(2, by0);
    ctx.quadraticCurveTo(bw2 * 0.52, by0 + bh2 * 0.5, bw2 * 0.68, by0 + bh2 * 1.45);
    ctx.lineTo(bw2 * 0.32, by0 + bh2 * 1.38);
    ctx.quadraticCurveTo(bw2 * 0.2, by0 + bh2 * 0.6, 0, by0 + 2);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    /* 左右大蝴蝶结耳翼 */
    ctx.beginPath();
    ctx.moveTo(0, by0);
    ctx.bezierCurveTo(-bw2 * 0.45, by0 - bh2 * 1.45, -bw2 * 1.15, by0 - bh2 * 0.85, -bw2 * 0.95, by0 - bh2 * 0.05);
    ctx.bezierCurveTo(-bw2 * 0.8, by0 + bh2 * 0.45, -bw2 * 0.25, by0 + bh2 * 0.2, 0, by0);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, by0);
    ctx.bezierCurveTo(bw2 * 0.45, by0 - bh2 * 1.45, bw2 * 1.15, by0 - bh2 * 0.85, bw2 * 0.95, by0 - bh2 * 0.05);
    ctx.bezierCurveTo(bw2 * 0.8, by0 + bh2 * 0.45, bw2 * 0.25, by0 + bh2 * 0.2, 0, by0);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    /* 中心丝带结扣 */
    ctx.beginPath();
    ctx.ellipse(0, by0 - bh2 * 0.08, bw2 * 0.16, bh2 * 0.24, 0, 0, PI2);
    ctx.fill(); ctx.stroke();

    if (crystal) {
      /* 蝴蝶结耳翼内折暗部褶皱线 */
      ctx.strokeStyle = 'rgba(72,82,126,0.45)';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(-bw2 * 0.16, by0 - 1); ctx.quadraticCurveTo(-bw2 * 0.56, by0 - bh2 * 0.32, -bw2 * 0.74, by0 - bh2 * 0.12);
      ctx.moveTo(bw2 * 0.16, by0 - 1); ctx.quadraticCurveTo(bw2 * 0.56, by0 - bh2 * 0.32, bw2 * 0.74, by0 - bh2 * 0.12);
      ctx.stroke();
    }
    ctx.restore();

    if (crystal) {
      ctx.globalCompositeOperation = 'lighter';
      env.spark(ctx, x + hw * 0.78, byTop + bodyH * 0.22, 8.5, [255, 255, 255], a * (0.4 + 0.6 * (o.breath || 0.5)));
    }
    ctx.restore();
  }

  /* ---------- 样式（作用域 .xs-host） ---------- */
  var CSS = [
    '.xs-host{overflow:hidden;background:#05040f;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;font-family:' + FONT + '}',
    '.xs-root{position:absolute;left:0;top:0;right:0;bottom:0;overflow:hidden}',
    '.xs-canvas{position:absolute;left:0;top:0;width:100%;height:100%;display:block;touch-action:none;cursor:pointer}',
    '.xs-music{position:absolute;top:calc(env(safe-area-inset-top, 0px) + 14px);right:14px;width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;color:#fff;cursor:pointer;padding:0;z-index:5;opacity:0;pointer-events:none;transition:opacity .9s ease,background .3s ease,transform .2s ease;outline:none;-webkit-tap-highlight-color:transparent}',
    '.xs-music.xs-show{opacity:.92;pointer-events:auto}',
    '.xs-music:active{transform:scale(.92)}',
    '.xs-music svg{width:18px;height:18px;display:block}',
    '.xs-music .xs-slash{opacity:1;transition:opacity .3s}',
    '.xs-music.xs-on{background:rgba(255,255,255,.2);box-shadow:0 0 18px rgba(255,255,255,.25)}',
    '.xs-music.xs-on .xs-slash{opacity:0}',
    '.xs-music.xs-on svg{animation:xs-bob 2.4s ease-in-out infinite}',
    '@keyframes xs-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.5px)}}',
    '.xs-mask{position:absolute;left:0;top:0;right:0;bottom:0;z-index:10;display:flex;align-items:center;justify-content:center;padding:26px;box-sizing:border-box;background:rgba(8,6,24,.42);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);opacity:0;visibility:hidden;transition:opacity .5s ease,visibility 0s linear .5s}',
    '.xs-mask.xs-open{opacity:1;visibility:visible;transition:opacity .5s ease,visibility 0s}',
    '.xs-card{position:relative;width:100%;max-width:340px;box-sizing:border-box;padding:30px 24px 24px;border-radius:22px;color:var(--xs-ink,#2c2746);background:linear-gradient(160deg,rgba(255,255,255,.88),rgba(255,248,252,.74) 55%,rgba(243,240,255,.7));border:1px solid rgba(255,255,255,.8);box-shadow:0 24px 70px rgba(10,6,40,.45),0 0 40px rgba(255,255,255,.12),inset 0 1px 0 #fff;-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);transform:translateY(26px) scale(.94);opacity:0;transition:transform .65s cubic-bezier(.2,.9,.25,1.12),opacity .45s ease}',
    '.xs-open .xs-card{transform:none;opacity:1}',
    '.xs-card:before{content:"";position:absolute;left:50%;top:-1px;width:62%;height:2px;transform:translateX(-50%);border-radius:2px;background:linear-gradient(90deg,transparent,var(--xs-accent,#9ad),var(--xs-accent2,#dbf),transparent)}',
    '.xs-deco{text-align:center;font-size:11px;letter-spacing:5px;opacity:.55;margin-bottom:8px}',
    '.xs-title{margin:0 0 18px;text-align:center;font-size:23px;font-weight:600;letter-spacing:2px;line-height:1.35;font-family:"Songti SC","STSong","Noto Serif SC","Source Han Serif SC",Georgia,serif;background:linear-gradient(90deg,#7a5bd4,#d46aa2,#d6a058);-webkit-background-clip:text;background-clip:text;color:transparent}',
    '.xs-to{font-size:15px;font-weight:600;margin-bottom:10px}',
    '.xs-body{font-size:15px;line-height:1.9;white-space:pre-wrap;word-break:break-word;max-height:calc(var(--xs-h,600px) * .42);overflow-y:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y;overscroll-behavior:contain}',
    '.xs-from{text-align:right;font-size:14px;margin-top:18px;opacity:.82}',
    '.xs-close{position:absolute;top:10px;right:10px;width:32px;height:32px;border-radius:50%;border:none;background:rgba(80,60,120,.08);color:inherit;font-size:20px;line-height:32px;cursor:pointer;padding:0;outline:none;font-family:Arial,sans-serif}',
    '.xs-card-sm{max-width:300px;padding:24px 20px 22px;text-align:center}',
    '.xs-photo{display:none;width:100%;max-height:calc(var(--xs-h,600px) * .4);object-fit:cover;border-radius:14px;margin:4px 0 14px;box-shadow:0 10px 26px rgba(40,20,80,.25)}',
    '.xs-wtext{font-size:15px;line-height:1.85;white-space:pre-wrap;word-break:break-word}'
  ].join('\n');

  function injectStyle() {
    if (document.getElementById('xs-runtime-style')) return;
    var st = document.createElement('style');
    st.id = 'xs-runtime-style';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  var SVG_NOTE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/><path class="xs-slash" d="M3.5 3.5l17 17"/></svg>';

  function el(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }

  /* ================================================================ */
  function mount(container, theme, config, audio, opts) {
    injectStyle();
    opts = opts || {};
    config = config || {};
    if (window.getComputedStyle(container).position === 'static') container.style.position = 'relative';
    container.classList.add('xs-host');
    var ui = theme.ui || {};

    var root = el('div', 'xs-root');
    root.style.setProperty('--xs-accent', ui.accent || '#9ad');
    root.style.setProperty('--xs-accent2', ui.accent2 || '#dbf');
    root.style.setProperty('--xs-ink', ui.ink || '#2c2746');
    if (ui.bg) root.style.background = ui.bg;
    container.appendChild(root);

    var canvas = el('canvas', 'xs-canvas');
    root.appendChild(canvas);
    var ctx = canvas.getContext('2d');

    var musicBtn = el('button', 'xs-music');
    musicBtn.type = 'button';
    musicBtn.setAttribute('aria-label', '\u97f3\u4e50');
    musicBtn.innerHTML = SVG_NOTE;
    root.appendChild(musicBtn);

    /* 主贺卡 */
    var mainMask = el('div', 'xs-mask');
    var card = el('div', 'xs-card');
    var close1 = el('button', 'xs-close'); close1.type = 'button'; close1.innerHTML = '&times;';
    var deco = el('div', 'xs-deco'); deco.textContent = '\u2726 MERRY CHRISTMAS \u2726';
    var titleEl = el('h2', 'xs-title');
    var toEl = el('div', 'xs-to');
    var bodyEl = el('div', 'xs-body');
    var fromEl = el('div', 'xs-from');
    card.appendChild(close1); card.appendChild(deco); card.appendChild(titleEl);
    card.appendChild(toEl); card.appendChild(bodyEl); card.appendChild(fromEl);
    mainMask.appendChild(card);
    root.appendChild(mainMask);

    /* 挂件悄悄话卡 */
    var wMask = el('div', 'xs-mask');
    var wCard = el('div', 'xs-card xs-card-sm');
    var close2 = el('button', 'xs-close'); close2.type = 'button'; close2.innerHTML = '&times;';
    var wDeco = el('div', 'xs-deco'); wDeco.textContent = '\u2727 \u6084\u6084\u8bdd \u2727';
    var wImg = el('img', 'xs-photo'); wImg.alt = '';
    var wText = el('div', 'xs-wtext');
    wCard.appendChild(close2); wCard.appendChild(wDeco); wCard.appendChild(wImg); wCard.appendChild(wText);
    wMask.appendChild(wCard);
    root.appendChild(wMask);

    /* ---------- 环境对象（传给主题的绘制助手） ---------- */
    var parts = [];
    var env = {
      W: 0, H: 0, dpr: 1, t: 0, dt: 0.016, intro: 0, E: E,
      parallax: 0, stir: 0, giftLid: 0, config: config,
      pointer: { x: 0, y: 0, down: false, vx: 0 },
      glow: function (c, x, y, r, col, a) { drawSprite(c, sprite(col, 'glow'), x, y, r, r, a); },
      soft: function (c, x, y, r, col, a) { drawSprite(c, sprite(col, 'soft'), x, y, r, r, a); },
      bokeh: function (c, x, y, r, col, a) { drawSprite(c, sprite(col, 'bokeh'), x, y, r, r, a); },
      spark: function (c, x, y, r, col, a) { drawSprite(c, sprite(col, 'spark'), x, y, r, r, a); },
      haze: function (c, x, y, rx, ry, col, a) { drawSprite(c, sprite(col, 'soft'), x, y, rx, ry, a); },
      rr: rr,
      snowflake: drawSnowflake,
      star4: drawStar4,
      blur: function (surf, radiusPx) { return blurSurface(surf.canvas || surf, surf.w, surf.h, radiusPx, env.dpr); },
      isoGift: function (c, o) { drawIsoGift(c, env, o); },
      surface: function (w, h) {
        var cv = document.createElement('canvas');
        cv.width = Math.max(1, Math.round(w * env.dpr));
        cv.height = Math.max(1, Math.round(h * env.dpr));
        var gx = cv.getContext('2d');
        gx.scale(env.dpr, env.dpr);
        return { canvas: cv, ctx: gx, w: w, h: h };
      },
      emit: emit
    };

    function emit(x, y, o) {
      o = o || {};
      var n = o.count || 20, cols = o.colors || theme.burstColors || [[255, 240, 210]];
      for (var i = 0; i < n; i++) {
        var a = Math.random() * PI2, sp = (o.speed || 90) * (0.25 + Math.random() * 0.95);
        parts.push({
          x: x + (o.jitter ? (Math.random() - 0.5) * o.jitter : 0),
          y: y + (o.jitter ? (Math.random() - 0.5) * o.jitter : 0),
          vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * (o.flat || 1) - (o.up || 0) * Math.random(),
          life: 0, max: (o.life || 1.1) * (0.55 + Math.random() * 0.7),
          r: (o.size || 1.8) * (0.5 + Math.random()),
          col: cols[i % cols.length], g: o.gravity == null ? 25 : o.gravity,
          sp: Math.random() < (o.sparkRatio == null ? 0.25 : o.sparkRatio)
        });
      }
      if (parts.length > 900) parts.splice(0, parts.length - 900);
    }
    function drawParts(dt) {
      ctx.globalCompositeOperation = 'lighter';
      for (var i = parts.length - 1; i >= 0; i--) {
        var p = parts[i];
        p.life += dt;
        if (p.life >= p.max) { parts[i] = parts[parts.length - 1]; parts.pop(); continue; }
        var dr = Math.exp(-dt * 2.2);
        p.vx *= dr; p.vy = p.vy * dr + p.g * dt;
        p.x += p.vx * dt; p.y += p.vy * dt;
        var k = 1 - p.life / p.max, a = Math.min(1, p.life * 10) * k * k;
        if (p.sp) env.spark(ctx, p.x, p.y, p.r * 5.5, p.col, a);
        else env.glow(ctx, p.x, p.y, p.r * 3.4, p.col, a);
      }
    }

    /* ---------- 状态 ---------- */
    var raf = 0, last = 0, destroyed = false, errLogged = false;
    var targetPar = 0, giftTarget = 0, cardOpen = false, wOpen = false, opening = false;
    var autoMusicDone = false, musicShown = false, giftOpenedOnce = false;
    var timers = [], ornPos = [], down = null, ro = null;

    function later(fn, ms) { var id = setTimeout(fn, ms); timers.push(id); return id; }

    function resize() {
      var W = Math.max(1, container.clientWidth), H = Math.max(1, container.clientHeight);
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (W === env.W && H === env.H && dpr === env.dpr) return;
      env.W = W; env.H = H; env.dpr = dpr;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      root.style.setProperty('--xs-h', H + 'px');
      if (theme.resize) theme.resize(env);
    }

    /* ---------- 环绕祝福语 ---------- */
    var ringCache = { key: '' };
    function ringLayout(text, fs, rx) {
      var key = text + '|' + fs.toFixed(1) + '|' + rx.toFixed(0);
      if (ringCache.key === key) return ringCache;
      var chars = Array.from ? Array.from(text) : text.split('');
      ctx.save();
      ctx.font = '600 ' + fs.toFixed(1) + 'px ' + FONT;
      var offs = [], acc = 0, gap = fs * 0.32;
      for (var i = 0; i < chars.length; i++) {
        var w = chars[i] === ' ' ? fs * 0.4 : ctx.measureText(chars[i]).width;
        offs.push(acc + w / 2);
        acc += w + gap;
      }
      ctx.restore();
      var total = acc / rx, lim = PI2 * 0.82, k = total > lim ? lim / total : 1;
      for (i = 0; i < offs.length; i++) offs[i] = offs[i] / rx * k;
      ringCache = { key: key, chars: chars, offs: offs, total: total * k };
      return ringCache;
    }
    function ringGeom() {
      var L = theme.layout;
      if (L.ring) return L.ring;
      var T = L.tree, h = T.baseY - T.topY, v = 0.4;
      var rx = T.halfW * (1 - v) * 1.42 + 12;
      return { cx: T.cx, cy: T.baseY - h * v, rx: rx, ry: rx * 0.24, tilt: 0.12 };
    }
    function drawRing(side) {
      var R = config.ring;
      if (!R || !R.enabled || !R.text) return;
      var vis = E.easeOutCubic(E.seg(env.t, theme.introDuration - 0.4, theme.introDuration + 0.9));
      if (vis <= 0) return;
      var G = ringGeom();
      var fs = clamp(env.W * 0.044, 13, 20);
      var lay = ringLayout(String(R.text), fs, G.rx);
      var rs = theme.ringStyle || { color: 'rgba(255,248,236,', glow: 'rgba(255,255,255,0.9)' };
      var dtRing = Math.max(0, env.t - (theme.introDuration - 0.35));
      var base = dtRing * (R.speed == null ? 1 : +R.speed) * 0.34 + Math.PI * 0.5 + lay.total * 0.5;
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (var i = 0; i < lay.chars.length; i++) {
        var ch = lay.chars[i];
        if (ch === ' ') continue;
        var a = base - lay.offs[i];
        var z = Math.sin(a);
        if ((side < 0) !== (z < 0)) continue;
        var ca = Math.cos(a), az = Math.abs(z);
        var edge = E.smooth(0.1, 0.46, az);
        if (edge <= 0.01) continue;
        var x = G.cx + ca * G.rx;
        var y = G.cy + z * G.ry - ca * G.rx * G.tilt;
        var k = (z + 1) / 2, sc = 0.66 + 0.42 * k;
        var al = (side > 0 ? (0.38 + 0.62 * E.smooth(0.05, 0.68, z)) : (0.14 + 0.28 * E.smooth(-0.05, -0.75, z))) * edge * vis;
        var fsh = clamp(az * 1.08, 0.12, 1);
        ctx.save();
        ctx.translate(x, y);
        ctx.transform(fsh, -G.tilt * z * 0.36, 0, 1, 0, 0);
        ctx.font = '600 ' + (fs * sc).toFixed(1) + 'px ' + FONT;
        if (side > 0) {
          ctx.globalCompositeOperation = 'source-over';
          if (rs.stroke) {
            ctx.strokeStyle = rs.stroke;
            ctx.lineWidth = 2.6 * sc;
            ctx.lineJoin = 'round';
            ctx.globalAlpha = al * 0.55;
            ctx.strokeText(ch, 0, 0);
          }
          ctx.shadowColor = rs.glow; ctx.shadowBlur = 12 * sc * E.smooth(0.12, 0.7, z);
          ctx.globalAlpha = al;
          ctx.fillStyle = rs.color + '1)';
          ctx.fillText(ch, 0, 0);
          ctx.shadowBlur = 0;
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = al * 0.26 * z;
          ctx.fillText(ch, 0, 0);
        } else {
          ctx.globalCompositeOperation = 'source-over';
          ctx.shadowBlur = 0;
          ctx.globalAlpha = al * 0.78;
          ctx.fillStyle = rs.color + '0.78)';
          ctx.fillText(ch, 0, 0);
        }
        ctx.restore();
      }
      ctx.restore();
    }

    /* ---------- 树身挂件 ---------- */
    function drawOrnaments() {
      ornPos.length = 0;
      var list = config.ornaments || [], slots = theme.ornamentSlots || [];
      var vis = E.easeOutCubic(E.seg(env.t, theme.introDuration - 0.5, theme.introDuration + 0.6));
      if (vis <= 0 || !list.length) return;
      var T = theme.layout.tree, h = T.baseY - T.topY, t = env.t;
      var s = clamp(env.W * 0.024, 7, 12);
      var pc = ui.pulse || [255, 240, 210];
      var n = Math.min(list.length, 6, slots.length);
      for (var i = 0; i < n; i++) {
        var sl = slots[i];
        var x = T.cx + sl.u * T.halfW * (1 - sl.v) + Math.sin(t * 0.9 + i * 1.7) * 1.5;
        var y = T.baseY - sl.v * h + Math.sin(t * 1.3 + i) * 1.6;
        ornPos.push({ x: x, y: y, s: s, vis: vis });
        var ph = ((t + i * 0.45) % 2.4) / 2.4;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = vis * Math.pow(1 - ph, 2) * 0.65;
        ctx.strokeStyle = 'rgb(' + pc[0] + ',' + pc[1] + ',' + pc[2] + ')';
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(x, y, s * (1.3 + ph * 2.4), 0, PI2); ctx.stroke();
        ctx.restore();
        ctx.save();
        theme.drawOrnament(ctx, x, y, s, i, env, vis);
        ctx.restore();
      }
    }

    function giftReady() { return env.t > theme.introDuration - 0.2; }

    function drawHint() {
      var G = theme.layout.gift;
      var vis = E.seg(env.t, theme.introDuration, theme.introDuration + 0.8);
      if (vis <= 0) return;
      var a = vis * (0.55 + 0.35 * Math.sin(env.t * 2.4)) * (giftOpenedOnce ? 0.6 : 1) * (cardOpen ? 0.25 : 1);
      ctx.save();
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = a;
      ctx.font = '500 ' + clamp(env.W * 0.032, 11, 13).toFixed(1) + 'px ' + FONT;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = ui.hint || 'rgba(255,255,255,0.88)';
      ctx.shadowColor = ui.hintShadow || 'rgba(20,12,42,0.55)';
      ctx.shadowBlur = 8;
      var hx = G.hintX != null ? G.hintX : G.x;
      var hy = G.hintY != null ? G.hintY : (G.y + G.h / 2 + clamp(env.H * 0.032, 14, 24));
      ctx.fillText('\u2726  \u8f7b\u89e6\u793c\u76d2\uff0c\u5f00\u542f\u795d\u798f  \u2726', hx, hy);
      ctx.restore();
    }

    /* ---------- 卡片 ---------- */
    function fillMain() {
      titleEl.textContent = config.title || '\u5723\u8bde\u5feb\u4e50';
      toEl.textContent = 'To  ' + (config.to || '');
      bodyEl.textContent = config.message || '';
      fromEl.textContent = 'From  ' + (config.from || '');
      bodyEl.scrollTop = 0;
    }
    function openMain() { fillMain(); mainMask.classList.add('xs-open'); cardOpen = true; }
    function closeMain() { mainMask.classList.remove('xs-open'); cardOpen = false; giftTarget = 0; }
    function closeWhisper() { wMask.classList.remove('xs-open'); wOpen = false; }

    function openGift() {
      if (opening || cardOpen) return;
      opening = true;
      giftOpenedOnce = true;
      giftTarget = 1;
      var G = theme.layout.gift;
      emit(G.x, G.y - G.h * 0.35, { count: 70, speed: 170, size: 2, life: 1.6, gravity: 45, up: 90, sparkRatio: 0.35 });
      emit(G.x, G.y - G.h * 0.2, { count: 26, speed: 60, size: 3, life: 1.2, gravity: -20, sparkRatio: 0.1 });
      if (config.music && !autoMusicDone && audio && !audio.isPlaying()) audio.start();
      autoMusicDone = true;
      later(function () { opening = false; openMain(); }, 480);
    }

    function openWhisper(i) {
      var o = (config.ornaments || [])[i];
      if (!o) return;
      var p = ornPos[i], T = theme.layout.tree, h = T.baseY - T.topY;
      var cy = T.baseY - h * 0.45, rad = Math.max(T.halfW * 1.05, h * 0.42);
      for (var k = 0; k < 40; k++) {
        var a = k / 40 * PI2;
        emit(T.cx + Math.cos(a) * rad * 0.8, cy + Math.sin(a) * rad, { count: 1, speed: 25, size: 1.5, life: 1.3, gravity: 6, sparkRatio: 0.4 });
      }
      if (p) emit(p.x, p.y, { count: 30, speed: 110, size: 1.8, life: 1.1, gravity: 20, sparkRatio: 0.35 });
      later(function () {
        if (o.photo) { wImg.src = o.photo; wImg.style.display = 'block'; }
        else { wImg.removeAttribute('src'); wImg.style.display = 'none'; }
        wText.textContent = o.text || '\u5723\u8bde\u5feb\u4e50\u5440';
        wMask.classList.add('xs-open');
        wOpen = true;
      }, 280);
    }

    function tap(x, y) {
      if (cardOpen || wOpen) return;
      var G = theme.layout.gift;
      if (giftReady()) {
        var hw = Math.max(44, G.w * 0.75), hh = Math.max(44, G.h * 0.8);
        if (Math.abs(x - G.x) <= hw && Math.abs(y - (G.y + 6)) <= hh) { openGift(); return; }
      }
      for (var i = ornPos.length - 1; i >= 0; i--) {
        var p = ornPos[i];
        if (p.vis < 0.5) continue;
        var r = Math.max(24, p.s * 2.6), dx = x - p.x, dy = y - p.y;
        if (dx * dx + dy * dy <= r * r) { openWhisper(i); return; }
      }
      emit(x, y, { count: 18, speed: 75, size: 1.6, life: 0.95, gravity: 12, sparkRatio: 0.3 });
    }

    /* ---------- 指针事件 ---------- */
    function local(cx, cy) {
      var r = canvas.getBoundingClientRect();
      return { x: (cx - r.left) * (env.W / (r.width || 1)), y: (cy - r.top) * (env.H / (r.height || 1)) };
    }
    function pDown(cx, cy) {
      var p = local(cx, cy);
      down = { x: p.x, y: p.y, lx: p.x, t: Date.now(), moved: 0 };
      env.pointer.down = true; env.pointer.x = p.x; env.pointer.y = p.y;
    }
    function pMove(cx, cy) {
      if (!down) return;
      var p = local(cx, cy), dx = p.x - down.lx;
      down.lx = p.x;
      var mx = p.x - down.x, my = p.y - down.y;
      down.moved = Math.max(down.moved, Math.sqrt(mx * mx + my * my));
      targetPar = clamp(mx / (env.W * 0.5), -1, 1);
      env.stir = Math.min(4, env.stir + Math.abs(dx) / env.W * 7);
      env.pointer.x = p.x; env.pointer.y = p.y; env.pointer.vx = dx;
    }
    function pUp() {
      if (!down) return;
      var d = down;
      down = null;
      env.pointer.down = false;
      targetPar = 0;
      if (d.moved < 12 && Date.now() - d.t < 650) tap(d.x, d.y);
    }
    var L = [];
    function on(t, type, fn, o) { t.addEventListener(type, fn, o || false); L.push([t, type, fn, o || false]); }
    if (window.PointerEvent) {
      on(canvas, 'pointerdown', function (e) { if (e.isPrimary === false) return; pDown(e.clientX, e.clientY); });
      on(window, 'pointermove', function (e) { if (e.isPrimary === false) return; pMove(e.clientX, e.clientY); });
      on(window, 'pointerup', function (e) { if (e.isPrimary === false) return; pUp(); });
      on(window, 'pointercancel', function () { down = null; env.pointer.down = false; targetPar = 0; });
    } else {
      on(canvas, 'touchstart', function (e) { var t = e.changedTouches[0]; pDown(t.clientX, t.clientY); e.preventDefault(); }, { passive: false });
      on(canvas, 'touchmove', function (e) { var t = e.changedTouches[0]; pMove(t.clientX, t.clientY); e.preventDefault(); }, { passive: false });
      on(canvas, 'touchend', function (e) { pUp(); e.preventDefault(); }, { passive: false });
      on(canvas, 'mousedown', function (e) { pDown(e.clientX, e.clientY); });
      on(window, 'mousemove', function (e) { pMove(e.clientX, e.clientY); });
      on(window, 'mouseup', pUp);
    }
    on(canvas, 'contextmenu', function (e) { e.preventDefault(); });
    on(musicBtn, 'click', function (e) {
      e.stopPropagation();
      autoMusicDone = true;
      if (audio) {
        audio.toggle();
        userMuted = !audio.isPlaying();
      }
    });
    on(close1, 'click', closeMain);
    on(close2, 'click', closeWhisper);
    on(mainMask, 'click', function (e) { if (e.target === mainMask) closeMain(); });
    on(wMask, 'click', function (e) { if (e.target === wMask) closeWhisper(); });
    on(window, 'resize', resize);
    on(window, 'orientationchange', function () { later(resize, 250); });
    if (opts.standalone) {
      on(document, 'gesturestart', function (e) { e.preventDefault(); });
      on(document, 'dblclick', function (e) { e.preventDefault(); });
      on(document, 'touchmove', function (e) {
        if (!(e.target && e.target.closest && e.target.closest('.xs-body'))) e.preventDefault();
      }, { passive: false });
    }
    if (window.ResizeObserver) { ro = new ResizeObserver(function () { resize(); }); ro.observe(container); }

    var unsub = null;
    var userMuted = false;
    function tryAutoMusic() {
      if (!opts.standalone || userMuted || config.music === false || !audio) return;
      if (audio.isPlaying()) { autoMusicDone = true; return; }
      audio.start();
      if (audio.isPlaying()) autoMusicDone = true;
    }
    function syncMusic() { musicBtn.classList.toggle('xs-on', !!(audio && audio.isPlaying())); }
    if (audio && audio.onChange) unsub = audio.onChange(syncMusic);
    syncMusic();
    if (opts.standalone && config.music !== false) {
      tryAutoMusic();
      on(document, 'WeixinJSBridgeReady', tryAutoMusic);
      on(window, 'pointerdown', tryAutoMusic, true);
      on(window, 'touchstart', tryAutoMusic, true);
      on(window, 'click', tryAutoMusic, true);
    }

    /* ---------- 主循环 ---------- */
    function layer(fn) {
      if (!fn) return;
      ctx.save();
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      try { fn.call(theme, ctx, env); }
      catch (err) { if (!errLogged) { errLogged = true; if (window.console) console.error(err); } }
      ctx.restore();
    }
    function frame(now) {
      if (destroyed) return;
      raf = requestAnimationFrame(frame);
      if (!last) last = now;
      var dt = (now - last) / 1000;
      last = now;
      if (dt > 0.05) dt = 0.05;
      if (dt < 0) dt = 0;
      env.dt = dt;
      env.t += dt;
      env.intro = clamp(env.t / theme.introDuration, 0, 1);
      env.parallax += (targetPar - env.parallax) * Math.min(1, dt * 3.5);
      env.stir *= Math.exp(-dt * 1.2);
      var gk = giftTarget > env.giftLid ? 7 : 4;
      env.giftLid += (giftTarget - env.giftLid) * Math.min(1, dt * gk);

      ctx.setTransform(env.dpr, 0, 0, env.dpr, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      layer(theme.drawBackground);
      layer(function () { drawRing(-1); });
      layer(theme.drawTree);
      layer(function () { drawRing(1); });
      layer(drawOrnaments);
      layer(theme.drawForeground);
      layer(theme.drawGift);
      layer(drawHint);
      layer(function () { drawParts(dt); });

      if (!musicShown && env.t > Math.min(1.2, theme.introDuration)) { musicShown = true; musicBtn.classList.add('xs-show'); }
    }

    function start() {
      env.t = 0; last = 0;
      if (theme.init) theme.init(env);
      env.W = 0;
      resize();
    }
    start();
    raf = requestAnimationFrame(frame);

    return {
      setConfig: function (c) {
        config = c || {};
        env.config = config;
        if (cardOpen) fillMain();
      },
      replay: function () {
        parts.length = 0;
        mainMask.classList.remove('xs-open'); cardOpen = false;
        closeWhisper();
        opening = false; giftTarget = 0; env.giftLid = 0; giftOpenedOnce = false;
        for (var i = 0; i < timers.length; i++) clearTimeout(timers[i]);
        timers.length = 0;
        start();
      },
      getTime: function () { return env.t; },
      seek: function (sec) {
        var target = Math.max(0, +sec || 0);
        if (target <= env.t) { env.t = target; return; }
        ctx.save();
        while (env.t + 0.05 < target) {
          env.dt = 0.05; env.t += 0.05;
          env.intro = clamp(env.t / theme.introDuration, 0, 1);
          if (theme.drawTree) theme.drawTree(ctx, env);
          if (theme.drawForeground) theme.drawForeground(ctx, env);
        }
        ctx.restore();
        env.t = target;
      },
      destroy: function () {
        destroyed = true;
        cancelAnimationFrame(raf);
        for (var i = 0; i < timers.length; i++) clearTimeout(timers[i]);
        for (i = 0; i < L.length; i++) L[i][0].removeEventListener(L[i][1], L[i][2], L[i][3]);
        if (ro) ro.disconnect();
        if (unsub) unsub();
        if (root.parentNode) root.parentNode.removeChild(root);
        container.classList.remove('xs-host');
      }
    };
  }

  return { mount: mount, ease: E };
};
