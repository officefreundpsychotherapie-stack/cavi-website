/* ═══════════════════════════════════════════════════════════
   cavi — Interaktion & Animation
   Grain-Canvas · Dosen-Renderer · Text-Split · Button-Swap ·
   Hero-Swiper + TAP · Produkt-Swiper + Tabs · Tooltips · Menü
   ═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var NAVY = '#005570';
  var CREAM = '#F6EED9';
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── 1. Canvas-Film-Grain (echtes Noise-Rendering, kein Bild) ── */
  function initGrain() {
    var canvas = document.getElementById('grain');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var TILE = 160;
    var tiles = [];
    var frame = 0;

    // 6 vorberechnete Noise-Kacheln, die durchrotiert werden
    for (var t = 0; t < 6; t++) {
      var tile = document.createElement('canvas');
      tile.width = TILE;
      tile.height = TILE;
      var tctx = tile.getContext('2d');
      var img = tctx.createImageData(TILE, TILE);
      for (var i = 0; i < img.data.length; i += 4) {
        var v = (Math.random() * 255) | 0;
        img.data[i] = v;
        img.data[i + 1] = v;
        img.data[i + 2] = v;
        img.data[i + 3] = Math.random() < 0.5 ? 255 : 0;
      }
      tctx.putImageData(img, 0, 0);
      tiles.push(tile);
    }

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      draw();
    }

    function draw() {
      var pattern = ctx.createPattern(tiles[frame % tiles.length], 'repeat');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = pattern;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    var last = 0;
    function loop(now) {
      if (now - last > 110) { // ~9 fps Flackern, wie Filmkorn
        last = now;
        frame++;
        draw();
      }
      requestAnimationFrame(loop);
    }

    window.addEventListener('resize', resize);
    resize();
    if (!reducedMotion) requestAnimationFrame(loop);
  }

  /* ── 2. Dosen-Renderer (SVG, pro Sorte eingefärbt) ── */
  var canCount = 0;
  function canSVG(color, name, opts) {
    opts = opts || {};
    var id = 'can' + (++canCount);
    var darkBand = color.toUpperCase() === NAVY.toUpperCase();
    var bandText = darkBand ? CREAM : NAVY;
    var lines = name.split('–').map(function (s) { return s.trim(); });
    var bandLines = '';
    if (lines.length === 1) {
      bandLines = '<text x="100" y="243" text-anchor="middle" class="can-band-text" fill="' + bandText + '">' + lines[0] + '</text>';
    } else {
      bandLines =
        '<text x="100" y="234" text-anchor="middle" class="can-band-text" fill="' + bandText + '">' + lines[0] + '</text>' +
        '<text x="100" y="254" text-anchor="middle" class="can-band-text" fill="' + bandText + '">' + lines.slice(1).join(' ') + '</text>';
    }
    return (
      '<svg class="can-svg" viewBox="0 0 200 340" role="img" aria-label="cavi Dose ' + name + '">' +
      '<defs>' +
      '<linearGradient id="' + id + 'lid" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="#9FA8AB"/><stop offset="0.3" stop-color="#E8EDEE"/>' +
      '<stop offset="0.55" stop-color="#C6CDD0"/><stop offset="1" stop-color="#8E979A"/>' +
      '</linearGradient>' +
      '<linearGradient id="' + id + 'sheen" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="#003244" stop-opacity="0.28"/>' +
      '<stop offset="0.22" stop-color="#FFFFFF" stop-opacity="0.34"/>' +
      '<stop offset="0.5" stop-color="#FFFFFF" stop-opacity="0.06"/>' +
      '<stop offset="0.82" stop-color="#003244" stop-opacity="0.12"/>' +
      '<stop offset="1" stop-color="#003244" stop-opacity="0.3"/>' +
      '</linearGradient>' +
      '<clipPath id="' + id + 'body">' +
      '<path d="M44,50 Q44,40 58,38 L142,38 Q156,40 156,50 L156,290 Q156,310 100,310 Q44,310 44,290 Z"/>' +
      '</clipPath>' +
      '</defs>' +
      // Rumpf (Etikett cream)
      '<path d="M44,50 Q44,40 58,38 L142,38 Q156,40 156,50 L156,290 Q156,310 100,310 Q44,310 44,290 Z" fill="#F8F2E2" stroke="' + NAVY + '" stroke-width="2.5"/>' +
      '<g clip-path="url(#' + id + 'body)">' +
      // Sortenband
      '<rect x="40" y="212" width="120" height="56" fill="' + color + '"/>' +
      '<path d="M40,212 L52,217 L66,209 L82,216 L98,210 L114,217 L130,210 L146,216 L160,211 L160,212 L40,212 Z" fill="#F8F2E2"/>' +
      // Kleinzeile oben
      '<text x="100" y="78" text-anchor="middle" class="can-micro" fill="' + NAVY + '">LIMO MIT GUTEM GEWISSEN</text>' +
      // Logo
      '<text x="100" y="172" text-anchor="middle" class="can-logo" fill="' + NAVY + '">cavi</text>' +
      bandLines +
      // Fußzeile
      '<text x="100" y="292" text-anchor="middle" class="can-micro" fill="' + NAVY + '">330 ML · 6 G BALLASTSTOFFE</text>' +
      // zylindrischer Glanz
      '<rect x="44" y="36" width="112" height="276" fill="url(#' + id + 'sheen)"/>' +
      '</g>' +
      // Deckel
      '<ellipse cx="100" cy="38" rx="57" ry="11" fill="url(#' + id + 'lid)" stroke="' + NAVY + '" stroke-width="2"/>' +
      '<ellipse cx="100" cy="37" rx="46" ry="7.5" fill="#D9DFE1"/>' +
      '<path d="M92,33 a8,5 0 1 0 16,0 l-4,7 h-8 Z" fill="#AEB6B9" stroke="#7E8689" stroke-width="1"/>' +
      // Bodenring
      '<path d="M56,304 Q100,318 144,304" fill="none" stroke="#9FA8AB" stroke-width="4" stroke-linecap="round"/>' +
      '</svg>'
    );
  }

  // Inline-Styles für SVG-Text (damit Fonts der Seite greifen)
  var canStyle = document.createElement('style');
  canStyle.textContent =
    ".can-logo{font-family:'Baloo 2',sans-serif;font-weight:800;font-size:56px;letter-spacing:1px;}" +
    ".can-band-text{font-family:'Inconsolata',monospace;font-weight:700;font-size:13px;letter-spacing:1.4px;}" +
    ".can-micro{font-family:'Inconsolata',monospace;font-weight:700;font-size:7px;letter-spacing:0.5px;}";
  document.head.appendChild(canStyle);

  function renderCans() {
    document.querySelectorAll('[data-can]').forEach(function (el) {
      el.innerHTML = canSVG(el.dataset.color, el.dataset.name);
    });
    // Drei kleine Dosen in der Squeeze-Illustration
    var illu = document.querySelector('[data-illu-cans]');
    if (illu) {
      var colors = ['#FFB71A', '#FA7598', '#97D8E8'];
      var names = ['ZITRONE–INGWER', 'HIMBEERE–RHABARBER', 'HOLUNDER–LIMETTE'];
      var html = '';
      for (var i = 0; i < 3; i++) {
        html += '<g transform="translate(' + (92 + i * 148) + ',176) scale(0.62)">' +
          canSVG(colors[i], names[i]) .replace('<svg class="can-svg"', '<svg width="200" height="340"') + '</g>';
      }
      illu.innerHTML = html;
    }
  }

  /* ── 3. Produktkarten aufbauen ── */
  var TORN_PATH = 'M0,60 L0,30 L36,36 L74,18 L118,32 L166,15 L224,38 L281,21 L332,34 L388,16 L451,40 L512,24 L568,35 L621,18 L688,42 L749,25 L806,37 L863,17 L926,36 L989,23 L1046,41 L1103,19 L1163,34 L1224,25 L1287,39 L1348,20 L1402,33 L1440,26 L1440,60 Z';

  function buildCards() {
    document.querySelectorAll('[data-card]').forEach(function (card) {
      var color = card.dataset.color;
      var name = card.dataset.name;
      var label = card.dataset.label;
      var facts = card.dataset.facts.split('|');
      card.innerHTML =
        '<div class="card-top">' +
        '<svg class="card-torn" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="' + TORN_PATH + '"/></svg>' +
        '<span class="card-label mono">' + label + '</span>' +
        '<button class="info-btn" aria-label="Nährwerte anzeigen" aria-expanded="false">i</button>' +
        '<ul class="nutri-tooltip">' + facts.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul>' +
        '<div class="card-can">' +
        canSVG(color, name) +
        '<svg class="card-drop" viewBox="0 0 40 52" aria-hidden="true"><path d="M20 4 C20 4 6 25 6 35 a14 14 0 0 0 28 0 C34 25 20 4 20 4 Z" fill="none" stroke="' + NAVY + '" stroke-width="3.5" stroke-linejoin="round"/></svg>' +
        '<svg class="card-drop card-drop-2" viewBox="0 0 40 52" aria-hidden="true"><path d="M20 4 C20 4 6 25 6 35 a14 14 0 0 0 28 0 C34 25 20 4 20 4 Z" fill="none" stroke="' + NAVY + '" stroke-width="3.5" stroke-linejoin="round"/></svg>' +
        '</div>' +
        '</div>' +
        '<div class="card-bottom"><h3>' + name + '</h3></div>';
    });

    // Tooltip-Toggle (nur einer offen)
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('.info-btn');
      document.querySelectorAll('.nutri-tooltip.is-open').forEach(function (tip) {
        if (!btn || tip !== btn.nextElementSibling) {
          tip.classList.remove('is-open');
          if (tip.previousElementSibling) tip.previousElementSibling.setAttribute('aria-expanded', 'false');
        }
      });
      if (btn) {
        var tip = btn.nextElementSibling;
        var open = tip.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      }
    });
  }

  /* ── 4. Text-Split: Headlines wortweise maskiert einblenden ── */
  function initSplit() {
    var els = document.querySelectorAll('[data-split]');
    els.forEach(function (el) {
      var words = el.textContent.trim().split(/\s+/);
      el.innerHTML = words.map(function (w, i) {
        return '<span class="w"><span class="wi" style="--d:' + (i * 70) + 'ms">' + w + '</span></span>';
      }).join(' ');
    });

    if (!('IntersectionObserver' in window) || reducedMotion) {
      els.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ── 5. Magnetischer Button-Hover (Text-Swap nach oben) ── */
  function initSwapButtons() {
    document.querySelectorAll('.btn-swap').forEach(function (btn) {
      var text = btn.dataset.text || btn.textContent.trim();
      btn.innerHTML = '<span class="swap"><span>' + text + '</span><span aria-hidden="true">' + text + '</span></span>';
    });
  }

  /* ── 6. Hero-Swiper + TAP + Sorten-Anzeige ── */
  function initHero() {
    if (typeof Swiper === 'undefined') return;
    var flavorName = document.getElementById('flavorName');
    var heroSwiper = new Swiper('.hero-swiper', {
      loop: true,
      speed: 650,
      grabCursor: true,
      keyboard: { enabled: true },
      on: {
        slideChange: function () {
          var slide = this.slides[this.activeIndex];
          if (slide && flavorName) flavorName.textContent = slide.dataset.flavor;
          // Headline der neuen Slide erneut wortweise einblenden
          var big = slide ? slide.querySelector('[data-split]') : null;
          if (big && !reducedMotion) {
            big.classList.remove('in');
            void big.offsetWidth;
            big.classList.add('in');
          }
        }
      }
    });
    var tap = document.querySelector('.tap-btn');
    if (tap) tap.addEventListener('click', function () { heroSwiper.slideNext(); });
    // Hero-Headline direkt beim Laden animieren
    document.querySelectorAll('.hero-slide [data-split]').forEach(function (el) {
      el.classList.add('in');
    });
  }

  /* ── 7. Produkt-Swiper (Mobile Karussell, Desktop Raster) + Tabs ── */
  function initProducts() {
    if (typeof Swiper === 'undefined') return;
    var swipers = [];
    document.querySelectorAll('.product-swiper').forEach(function (el) {
      swipers.push(new Swiper(el, {
        slidesPerView: 1.25,
        spaceBetween: 18,
        grabCursor: true,
        breakpoints: {
          640: { slidesPerView: 2.3, spaceBetween: 20 },
          1024: { slidesPerView: 4, spaceBetween: 24, allowTouchMove: false }
        }
      }));
    });

    var tabs = document.querySelectorAll('.tab');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) {
          t.classList.toggle('is-active', t === tab);
          t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
        });
        document.querySelectorAll('.product-panel').forEach(function (panel) {
          panel.classList.toggle('is-active', panel.dataset.panel === tab.dataset.tab);
        });
        swipers.forEach(function (s) { s.update(); });
      });
    });
  }

  /* ── 8. Mobile-Menü ── */
  function initMenu() {
    var burger = document.querySelector('.burger');
    var menu = document.getElementById('mobileMenu');
    if (!burger || !menu) return;
    function setOpen(open) {
      burger.classList.toggle('is-open', open);
      menu.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      menu.setAttribute('aria-hidden', open ? 'false' : 'true');
      burger.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
      document.body.style.overflow = open ? 'hidden' : '';
    }
    burger.addEventListener('click', function () {
      setOpen(!menu.classList.contains('is-open'));
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setOpen(false); });
    });
  }

  /* ── Start ── */
  document.addEventListener('DOMContentLoaded', function () {
    renderCans();
    buildCards();
    initSwapButtons();
    initSplit();
    initHero();
    initProducts();
    initMenu();
    initGrain();
  });
})();
