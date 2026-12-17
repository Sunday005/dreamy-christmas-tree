/* themes/theme04_aurora.js
 * 04 极光星尘树 —— 「赛博极光·翡翠酸绿与电光洋红极光瀑」（入场 3.8s · 4300+ 实时 3D 粒子）
 * 风格辨识度：北极翡翠酸绿(#32ff9e) + 电光天青(#00eeff) + 紫外幻紫(#a64dff) + 霓虹洋红(#ff3498) + 暖金点缀；
 *             背景自带起伏竖向北极光帷幕；树身由高密度双螺旋极光粒子瀑与垂坠极光光帘构成，底部冰面星环涟漪倒映光影。
 * 自包含工厂函数：不依赖任何外部闭包
 */
window.XmasStudio = window.XmasStudio || {};
window.XmasStudio.createTheme04 = function () {
  'use strict';
  var PI = Math.PI, PI2 = PI * 2;
  var C = {
    lime: [56, 255, 162],
    emerald: [22, 232, 168],
    cyan: [0, 236, 255],
    uv: [168, 86, 255],
    magenta: [255, 58, 158],
    gold: [255, 224, 126],
    white: [255, 255, 255]
  };
  var PAL = [C.lime, C.emerald, C.cyan, C.uv, C.magenta, C.gold];

  var T = {
    id: 'theme04',
    name: '\u6781\u5149\u661f\u5c18\u6811',
    introDuration: 3.8,
    style: 'light',
    ui: {
      bg: '#020b10',
      accent: '#38ffa2',
      accent2: '#ff48a6',
      ink: '#1a2c38',
      pulse: [92, 255, 206],
      hint: 'rgba(226,255,244,0.92)',
      hintShadow: 'rgba(4,20,26,0.88)'
    },
    ringStyle: {
      color: 'rgba(232,255,246,',
      glow: 'rgba(48,255,182,0.96)'
    },
    burstColors: [C.lime, C.cyan, C.magenta, C.uv, C.gold, C.white],
    ornamentSlots: [
      { u: -0.46, v: 0.18 }, { u: 0.48, v: 0.28 }, { u: -0.38, v: 0.42 },
      { u: 0.34, v: 0.56 }, { u: -0.24, v: 0.69 }, { u: 0.16, v: 0.80 }
    ],
    layout: {}
  };

  var S = {};
  var NPT = 88;
  var PX = new Float32Array(NPT + 2), PY = new Float32Array(NPT + 2), PZ = new Float32Array(NPT + 2);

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
    S.flags = {};

    /* 1. 极夜星辰与北极光竖向光幕参数 */
    S.stars = [];
    for (i = 0; i < 180; i++) {
      S.stars.push({
        x: Math.random(),
        y: Math.random() * 0.72,
        r: rnd(0.4, 1.45),
        sp: rnd(0.8, 2.8),
        ph: rnd(0, PI2),
        c: pick([C.white, C.cyan, C.lime, C.magenta])
      });
    }
    S.curtains = [
      { x: 0.18, y: 0.26, w: 0.28, h: 0.34, c: C.lime, ph: 0.4 },
      { x: 0.44, y: 0.20, w: 0.32, h: 0.38, c: C.cyan, ph: 1.7 },
      { x: 0.72, y: 0.24, w: 0.30, h: 0.36, c: C.magenta, ph: 3.1 },
      { x: 0.86, y: 0.32, w: 0.26, h: 0.32, c: C.uv, ph: 4.5 }
    ];
    S.bokehF = [
      { x: 0.08, y: 0.90, r: 0.082, c: C.lime, a: 0.22, ph: 0.5 },
      { x: 0.92, y: 0.88, r: 0.078, c: C.magenta, a: 0.22, ph: 1.8 },
      { x: 0.05, y: 0.52, r: 0.068, c: C.cyan, a: 0.17, ph: 3.1 },
      { x: 0.94, y: 0.46, r: 0.070, c: C.uv, a: 0.17, ph: 4.4 },
      { x: 0.16, y: 0.26, r: 0.056, c: C.emerald, a: 0.14, ph: 0.9 },
      { x: 0.84, y: 0.28, r: 0.058, c: C.magenta, a: 0.15, ph: 2.6 },
      { x: 0.22, y: 0.78, r: 0.052, c: C.gold, a: 0.16, ph: 3.8 },
      { x: 0.78, y: 0.74, r: 0.055, c: C.cyan, a: 0.15, ph: 5.1 }
    ];

    /* 2. 4 条高能极光螺旋骨架构成双螺旋龙卷 */
    S.ribbons = [
      { c: C.lime, c2: C.cyan, ph: 0.0, turns: 2.45, rb: 1.08, fromImpact: true },
      { c: C.magenta, c2: C.uv, ph: 1.57, turns: 2.35, rb: 1.02, fromImpact: false },
      { c: C.cyan, c2: C.emerald, ph: 3.14, turns: 2.50, rb: 1.06, fromImpact: true },
      { c: C.gold, c2: C.magenta, ph: 4.71, turns: 2.25, rb: 0.96, fromImpact: false }
    ];

    /* 3. 微钻星沙层：5200 颗超精细极光微粒（预缓存颜色字符串，零 GC 极速渲染！） */
    S.microPts = [];
    for (i = 0; i < 5200; i++) {
      var s = 1 - Math.pow(Math.random(), 0.70);
      var arm = i % 4;
      var rib = S.ribbons[arm];
      var tight = Math.random() < 0.56;
      var spread = tight ? (Math.random() + Math.random() - 1) * 0.28 : (Math.random() + Math.random() - 1) * 1.25;
      var rMul = tight ? (rib.rb + (Math.random() - 0.5) * 0.20) : (0.14 + Math.pow(Math.random(), 0.48) * 0.98);
      var col = Math.random() < 0.18 ? C.white : (Math.random() < 0.54 ? rib.c : rib.c2);
      S.microPts.push({
        s: s,
        ang: rib.ph + s * rib.turns * PI2 + spread,
        rMul: rMul,
        dy: (Math.random() + Math.random() - 1) * 14,
        sz: rnd(0.85, 2.2),
        ph: rnd(0, PI2),
        tw: rnd(1.5, 5.0),
        c: col,
        cs: rgbStr(col),
        vUp: rnd(0.006, 0.024),
        fromImp: rib.fromImpact && tight
      });
    }

    /* 4. 光学辉光层：1500 颗带径向柔晕的立体极光光珠 + 垂坠竖向极光幕粒子 + 梦幻散景光球 */
    S.glowPts = [];
    for (i = 0; i < 1500; i++) {
      var s2 = 1 - Math.pow(Math.random(), 0.72);
      var arm2 = i % 4;
      var rib2 = S.ribbons[arm2];
      var rMul2 = (0.26 + Math.pow(Math.random(), 0.42) * 0.84) * rib2.rb;
      var rc = Math.random();
      var col2 = rc < 0.30 ? C.lime : (rc < 0.54 ? C.cyan : (rc < 0.74 ? C.magenta : (rc < 0.88 ? C.uv : C.gold)));
      var kind = Math.random();
      S.glowPts.push({
        s: s2,
        ang: rib2.ph + s2 * rib2.turns * PI2 + (Math.random() + Math.random() - 1) * 0.55,
        rMul: rMul2,
        dy: (Math.random() + Math.random() - 1) * 12,
        sz: kind < 0.12 ? rnd(2.2, 3.8) : rnd(1.0, 2.3),
        sp: kind < 0.09,
        soft: kind > 0.78,
        curtain: kind > 0.65 && kind <= 0.78,
        ph: rnd(0, PI2),
        tw: rnd(1.2, 4.0),
        c: col2
      });
    }

    /* 5. 地面极地冰面能量涟漪星池：1300 颗（酸绿/电青/洋红/暖金同心旋转波纹） */
    S.groundPts = [];
    for (i = 0; i < 1300; i++) {
      var ring = i % 5;
      var u = (ring + 0.22 + Math.random() * 0.70) / 5.2;
      var gc = ring === 0 ? C.gold : (ring === 1 ? C.lime : (ring === 2 ? C.cyan : (ring === 3 ? C.magenta : C.uv)));
      S.groundPts.push({
        u: u,
        ang: rnd(0, PI2),
        sp: (ring % 2 === 0 ? 1 : -1) * rnd(0.12, 0.30),
        sz: rnd(0.85, 2.2),
        glow: i % 4 === 0,
        ph: rnd(0, PI2),
        c: gc,
        cs: rgbStr(gc)
      });
    }

    S.snow = [];
    for (i = 0; i < 160; i++) {
      S.snow.push({
        x: Math.random(),
        y: Math.random(),
        r: rnd(0.6, 2.2),
        vy: rnd(0.010, 0.032),
        sw: rnd(0.5, 1.6),
        ph: rnd(0, PI2),
        c: pick([C.lime, C.cyan, C.magenta, C.gold, C.white])
      });
    }
  };

  T.resize = function (env) {
    var W = env.W, H = env.H;
    var baseY = H * 0.77;
    var topY = H * 0.195;
    var h = baseY - topY;
    var halfW = Math.min(W * 0.44, h * 0.46);
    T.layout.tree = { cx: W * 0.5, baseY: baseY, topY: topY, halfW: halfW, h: h };
    var gs = Math.max(60, Math.min(96, Math.min(W, H) * 0.185));
    T.layout.gift = {
      x: W * 0.65,
      y: baseY + gs * 0.30,
      w: gs,
      h: gs * 0.88,
      hintX: W * 0.5,
      hintY: baseY + gs * 1.12
    };
  };

  function helixPoint(L, s, ang, rb, fromImpact, impX, impY, out) {
    var r = L.halfW * Math.pow(1 - s, 0.94) * rb + L.halfW * 0.014;
    var z = Math.sin(ang);
    var hx = L.cx + Math.cos(ang) * r;
    var hy = L.baseY - s * L.h + z * r * 0.21;
    if (fromImpact && s < 0.24) {
      var k = 1 - s / 0.24;
      k = k * k;
      hx = hx * (1 - k) + impX * k;
      hy = hy * (1 - k) + impY * k;
    }
    out.x = hx; out.y = hy; out.z = z;
  }

  function rotAt(t, E) { return t * 0.30 + 9.2 * E.easeOutCubic(E.seg(t, 0.78, 3.35)); }

  function ray(ctx, x, y, ang, len, w, col, a) {
    var ca = Math.cos(ang), sa = Math.sin(ang), tx = x + ca * len, ty = y + sa * len;
    var g = ctx.createLinearGradient(x, y, tx, ty);
    g.addColorStop(0, rgba(col, a));
    g.addColorStop(1, rgba(col, 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x - sa * w, y + ca * w);
    ctx.lineTo(tx, ty);
    ctx.lineTo(x + sa * w, y - ca * w);
    ctx.closePath();
    ctx.fill();
  }

  T.drawBackground = function (ctx, env) {
    var W = env.W, H = env.H, t = env.t, E = env.E, par = env.parallax, L = T.layout.tree, i;

    /* 深极地翡翠黑夜空（与 05 冰蓝、06 紫红彻底区分！） */
    var bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#01090e');
    bg.addColorStop(0.38, '#041922');
    bg.addColorStop(0.72, '#092434');
    bg.addColorStop(0.88, '#10283c');
    bg.addColorStop(1, '#081524');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    ctx.globalCompositeOperation = 'lighter';
    /* 高空起伏荡漾的北极光竖向光幕（全方向径向羽化，零生硬椭圆边缘） */
    for (i = 0; i < S.curtains.length; i++) {
      var ct = S.curtains[i];
      var cx = (ct.x + Math.sin(t * 0.25 + ct.ph) * 0.05) * W + par * W * 0.025;
      var cy = ct.y * H + Math.cos(t * 0.2 + ct.ph) * 14;
      var rx = ct.w * W * 0.65;
      var ry = ct.h * H * 0.68;
      var pulseA = 0.22 + 0.06 * Math.sin(t * 1.1 + ct.ph);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(Math.sin(t * 0.28 + ct.ph) * 0.14);
      ctx.scale(1, ry / rx);
      var cg = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
      cg.addColorStop(0, rgba(ct.c, pulseA));
      cg.addColorStop(0.45, rgba(ct.c, pulseA * 0.55));
      cg.addColorStop(0.8, rgba(ct.c, pulseA * 0.16));
      cg.addColorStop(1, rgba(ct.c, 0));
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, PI2);
      ctx.fill();
      ctx.restore();
    }

    for (i = 0; i < S.stars.length; i++) {
      var s = S.stars[i];
      var a = 0.22 + 0.78 * (0.5 + 0.5 * Math.sin(t * s.sp + s.ph));
      env.glow(ctx, s.x * W + par * W * 0.01, s.y * H, s.r * 2.8, s.c, a * 0.82);
    }

    /* 底部极地冰面能量涟漪星池（750 颗酸绿/电青/洋红/暖金粒子） */
    var vxVis = E.easeOutCubic(E.seg(t, 0.78, 1.95));
    if (vxVis > 0) {
      var gcy = L.baseY + L.h * 0.085;
      env.haze(ctx, L.cx, gcy, L.halfW * 1.75, L.halfW * 0.36, C.emerald, 0.22 * vxVis);
      env.haze(ctx, L.cx + L.halfW * 0.3, gcy + 10, L.halfW * 1.25, L.halfW * 0.26, C.magenta, 0.14 * vxVis);

      for (i = 0; i < S.groundPts.length; i++) {
        var gp = S.groundPts[i];
        var ga = gp.ang + t * gp.sp;
        var grx = L.halfW * (0.14 + gp.u * 1.48) * (0.25 + 0.75 * vxVis);
        var gx = L.cx + Math.cos(ga) * grx;
        var gy = gcy + Math.sin(ga) * grx * 0.21;
        var gtw = 0.40 + 0.60 * Math.sin(t * 2.8 + gp.ph);
        if (gp.glow) {
          env.glow(ctx, gx, gy, gp.sz * 3.0, gp.c, vxVis * gtw * 0.88);
        } else {
          ctx.globalAlpha = vxVis * gtw * 0.82;
          ctx.fillStyle = gp.cs;
          ctx.fillRect(gx, gy, gp.sz, gp.sz);
        }
      }
      ctx.globalAlpha = 1;

      /* 左下暖金-酸绿流星触地星泉 */
      var impX = L.cx - L.halfW * 0.36, impY = gcy - L.halfW * 0.04;
      var pImp = 0.90 + 0.10 * Math.sin(t * 2.6);
      env.haze(ctx, impX, impY, L.halfW * 0.56 * pImp, L.halfW * 0.20 * pImp, C.lime, 0.42 * vxVis);
      env.glow(ctx, impX, impY, L.halfW * 0.28 * pImp, C.gold, 0.88 * vxVis);
      env.glow(ctx, impX, impY, L.halfW * 0.10, C.white, 0.98 * vxVis);
    }
  };

  function drawIntroMeteor(ctx, env, L) {
    var t = env.t, E = env.E, i;
    var impX = L.cx - L.halfW * 0.36, impY = L.baseY + L.h * 0.065;
    if (t < 0.82) {
      var p = E.seg(t, 0, 0.78);
      var e = 1 - E.easeOutCubic(1 - p);
      var sx = env.W * 0.98, sy = env.H * 0.04;
      var x = sx + (impX - sx) * e, y = sy + (impY - sy) * e;
      var dx = impX - sx, dy = impY - sy, len = Math.sqrt(dx * dx + dy * dy) || 1;
      var ux = dx / len, uy = dy / len;
      var tl = len * (0.14 + 0.34 * e);
      var fade = p < 1 ? Math.min(1, p * 8 + 0.2) : 0;
      if (fade > 0) {
        var g = ctx.createLinearGradient(x, y, x - ux * tl, y - uy * tl);
        g.addColorStop(0, rgba(C.white, fade));
        g.addColorStop(0.25, rgba(C.lime, 0.90 * fade));
        g.addColorStop(0.65, rgba(C.magenta, 0.52 * fade));
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.strokeStyle = g;
        ctx.lineCap = 'round';
        ctx.lineWidth = 3.4;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - ux * tl, y - uy * tl); ctx.stroke();
        env.glow(ctx, x, y, 36, C.lime, 0.95 * fade);
        env.glow(ctx, x, y, 14, C.white, fade);
      }
    }
    if (t >= 0.78 && !S.flags.impact) {
      S.flags.impact = true;
      for (i = 0; i < 160; i++) {
        var a = rnd(0, PI2), sp = rnd(45, 250);
        S.fx.push({ x: impX, y: impY, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * 0.30 - rnd(20, 115), life: 0, max: rnd(0.8, 1.9), r: rnd(0.8, 2.0), c: pick(PAL), g: 34, sp: i % 4 === 0 });
      }
    }
  }

  T.drawTree = function (ctx, env) {
    var L = T.layout.tree, t = env.t, dt = env.dt, E = env.E, i, k;
    var rot = rotAt(t, E);
    ctx.globalCompositeOperation = 'lighter';
    drawIntroMeteor(ctx, env, L);

    var maxHead = E.easeInOutQuart(E.seg(t, 0.78, 2.52));
    if (maxHead > 0.002) {
      var rg = 0.25 + 0.75 * E.easeOutCubic(E.seg(t, 0.78, 2.08));
      var impX = L.cx - L.halfW * 0.36, impY = L.baseY + L.h * 0.065;
      var idle = t > T.introDuration;
      var pt = { x: 0, y: 0, z: 0 };

      /* 1. 4 道极光双螺旋柔雾丝绸底衬（翡翠酸绿 + 霓虹洋红 + 电光天青） */
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (i = 0; i < S.ribbons.length; i++) {
        var R = S.ribbons[i];
        var head = E.easeInOutQuart(E.seg(t, 0.78 + i * 0.05, 2.40 + i * 0.04));
        if (head <= 0.005) continue;
        var n = Math.max(10, Math.ceil(NPT * head));
        for (k = 0; k <= n; k++) {
          var s = head * k / n;
          var ang = R.ph + rot * (R.fromImpact ? 0.36 : 0.62) + s * R.turns * PI2;
          helixPoint(L, s, ang, R.rb * rg, R.fromImpact, impX, impY, pt);
          PX[k] = pt.x; PY[k] = pt.y; PZ[k] = pt.z;
        }
        for (k = 0; k <= n; k += 3) {
          var da0 = 0.24 + 0.76 * (PZ[k] + 1) * 0.5;
          var radH = L.halfW * 0.22 * (1 - (k / n) * head * 0.65) + 12;
          env.haze(ctx, PX[k], PY[k], radH, radH * 0.75, k % 6 === 0 ? R.c2 : R.c, da0 * 0.14);
        }
        ctx.beginPath();
        var pen = false;
        for (k = 0; k <= n; k++) {
          if (PZ[k] < 0) { pen = false; continue; }
          if (!pen) { ctx.moveTo(PX[k], PY[k]); pen = true; }
          else ctx.lineTo(PX[k], PY[k]);
        }
        ctx.strokeStyle = rgba(R.c, 0.18);
        ctx.lineWidth = 7.5;
        ctx.stroke();
        ctx.strokeStyle = rgba(R.c, 0.44);
        ctx.lineWidth = 2.0;
        ctx.stroke();

        if (head < 1) {
          env.glow(ctx, PX[n], PY[n], 32, R.c, 0.96);
          env.spark(ctx, PX[n], PY[n], 20, C.white, 1);
        }
      }

      /* 树内柔和梦幻呼吸光核 + 周期上涌的极光流光波浪 */
      var waveS = (t * 0.28) % 1.3;
      env.haze(ctx, L.cx, L.baseY - L.h * 0.36, L.halfW * 0.82 * rg, L.h * 0.44, C.emerald, 0.16 * maxHead);
      env.haze(ctx, L.cx, L.baseY - L.h * 0.56, L.halfW * 0.56 * rg, L.h * 0.32, C.magenta, 0.14 * maxHead);

      /* 2. 5200 颗超密微钻极光粒子（预缓存颜色 + 流光波浪脉冲，梦幻丝绒星海质感！） */
      for (i = 0; i < S.microPts.length; i++) {
        var mp = S.microPts[i];
        if (idle) { mp.s += mp.vUp * dt; if (mp.s > 0.99) mp.s = 0.01; }
        var vis = E.clamp((maxHead - mp.s) / 0.06, 0, 1);
        if (vis <= 0) continue;
        helixPoint(L, mp.s, mp.ang + rot * 0.48, mp.rMul * rg, mp.fromImp, impX, impY, pt);
        var dep = 0.26 + 0.74 * (pt.z + 1) * 0.5;
        var wBoost = Math.max(0, 1 - Math.abs(mp.s - waveS) * 7.5) * 0.45;
        var tw = 0.38 + 0.62 * Math.sin(t * mp.tw + mp.ph);
        ctx.globalAlpha = Math.min(1, vis * dep * (tw + wBoost) * 0.94);
        ctx.fillStyle = mp.cs;
        var szM = mp.sz * (0.65 + dep * 0.55 + wBoost * 0.5);
        ctx.fillRect(pt.x - szM * 0.5, pt.y + mp.dy - szM * 0.5, szM, szM);
      }
      ctx.globalAlpha = 1;

      /* 3. 950 颗立体光学极光光珠 + 竖向极光垂帘光线（打造强烈层次感！） */
      for (i = 0; i < S.glowPts.length; i++) {
        var gp = S.glowPts[i];
        var v2 = E.clamp((maxHead - gp.s) / 0.07, 0, 1);
        if (v2 <= 0) continue;
        helixPoint(L, gp.s, gp.ang + rot * 0.44, gp.rMul * rg, false, 0, 0, pt);
        var dep2 = 0.25 + 0.75 * (pt.z + 1) * 0.5;
        var tw2 = 0.38 + 0.62 * Math.pow(0.5 + 0.5 * Math.sin(t * gp.tw + gp.ph), 2);
        var a2 = v2 * dep2 * tw2;
        var py2 = pt.y + gp.dy;

        if (gp.curtain && pt.z > -0.1) {
          /* 标志性极光竖向垂坠光帘细丝 */
          var clen = (14 + gp.sz * 10) * (1 - gp.s * 0.5);
          var cg = ctx.createLinearGradient(pt.x, py2 - clen, pt.x, py2 + 4);
          cg.addColorStop(0, rgba(gp.c, 0));
          cg.addColorStop(0.7, rgba(gp.c, a2 * 0.52));
          cg.addColorStop(1, rgba(C.white, a2 * 0.78));
          ctx.strokeStyle = cg;
          ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(pt.x, py2 - clen); ctx.lineTo(pt.x, py2 + 4); ctx.stroke();
        } else if (gp.soft) {
          env.soft(ctx, pt.x, py2, gp.sz * 5.8 * dep2, gp.c, a2 * 0.36);
        } else if (gp.sp && pt.z > 0.15) {
          env.spark(ctx, pt.x, py2, gp.sz * 4.5, C.white, a2 * 0.96);
        } else {
          env.glow(ctx, pt.x, py2, gp.sz * 3.4 * (0.7 + dep2 * 0.5), gp.c, a2 * 0.95);
        }
      }
    }

    /* 4. 树顶极光虹彩八芒星（翡翠青 + 洋红 + 暖金三色棱镜星芒） */
    var starOn = E.seg(t, 2.50, 2.75);
    if (starOn > 0) {
      var sx = L.cx, sy = L.topY - L.h * 0.036;
      var R = Math.max(20, Math.min(38, L.halfW * 0.24));
      var sp = E.easeOutBack(E.seg(t, 2.52, 3.14));
      var pulse = 0.92 + 0.08 * Math.sin(t * 2.2);

      if (!S.flags.star && t >= 2.54) {
        S.flags.star = true;
        for (i = 0; i < 180; i++) {
          var a = rnd(0, PI2), v = rnd(32, 210);
          S.fx.push({ x: sx, y: sy, vx: Math.cos(a) * v, vy: Math.sin(a) * v * 0.85 - 8, life: 0, max: rnd(1.8, 3.6), r: rnd(0.7, 1.9), c: pick(PAL), g: 16, drag: 1.4, sp: i % 3 === 0 });
        }
      }

      env.glow(ctx, sx, sy, R * 5.8 * pulse, C.lime, 0.36 * starOn);
      env.glow(ctx, sx, sy, R * 4.0 * pulse, C.magenta, 0.28 * starOn);
      env.glow(ctx, sx, sy, R * 2.4 * pulse, C.gold, 0.65 * starOn);

      var rl = R * (2.2 + 2.4 * (1 - E.easeOutCubic(E.seg(t, 2.52, 3.45))));
      for (i = 0; i < 32; i++) {
        var ra = i * PI / 16 + t * 0.03;
        var isCross = i % 8 === 0, isDiag = i % 4 === 0;
        var ln = rl * (isCross ? 1.52 : (isDiag ? 0.98 : 0.56)) * (0.9 + 0.1 * Math.sin(t * 2.8 + i));
        var rCol = isCross ? C.gold : (isDiag ? C.lime : (i % 2 ? C.magenta : C.cyan));
        ray(ctx, sx, sy, ra, ln, R * (isCross ? 0.075 : (isDiag ? 0.048 : 0.022)), rCol, (isDiag ? 0.86 : 0.38) * starOn);
      }

      ctx.save();
      ctx.translate(sx, sy);
      var sc = Math.max(0.01, sp);
      ctx.scale(sc, sc);
      ctx.beginPath();
      for (i = 0; i < 16; i++) {
        var sa = -PI * 0.5 + i * PI / 8;
        var rr = i % 2 ? R * 0.19 : ((i / 2) % 2 ? R * 0.68 : R * 1.15);
        if (i === 0) ctx.moveTo(Math.cos(sa) * rr, Math.sin(sa) * rr);
        else ctx.lineTo(Math.cos(sa) * rr, Math.sin(sa) * rr);
      }
      ctx.closePath();
      ctx.fillStyle = '#ffffff'; ctx.fill();
      ctx.restore();
    }

    if (S.fx.length > 750) S.fx.splice(0, S.fx.length - 750);
    for (i = S.fx.length - 1; i >= 0; i--) {
      var p = S.fx[i];
      p.life += dt;
      if (p.life >= p.max) { S.fx[i] = S.fx[S.fx.length - 1]; S.fx.pop(); continue; }
      var dr = Math.exp(-dt * (p.drag || 1.8));
      p.vx *= dr; p.vy = p.vy * dr + (p.g || 0) * dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
      var k2 = 1 - p.life / p.max, al = Math.min(1, p.life * 8) * k2;
      if (p.sp) env.spark(ctx, p.x, p.y, p.r * 5.6, p.c, al);
      else env.glow(ctx, p.x, p.y, p.r * 3.0, p.c, al * 0.92);
    }
  };

  T.drawForeground = function (ctx, env) {
    var W = env.W, H = env.H, t = env.t, dt = env.dt, E = env.E, par = env.parallax, i;
    var fa = E.seg(t, 0.2, 1.5);
    ctx.globalCompositeOperation = 'lighter';
    for (i = 0; i < S.snow.length; i++) {
      var s = S.snow[i];
      s.y += s.vy * dt;
      if (s.y > 1.04) { s.y = -0.04; s.x = Math.random(); }
      var x = s.x * W + Math.sin(t * s.sw + s.ph) * 10 + par * W * 0.03 * s.r;
      env.glow(ctx, x, s.y * H, s.r * 2.7, s.c, 0.58 * fa * (0.6 + 0.4 * Math.sin(t * 2 + s.ph)));
    }
    for (i = 0; i < S.bokehF.length; i++) {
      var b = S.bokehF[i];
      env.soft(ctx, b.x * W + par * W * 0.07, b.y * H + Math.cos(t * 0.1 + b.ph) * H * 0.015, b.r * W, b.c, b.a * fa);
    }
  };

  T.drawGift = function (ctx, env) {
    var G = T.layout.gift, t = env.t, E = env.E, i;
    var sw = E.seg(t, 3.05, 3.72);
    if (sw > 0 && sw < 1) {
      ctx.globalCompositeOperation = 'lighter';
      var conv = 1 - E.easeOutCubic(sw);
      for (i = 0; i < 40; i++) {
        var ang = i * 2.39996 + t * 5.2;
        var rad = conv * G.w * 1.8 + G.w * 0.18;
        env.glow(ctx, G.x + Math.cos(ang) * rad, G.y + Math.sin(ang) * rad * 0.3, 3 + (i % 3), pick(PAL), Math.sin(sw * PI) * 0.85);
      }
    }
    var a = E.easeOutCubic(E.seg(t, 3.22, 3.76));
    if (a <= 0) return;
    var breath = 0.5 + 0.5 * Math.sin(t * 2.2);
    ctx.save();
    ctx.translate(0, (1 - a) * 10);
    env.isoGift(ctx, {
      x: G.x, y: G.y, w: G.w, h: G.h, alpha: a, lid: env.giftLid, breath: breath, crystal: true,
      glowCol: C.lime, coreCol: C.gold,
      bowCol: 'rgba(134,255,222,0.78)', bowCol2: 'rgba(248,255,252,0.92)', edgeCol: 'rgba(182,255,238,0.92)'
    });
    ctx.restore();
  };

  T.drawOrnament = function (ctx, x, y, s, i, env, vis) {
    var t = env.t, k = i % 3, tw = 0.75 + 0.25 * Math.sin(t * 2.2 + i * 1.3);
    ctx.globalCompositeOperation = 'lighter';
    if (k === 0) {
      ctx.strokeStyle = rgba(C.lime, 0.5 * vis); ctx.lineWidth = 0.7;
      ctx.beginPath(); ctx.moveTo(x, y - s * 2.6); ctx.lineTo(x, y - s * 1.3); ctx.stroke();
      env.glow(ctx, x, y, s * 3.4, C.cyan, 0.65 * vis * tw);
      env.spark(ctx, x, y, s * 2.6, C.white, vis * tw);
    } else if (k === 1) {
      env.glow(ctx, x, y, s * 3.6, C.magenta, 0.65 * vis * tw);
      env.spark(ctx, x, y, s * 3.0, C.gold, vis * tw);
    } else {
      env.glow(ctx, x, y, s * 3.4, C.lime, 0.65 * vis * tw);
      env.spark(ctx, x, y, s * 2.8, C.white, vis * tw);
    }
  };

  return T;
};
