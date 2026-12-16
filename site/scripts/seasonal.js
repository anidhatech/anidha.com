// Seasonal themes for winter 2026-27: Winter, Dhanurmasam, Vaikunta Ekadashi and Sankranti
// (Bhogi, Makara Sankranti, Kanuma). Loaded only while a season is on, by the inline date check
// built from build/seasons.mjs, or with ?season=<id> to preview (?day=bhogi|sankranti|kanuma|week
// picks the Sankranti day). Decorative only: nothing here changes content, steals focus or
// shifts layout. Canvases are skipped under prefers-reduced-motion, pause when off-screen or in
// a hidden tab, and stop adding particles after ninety seconds.
(function () {
  var root = document.documentElement;
  var season = root.getAttribute('data-season');
  if (!season) return;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var query = location.search;
  var DAY = 864e5;
  var IST = function (y, m, d) { return Date.UTC(y, m - 1, d) - 5.5 * 36e5; };

  // ---------- Which day is it (IST)? ----------
  function dhanurDay() {
    return Math.min(30, Math.max(1, Math.floor((Date.now() - IST(2026, 12, 16)) / DAY) + 1));
  }
  function sankrantiDay() {
    var q = query.match(/[?&]day=(bhogi|sankranti|kanuma|week)\b/);
    if (q) return q[1];
    var t = Date.now();
    if (t < IST(2027, 1, 14)) return 'bhogi';
    if (t < IST(2027, 1, 15)) return 'sankranti';
    if (t < IST(2027, 1, 16)) return 'kanuma';
    return 'week';
  }
  var sDay = season === 'sankranti' ? sankrantiDay() : null;
  if (sDay) root.classList.add('s-' + sDay + '-day');

  // ---------- Icons (decorative) ----------
  var SVG = '<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">';
  var ICONS = {
    snow: SVG + '<g stroke="#0284c7" stroke-width="2.4"><path d="M24 4v40M6.7 14l34.6 20M6.7 34l34.6-20"/><path d="M19 8l5 5 5-5M19 40l5-5 5 5M8 21l7-2-2-7M40 27l-7 2 2 7M8 27l7 2-2 7M40 21l-7-2 2-7"/></g></svg>',
    sunrise: SVG + '<g stroke="#ca8a04" stroke-width="2.4"><path d="M12 34a12 12 0 0 1 24 0"/><path d="M24 10v6M8.4 18.4l4.2 4.2M39.6 18.4l-4.2 4.2M4 34h4M40 34h4"/><path d="M4 40h40" stroke="#b45309"/></g><circle cx="24" cy="34" r="7" fill="#fde68a" fill-opacity=".7"/></svg>',
    arch: '<svg viewBox="0 0 120 80" aria-hidden="true" fill="none" stroke="#ca8a04" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 78V40c0-22 88-22 88 0v38"/><path d="M28 78V46c0-16 64-16 64 0v32" stroke-width="2.4"/><path d="M8 78h104M60 10v8M48 22q12-10 24 0"/><circle cx="60" cy="7" r="3.4" fill="#ca8a04"/><circle cx="60" cy="50" r="2.6" fill="#ca8a04"/></svg>',
    flame: SVG + '<path d="M24 4c7 9 12 15 12 23a12 12 0 0 1-24 0c0-5 2-9 5-12 0 5 2 8 5 9-1-8 0-14 2-20z" fill="#fb923c" stroke="#c2410c" stroke-width="2"/><path d="M24 26c3 3 5 6 5 9a5 5 0 0 1-10 0c0-3 2-6 5-9z" fill="#fde047"/><path d="M10 44l28-6M38 44l-28-6" stroke="#92400e" stroke-width="2.4"/></svg>',
    sun: SVG + '<circle cx="24" cy="24" r="9" fill="#fdba74" stroke="#ea580c" stroke-width="2.4"/><path d="M24 4v6M24 38v6M4 24h6M38 24h6M9.9 9.9l4.2 4.2M33.9 33.9l4.2 4.2M9.9 38.1l4.2-4.2M33.9 14.1l4.2-4.2" stroke="#ea580c" stroke-width="2.4"/></svg>',
    wheat: SVG + '<g stroke="#a16207" stroke-width="2.2"><path d="M24 44V12"/><path d="M24 14c-4-2-6-6-5-10 4 1 6 5 5 10zM24 14c4-2 6-6 5-10-4 1-6 5-5 10z" fill="#fde68a"/><path d="M24 24c-5-1-8-5-8-9 5 0 8 4 8 9zM24 24c5-1 8-5 8-9-5 0-8 4-8 9zM24 34c-5-1-8-5-8-9 5 0 8 4 8 9zM24 34c5-1 8-5 8-9-5 0-8 4-8 9z" fill="#fde68a"/></g></svg>',
    kite: SVG + '<path d="M24 4l14 16-14 18-14-18z" fill="#f472b6" stroke="#be185d" stroke-width="2"/><path d="M24 4l14 16-14 18z" fill="#fde047" fill-opacity=".8"/><path d="M24 4v34M10 20h28" stroke="#9d174d" stroke-width="1.4"/><path d="M24 38c-2 3 2 4 0 7" stroke="#64748b" stroke-width="1.6"/></svg>',
  };

  // ---------- Greetings: one per occasion, once per browser session ----------
  var FROM = ' Warm wishes from everyone at Anidha Tech Solutions.';
  var WISHES = {
    winter: { key: 'winter', icon: 'snow', kicker: 'Season\u2019s greetings', title: 'Warm wishes this winter', text: 'Cold mornings, clear heads. Wishing you a calm, productive season.' + FROM, quote: 'Winter is when good teams tidy the foundations, so spring can build higher.' },
    dhanurmasam: { key: 'dhanurmasam', icon: 'sunrise', kicker: 'Dhanurmasam', title: 'Dhanurmasa Shubhakankshalu', text: 'The month of early mornings and quiet resolve begins. May its dawns bring you clarity and steady progress.' + FROM, quote: 'A kolam is drawn one dot at a time. So is every system worth building.' },
    'vaikunta-ekadashi': { key: 'vaikunta-ekadashi', icon: 'arch', kicker: 'Vaikunta Ekadashi', title: 'Vaikunta Ekadashi Shubhakankshalu', text: 'Today the northern gate opens. May every door you knock on this year open for you.' + FROM, quote: 'Every good outcome starts with one door opened and one step taken through it.' },
    bhogi: { key: 'bhogi', icon: 'flame', kicker: 'Bhogi', title: 'Happy Bhogi!', text: 'Bhogi is the day for letting go: old things to the bonfire, and old habits with them.' + FROM, quote: 'Into the fire this year: one manual process you no longer need to carry.' },
    sankranti: { key: 'sankranti', icon: 'sun', kicker: 'Makara Sankranti', title: 'Happy Sankranti!', text: 'The sun turns north and the harvest comes home. May the year reward the effort you put in.' + FROM, quote: 'Fly your kite high, and keep a steady hand on the string.' },
    kanuma: { key: 'kanuma', icon: 'wheat', kicker: 'Kanuma', title: 'Happy Kanuma!', text: 'Kanuma is the day of gratitude: for the land, the cattle and everyone who helped bring the harvest in.' + FROM, quote: 'Thank the people who keep things running. They are the reason the harvest comes in.' },
    week: { key: 'sankranti-week', icon: 'kite', kicker: 'Sankranti', title: 'Sankranti Shubhakankshalu', text: 'The festival of harvest and new beginnings carries on through the week.' + FROM, quote: 'New season, new beginnings: a good time to start the project you have been planning.' },
  };

  function greeting() {
    var w = WISHES[sDay || season];
    if (!w) return;
    var key = 'anidha-wish-2026-' + w.key;
    try { if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, '1'); } catch (e) { /* storage blocked: show once per page */ }
    var box = document.createElement('aside');
    box.className = 'season-wish';
    box.setAttribute('aria-labelledby', 'season-wish-title');
    box.innerHTML =
      '<div class="wish-icon">' + ICONS[w.icon] + '</div>' +
      '<div class="wish-body">' +
      '<p class="wish-kicker">' + w.kicker + '</p>' +
      '<p class="wish-title" id="season-wish-title">' + w.title + '</p>' +
      '<p class="wish-text" role="status">' + w.text + '</p>' +
      '<p class="wish-quote">' + w.quote + '</p>' +
      '<a class="wish-link" href="/services.html">Explore our services</a>' +
      '</div>' +
      '<button class="wish-close" type="button" aria-label="Close greeting"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>' +
      '<span class="wish-timer" aria-hidden="true"></span>';
    document.body.appendChild(box);

    var SHOW_MS = 7000, remaining = SHOW_MS, startedAt = 0, timer = null, closed = false;
    var bar = box.querySelector('.wish-timer');
    function close() {
      if (closed) return; closed = true; clearTimeout(timer);
      box.classList.remove('is-open');
      document.removeEventListener('keydown', onKey);
      setTimeout(function () { box.remove(); }, reduceMotion ? 0 : 300);
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    function run() {
      startedAt = Date.now();
      timer = setTimeout(close, remaining);
      bar.style.transition = 'transform ' + remaining + 'ms linear';
      bar.style.transform = 'scaleX(0)';
    }
    function pause() {
      if (closed || !timer) return;
      clearTimeout(timer); timer = null;
      remaining = Math.max(1500, remaining - (Date.now() - startedAt));
      var now = getComputedStyle(bar).transform;
      bar.style.transition = 'none'; bar.style.transform = now === 'none' ? 'scaleX(1)' : now;
    }
    function resume() { if (!closed && !timer) run(); }
    box.querySelector('.wish-close').addEventListener('click', close);
    box.addEventListener('mouseenter', pause); box.addEventListener('mouseleave', resume);
    box.addEventListener('focusin', pause); box.addEventListener('focusout', function (e) { if (!box.contains(e.relatedTarget)) resume(); });
    document.addEventListener('keydown', onKey);
    setTimeout(function () {
      box.classList.add('is-open');
      requestAnimationFrame(function () { requestAnimationFrame(run); });
    }, 1200);
  }

  // ---------- Label in the festive strip ----------
  function stripLabel() {
    var strip = document.querySelector('.festive-strip');
    if (!strip) return;
    var text = {
      winter: 'Season\u2019s greetings',
      dhanurmasam: 'Dhanurmasam \u00b7 Day ' + dhanurDay() + ' of 30',
      'vaikunta-ekadashi': 'Vaikunta Ekadashi',
      bhogi: 'Happy Bhogi', sankranti: 'Happy Makara Sankranti', kanuma: 'Happy Kanuma', week: 'Sankranti Shubhakankshalu',
    }[sDay || season];
    if (!text) return;
    var label = '<span class="fest-label">' + text + '</span>';
    strip.innerHTML = season === 'vaikunta-ekadashi' ? '<span class="fest-arch"></span>' + label + '<span class="fest-arch"></span>' : label;
  }

  // ---------- Canvas behind the first hero ----------
  function sky() {
    if (reduceMotion) return;
    var host = document.querySelector('.hero, .page-hero');
    if (!host) return;
    var canvas = document.createElement('canvas');
    canvas.className = 'season-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    host.insertBefore(canvas, host.firstChild);
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, wide = false;
    var started = performance.now(), LIFETIME = 90000;
    var layers = [];
    var rnd = function (a, b) { return a + Math.random() * (b - a); };
    var cls = root.classList;

    // Snow: gentle flakes falling, slate-blue so they read on light pages.
    function Snow(density, alpha) {
      this.items = [];
      this.make = function (top) { return { x: rnd(0, W), y: top ? -8 : rnd(0, H), r: rnd(0.9, 2.6), vy: rnd(0.3, 0.9), drift: rnd(0.15, 0.45), ph: rnd(0, 6.3), a: rnd(0.45, 0.9) * alpha }; };
      this.size = function () { var n = Math.round(Math.min(130, Math.max(24, W * H / density))); this.items = []; for (var i = 0; i < n; i++) this.items.push(this.make(false)); };
      this.step = function (dt, more) {
        for (var i = this.items.length - 1; i >= 0; i--) {
          var f = this.items[i];
          f.ph += 0.012 * dt; f.x += Math.sin(f.ph) * f.drift * dt; f.y += f.vy * dt;
          if (f.y > H + 6) { if (more) this.items[i] = this.make(true); else { this.items.splice(i, 1); continue; } }
          ctx.globalAlpha = f.a; ctx.fillStyle = '#7ea6d4';
          ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
        }
      };
    }

    // Lamps: golden glows (and a few tulasi-green motes) rising slowly, like lamps at dawn.
    function Lamps(density, alpha, embers) {
      this.items = [];
      this.make = function (bottom) {
        var green = !embers && Math.random() < 0.18;
        return { x: rnd(0, W), y: bottom ? H + 10 : rnd(0, H), r: rnd(1.4, embers ? 2.4 : 3.2), vy: rnd(embers ? 0.5 : 0.18, embers ? 1.1 : 0.45), sway: rnd(0.2, 0.5), ph: rnd(0, 6.3), a: rnd(0.4, 0.85) * alpha, c: embers ? (Math.random() < 0.5 ? '249,115,22' : '234,88,12') : green ? '74,222,128' : '234,179,8' };
      };
      this.size = function () { var n = Math.round(Math.min(60, Math.max(18, W * H / density))); this.items = []; for (var i = 0; i < n; i++) this.items.push(this.make(false)); };
      this.step = function (dt, more) {
        for (var i = this.items.length - 1; i >= 0; i--) {
          var m = this.items[i];
          m.ph += 0.01 * dt; m.x += Math.sin(m.ph) * m.sway * dt; m.y -= m.vy * dt;
          if (m.y < -12) { if (more) this.items[i] = this.make(true); else { this.items.splice(i, 1); continue; } }
          var tw = 0.75 + 0.25 * Math.sin(m.ph * 3), R = m.r * 3.2;
          var g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, R);
          g.addColorStop(0, 'rgba(' + m.c + ',' + (m.a * tw) + ')');
          g.addColorStop(0.4, 'rgba(' + m.c + ',' + (m.a * tw * 0.45) + ')');
          g.addColorStop(1, 'rgba(' + m.c + ',0)');
          ctx.globalAlpha = 1; ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(m.x, m.y, R, 0, 6.283); ctx.fill();
        }
      };
    }

    // Kites: colourful patangs drifting left to right with wavy tails. On wide screens they stay
    // to the right of the headline and fade in, so the text keeps its contrast.
    var KITES = [['#ef4444', '#fde047'], ['#f97316', '#ffffff'], ['#22c55e', '#fde047'], ['#3b82f6', '#ffffff'], ['#ec4899', '#fef3c7'], ['#a855f7', '#fde047'], ['#14b8a6', '#ffffff']];
    function Kites() {
      this.items = [];
      this.x0 = function () { return wide ? W * 0.55 : 0; };
      this.make = function (fromLeft) {
        var c = KITES[(Math.random() * KITES.length) | 0], s = rnd(12, 24);
        return { x: fromLeft ? this.x0() - s * 2 : rnd(this.x0(), W), y: H * (wide ? rnd(0.1, 0.6) : rnd(0.04, 0.22)), s: s, c: c[0], k: c[1], vx: rnd(0.22, 0.55), ph: rnd(0, 6.3), bob: rnd(0.3, 0.6), tilt: rnd(-0.35, -0.1) };
      };
      this.size = function () { var n = Math.min(8, Math.max(3, Math.round(W / (wide ? 260 : 160)))); this.items = []; for (var i = 0; i < n; i++) this.items.push(this.make(false)); };
      this.step = function (dt, more, t) {
        var x0 = this.x0();
        for (var i = this.items.length - 1; i >= 0; i--) {
          var k = this.items[i], s = k.s;
          k.ph += 0.015 * dt; k.x += k.vx * dt; k.y += Math.sin(k.ph) * k.bob * 0.6 * dt;
          if (k.x > W + s * 4) { if (more) this.items[i] = this.make(true); else this.items.splice(i, 1); continue; }
          var fade = Math.max(0, Math.min(1, (k.x - x0 + s * 2) / 90));
          fade *= wide ? 1 : 0.6;
          ctx.save(); ctx.globalAlpha = 0.9 * fade;
          ctx.translate(k.x, k.y); ctx.rotate(k.tilt + Math.sin(k.ph) * 0.08);
          ctx.beginPath(); ctx.moveTo(0, s * 1.2);
          for (var j = 1; j <= 6; j++) {
            var ty = s * 1.2 + j * s * 0.55, tx = Math.sin(t / 260 + j * 0.9 + k.ph) * s * 0.35 - j * s * 0.12;
            ctx.lineTo(tx, ty);
            if (j % 2 === 0) { ctx.fillStyle = j % 4 === 0 ? k.k : k.c; ctx.fillRect(tx - 3, ty - 1.5, 6, 3); }
          }
          ctx.strokeStyle = 'rgba(100,116,139,0.7)'; ctx.lineWidth = 1; ctx.stroke();
          ctx.beginPath(); ctx.moveTo(0, -s * 1.2); ctx.lineTo(s * 0.85, 0); ctx.lineTo(0, s * 1.2); ctx.lineTo(-s * 0.85, 0); ctx.closePath();
          ctx.fillStyle = k.c; ctx.fill();
          ctx.beginPath(); ctx.moveTo(0, -s * 1.2); ctx.lineTo(s * 0.85, 0); ctx.lineTo(0, s * 1.2); ctx.closePath();
          ctx.globalAlpha = 0.45 * fade; ctx.fillStyle = k.k; ctx.fill();
          ctx.globalAlpha = 0.9 * fade;
          ctx.beginPath(); ctx.moveTo(0, -s * 1.2); ctx.lineTo(0, s * 1.2); ctx.moveTo(-s * 0.85, 0); ctx.lineTo(s * 0.85, 0);
          ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.stroke();
          ctx.restore();
        }
      };
    }

    if (cls.contains('s-sankranti')) {
      layers.push(new Kites());
      if (sDay === 'bhogi') layers.push(new Lamps(16000, 0.8, true));
    } else {
      if (cls.contains('s-dhanur')) layers.push(new Lamps(cls.contains('s-ekadashi') ? 9000 : 14000, 1, false));
      if (cls.contains('s-winter')) layers.push(new Snow(cls.contains('s-dhanur') ? 26000 : 7000, cls.contains('s-dhanur') ? 0.7 : 1));
    }

    function size() {
      W = host.clientWidth; H = host.clientHeight; wide = W >= 960;
      canvas.width = Math.floor(W * dpr); canvas.height = Math.floor(H * dpr);
      canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (var i = 0; i < layers.length; i++) layers[i].size();
    }
    size();
    var lastW = W;
    window.addEventListener('resize', function () { if (host.clientWidth !== lastW) { lastW = host.clientWidth; size(); } }, { passive: true });

    var visible = true, running = true, last = 0;
    function frame(t) {
      if (!running) return;
      var dt = Math.min(2, (t - (last || t)) / 16.67); last = t;
      var more = t - started < LIFETIME;
      ctx.clearRect(0, 0, W, H);
      var left = 0;
      for (var i = 0; i < layers.length; i++) { layers[i].step(dt, more, t); left += layers[i].items.length; }
      ctx.globalAlpha = 1;
      if (!more && !left) { running = false; canvas.remove(); return; }
      if (visible && !document.hidden) requestAnimationFrame(frame);
    }
    function resume() { if (running && visible && !document.hidden) { last = 0; requestAnimationFrame(frame); } }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { var was = visible; visible = e[0].isIntersecting; if (visible && !was) resume(); }).observe(host);
    }
    document.addEventListener('visibilitychange', function () { if (!document.hidden) resume(); });
    requestAnimationFrame(frame);
  }

  function start() { stripLabel(); sky(); greeting(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
