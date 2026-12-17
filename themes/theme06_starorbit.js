/* themes/theme06_starorbit.js
 * 06 星轨祈愿树 —— 「绯金圣殿·皇家黑紫星云与 4 层交错土星行星尘环」（入场 3.8s · 4500+ 实时 3D 粒子）
 * 风格辨识度：完全跳出蓝绿色系！采用皇家黑紫(#140724) + 绯红玫瑰(#ff4496) + 鎏金(#ffc248) + 香槟白(#fff0c8)；
 *             树身由 2400 颗鎏金/玫瑰金/紫晶星尘粒子构筑奢华星塔，内部点亮 4 组金色星座连线；
 *             树外环绕 4 道大倾角交错倾斜的【宽幅土星式行星尘环】（1400 颗密集群星尘环绕公转 + 拖尾彗星 + 垂直金沙雨），
 *             树顶绽放烈日鎏金八芒星与弧形花火，底部 700 颗绯金星河旋涡环抱金边水晶礼盒。
 * 自包含工厂函数：不依赖任何外部闭包
 */
window.XmasStudio = window.XmasStudio || {};
window.XmasStudio.createTheme06 = function () {
  'use strict';
  var PI = Math.PI, PI2 = PI * 2;
  var C = {
    gold: [255, 204, 88],
    imperial: [255, 166, 48],
    champagne: [255, 242, 198],
    roseGold: [255, 148, 178],
    crimson: [255, 68, 148],
    royalViolet: [168, 88, 255],
    white: [255, 255, 255]
  };
  var PAL = [C.gold, C.imperial, C.champagne, C.roseGold, C.crimson, C.royalViolet];

  var T = {
    id: 'theme06',
    name: '\u661f\u8f68\u7948\u613f\u6811',
    introDuration: 3.8,
    style: 'light',
    ui: {
      bg: '#090314',
      accent: '#ffc454',
      accent2: '#ff64a8',
      ink: '#321e3e',
      pulse: [255, 224, 152],
      hint: 'rgba(255,244,220,0.92)',
      hintShadow: 'rgba(24,8,38,0.88)'
    },
    ringStyle: {
      color: 'rgba(255,246,222,',
      glow: 'rgba(255,190,82,0.96)'
    },
    burstColors: [C.gold, C.champagne, C.crimson, C.roseGold, C.royalViolet, C.white],
    ornamentSlots: [
      { u: -0.48, v: 0.17 }, { u: 0.48, v: 0.29 }, { u: -0.38, v: 0.43 },
      { u: 0.34, v: 0.57 }, { u: -0.24, v: 0.70 }, { u: 0.16, v: 0.81 }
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
  function rgbStr(c) { return 'rgb(' + c[0] + ',' + c[1] + ',' + c[2] + ')'; }

  T.init = function () {
    var i;
    S.fx = [];
    S.starBurstDone = false;

    S.stars = [];
    for (i = 0; i < 180; i++) {
      S.stars.push({
        x: Math.random(),
        y: Math.random() * 0.78,
        r: rnd(0.4, 1.45),
        sp: rnd(0.7, 2.6),
        ph: rnd(0, PI2),
        c: pick([C.white, C.champagne, C.gold, C.roseGold, C.royalViolet])
      });
    }
    S.nebula = [
      { x: 0.14, y: 0.32, rx: 0.52, ry: 0.30, c: C.crimson, a: 0.19, ph: 0.4 },
      { x: 0.84, y: 0.22, rx: 0.54, ry: 0.30, c: C.royalViolet, a: 0.20, ph: 1.8 },
      { x: 0.78, y: 0.48, rx: 0.48, ry: 0.26, c: C.imperial, a: 0.14, ph: 3.1 },
      { x: 0.24, y: 0.64, rx: 0.52, ry: 0.28, c: C.royalViolet, a: 0.15, ph: 4.5 }
    ];
    S.bokehF = [
      { x: 0.90, y: 0.88, r: 0.076, c: C.gold, a: 0.24, ph: 0.6 },
      { x: 0.12, y: 0.86, r: 0.072, c: C.crimson, a: 0.20, ph: 1.8 },
      { x: 0.05, y: 0.62, r: 0.068, c: C.royalViolet, a: 0.20, ph: 3.0 },
      { x: 0.94, y: 0.56, r: 0.064, c: C.roseGold, a: 0.20, ph: 4.3 },
      { x: 0.14, y: 0.32, r: 0.058, c: C.imperial, a: 0.16, ph: 1.0 },
      { x: 0.86, y: 0.28, r: 0.062, c: C.crimson, a: 0.17, ph: 2.5 },
      { x: 0.24, y: 0.78, r: 0.054, c: C.champagne, a: 0.17, ph: 4.9 },
      { x: 0.78, y: 0.74, r: 0.056, c: C.roseGold, a: 0.17, ph: 0.2 }
    ];

    S.introMeteors = [
      { t0: 0.02, dur: 0.62, x0: 0.96, y0: 0.14, x1: 0.70, y1: 0.25, c: C.gold },
      { t0: 0.12, dur: 0.62, x0: 0.28, y0: 0.36, x1: 0.08, y1: 0.45, c: C.gold },
      { t0: 0.22, dur: 0.58, x0: 0.96, y0: 0.30, x1: 0.82, y1: 0.38, c: C.roseGold },
      { t0: 0.32, dur: 0.60, x0: 0.24, y0: 0.16, x1: 0.10, y1: 0.23, c: C.gold },
      { t0: 0.44, dur: 0.56, x0: 0.88, y0: 0.10, x1: 0.76, y1: 0.16, c: C.crimson },
      { t0: 0.54, dur: 0.60, x0: 0.70, y0: 0.06, x1: 0.54, y1: 0.13, c: C.gold }
    ];
    S.idleMeteors = [
      { x0: 0.96, y0: 0.14, x1: 0.72, y1: 0.24, period: 3.2, off: 3.2 * 0.78 },
      { x0: 0.28, y0: 0.34, x1: 0.09, y1: 0.44, period: 3.6, off: 3.6 * 0.90 },
      { x0: 0.95, y0: 0.30, x1: 0.80, y1: 0.38, period: 4.1, off: 1.1 },
      { x0: 0.24, y0: 0.16, x1: 0.10, y1: 0.23, period: 3.5, off: 3.5 * 0.86 },
      { x0: 0.89, y0: 0.10, x1: 0.77, y1: 0.16, period: 4.4, off: 2.3 }
    ];

    /* 1. 4 道大倾角交错倾斜的【宽幅土星式行星尘环】（彻底区别于 04 的螺旋带与 05 的冷杉枝！） */
    S.rings = [
      { v: 0.18, rx: 1.44, ry: 0.26, tilt: 0.20, sp: 0.48, bw: 0.18, c1: C.gold, c2: C.imperial, t0: 0.08 },
      { v: 0.39, rx: 1.24, ry: 0.24, tilt: -0.18, sp: -0.54, bw: 0.16, c1: C.roseGold, c2: C.crimson, t0: 0.22 },
      { v: 0.60, rx: 0.96, ry: 0.22, tilt: 0.19, sp: 0.62, bw: 0.15, c1: C.champagne, c2: C.gold, t0: 0.36 },
      { v: 0.79, rx: 0.64, ry: 0.20, tilt: -0.16, sp: -0.72, bw: 0.14, c1: C.royalViolet, c2: C.roseGold, t0: 0.50 }
    ];

    /* 2. 2400 颗行星尘环粒子（高密度宽带土星环，每圈环绕飞驰的星沙带！） */
    S.ringPts = [];
    for (i = 0; i < 2400; i++) {
      var ri = i % S.rings.length;
      var rg = S.rings[ri];
      var dr = (Math.random() + Math.random() - 1) * rg.bw * 1.15;
      var rcol = Math.random() < 0.50 ? rg.c1 : (Math.random() < 0.84 ? rg.c2 : C.white);
      S.ringPts.push({
        ri: ri,
        ang: rnd(0, PI2),
        dr: dr,
        dy: (Math.random() + Math.random() - 1) * 5,
        sz: i % 5 === 0 ? rnd(1.5, 2.7) : rnd(0.85, 1.9),
        glow: i % 4 === 0,
        sp: i % 20 === 0,
        ph: rnd(0, PI2),
        c: rcol,
        cs: rgbStr(rcol)
      });
    }

    /* 3. 树身 3600 颗微钻鎏金/绯红/紫晶星塔粒子 + 1050 颗光学星辉粒子（共 4650 颗，奢华黑金玫瑰紫！） */
    S.microTree = [];
    for (i = 0; i < 3600; i++) {
      var v = 1 - Math.pow(Math.random(), 0.70);
      var tier = 0.82 + 0.24 * Math.pow(Math.sin(v * PI * 6), 2);
      var r = Math.pow(1 - v * 0.96, 0.96) * tier * Math.pow(Math.random(), 0.44);
      var rc = Math.random();
      var col = v > 0.75 && rc < 0.5 ? C.champagne : (rc < 0.36 ? C.gold : (rc < 0.58 ? C.imperial : (rc < 0.78 ? C.roseGold : (rc < 0.92 ? C.crimson : C.royalViolet))));
      S.microTree.push({
        v: v,
        r: r,
        ang: rnd(0, PI2),
        sz: rnd(0.85, 2.15),
        tw: rnd(1.4, 4.6),
        ph: rnd(0, PI2),
        c: col,
        cs: rgbStr(col)
      });
    }
    S.glowTree = [];
    for (i = 0; i < 1050; i++) {
      var v2 = 1 - Math.pow(Math.random(), 0.72);
      var r2 = Math.pow(1 - v2 * 0.96, 0.96) * (0.82 + 0.24 * Math.pow(Math.sin(v2 * PI * 6), 2)) * Math.pow(Math.random(), 0.45);
      var kind = Math.random();
      S.glowTree.push({
        v: v2,
        r: r2,
        ang: rnd(0, PI2),
        sz: kind < 0.14 ? rnd(2.0, 3.4) : rnd(1.0, 2.2),
        sp: kind < 0.09,
        soft: kind > 0.78,
        tw: rnd(1.2, 4.0),
        ph: rnd(0, PI2),
        c: pick(PAL)
      });
    }

    /* 4. 240 道从 4 层土星行星环垂直倾泻的鎏金/绯红星尘雨 */
    S.rain = [];
    for (i = 0; i < 240; i++) {
      var rIdx = i % S.rings.length;
      S.rain.push({
        ri: rIdx,
        ang: rnd(0, PI2),
        drop: Math.random(),
        sp: rnd(0.38, 0.94),
        len: rnd(12, 28),
        sz: rnd(0.6, 1.35),
        c: rIdx % 2 === 0 ? C.champagne : C.roseGold
      });
    }

    /* 5. 4 组树内微缩金色星座 */
    S.constellations = [
      { pts: [{ u: -0.44, v: 0.15 }, { u: -0.34, v: 0.22 }, { u: -0.24, v: 0.19 }, { u: -0.14, v: 0.27 }, { u: -0.04, v: 0.23 }], edges: [[0, 1], [1, 2], [2, 3], [3, 4]] },
      { pts: [{ u: 0.10, v: 0.36 }, { u: 0.24, v: 0.42 }, { u: 0.36, v: 0.38 }, { u: 0.26, v: 0.31 }, { u: 0.02, v: 0.44 }], edges: [[4, 0], [0, 1], [1, 2], [2, 3], [3, 0]] },
      { pts: [{ u: -0.30, v: 0.50 }, { u: -0.18, v: 0.55 }, { u: -0.06, v: 0.53 }, { u: 0.04, v: 0.59 }, { u: 0.16, v: 0.56 }], edges: [[0, 1], [1, 2], [2, 3], [3, 4]] },
      { pts: [{ u: -0.14, v: 0.72 }, { u: 0.02, v: 0.79 }, { u: 0.14, v: 0.73 }, { u: 0.0, v: 0.68 }], edges: [[0, 1], [1, 2], [2, 3], [3, 0]] }
    ];

    /* 6. 底部 1200 颗绯金银河星海粒子环抱水晶礼盒 */
    S.groundPts = [];
    for (i = 0; i < 1200; i++) {
      var arm = i % 3;
      var gcol = arm === 0 ? C.gold : (arm === 1 ? C.crimson : C.royalViolet);
      S.groundPts.push({
        u: Math.pow(Math.random(), 0.76),
        arm: arm,
        j: (Math.random() + Math.random() - 1) * 0.18,
        jy: (Math.random() + Math.random() - 1) * 10,
        sz: rnd(0.85, 2.2),
        glow: i % 4 === 0,
        ph: rnd(0, PI2),
        c: gcol,
        cs: rgbStr(gcol)
      });
    }

    S.airStars = [];
    for (i = 0; i < 160; i++) {
      S.airStars.push({
        x: Math.random(),
        y: Math.random(),
        r: rnd(0.55, 2.1),
        vy: rnd(0.008, 0.024),
        ph: rnd(0, PI2),
        c: pick([C.champagne, C.gold, C.crimson, C.royalViolet, C.white])
      });
    }
  };

  T.resize = function (env) {
    var W = env.W, H = env.H;
    var baseY = H * 0.76;
    var topY = H * 0.20;
    var th = baseY - topY;
    var halfW = Math.min(W * 0.41, th * 0.44);
    T.layout.tree = { cx: W * 0.5, baseY: baseY, topY: topY, halfW: halfW, h: th };
    var gs = Math.max(60, Math.min(98, Math.min(W, H) * 0.19));
    T.layout.gift = {
      x: W * 0.5,
      y: baseY + gs * 0.50,
      w: gs,
      h: gs * 0.88,
      hintX: W * 0.5,
      hintY: baseY + gs * 1.16
    };
  };

  function ringPos(L, rg, ang, dr, out) {
    var r = L.halfW * (rg.rx + dr);
    var ca = Math.cos(ang), sa = Math.sin(ang);
    out.x = L.cx + ca * r;
    out.y = L.baseY - rg.v * L.h + sa * r * rg.ry - ca * r * rg.tilt;
    out.z = sa;
  }

  function drawShootingStar(ctx, env, x0, y0, x1, y1, p, col) {
    if (p <= 0 || p >= 1) return;
    var e = 1 - Math.pow(1 - p, 2.1);
    var hx = x0 + (x1 - x0) * e, hy = y0 + (y1 - y0) * e;
    var dx = x1 - x0, dy = y1 - y0, len = Math.sqrt(dx * dx + dy * dy) || 1;
    var ux = dx / len, uy = dy / len;
    var tail = len * 0.75 * Math.sin(p * PI);
    var a = Math.sin(p * PI);

    var g = ctx.createLinearGradient(hx, hy, hx - ux * tail, hy - uy * tail);
    g.addColorStop(0, rgba(C.white, a));
    g.addColorStop(0.24, rgba(col, a * 0.92));
    g.addColorStop(1, rgba(col, 0));
    ctx.strokeStyle = g;
    ctx.lineCap = 'round';
    ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx - ux * tail, hy - uy * tail); ctx.stroke();
    env.glow(ctx, hx, hy, 24, col, a * 0.92);
    env.spark(ctx, hx, hy, 14, C.white, a * 0.98);
  }

  T.drawBackground = function (ctx, env) {
    var W = env.W, H = env.H, t = env.t, E = env.E, par = env.parallax, L = T.layout.tree, i;

    /* 皇家黑紫绯红宇宙背景（与 04 翡翠黑、05 冰川蓝彻底拉开差异！） */
    var sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#070210');
    sky.addColorStop(0.40, '#140826');
    sky.addColorStop(0.75, '#240f36');
    sky.addColorStop(0.92, '#32163e');
    sky.addColorStop(1, '#1b0b26');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    ctx.globalCompositeOperation = 'lighter';
    for (i = 0; i < S.nebula.length; i++) {
      var n = S.nebula[i];
      var nx = (n.x + Math.sin(t * 0.04 + n.ph) * 0.04) * W + par * W * 0.024;
      var ny = (n.y + Math.cos(t * 0.032 + n.ph) * 0.025) * H;
      env.haze(ctx, nx, ny, n.rx * W, n.ry * W, n.c, n.a);
    }

    for (i = 0; i < S.stars.length; i++) {
      var st = S.stars[i];
      var tw = 0.24 + 0.76 * (0.5 + 0.5 * Math.sin(t * st.sp + st.ph));
      env.glow(ctx, st.x * W + par * W * 0.009, st.y * H, st.r * 2.9, st.c, tw * 0.86);
    }

    if (t < 1.25) {
      for (i = 0; i < S.introMeteors.length; i++) {
        var m = S.introMeteors[i];
        var mp = (t - m.t0) / m.dur;
        if (mp > 0 && mp < 1) drawShootingStar(ctx, env, m.x0 * W, m.y0 * H, m.x1 * W, m.y1 * H, mp, m.c);
      }
    } else {
      for (i = 0; i < S.idleMeteors.length; i++) {
        var im = S.idleMeteors[i];
        var imp = ((t + im.off) % im.period) / 1.25;
        if (imp < 1) drawShootingStar(ctx, env, im.x0 * W, im.y0 * H, im.x1 * W, im.y1 * H, imp, C.gold);
      }
    }

    /* 底部 700 颗绯金银河星海旋涡 */
    var warmA = E.easeOutCubic(E.seg(t, 2.2, 3.5));
    if (warmA > 0) {
      var gcy = L.baseY + L.h * 0.13;
      env.haze(ctx, W * 0.5, gcy, W * 0.65, H * 0.14, C.royalViolet, 0.20 * warmA);
      env.haze(ctx, W * 0.5, gcy, W * 0.45, H * 0.10, C.imperial, 0.34 * warmA);
      for (i = 0; i < S.groundPts.length; i++) {
        var gp = S.groundPts[i];
        var ga = gp.arm * (PI2 / 3) + gp.u * PI2 * 1.6 - t * 0.18;
        var grx = L.halfW * (0.14 + gp.u * 1.48 + gp.j);
        var gx = L.cx + Math.cos(ga) * grx;
        var gy = gcy + Math.sin(ga) * grx * 0.22 + gp.jy;
        var gtw = 0.40 + 0.60 * Math.sin(t * 2.5 + gp.ph);
        if (gp.glow) env.glow(ctx, gx, gy, gp.sz * 2.9, gp.c, warmA * gtw * 0.88);
        else {
          ctx.globalAlpha = warmA * gtw * 0.82;
          ctx.fillStyle = gp.cs;
          ctx.fillRect(gx, gy, gp.sz, gp.sz);
        }
      }
      ctx.globalAlpha = 1;
    }
  };

  /* 绘制 4 道大倾角交错【土星式宽幅行星尘环】与垂直星尘雨（支持前后分层遮挡！） */
  function drawPlanetaryRings(ctx, env, L, side, t, E) {
    var wantFront = side > 0;
    var pt = { x: 0, y: 0, z: 0 };
    var fastBoost = 7.5 * E.easeOutCubic(E.seg(t, 0.05, 3.25));
    var i;

    /* 1. 行星环柔雾丝带与轨道金线 */
    for (i = 0; i < S.rings.length; i++) {
      var rg = S.rings[i];
      var rv = E.easeOutBack(E.seg(t, rg.t0, rg.t0 + 0.72));
      if (rv <= 0.01) continue;
      var sc = Math.min(1.04, rv);
      ctx.beginPath();
      var pen = false;
      for (var k = 0; k <= 64; k++) {
        var ang = (k / 64) * PI2;
        ringPos(L, rg, ang, 0, pt);
        pt.x = L.cx + (pt.x - L.cx) * sc;
        if ((pt.z >= 0) !== wantFront) { pen = false; continue; }
        if (!pen) { ctx.moveTo(pt.x, pt.y); pen = true; }
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = rgba(rg.c2, (wantFront ? 0.16 : 0.06) * Math.min(1, rv));
      ctx.lineWidth = wantFront ? 9.0 : 5.0;
      ctx.stroke();
      ctx.strokeStyle = rgba(rg.c1, (wantFront ? 0.48 : 0.18) * Math.min(1, rv));
      ctx.lineWidth = wantFront ? 2.0 : 1.1;
      ctx.stroke();

      /* 每道环上对称飞驰的 2 颗璀璨金色彗星头 */
      if (wantFront) {
        for (var cm = 0; cm < 2; cm++) {
          var cAng = t * rg.sp * 1.8 + fastBoost * (rg.sp > 0 ? 1 : -1) + i * 1.4 + cm * PI;
          ringPos(L, rg, cAng, 0, pt);
          if (pt.z > 0.05) {
            env.glow(ctx, pt.x, pt.y, 26, rg.c1, 0.95 * pt.z);
            env.spark(ctx, pt.x, pt.y, 16, C.white, 0.98 * pt.z);
          }
        }
      }
    }

    /* 2. 1400 颗宽带行星尘环粒子（真正如土星光环般璀璨宽厚！） */
    for (i = 0; i < S.ringPts.length; i++) {
      var rp = S.ringPts[i];
      var rg2 = S.rings[rp.ri];
      var rv2 = E.easeOutCubic(E.seg(t, rg2.t0, rg2.t0 + 0.72));
      if (rv2 <= 0.01) continue;
      var ang2 = rp.ang + t * rg2.sp + fastBoost * (rg2.sp > 0 ? 0.8 : -0.8);
      ringPos(L, rg2, ang2, rp.dr, pt);
      if ((pt.z >= 0) !== wantFront) continue;
      var rx = L.cx + (pt.x - L.cx) * rv2;
      var ry = pt.y + rp.dy;
      var dep = wantFront ? (0.45 + 0.55 * pt.z) : 0.25;
      var tw = 0.45 + 0.55 * Math.sin(t * 3.0 + rp.ph);
      var a = rv2 * dep * tw;
      if (rp.sp && wantFront) {
        env.spark(ctx, rx, ry, rp.sz * 3.8, C.white, a * 0.95);
      } else if (rp.glow) {
        env.glow(ctx, rx, ry, rp.sz * 3.0, rp.c, a * 0.90);
      } else {
        ctx.globalAlpha = a * 0.88;
        ctx.fillStyle = rp.cs;
        ctx.fillRect(rx, ry, rp.sz, rp.sz);
      }
    }
    ctx.globalAlpha = 1;

    /* 3. 160 道从土星行星环倾泻而下的垂直金沙雨 */
    var rainVis = E.easeOutCubic(E.seg(t, 0.82, 1.55));
    if (rainVis > 0.01) {
      var dt = env.dt;
      var introBoost = 1 + 0.85 * Math.sin(E.seg(t, 0.85, 2.7) * PI);
      for (i = 0; i < S.rain.length; i++) {
        var rn = S.rain[i], rg3 = S.rings[rn.ri];
        ringPos(L, rg3, rn.ang + t * rg3.sp * 0.6, 0, pt);
        if ((pt.z >= 0) !== wantFront) continue;
        rn.drop += rn.sp * (0.45 + 0.4 * (introBoost - 1)) * dt;
        if (rn.drop > 1) rn.drop -= 1;
        var maxFall = Math.min(L.h * 0.24, L.baseY - pt.y + 8);
        if (maxFall <= 4) continue;
        var yTop = pt.y + rn.drop * maxFall;
        var slen = Math.min(rn.len * introBoost, maxFall * (1 - rn.drop) + 8);
        var fade = Math.sin(rn.drop * PI) * rainVis * (wantFront ? 0.84 : 0.30);
        var grd = ctx.createLinearGradient(pt.x, yTop, pt.x, yTop + slen);
        grd.addColorStop(0, rgba(rn.c, 0));
        grd.addColorStop(0.65, rgba(rn.c, fade * 0.68));
        grd.addColorStop(1, rgba(C.white, fade * 0.95));
        ctx.strokeStyle = grd;
        ctx.lineWidth = rn.sz;
        ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(pt.x, yTop); ctx.lineTo(pt.x, yTop + slen); ctx.stroke();
      }
    }
  }

  T.drawTree = function (ctx, env) {
    var L = T.layout.tree, t = env.t, dt = env.dt, E = env.E, i, j;
    ctx.globalCompositeOperation = 'lighter';

    /* 1. 树后半圈 4 层土星行星尘环与星尘雨 */
    drawPlanetaryRings(ctx, env, L, -1, t, E);

    /* 树体内部柔和绯金核心体积辉光，使圣诞树锥形在土星环中更立体醒目 */
    var coreVis = E.easeOutCubic(E.seg(t, 0.90, 2.35));
    if (coreVis > 0.01) {
      env.haze(ctx, L.cx, L.baseY - L.h * 0.36, L.halfW * 0.72, L.h * 0.42, C.crimson, 0.16 * coreVis);
      env.haze(ctx, L.cx, L.baseY - L.h * 0.44, L.halfW * 0.42, L.h * 0.34, C.imperial, 0.14 * coreVis);
    }

    /* 2. 2400 颗绯金/玫瑰金/紫晶 3D 星塔圣诞树粒子 */
    var treeGrow = E.easeOutCubic(E.seg(t, 0.85, 2.55));
    var treeRot = t * 0.16;
    if (treeGrow > 0.005) {
      for (var hz = 0; hz < 10; hz++) {
        var hv = hz / 9;
        if (hv > treeGrow) break;
        var hr = L.halfW * (1 - hv * 0.92) * 0.72;
        env.haze(ctx, L.cx, L.baseY - hv * L.h, hr, L.h * 0.10, hz % 3 === 0 ? C.crimson : (hz % 3 === 1 ? C.royalViolet : C.imperial), 0.13 * Math.min(1, (treeGrow - hv) * 5));
      }

      var shimmerV = (t * 0.25) % 1.35;
      for (i = 0; i < S.microTree.length; i++) {
        var mt = S.microTree[i];
        var pV = E.easeOutCubic(E.clamp((treeGrow - mt.v * 0.82) / 0.18, 0, 1));
        if (pV <= 0.01) continue;
        var ang = mt.ang + treeRot;
        var z = Math.sin(ang);
        var rad = mt.r * L.halfW * (0.45 + 0.55 * pV);
        var px = L.cx + Math.cos(ang) * rad;
        var py = L.baseY - mt.v * L.h + z * rad * 0.18;
        var dep = 0.28 + 0.72 * (z + 1) * 0.5;
        var tw = 0.40 + 0.60 * Math.sin(t * mt.tw + mt.ph);
        var wB = Math.max(0, 1 - Math.abs(mt.v - shimmerV) * 7.0) * 0.42;
        ctx.globalAlpha = Math.min(1, pV * dep * (tw + wB) * 0.95);
        ctx.fillStyle = mt.cs;
        var sM = mt.sz * (0.65 + dep * 0.55 + wB * 0.45);
        ctx.fillRect(px - sM * 0.5, py - sM * 0.5, sM, sM);
      }
      ctx.globalAlpha = 1;

      for (i = 0; i < S.glowTree.length; i++) {
        var gt = S.glowTree[i];
        var pV2 = E.easeOutCubic(E.clamp((treeGrow - gt.v * 0.82) / 0.18, 0, 1));
        if (pV2 <= 0.01) continue;
        var ang2 = gt.ang + treeRot;
        var z2 = Math.sin(ang2);
        var rad2 = gt.r * L.halfW * (0.45 + 0.55 * pV2);
        var px2 = L.cx + Math.cos(ang2) * rad2;
        var py2 = L.baseY - gt.v * L.h + z2 * rad2 * 0.18;
        var dep2 = 0.28 + 0.72 * (z2 + 1) * 0.5;
        var tw2 = 0.38 + 0.62 * Math.pow(0.5 + 0.5 * Math.sin(t * gt.tw + gt.ph), 2);
        var a2 = pV2 * dep2 * tw2;
        if (gt.soft) env.soft(ctx, px2, py2, gt.sz * 5.2 * dep2, gt.c, a2 * 0.38);
        else if (gt.sp && z2 > 0.1) env.spark(ctx, px2, py2, gt.sz * 4.4, C.champagne, a2 * 0.96);
        else env.glow(ctx, px2, py2, gt.sz * 3.3 * (0.72 + dep2 * 0.48), gt.c, a2 * 0.94);
      }
    }

    /* 3. 树内 4 组微缩金色星座连线 */
    var constProg = E.seg(t, 1.15, 2.55);
    if (constProg > 0) {
      for (i = 0; i < S.constellations.length; i++) {
        var cs = S.constellations[i];
        var cp = E.clamp((constProg * 1.25 - i * 0.22) / 0.45, 0, 1);
        if (cp <= 0) continue;
        ctx.strokeStyle = rgba(C.champagne, 0.68 * cp);
        ctx.lineWidth = 1.05;
        ctx.setLineDash([2.5, 2.4]);
        for (j = 0; j < cs.edges.length; j++) {
          var p0 = cs.pts[cs.edges[j][0]], p1 = cs.pts[cs.edges[j][1]];
          var ep = E.easeInOutQuart(E.clamp((cp * 1.2 - j * 0.15) / 0.4, 0, 1));
          if (ep <= 0) continue;
          var x0 = L.cx + p0.u * L.halfW, y0 = L.baseY - p0.v * L.h;
          var x1 = L.cx + p1.u * L.halfW, y1 = L.baseY - p1.v * L.h;
          ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + (x1 - x0) * ep, y0 + (y1 - y0) * ep); ctx.stroke();
        }
        ctx.setLineDash([]);
        for (j = 0; j < cs.pts.length; j++) {
          var cpt = cs.pts[j];
          var np = E.easeOutCubic(E.clamp((cp * 1.2 - j * 0.14) / 0.3, 0, 1));
          if (np <= 0) continue;
          var nx = L.cx + cpt.u * L.halfW, ny = L.baseY - cpt.v * L.h;
          var twc = 0.72 + 0.28 * Math.sin(t * 2.8 + i * 2 + j);
          env.glow(ctx, nx, ny, 11, C.gold, np * twc * 0.86);
          env.spark(ctx, nx, ny, 10, C.white, np * twc * 0.96);
        }
      }
    }

    /* 4. 树前半圈 4 层土星行星尘环与星尘雨 */
    drawPlanetaryRings(ctx, env, L, 1, t, E);

    /* 5. 树顶烈日鎏金八芒星 + 弧形金色花火流线 */
    var starOn = E.seg(t, 2.52, 2.76);
    if (starOn > 0) {
      var sx = L.cx, sy = L.topY - L.h * 0.036;
      var sr = Math.max(20, Math.min(36, L.halfW * 0.23));
      var starPop = E.easeOutBack(E.seg(t, 2.54, 3.12));
      var pulse = 0.92 + 0.08 * Math.sin(t * 2.2);

      if (!S.starBurstDone && t >= 2.55) {
        S.starBurstDone = true;
        for (i = 0; i < 160; i++) {
          var ba = rnd(0, PI2), bv = rnd(30, 210);
          S.fx.push({ x: sx, y: sy, vx: Math.cos(ba) * bv, vy: Math.sin(ba) * bv * 0.85, life: 0, max: rnd(1.5, 2.9), r: rnd(0.7, 1.9), c: pick(PAL), g: 15, sp: i % 3 === 0 });
        }
      }

      env.glow(ctx, sx, sy, sr * 6.0 * pulse, C.imperial, 0.52 * starOn);
      env.glow(ctx, sx, sy, sr * 3.8 * pulse, C.crimson, 0.26 * starOn);
      env.glow(ctx, sx, sy, sr * 2.8 * pulse, C.gold, 0.76 * starOn);

      var arcs = [
        { cpx: -2.4, cpy: 0.7, ex: -3.4, ey: 2.4 },
        { cpx: 1.9, cpy: -0.9, ex: 3.3, ey: -1.8 },
        { cpx: -1.6, cpy: -0.9, ex: -2.8, ey: -1.4 },
        { cpx: 2.0, cpy: 1.0, ex: 2.9, ey: 2.2 }
      ];
      ctx.lineCap = 'round';
      for (i = 0; i < arcs.length; i++) {
        var ar = arcs[i];
        var ag = ctx.createLinearGradient(sx, sy, sx + sr * ar.ex, sy + sr * ar.ey);
        ag.addColorStop(0, rgba(C.champagne, 0.80 * starOn));
        ag.addColorStop(0.55, rgba(C.gold, 0.48 * starOn));
        ag.addColorStop(1, rgba(C.crimson, 0));
        ctx.strokeStyle = ag;
        ctx.lineWidth = i < 2 ? 2.2 : 1.4;
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx + sr * ar.cpx, sy + sr * ar.cpy, sx + sr * ar.ex, sy + sr * ar.ey); ctx.stroke();
      }

      var rayBoost = 1 + 1.4 * (1 - E.easeOutCubic(E.seg(t, 2.55, 3.30)));
      for (i = 0; i < 24; i++) {
        var ra = i * PI / 12 + t * 0.025;
        var isCross = i % 6 === 0, isDiag = i % 3 === 0;
        var rl = sr * (isCross ? 4.0 : (isDiag ? 2.3 : 1.2)) * rayBoost * pulse;
        var tx = sx + Math.cos(ra) * rl, ty = sy + Math.sin(ra) * rl;
        var rg2 = ctx.createLinearGradient(sx, sy, tx, ty);
        rg2.addColorStop(0, rgba(C.champagne, (isDiag ? 0.92 : 0.46) * starOn));
        rg2.addColorStop(1, rgba(C.crimson, 0));
        ctx.fillStyle = rg2;
        var rw2 = sr * (isDiag ? 0.095 : 0.036);
        ctx.beginPath();
        ctx.moveTo(sx - Math.sin(ra) * rw2, sy + Math.cos(ra) * rw2);
        ctx.lineTo(tx, ty);
        ctx.lineTo(sx + Math.sin(ra) * rw2, sy - Math.cos(ra) * rw2);
        ctx.closePath();
        ctx.fill();
      }

      ctx.save();
      ctx.translate(sx, sy);
      var sc = Math.max(0.01, starPop);
      ctx.scale(sc, sc);
      ctx.beginPath();
      for (i = 0; i < 16; i++) {
        var sa = -PI * 0.5 + i * PI / 8;
        var rr = i % 2 ? sr * 0.22 : ((i / 2) % 2 ? sr * 0.68 : sr * 1.14);
        if (i === 0) ctx.moveTo(Math.cos(sa) * rr, Math.sin(sa) * rr);
        else ctx.lineTo(Math.cos(sa) * rr, Math.sin(sa) * rr);
      }
      ctx.closePath();
      ctx.fillStyle = '#fff9e6'; ctx.fill();
      ctx.restore();
    }

    for (i = S.fx.length - 1; i >= 0; i--) {
      var p = S.fx[i];
      p.life += dt;
      if (p.life >= p.max) { S.fx[i] = S.fx[S.fx.length - 1]; S.fx.pop(); continue; }
      var dr2 = Math.exp(-dt * 1.8);
      p.vx *= dr2; p.vy = p.vy * dr2 + (p.g || 0) * dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
      var pa = Math.min(1, p.life * 7) * (1 - p.life / p.max);
      if (p.sp) env.spark(ctx, p.x, p.y, p.r * 5.2, p.c, pa);
      else env.glow(ctx, p.x, p.y, p.r * 3.0, p.c, pa * 0.90);
    }
  };

  T.drawForeground = function (ctx, env) {
    var W = env.W, H = env.H, t = env.t, dt = env.dt, par = env.parallax, i;
    ctx.globalCompositeOperation = 'lighter';
    for (i = 0; i < S.airStars.length; i++) {
      var s = S.airStars[i];
      s.y += s.vy * dt;
      if (s.y > 1.04) { s.y = -0.04; s.x = Math.random(); }
      var sx = s.x * W + Math.sin(t * 0.9 + s.ph) * 10 + par * W * 0.03 * s.r;
      env.glow(ctx, sx, s.y * H, s.r * 2.7, s.c, 0.56 * (0.6 + 0.4 * Math.sin(t * 2.1 + s.ph)));
    }
    for (i = 0; i < S.bokehF.length; i++) {
      var b = S.bokehF[i];
      env.soft(ctx, b.x * W + par * W * 0.065, b.y * H + Math.cos(t * 0.09 + b.ph) * H * 0.015, b.r * W, b.c, b.a);
    }
  };

  T.drawGift = function (ctx, env) {
    var G = T.layout.gift, t = env.t, E = env.E;
    var a = E.easeOutCubic(E.seg(t, 3.22, 3.76));
    if (a <= 0) return;
    var breath = 0.5 + 0.5 * Math.sin(t * 2.2);

    ctx.save();
    ctx.translate(0, (1 - a) * 10);
    env.isoGift(ctx, {
      x: G.x, y: G.y, w: G.w, h: G.h, alpha: a, lid: env.giftLid, breath: breath, crystal: true,
      glowCol: C.imperial, coreCol: C.champagne,
      bowCol: 'rgba(255,212,134,0.84)', bowCol2: 'rgba(255,248,224,0.96)',
      leftTop: 'rgba(255,232,196,0.38)', rightTop: 'rgba(246,196,188,0.30)',
      lidTop: 'rgba(255,242,216,0.48)', edgeCol: 'rgba(255,228,172,0.95)'
    });
    ctx.restore();
  };

  T.drawOrnament = function (ctx, x, y, s, i, env, vis) {
    var t = env.t, k = i % 3, tw = 0.76 + 0.24 * Math.sin(t * 2.3 + i * 1.4);
    ctx.globalCompositeOperation = 'lighter';
    if (k === 0) {
      env.glow(ctx, x, y, s * 3.6, C.gold, 0.65 * vis * tw);
      env.spark(ctx, x, y, s * 3.0, C.champagne, vis * tw);
    } else if (k === 1) {
      env.glow(ctx, x, y, s * 3.6, C.crimson, 0.65 * vis * tw);
      env.spark(ctx, x, y, s * 3.0, C.white, vis * tw);
    } else {
      env.glow(ctx, x, y, s * 3.6, C.royalViolet, 0.62 * vis * tw);
      var mg = ctx.createLinearGradient(x - s, y - s, x + s, y + s);
      mg.addColorStop(0, 'rgba(255,250,232,0.96)');
      mg.addColorStop(1, 'rgba(255,180,108,0.80)');
      ctx.globalAlpha = vis; ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(x, y, s * 1.04, -PI * 0.5, PI * 0.5, true);
      ctx.ellipse(x, y, s * 0.44, s * 1.04, 0, PI * 0.5, PI * 1.5, false);
      ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
    }
  };

  return T;
};
