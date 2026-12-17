/* themes/theme05_frost.js
 * 05 雾凇冰羽树 —— 「冰火水晶殿·极寒钻石冰晶外霜与炽热琥珀玫瑰金心」（入场 3.6s · 4600+ 实时 3D 粒子）
 * 风格辨识度：无螺旋缎带！纯 9 层立体建筑感冷杉冰晶树冠；
 *             外层 3200 颗钻石纯白(#ffffff)与冰川湛蓝(#54b8ff)高密冰晶松针粒子，内芯 650 颗炽热熔金(#ff9624)与珊瑚玫瑰(#ff6a96)萤火心；
 *             搭配 28 枚缓缓旋转的真实六角冰晶雪花、空中飘浮发光绒羽与极寒雪雾旋流，冷暖视觉反差拉满。
 * 自包含工厂函数：不依赖任何外部闭包
 */
window.XmasStudio = window.XmasStudio || {};
window.XmasStudio.createTheme05 = function () {
  'use strict';
  var PI = Math.PI, PI2 = PI * 2;
  var C = {
    white: [255, 255, 255],
    diamond: [228, 246, 255],
    ice: [132, 212, 255],
    glacier: [56, 138, 255],
    molten: [255, 146, 38],
    amber: [255, 188, 84],
    coral: [255, 118, 162],
    peach: [255, 212, 168],
    blush: [255, 198, 224]
  };

  var T = {
    id: 'theme05',
    name: '\u96fe\u51c7\u51b0\u7fbd\u6811',
    introDuration: 3.6,
    style: 'light',
    ui: {
      bg: '#020612',
      accent: '#8ad4ff',
      accent2: '#ffaa4c',
      ink: '#222d4a',
      pulse: [192, 234, 255],
      hint: 'rgba(240,248,255,0.92)',
      hintShadow: 'rgba(8,16,38,0.88)'
    },
    ringStyle: {
      color: 'rgba(246,252,255,',
      glow: 'rgba(132,212,255,0.96)'
    },
    burstColors: [C.white, C.ice, C.glacier, C.molten, C.coral],
    ornamentSlots: [
      { u: -0.46, v: 0.20 }, { u: 0.46, v: 0.30 }, { u: -0.36, v: 0.44 },
      { u: 0.32, v: 0.58 }, { u: -0.22, v: 0.71 }, { u: 0.15, v: 0.82 }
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
  function lerpCol(a, b, k) {
    return [
      Math.round(a[0] + (b[0] - a[0]) * k),
      Math.round(a[1] + (b[1] - a[1]) * k),
      Math.round(a[2] + (b[2] - a[2]) * k)
    ];
  }

  T.init = function () {
    var i;
    S.fx = [];
    S.starFired = false;
    S.waveBandsFired = {};

    S.stars = [];
    for (i = 0; i < 180; i++) {
      S.stars.push({
        x: Math.random(),
        y: Math.random() * 0.78,
        r: rnd(0.35, 1.4),
        sp: rnd(0.7, 2.5),
        ph: rnd(0, PI2),
        c: pick([C.white, C.ice, C.glacier, C.peach])
      });
    }
    S.bokehB = [];
    for (i = 0; i < 22; i++) {
      S.bokehB.push({
        x: i % 2 === 0 ? rnd(0.02, 0.32) : rnd(0.68, 0.98),
        y: rnd(0.24, 0.94),
        r: rnd(0.028, 0.082),
        c: pick([C.amber, C.coral, C.ice, C.peach]),
        a: rnd(0.09, 0.20),
        sp: rnd(0.3, 0.75),
        ph: rnd(0, PI2)
      });
    }
    S.bokehF = [
      { x: 0.08, y: 0.86, r: 0.078, c: C.amber, a: 0.25, ph: 0.5 },
      { x: 0.14, y: 0.95, r: 0.084, c: C.coral, a: 0.22, ph: 1.4 },
      { x: 0.92, y: 0.88, r: 0.074, c: C.amber, a: 0.24, ph: 2.3 },
      { x: 0.94, y: 0.56, r: 0.068, c: C.ice, a: 0.18, ph: 4.5 },
      { x: 0.06, y: 0.40, r: 0.064, c: C.blush, a: 0.16, ph: 1.1 },
      { x: 0.88, y: 0.26, r: 0.060, c: C.diamond, a: 0.15, ph: 3.2 },
      { x: 0.20, y: 0.72, r: 0.056, c: C.peach, a: 0.16, ph: 5.0 },
      { x: 0.80, y: 0.70, r: 0.058, c: C.ice, a: 0.16, ph: 2.0 }
    ];

    /* 1. 外霜冰晶微钻层：4800 颗超高密冰霜微粒（沿 9 层 3D 冷杉枝冠勾勒丰盈晶莹的冰雪圣诞树！） */
    S.microFrost = [];
    var nTiers = 9;
    for (i = 0; i < 4800; i++) {
      var ti = i % nTiers;
      var vBase = 0.04 + (ti / nTiers) * 0.92;
      var arm = (i / nTiers | 0) % 7;
      var angBase = arm * (PI2 / 7) + ti * 0.45 + (Math.random() - 0.5) * 0.48;
      var tOut = 0.20 + 0.80 * Math.pow(Math.random(), 0.50);
      var maxR = Math.pow(1 - vBase * 0.94, 0.95);
      var r = tOut * maxR;
      var droop = (0.048 * (1 - vBase) - 0.025 * vBase) * tOut * tOut;
      var v = Math.max(0.02, Math.min(0.99, vBase - droop + (Math.random() - 0.5) * 0.028));
      var col = tOut > 0.76 ? (Math.random() < 0.72 ? C.white : C.diamond) : (Math.random() < 0.54 ? C.ice : (Math.random() < 0.85 ? C.glacier : C.blush));
      S.microFrost.push({
        v: v,
        vBase: vBase,
        r: r,
        ang: angBase,
        tOut: tOut,
        sz: rnd(0.85, 2.2),
        ph: rnd(0, PI2),
        tw: rnd(1.4, 4.8),
        c: col,
        cs: rgbStr(col)
      });
    }

    /* 2. 外霜光学辉光冰晶层：1350 颗（钻石闪光 + 柔和冰川蓝/丁香雾团） */
    S.glowFrost = [];
    for (i = 0; i < 1350; i++) {
      var ti2 = i % nTiers;
      var vB2 = 0.04 + (ti2 / nTiers) * 0.92;
      var tOut2 = 0.30 + 0.70 * Math.pow(Math.random(), 0.48);
      var r2 = tOut2 * Math.pow(1 - vB2 * 0.94, 0.95);
      var droop2 = (0.048 * (1 - vB2) - 0.025 * vB2) * tOut2 * tOut2;
      var kind = Math.random();
      S.glowFrost.push({
        v: Math.max(0.02, Math.min(0.99, vB2 - droop2 + (Math.random() - 0.5) * 0.024)),
        vBase: vB2,
        r: r2,
        ang: rnd(0, PI2),
        tOut: tOut2,
        sz: kind < 0.14 ? rnd(2.0, 3.4) : rnd(1.0, 2.1),
        sp: kind < 0.10 && tOut2 > 0.54,
        soft: kind > 0.76,
        ph: rnd(0, PI2),
        tw: rnd(1.2, 4.0),
        c: tOut2 > 0.74 ? C.white : (Math.random() < 0.52 ? C.ice : (Math.random() < 0.82 ? C.glacier : C.blush))
      });
    }

    /* 3. 树心炽热熔金与珊瑚玫瑰萤火核心：1100 颗（震撼冰火反差！） */
    S.warmCore = [];
    for (i = 0; i < 1100; i++) {
      var vc = 0.04 + Math.pow(Math.random(), 0.85) * 0.89;
      var rc = Math.pow(1 - vc * 0.95, 1.00) * (0.03 + Math.pow(Math.random(), 0.72) * 0.56);
      var k3 = Math.random();
      var wc = k3 < 0.40 ? C.molten : (k3 < 0.74 ? C.amber : C.coral);
      S.warmCore.push({
        v: vc,
        r: rc,
        ang: rnd(0, PI2),
        sz: k3 < 0.25 ? rnd(1.8, 3.3) : rnd(0.9, 2.0),
        glow: k3 < 0.44,
        ph: rnd(0, PI2),
        tw: rnd(1.5, 4.2),
        c: wc,
        cs: rgbStr(wc)
      });
    }

    /* 4. 40 枚镶嵌于冰晶树身与空中的旋转六角冰花晶体 */
    S.crystals = [];
    for (i = 0; i < 40; i++) {
      var vfl = 0.08 + (i / 39) * 0.85;
      S.crystals.push({
        v: vfl,
        r: Math.pow(1 - vfl * 0.92, 0.96) * rnd(0.64, 1.08),
        ang: i * 2.39996,
        sz: rnd(4.2, 9.2),
        rs: (i % 2 ? 1 : -1) * rnd(0.25, 0.65),
        ph: rnd(0, PI2)
      });
    }

    /* 5. 底部 1200 颗冰蓝与暖金交融雪雾星沙旋流 */
    S.groundPts = [];
    for (i = 0; i < 1200; i++) {
      var ga = i % 3;
      var gc = ga === 0 ? C.white : (ga === 1 ? C.ice : C.amber);
      S.groundPts.push({
        u: Math.pow(Math.random(), 0.76),
        arm: ga,
        j: (Math.random() + Math.random() - 1) * 0.18,
        jy: (Math.random() + Math.random() - 1) * 12,
        sz: rnd(0.85, 2.2),
        glow: i % 4 === 0,
        ph: rnd(0, PI2),
        c: gc,
        cs: rgbStr(gc)
      });
    }

    /* 6. 空中发光灵羽 */
    S.airFeathers = [
      { x: 0.20, y: 0.28, sz: 28, vy: -0.006, rot: -0.84, rs: 0.45, ph: 0.4, c: C.diamond },
      { x: 0.14, y: 0.46, sz: 34, vy: -0.008, rot: 0.58, rs: 0.55, ph: 1.7, c: C.blush },
      { x: 0.84, y: 0.36, sz: 32, vy: -0.007, rot: -0.48, rs: 0.50, ph: 2.9, c: C.ice },
      { x: 0.88, y: 0.64, sz: 32, vy: -0.008, rot: -0.42, rs: 0.42, ph: 4.1, c: C.peach },
      { x: 0.75, y: 0.20, sz: 24, vy: -0.009, rot: -0.66, rs: 0.55, ph: 1.1, c: C.white },
      { x: 0.10, y: 0.68, sz: 26, vy: -0.007, rot: 0.72, rs: 0.48, ph: 2.2, c: C.ice },
      { x: 0.90, y: 0.18, sz: 22, vy: -0.008, rot: -0.52, rs: 0.52, ph: 3.6, c: C.blush }
    ];

    S.frostSnow = [];
    for (i = 0; i < 160; i++) {
      S.frostSnow.push({
        x: Math.random(),
        y: Math.random(),
        r: rnd(0.6, 2.2),
        vy: rnd(0.010, 0.030),
        ph: rnd(0, PI2),
        c: pick([C.white, C.ice, C.peach, C.blush])
      });
    }
  };

  function drawLuminousFeather(g, env, x, y, len, rot, col, alpha) {
    if (alpha <= 0.01 || len <= 2) return;
    var w = len * 0.24;
    g.save();
    g.translate(x, y);
    g.rotate(rot);
    g.globalCompositeOperation = 'lighter';
    env.haze(g, 0, 0, len * 0.65, w * 1.45, col, alpha * 0.30);
    g.globalCompositeOperation = 'source-over';
    g.globalAlpha = alpha * 0.88;
    var fg = g.createLinearGradient(-len * 0.48, w * 0.2, len * 0.54, -w * 0.28);
    fg.addColorStop(0, rgba(col, 0.14));
    fg.addColorStop(0.42, rgba(col, 0.72));
    fg.addColorStop(1, rgba(C.white, 0.96));
    g.fillStyle = fg;
    g.beginPath();
    g.moveTo(-len * 0.44, w * 0.14);
    g.bezierCurveTo(-len * 0.22, -w * 0.82, len * 0.05, -w * 1.10, len * 0.20, -w * 0.90);
    g.lineTo(len * 0.15, -w * 0.66);
    g.bezierCurveTo(len * 0.30, -w * 0.86, len * 0.45, -w * 0.62, len * 0.56, -w * 0.22);
    g.bezierCurveTo(len * 0.38, w * 0.52, len * 0.05, w * 0.70, -len * 0.14, w * 0.50);
    g.lineTo(-len * 0.09, w * 0.32);
    g.bezierCurveTo(-len * 0.24, w * 0.46, -len * 0.36, w * 0.32, -len * 0.44, w * 0.14);
    g.closePath();
    g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.90)';
    g.lineWidth = Math.max(0.75, len * 0.028);
    g.beginPath(); g.moveTo(-len * 0.54, w * 0.24); g.quadraticCurveTo(0, -w * 0.22, len * 0.56, -w * 0.22); g.stroke();
    g.restore();
  }

  T.resize = function (env) {
    var W = env.W, H = env.H;
    var baseY = H * 0.79;
    var topY = H * 0.185;
    var th = baseY - topY;
    var halfW = Math.min(W * 0.44, th * 0.45);
    T.layout.tree = { cx: W * 0.5, baseY: baseY, topY: topY, halfW: halfW, h: th };
    var gs = Math.max(58, Math.min(96, Math.min(W, H) * 0.185));
    T.layout.gift = {
      x: W * 0.67,
      y: baseY + gs * 0.22,
      w: gs,
      h: gs * 0.88,
      hintX: W * 0.5,
      hintY: baseY + gs * 1.06
    };
  };

  T.drawBackground = function (ctx, env) {
    var W = env.W, H = env.H, t = env.t, E = env.E, par = env.parallax, L = T.layout.tree, i;

    var sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#010510');
    sky.addColorStop(0.45, '#061128');
    sky.addColorStop(0.78, '#0f2042');
    sky.addColorStop(1, '#142442');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    ctx.globalCompositeOperation = 'lighter';
    for (i = 0; i < S.stars.length; i++) {
      var st = S.stars[i];
      var tw = 0.24 + 0.76 * (0.5 + 0.5 * Math.sin(t * st.sp + st.ph));
      env.glow(ctx, st.x * W + par * W * 0.008, st.y * H, st.r * 2.8, st.c, tw * 0.82);
    }
    for (i = 0; i < S.bokehB.length; i++) {
      var b = S.bokehB[i];
      var bx = b.x * W + Math.sin(t * 0.07 * b.sp + b.ph) * W * 0.03 + par * W * 0.032;
      var by = b.y * H + Math.cos(t * 0.055 * b.sp + b.ph) * H * 0.018;
      env.soft(ctx, bx, by, b.r * W, b.c, b.a);
    }

    var mistSpread = E.easeOutCubic(E.seg(t, 0.0, 0.90));
    if (mistSpread > 0) {
      var gcy = L.baseY + L.h * 0.07;
      env.haze(ctx, L.cx, gcy, L.halfW * 1.85 * mistSpread, L.halfW * 0.38, C.glacier, 0.28 * mistSpread);
      env.haze(ctx, L.cx, gcy - L.h * 0.36, L.halfW * 0.95, L.h * 0.46, C.glacier, 0.14 * mistSpread);
      env.haze(ctx, L.cx + L.halfW * 0.35, gcy + 6, L.halfW * 1.25, L.halfW * 0.28, C.amber, 0.22 * mistSpread);

      for (i = 0; i < S.groundPts.length; i++) {
        var gp = S.groundPts[i];
        var ga = gp.arm * (PI2 / 3) + gp.u * PI2 * 1.5 - t * 0.14;
        var grx = L.halfW * (0.12 + gp.u * 1.44 + gp.j) * mistSpread;
        var gx = L.cx + Math.cos(ga) * grx;
        var gy = gcy + Math.sin(ga) * grx * 0.22 + gp.jy;
        var gtw = 0.40 + 0.60 * Math.sin(t * 2.4 + gp.ph);
        if (gp.glow) {
          env.glow(ctx, gx, gy, gp.sz * 2.8, gp.c, mistSpread * gtw * 0.85);
        } else {
          ctx.globalAlpha = mistSpread * gtw * 0.80;
          ctx.fillStyle = gp.cs;
          ctx.fillRect(gx, gy, gp.sz, gp.sz);
        }
      }
      ctx.globalAlpha = 1;
    }
  };

  T.drawTree = function (ctx, env) {
    var L = T.layout.tree, t = env.t, dt = env.dt, E = env.E, i;
    ctx.globalCompositeOperation = 'lighter';

    /* 1. 0.08-0.85s 冰晶光柱升腾（随后迅速融入 4600 颗粒子树心，绝不留死板竖线！） */
    var beamP = E.easeInOutQuart(E.seg(t, 0.08, 0.85));
    var beamFade = 1 - E.easeOutCubic(E.seg(t, 0.95, 2.15));
    if (beamP > 0 && beamFade > 0.01) {
      var beamTop = L.baseY - L.h * beamP;
      ctx.strokeStyle = rgba(C.ice, 0.72 * beamFade);
      ctx.lineWidth = 3.0;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(L.cx, L.baseY + 8); ctx.lineTo(L.cx, beamTop); ctx.stroke();
      if (beamP < 0.995) {
        env.glow(ctx, L.cx, beamTop, 32, C.ice, 0.96);
        env.spark(ctx, L.cx, beamTop, 22, C.white, 1);
      }
    }

    var frostFront = E.easeInOutQuart(E.seg(t, 0.78, 2.52));
    var rot = t * 0.16 + 2.2 * E.easeOutCubic(E.seg(t, 0.78, 2.90));
    var waveActive = t >= 2.55 && t <= 3.22;
    var waveV = 1.05 - E.easeInOutQuart(E.seg(t, 2.55, 3.15)) * 1.15;

    if (frostFront > 0.05 && frostFront < 0.98) {
      var bandIdx = Math.floor(frostFront * 8);
      if (!S.waveBandsFired[bandIdx]) {
        S.waveBandsFired[bandIdx] = true;
        var bY = L.baseY - frostFront * L.h;
        var bSpan = L.halfW * (1 - frostFront * 0.88);
        for (i = 0; i < 20; i++) {
          S.fx.push({ kind: 'dust', x: L.cx + rnd(-bSpan, bSpan), y: bY + rnd(-8, 8), vx: rnd(-42, 42), vy: rnd(8, 38), life: 0, max: rnd(0.9, 1.8), r: rnd(0.7, 1.8), c: pick([C.white, C.ice, C.amber]), g: 24, sp: i % 4 === 0 });
        }
        for (i = 0; i < 2; i++) {
          var sDir = i === 0 ? -1 : 1;
          S.fx.push({ kind: 'feather', x: L.cx + sDir * bSpan * rnd(0.55, 0.95), y: bY, vx: sDir * rnd(12, 26), vy: rnd(-42, -20), rot: sDir * rnd(0.3, 0.9), vrot: sDir * rnd(-0.5, 0.5), len: rnd(20, 28), life: 0, max: rnd(2.2, 3.4), c: pick([C.white, C.ice, C.peach, C.blush]) });
        }
      }
    }

    if (frostFront > 0.005) {
      /* 2. 炽热熔金-琥珀树心体积光晕 + 650 颗暖火萤粒子（冰火强烈对比的核心！） */
      var warmVis = E.easeOutCubic(E.seg(t, 1.05, 2.75));
      if (warmVis > 0) {
        for (var hz = 0; hz < 10; hz++) {
          var hv = 0.06 + (hz / 9) * 0.78;
          if (hv > frostFront) break;
          var hr = L.halfW * (1 - hv * 0.94) * 0.56;
          env.haze(ctx, L.cx, L.baseY - hv * L.h, hr, L.h * 0.09, hz % 3 === 0 ? C.coral : C.molten, 0.14 * warmVis);
        }
        for (i = 0; i < S.warmCore.length; i++) {
          var wc = S.warmCore[i];
          var wVis = E.clamp((frostFront - wc.v * 0.85) / 0.15, 0, 1) * warmVis;
          if (wVis <= 0) continue;
          var wa = wc.ang + rot * 0.7;
          var wz = Math.sin(wa);
          var wr = wc.r * L.halfW;
          var wx = L.cx + Math.cos(wa) * wr;
          var wy = L.baseY - wc.v * L.h + wz * wr * 0.18;
          var wtw = 0.45 + 0.55 * Math.sin(t * wc.tw + wc.ph);
          if (wc.glow) {
            env.glow(ctx, wx, wy, wc.sz * 3.4, wc.c, wVis * wtw * 0.78);
          } else {
            ctx.globalAlpha = wVis * wtw * 0.88;
            ctx.fillStyle = wc.cs;
            ctx.fillRect(wx, wy, wc.sz, wc.sz);
          }
        }
        ctx.globalAlpha = 1;
      }

      /* 3. 8200 颗超高密外霜冰晶微粒（雕塑出丰盈梦幻的 9 层钻石冰雪圣诞树！） */
      var idleWave = (t * 0.24) % 1.35;
      for (i = 0; i < S.microFrost.length; i++) {
        var mf = S.microFrost[i];
        var delay = mf.vBase * 0.84 + mf.tOut * 0.16;
        var pVis = E.easeOutCubic(E.clamp((frostFront - delay * 0.90) / 0.14, 0, 1));
        if (pVis <= 0.01) continue;
        var ang = mf.ang + rot;
        var z = Math.sin(ang);
        var rad = mf.r * L.halfW * (0.35 + 0.65 * pVis);
        var px = L.cx + Math.cos(ang) * rad;
        var py = L.baseY - mf.v * L.h + z * rad * 0.19;
        var dep = 0.30 + 0.70 * (z + 1) * 0.5;
        var tw = 0.40 + 0.60 * Math.sin(t * mf.tw + mf.ph);
        var wPulse = Math.max(0, 1 - Math.abs(mf.v - idleWave) * 7.0) * 0.38;
        var boost = (waveActive && Math.abs(mf.v - waveV) < 0.16) ? 1.5 : 1;
        ctx.globalAlpha = Math.min(1, pVis * dep * (tw + wPulse) * boost * 0.95);
        ctx.fillStyle = mf.cs;
        var sM = mf.sz * (0.65 + dep * 0.55 + wPulse * 0.45);
        ctx.fillRect(px - sM * 0.5, py - sM * 0.5, sM, sM);
      }
      ctx.globalAlpha = 1;

      /* 4. 850 颗光学冰晶辉光粒子与钻石星芒 */
      for (i = 0; i < S.glowFrost.length; i++) {
        var gf = S.glowFrost[i];
        var d2 = gf.vBase * 0.84 + gf.tOut * 0.16;
        var pV2 = E.easeOutCubic(E.clamp((frostFront - d2 * 0.90) / 0.14, 0, 1));
        if (pV2 <= 0.01) continue;
        var ang2 = gf.ang + rot;
        var z2 = Math.sin(ang2);
        var rad2 = gf.r * L.halfW * (0.35 + 0.65 * pV2);
        var px2 = L.cx + Math.cos(ang2) * rad2;
        var py2 = L.baseY - gf.v * L.h + z2 * rad2 * 0.19;
        var dep2 = 0.28 + 0.72 * (z2 + 1) * 0.5;
        var tw2 = 0.40 + 0.60 * Math.pow(0.5 + 0.5 * Math.sin(t * gf.tw + gf.ph), 2);
        var a2 = Math.min(1, pV2 * dep2 * tw2 * ((waveActive && Math.abs(gf.v - waveV) < 0.16) ? 1.7 : 1));
        if (gf.soft) env.soft(ctx, px2, py2, gf.sz * 5.2 * dep2, gf.c, a2 * 0.38);
        else if (gf.sp && z2 > 0.1) env.spark(ctx, px2, py2, gf.sz * 4.5, C.white, a2 * 0.96);
        else env.glow(ctx, px2, py2, gf.sz * 3.3 * (0.7 + dep2 * 0.5), gf.c, a2 * 0.94);
      }

      /* 5. 40 枚缓缓旋转的真实六角冰花晶体 */
      var flVis = E.easeOutCubic(E.seg(t, 1.4, 2.8));
      if (flVis > 0) {
        for (i = 0; i < S.crystals.length; i++) {
          var cr = S.crystals[i];
          var ca = cr.ang + rot * 0.85;
          var cz = Math.sin(ca);
          if (cz < -0.25) continue;
          var cx = L.cx + Math.cos(ca) * cr.r * L.halfW;
          var cy = L.baseY - cr.v * L.h + cz * cr.r * L.halfW * 0.19;
          var cdep = 0.40 + 0.60 * (cz + 1) * 0.5;
          env.snowflake(ctx, cx, cy, cr.sz * cdep, t * cr.rs + cr.ph, C.diamond, flVis * cdep * 0.75);
        }
      }
    }

    if (waveActive && waveV >= -0.05 && waveV <= 1.02) {
      var wy2 = L.baseY - waveV * L.h;
      var wr2 = L.halfW * (1.15 - waveV * 0.84);
      var wa2 = Math.sin(E.seg(t, 2.55, 3.15) * PI);
      env.haze(ctx, L.cx, wy2, wr2 * 1.5, 24, C.ice, 0.48 * wa2);
    }

    /* 6. 极寒钻石八芒顶星（外冷白蓝芒 + 中心微暖金核） */
    var starOn = E.seg(t, 2.50, 2.74);
    if (starOn > 0) {
      var sx2 = L.cx, sy2 = L.topY - L.h * 0.036;
      var sr = Math.max(19, Math.min(35, L.halfW * 0.23));
      var starPop = E.easeOutBack(E.seg(t, 2.50, 3.06));
      var pulse = 0.92 + 0.08 * Math.sin(t * 2.2);

      if (!S.starFired && t >= 2.54) {
        S.starFired = true;
        for (i = 0; i < 130; i++) {
          var fa = rnd(0, PI2), fv = rnd(30, 195);
          S.fx.push({ kind: 'dust', x: sx2, y: sy2, vx: Math.cos(fa) * fv, vy: Math.sin(fa) * fv * 0.85, life: 0, max: rnd(1.5, 2.9), r: rnd(0.7, 1.9), c: pick([C.white, C.ice, C.glacier, C.amber]), g: 16, sp: i % 3 === 0 });
        }
      }

      env.glow(ctx, sx2, sy2, sr * 5.4 * pulse, C.glacier, 0.45 * starOn);
      env.glow(ctx, sx2, sy2, sr * 2.6 * pulse, C.ice, 0.68 * starOn);

      var flareBoost = 1 + 1.4 * (1 - E.easeOutCubic(E.seg(t, 2.54, 3.25)));
      for (i = 0; i < 24; i++) {
        var ca2 = i * PI / 12;
        var isCross = i % 6 === 0, isDiag = i % 3 === 0;
        var ln = sr * (isCross ? 4.2 : (isDiag ? 2.1 : 0.98)) * flareBoost * pulse;
        var tx = sx2 + Math.cos(ca2) * ln, ty2 = sy2 + Math.sin(ca2) * ln;
        var rg = ctx.createLinearGradient(sx2, sy2, tx, ty2);
        rg.addColorStop(0, rgba(C.white, (isDiag ? 0.95 : 0.45) * starOn));
        rg.addColorStop(0.35, rgba(C.ice, 0.48 * starOn));
        rg.addColorStop(1, rgba(C.glacier, 0));
        ctx.fillStyle = rg;
        var rw2 = sr * (isDiag ? 0.085 : 0.028);
        ctx.beginPath();
        ctx.moveTo(sx2 - Math.sin(ca2) * rw2, sy2 + Math.cos(ca2) * rw2);
        ctx.lineTo(tx, ty2);
        ctx.lineTo(sx2 + Math.sin(ca2) * rw2, sy2 - Math.cos(ca2) * rw2);
        ctx.closePath();
        ctx.fill();
      }

      ctx.save();
      ctx.translate(sx2, sy2);
      var sc = Math.max(0.01, starPop);
      ctx.scale(sc, sc);
      ctx.beginPath();
      for (i = 0; i < 16; i++) {
        var sa = -PI * 0.5 + i * PI / 8;
        var rr = i % 2 ? sr * 0.19 : ((i / 2) % 2 ? sr * 0.66 : sr * 1.14);
        if (i === 0) ctx.moveTo(Math.cos(sa) * rr, Math.sin(sa) * rr);
        else ctx.lineTo(Math.cos(sa) * rr, Math.sin(sa) * rr);
      }
      ctx.closePath();
      ctx.fillStyle = '#ffffff'; ctx.fill();
      ctx.restore();
    }

    if (S.fx.length > 650) S.fx.splice(0, S.fx.length - 650);
    for (i = S.fx.length - 1; i >= 0; i--) {
      var p = S.fx[i];
      p.life += dt;
      if (p.life >= p.max) { S.fx[i] = S.fx[S.fx.length - 1]; S.fx.pop(); continue; }
      var pa = Math.min(1, p.life * 6) * (1 - p.life / p.max);
      if (p.kind === 'feather') {
        p.vx *= Math.exp(-dt * 0.9);
        p.vy *= Math.exp(-dt * 0.5);
        p.x += (p.vx + Math.sin(t * 2.0 + i) * 14) * dt;
        p.y += p.vy * dt;
        p.rot += p.vrot * dt;
        drawLuminousFeather(ctx, env, p.x, p.y, p.len, p.rot, p.c, pa * 0.90);
        ctx.globalCompositeOperation = 'lighter';
      } else {
        var dr = Math.exp(-dt * 1.9);
        p.vx *= dr; p.vy = p.vy * dr + (p.g || 0) * dt;
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.sp) env.spark(ctx, p.x, p.y, p.r * 5.0, p.c, pa);
        else env.glow(ctx, p.x, p.y, p.r * 2.9, p.c, pa * 0.88);
      }
    }
  };

  T.drawForeground = function (ctx, env) {
    var W = env.W, H = env.H, t = env.t, dt = env.dt, E = env.E, par = env.parallax, i;
    var L = T.layout.tree;
    var vis = E.easeOutCubic(E.seg(t, 0.9, 2.2));
    ctx.globalCompositeOperation = 'lighter';

    for (i = 0; i < S.frostSnow.length; i++) {
      var fs = S.frostSnow[i];
      fs.y += fs.vy * dt;
      if (fs.y > 1.04) { fs.y = -0.04; fs.x = Math.random(); }
      var sx = fs.x * W + Math.sin(t * 1.1 + fs.ph) * 9 + par * W * 0.028 * fs.r;
      env.glow(ctx, sx, fs.y * H, fs.r * 2.7, fs.c, 0.54 * (0.6 + 0.4 * Math.sin(t * 2 + fs.ph)));
    }

    if (vis > 0) {
      for (i = 0; i < S.airFeathers.length; i++) {
        var af = S.airFeathers[i];
        af.y += af.vy * dt;
        if (af.y < -0.06) af.y = 1.04;
        var fx = af.x * W + Math.sin(t * af.rs + af.ph) * 16 + par * W * 0.045;
        var fy = af.y * H;
        drawLuminousFeather(ctx, env, fx, fy, af.sz, af.rot + Math.sin(t * af.rs * 0.9 + af.ph) * 0.22, af.c, vis * 0.90);
      }
      drawLuminousFeather(ctx, env, W * 0.27, L.baseY + H * 0.09, 46, 0.34, C.blush, vis * 0.88);
    }

    ctx.globalCompositeOperation = 'lighter';
    for (i = 0; i < S.bokehF.length; i++) {
      var b = S.bokehF[i];
      env.soft(ctx, b.x * W + par * W * 0.065, b.y * H + Math.cos(t * 0.09 + b.ph) * H * 0.015, b.r * W * 1.1, b.c, b.a * 1.15);
    }
  };

  T.drawGift = function (ctx, env) {
    var G = T.layout.gift, t = env.t, E = env.E;
    var appear = E.easeOutCubic(E.seg(t, 2.95, 3.42));
    if (appear <= 0) return;

    var warmMix = E.easeInOutQuart(E.seg(t, 3.15, 3.68));
    var glowCol = lerpCol(C.ice, C.molten, warmMix);
    var coreCol = lerpCol(C.ice, C.amber, warmMix);
    var breath = 0.5 + 0.5 * Math.sin(t * 2.1);

    ctx.save();
    ctx.translate(0, (1 - appear) * 10);
    ctx.globalCompositeOperation = 'lighter';
    env.haze(ctx, G.x - G.w * 0.20, G.y + G.h * 0.42, G.w * 1.6, G.h * 0.38, glowCol, 0.40 * appear * warmMix);

    env.isoGift(ctx, {
      x: G.x, y: G.y, w: G.w, h: G.h, alpha: appear, lid: env.giftLid, breath: breath, crystal: true,
      glowCol: glowCol, coreCol: coreCol, edgeCol: 'rgba(236,248,255,0.92)'
    });
    ctx.restore();
  };

  T.drawOrnament = function (ctx, x, y, s, i, env, vis) {
    var t = env.t, k = i % 3, tw = 0.76 + 0.24 * Math.sin(t * 2.3 + i * 1.4);
    ctx.globalCompositeOperation = 'lighter';
    if (k === 0) {
      env.glow(ctx, x, y, s * 3.6, C.ice, 0.65 * vis * tw);
      env.snowflake(ctx, x, y, s * 1.05, t * 0.5 + i, C.white, vis * 0.95);
    } else if (k === 1) {
      env.glow(ctx, x, y, s * 3.6, C.amber, 0.65 * vis * tw);
      env.spark(ctx, x, y, s * 3.2, C.white, vis * tw);
    } else {
      env.glow(ctx, x, y, s * 3.6, C.coral, 0.62 * vis * tw);
      env.spark(ctx, x, y, s * 2.8, C.peach, vis * tw);
    }
  };

  return T;
};
