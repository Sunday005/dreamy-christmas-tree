/* themes/theme02_cloud.js
 * 02 悬浮云朵岛 —— 入场 3.2s（水彩奶油马卡龙精修版 · 严格对标参考图 2）
 * 视觉：薰衣草紫柔和过渡至暖杏蜜桃云海；光学柔化一体式蓬松立体粉白云朵岛（环绕云雾流丝 + 双云上小胖星）；
 *       比例协调的 6 层连贯波浪裙摆马卡龙奶油树（微笑小姜饼人、法式马卡龙、薄荷漩涡糖、粉缎蝴蝶结、糖果球与暖金灯串）；
 *       戴迷你红白圣诞帽的圆润金顶星；左右宽轨清晰可见的双迷你土星小星球；3D 蜜桃粉礼盒稳坐云朵中央。
 * 自包含工厂函数：不依赖任何外部闭包
 */
window.XmasStudio = window.XmasStudio || {};
window.XmasStudio.createTheme02 = function () {
  'use strict';
  var PI = Math.PI, PI2 = PI * 2;
  var C = {
    white: [255, 255, 255],
    cream: [255, 248, 232],
    peach: [255, 212, 188],
    pink: [255, 184, 212],
    lav: [204, 186, 248],
    mint: [168, 234, 210],
    gold: [255, 222, 144],
    warmGold: [255, 198, 110],
    amber: [255, 184, 108]
  };

  var T = {
    id: 'theme02',
    name: '\u60ac\u6d6e\u4e91\u6735\u5c9b',
    introDuration: 3.2,
    style: 'cute',
    ui: {
      bg: '#7d82bc',
      accent: '#f4a4c0',
      accent2: '#f5cf92',
      ink: '#4a324e',
      pulse: [255, 236, 182],
      hint: 'rgba(102,64,82,0.94)',
      hintShadow: 'rgba(255,250,244,0.94)'
    },
    ringStyle: {
      color: 'rgba(255,250,240,',
      glow: 'rgba(255,196,216,0.95)',
      stroke: 'rgba(106,72,114,0.34)'
    },
    burstColors: [C.pink, C.gold, C.lav, C.mint, C.white],
    ornamentSlots: [
      { u: -0.50, v: 0.18 }, { u: 0.50, v: 0.28 }, { u: -0.40, v: 0.42 },
      { u: 0.36, v: 0.55 }, { u: -0.26, v: 0.68 }, { u: 0.20, v: 0.79 }
    ],
    layout: {}
  };

  var S = {};

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick(arr) { return arr[(Math.random() * arr.length) | 0]; }
  function rgba(c, a) {
    a = a < 0 ? 0 : (a > 1 ? 1 : a);
    return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a.toFixed(3) + ')';
  }

  /* 5 层比例饱满圆润的波浪奶油树冠（1:1 严格还原参考图 2 的 5 层马卡龙色阶：薄荷绿 -> 草莓粉 -> 嫩青绿 -> 香草奶黄 -> 薄荷绿圆润顶冠） */
  var TIERS = [
    { v0: 0.08, v1: 0.34, w0: 0.46, w1: 1.00, waves: 7, topC: '#c6eed2', midC: '#8fc8a6', botC: '#649e86', pleat: 'rgba(54,98,86,0.20)', line: 'rgba(72,108,96,0.46)' },
    { v0: 0.25, v1: 0.50, w0: 0.38, w1: 0.84, waves: 6, topC: '#fde8ee', midC: '#f7bed0', botC: '#d992ac', pleat: 'rgba(148,88,114,0.20)', line: 'rgba(136,86,108,0.45)' },
    { v0: 0.42, v1: 0.66, w0: 0.29, w1: 0.68, waves: 6, topC: '#d4f2d8', midC: '#9ed6b2', botC: '#6eab8e', pleat: 'rgba(58,104,88,0.18)', line: 'rgba(74,112,96,0.44)' },
    { v0: 0.58, v1: 0.81, w0: 0.19, w1: 0.52, waves: 5, topC: '#fff8e2', midC: '#f7e3b4', botC: '#dcc28e', pleat: 'rgba(156,126,84,0.18)', line: 'rgba(142,116,82,0.44)' },
    { v0: 0.74, v1: 0.98, w0: 0.00, w1: 0.35, waves: 4, topC: '#e8fae8', midC: '#a8deb8', botC: '#78b496', pleat: 'rgba(62,108,92,0.18)', line: 'rgba(78,116,98,0.44)', isTop: true }
  ];

  T.init = function () {
    var i;
    S.stars = [];
    for (i = 0; i < 65; i++) {
      S.stars.push({
        x: Math.random(),
        y: Math.random() * 0.66,
        r: rnd(0.4, 1.4),
        sp: rnd(0.7, 2.2),
        ph: rnd(0, PI2),
        c: pick([C.white, C.cream, C.gold])
      });
    }
    S.nebula = [
      { x: 0.18, y: 0.20, rx: 0.72, ry: 0.40, c: [174, 162, 232], a: 0.15, ph: 0.4 },
      { x: 0.84, y: 0.34, rx: 0.74, ry: 0.44, c: [255, 198, 214], a: 0.17, ph: 1.9 },
      { x: 0.50, y: 0.76, rx: 0.96, ry: 0.42, c: [255, 224, 196], a: 0.20, ph: 3.1 }
    ];
    S.bokehB = [];
    for (i = 0; i < 12; i++) {
      S.bokehB.push({
        x: Math.random(),
        y: rnd(0.06, 0.88),
        r: rnd(0.030, 0.072),
        c: pick([C.cream, C.pink, C.gold, C.lav]),
        a: rnd(0.09, 0.19),
        sp: rnd(0.35, 0.8),
        ph: rnd(0, PI2)
      });
    }
    S.bokehF = [];
    for (i = 0; i < 6; i++) {
      S.bokehF.push({
        x: i % 2 === 0 ? rnd(-0.04, 0.18) : rnd(0.82, 1.04),
        y: rnd(0.14, 0.95),
        r: rnd(0.065, 0.13),
        c: pick([C.cream, C.peach, C.pink]),
        a: rnd(0.07, 0.13),
        ph: rnd(0, PI2)
      });
    }

    S.flakes = [
      { x: 0.32, y: 0.24, r: 9.5, ph: 0.3 },
      { x: 0.82, y: 0.38, r: 7.5, ph: 1.8 },
      { x: 0.08, y: 0.60, r: 7.5, ph: 3.2 },
      { x: 0.66, y: 0.83, r: 8.5, ph: 4.5 }
    ];

    S.bgClouds = [
      { x: 0.14, y: 0.29, w: 0.38, h: 0.085, ph: 0.5 },
      { x: 0.88, y: 0.22, w: 0.34, h: 0.075, ph: 1.8 },
      { x: 0.72, y: 0.32, w: 0.21, h: 0.052, ph: 3.1 },
      { x: 0.08, y: 0.52, w: 0.32, h: 0.080, ph: 4.2 },
      { x: 0.91, y: 0.58, w: 0.34, h: 0.085, ph: 2.3 }
    ];

    /* 丰富可爱的甜品挂饰（严格对标参考图 2：微笑小姜饼人、马卡龙、薄荷漩涡糖、粉蝴蝶结、清透糖果球） */
    S.props = [
      { tier: 0, u: -0.78, v: 0.18, kind: 'ball', c: '#b8dcf0', r: 0.95 },
      { tier: 0, u: -0.54, v: 0.34, kind: 'ginger', tilt: -0.12, r: 1.05 },
      { tier: 0, u: -0.18, v: 0.28, kind: 'candy', r: 1.0 },
      { tier: 0, u: 0.24, v: 0.30, kind: 'bow', c: '#f7a6c0', r: 1.15 },
      { tier: 0, u: 0.50, v: 0.14, kind: 'ball', c: '#f6a8c0', r: 0.95 },
      { tier: 0, u: 0.70, v: 0.28, kind: 'macaron', c: '#f6d598', r: 1.02 },

      { tier: 1, u: -0.66, v: 0.24, kind: 'ball', c: '#ffe0a2', r: 0.9 },
      { tier: 1, u: -0.42, v: 0.34, kind: 'macaron', c: '#f6b0c4', r: 1.04 },
      { tier: 1, u: -0.10, v: 0.26, kind: 'ball', c: '#9cd8f0', r: 0.85 },
      { tier: 1, u: 0.44, v: 0.38, kind: 'ginger', tilt: 0.14, r: 1.05 },
      { tier: 1, u: 0.70, v: 0.28, kind: 'ball', c: '#c8b8f4', r: 0.95 },

      { tier: 2, u: 0.18, v: 0.26, kind: 'ball', c: '#ffe09a', r: 1.00 },
      { tier: 2, u: 0.50, v: 0.22, kind: 'ball', c: '#c6b6f2', r: 0.92 },

      { tier: 3, u: -0.60, v: 0.24, kind: 'ball', c: '#fed29c', r: 0.88 },
      { tier: 3, u: -0.26, v: 0.30, kind: 'ginger', tilt: -0.10, r: 1.04 },
      { tier: 3, u: 0.16, v: 0.26, kind: 'candy', r: 0.95 },
      { tier: 3, u: 0.56, v: 0.24, kind: 'macaron', c: '#a4e0ce', r: 1.02 },

      { tier: 4, u: -0.34, v: 0.28, kind: 'ball', c: '#f7aec4', r: 0.94 },
      { tier: 4, u: 0.30, v: 0.28, kind: 'bow', c: '#f7a6c0', r: 1.10 }
    ];

    S.garlands = [
      { vL: 0.21, vR: 0.16, sag: 0.046, w: 0.88, n: 8 },
      { vL: 0.36, vR: 0.31, sag: 0.042, w: 0.74, n: 7 },
      { vL: 0.52, vR: 0.47, sag: 0.038, w: 0.60, n: 6 },
      { vL: 0.68, vR: 0.63, sag: 0.032, w: 0.45, n: 5 },
      { vL: 0.82, vR: 0.78, sag: 0.024, w: 0.28, n: 4 }
    ];

    S.ribbonDust = [];
    for (i = 0; i < 200; i++) {
      S.ribbonDust.push({
        u: Math.random(),
        spread: (Math.random() + Math.random() - 1) * 0.11,
        vy: (Math.random() - 0.5) * 0.05,
        sz: rnd(0.6, 1.85),
        ph: rnd(0, PI2),
        sp: Math.random() < 0.14
      });
    }

    S.floatDust = [];
    for (i = 0; i < 42; i++) {
      S.floatDust.push({
        x: Math.random(),
        y: Math.random(),
        r: rnd(0.7, 2.0),
        vy: rnd(-0.015, -0.005),
        ph: rnd(0, PI2),
        c: pick([C.cream, C.gold, C.pink])
      });
    }
  };

  /* 离屏预渲染：6 层连贯雕塑感波浪奶油树冠 */
  function buildTierSprites(env, L) {
    var list = [];
    for (var i = 0; i < TIERS.length; i++) {
      var td = TIERS[i];
      var botW = L.halfW * td.w1;
      var topW = L.halfW * td.w0;
      var th = (td.v1 - td.v0) * L.h;
      var pad = Math.max(20, botW * 0.26);
      var sw = botW * 2 + pad * 2;
      var sh = th + pad * 2;
      var cx = sw * 0.5;
      var topY = pad * 0.75;
      var botY = topY + th;
      var n = td.waves;

      function buildSkirtPath(g, dyOff) {
        var oy = dyOff || 0;
        g.beginPath();
        if (td.isTop) {
          g.moveTo(cx, topY - th * 0.04 + oy);
          g.bezierCurveTo(cx + botW * 0.36, topY + th * 0.34 + oy, cx + botW * 1.04, botY - th * 0.16 + oy, cx + botW * 0.94, botY + oy);
        } else {
          g.moveTo(cx - topW, topY + oy);
          g.quadraticCurveTo(cx, topY - th * 0.06 + oy, cx + topW, topY + oy);
          g.bezierCurveTo(cx + topW + (botW - topW) * 0.55, topY + th * 0.46 + oy, cx + botW * 1.06, botY - th * 0.18 + oy, cx + botW * 0.96, botY - th * 0.02 + oy);
        }

        var span = botW * 1.92, startX = cx + botW * 0.96;
        for (var k = 0; k < n; k++) {
          var xm = startX - (k + 0.5) * (span / n);
          var x2 = startX - (k + 1) * (span / n);
          var uMid = (xm - cx) / botW;
          var arcDrop = (1 - uMid * uMid * 0.52) * th * 0.24;
          var valleyDrop = (1 - ((x2 - cx) / botW) * ((x2 - cx) / botW) * 0.52) * th * 0.06;
          var yEnd = (k === n - 1) ? (botY - th * 0.02 + oy) : (botY + valleyDrop + oy);
          g.quadraticCurveTo(xm, botY + arcDrop + oy, x2, yEnd);
        }

        if (td.isTop) {
          g.bezierCurveTo(cx - botW * 1.04, botY - th * 0.16 + oy, cx - botW * 0.36, topY + th * 0.34 + oy, cx, topY - th * 0.04 + oy);
        } else {
          g.bezierCurveTo(cx - botW * 1.06, botY - th * 0.18 + oy, cx - topW - (botW - topW) * 0.55, topY + th * 0.46 + oy, cx - topW, topY + oy);
        }
        g.closePath();
      }

      var shSurf = env.surface(sw, sh);
      shSurf.ctx.fillStyle = 'rgba(74,56,88,0.28)';
      buildSkirtPath(shSurf.ctx, 5.0);
      shSurf.ctx.fill();
      var blurredSh = env.blur(shSurf, 4.5);

      var surf = env.surface(sw, sh);
      var g = surf.ctx;
      g.drawImage(blurredSh.canvas, 0, 0, sw, sh);

      buildSkirtPath(g, 0);
      var bg = g.createLinearGradient(cx - botW * 0.2, topY, cx + botW * 0.15, botY + th * 0.24);
      bg.addColorStop(0, td.topC);
      bg.addColorStop(0.58, td.midC);
      bg.addColorStop(1, td.botC);
      g.fillStyle = bg;
      g.fill();

      g.save();
      g.clip();
      var span2 = botW * 1.92, startX2 = cx + botW * 0.96;
      for (var p = 1; p < n; p++) {
        var vx = startX2 - p * (span2 / n);
        var vu = (vx - cx) / botW;
        var vy = botY + (1 - vu * vu * 0.52) * th * 0.06;
        var pg = g.createLinearGradient(vx, vy, vx * 0.72 + cx * 0.28, vy - th * 0.50);
        pg.addColorStop(0, td.pleat);
        pg.addColorStop(1, 'rgba(0,0,0,0)');
        g.strokeStyle = pg;
        g.lineWidth = Math.max(2.2, botW * 0.036);
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(vx, vy + 2);
        g.quadraticCurveTo(vx * 0.86 + cx * 0.14, vy - th * 0.22, vx * 0.72 + cx * 0.28, vy - th * 0.44);
        g.stroke();
      }
      for (p = 0; p < n; p++) {
        var mx = startX2 - (p + 0.5) * (span2 / n);
        var mu = (mx - cx) / botW;
        var my = botY + (1 - mu * mu * 0.52) * th * 0.16;
        g.fillStyle = 'rgba(255,255,255,0.34)';
        g.beginPath();
        g.ellipse(mx - (span2 / n) * 0.10, my - th * 0.06, (span2 / n) * 0.22, th * 0.075, -0.2, 0, PI2);
        g.fill();
      }
      g.restore();

      buildSkirtPath(g, 0);
      g.strokeStyle = td.line;
      g.lineWidth = 1.1;
      g.stroke();

      list.push({ surf: surf, cx: cx, botY: botY, topY: topY, td: td });
    }
    return list;
  }

  /* 离屏预渲染：浑然一体又富有棉花糖立体酒窝的蓬松积云岛（消除独立圆球气泡边，1:1 还原参考图 2 柔润云朵质感） */
  function buildCloudIslandSprite(env, IS) {
    var W = IS.w * 1.48, H = IS.h * 1.80;
    var raw = env.surface(W, H);
    var g = raw.ctx;
    var cx = W * 0.5, cy = H * 0.48;
    var w = IS.w, h = IS.h;

    var puffs = [
      { dx: -0.25, dy: 0.20, rx: 0.21, ry: 0.28, row: 2 },
      { dx: 0.25, dy: 0.20, rx: 0.21, ry: 0.28, row: 2 },
      { dx: -0.09, dy: 0.26, rx: 0.23, ry: 0.30, row: 2 },
      { dx: 0.10, dy: 0.25, rx: 0.22, ry: 0.30, row: 2 },
      { dx: -0.26, dy: -0.11, rx: 0.21, ry: 0.29, row: 0 },
      { dx: 0.26, dy: -0.11, rx: 0.21, ry: 0.29, row: 0 },
      { dx: -0.10, dy: -0.17, rx: 0.23, ry: 0.31, row: 0 },
      { dx: 0.10, dy: -0.17, rx: 0.23, ry: 0.31, row: 0 },
      { dx: -0.38, dy: 0.02, rx: 0.18, ry: 0.27, row: 1 },
      { dx: 0.38, dy: 0.02, rx: 0.18, ry: 0.27, row: 1 },
      { dx: 0.0, dy: -0.04, rx: 0.32, ry: 0.28, row: 0 },
      { dx: -0.26, dy: 0.07, rx: 0.20, ry: 0.28, row: 1 },
      { dx: 0.26, dy: 0.08, rx: 0.20, ry: 0.28, row: 1 },
      { dx: -0.11, dy: 0.12, rx: 0.21, ry: 0.28, row: 1 },
      { dx: 0.12, dy: 0.12, rx: 0.21, ry: 0.28, row: 1 }
    ];

    function unionPath(gx) {
      gx.beginPath();
      for (var i = 0; i < puffs.length; i++) {
        var p = puffs[i];
        gx.moveTo(cx + p.dx * w + p.rx * w, cy + p.dy * h);
        gx.ellipse(cx + p.dx * w, cy + p.dy * h, p.rx * w, p.ry * h, 0, 0, PI2);
      }
    }

    /* 1. 一体融合的奶油蜜桃->粉紫云朵基底（彻底消除气泡黑圈！） */
    unionPath(g);
    var bg = g.createLinearGradient(cx, cy - h * 0.48, cx, cy + h * 0.56);
    bg.addColorStop(0, '#fffdf9');
    bg.addColorStop(0.38, '#fde8ee');
    bg.addColorStop(0.72, '#e8c9e2');
    bg.addColorStop(1, '#c5a6d0');
    g.fillStyle = bg;
    g.fill();

    /* 2. 在融合云朵内部用柔和径向渐变轻染每朵云包的受光暖顶与下缘柔和紫粉酒窝 */
    var shade = env.surface(W, H);
    var sg = shade.ctx;
    for (var i = 0; i < puffs.length; i++) {
      var pf = puffs[i];
      var px = cx + pf.dx * w, py = cy + pf.dy * h;
      var prx = pf.rx * w, pry = pf.ry * h;
      if (pf.row === 1) {
        /* 中前排云朵下沿柔和粉紫体积凹窝 */
        var dg = sg.createRadialGradient(px, py + pry * 0.45, 2, px, py + pry * 0.45, prx * 0.95);
        dg.addColorStop(0, 'rgba(174,140,198,0.34)');
        dg.addColorStop(1, 'rgba(174,140,198,0)');
        sg.fillStyle = dg;
        sg.beginPath(); sg.ellipse(px, py + pry * 0.42, prx * 0.95, pry * 0.55, 0, 0, PI2); sg.fill();
      }
      if (pf.row <= 1) {
        /* 云朵上缘柔暖奶白受光凸面（向透明自然羽化，绝不形成硬圆圈！） */
        var hg = sg.createRadialGradient(px - prx * 0.16, py - pry * 0.24, 2, px - prx * 0.10, py - pry * 0.14, prx * 0.92);
        hg.addColorStop(0, 'rgba(255,253,248,0.88)');
        hg.addColorStop(0.55, 'rgba(255,246,242,0.40)');
        hg.addColorStop(1, 'rgba(255,246,242,0)');
        sg.fillStyle = hg;
        sg.beginPath(); sg.ellipse(px - prx * 0.08, py - pry * 0.12, prx * 0.92, pry * 0.85, 0, 0, PI2); sg.fill();
      }
    }
    var shadeBlur = env.blur(shade, 4.5);
    g.save();
    unionPath(g);
    g.clip();
    g.drawImage(shadeBlur.canvas, 0, 0, W, H);
    g.restore();

    var surf = env.blur(raw, 1.4);
    var sg2 = surf.ctx;

    /* 3. 环绕云朵岛左右两侧及下方飘逸卷曲的轻纱云雾飘带 */
    var wisp = env.surface(W, H);
    var wg = wisp.ctx;
    wg.lineCap = 'round';
    wg.strokeStyle = 'rgba(255,248,244,0.82)';
    wg.lineWidth = Math.max(5, h * 0.082);
    wg.beginPath();
    wg.moveTo(cx - w * 0.42, cy - h * 0.06);
    wg.bezierCurveTo(cx - w * 0.62, cy + h * 0.04, cx - w * 0.56, cy + h * 0.28, cx - w * 0.26, cy + h * 0.26);
    wg.stroke();

    wg.beginPath();
    wg.moveTo(cx + w * 0.42, cy - h * 0.05);
    wg.bezierCurveTo(cx + w * 0.63, cy + h * 0.06, cx + w * 0.55, cy + h * 0.30, cx + w * 0.22, cy + h * 0.27);
    wg.stroke();

    wg.lineWidth = Math.max(4, h * 0.062);
    wg.strokeStyle = 'rgba(255,244,240,0.68)';
    wg.beginPath();
    wg.moveTo(cx - w * 0.22, cy + h * 0.34);
    wg.bezierCurveTo(cx - w * 0.36, cy + h * 0.46, cx - w * 0.24, cy + h * 0.62, cx - w * 0.05, cy + h * 0.58);
    wg.stroke();

    var blurredWisp = env.blur(wisp, 3.8);
    sg2.drawImage(blurredWisp.canvas, 0, 0, W, H);

    return { surf: surf, cx: cx, cy: cy };
  }

  T.resize = function (env) {
    var W = env.W, H = env.H;
    var islandY = H * 0.725;
    var islandW = Math.min(W * 0.78, H * 0.43);
    var islandH = islandW * 0.38;
    var baseY = islandY - islandH * 0.22;
    var topY = H * 0.235;
    var th = baseY - topY;
    var halfW = Math.min(W * 0.34, th * 0.44);

    T.layout.island = { cx: W * 0.5, cy: islandY, w: islandW, h: islandH };
    T.layout.tree = { cx: W * 0.5, baseY: baseY, topY: topY, halfW: halfW, h: th };
    var gs = Math.max(54, Math.min(84, islandW * 0.25));
    T.layout.gift = {
      x: W * 0.5,
      y: islandY - islandH * 0.11,
      w: gs,
      h: gs * 0.88,
      hintX: W * 0.5,
      hintY: islandY + islandH * 0.25
    };

    S.tierSprites = buildTierSprites(env, T.layout.tree);
    S.islandSprite = buildCloudIslandSprite(env, T.layout.island);
  };

  function bobOffset(t, E) {
    return Math.sin(t * 1.4) * 5.2 * E.easeOutCubic(E.seg(t, 0.4, 1.4));
  }

  function drawSkyCloud(ctx, cx, cy, w, h, alpha) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = alpha;
    var puffs = [
      { dx: 0.0, dy: 0.18, rx: 0.40, ry: 0.36 },
      { dx: -0.31, dy: 0.10, rx: 0.21, ry: 0.42 },
      { dx: 0.31, dy: 0.12, rx: 0.20, ry: 0.40 },
      { dx: -0.12, dy: -0.12, rx: 0.25, ry: 0.54 },
      { dx: 0.13, dy: -0.08, rx: 0.23, ry: 0.48 }
    ];
    /* 1. 融合无接缝的奶油蜜桃粉云底 */
    var bg = ctx.createLinearGradient(cx, cy - h * 0.72, cx, cy + h * 0.62);
    bg.addColorStop(0, '#fffcf8');
    bg.addColorStop(0.55, '#fae2ec');
    bg.addColorStop(1, '#d7bcdb');
    ctx.fillStyle = bg;
    ctx.beginPath();
    for (var i = 0; i < puffs.length; i++) {
      var p = puffs[i];
      ctx.moveTo(cx + p.dx * w + p.rx * w, cy + p.dy * h);
      ctx.ellipse(cx + p.dx * w, cy + p.dy * h, p.rx * w, p.ry * h, 0, 0, PI2);
    }
    ctx.fill();

    /* 2. 每朵云包顶部羽化暖白柔光，保留蓬松立体感而绝无圆环接缝 */
    ctx.clip();
    for (i = 1; i < puffs.length; i++) {
      var pf = puffs[i];
      var px = cx + pf.dx * w, py = cy + pf.dy * h;
      var prx = pf.rx * w, pry = pf.ry * h;
      var hg = ctx.createRadialGradient(px - prx * 0.18, py - pry * 0.25, 1, px - prx * 0.12, py - pry * 0.12, prx * 0.95);
      hg.addColorStop(0, 'rgba(255,254,250,0.82)');
      hg.addColorStop(1, 'rgba(255,254,250,0)');
      ctx.fillStyle = hg;
      ctx.beginPath();
      ctx.ellipse(px - prx * 0.1, py - pry * 0.1, prx * 0.95, pry * 0.85, 0, 0, PI2);
      ctx.fill();
    }
    ctx.restore();
  }

  T.drawBackground = function (ctx, env) {
    var W = env.W, H = env.H, t = env.t, E = env.E, par = env.parallax, i;

    var sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#787eb8');
    sky.addColorStop(0.32, '#9e97cc');
    sky.addColorStop(0.62, '#d8b7d4');
    sky.addColorStop(0.84, '#f6d1d0');
    sky.addColorStop(1, '#fde8d6');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    ctx.globalCompositeOperation = 'lighter';
    for (i = 0; i < S.nebula.length; i++) {
      var n = S.nebula[i];
      var nx = (n.x + Math.sin(t * 0.045 + n.ph) * 0.04) * W + par * W * 0.024;
      var ny = (n.y + Math.cos(t * 0.035 + n.ph) * 0.025) * H;
      env.haze(ctx, nx, ny, n.rx * W, n.ry * W, n.c, n.a);
    }

    for (i = 0; i < S.stars.length; i++) {
      var st = S.stars[i];
      var tw = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * st.sp + st.ph));
      env.glow(ctx, st.x * W + par * W * 0.01, st.y * H, st.r * 2.9, st.c, tw * 0.8);
    }

    /* 绘本金色四芒闪星点缀 */
    env.star4(ctx, W * 0.72, H * 0.13, 8, 0, C.cream, 0.75 + 0.25 * Math.sin(t * 2.1));
    env.star4(ctx, W * 0.23, H * 0.36, 6.5, 0, C.cream, 0.75 + 0.25 * Math.cos(t * 2.4));

    for (i = 0; i < S.bokehB.length; i++) {
      var b = S.bokehB[i];
      var bx = b.x * W + Math.sin(t * 0.07 * b.sp + b.ph) * W * 0.028 + par * W * 0.03;
      var by = b.y * H + Math.cos(t * 0.06 * b.sp + b.ph) * H * 0.018;
      env.bokeh(ctx, bx, by, b.r * W, b.c, b.a);
    }

    var rise = E.easeOutCubic(E.seg(t, 0, 0.90));
    for (i = 0; i < S.bgClouds.length; i++) {
      var bc = S.bgClouds[i];
      var cx = (bc.x + Math.sin(t * 0.16 + bc.ph) * 0.025) * W + par * W * 0.028;
      var cy = bc.y * H + (1 - rise) * H * 0.14;
      drawSkyCloud(ctx, cx, cy, bc.w * W, bc.h * H, 0.84 * rise);
    }

    for (i = 0; i < S.flakes.length; i++) {
      var fl = S.flakes[i];
      var fx = fl.x * W + par * W * 0.02 + Math.sin(t * 0.5 + fl.ph) * 6;
      var fy = fl.y * H + Math.cos(t * 0.4 + fl.ph) * 5;
      env.snowflake(ctx, fx, fy, fl.r, t * 0.18 + fl.ph, C.white, 0.75 * rise);
    }
  };

  /* 精致绘本甜品树饰（清透不发灰） */
  function drawDessertProp(ctx, x, y, r, prop, alpha) {
    if (alpha <= 0.01) return;
    r *= (prop.r || 1);
    ctx.save();
    ctx.globalCompositeOperation = 'source-over';
    ctx.translate(x, y);
    ctx.globalAlpha = alpha;
    if (prop.tilt) ctx.rotate(prop.tilt);

    if (prop.kind === 'ginger') {
      /* 微笑糖霜小姜饼人 */
      ctx.fillStyle = 'rgba(72,54,68,0.20)';
      ctx.beginPath(); ctx.arc(1, 2, r * 1.1, 0, PI2); ctx.fill();

      ctx.strokeStyle = '#c88754';
      ctx.lineCap = 'round';
      ctx.lineWidth = r * 0.48;
      ctx.beginPath();
      ctx.moveTo(-r * 0.86, -r * 0.08); ctx.lineTo(r * 0.86, -r * 0.08);
      ctx.moveTo(-r * 0.28, r * 0.36); ctx.lineTo(-r * 0.48, r * 1.02);
      ctx.moveTo(r * 0.28, r * 0.36); ctx.lineTo(r * 0.48, r * 1.02);
      ctx.stroke();

      var g = ctx.createRadialGradient(-r * 0.18, -r * 0.5, 1, 0, 0, r * 1.4);
      g.addColorStop(0, '#eab07c');
      g.addColorStop(1, '#be7c4a');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(0, -r * 0.72, r * 0.54, 0, PI2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(0, r * 0.14, r * 0.44, r * 0.52, 0, 0, PI2); ctx.fill();

      ctx.strokeStyle = 'rgba(116,66,36,0.55)';
      ctx.lineWidth = 0.85;
      ctx.beginPath(); ctx.arc(0, -r * 0.72, r * 0.54, 0, PI2); ctx.stroke();

      /* 白糖霜笑脸、粉嫩腮红与彩色糖豆纽扣 */
      ctx.fillStyle = 'rgba(246,128,154,0.65)';
      ctx.beginPath();
      ctx.arc(-r * 0.30, -r * 0.64, r * 0.10, 0, PI2);
      ctx.arc(r * 0.30, -r * 0.64, r * 0.10, 0, PI2);
      ctx.fill();
      ctx.fillStyle = '#5c3420';
      ctx.beginPath();
      ctx.arc(-r * 0.18, -r * 0.76, r * 0.08, 0, PI2);
      ctx.arc(r * 0.18, -r * 0.76, r * 0.08, 0, PI2);
      ctx.fill();
      ctx.strokeStyle = '#fff9f2';
      ctx.lineWidth = 0.95;
      ctx.beginPath(); ctx.arc(0, -r * 0.68, r * 0.18, 0.15 * PI, 0.85 * PI); ctx.stroke();
      /* 手脚白糖霜花边 */
      ctx.beginPath();
      ctx.moveTo(-r * 0.72, -r * 0.22); ctx.lineTo(-r * 0.72, r * 0.06);
      ctx.moveTo(r * 0.72, -r * 0.22); ctx.lineTo(r * 0.72, r * 0.06);
      ctx.stroke();
      ctx.fillStyle = '#f79ab6';
      ctx.beginPath(); ctx.arc(0, -r * 0.02, r * 0.12, 0, PI2); ctx.fill();
      ctx.fillStyle = '#96dec4';
      ctx.beginPath(); ctx.arc(0, r * 0.28, r * 0.12, 0, PI2); ctx.fill();
    } else if (prop.kind === 'macaron') {
      ctx.rotate(-0.18);
      ctx.fillStyle = 'rgba(72,54,68,0.18)';
      ctx.beginPath(); ctx.ellipse(1, r * 0.34, r * 0.96, r * 0.44, 0, 0, PI2); ctx.fill();

      ctx.strokeStyle = 'rgba(118,80,96,0.46)';
      ctx.lineWidth = 0.85;
      ctx.fillStyle = prop.c;
      ctx.beginPath(); ctx.ellipse(0, r * 0.24, r * 0.92, r * 0.40, 0, 0, PI2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fffaf2';
      ctx.beginPath(); ctx.ellipse(0, 0, r * 0.90, r * 0.24, 0, 0, PI2); ctx.fill();
      ctx.fillStyle = prop.c;
      ctx.beginPath(); ctx.ellipse(0, -r * 0.24, r * 0.92, r * 0.42, 0, 0, PI2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.52)';
      ctx.beginPath(); ctx.ellipse(-r * 0.24, -r * 0.34, r * 0.38, r * 0.13, -0.15, 0, PI2); ctx.fill();
    } else if (prop.kind === 'candy') {
      ctx.fillStyle = '#fffafa';
      ctx.strokeStyle = 'rgba(168,90,114,0.48)';
      ctx.lineWidth = 0.85;
      ctx.beginPath(); ctx.arc(0, 0, r * 0.88, 0, PI2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#f288a4';
      ctx.lineWidth = Math.max(1.3, r * 0.24);
      for (var k = 0; k < 3; k++) {
        var a = k * PI2 / 3;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(Math.cos(a + 0.6) * r * 0.46, Math.sin(a + 0.6) * r * 0.46, Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78);
        ctx.stroke();
      }
    } else if (prop.kind === 'bow') {
      var bg = ctx.createLinearGradient(-r, -r * 0.7, r, r * 0.9);
      bg.addColorStop(0, '#fff0f6');
      bg.addColorStop(0.45, prop.c || '#f7a6c0');
      bg.addColorStop(1, '#d87a9c');
      ctx.fillStyle = bg;
      ctx.strokeStyle = 'rgba(136,68,94,0.5)';
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(-r * 0.12, r * 0.08);
      ctx.quadraticCurveTo(-r * 0.55, r * 0.62, -r * 0.76, r * 1.24);
      ctx.lineTo(-r * 0.30, r * 1.12);
      ctx.quadraticCurveTo(-r * 0.18, r * 0.62, 0, r * 0.14);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(r * 0.12, r * 0.08);
      ctx.quadraticCurveTo(r * 0.55, r * 0.62, r * 0.76, r * 1.24);
      ctx.lineTo(r * 0.30, r * 1.12);
      ctx.quadraticCurveTo(r * 0.18, r * 0.62, 0, r * 0.14);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-r * 0.5, -r * 0.84, -r * 1.30, -r * 0.44, -r * 1.10, r * 0.12);
      ctx.bezierCurveTo(-r * 0.90, r * 0.50, -r * 0.34, r * 0.24, 0, 0);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(r * 0.5, -r * 0.84, r * 1.30, -r * 0.44, r * 1.10, r * 0.12);
      ctx.bezierCurveTo(r * 0.90, r * 0.50, r * 0.34, r * 0.24, 0, 0);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, 0, r * 0.26, r * 0.30, 0, 0, PI2); ctx.fill(); ctx.stroke();
    } else {
      /* 清透粉彩色糖果球（不用深灰边缘，保持马卡龙通透感！） */
      var cg = ctx.createRadialGradient(-r * 0.3, -r * 0.32, 1, 0, 0, r * 0.95);
      cg.addColorStop(0, '#ffffff');
      cg.addColorStop(0.45, prop.c);
      cg.addColorStop(1, prop.c);
      ctx.fillStyle = cg;
      ctx.beginPath(); ctx.arc(0, 0, r * 0.84, 0, PI2); ctx.fill();
      ctx.strokeStyle = 'rgba(112,86,118,0.38)';
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.beginPath(); ctx.arc(-r * 0.28, -r * 0.28, r * 0.18, 0, PI2); ctx.fill();
    }
    ctx.restore();
  }

  /* 双迷你土星小星球：宽轨道公转，保证在树左右两侧清晰展现（严格还原参考图 2 构图） */
  function drawPlanets(ctx, env, L, bob, side) {
    var t = env.t, E = env.E;
    var p = E.easeOutCubic(E.seg(t, 2.05, 2.90));
    if (p <= 0) return;

    var specs = [
      { v: 0.56, rx: 1.56, ry: 0.24, tilt: -0.22, sp: 0.32, ph: 2.85, r: Math.max(9.5, L.halfW * 0.105), c1: '#f6eeff', c2: '#bba2ec', c3: '#886ec0', ring: [255, 242, 218], glow: C.lav },
      { v: 0.38, rx: 1.48, ry: 0.24, tilt: 0.22, sp: -0.28, ph: 0.25, r: Math.max(9.5, L.halfW * 0.102), c1: '#fffef4', c2: '#f6d4a2', c3: '#d2966a', ring: [255, 232, 186], glow: C.peach }
    ];

    for (var i = 0; i < specs.length; i++) {
      var sp = specs[i];
      /* 轻柔摆动+公转，让小星球大部分时间优雅分布在树两侧外缘 */
      var ang = sp.ph + Math.sin(t * sp.sp) * 0.62 + (1 - p) * 1.1;
      var z = Math.sin(ang);
      if ((side < 0) !== (z < 0)) continue;

      var orbitRx = L.halfW * (1 - sp.v * 0.32) * sp.rx * (1.28 - 0.28 * p);
      var orbitRy = orbitRx * sp.ry;
      var cy = L.baseY - L.h * sp.v + bob;
      var ca = Math.cos(ang);
      var px = L.cx + ca * orbitRx;
      var py = cy + z * orbitRy - ca * orbitRx * sp.tilt;
      var pr = sp.r * Math.min(1.06, E.easeOutBack(p));

      /* 迷你小土星公转尾迹星尘（营造梦幻童话星轨动效） */
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      var velDir = Math.cos(t * sp.sp) * sp.sp >= 0 ? 1 : -1;
      for (var tr = 1; tr <= 6; tr++) {
        var ta = ang - velDir * tr * 0.075 - (1 - p) * tr * 0.09;
        var tca = Math.cos(ta), tza = Math.sin(ta);
        var txp = L.cx + tca * orbitRx;
        var typ = cy + tza * orbitRy - tca * orbitRx * sp.tilt;
        var tf = (1 - tr / 7) * p;
        env.glow(ctx, txp, typ, pr * 0.55 * tf + 2, sp.glow, 0.52 * tf);
        if (tr === 2 || tr === 4) env.star4(ctx, txp, typ - 2, 3.6 * tf, 0, C.cream, 0.72 * tf);
      }
      ctx.restore();

      ctx.save();
      ctx.translate(px, py);
      ctx.globalCompositeOperation = 'lighter';
      env.glow(ctx, 0, 0, pr * 2.8, sp.glow, 0.45 * p);

      ctx.rotate(sp.tilt * 1.3);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = p;
      ctx.strokeStyle = rgba(sp.ring, 0.88);
      ctx.lineWidth = Math.max(2.0, pr * 0.26);
      ctx.beginPath(); ctx.ellipse(0, 0, pr * 2.1, pr * 0.56, 0, PI, PI2); ctx.stroke();

      var pg = ctx.createRadialGradient(-pr * 0.3, -pr * 0.3, 1, 0, 0, pr);
      pg.addColorStop(0, sp.c1); pg.addColorStop(0.55, sp.c2); pg.addColorStop(1, sp.c3);
      ctx.fillStyle = pg;
      ctx.beginPath(); ctx.arc(0, 0, pr, 0, PI2); ctx.fill();
      ctx.strokeStyle = 'rgba(116,88,128,0.36)';
      ctx.lineWidth = 0.85;
      ctx.stroke();

      ctx.strokeStyle = rgba(sp.ring, 0.96);
      ctx.lineWidth = Math.max(2.2, pr * 0.28);
      ctx.beginPath(); ctx.ellipse(0, 0, pr * 2.1, pr * 0.56, 0, 0, PI); ctx.stroke();
      ctx.restore();
    }
  }

  function drawPillowStar(ctx, x, y, r, rot, alpha) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.globalCompositeOperation = 'source-over';
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    for (var i = 0; i < 10; i++) {
      var a = -PI * 0.5 + i * PI / 5, rr = i % 2 ? r * 0.56 : r;
      var px = Math.cos(a) * rr, py = Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.quadraticCurveTo(Math.cos(a - PI / 10) * r * 0.78, Math.sin(a - PI / 10) * r * 0.78, px, py);
    }
    ctx.closePath();
    var g = ctx.createRadialGradient(-r * 0.25, -r * 0.25, 1, 0, 0, r);
    g.addColorStop(0, '#fffff4');
    g.addColorStop(0.5, '#ffea9e');
    g.addColorStop(1, '#e6b262');
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = 'rgba(176,120,62,0.45)';
    ctx.lineWidth = 0.9;
    ctx.stroke();
    ctx.restore();
  }

  T.drawTree = function (ctx, env) {
    var IS = T.layout.island, L = T.layout.tree, t = env.t, E = env.E, i;
    var islandProg = E.easeOutCubic(E.seg(t, 0.04, 0.92));
    var bob = bobOffset(t, E);
    var liftY = (1 - islandProg) * env.H * 0.22;
    var sway = Math.sin(t * 1.15) * 1.5;

    /* 1. 光学柔化一体式蓬松云朵岛 */
    if (islandProg > 0 && S.islandSprite) {
      var sp = S.islandSprite;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      env.haze(ctx, IS.cx, IS.cy + bob + liftY + IS.h * 0.12, IS.w * 0.82, IS.h * 0.85, C.pink, 0.22 * islandProg);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = islandProg;
      ctx.drawImage(sp.surf.canvas, IS.cx - sp.cx, IS.cy + bob + liftY - sp.cy, sp.surf.w, sp.surf.h);
      ctx.restore();
    }

    /* 2. 后半圈迷你土星 */
    drawPlanets(ctx, env, L, bob, -1);

    /* 3. 树干与 6 层连贯波浪奶油树冠 */
    if (t >= 0.85) {
      var trunkP = E.easeOutBack(E.seg(t, 0.85, 1.25));
      if (trunkP > 0) {
        var tw = L.halfW * 0.24, th = L.h * 0.16 * Math.min(1.06, trunkP);
        ctx.save();
        ctx.globalCompositeOperation = 'source-over';
        var tg = ctx.createLinearGradient(L.cx - tw * 0.6, 0, L.cx + tw * 0.6, 0);
        tg.addColorStop(0, '#6a4432');
        tg.addColorStop(0.4, '#a47254');
        tg.addColorStop(0.75, '#82553c');
        tg.addColorStop(1, '#583728');
        ctx.fillStyle = tg;
        ctx.beginPath();
        ctx.moveTo(L.cx - tw * 0.36, L.baseY + bob - th);
        ctx.quadraticCurveTo(L.cx - tw * 0.44, L.baseY + bob - th * 0.3, L.cx - tw * 0.58, L.baseY + bob + 6);
        ctx.quadraticCurveTo(L.cx, L.baseY + bob + 10, L.cx + tw * 0.58, L.baseY + bob + 6);
        ctx.quadraticCurveTo(L.cx + tw * 0.44, L.baseY + bob - th * 0.3, L.cx + tw * 0.36, L.baseY + bob - th);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(64,36,24,0.42)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      }

      ctx.globalCompositeOperation = 'source-over';
      for (i = 0; i < S.tierSprites.length; i++) {
        var ts = S.tierSprites[i], td = ts.td;
        var tp = E.easeOutBack(E.seg(t, 0.90 + i * 0.15, 1.46 + i * 0.15));
        if (tp <= 0.01) continue;
        var targetBotY = L.baseY - td.v0 * L.h + bob;
        var tcx = L.cx + sway * (0.15 + i * 0.15);

        ctx.save();
        ctx.translate(tcx, targetBotY);
        ctx.scale(tp, tp);
        ctx.drawImage(ts.surf.canvas, -ts.cx, -ts.botY, ts.surf.w, ts.surf.h);
        ctx.restore();
      }

      /* 甜品挂饰在树冠层之上绘制，完整呈现姜饼人与蝴蝶结 */
      for (var p = 0; p < S.props.length; p++) {
        var pr = S.props[p];
        var ti = pr.tier, td2 = TIERS[ti];
        if (!td2) continue;
        var pp = E.easeOutBack(E.seg(t, 1.08 + ti * 0.15, 1.58 + ti * 0.15));
        if (pp <= 0.01) continue;
        var tBot = L.baseY - td2.v0 * L.h + bob, tTop = L.baseY - td2.v1 * L.h + bob;
        var tcx2 = L.cx + sway * (0.15 + ti * 0.15);
        var pw = L.halfW * (td2.w1 + (td2.w0 - td2.w1) * pr.v);
        var px = tcx2 + pr.u * pw;
        var py = tBot - (tBot - tTop) * pr.v;
        drawDessertProp(ctx, px, py, Math.max(5.4, L.halfW * 0.070) * Math.min(1.06, pp), pr, Math.min(1, pp));
      }

      /* 暖金垂坠灯串 */
      var lw = E.easeOutCubic(E.seg(t, 1.05, 2.20));
      if (lw > 0) {
        for (i = 0; i < S.garlands.length; i++) {
          var gl = S.garlands[i];
          var gp = E.clamp((lw - i * 0.15) / 0.38, 0, 1);
          if (gp <= 0) continue;
          var vMid = (gl.vL + gl.vR) * 0.5;
          var gcx = L.cx + sway * (0.2 + vMid * 0.8);
          var xL = gcx - L.halfW * gl.w, yL = L.baseY - gl.vL * L.h + bob;
          var xR = gcx + L.halfW * gl.w, yR = L.baseY - gl.vR * L.h + bob;
          var cpx = gcx, cpy = (yL + yR) * 0.5 + gl.sag * L.h * 2;

          ctx.save();
          ctx.globalCompositeOperation = 'source-over';
          ctx.strokeStyle = 'rgba(176,126,76,' + (0.64 * gp).toFixed(3) + ')';
          ctx.lineWidth = 1.05;
          ctx.beginPath(); ctx.moveTo(xL, yL); ctx.quadraticCurveTo(cpx, cpy, xR, yR); ctx.stroke();

          ctx.globalCompositeOperation = 'lighter';
          if (gp > 0.02 && gp < 0.98) {
            var igp = 1 - gp;
            var spx = igp * igp * xL + 2 * igp * gp * cpx + gp * gp * xR;
            var spy = igp * igp * yL + 2 * igp * gp * cpy + gp * gp * yR;
            env.glow(ctx, spx, spy, L.halfW * 0.16, C.gold, 0.95);
            env.spark(ctx, spx, spy, L.halfW * 0.11, C.white, 1);
          }
          for (var b = 0; b < gl.n; b++) {
            var u = (b + 0.5) / gl.n;
            var bp = E.clamp((gp - u * 0.55) / 0.45, 0, 1);
            if (bp <= 0) continue;
            var iu = 1 - u;
            var bx = iu * iu * xL + 2 * iu * u * cpx + u * u * xR;
            var by = iu * iu * yL + 2 * iu * u * cpy + u * u * yR;
            var twk = 0.68 + 0.32 * Math.sin(t * 3.0 + i * 1.5 + b);
            env.glow(ctx, bx, by, L.halfW * 0.115, C.warmGold, bp * twk * 0.82);
            env.glow(ctx, bx, by, L.halfW * 0.036, C.white, bp * twk);
          }
          ctx.restore();
        }
      }

      /* 绕树宽幅 S 形金色星尘光弧（还原参考图 2 左下外弧与右上宽弧金色星尘带） */
      var ribHead = E.easeInOutQuart(E.seg(t, 0.90, 2.35));
      if (ribHead > 0.01) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (var k = 0; k < 42; k++) {
          var ku = (k / 41) * ribHead;
          var ky = L.baseY - (ku * 0.68 + 0.12) * L.h + bob;
          var kw = -Math.cos(ku * PI * 1.18);
          var kx = L.cx + kw * L.halfW * (1.38 - ku * 0.22);
          var taper2 = Math.sin(ku * PI);
          env.haze(ctx, kx, ky, L.halfW * 0.17, L.halfW * 0.09, C.warmGold, 0.22 * taper2);
        }
        for (i = 0; i < S.ribbonDust.length; i++) {
          var d = S.ribbonDust[i];
          var du = (d.u + t * 0.026) % 1;
          if (du > ribHead) continue;
          var wy = L.baseY - (du * 0.68 + 0.12) * L.h + bob;
          var wave = -Math.cos(du * PI * 1.18);
          var wx = L.cx + wave * L.halfW * (1.38 - du * 0.22) + d.spread * L.halfW * 0.85;
          var tw2 = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.8 + d.ph));
          if (d.sp) env.star4(ctx, wx, wy + d.vy * L.h, d.sz * 3.8, 0, C.gold, tw2 * 0.96);
          else env.glow(ctx, wx, wy + d.vy * L.h, d.sz * 3.0, C.warmGold, tw2 * 0.90);
        }
        ctx.restore();
      }

      /* 戴着迷你红白圣诞帽的圆润金顶星 */
      var starP = E.easeOutBack(E.seg(t, 2.12, 2.82));
      var starA = E.seg(t, 2.12, 2.50);
      if (starA > 0) {
        var sx = L.cx + sway * 1.05, sy = L.topY - L.halfW * 0.02 + bob;
        var sr = Math.max(15, L.halfW * 0.18);
        var pulse = 0.92 + 0.08 * Math.sin(t * 2.3);
        ctx.globalCompositeOperation = 'lighter';
        env.glow(ctx, sx, sy, sr * 4.0 * pulse, C.warmGold, 0.54 * starA);
        env.glow(ctx, sx, sy, sr * 2.2 * pulse, C.cream, 0.76 * starA);

        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(Math.sin(t * 0.8) * 0.06);
        var sc = Math.max(0.01, starP);
        ctx.scale(sc, sc);
        ctx.globalCompositeOperation = 'source-over';
        ctx.beginPath();
        for (i = 0; i < 10; i++) {
          var sa = -PI * 0.5 + i * PI / 5, rr = i % 2 === 0 ? sr : sr * 0.55;
          var px2 = Math.cos(sa) * rr, py2 = Math.sin(sa) * rr;
          if (i === 0) ctx.moveTo(px2, py2);
          else ctx.quadraticCurveTo(Math.cos(sa - PI / 10) * sr * 0.78, Math.sin(sa - PI / 10) * sr * 0.78, px2, py2);
        }
        ctx.closePath();
        var stg = ctx.createRadialGradient(-sr * 0.2, -sr * 0.2, 1, 0, 0, sr);
        stg.addColorStop(0, '#ffffff'); stg.addColorStop(0.45, '#ffeca6'); stg.addColorStop(1, '#e8ae58');
        ctx.fillStyle = stg; ctx.fill();
        ctx.strokeStyle = 'rgba(186,128,58,0.52)'; ctx.lineWidth = 1; ctx.stroke();

        /* 迷你红白小圣诞帽 */
        ctx.save();
        ctx.translate(sr * 0.14, -sr * 0.86);
        ctx.rotate(0.24);
        ctx.fillStyle = '#ec7484';
        ctx.strokeStyle = 'rgba(146,56,74,0.48)';
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.moveTo(-sr * 0.44, sr * 0.10);
        ctx.quadraticCurveTo(-sr * 0.04, -sr * 0.68, sr * 0.54, -sr * 0.22);
        ctx.quadraticCurveTo(sr * 0.44, sr * 0.02, sr * 0.44, sr * 0.10);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#fffaf7';
        ctx.beginPath(); ctx.ellipse(0, sr * 0.12, sr * 0.50, sr * 0.16, 0, 0, PI2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(sr * 0.58, -sr * 0.16, sr * 0.16, 0, PI2); ctx.fill(); ctx.stroke();
        ctx.restore();

        ctx.restore();
      }
    }

    /* 4. 云朵岛两侧可爱胖星星 */
    var psP = E.easeOutBack(E.seg(t, 2.05, 2.82));
    if (psP > 0) {
      var psR = Math.max(9.5, IS.w * 0.044) * Math.min(1.06, psP);
      drawPillowStar(ctx, IS.cx - IS.w * 0.26, IS.cy + bob - IS.h * 0.12, psR, -0.18, Math.min(1, psP));
      drawPillowStar(ctx, IS.cx + IS.w * 0.27, IS.cy + bob - IS.h * 0.09, psR * 0.94, 0.22, Math.min(1, psP));
    }

    /* 5. 前半圈迷你土星 */
    drawPlanets(ctx, env, L, bob, 1);
  };

  T.drawForeground = function (ctx, env) {
    var W = env.W, H = env.H, t = env.t, dt = env.dt, E = env.E, par = env.parallax, i;
    var vis = E.easeOutCubic(E.seg(t, 0.1, 0.95));

    ctx.globalCompositeOperation = 'lighter';
    for (i = 0; i < S.floatDust.length; i++) {
      var d = S.floatDust[i];
      d.y += d.vy * dt;
      if (d.y < -0.04) { d.y = 1.04; d.x = Math.random(); }
      var dx = d.x * W + Math.sin(t * 1.0 + d.ph) * 10 + par * W * 0.032;
      env.glow(ctx, dx, d.y * H, d.r * 2.9, d.c, vis * (0.42 + 0.35 * Math.sin(t * 2.0 + d.ph)));
    }

    drawSkyCloud(ctx, W * 0.06 + par * W * 0.06, H * 0.93 + (1 - vis) * 40, W * 0.56, H * 0.14, 0.86 * vis);
    drawSkyCloud(ctx, W * 0.94 + par * W * 0.06, H * 0.92 + (1 - vis) * 40, W * 0.58, H * 0.15, 0.86 * vis);

    ctx.globalCompositeOperation = 'lighter';
    for (i = 0; i < S.bokehF.length; i++) {
      var bf = S.bokehF[i];
      env.soft(ctx, bf.x * W + par * W * 0.06, bf.y * H + Math.cos(t * 0.1 + bf.ph) * H * 0.012, bf.r * W, bf.c, bf.a * vis);
    }
  };

  T.drawGift = function (ctx, env) {
    var G = T.layout.gift, t = env.t, E = env.E;
    var p = E.seg(t, 2.00, 2.88);
    if (p <= 0) return;
    var bounce = E.easeOutBack(p);
    var a = E.easeOutCubic(E.seg(t, 2.00, 2.45));
    var bob = bobOffset(t, E);
    var breath = 0.5 + 0.5 * Math.sin(t * 2.3);
    var gy = G.y + bob;

    ctx.save();
    var sc = 0.72 + 0.28 * Math.min(1.08, bounce);
    ctx.translate(G.x, gy + G.h * 0.35);
    ctx.scale(sc, sc);
    ctx.translate(-G.x, -(gy + G.h * 0.35) + (1 - bounce) * -22);

    ctx.globalCompositeOperation = 'lighter';
    env.glow(ctx, G.x, gy, G.w * (0.95 + 0.1 * breath), C.gold, a * 0.34);

    env.isoGift(ctx, {
      x: G.x,
      y: gy,
      w: G.w,
      h: G.h,
      alpha: a,
      lid: env.giftLid,
      crystal: false,
      leftTop: '#ffe3dc',
      leftBot: '#f5b8bc',
      rightTop: '#f6c4c6',
      rightBot: '#df9aa8',
      lidTop: '#fff3ee',
      lidLeft: '#fee2dc',
      lidRight: '#efc0c6',
      ribbonLeft: '#ffe8c4',
      ribbonRight: '#ecc692',
      ribbonTop: '#fff4dc',
      bowCol: '#fff0d0',
      bowCol2: '#f4c890',
      bowScale: 0.40,
      bowStroke: 'rgba(156,104,76,0.46)',
      shadowCol: 'rgba(134,88,128,0.28)'
    });
    ctx.restore();
  };

  T.drawOrnament = function (ctx, x, y, s, i, env, vis) {
    var t = env.t, k = i % 3, tw = 0.78 + 0.22 * Math.sin(t * 2.4 + i * 1.5);
    y += bobOffset(t, env.E) * 0.35;
    ctx.globalCompositeOperation = 'lighter';
    if (k === 0) {
      env.glow(ctx, x, y, s * 3.0, C.gold, 0.55 * vis * tw);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = vis;
      ctx.beginPath();
      for (var j = 0; j < 10; j++) {
        var a = -PI * 0.5 + j * PI / 5, r = j % 2 ? s * 0.54 : s * 1.08;
        if (j === 0) ctx.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
        else ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
      }
      ctx.closePath();
      var sg = ctx.createRadialGradient(x - s * 0.2, y - s * 0.2, 1, x, y, s * 1.1);
      sg.addColorStop(0, '#ffffff'); sg.addColorStop(0.5, '#ffe7a6'); sg.addColorStop(1, '#e8a862');
      ctx.fillStyle = sg; ctx.fill();
      ctx.strokeStyle = 'rgba(156,104,52,0.48)'; ctx.lineWidth = 0.8; ctx.stroke();
    } else if (k === 1) {
      env.glow(ctx, x, y, s * 3.0, C.gold, 0.52 * vis * tw);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = vis;
      var bg = ctx.createLinearGradient(x - s, y - s, x + s, y + s);
      bg.addColorStop(0, '#fff8e2'); bg.addColorStop(0.5, '#f7ce86'); bg.addColorStop(1, '#cf944d');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.moveTo(x - s * 0.86, y + s * 0.62);
      ctx.quadraticCurveTo(x - s * 0.72, y - s * 0.84, x, y - s * 0.92);
      ctx.quadraticCurveTo(x + s * 0.72, y - s * 0.84, x + s * 0.86, y + s * 0.62);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#b97835'; ctx.beginPath(); ctx.arc(x, y + s * 0.74, s * 0.24, 0, PI2); ctx.fill();
    } else {
      env.glow(ctx, x, y, s * 3.1, C.amber, 0.55 * vis * tw);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = vis;
      var ag = ctx.createRadialGradient(x - s * 0.3, y - s * 0.3, 1, x, y, s);
      ag.addColorStop(0, '#fffdf5'); ag.addColorStop(0.45, '#ffca88'); ag.addColorStop(1, '#d88854');
      ctx.fillStyle = ag; ctx.beginPath(); ctx.arc(x, y, s * 0.96, 0, PI2); ctx.fill();
    }
  };

  return T;
};
