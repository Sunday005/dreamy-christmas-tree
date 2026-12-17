/* themes/theme01_snowglobe.js
 * 01 梦幻水晶雪球树 —— 入场 3.2s（水彩奶油绘本精修版 · 严格对标参考图 1）
 * 视觉：暮色靛紫柔和过渡至暖粉奶油桌面；通透玻璃水晶球（光学柔化双格弧形窗影高光 + 冰蓝内折射边）；
 *       球内 6 层连贯雕塑感波浪裙边粉绿奶油圣诞树（带层间柔影、红白斜纹拐杖糖、条纹/马卡龙彩球、小金星、暖金灯串）；
 *       宽幅 S 形金色星尘流光带在球内绕树飞舞；
 *       下方立体金属香槟金颈圈 + 玫瑰粉连续巴洛克卷草浮雕底座，底座前放置 3D 彩虹马卡龙礼盒。
 * 自包含工厂函数：不依赖任何外部闭包
 */
window.XmasStudio = window.XmasStudio || {};
window.XmasStudio.createTheme01 = function () {
  'use strict';
  var PI = Math.PI, PI2 = PI * 2;
  var C = {
    white: [255, 255, 255],
    cream: [255, 248, 228],
    gold: [255, 220, 140],
    warmGold: [255, 198, 106],
    pink: [255, 182, 208],
    lav: [198, 184, 248],
    mint: [162, 232, 204],
    ice: [198, 228, 255],
    amber: [255, 182, 102]
  };

  var T = {
    id: 'theme01',
    name: '\u68a6\u5e7b\u6c34\u6676\u96ea\u7403\u6811',
    introDuration: 3.2,
    style: 'cute',
    ui: {
      bg: '#2b3360',
      accent: '#f2a4c0',
      accent2: '#e8c488',
      ink: '#3f2e4e',
      pulse: [255, 230, 170],
      hint: 'rgba(88,62,98,0.92)',
      hintShadow: 'rgba(255,250,246,0.92)'
    },
    ringStyle: {
      color: 'rgba(255,250,240,',
      glow: 'rgba(255,206,140,0.95)',
      stroke: 'rgba(92,66,108,0.34)'
    },
    burstColors: [C.gold, C.pink, C.mint, C.white, C.lav],
    ornamentSlots: [
      { u: -0.52, v: 0.16 }, { u: 0.50, v: 0.27 }, { u: -0.44, v: 0.41 },
      { u: 0.38, v: 0.54 }, { u: -0.28, v: 0.67 }, { u: 0.22, v: 0.78 }
    ],
    layout: {}
  };

  var S = {};

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick(arr) { return arr[(Math.random() * arr.length) | 0]; }

  /* 6 层连贯雕塑感波浪奶油树冠（精确还原参考图 1 的色彩过渡与饱满裙摆比例） */
  var TIERS = [
    { v0: 0.07, v1: 0.30, w0: 0.48, w1: 1.00, waves: 7, topC: '#bae8cc', midC: '#82c4a6', botC: '#589684', pleat: 'rgba(52,96,88,0.22)', rim: '#dff6e4', line: 'rgba(66,104,96,0.48)' },
    { v0: 0.22, v1: 0.44, w0: 0.41, w1: 0.86, waves: 6, topC: '#ccf0d4', midC: '#94d1b2', botC: '#68a490', pleat: 'rgba(56,102,92,0.20)', rim: '#e8faea', line: 'rgba(68,108,98,0.45)' },
    { v0: 0.36, v1: 0.57, w0: 0.34, w1: 0.73, waves: 6, topC: '#fff2f5', midC: '#f9c2d3', botC: '#da94ae', pleat: 'rgba(148,88,116,0.20)', rim: '#fff8fa', line: 'rgba(136,88,112,0.45)' },
    { v0: 0.49, v1: 0.69, w0: 0.26, w1: 0.60, waves: 5, topC: '#e2f6d6', midC: '#f4c6d4', botC: '#de9cb4', pleat: 'rgba(138,88,112,0.18)', rim: '#fff6f8', line: 'rgba(124,90,108,0.44)' },
    { v0: 0.62, v1: 0.82, w0: 0.17, w1: 0.46, waves: 5, topC: '#eef9d2', midC: '#b6e2ba', botC: '#82bc9e', pleat: 'rgba(64,112,96,0.18)', rim: '#f7fce6', line: 'rgba(78,118,100,0.44)' },
    { v0: 0.75, v1: 0.98, w0: 0.00, w1: 0.32, waves: 4, topC: '#fbfde0', midC: '#d6efc2', botC: '#9ecda8', pleat: 'rgba(72,118,98,0.16)', rim: '#fffff0', line: 'rgba(84,122,102,0.44)', isTop: true }
  ];

  T.init = function () {
    var i;
    S.swirl = 0;
    S.swirlDir = 1;
    S.fx = [];
    S.flags = {};

    S.stars = [];
    for (i = 0; i < 80; i++) {
      S.stars.push({
        x: Math.random(),
        y: Math.random() * 0.64,
        r: rnd(0.35, 1.25),
        sp: rnd(0.7, 2.2),
        ph: rnd(0, PI2),
        c: pick([C.white, C.cream, C.lav])
      });
    }
    S.nebula = [
      { x: 0.20, y: 0.22, rx: 0.72, ry: 0.40, c: [158, 148, 224], a: 0.16, ph: 0.3 },
      { x: 0.82, y: 0.34, rx: 0.72, ry: 0.42, c: [232, 178, 210], a: 0.15, ph: 1.8 },
      { x: 0.50, y: 0.58, rx: 0.86, ry: 0.40, c: [255, 214, 196], a: 0.14, ph: 3.1 }
    ];
    S.bokehB = [];
    for (i = 0; i < 28; i++) {
      S.bokehB.push({
        x: Math.random(),
        y: Math.random(),
        r: rnd(0.010, 0.042),
        c: pick([C.white, C.cream, C.pink, C.ice]),
        a: rnd(0.14, 0.34),
        vy: rnd(0.006, 0.018),
        ph: rnd(0, PI2)
      });
    }
    S.bokehF = [];
    for (i = 0; i < 9; i++) {
      S.bokehF.push({
        x: i % 2 === 0 ? rnd(-0.04, 0.24) : rnd(0.76, 1.04),
        y: rnd(0.08, 0.96),
        r: rnd(0.038, 0.088),
        c: pick([C.white, C.cream, C.pink]),
        a: rnd(0.10, 0.18),
        ph: rnd(0, PI2)
      });
    }

    S.globeSnow = [];
    for (i = 0; i < 130; i++) {
      S.globeSnow.push({
        ang: rnd(0, PI2),
        rad: Math.sqrt(Math.random()) * 0.91,
        y: rnd(-0.88, 0.64),
        vy: rnd(0.065, 0.18),
        sz: rnd(0.8, 2.5),
        ph: rnd(0, PI2),
        sp: rnd(0.7, 1.45),
        c: pick([C.white, C.cream, C.gold, C.ice])
      });
    }

    /* 260 颗球内宽幅 S 形金色星尘流光粒子 */
    S.ribbonDust = [];
    for (i = 0; i < 260; i++) {
      S.ribbonDust.push({
        u: Math.random(),
        spread: (Math.random() + Math.random() - 1) * 0.115,
        vy: (Math.random() - 0.5) * 0.055,
        sz: rnd(0.6, 1.9),
        ph: rnd(0, PI2),
        sp: Math.random() < 0.14
      });
    }

    /* 丰富饱满的绘本树饰（严格参考图 1：红白斜纹拐杖糖、条纹球、马卡龙球、小金星） */
    S.props = [
      { tier: 0, u: -0.74, v: 0.22, kind: 'ball', c: '#b8c4f4', r: 1.05 },
      { tier: 0, u: -0.34, v: 0.30, kind: 'star', r: 0.95 },
      { tier: 0, u: 0.12, v: 0.24, kind: 'ball', c: '#9cdce2', r: 0.95 },
      { tier: 0, u: 0.52, v: 0.24, kind: 'ball', c: '#f7b2c6', stripe: true, r: 1.05 },
      { tier: 0, u: 0.78, v: 0.28, kind: 'star', r: 0.90 },

      { tier: 1, u: -0.52, v: 0.28, kind: 'cane', tilt: -0.20, r: 1.22 },
      { tier: 1, u: -0.06, v: 0.28, kind: 'star', r: 0.98 },
      { tier: 1, u: 0.60, v: 0.28, kind: 'ball', c: '#f29cb4', stripe: true, r: 1.10 },

      { tier: 2, u: -0.44, v: 0.28, kind: 'ball', c: '#9cd6ee', r: 1.04 },
      { tier: 2, u: 0.04, v: 0.25, kind: 'ball', c: '#d2b8f6', r: 0.94 },
      { tier: 2, u: 0.52, v: 0.27, kind: 'ball', c: '#96dce0', r: 1.06 },

      { tier: 3, u: -0.40, v: 0.30, kind: 'cane', tilt: -0.16, r: 1.18 },
      { tier: 3, u: 0.06, v: 0.28, kind: 'star', r: 0.98 },
      { tier: 3, u: 0.46, v: 0.28, kind: 'ball', c: '#b8bef2', r: 1.02 },

      { tier: 4, u: -0.32, v: 0.36, kind: 'star', r: 0.90 },
      { tier: 4, u: 0.38, v: 0.34, kind: 'ball', c: '#f6a8c0', r: 1.00 },

      { tier: 5, u: -0.22, v: 0.32, kind: 'ball', c: '#ffe2a6', r: 0.85 },
      { tier: 5, u: 0.24, v: 0.28, kind: 'star', r: 0.85 }
    ];

    /* 5 道自然垂坠暖金细灯串 */
    S.garlands = [
      { vL: 0.19, vR: 0.13, sag: 0.048, w: 0.88, n: 8 },
      { vL: 0.33, vR: 0.27, sag: 0.044, w: 0.75, n: 7 },
      { vL: 0.47, vR: 0.42, sag: 0.040, w: 0.62, n: 6 },
      { vL: 0.61, vR: 0.56, sag: 0.035, w: 0.48, n: 5 },
      { vL: 0.76, vR: 0.71, sag: 0.028, w: 0.34, n: 4 }
    ];
  };

  /* 离屏预渲染：连贯雕塑感波浪裙边奶油树层（无分裂香肠感，带光学柔化层间投影） */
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

      /* 计算底部柔和圆润波浪裙摆轮廓点 */
      function buildSkirtPath(g, dyOff) {
        var oy = dyOff || 0;
        g.beginPath();
        if (td.isTop) {
          g.moveTo(cx, topY - th * 0.06 + oy);
          g.bezierCurveTo(cx + botW * 0.36, topY + th * 0.34 + oy, cx + botW * 1.04, botY - th * 0.16 + oy, cx + botW * 0.94, botY + oy);
        } else {
          g.moveTo(cx - topW, topY + oy);
          g.quadraticCurveTo(cx, topY - th * 0.06 + oy, cx + topW, topY + oy);
          g.bezierCurveTo(cx + topW + (botW - topW) * 0.55, topY + th * 0.46 + oy, cx + botW * 1.06, botY - th * 0.18 + oy, cx + botW * 0.96, botY - th * 0.02 + oy);
        }

        /* 连续圆润奶油花瓣下缘（从右向左） */
        var span = botW * 1.92;
        var startX = cx + botW * 0.96;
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
          g.bezierCurveTo(cx - botW * 1.04, botY - th * 0.16 + oy, cx - botW * 0.36, topY + th * 0.34 + oy, cx, topY - th * 0.06 + oy);
        } else {
          g.bezierCurveTo(cx - botW * 1.06, botY - th * 0.18 + oy, cx - topW - (botW - topW) * 0.55, topY + th * 0.46 + oy, cx - topW, topY + oy);
        }
        g.closePath();
      }

      /* 1. 先生成模糊层底环境遮蔽阴影 */
      var shSurf = env.surface(sw, sh);
      shSurf.ctx.fillStyle = 'rgba(38,62,74,0.34)';
      buildSkirtPath(shSurf.ctx, 5.5);
      shSurf.ctx.fill();
      var blurredSh = env.blur(shSurf, 5);

      /* 2. 绘制奶油水彩树层本体 */
      var surf = env.surface(sw, sh);
      var g = surf.ctx;
      g.drawImage(blurredSh.canvas, 0, 0, sw, sh);

      buildSkirtPath(g, 0);
      var bg = g.createLinearGradient(cx - botW * 0.25, topY, cx + botW * 0.15, botY + th * 0.24);
      bg.addColorStop(0, td.topC);
      bg.addColorStop(0.58, td.midC);
      bg.addColorStop(1, td.botC);
      g.fillStyle = bg;
      g.fill();

      /* 裁剪在裙摆内部绘制柔和立体褶皱暗影与糖霜亮弧 */
      g.save();
      g.clip();

      /* 两侧体积柔暗边 */
      var sideG = g.createRadialGradient(cx - botW * 0.18, topY + th * 0.35, botW * 0.1, cx, topY + th * 0.5, botW * 1.15);
      sideG.addColorStop(0, 'rgba(255,255,255,0.28)');
      sideG.addColorStop(0.65, 'rgba(255,255,255,0)');
      sideG.addColorStop(1, 'rgba(54,84,88,0.22)');
      g.fillStyle = sideG;
      g.fillRect(0, 0, sw, sh);

      /* 波谷处向上渐隐的柔和奶油褶皱沟（非生硬闭合黑线！） */
      var span2 = botW * 1.92, startX2 = cx + botW * 0.96;
      for (var p = 1; p < n; p++) {
        var vx = startX2 - p * (span2 / n);
        var vu = (vx - cx) / botW;
        var vy = botY + (1 - vu * vu * 0.52) * th * 0.06;
        var pg = g.createLinearGradient(vx, vy, vx * 0.7 + cx * 0.3, vy - th * 0.52);
        pg.addColorStop(0, td.pleat);
        pg.addColorStop(1, 'rgba(0,0,0,0)');
        g.strokeStyle = pg;
        g.lineWidth = Math.max(2.2, botW * 0.038);
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(vx, vy + 2);
        g.quadraticCurveTo(vx * 0.86 + cx * 0.14, vy - th * 0.24, vx * 0.72 + cx * 0.28, vy - th * 0.46);
        g.stroke();
      }

      /* 每朵波浪瓣下缘的水润奶油高光月牙 */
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

      /* 柔和绘本轮廓描边 */
      buildSkirtPath(g, 0);
      g.strokeStyle = td.line;
      g.lineWidth = 1.1;
      g.stroke();

      list.push({ surf: surf, cx: cx, botY: botY, topY: topY, td: td });
    }
    return list;
  }

  /* 离屏预渲染：立体金属香槟金颈圈 + 玫瑰粉连续巴洛克卷草浮雕底座 */
  function buildPedestalSprite(env, G) {
    var W = G.pedW * 1.26, H = G.pedH * 1.52;
    var surf = env.surface(W, H);
    var g = surf.ctx;
    var cx = W * 0.5, top = H * 0.16;
    var h = G.pedH, w = G.pedW;
    var tw = w * 0.78, bw = w * 1.00;

    function goldGrad(x0, x1) {
      var gr = g.createLinearGradient(x0, 0, x1, 0);
      gr.addColorStop(0, '#8d6848');
      gr.addColorStop(0.18, '#d4b07e');
      gr.addColorStop(0.38, '#fff0c8');
      gr.addColorStop(0.55, '#e2be8a');
      gr.addColorStop(0.78, '#f5dca8');
      gr.addColorStop(1, '#846042');
      return gr;
    }

    /* 1. 底部双层立体香槟金阶梯台座（带厚度柱面，而非扁平椭圆） */
    var gBase = goldGrad(cx - bw * 0.52, cx + bw * 0.52);
    g.fillStyle = gBase;
    g.beginPath();
    g.ellipse(cx, top + h * 0.92, bw * 0.515, h * 0.21, 0, 0, PI2);
    g.fill();
    g.strokeStyle = 'rgba(92,62,44,0.52)';
    g.lineWidth = 1.1;
    g.stroke();

    g.fillStyle = gBase;
    g.beginPath();
    g.moveTo(cx - bw * 0.50, top + h * 0.79);
    g.lineTo(cx - bw * 0.515, top + h * 0.89);
    g.ellipse(cx, top + h * 0.89, bw * 0.515, h * 0.20, 0, PI, 0, true);
    g.lineTo(cx + bw * 0.50, top + h * 0.79);
    g.closePath();
    g.fill();

    g.beginPath();
    g.ellipse(cx, top + h * 0.79, bw * 0.495, h * 0.185, 0, 0, PI2);
    g.fillStyle = '#fae5b8';
    g.fill();
    g.strokeStyle = 'rgba(255,250,234,0.78)';
    g.lineWidth = 1;
    g.stroke();

    /* 2. 玫瑰粉微弧浮雕主腰身 */
    var roseG = g.createLinearGradient(cx - bw * 0.48, top, cx + bw * 0.48, top + h * 0.8);
    roseG.addColorStop(0, '#aa788c');
    roseG.addColorStop(0.22, '#e6b8ca');
    roseG.addColorStop(0.46, '#fce2ea');
    roseG.addColorStop(0.74, '#dca6ba');
    roseG.addColorStop(1, '#9e6d82');

    g.beginPath();
    g.moveTo(cx - tw * 0.49, top + h * 0.14);
    g.bezierCurveTo(cx - tw * 0.53, top + h * 0.45, cx - bw * 0.475, top + h * 0.62, cx - bw * 0.475, top + h * 0.77);
    g.ellipse(cx, top + h * 0.77, bw * 0.475, h * 0.17, 0, PI, 0, true);
    g.bezierCurveTo(cx + bw * 0.475, top + h * 0.62, cx + tw * 0.53, top + h * 0.45, cx + tw * 0.49, top + h * 0.14);
    g.closePath();
    g.fillStyle = roseG;
    g.fill();
    g.strokeStyle = 'rgba(104,66,82,0.45)';
    g.lineWidth = 1.05;
    g.stroke();

    /* 3. 上下浮雕金珠压线 + 连续环绕巴洛克香槟金浮雕卷草花环（严格还原参考图 1 精致立体底座） */
    g.strokeStyle = 'rgba(116,66,84,0.42)';
    g.lineWidth = 2.0;
    g.beginPath(); g.ellipse(cx, top + h * 0.21, tw * 0.50, h * 0.135, 0, 0.05 * PI, 0.95 * PI); g.stroke();
    g.strokeStyle = '#fbe3b2';
    g.lineWidth = 1.3;
    g.beginPath(); g.ellipse(cx, top + h * 0.195, tw * 0.50, h * 0.135, 0, 0.05 * PI, 0.95 * PI); g.stroke();

    g.strokeStyle = 'rgba(116,66,84,0.38)';
    g.lineWidth = 1.8;
    g.beginPath(); g.ellipse(cx, top + h * 0.72, bw * 0.472, h * 0.165, 0, 0.04 * PI, 0.96 * PI); g.stroke();
    g.strokeStyle = '#f8dca6';
    g.lineWidth = 1.2;
    g.beginPath(); g.ellipse(cx, top + h * 0.708, bw * 0.472, h * 0.165, 0, 0.04 * PI, 0.96 * PI); g.stroke();

    var arches = 6;
    for (var pass = 0; pass < 3; pass++) {
      g.strokeStyle = pass === 0 ? 'rgba(108,58,76,0.52)' : (pass === 1 ? '#d9ab72' : '#fff0c8');
      g.lineWidth = pass === 0 ? 3.4 : (pass === 1 ? 2.3 : 1.1);
      g.lineCap = 'round';
      var dyS = pass === 0 ? 1.6 : (pass === 1 ? 0.3 : -0.3);

      for (var a = 0; a < arches; a++) {
        var angL = PI * (0.07 + (a / arches) * 0.86);
        var angR = PI * (0.07 + ((a + 1) / arches) * 0.86);
        var angM = (angL + angR) * 0.5;
        var radX = bw * 0.452;
        var yCurve = top + h * 0.46;
        var xL = cx - Math.cos(angL) * radX, yL = yCurve + Math.sin(angL) * h * 0.155 + dyS;
        var xR = cx - Math.cos(angR) * radX, yR = yCurve + Math.sin(angR) * h * 0.155 + dyS;
        var xM = cx - Math.cos(angM) * radX, yM = yCurve + Math.sin(angM) * h * 0.155 + dyS;
        var spanW = xR - xL;

        /* 经典巴洛克双涡卷心形拱花 */
        g.beginPath();
        g.moveTo(xL, yL - h * 0.04);
        g.bezierCurveTo(xL + spanW * 0.10, yL - h * 0.18, xM - spanW * 0.10, yM - h * 0.16, xM, yM + h * 0.05);
        g.bezierCurveTo(xM - spanW * 0.06, yM + h * 0.15, xL + spanW * 0.14, yL + h * 0.16, xL + spanW * 0.24, yL + h * 0.05);
        g.bezierCurveTo(xL + spanW * 0.28, yL - h * 0.01, xL + spanW * 0.20, yL - h * 0.04, xL + spanW * 0.18, yL + h * 0.02);
        g.stroke();

        g.beginPath();
        g.moveTo(xR, yR - h * 0.04);
        g.bezierCurveTo(xR - spanW * 0.10, yR - h * 0.18, xM + spanW * 0.10, yM - h * 0.16, xM, yM + h * 0.05);
        g.bezierCurveTo(xM + spanW * 0.06, yM + h * 0.15, xR - spanW * 0.14, yR + h * 0.16, xR - spanW * 0.24, yR + h * 0.05);
        g.bezierCurveTo(xR - spanW * 0.28, yR - h * 0.01, xR - spanW * 0.20, yR - h * 0.04, xR - spanW * 0.18, yR + h * 0.02);
        g.stroke();

        if (pass === 2) {
          env.star4(g, xM, yM - h * 0.11, 3.8, 0, [255, 246, 206], 0.95);
          g.fillStyle = '#fae0aa';
          g.beginPath(); g.arc(xL, yL + h * 0.06, 1.5, 0, PI2); g.fill();
        }
      }
    }

    /* 4. 上沿立体香槟金承托颈圈（仅画前侧立体弧边，不遮挡球内立体雪台！） */
    var gNeck = goldGrad(cx - tw * 0.52, cx + tw * 0.52);
    g.fillStyle = gNeck;
    g.beginPath();
    g.ellipse(cx, top + h * 0.13, tw * 0.505, h * 0.135, 0, -0.04 * PI, 1.04 * PI, false);
    g.ellipse(cx, top + h * 0.06, tw * 0.485, h * 0.12, 0, 1.04 * PI, -0.04 * PI, true);
    g.closePath();
    g.fill();
    g.strokeStyle = 'rgba(108,72,52,0.5)';
    g.lineWidth = 1;
    g.stroke();

    g.strokeStyle = 'rgba(255,250,232,0.88)';
    g.lineWidth = 1.6;
    g.beginPath();
    g.ellipse(cx, top + h * 0.09, tw * 0.495, h * 0.128, 0, 0.06 * PI, 0.94 * PI);
    g.stroke();

    return surf;
  }

  /* 离屏预渲染：光学柔化的水晶球双格弧形窗户玻璃高光 */
  function buildGlassHighlightSprite(env, G) {
    var S2 = G.R * 2.2;
    var raw = env.surface(S2, S2);
    var g = raw.ctx;
    var c = S2 * 0.5, R = G.R;

    var wg = g.createLinearGradient(c - R * 0.88, c - R * 0.78, c - R * 0.20, c + R * 0.10);
    wg.addColorStop(0, 'rgba(255,255,255,0.62)');
    wg.addColorStop(0.55, 'rgba(255,255,255,0.34)');
    wg.addColorStop(1, 'rgba(255,255,255,0.04)');
    g.strokeStyle = wg;
    g.lineWidth = R * 0.16;
    g.lineCap = 'butt';
    g.beginPath(); g.arc(c, c, R * 0.79, PI * 1.13, PI * 1.36); g.stroke();
    g.beginPath(); g.arc(c, c, R * 0.79, PI * 1.01, PI * 1.10); g.stroke();

    /* 右侧虹彩折射柔光弧（赋予吹制水晶球梦幻粉蓝棱镜折射质感） */
    g.strokeStyle = 'rgba(255,204,234,0.36)';
    g.lineWidth = R * 0.048;
    g.lineCap = 'round';
    g.beginPath(); g.arc(c, c, R * 0.90, -PI * 0.26, PI * 0.14); g.stroke();
    g.strokeStyle = 'rgba(186,234,255,0.34)';
    g.lineWidth = R * 0.036;
    g.beginPath(); g.arc(c, c, R * 0.92, PI * 0.06, PI * 0.34); g.stroke();

    return env.blur(raw, 4.5);
  }

  T.resize = function (env) {
    var W = env.W, H = env.H;
    var R = Math.min(W * 0.425, H * 0.255);
    var gcx = W * 0.5;
    var gcy = H * 0.44;
    var pedTop = gcy + R * 0.78;
    var pedH = R * 0.46;
    var pedW = R * 1.44;
    T.layout.globe = { cx: gcx, cy: gcy, R: R, pedTop: pedTop, pedH: pedH, pedW: pedW };

    var baseY = gcy + R * 0.65;
    var topY = gcy - R * 0.64;
    var th = baseY - topY;
    var halfW = R * 0.68;
    T.layout.tree = { cx: gcx, baseY: baseY, topY: topY, halfW: halfW, h: th };

    var gs = Math.max(58, Math.min(94, R * 0.55));
    T.layout.gift = {
      x: gcx,
      y: pedTop + pedH * 0.84 + gs * 0.14,
      w: gs,
      h: gs * 0.90,
      hintX: gcx
    };
    T.layout.ring = {
      cx: gcx,
      cy: baseY - th * 0.43,
      rx: R * 0.88,
      ry: R * 0.21,
      tilt: 0.11
    };

    S.pedSprite = buildPedestalSprite(env, T.layout.globe);
    S.tierSprites = buildTierSprites(env, T.layout.tree);
    S.glassHi = buildGlassHighlightSprite(env, T.layout.globe);
  };

  /* ---------------- 背景：暮色靛紫过渡至暖奶油粉桌面 ---------------- */
  T.drawBackground = function (ctx, env) {
    var W = env.W, H = env.H, t = env.t, dt = env.dt, E = env.E, par = env.parallax, i;
    var G = T.layout.globe;

    var sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#2b3462');
    sky.addColorStop(0.28, '#4e5388');
    sky.addColorStop(0.54, '#8c7ba8');
    sky.addColorStop(0.72, '#d0afc6');
    sky.addColorStop(0.86, '#f3dadf');
    sky.addColorStop(1, '#fdf2ec');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    ctx.globalCompositeOperation = 'lighter';
    for (i = 0; i < S.nebula.length; i++) {
      var n = S.nebula[i];
      var nx = (n.x + Math.sin(t * 0.05 + n.ph) * 0.04) * W + par * W * 0.025;
      var ny = (n.y + Math.cos(t * 0.038 + n.ph) * 0.025) * H;
      env.haze(ctx, nx, ny, n.rx * W, n.ry * W, n.c, n.a);
    }

    for (i = 0; i < S.stars.length; i++) {
      var st = S.stars[i];
      var tw = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * st.sp + st.ph));
      env.glow(ctx, st.x * W + par * W * 0.01, st.y * H, st.r * 2.8, st.c, tw * 0.7);
    }

    for (i = 0; i < S.bokehB.length; i++) {
      var b = S.bokehB[i];
      b.y += b.vy * dt;
      if (b.y > 1.04) { b.y = -0.04; b.x = Math.random(); }
      var bx = b.x * W + Math.sin(t * 0.6 + b.ph) * 8 + par * W * 0.03;
      env.soft(ctx, bx, b.y * H, b.r * W, b.c, b.a);
    }

    var mistOpen = E.seg(t, 0, 0.95);
    if (mistOpen < 1) {
      var ma = (1 - E.easeOutCubic(mistOpen)) * 0.42;
      var sp = E.easeOutCubic(mistOpen) * G.R * 0.92;
      env.haze(ctx, G.cx - sp, G.cy, G.R * 1.5, G.R * 1.0, C.lav, ma);
      env.haze(ctx, G.cx + sp, G.cy + G.R * 0.1, G.R * 1.5, G.R * 1.0, C.pink, ma);
    }

    var globeProg = E.easeOutCubic(E.seg(t, 0.04, 0.85));
    if (globeProg > 0) {
      ctx.globalCompositeOperation = 'source-over';
      var shY = G.pedTop + G.pedH * 0.96;
      var shG = ctx.createRadialGradient(G.cx, shY, G.pedW * 0.1, G.cx, shY, G.pedW * 0.82);
      shG.addColorStop(0, 'rgba(98,70,104,' + (0.38 * globeProg).toFixed(3) + ')');
      shG.addColorStop(0.6, 'rgba(128,94,126,' + (0.15 * globeProg).toFixed(3) + ')');
      shG.addColorStop(1, 'rgba(128,94,126,0)');
      ctx.fillStyle = shG;
      ctx.beginPath();
      ctx.ellipse(G.cx, shY, G.pedW * 0.82, G.pedH * 0.30, 0, 0, PI2);
      ctx.fill();
    }

    if (globeProg > 0.01) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(G.cx, G.cy, G.R, 0, PI2);
      ctx.clip();

      ctx.globalCompositeOperation = 'source-over';
      var ig = ctx.createRadialGradient(G.cx, G.cy - G.R * 0.15, G.R * 0.1, G.cx, G.cy, G.R);
      ig.addColorStop(0, 'rgba(118,116,172,' + (0.14 * globeProg).toFixed(3) + ')');
      ig.addColorStop(0.70, 'rgba(146,156,210,' + (0.20 * globeProg).toFixed(3) + ')');
      ig.addColorStop(0.90, 'rgba(190,220,252,' + (0.36 * globeProg).toFixed(3) + ')');
      ig.addColorStop(1, 'rgba(255,252,255,' + (0.50 * globeProg).toFixed(3) + ')');
      ctx.fillStyle = ig;
      ctx.fillRect(G.cx - G.R, G.cy - G.R, G.R * 2, G.R * 2);

      /* 球底立体饱满蓝白积雪垫（自然嵌入香槟金颈圈） */
      var snowVis = E.easeOutCubic(E.seg(t, 0.22, 0.90));
      if (snowVis > 0) {
        var sy = G.cy + G.R * 0.65;
        ctx.globalAlpha = snowVis;
        var sg = ctx.createLinearGradient(0, sy - G.R * 0.10, 0, G.cy + G.R * 0.90);
        sg.addColorStop(0, '#ffffff');
        sg.addColorStop(0.42, '#ebf0fb');
        sg.addColorStop(0.82, '#bcc8e4');
        sg.addColorStop(1, '#9ba8cc');
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.ellipse(G.cx, sy + G.R * 0.07, G.R * 0.68, G.R * 0.16, 0, 0, PI2);
        ctx.fill();

        var dentG = ctx.createRadialGradient(G.cx, sy + G.R * 0.01, 2, G.cx, sy + G.R * 0.01, G.R * 0.34);
        dentG.addColorStop(0, 'rgba(102,118,164,0.38)');
        dentG.addColorStop(1, 'rgba(102,118,164,0)');
        ctx.fillStyle = dentG;
        ctx.beginPath();
        ctx.ellipse(G.cx, sy + G.R * 0.01, G.R * 0.34, G.R * 0.065, 0, 0, PI2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
      ctx.restore();
    }

    /* 0.0-0.85s 双道金钻流光自底座两侧向上合拢勾勒水晶球穹顶 */
    if (globeProg > 0 && t < 1.02) {
      var kp = E.easeInOutQuart(E.seg(t, 0.02, 0.84));
      var aBaseL = PI * 0.74, aTop = PI * 1.5, aBaseR = PI * 2.26;
      var curL = aBaseL + (aTop - aBaseL) * kp;
      var curR = aBaseR - (aBaseR - aTop) * kp;
      var fadeS = 1 - E.seg(t, 0.80, 1.02);

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = 'rgba(255,244,218,' + (0.78 * fadeS).toFixed(3) + ')';
      ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(G.cx, G.cy, G.R, aBaseL, curL, false); ctx.stroke();
      ctx.beginPath(); ctx.arc(G.cx, G.cy, G.R, curR, aBaseR, false); ctx.stroke();

      if (kp < 0.995) {
        var lx = G.cx + Math.cos(curL) * G.R, ly = G.cy + Math.sin(curL) * G.R;
        var rx = G.cx + Math.cos(curR) * G.R, ry = G.cy + Math.sin(curR) * G.R;
        env.glow(ctx, lx, ly, 26, C.gold, 0.95);
        env.spark(ctx, lx, ly, 17, C.white, 1);
        env.glow(ctx, rx, ry, 26, C.gold, 0.95);
        env.spark(ctx, rx, ry, 17, C.white, 1);
      } else if (!S.flags.domeKiss) {
        S.flags.domeKiss = true;
        for (i = 0; i < 40; i++) {
          var ka = rnd(0, PI2), kv = rnd(22, 98);
          S.fx.push({ x: G.cx, y: G.cy - G.R, vx: Math.cos(ka) * kv, vy: Math.sin(ka) * kv + 16, life: 0, max: rnd(0.65, 1.3), r: rnd(0.8, 1.9), c: pick([C.gold, C.white, C.ice]) });
        }
      }
      ctx.restore();
    }
  };

  /* 精致红白斜纹拐杖糖（采用裁剪实现真实斜条纹 + 立体高光边） */
  function drawCandyCane(ctx, x, y, s, tilt, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);
    ctx.globalAlpha = alpha;

    function canePath(lw) {
      ctx.lineWidth = lw;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(s * 0.16, s * 0.72);
      ctx.lineTo(s * 0.16, -s * 0.22);
      ctx.arc(-s * 0.18, -s * 0.22, s * 0.34, 0, PI, true);
    }

    /* 柔和投影 */
    ctx.save();
    ctx.translate(1, 2);
    ctx.strokeStyle = 'rgba(54,42,62,0.26)';
    canePath(s * 0.42);
    ctx.stroke();
    ctx.restore();

    /* 奶白底色 */
    ctx.strokeStyle = '#fffaf6';
    canePath(s * 0.38);
    ctx.stroke();

    /* 草莓红横纹 */
    ctx.strokeStyle = '#e8627c';
    ctx.setLineDash([s * 0.22, s * 0.24]);
    canePath(s * 0.36);
    ctx.stroke();
    ctx.setLineDash([]);

    /* 外轮廓与水润高光丝 */
    ctx.strokeStyle = 'rgba(116,64,78,0.48)';
    canePath(s * 0.40);
    ctx.globalCompositeOperation = 'source-atop';
    ctx.restore();

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);
    ctx.globalAlpha = alpha * 0.55;
    ctx.strokeStyle = '#ffffff';
    ctx.lineCap = 'round';
    ctx.lineWidth = s * 0.09;
    ctx.beginPath();
    ctx.moveTo(s * 0.10, s * 0.64);
    ctx.lineTo(s * 0.10, -s * 0.22);
    ctx.arc(-s * 0.18, -s * 0.22, s * 0.28, 0, PI * 0.85, true);
    ctx.stroke();

    /* 拐杖糖颈部系一颗精致迷你金绿小蝴蝶结 */
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#7ec8a4';
    ctx.strokeStyle = 'rgba(64,104,84,0.5)';
    ctx.lineWidth = 0.6;
    ctx.beginPath();
    ctx.ellipse(s * 0.01, s * 0.12, s * 0.18, s * 0.11, -0.25, 0, PI2);
    ctx.ellipse(s * 0.31, s * 0.12, s * 0.18, s * 0.11, 0.25, 0, PI2);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffe29a';
    ctx.beginPath(); ctx.arc(s * 0.16, s * 0.12, s * 0.08, 0, PI2); ctx.fill();
    ctx.restore();
  }

  function drawMiniProp(ctx, x, y, r, prop, alpha) {
    if (alpha <= 0.01) return;
    r *= (prop.r || 1);
    if (prop.kind === 'cane') {
      drawCandyCane(ctx, x, y, r * 2.1, prop.tilt || 0, alpha);
    } else if (prop.kind === 'ball') {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = 'rgba(54,68,82,0.22)';
      ctx.beginPath(); ctx.arc(x + 0.8, y + 1.8, r, 0, PI2); ctx.fill();

      /* 金色小球帽 */
      ctx.fillStyle = '#ecc478';
      ctx.fillRect(x - r * 0.28, y - r * 1.15, r * 0.56, r * 0.26);

      var g = ctx.createRadialGradient(x - r * 0.32, y - r * 0.32, r * 0.08, x, y, r * 1.05);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.36, prop.c);
      g.addColorStop(1, 'rgba(92,84,122,0.92)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, r, 0, PI2); ctx.fill();

      if (prop.stripe) {
        ctx.save();
        ctx.beginPath(); ctx.arc(x, y, r, 0, PI2); ctx.clip();
        ctx.strokeStyle = 'rgba(255,250,245,0.78)';
        ctx.lineWidth = r * 0.26;
        ctx.beginPath();
        ctx.moveTo(x - r * 1.1, y + r * 0.15);
        ctx.quadraticCurveTo(x, y - r * 0.35, x + r * 1.1, y + r * 0.10);
        ctx.stroke();
        ctx.restore();
      }

      ctx.strokeStyle = 'rgba(72,58,86,0.38)';
      ctx.lineWidth = 0.85;
      ctx.beginPath(); ctx.arc(x, y, r, 0, PI2); ctx.stroke();

      ctx.fillStyle = 'rgba(255,255,255,0.72)';
      ctx.beginPath(); ctx.arc(x - r * 0.34, y - r * 0.34, r * 0.18, 0, PI2); ctx.fill();
      ctx.restore();
    } else {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = '#ffe596';
      ctx.strokeStyle = 'rgba(156,106,48,0.52)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      for (var k = 0; k < 10; k++) {
        var a = -PI * 0.5 + k * PI / 5, rr = k % 2 ? r * 0.50 : r * 0.96;
        if (k === 0) ctx.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
        else ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
      }
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.restore();
    }
  }

  /* 球内宽幅 S 形金色星尘流光带（精确还原参考图 1：右下外弧 -> 左中宽弧 -> 右上宽弧 -> 树顶） */
  function ribbonPos(G, L, u, t, out) {
    var wob = Math.sin(t * 0.55 + u * 4) * G.R * 0.018;
    if (u < 0.34) {
      var k = u / 0.34, ik = 1 - k;
      /* 1. 右下外圈 (+0.74R, +0.24R) 轻盈绕过树底后方至左外大弧 (-0.78R, +0.16R) */
      out.x = G.cx + (ik * ik * 0.74 + 2 * ik * k * 0.10 + k * k * (-0.78)) * G.R;
      out.y = G.cy + (ik * ik * 0.22 + 2 * ik * k * 0.36 + k * k * 0.16) * G.R + wob;
      out.front = (k < 0.22) || (k > 0.72);
    } else if (u < 0.72) {
      var k2 = (u - 0.34) / 0.38, ik2 = 1 - k2;
      /* 2. 左外大弧 (-0.78R, +0.16R) 斜掠树腰前方飞向右上宽弧 (+0.64R, -0.22R) */
      out.x = G.cx + (ik2 * ik2 * (-0.78) + 2 * ik2 * k2 * (-0.05) + k2 * k2 * 0.64) * G.R;
      out.y = G.cy + (ik2 * ik2 * 0.16 + 2 * ik2 * k2 * 0.04 + k2 * k2 * (-0.22)) * G.R + wob;
      out.front = true;
    } else {
      var k3 = (u - 0.72) / 0.28, ik3 = 1 - k3;
      /* 3. 右上宽弧 (+0.64R, -0.22R) 优雅回旋至顶星下方 (+0.12R, -0.52R) */
      out.x = G.cx + (ik3 * ik3 * 0.64 + 2 * ik3 * k3 * 0.56 + k3 * k3 * 0.12) * G.R;
      out.y = G.cy + (ik3 * ik3 * (-0.22) + 2 * ik3 * k3 * (-0.46) + k3 * k3 * (-0.52)) * G.R + wob;
      out.front = k3 < 0.68;
    }
    L = null;
  }

  function drawStardustRibbon(ctx, env, G, L, frontSide, headProg, t) {
    if (headProg <= 0.01) return;
    var pt = { x: 0, y: 0, front: true };
    ctx.save();

    /* 先用柔和金琥珀雾纱铺底，让水晶球左右暗空中的金色 S 飘带清晰梦幻 */
    ctx.globalCompositeOperation = 'lighter';
    for (var k = 0; k < 64; k++) {
      var u = (k / 63) * headProg;
      ribbonPos(G, L, u, t, pt);
      if (pt.front !== frontSide) continue;
      var taper = Math.sin(Math.min(1, u / Math.max(0.01, headProg)) * PI);
      var edgeBoost = 0.55 + 0.75 * Math.min(1, Math.abs(pt.x - G.cx) / (G.R * 0.55));
      env.haze(ctx, pt.x, pt.y, G.R * 0.14, G.R * 0.085, C.warmGold, 0.22 * taper * edgeBoost * (frontSide ? 1 : 0.45));
      env.glow(ctx, pt.x, pt.y, G.R * 0.055, C.gold, 0.24 * taper * edgeBoost * (frontSide ? 1 : 0.4));
    }

    for (var i = 0; i < S.ribbonDust.length; i++) {
      var d = S.ribbonDust[i];
      var du = (d.u + t * 0.025) % 1;
      if (du > headProg) continue;
      ribbonPos(G, L, du, t, pt);
      if (pt.front !== frontSide) continue;
      var dx = pt.x + d.spread * G.R * 0.82;
      var dy = pt.y + d.vy * G.R * 0.85 + Math.sin(t * 1.8 + d.ph) * 2;
      var tw = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.8 + d.ph));
      var da = (frontSide ? 0.96 : 0.42) * tw;
      if (d.sp) env.star4(ctx, dx, dy, d.sz * 3.9, 0, C.gold, da);
      else env.glow(ctx, dx, dy, d.sz * 3.0, C.warmGold, da);
    }

    /* 参考图 1 左右星尘带旁标志性的金色四芒星点 */
    if (frontSide && headProg > 0.75) {
      var stA = E.seg(headProg, 0.75, 1.0);
      env.star4(ctx, G.cx - G.R * 0.68, G.cy - G.R * 0.12, G.R * 0.062, 0, C.gold, stA * (0.75 + 0.25 * Math.sin(t * 2.5)));
      env.star4(ctx, G.cx + G.R * 0.70, G.cy - G.R * 0.08, G.R * 0.068, 0, C.gold, stA * (0.75 + 0.25 * Math.cos(t * 2.3)));
      env.star4(ctx, G.cx - G.R * 0.74, G.cy + G.R * 0.22, G.R * 0.044, 0, C.cream, stA * 0.82);
    }

    if (headProg < 0.99 && frontSide) {
      ribbonPos(G, L, headProg, t, pt);
      env.glow(ctx, pt.x, pt.y, 26, C.gold, 0.95);
      env.spark(ctx, pt.x, pt.y, 18, C.white, 1);
    }
    ctx.restore();
  }
  var E = null;

  T.drawTree = function (ctx, env) {
    E = env.E;
    var G = T.layout.globe, L = T.layout.tree, t = env.t, dt = env.dt, i;
    if (t < 0.72) return;

    ctx.save();
    ctx.beginPath();
    ctx.arc(G.cx, G.cy, G.R * 0.985, 0, PI2);
    ctx.clip();

    var sway = Math.sin(t * 1.1) * 1.3;
    var ribHead = E.easeInOutQuart(E.seg(t, 0.80, 2.35));

    drawStardustRibbon(ctx, env, G, L, false, ribHead, t);

    /* 暖木纹立体树干 */
    var trunkP = E.easeOutBack(E.seg(t, 0.78, 1.16));
    if (trunkP > 0) {
      var tw = L.halfW * 0.24, th = L.h * 0.14 * Math.min(1.05, trunkP);
      ctx.save();
      ctx.globalCompositeOperation = 'source-over';
      var tg = ctx.createLinearGradient(L.cx - tw * 0.55, 0, L.cx + tw * 0.55, 0);
      tg.addColorStop(0, '#5e3d2e');
      tg.addColorStop(0.38, '#9b6b50');
      tg.addColorStop(0.72, '#7c523c');
      tg.addColorStop(1, '#503224');
      ctx.fillStyle = tg;
      ctx.beginPath();
      ctx.moveTo(L.cx - tw * 0.34, L.baseY - th);
      ctx.quadraticCurveTo(L.cx - tw * 0.42, L.baseY - th * 0.3, L.cx - tw * 0.54, L.baseY + 3);
      ctx.quadraticCurveTo(L.cx, L.baseY + 6, L.cx + tw * 0.54, L.baseY + 3);
      ctx.quadraticCurveTo(L.cx + tw * 0.42, L.baseY - th * 0.3, L.cx + tw * 0.34, L.baseY - th);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(54,30,20,0.42)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }

    /* 6 层连贯雕塑感波浪奶油树冠逐层轻盈绽放 */
    ctx.globalCompositeOperation = 'source-over';
    for (i = 0; i < S.tierSprites.length; i++) {
      var ts = S.tierSprites[i], td = ts.td;
      var tp = E.easeOutBack(E.seg(t, 0.85 + i * 0.12, 1.40 + i * 0.12));
      if (tp <= 0.01) continue;
      var targetBotY = L.baseY - td.v0 * L.h;
      var tcx = L.cx + sway * (0.15 + i * 0.14);

      ctx.save();
      ctx.translate(tcx, targetBotY);
      ctx.scale(tp, tp);
      ctx.drawImage(ts.surf.canvas, -ts.cx, -ts.botY, ts.surf.w, ts.surf.h);
      ctx.restore();
    }

    /* 树身精致挂饰（统一在树层之上绘制，避免拐杖糖弯钩被上层裙摆遮挡） */
    for (var p = 0; p < S.props.length; p++) {
      var pr = S.props[p];
      var ti = pr.tier, td2 = TIERS[ti];
      var pp = E.easeOutBack(E.seg(t, 1.04 + ti * 0.12, 1.52 + ti * 0.12));
      if (pp <= 0.01) continue;
      var tBot = L.baseY - td2.v0 * L.h, tTop = L.baseY - td2.v1 * L.h;
      var tcx2 = L.cx + sway * (0.15 + ti * 0.14);
      var pw = L.halfW * (td2.w1 + (td2.w0 - td2.w1) * pr.v);
      var px = tcx2 + pr.u * pw;
      var py = tBot - (tBot - tTop) * pr.v;
      drawMiniProp(ctx, px, py, Math.max(4.6, G.R * 0.040) * Math.min(1.08, pp), pr, Math.min(1, pp));
    }

    /* 5 道暖金细灯串与柔和光珠波浪式点亮 */
    var lightProg = E.easeOutCubic(E.seg(t, 1.04, 2.22));
    if (lightProg > 0) {
      for (i = 0; i < S.garlands.length; i++) {
        var gl = S.garlands[i];
        var gp = E.clamp((lightProg - i * 0.15) / 0.36, 0, 1);
        if (gp <= 0) continue;
        var vMid = (gl.vL + gl.vR) * 0.5;
        var gcx = L.cx + sway * (0.2 + vMid * 0.8);
        var xL = gcx - L.halfW * gl.w, yL = L.baseY - gl.vL * L.h;
        var xR = gcx + L.halfW * gl.w, yR = L.baseY - gl.vR * L.h;
        var cpx = gcx, cpy = (yL + yR) * 0.5 + gl.sag * L.h * 2;

        ctx.save();
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = 'rgba(156,112,62,' + (0.65 * gp).toFixed(3) + ')';
        ctx.lineWidth = 1.05;
        ctx.beginPath(); ctx.moveTo(xL, yL); ctx.quadraticCurveTo(cpx, cpy, xR, yR); ctx.stroke();

        ctx.globalCompositeOperation = 'lighter';
        if (gp > 0.02 && gp < 0.98) {
          var igp = 1 - gp;
          var spx = igp * igp * xL + 2 * igp * gp * cpx + gp * gp * xR;
          var spy = igp * igp * yL + 2 * igp * gp * cpy + gp * gp * yR;
          env.glow(ctx, spx, spy, G.R * 0.13, C.gold, 0.95);
          env.spark(ctx, spx, spy, G.R * 0.09, C.white, 1);
        }
        for (var b = 0; b < gl.n; b++) {
          var u = (b + 0.5) / gl.n;
          var bp = E.clamp((gp - u * 0.55) / 0.45, 0, 1);
          if (bp <= 0) continue;
          var iu = 1 - u;
          var bx = iu * iu * xL + 2 * iu * u * cpx + u * u * xR;
          var by = iu * iu * yL + 2 * iu * u * cpy + u * u * yR;
          var twk = 0.68 + 0.32 * Math.sin(t * 3.2 + i * 1.7 + b);
          env.glow(ctx, bx, by, G.R * 0.088, C.warmGold, bp * twk * 0.85);
          env.glow(ctx, bx, by, G.R * 0.028, C.white, bp * twk);
        }
        ctx.restore();
      }
    }

    drawStardustRibbon(ctx, env, G, L, true, ribHead, t);

    /* 圆润饱满暖金顶星 */
    var starP = E.easeOutBack(E.seg(t, 2.15, 2.82));
    var starA = E.seg(t, 2.15, 2.52);
    if (starA > 0) {
      var sx = L.cx + sway * 1.05, sy = L.topY - G.R * 0.015;
      var sr = Math.max(13, G.R * 0.14);
      var pulse = 0.92 + 0.08 * Math.sin(t * 2.4);

      ctx.globalCompositeOperation = 'lighter';
      env.glow(ctx, sx, sy, sr * 4.0 * pulse, C.warmGold, 0.56 * starA);
      env.glow(ctx, sx, sy, sr * 2.1 * pulse, C.cream, 0.76 * starA);

      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(Math.sin(t * 0.85) * 0.05);
      var sc = Math.max(0.01, starP);
      ctx.scale(sc, sc);
      ctx.globalCompositeOperation = 'source-over';
      ctx.beginPath();
      for (i = 0; i < 10; i++) {
        var sa = -PI * 0.5 + i * PI / 5, rr = i % 2 === 0 ? sr : sr * 0.54;
        var px2 = Math.cos(sa) * rr, py2 = Math.sin(sa) * rr;
        if (i === 0) ctx.moveTo(px2, py2);
        else ctx.quadraticCurveTo(Math.cos(sa - PI / 10) * sr * 0.76, Math.sin(sa - PI / 10) * sr * 0.76, px2, py2);
      }
      ctx.closePath();
      var stg = ctx.createRadialGradient(-sr * 0.22, -sr * 0.25, sr * 0.08, 0, 0, sr * 1.05);
      stg.addColorStop(0, '#ffffff');
      stg.addColorStop(0.45, '#ffeca4');
      stg.addColorStop(1, '#e6a850');
      ctx.fillStyle = stg; ctx.fill();
      ctx.strokeStyle = 'rgba(186,130,58,0.55)'; ctx.lineWidth = 1; ctx.stroke();
      ctx.restore();
    }

    ctx.restore();

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (i = S.fx.length - 1; i >= 0; i--) {
      var fp = S.fx[i];
      fp.life += dt;
      if (fp.life >= fp.max) { S.fx[i] = S.fx[S.fx.length - 1]; S.fx.pop(); continue; }
      fp.x += fp.vx * dt; fp.y += fp.vy * dt;
      env.glow(ctx, fp.x, fp.y, fp.r * 3.5, fp.c, (1 - fp.life / fp.max) * 0.9);
    }
    ctx.restore();
  };

  T.drawForeground = function (ctx, env) {
    var W = env.W, H = env.H, t = env.t, dt = env.dt, E2 = env.E, par = env.parallax, i;
    var G = T.layout.globe;
    var globeVis = E2.easeOutCubic(E2.seg(t, 0.15, 0.90));

    var introSwirl = Math.sin(E2.seg(t, 0.85, 2.7) * PI) * 1.15;
    if (Math.abs(env.pointer.vx) > 0.5) S.swirlDir = env.pointer.vx > 0 ? 1 : -1;
    var targetSwirl = env.stir * 1.7;
    if (targetSwirl > S.swirl) S.swirl += (targetSwirl - S.swirl) * Math.min(1, dt * 8);
    else S.swirl *= Math.exp(-dt * 0.95);
    var totalSwirl = S.swirl + introSwirl;

    if (globeVis > 0.05) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(G.cx, G.cy, G.R * 0.97, 0, PI2);
      ctx.clip();
      ctx.globalCompositeOperation = 'lighter';

      var omega = (0.24 + totalSwirl * 2.5) * S.swirlDir;
      for (i = 0; i < S.globeSnow.length; i++) {
        var f = S.globeSnow[i];
        f.ang += omega * f.sp * dt;
        var lift = totalSwirl * 0.32 * Math.sin(f.ph + t * 2.4 + i);
        f.y += (f.vy * (1 - Math.min(0.65, totalSwirl * 0.16)) - lift) * dt;
        if (f.y > 0.63) {
          f.y = -0.92; f.rad = Math.sqrt(Math.random()) * 0.9; f.ang = rnd(0, PI2);
        } else if (f.y < -0.94) {
          f.y = 0.55;
        }
        var maxR = Math.sqrt(Math.max(0.02, 0.94 - f.y * f.y));
        var rNow = Math.min(f.rad, maxR);
        var sx = G.cx + Math.cos(f.ang) * rNow * G.R + Math.sin(t * 1.5 + f.ph) * 2.2;
        var sy = G.cy + f.y * G.R + Math.sin(f.ang) * rNow * G.R * 0.12;
        var depthA = 0.35 + 0.65 * ((Math.sin(f.ang) + 1) * 0.5);
        env.glow(ctx, sx, sy, f.sz * 2.5, f.c, globeVis * depthA * 0.88);
      }
      ctx.restore();
    }

    /* 光学柔化双格弧形玻璃窗影高光 + 通透折射光边 */
    if (globeVis > 0.01) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(G.cx, G.cy, G.R, 0, PI2);
      ctx.clip();
      if (S.glassHi) {
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = globeVis * 0.92;
        ctx.drawImage(S.glassHi.canvas, G.cx - S.glassHi.w * 0.5, G.cy - S.glassHi.h * 0.5, S.glassHi.w, S.glassHi.h);
      }
      ctx.restore();

      var rimAppear = E2.easeOutCubic(E2.seg(t, 0.58, 1.0));
      if (rimAppear > 0) {
        ctx.save();
        var rimG = ctx.createLinearGradient(G.cx - G.R, G.cy - G.R, G.cx + G.R, G.cy + G.R);
        rimG.addColorStop(0, 'rgba(255,255,255,' + (0.86 * rimAppear).toFixed(3) + ')');
        rimG.addColorStop(0.5, 'rgba(214,228,255,' + (0.52 * rimAppear).toFixed(3) + ')');
        rimG.addColorStop(1, 'rgba(255,244,232,' + (0.80 * rimAppear).toFixed(3) + ')');
        ctx.strokeStyle = rimG;
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.arc(G.cx, G.cy, G.R, PI * 0.74, PI * 2.26, false);
        ctx.stroke();
        ctx.restore();
      }
    }

    /* 玫瑰粉与立体香槟金巴洛克连续卷草底座 */
    var pedProg = E2.easeOutCubic(E2.seg(t, 0.06, 0.82));
    if (pedProg > 0 && S.pedSprite) {
      ctx.save();
      ctx.globalAlpha = pedProg;
      var ps = S.pedSprite;
      var lift2 = (1 - pedProg) * 16;
      ctx.drawImage(ps.canvas, G.cx - ps.w * 0.5, G.pedTop - ps.h * 0.16 + lift2, ps.w, ps.h);
      ctx.restore();
    }

    ctx.globalCompositeOperation = 'lighter';
    for (i = 0; i < S.bokehF.length; i++) {
      var bf = S.bokehF[i];
      env.soft(ctx, bf.x * W + par * W * 0.06, bf.y * H + Math.cos(t * 0.12 + bf.ph) * H * 0.014, bf.r * W, bf.c, bf.a * globeVis);
    }
  };

  T.drawGift = function (ctx, env) {
    var G = T.layout.gift, t = env.t, E2 = env.E;
    var p = E2.seg(t, 2.25, 3.10);
    if (p <= 0) return;
    var bounce = E2.easeOutBack(p);
    var a = E2.easeOutCubic(E2.seg(t, 2.25, 2.70));
    var breath = 0.5 + 0.5 * Math.sin(t * 2.4);

    ctx.save();
    var sc = 0.72 + 0.28 * Math.min(1.08, bounce);
    ctx.translate(G.x, G.y + G.h * 0.35);
    ctx.scale(sc, sc);
    ctx.translate(-G.x, -(G.y + G.h * 0.35) + (1 - bounce) * -26);

    ctx.globalCompositeOperation = 'lighter';
    env.glow(ctx, G.x, G.y, G.w * (0.85 + 0.1 * breath), C.gold, a * 0.28);

    env.isoGift(ctx, {
      x: G.x,
      y: G.y,
      w: G.w,
      h: G.h,
      alpha: a,
      lid: env.giftLid,
      crystal: false,
      stripes: ['#fce0e8', '#fff4d4', '#d8eef8', '#eadcf8'],
      stripesRight: ['#f0c8d8', '#f5e2bc', '#c4dfee', '#d8c6ee'],
      lidTop: '#eef9f4',
      lidLeft: '#dff2eb',
      lidRight: '#c8e0dc',
      ribbonLeft: '#ffd6bc',
      ribbonRight: '#ebb698',
      ribbonTop: '#ffe5d0',
      bowCol: '#ffe2cc',
      bowCol2: '#f4b49c',
      bowScale: 0.40,
      bowStroke: 'rgba(148,92,80,0.48)',
      shadowCol: 'rgba(96,64,98,0.34)'
    });
    ctx.restore();
  };

  T.drawOrnament = function (ctx, x, y, s, i, env, vis) {
    var t = env.t, k = i % 3, tw = 0.78 + 0.22 * Math.sin(t * 2.4 + i * 1.4);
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
      var sg = ctx.createRadialGradient(x - s * 0.25, y - s * 0.25, 1, x, y, s * 1.12);
      sg.addColorStop(0, '#ffffff'); sg.addColorStop(0.5, '#ffe7a3'); sg.addColorStop(1, '#e8a85c');
      ctx.fillStyle = sg; ctx.fill();
      ctx.strokeStyle = 'rgba(156,104,52,0.5)'; ctx.lineWidth = 0.8; ctx.stroke();
    } else if (k === 1) {
      env.glow(ctx, x, y, s * 3.0, C.gold, 0.52 * vis * tw);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = vis;
      var bg = ctx.createLinearGradient(x - s, y - s, x + s, y + s);
      bg.addColorStop(0, '#fff7dc'); bg.addColorStop(0.5, '#f6cc7e'); bg.addColorStop(1, '#cc9248');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.moveTo(x - s * 0.86, y + s * 0.62);
      ctx.quadraticCurveTo(x - s * 0.72, y - s * 0.85, x, y - s * 0.92);
      ctx.quadraticCurveTo(x + s * 0.72, y - s * 0.85, x + s * 0.86, y + s * 0.62);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#b97835'; ctx.beginPath(); ctx.arc(x, y + s * 0.74, s * 0.25, 0, PI2); ctx.fill();
      ctx.fillStyle = '#ff9ec4'; ctx.beginPath(); ctx.arc(x, y - s * 0.94, s * 0.26, 0, PI2); ctx.fill();
    } else {
      env.glow(ctx, x, y, s * 3.1, C.amber, 0.55 * vis * tw);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = vis;
      var ag = ctx.createRadialGradient(x - s * 0.32, y - s * 0.34, s * 0.1, x, y, s * 1.0);
      ag.addColorStop(0, 'rgba(255,252,240,0.98)'); ag.addColorStop(0.45, 'rgba(255,202,132,0.9)'); ag.addColorStop(1, 'rgba(208,128,72,0.85)');
      ctx.fillStyle = ag; ctx.beginPath(); ctx.arc(x, y, s * 0.96, 0, PI2); ctx.fill();
      ctx.strokeStyle = 'rgba(138,84,52,0.4)'; ctx.lineWidth = 0.8; ctx.stroke();
    }
  };

  return T;
};
