/* core/audio.js
 * Web Audio API 纯代码八音盒圣诞音乐合成器（无任何外部音频文件）
 * 曲目：《We Wish You a Merry Christmas》八音盒柔和版，循环播放
 * 自包含工厂函数：不依赖任何外部闭包，可被 exporter 通过 toString() 原样打包
 */
window.XmasStudio = window.XmasStudio || {};
window.XmasStudio.createAudio = function () {
  'use strict';
  var AC = window.AudioContext || window.webkitAudioContext;
  var ctx = null, master = null, bus = null;
  var playing = false, timer = null, stopTimer = null;
  var loopStart = 0, idx = 0, firstPlay = true, unlocked = false;
  var listeners = [];
  var BPM = 104, BEAT = 60 / BPM, LOOP_BEATS = 48, VOL = 0.5;

  /* 旋律 [midi, 拍数]，G 大调 3/4 拍，16 小节 = 48 拍（第 8、16 小节末尾自带弱起） */
  var MEL = [
    [67, 1], [67, .5], [69, .5], [67, .5], [66, .5],
    [64, 1], [64, 1], [64, 1],
    [69, 1], [69, .5], [71, .5], [69, .5], [67, .5],
    [66, 1], [62, 1], [62, 1],
    [71, 1], [71, .5], [72, .5], [71, .5], [69, .5],
    [67, 1], [64, 1], [62, .5], [62, .5],
    [64, 1], [69, 1], [66, 1],
    [67, 2], [62, 1],
    [67, 1], [67, 1], [67, 1],
    [66, 2], [66, 1],
    [67, 1], [66, 1], [64, 1],
    [62, 2], [69, 1],
    [71, 1], [69, .5], [69, .5], [67, .5], [67, .5],
    [74, 1], [62, 1], [62, .5], [62, .5],
    [64, 1], [69, 1], [66, 1],
    [67, 2], [62, 1]
  ];
  /* 每小节和弦 [根音 midi, 是否小三和弦] */
  var CHORDS = [
    [55, 0], [48, 0], [57, 1], [50, 0], [52, 1], [48, 0], [50, 0], [55, 0],
    [55, 0], [50, 0], [52, 1], [50, 0], [55, 0], [59, 1], [50, 0], [55, 0]
  ];

  var EVENTS = (function () {
    var ev = [], b = 0, i;
    for (i = 0; i < MEL.length; i++) {
      ev.push({ b: b, m: MEL[i][0], v: 0.26 + (i % 3 === 0 ? 0.04 : 0), d: Math.max(1.5, MEL[i][1] * BEAT * 2.4) });
      b += MEL[i][1];
    }
    for (i = 0; i < CHORDS.length; i++) {
      var r = CHORDS[i][0], third = CHORDS[i][1] ? 3 : 4, mb = i * 3;
      ev.push({ b: mb, m: r, v: 0.13, d: 2.6 });
      ev.push({ b: mb + 1, m: r + 7, v: 0.05, d: 1.6 });
      ev.push({ b: mb + 2, m: r + 12 + third, v: 0.05, d: 1.6 });
    }
    ev.sort(function (a, c) { return a.b - c.b; });
    return ev;
  })();

  function emit() {
    for (var i = 0; i < listeners.length; i++) {
      try { listeners[i](playing); } catch (e) { /* ignore */ }
    }
  }

  function impulse(sec) {
    var rate = ctx.sampleRate, len = Math.floor(rate * sec), buf = ctx.createBuffer(2, len, rate);
    for (var ch = 0; ch < 2; ch++) {
      var d = buf.getChannelData(ch);
      for (var i = 0; i < len; i++) {
        var k = i / len;
        var attack = i < rate * 0.012 ? i / (rate * 0.012) : 1;
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - k, 3.2) * attack;
      }
    }
    return buf;
  }

  function ensure() {
    if (ctx) return true;
    if (!AC) return false;
    try { ctx = new AC(); } catch (e) { ctx = null; return false; }
    master = ctx.createGain();
    master.gain.value = 0;
    var comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16; comp.knee.value = 12; comp.ratio.value = 3;
    bus = ctx.createGain();
    var dry = ctx.createGain(); dry.gain.value = 0.85;
    var wet = ctx.createGain(); wet.gain.value = 0.36;
    var verb = ctx.createConvolver();
    verb.buffer = impulse(2.6);
    bus.connect(dry); dry.connect(master);
    bus.connect(verb); verb.connect(wet); wet.connect(master);
    master.connect(comp); comp.connect(ctx.destination);
    document.addEventListener('visibilitychange', onVis);
    return true;
  }

  function onVis() {
    if (!ctx) return;
    if (document.hidden) {
      if (ctx.state === 'running' && ctx.suspend) ctx.suspend();
    } else if (playing && ctx.resume) {
      ctx.resume();
    }
  }

  function unlock() {
    if (unlocked) return;
    unlocked = true;
    try {
      var b = ctx.createBuffer(1, 1, 22050), s = ctx.createBufferSource();
      s.buffer = b; s.connect(ctx.destination); s.start(0);
    } catch (e) { /* ignore */ }
  }

  function partial(freq, amp, time, dur, out) {
    var o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.value = freq;
    var pg = ctx.createGain();
    pg.gain.setValueAtTime(amp, time);
    pg.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    o.connect(pg); pg.connect(out);
    o.start(time); o.stop(time + dur + 0.05);
  }

  /* 八音盒音色：基频 + 二倍频 + 高频金属簧片泛音，快起音、指数衰减 */
  function note(m, time, vel, dur) {
    var f = 440 * Math.pow(2, (m - 69) / 12);
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.exponentialRampToValueAtTime(vel, time + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    g.connect(bus);
    partial(f, 1, time, dur, g);
    partial(f * 2, 0.3, time, dur * 0.5, g);
    partial(f * 4.02, 0.09, time, 0.3, g);
    partial(f * 6.8, 0.035, time, 0.12, g);
  }

  function tick() {
    if (!playing || !ctx) return;
    var now = ctx.currentTime, ahead = now + 0.35, guard = 0;
    while (guard++ < 400) {
      var ev = EVENTS[idx], tm = loopStart + ev.b * BEAT;
      if (tm > ahead) break;
      if (tm >= now - 0.03) note(ev.m, tm, ev.v, ev.d);
      idx++;
      if (idx >= EVENTS.length) { idx = 0; loopStart += LOOP_BEATS * BEAT; }
    }
  }

  function start() {
    if (!ensure()) return false;
    if (ctx.state === 'suspended' && ctx.resume) ctx.resume();
    unlock();
    if (playing) return true;
    playing = true;
    clearTimeout(stopTimer);
    var now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(VOL, now + 0.9);
    if (!timer) {
      var t0 = now + 0.12;
      if (firstPlay) { note(62, t0, 0.26, 1.6); t0 += BEAT; firstPlay = false; }
      loopStart = t0; idx = 0;
      timer = setInterval(tick, 60);
      tick();
    }
    emit();
    return true;
  }

  function stop() {
    if (!playing) return;
    playing = false;
    if (ctx) {
      var now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(0, now + 0.45);
    }
    clearTimeout(stopTimer);
    stopTimer = setTimeout(function () {
      if (!playing && timer) { clearInterval(timer); timer = null; }
    }, 520);
    emit();
  }

  return {
    start: start,
    stop: stop,
    toggle: function () { if (playing) stop(); else start(); return playing; },
    isPlaying: function () { return playing; },
    onChange: function (fn) {
      listeners.push(fn);
      return function () { var i = listeners.indexOf(fn); if (i >= 0) listeners.splice(i, 1); };
    }
  };
};
