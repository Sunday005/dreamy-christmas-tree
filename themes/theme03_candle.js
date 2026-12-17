/* themes/theme03_candle.js
 * 03 暖冬烛光树 —— 入场 3.2s（水彩绘本暖松精修版 · 严格对标参考图 3，严禁画拍立得照片）
 * 视觉：深靛蓝雪夜融淡紫金月光云雾与暖色柔焦光斑；
 *       7 层柔和弧线笔触绘本针叶松树（深林暗影 + 暖翠中层 + 浅金针尖 + 柔化枝肩薄雪，无任何多边形折角）；
 *       交错垂坠暖金细灯串逐颗点亮，饱满悬挂高光琥珀琉璃球、立体金铃铛、粉/银缎带蝴蝶结与五角金星；
 *       暮蓝紫雪坡上簇拥 4 支带融蜡滴边的摇曳粗柱暖烛、4 只大小错落陪衬礼盒与中央 3D 珊瑚粉金大礼盒。
 * 自包含工厂函数：不依赖任何外部闭包
 */
window.XmasStudio = window.XmasStudio || {};
window.XmasStudio.createTheme03 = function () {
  'use strict';
  var PI = Math.PI, PI2 = PI * 2;
  var C = {
    white: [255, 255, 255],
    cream: [255, 246, 224],
    gold: [255, 216, 134],
    warmGold: [255, 192, 98],
    amber: [255, 162, 74],
    flame: [255, 224, 142],
    roseGold: [248, 184, 174],
    lav: [186, 168, 240],
    moon: [220, 214, 255]
  };

  var T = {
    id: 'theme03',
    name: '\u6696\u51ac\u70db\u5149\u6811',
    introDuration: 3.2,
    style: 'cute',
    ui: {
      bg: '#0e1632',
      accent: '#f2c17e',
      accent2: '#f09ba8',
      ink: '#3f2c36',
      pulse: [255, 226, 160],
      hint: 'rgba(255,246,228,0.94)',
      hintShadow: 'rgba(42,32,64,0.82)'
    },
    ringStyle: {
      color: 'rgba(255,248,228,',
      glow: 'rgba(255,202,118,0.95)',
      stroke: 'rgba(42,28,18,0.38)'
    },
    burstColors: [C.gold, C.warmGold, C.roseGold, C.cream, C.white],
    ornamentSlots: [
      { u: -0.52, v: 0.17 }, { u: 0.52, v: 0.27 }, { u: -0.42, v: 0.41 },
      { u: 0.38, v: 0.54 }, { u: -0.28, v: 0.68 }, { u: 0.20, v: 0.79 }
    ],
    layout: {}
  };

  var S = {};

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick(arr) { return arr[(Math.random() * arr.length) | 0]; }

  var PINE_TIERS = [
    { v0: 0.04, v1: 0.26, w0: 0.52, w1: 1.05, sprays: 15 },
    { v0: 0.17, v1: 0.38, w0: 0.45, w1: 0.92, sprays: 14 },
    { v0: 0.30, v1: 0.50, w0: 0.38, w1: 0.79, sprays: 13 },
    { v0: 0.43, v1: 0.62, w0: 0.30, w1: 0.66, sprays: 11 },
    { v0: 0.55, v1: 0.74, w0: 0.22, w1: 0.52, sprays: 10 },
    { v0: 0.68, v1: 0.86, w0: 0.14, w1: 0.38, sprays: 9 },
    { v0: 0.80, v1: 0.99, w0: 0.02, w1: 0.24, sprays: 7 }
  ];

  T.init = function () {
    var i;
    S.stars = [];
    for (i = 0; i < 120; i++) {
      S.stars.push({
        x: Math.random(),
        y: Math.random() * 0.76,
        r: rnd(0.3, 1.35),
        sp: rnd(0.6, 2.2),
        ph: rnd(0, PI2),
        c: pick([C.white, C.cream, C.moon, C.gold])
      });
    }
    S.nebula = [
      { x: 0.78, y: 0.20, rx: 0.72, ry: 0.42, c: [168, 174, 232], a: 0.16, ph: 0.4 },
      { x: 0.20, y: 0.32, rx: 0.74, ry: 0.44, c: [152, 146, 224], a: 0.15, ph: 1.9 },
      { x: 0.50, y: 0.56, rx: 0.88, ry: 0.42, c: [248, 198, 146], a: 0.14, ph: 3.1 }
    ];
    S.bokehB = [];
    for (i = 0; i < 22; i++) {
      S.bokehB.push({
        x: Math.random(),
        y: rnd(0.06, 0.78),
        r: rnd(0.030, 0.082),
        c: pick([C.gold, C.warmGold, C.roseGold, C.lav, C.moon]),
        a: rnd(0.11, 0.25),
        sp: rnd(0.35, 0.8),
        ph: rnd(0, PI2)
      });
    }
    S.bokehF = [];
    for (i = 0; i < 7; i++) {
      S.bokehF.push({
        x: i % 2 === 0 ? rnd(-0.04, 0.18) : rnd(0.82, 1.04),
        y: rnd(0.14, 0.88),
        r: rnd(0.065, 0.14),
        c: pick([C.gold, C.warmGold, C.roseGold]),
        a: rnd(0.09, 0.17),
        ph: rnd(0, PI2)
      });
    }
    S.flakes = [
      { x: 0.76, y: 0.23, r: 10.5, ph: 0.4 },
      { x: 0.21, y: 0.33, r: 8.0, ph: 1.9 },
      { x: 0.22, y: 0.89, r: 8.0, ph: 2.7 },
      { x: 0.80, y: 0.88, r: 9.5, ph: 3.5 }
    ];
    S.snow = [];
    for (i = 0; i < 74; i++) {
      S.snow.push({
        x: Math.random(),
        y: Math.random(),
        r: rnd(0.7, 2.3),
        vy: rnd(0.014, 0.038),
        sw: rnd(0.5, 1.4),
        ph: rnd(0, PI2)
      });
    }

    /* 交错垂坠的金色细灯串（主垂弧 + 交叉副弧，严格还原参考图 3 的灵动灯线） */
    S.garlands = [
      { vL: 0.20, vR: 0.11, sag: 0.058, w: 0.90, n: 12 },
      { vL: 0.14, vR: 0.24, sag: 0.052, w: 0.84, n: 9 },
      { vL: 0.36, vR: 0.27, sag: 0.054, w: 0.77, n: 11 },
      { vL: 0.30, vR: 0.41, sag: 0.048, w: 0.70, n: 8 },
      { vL: 0.52, vR: 0.43, sag: 0.048, w: 0.63, n: 10 },
      { vL: 0.68, vR: 0.58, sag: 0.042, w: 0.49, n: 9 },
      { vL: 0.83, vR: 0.75, sag: 0.034, w: 0.33, n: 7 }
    ];

    /* 丰富饱满的绘本挂饰（仅铃铛、琥珀琉璃球、丝带蝴蝶结、小金星 —— 绝无拍立得） */
    S.deco = [
      { tier: 0, u: -0.76, v: 0.12, kind: 'amber', r: 1.05, c: '#f2a47c' },
      { tier: 0, u: -0.58, v: 0.32, kind: 'amber', r: 1.25 },
      { tier: 0, u: -0.22, v: 0.24, kind: 'star', r: 1.05 },
      { tier: 0, u: 0.18, v: 0.42, kind: 'bow', c: '#eca2b4', r: 1.18 },
      { tier: 0, u: 0.54, v: 0.34, kind: 'amber', r: 1.25, c: '#f09868' },
      { tier: 0, u: 0.78, v: 0.12, kind: 'amber', r: 1.02 },

      { tier: 1, u: -0.16, v: 0.30, kind: 'bell', r: 1.12 },
      { tier: 1, u: -0.50, v: 0.42, kind: 'bow', c: '#eca2b4', r: 1.16 },
      { tier: 1, u: 0.58, v: 0.34, kind: 'star', r: 0.95 },

      { tier: 2, u: -0.14, v: 0.36, kind: 'pearl', r: 0.92 },
      { tier: 2, u: 0.22, v: 0.36, kind: 'amber', r: 1.22 },
      { tier: 2, u: 0.58, v: 0.34, kind: 'star', r: 1.02 },

      { tier: 3, u: -0.68, v: 0.32, kind: 'bell', r: 1.04 },
      { tier: 3, u: 0.52, v: 0.40, kind: 'bow', c: '#cbc6e0', r: 1.10 },

      { tier: 4, u: -0.24, v: 0.38, kind: 'amber', r: 1.20 },
      { tier: 4, u: 0.14, v: 0.34, kind: 'star', r: 1.00 },
      { tier: 4, u: 0.44, v: 0.36, kind: 'bell', r: 1.06 },

      { tier: 5, u: -0.24, v: 0.38, kind: 'star', r: 0.95 },
      { tier: 5, u: 0.28, v: 0.38, kind: 'bow', c: '#eca4b6', r: 1.08 }
    ];

    /* 4 支高低错落的暖奶油粗柱蜡烛 */
    S.candles = [
      { dx: -1.26, dy: 0.14, w: 0.21, h: 0.34, delay: 0.00, ph: 0.4, tint: '#fff6e6' },
      { dx: -0.98, dy: 0.08, w: 0.24, h: 0.56, delay: 0.14, ph: 1.8, tint: '#ffecd2' },
      { dx: 0.98, dy: 0.06, w: 0.24, h: 0.58, delay: 0.26, ph: 3.2, tint: '#fff2dc' },
      { dx: 1.26, dy: 0.15, w: 0.20, h: 0.32, delay: 0.38, ph: 4.7, tint: '#ffe8cc' }
    ];

    S.swirlDust = [];
    for (i = 0; i < 130; i++) {
      S.swirlDust.push({
        u: Math.random(),
        sp: (Math.random() + Math.random() - 1) * 0.15,
        sz: rnd(0.55, 1.75),
        ph: rnd(0, PI2)
      });
    }
  };

  /* 离屏预渲染：柔和弧线笔触绘本针叶松枝簇（彻底消除折纸几何多边形感！） */
  function buildPineTierSprites(env, L) {
    var list = [];
    var seed = 31415;
    function prnd() {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    }

    /* 绘制一束丰满蓬松的绘本冷杉松枝簇（柔和圆润羽叶扇面，绝无尖刺杂草感与突兀斜白条！） */
    function paintCurvedBough(g, ox, oy, tx, ty, wid, cBase, cMid, cTip) {
      var dx = tx - ox, dy = ty - oy;
      var len = Math.sqrt(dx * dx + dy * dy) || 1;
      var ang = Math.atan2(dy, dx);
      var nx = -dy / len, ny = dx / len;
      var cpx = ox + dx * 0.52;
      var cpy = oy + dy * 0.62 + len * 0.08;

      var fg = g.createLinearGradient(ox, oy, tx, ty);
      fg.addColorStop(0, cBase);
      fg.addColorStop(0.52, cMid);
      fg.addColorStop(1, cTip);
      g.fillStyle = fg;

      /* 饱满扇形枝簇底面 */
      g.beginPath();
      g.moveTo(ox - nx * wid * 0.25, oy - ny * wid * 0.25);
      g.quadraticCurveTo(cpx + nx * wid * 0.98, cpy + ny * wid * 0.98, tx, ty);
      g.quadraticCurveTo(cpx - nx * wid * 0.98, cpy - ny * wid * 0.98, ox + nx * wid * 0.25, oy + ny * wid * 0.25);
      g.closePath();
      g.fill();

      /* 圆润羽状短松簇叠涂（营造参考图 3 温润厚实绘本松树质感） */
      for (var s = 2; s <= 6; s++) {
        var u = s / 6.4;
        var iu = 1 - u;
        var bx = iu * iu * ox + 2 * iu * u * cpx + u * u * tx;
        var by = iu * iu * oy + 2 * iu * u * cpy + u * u * ty;
        var nLen = wid * (1.08 - u * 0.42);
        for (var side = -1; side <= 1; side += 2) {
          var na = ang + side * (0.52 - u * 0.16);
          var ntx = bx + Math.cos(na) * nLen;
          var nty = by + Math.sin(na) * nLen + nLen * 0.08;
          g.fillStyle = fg;
          g.beginPath();
          g.moveTo(bx, by - wid * 0.14);
          g.quadraticCurveTo((bx + ntx) * 0.55, (by + nty) * 0.55 - wid * 0.12, ntx, nty);
          g.quadraticCurveTo((bx + ntx) * 0.50, (by + nty) * 0.50 + wid * 0.16, bx, by + wid * 0.14);
          g.closePath();
          g.fill();
        }
      }

      /* 枝端受暖灯映照的柔和暖绿高光晕 */
      var tg = g.createRadialGradient(tx - dx * 0.12, ty - dy * 0.12, 0.5, tx - dx * 0.12, ty - dy * 0.12, wid * 0.72);
      tg.addColorStop(0, 'rgba(224,236,162,0.30)');
      tg.addColorStop(1, 'rgba(224,236,162,0)');
      g.fillStyle = tg;
      g.beginPath(); g.arc(tx - dx * 0.12, ty - dy * 0.12, wid * 0.72, 0, PI2); g.fill();
    }

    for (var i = 0; i < PINE_TIERS.length; i++) {
      var pt = PINE_TIERS[i];
      var botW = L.halfW * pt.w1;
      var topW = L.halfW * pt.w0;
      var th = (pt.v1 - pt.v0) * L.h;
      var pad = Math.max(26, botW * 0.30);
      var sw = botW * 2 + pad * 2;
      var sh = th + pad * 2;
      var cx = sw * 0.5;
      var topY = pad * 0.65;
      var botY = topY + th;
      var n = pt.sprays;

      /* 1. 层底深松绿环境投影 + 树心厚实暗影垫，强化 7 层松冠立体叠落感 */
      var baseSurf = env.surface(sw, sh);
      var bgx = baseSurf.ctx;
      bgx.fillStyle = 'rgba(10,24,22,0.48)';
      bgx.beginPath();
      bgx.ellipse(cx, botY + th * 0.10, botW * 0.92, th * 0.24, 0, 0, PI2);
      bgx.fill();

      bgx.fillStyle = '#132b25';
      bgx.beginPath();
      bgx.moveTo(cx - topW * 0.88, topY + 4);
      bgx.quadraticCurveTo(cx, topY - 4, cx + topW * 0.88, topY + 4);
      bgx.quadraticCurveTo(cx + botW * 0.98, botY - th * 0.08, cx + botW * 0.90, botY + 5);
      bgx.quadraticCurveTo(cx, botY + th * 0.24, cx - botW * 0.90, botY + 5);
      bgx.quadraticCurveTo(cx - botW * 0.98, botY - th * 0.08, cx - topW * 0.88, topY + 4);
      bgx.closePath();
      bgx.fill();
      var blurredBase = env.blur(baseSurf, 5.5);

      var surf = env.surface(sw, sh);
      var g = surf.ctx;
      g.drawImage(blurredBase.canvas, 0, 0, sw, sh);

      /* 2. 深松绿暗部后排丰满松枝 */
      for (var k = 0; k < n; k++) {
        var u = n === 1 ? 0 : (k / (n - 1)) * 2 - 1;
        var ox = cx + u * topW * 0.76;
        var oy = topY + th * 0.10 + (1 - Math.abs(u)) * th * 0.14;
        var tx = cx + u * botW * 1.00 + (prnd() - 0.5) * 5;
        var ty = botY + (1 - u * u * 0.60) * th * 0.17 + (prnd() - 0.5) * 4;
        paintCurvedBough(g, ox, oy, tx, ty, Math.max(9.5, botW * 0.128), '#132a24', '#234c3b', '#3d6e4f');
      }

      /* 3. 温暖松绿中层枝簇 */
      for (k = 0; k < n - 1; k++) {
        var u2 = n <= 2 ? 0 : (k / (n - 2)) * 2 - 1;
        var ox2 = cx + u2 * topW * 0.66;
        var oy2 = topY + th * 0.18 + (1 - Math.abs(u2)) * th * 0.12;
        var tx2 = cx + u2 * botW * 0.93 + (prnd() - 0.5) * 4;
        var ty2 = botY + (1 - u2 * u2 * 0.54) * th * 0.15;
        paintCurvedBough(g, ox2, oy2, tx2, ty2, Math.max(8.8, botW * 0.118), '#1b3e31', '#35684a', '#62945a');
      }

      /* 4. 受暖金灯串与顶星照亮的前景暖橄榄绿柔枝（仅占下半段，绝不形成竖向尖草纹） */
      var fn = Math.max(4, Math.floor(n * 0.58));
      for (k = 0; k < fn; k++) {
        var u3 = fn === 1 ? 0 : (k / (fn - 1)) * 1.64 - 0.82;
        var ox3 = cx + u3 * (topW * 0.52 + botW * 0.16);
        var oy3 = topY + th * 0.34;
        var tx3 = cx + u3 * botW * 0.80;
        var ty3 = botY + (1 - u3 * u3 * 0.5) * th * 0.11;
        paintCurvedBough(g, ox3, oy3, tx3, ty3, Math.max(8.0, botW * 0.105), '#29543e', '#4f8255', '#87b26a');
      }

      /* 5. 左右最外侧松枝肩头轻柔薄霜粉雪（高斯模糊融合，自然蓬松如参考图 3，绝无生硬斜白块！） */
      var snowSurf = env.surface(sw, sh);
      var sgx = snowSurf.ctx;
      sgx.fillStyle = 'rgba(232,240,255,0.58)';
      sgx.beginPath();
      sgx.ellipse(cx - botW * 0.84, botY - th * 0.05, botW * 0.14, th * 0.075, -0.22, 0, PI2);
      sgx.ellipse(cx + botW * 0.84, botY - th * 0.05, botW * 0.14, th * 0.075, 0.22, 0, PI2);
      sgx.fill();
      var blurredSnow = env.blur(snowSurf, 2.6);
      g.drawImage(blurredSnow.canvas, 0, 0, sw, sh);

      list.push({ surf: surf, cx: cx, botY: botY, topY: topY, pt: pt });
    }
    return list;
  }

  T.resize = function (env) {
    var W = env.W, H = env.H;
    var baseY = H * 0.725;
    var topY = H * 0.19;
    var th = baseY - topY;
    var halfW = Math.min(W * 0.41, th * 0.46);
    T.layout.tree = { cx: W * 0.5, baseY: baseY, topY: topY, halfW: halfW, h: th };
    var gs = Math.max(66, Math.min(110, Math.min(W, H) * 0.21));
    T.layout.gift = {
      x: W * 0.5,
      y: baseY + gs * 0.54,
      w: gs,
      h: gs * 0.88,
      hintX: W * 0.5
    };
    S.pineSprites = buildPineTierSprites(env, T.layout.tree);
  };

  /* ---------------- 背景：深靛蓝雪夜 + 暮蓝紫柔和雪地（杜绝纯白过曝，凸显暖烛光） ---------------- */
  T.drawBackground = function (ctx, env) {
    var W = env.W, H = env.H, t = env.t, E = env.E, par = env.parallax, i;
    var L = T.layout.tree;

    var sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#091128');
    sky.addColorStop(0.38, '#162248');
    sky.addColorStop(0.68, '#2b3460');
    sky.addColorStop(0.84, '#4e4e76');
    sky.addColorStop(1, '#585e88');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    var bgFade = E.easeOutCubic(E.seg(t, 0.0, 0.85));
    ctx.globalCompositeOperation = 'lighter';
    for (i = 0; i < S.nebula.length; i++) {
      var n = S.nebula[i];
      var nx = (n.x + Math.sin(t * 0.04 + n.ph) * 0.04) * W + par * W * 0.024;
      var ny = (n.y + Math.cos(t * 0.032 + n.ph) * 0.025) * H;
      env.haze(ctx, nx, ny, n.rx * W, n.ry * W, n.c, n.a * bgFade);
    }

    for (i = 0; i < S.stars.length; i++) {
      var st = S.stars[i];
      var tw = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * st.sp + st.ph));
      env.glow(ctx, st.x * W + par * W * 0.008, st.y * H, st.r * 2.9, st.c, tw * 0.8);
    }

    for (i = 0; i < S.bokehB.length; i++) {
      var b = S.bokehB[i];
      var bx = b.x * W + Math.sin(t * 0.07 * b.sp + b.ph) * W * 0.03 + par * W * 0.034;
      var by = b.y * H + Math.cos(t * 0.055 * b.sp + b.ph) * H * 0.018;
      if (i % 3 === 0) env.bokeh(ctx, bx, by, b.r * W * 0.9, b.c, b.a * 1.15 * bgFade);
      else env.soft(ctx, bx, by, b.r * W, b.c, b.a * bgFade);
    }

    /* 斜跨夜空的银蓝月光薄雾云纱（还原参考图 3 右上至左中缥缈月光云雾） */
    env.haze(ctx, W * 0.78 + par * W * 0.02, H * 0.25, W * 0.34, H * 0.09, C.moon, 0.16 * bgFade);
    env.haze(ctx, W * 0.22 + par * W * 0.02, H * 0.42, W * 0.32, H * 0.09, C.lav, 0.15 * bgFade);
    env.haze(ctx, W * 0.10, H * 0.66, W * 0.24, H * 0.08, C.warmGold, 0.14 * bgFade);
    env.haze(ctx, W * 0.90, H * 0.64, W * 0.24, H * 0.08, C.warmGold, 0.14 * bgFade);

    /* 树底柔和暮色蓝紫积雪坡地（保留丰富灰蓝紫暗部，让暖金烛光池温暖浓郁而绝不过曝！） */
    ctx.globalCompositeOperation = 'source-over';
    var snowY = L.baseY + L.h * 0.03;
    var sg1 = ctx.createLinearGradient(0, snowY - 12, 0, H);
    sg1.addColorStop(0, '#6a749e');
    sg1.addColorStop(0.32, '#8b92ba');
    sg1.addColorStop(0.70, '#9fa4c8');
    sg1.addColorStop(1, '#757ba4');
    ctx.fillStyle = sg1;
    ctx.beginPath();
    ctx.moveTo(0, snowY + 14);
    ctx.quadraticCurveTo(W * 0.26, snowY - 12, W * 0.54, snowY + 4);
    ctx.quadraticCurveTo(W * 0.80, snowY + 18, W, snowY - 6);
    ctx.lineTo(W, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();

    /* 雪地中央受烛火照耀的温暖玫瑰金柔光垫 */
    var candleWarm = E.easeOutCubic(E.seg(t, 2.0, 2.9));
    if (candleWarm > 0) {
      var wg = ctx.createRadialGradient(W * 0.5, snowY + 56, 8, W * 0.5, snowY + 56, W * 0.48);
      wg.addColorStop(0, 'rgba(255,222,172,' + (0.62 * candleWarm).toFixed(3) + ')');
      wg.addColorStop(0.55, 'rgba(242,196,162,' + (0.34 * candleWarm).toFixed(3) + ')');
      wg.addColorStop(1, 'rgba(180,160,190,0)');
      ctx.fillStyle = wg;
      ctx.fillRect(0, snowY - 10, W, H - snowY + 20);
    }

    for (i = 0; i < S.flakes.length; i++) {
      var fl = S.flakes[i];
      env.snowflake(ctx, fl.x * W + par * W * 0.02, fl.y * H + Math.sin(t * 0.5 + fl.ph) * 4, fl.r, t * 0.15 + fl.ph, C.white, 0.58 * bgFade);
    }
  };

  function drawDecoProp(ctx, env, x, y, r, dc, alpha, t) {
    if (alpha <= 0.01) return;
    ctx.save();
    var tw = 0.78 + 0.22 * Math.sin(t * 2.3 + x * 0.06);

    if (dc.kind !== 'bow') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = 'rgba(232,196,128,' + (0.68 * alpha).toFixed(3) + ')';
      ctx.lineWidth = 0.85;
      ctx.beginPath(); ctx.moveTo(x, y - r * 2.1); ctx.lineTo(x, y - r * 0.9); ctx.stroke();
    }

    if (dc.kind === 'bell') {
      ctx.globalCompositeOperation = 'lighter';
      env.glow(ctx, x, y, r * 2.8, C.gold, 0.46 * alpha * tw);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = alpha;
      ctx.translate(x, y - r * 0.95);
      ctx.rotate(Math.sin(t * 2.1 + x * 0.05) * 0.09);
      ctx.translate(0, r * 0.95);
      ctx.strokeStyle = '#f2ca78';
      ctx.lineWidth = 1.25;
      ctx.beginPath(); ctx.arc(0, -r * 0.96, r * 0.22, 0, PI2); ctx.stroke();

      var bg = ctx.createLinearGradient(-r, -r, r, r);
      bg.addColorStop(0, '#fff9e2'); bg.addColorStop(0.42, '#f6ca6e'); bg.addColorStop(1, '#b67628');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.moveTo(-r * 0.94, r * 0.62);
      ctx.bezierCurveTo(-r * 0.72, r * 0.2, -r * 0.68, -r * 0.86, 0, -r * 0.90);
      ctx.bezierCurveTo(r * 0.68, -r * 0.86, r * 0.72, r * 0.2, r * 0.94, r * 0.62);
      ctx.quadraticCurveTo(0, r * 0.82, -r * 0.94, r * 0.62);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(116,68,24,0.50)'; ctx.lineWidth = 0.85; ctx.stroke();
      ctx.strokeStyle = 'rgba(255,248,214,0.75)'; ctx.lineWidth = 1.0;
      ctx.beginPath(); ctx.moveTo(-r * 0.82, r * 0.56); ctx.quadraticCurveTo(0, r * 0.74, r * 0.82, r * 0.56); ctx.stroke();
      ctx.fillStyle = '#9e5e1c';
      ctx.beginPath(); ctx.arc(0, r * 0.76, r * 0.25, 0, PI2); ctx.fill();
    } else if (dc.kind === 'amber' || dc.kind === 'pearl') {
      var isPearl = dc.kind === 'pearl';
      ctx.globalCompositeOperation = 'lighter';
      env.glow(ctx, x, y, r * 2.8, isPearl ? C.cream : C.amber, 0.45 * alpha * tw);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = alpha;
      ctx.fillStyle = '#e4b868';
      ctx.fillRect(x - r * 0.24, y - r * 1.14, r * 0.48, r * 0.26);

      var ag = ctx.createRadialGradient(x - r * 0.34, y - r * 0.36, r * 0.08, x, y, r * 1.05);
      if (isPearl) {
        ag.addColorStop(0, '#ffffff');
        ag.addColorStop(0.5, 'rgba(235,238,245,0.92)');
        ag.addColorStop(1, 'rgba(156,162,184,0.85)');
      } else {
        ag.addColorStop(0, '#fffdf2');
        ag.addColorStop(0.34, dc.c || 'rgba(255,214,132,0.94)');
        ag.addColorStop(0.78, 'rgba(218,142,62,0.88)');
        ag.addColorStop(1, 'rgba(146,82,36,0.90)');
      }
      ctx.fillStyle = ag;
      ctx.beginPath(); ctx.arc(x, y, r, 0, PI2); ctx.fill();
      ctx.strokeStyle = 'rgba(255,244,210,0.68)'; ctx.lineWidth = 0.85; ctx.stroke();

      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.beginPath(); ctx.ellipse(x - r * 0.32, y - r * 0.32, r * 0.26, r * 0.14, -0.65, 0, PI2); ctx.fill();
    } else if (dc.kind === 'bow') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = alpha;
      ctx.translate(x, y);
      ctx.rotate(Math.sin(t * 1.6 + x) * 0.04);
      var bc = dc.c || '#f2a6b8';
      var bwg = ctx.createLinearGradient(-r, -r * 0.6, r, r * 0.8);
      bwg.addColorStop(0, '#fff0f5');
      bwg.addColorStop(0.45, bc);
      bwg.addColorStop(1, '#c97b92');
      ctx.fillStyle = bwg;
      ctx.strokeStyle = 'rgba(112,62,78,0.48)';
      ctx.lineWidth = 0.85;

      ctx.beginPath();
      ctx.moveTo(-r * 0.12, r * 0.08);
      ctx.quadraticCurveTo(-r * 0.55, r * 0.65, -r * 0.78, r * 1.28);
      ctx.lineTo(-r * 0.32, r * 1.15);
      ctx.quadraticCurveTo(-r * 0.18, r * 0.65, 0, r * 0.15);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(r * 0.12, r * 0.08);
      ctx.quadraticCurveTo(r * 0.55, r * 0.65, r * 0.78, r * 1.28);
      ctx.lineTo(r * 0.32, r * 1.15);
      ctx.quadraticCurveTo(r * 0.18, r * 0.65, 0, r * 0.15);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-r * 0.5, -r * 0.85, -r * 1.32, -r * 0.45, -r * 1.12, r * 0.12);
      ctx.bezierCurveTo(-r * 0.92, r * 0.52, -r * 0.35, r * 0.25, 0, 0);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(r * 0.5, -r * 0.85, r * 1.32, -r * 0.45, r * 1.12, r * 0.12);
      ctx.bezierCurveTo(r * 0.92, r * 0.52, r * 0.35, r * 0.25, 0, 0);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.beginPath(); ctx.ellipse(0, 0, r * 0.26, r * 0.30, 0, 0, PI2); ctx.fill(); ctx.stroke();
    } else {
      ctx.globalCompositeOperation = 'lighter';
      env.glow(ctx, x, y, r * 2.8, C.gold, 0.52 * alpha * tw);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      for (var k = 0; k < 10; k++) {
        var a = -PI * 0.5 + k * PI / 5, rr = k % 2 ? r * 0.46 : r * 1.02;
        if (k === 0) ctx.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
        else ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
      }
      ctx.closePath();
      ctx.fillStyle = '#ffe89c'; ctx.fill();
      ctx.strokeStyle = 'rgba(176,120,48,0.52)'; ctx.lineWidth = 0.8; ctx.stroke();
    }
    ctx.restore();
  }

  T.drawTree = function (ctx, env) {
    var L = T.layout.tree, t = env.t, E = env.E, i;
    if (t < 0.72) return;

    var sway = Math.sin(t * 0.9) * 1.3;
    var starOn = E.easeOutCubic(E.seg(t, 2.25, 3.12));
    var sx = L.cx + sway, sy = L.topY - L.halfW * 0.02;

    /* 1. 顶星向四周柔和发散的多束羽化放射暖金晨曦光（取代单一硬边三角光锥，还原参考图 3） */
    if (starOn > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      var rayAngles = [-0.22, 0.08, 0.36, 0.68, 0.98, 1.30, 1.57, 1.84, 2.16, 2.46, 2.78, 3.06, 3.36];
      for (i = 0; i < rayAngles.length; i++) {
        var ang = rayAngles[i] + Math.sin(t * 0.4 + i) * 0.025;
        var isDown = ang > 0.6 && ang < 2.54;
        var rLen = L.halfW * (isDown ? (0.85 + 0.35 * Math.sin((ang - 0.6) / 1.94 * PI)) : 0.72);
        var tx = sx + Math.cos(ang) * rLen, ty = sy + Math.sin(ang) * rLen;
        var nx = -Math.sin(ang), ny = Math.cos(ang);
        var wEnd = rLen * 0.13;
        var rg = ctx.createLinearGradient(sx, sy, tx, ty);
        rg.addColorStop(0, 'rgba(255,234,172,' + (0.20 * starOn).toFixed(3) + ')');
        rg.addColorStop(0.55, 'rgba(255,214,142,' + (0.08 * starOn).toFixed(3) + ')');
        rg.addColorStop(1, 'rgba(255,206,126,0)');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.moveTo(sx - nx * 3, sy - ny * 3);
        ctx.lineTo(tx - nx * wEnd, ty - ny * wEnd);
        ctx.lineTo(tx + nx * wEnd, ty + ny * wEnd);
        ctx.lineTo(sx + nx * 3, sy + ny * 3);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    /* 2. 绕树柔和金色星尘雾纱带（还原参考图 3 左中与右中环树暖金星雾） */
    var mistP = E.easeOutCubic(E.seg(t, 0.45, 2.35));
    if (mistP > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (var mk = 0; mk < 32; mk++) {
        var mu = mk / 31;
        var my = L.baseY - (0.14 + mu * 0.72) * L.h;
        var mx = L.cx + Math.sin(mu * PI * 2.1 - 0.6) * L.halfW * (1.26 - mu * 0.50);
        env.haze(ctx, mx, my, L.halfW * 0.18, L.halfW * 0.10, C.warmGold, 0.12 * mistP * Math.sin(mu * PI));
      }
      for (i = 0; i < S.swirlDust.length; i++) {
        var sd = S.swirlDust[i];
        var du = (sd.u + t * 0.024) % 1;
        var wy = L.baseY - (0.12 + du * 0.76) * L.h;
        var wx = L.cx + Math.sin(du * PI * 2.1 - 0.6) * L.halfW * (1.26 - du * 0.50) + sd.sp * L.halfW;
        env.glow(ctx, wx, wy, sd.sz * 3.1, C.gold, mistP * 0.62 * (0.5 + 0.5 * Math.sin(t * 2.2 + sd.ph)));
      }
      ctx.restore();
    }

    /* 3. 树干 */
    var trunkP = E.easeOutCubic(E.seg(t, 0.76, 1.15));
    if (trunkP > 0) {
      var tw = L.halfW * 0.20, th = L.h * 0.16 * trunkP;
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = trunkP;
      var tg = ctx.createLinearGradient(L.cx - tw * 0.5, 0, L.cx + tw * 0.5, 0);
      tg.addColorStop(0, '#462c1e'); tg.addColorStop(0.45, '#7c5238'); tg.addColorStop(1, '#3c2418');
      env.rr(ctx, L.cx - tw * 0.5, L.baseY - th * 0.52, tw, th, 4);
      ctx.fillStyle = tg; ctx.fill();
      ctx.globalAlpha = 1;
    }

    /* 4. 7 层丰满绘本冷杉松枝簇自下而上舒展浮现 */
    ctx.globalCompositeOperation = 'source-over';
    for (i = 0; i < S.pineSprites.length; i++) {
      var ps = S.pineSprites[i], pt = ps.pt;
      var tp = E.easeOutBack(E.seg(t, 0.78 + i * 0.11, 1.38 + i * 0.11));
      if (tp <= 0.01) continue;
      var targetBotY = L.baseY - pt.v0 * L.h;
      var tcx = L.cx + sway * (0.12 + i * 0.14);

      ctx.save();
      ctx.globalAlpha = Math.min(1, tp * 1.15);
      ctx.translate(tcx, targetBotY + (1 - Math.min(1, tp)) * 14);
      ctx.scale(0.86 + 0.14 * tp, 0.86 + 0.14 * tp);
      ctx.drawImage(ps.surf.canvas, -ps.cx, -ps.botY, ps.surf.w, ps.surf.h);
      ctx.restore();
    }

    /* 绘本挂饰（统一置于松枝之上，避免被上层松枝遮挡） */
    for (var d = 0; d < S.deco.length; d++) {
      var dc = S.deco[d];
      var ti = dc.tier, pt2 = PINE_TIERS[ti];
      var dp = E.easeOutBack(E.seg(t, 1.06 + ti * 0.11, 1.56 + ti * 0.11));
      if (dp <= 0.01) continue;
      var tBot = L.baseY - pt2.v0 * L.h, tTop = L.baseY - pt2.v1 * L.h;
      var tcx2 = L.cx + sway * (0.12 + ti * 0.14);
      var dw = L.halfW * (pt2.w1 + (pt2.w0 - pt2.w1) * dc.v);
      var dx = tcx2 + dc.u * dw;
      var dy = tBot - (tBot - tTop) * dc.v;
      drawDecoProp(ctx, env, dx, dy, Math.max(5.6, L.halfW * 0.058) * dc.r * Math.min(1.06, dp), dc, Math.min(1, dp), t);
    }

    /* 5. 交错垂坠暖金细灯串沿螺旋流光引燃（带飞驰流光引线火花！） */
    var wireProg = E.easeInOutQuart(E.seg(t, 0.96, 2.24));
    if (wireProg > 0) {
      for (i = 0; i < S.garlands.length; i++) {
        var gl = S.garlands[i];
        var gp = E.clamp((wireProg - i * 0.11) / 0.34, 0, 1);
        if (gp <= 0) continue;
        var vMid = (gl.vL + gl.vR) * 0.5;
        var gcx = L.cx + sway * (0.18 + vMid * 0.8);
        var xL = gcx - L.halfW * gl.w, yL = L.baseY - gl.vL * L.h;
        var xR = gcx + L.halfW * gl.w, yR = L.baseY - gl.vR * L.h;
        var cpx = gcx, cpy = (yL + yR) * 0.5 + gl.sag * L.h * 2.1;

        ctx.save();
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = 'rgba(232,192,118,' + (0.70 * gp).toFixed(3) + ')';
        ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.moveTo(xL, yL); ctx.quadraticCurveTo(cpx, cpy, xR, yR); ctx.stroke();

        ctx.globalCompositeOperation = 'lighter';
        if (gp > 0.02 && gp < 0.98) {
          var igp = 1 - gp;
          var spx = igp * igp * xL + 2 * igp * gp * cpx + gp * gp * xR;
          var spy = igp * igp * yL + 2 * igp * gp * cpy + gp * gp * yR;
          env.glow(ctx, spx, spy, 18, C.gold, 0.95);
          env.spark(ctx, spx, spy, 13, C.white, 0.98);
        }
        for (var b = 0; b < gl.n; b++) {
          var u = (b + 0.5) / gl.n;
          var bp = E.clamp((gp - u * 0.65) / 0.35, 0, 1);
          if (bp <= 0) continue;
          var iu = 1 - u;
          var bx = iu * iu * xL + 2 * iu * u * cpx + u * u * xR;
          var by = iu * iu * yL + 2 * iu * u * cpy + u * u * yR;
          var twk = 0.68 + 0.32 * Math.sin(t * 3.1 + i * 1.9 + b);
          env.glow(ctx, bx, by, L.halfW * 0.105, C.warmGold, bp * twk * 0.82);
          env.glow(ctx, bx, by, L.halfW * 0.032, C.white, bp * twk);
        }
        ctx.restore();
      }
    }

    /* 6. 顶星 */
    var starP = E.easeOutBack(E.seg(t, 2.25, 2.95));
    if (starOn > 0) {
      var sr = Math.max(16, L.halfW * 0.17);
      var pulse = 0.92 + 0.08 * Math.sin(t * 2.2);
      ctx.globalCompositeOperation = 'lighter';
      env.glow(ctx, sx, sy, sr * 4.2 * pulse, C.warmGold, 0.56 * starOn);
      env.glow(ctx, sx, sy, sr * 2.0 * pulse, C.cream, 0.80 * starOn);

      ctx.save();
      ctx.translate(sx, sy);
      var sc = Math.max(0.01, starP);
      ctx.scale(sc, sc);
      ctx.globalCompositeOperation = 'source-over';
      ctx.beginPath();
      for (i = 0; i < 10; i++) {
        var sa = -PI * 0.5 + i * PI / 5, rr = i % 2 === 0 ? sr : sr * 0.45;
        if (i === 0) ctx.moveTo(Math.cos(sa) * rr, Math.sin(sa) * rr);
        else ctx.lineTo(Math.cos(sa) * rr, Math.sin(sa) * rr);
      }
      ctx.closePath();
      var stg = ctx.createRadialGradient(-sr * 0.18, -sr * 0.2, 1, 0, 0, sr);
      stg.addColorStop(0, '#ffffff'); stg.addColorStop(0.45, '#ffeb9e'); stg.addColorStop(1, '#dfa046');
      ctx.fillStyle = stg; ctx.fill();
      ctx.strokeStyle = 'rgba(255,250,230,0.92)'; ctx.lineWidth = 1.1; ctx.stroke();
      ctx.restore();
    }
  };

  T.drawForeground = function (ctx, env) {
    var W = env.W, H = env.H, t = env.t, dt = env.dt, E = env.E, par = env.parallax, i;
    var fa = E.easeOutCubic(E.seg(t, 0.1, 1.0));
    ctx.globalCompositeOperation = 'lighter';
    for (i = 0; i < S.snow.length; i++) {
      var s = S.snow[i];
      s.y += s.vy * dt;
      if (s.y > 1.04) { s.y = -0.04; s.x = Math.random(); }
      var x = s.x * W + Math.sin(t * s.sw + s.ph) * 11 + par * W * 0.03 * s.r;
      env.glow(ctx, x, s.y * H, s.r * 2.6, C.cream, 0.52 * fa * (0.65 + 0.35 * Math.sin(t * 1.8 + s.ph)));
    }
    for (i = 0; i < S.bokehF.length; i++) {
      var b = S.bokehF[i];
      env.soft(ctx, b.x * W + par * W * 0.065, b.y * H + Math.cos(t * 0.09 + b.ph) * H * 0.015, b.r * W, b.c, b.a * fa);
    }
  };

  /* 精致绘本奶油粗柱蜡烛（带融蜡滴边与清晰摇曳火苗，绝不过曝发白！） */
  function drawCandle(ctx, env, cx, baseY, cw, ch, bodyRise, flameOn, t, ph, tint) {
    if (bodyRise <= 0) return;
    var h = ch * bodyRise;
    var x = cx - cw * 0.5, y = baseY - h;

    ctx.save();
    /* 柔和克制的雪地烛光影（控制强度不烧穿蜡烛本身！） */
    if (flameOn > 0) {
      ctx.globalCompositeOperation = 'lighter';
      env.haze(ctx, cx, baseY + 2, cw * 2.8, cw * 0.85, C.amber, 0.24 * flameOn);
    }

    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = Math.min(1, bodyRise * 1.3);
    /* 蜡烛底影 */
    ctx.fillStyle = 'rgba(72,62,92,0.34)';
    ctx.beginPath(); ctx.ellipse(cx, baseY + 1.5, cw * 0.62, cw * 0.20, 0, 0, PI2); ctx.fill();

    var cg = ctx.createLinearGradient(x, y, x + cw, y + h);
    cg.addColorStop(0, tint);
    cg.addColorStop(0.55, '#f2d2ac');
    cg.addColorStop(1, '#c89e74');
    env.rr(ctx, x, y, cw, h, cw * 0.22);
    ctx.fillStyle = cg;
    ctx.fill();
    ctx.strokeStyle = 'rgba(116,78,52,0.48)';
    ctx.lineWidth = 0.95;
    ctx.stroke();

    /* 烛顶凹口与融蜡垂滴 */
    ctx.fillStyle = '#fff9ee';
    ctx.beginPath(); ctx.ellipse(cx, y + 1.8, cw * 0.48, cw * 0.18, 0, 0, PI2); ctx.fill();
    ctx.strokeStyle = 'rgba(136,92,62,0.36)'; ctx.lineWidth = 0.75; ctx.stroke();
    ctx.fillStyle = '#fff6e6';
    ctx.beginPath();
    ctx.moveTo(x + cw * 0.22, y + 2);
    ctx.quadraticCurveTo(x + cw * 0.22, y + cw * 0.48, x + cw * 0.30, y + cw * 0.48);
    ctx.quadraticCurveTo(x + cw * 0.38, y + cw * 0.48, x + cw * 0.38, y + 2);
    ctx.fill();

    if (flameOn > 0.01) {
      var sway = (Math.sin(t * 6.8 + ph) * 0.6 + Math.sin(t * 11.2 + ph * 1.7) * 0.4) * cw * 0.20;
      var stretch = 0.92 + 0.12 * Math.sin(t * 8.4 + ph * 2.1);
      var fh = Math.max(9.5, cw * 0.88) * flameOn * stretch;
      var fw = Math.max(3.6, cw * 0.32) * flameOn;

      ctx.strokeStyle = '#3e2618';
      ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(cx, y + 1); ctx.lineTo(cx + sway * 0.15, y - 3); ctx.stroke();

      /* 柔和暖橙烛光晕（克制 alpha 保持橙金饱和度） */
      ctx.globalCompositeOperation = 'lighter';
      env.glow(ctx, cx + sway * 0.3, y - fh * 0.45, fh * 2.8, C.amber, 0.32 * flameOn);

      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = flameOn;
      var fg = ctx.createRadialGradient(cx + sway * 0.25, y - fh * 0.32, 0.5, cx + sway * 0.35, y - fh * 0.45, fh * 0.78);
      fg.addColorStop(0, '#ffffff');
      fg.addColorStop(0.45, '#ffe078');
      fg.addColorStop(1, '#ef8228');
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.moveTo(cx + sway, y - fh - 2);
      ctx.bezierCurveTo(cx + fw + sway * 0.5, y - fh * 0.55, cx + fw, y - 2, cx, y - 2);
      ctx.bezierCurveTo(cx - fw, y - 2, cx - fw + sway * 0.5, y - fh * 0.55, cx + sway, y - fh - 2);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  T.drawGift = function (ctx, env) {
    var G = T.layout.gift, t = env.t, E = env.E, i;
    var w = G.w, h = G.h;
    var candleBase = E.easeOutCubic(E.seg(t, 1.85, 2.45));
    var gp = E.seg(t, 1.95, 2.75);
    var a = E.easeOutCubic(E.seg(t, 1.95, 2.45));

    /* 后排两只中型陪衬礼盒（还原参考图 3 丰富礼盒簇拥构图） */
    if (a > 0.01) {
      env.isoGift(ctx, {
        x: G.x - w * 0.62, y: G.y - h * 0.16, w: w * 0.46, h: h * 0.44, alpha: a * 0.95,
        leftTop: '#e6b29c', leftBot: '#c28874', rightTop: '#d49a86', rightBot: '#ad7262',
        lidTop: '#f4d0be', lidLeft: '#e8b8a4', lidRight: '#ce9c8a',
        ribbonLeft: '#ffe6b8', ribbonRight: '#dfba82', ribbonTop: '#fff0d0', bowCol: '#ffe6b4', bowScale: 0.34
      });
      env.isoGift(ctx, {
        x: G.x + w * 0.60, y: G.y - h * 0.14, w: w * 0.44, h: h * 0.42, alpha: a * 0.95,
        leftTop: '#c4d2c4', leftBot: '#94a296', rightTop: '#b0beb2', rightBot: '#829086',
        lidTop: '#dce6da', lidLeft: '#c6d2c6', lidRight: '#aebaa8',
        ribbonLeft: '#f5d49e', ribbonRight: '#d6b078', ribbonTop: '#fce4b8', bowCol: '#f6d69c', bowScale: 0.34
      });
    }

    /* 4 支高低错落的暖奶油粗柱蜡烛 */
    for (i = 0; i < S.candles.length; i++) {
      var cd = S.candles[i];
      var fl = E.easeOutCubic(E.seg(t, 2.05 + cd.delay, 2.55 + cd.delay));
      drawCandle(ctx, env, G.x + cd.dx * w, G.y + h * 0.34 + cd.dy * h, w * cd.w, h * cd.h, candleBase, fl, t, cd.ph, cd.tint);
    }

    /* 前侧两只迷你精致小礼盒（置于蜡烛与大礼盒之间，严格还原参考图 3） */
    if (a > 0.01) {
      env.isoGift(ctx, {
        x: G.x - w * 0.72, y: G.y + h * 0.24, w: w * 0.32, h: h * 0.28, alpha: a,
        leftTop: '#f2ca9c', leftBot: '#cfa072', rightTop: '#dfb284', rightBot: '#ba8c60',
        lidTop: '#fae0be', lidLeft: '#f2ca9c', lidRight: '#dcb082',
        ribbonLeft: '#ec928e', ribbonRight: '#cc7270', ribbonTop: '#f6a8a4', bowCol: '#f49a96', bowScale: 0.36
      });
      env.isoGift(ctx, {
        x: G.x + w * 0.72, y: G.y + h * 0.25, w: w * 0.34, h: h * 0.30, alpha: a,
        leftTop: '#f5cc9a', leftBot: '#d2a06e', rightTop: '#e2b480', rightBot: '#be8c5c',
        lidTop: '#fce2bc', lidLeft: '#f5cc9a', lidRight: '#deb280',
        ribbonLeft: '#ffeab8', ribbonRight: '#dfc282', ribbonTop: '#fff4d0', bowCol: '#ffe8b0', bowScale: 0.36
      });
    }

    /* 中央大号 3D 等轴珊瑚粉金丝带主礼盒 */
    if (gp > 0) {
      var bounce = E.easeOutBack(gp);
      var breath = 0.5 + 0.5 * Math.sin(t * 2.2);
      ctx.save();
      var sc = 0.74 + 0.26 * Math.min(1.06, bounce);
      ctx.translate(G.x, G.y + h * 0.36);
      ctx.scale(sc, sc);
      ctx.translate(-G.x, -(G.y + h * 0.36) + (1 - bounce) * -20);

      ctx.globalCompositeOperation = 'lighter';
      env.glow(ctx, G.x, G.y, w * (0.95 + 0.1 * breath), C.warmGold, a * 0.28);

      env.isoGift(ctx, {
        x: G.x,
        y: G.y,
        w: w,
        h: h,
        alpha: a,
        lid: env.giftLid,
        crystal: false,
        leftTop: '#fba8b2',
        leftBot: '#de7282',
        rightTop: '#ec8c9a',
        rightBot: '#c65c6e',
        lidTop: '#ffccd2',
        lidLeft: '#fba8b2',
        lidRight: '#e28290',
        ribbonLeft: '#ffe8a8',
        ribbonRight: '#e4b868',
        ribbonTop: '#fff3c8',
        bowCol: '#fff0b8',
        bowCol2: '#e8b664',
        bowScale: 0.45,
        bowStroke: 'rgba(148,96,38,0.55)',
        shadowCol: 'rgba(54,44,78,0.38)'
      });
      /* 礼盒包装纸上闪烁的绘本细金星点与环盒暖金星丝（还原参考图 3 大礼盒细节！） */
      ctx.globalCompositeOperation = 'lighter';
      var spSpots = [[-0.28, 0.08], [-0.14, 0.24], [0.22, 0.12], [0.30, 0.28], [-0.32, 0.28]];
      for (i = 0; i < spSpots.length; i++) {
        var stw = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 2.8 + i * 1.6));
        env.star4(ctx, G.x + spSpots[i][0] * w, G.y + spSpots[i][1] * h, 3.8, 0, C.cream, a * stw * 0.85);
      }
      ctx.restore();
    }

    /* 入场 1.95-2.65s：一颗流光金火萤跳跃依次点燃 4 支蜡烛的童话仪式感 */
    if (t >= 1.95 && t <= 2.68) {
      var fp = E.seg(t, 1.95, 2.65);
      var idxF = fp * 3;
      var c0 = S.candles[Math.min(2, Math.floor(idxF))], c1 = S.candles[Math.min(3, Math.floor(idxF) + 1)];
      var sub = idxF - Math.floor(idxF);
      var fx0 = G.x + c0.dx * w, fy0 = G.y + h * 0.34 + c0.dy * h - h * c0.h;
      var fx1 = G.x + c1.dx * w, fy1 = G.y + h * 0.34 + c1.dy * h - h * c1.h;
      var fpx = fx0 + (fx1 - fx0) * sub;
      var fpy = fy0 + (fy1 - fy0) * sub - Math.sin(sub * PI) * h * 0.42;
      ctx.globalCompositeOperation = 'lighter';
      env.glow(ctx, fpx, fpy, 22, C.amber, 0.95);
      env.spark(ctx, fpx, fpy, 15, C.white, 1);
    }
  };

  T.drawOrnament = function (ctx, x, y, s, i, env, vis) {
    var kinds = ['bell', 'amber', 'star'];
    drawDecoProp(ctx, env, x, y, s * 1.05, { kind: kinds[i % 3] }, vis, env.t);
  };

  return T;
};
