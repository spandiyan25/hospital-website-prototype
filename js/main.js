/* ==========================================================================
   main.js — bootstrap for every public page
   Runs after components/translations/navigation. Reads data-page on <body>
   to mark the current nav item, then wires up shared page behaviour.
   ========================================================================== */

(function () {
  'use strict';
  var HMS = window.HMS;
  var cfg = HMS.cfg;
  var $ = HMS.$, $$ = HMS.$$;

  /* ======================================================================
     1. BRAND COLOURS FROM CONFIG
     A rebrand is one edit in config.js — these are written onto :root so
     every component picks them up without touching CSS.
     ====================================================================== */
  function applyBrand() {
    if (!cfg.colors) return;
    var root = document.documentElement;
    Object.keys(cfg.colors).forEach(function (k) {
      root.style.setProperty(k, cfg.colors[k]);
    });
  }

  /* ======================================================================
     2. DOCUMENT HEAD — title suffix, noindex, structured data
     ====================================================================== */
  function applyHead() {
    /* Append the hospital name only when the title does not already carry it,
       so page titles never read "... Hospital | ... Hospital". */
    if (document.title.indexOf(cfg.shortName) === -1) {
      document.title = document.title + ' | ' + cfg.name;
    }

    if (cfg.site.noIndex && !$('meta[name="robots"]')) {
      var m = document.createElement('meta');
      m.name = 'robots';
      m.content = 'noindex, nofollow, noarchive';
      document.head.appendChild(m);
    }

    /* Hospital structured data, with demonstration values. Kept here rather
       than duplicated into every page's <head>. */
    if (!$('#ld-hospital')) {
      var a = cfg.address;
      var ld = {
        '@context': 'https://schema.org',
        '@type': 'Hospital',
        name: cfg.name,
        description: cfg.intro.short,
        slogan: cfg.tagline,
        foundingDate: String(cfg.established),
        telephone: cfg.phone.reception,
        email: cfg.email.general,
        address: {
          '@type': 'PostalAddress',
          streetAddress: a.line1 + ', ' + a.line2,
          addressLocality: a.city,
          addressRegion: a.state,
          postalCode: a.pincode,
          addressCountry: 'IN'
        },
        geo: { '@type': 'GeoCoordinates', latitude: a.lat, longitude: a.lng },
        openingHoursSpecification: [{
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '00:00', closes: '23:59',
          description: 'Emergency department, 24 hours'
        }],
        availableService: HMS.getSpecialities().map(function (s) {
          return { '@type': 'MedicalProcedure', name: s.name };
        }),
        disambiguatingDescription:
          'DEMONSTRATION DATA — this is a fictional hospital created for a website prototype. ' +
          'No service, statistic, accreditation or contact detail here is real.'
      };
      var script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = 'ld-hospital';
      script.textContent = JSON.stringify(ld, null, 2);
      document.head.appendChild(script);
    }
  }

  /* ======================================================================
     3. HERO — pausable image transition (never a decorative carousel:
     the headline and CTAs stay put, only the backdrop changes)
     ====================================================================== */
  function initHero() {
    var hero = $('.hero');
    if (!hero) return;
    var slides = $$('.hero__slide', hero);
    var dots = $$('.hero__dot', hero);
    var pause = $('.hero__pause', hero);
    if (slides.length < 2) { if (pause) pause.hidden = true; return; }

    var i = 0, timer = null;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var playing = !reduce;

    function show(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('is-active', k === i); });
      dots.forEach(function (d, k) { d.setAttribute('aria-current', k === i ? 'true' : 'false'); });
    }
    function start() {
      stop();
      timer = setInterval(function () { show(i + 1); }, 7000);
      playing = true;
      syncBtn();
    }
    function stop() {
      if (timer) clearInterval(timer);
      timer = null; playing = false; syncBtn();
    }
    function syncBtn() {
      if (!pause) return;
      pause.innerHTML = HMS.icon(playing ? 'pause' : 'play');
      pause.setAttribute('aria-label', HMS.i18n.t(playing ? 'hero.pause' : 'hero.play'));
      pause.setAttribute('aria-pressed', playing ? 'false' : 'true');
    }

    dots.forEach(function (d, k) {
      d.addEventListener('click', function () { show(k); stop(); });
    });
    if (pause) {
      pause.addEventListener('click', function () { playing ? stop() : start(); });
    }
    /* Pause while the tab is hidden — no point animating off-screen. */
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { if (timer) { clearInterval(timer); timer = null; } }
      else if (playing) start();
    });

    show(0);
    if (!reduce) start(); else syncBtn();
  }

  /* ======================================================================
     4. INFRASTRUCTURE SHOWCASE (tabbed image stage)
     ====================================================================== */
  function initInfraTabs() {
    var list = $('#infra-tabs');
    var stage = $('#infra-stage');
    if (!list || !stage) return;
    var tabs = $$('.infra-tab', list);
    var imgs = $$('.infra-stage__img', stage);
    var capWrap = $('#infra-caption');

    function select(n) {
      tabs.forEach(function (t, k) { t.setAttribute('aria-selected', k === n ? 'true' : 'false'); });
      imgs.forEach(function (im, k) { im.classList.toggle('is-active', k === n); });
      var f = HMS.getFacilities()[n];
      if (capWrap && f) {
        capWrap.innerHTML = '<h3>' + HMS.esc(f.name) + '</h3><p>' + HMS.esc(f.text) + '</p>';
      }
    }
    tabs.forEach(function (t, n) {
      t.addEventListener('click', function () { select(n); });
      t.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (n + 1) % tabs.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (n - 1 + tabs.length) % tabs.length;
        if (next !== null) { e.preventDefault(); select(next); tabs[next].focus(); }
      });
    });
    select(0);
  }

  /* ======================================================================
     5. GENERIC DEMO FORMS (enquiry, feedback, callback, job application)
     Everything is stored locally and surfaces in the admin dashboard.
     ====================================================================== */
  function initDemoForms() {
    $$('[data-demo-form]').forEach(function (form) {
      if (form.dataset.bound) return;
      form.dataset.bound = '1';
      HMS.bindLiveValidation(form);

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!HMS.validateForm(form)) {
          HMS.toast('Please check the form', 'Some fields need attention.', 'error');
          return;
        }
        var btn = $('button[type="submit"]', form);
        var original = btn ? btn.innerHTML : '';
        if (btn) {
          btn.classList.add('is-loading');
          btn.innerHTML = '<span class="spinner"></span> Submitting…';
        }

        var kind = form.dataset.demoForm;
        var payload = { id: 'x' + Date.now().toString(36), created: new Date().toISOString(), kind: kind };
        $$('input, select, textarea', form).forEach(function (f) {
          if (!f.name) return;
          payload[f.name] = f.type === 'checkbox' ? f.checked : f.value;
        });

        HMS.pretendLoad(620).then(function () {
          var storeKey = kind === 'feedback' ? 'feedback'
            : kind === 'application' ? 'applications' : 'enquiries';
          var all = HMS.store.get(storeKey, []);
          all.unshift(payload);
          HMS.store.set(storeKey, all);

          if (btn) { btn.classList.remove('is-loading'); btn.innerHTML = original; }
          form.reset();

          var target = $('#' + form.dataset.successTarget);
          if (target) {
            target.hidden = false;
            target.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
          HMS.toast(HMS.i18n.t('form.sent'), HMS.i18n.t('form.sentText'), 'success', 6500);
        });
      });
    });
  }

  /* ======================================================================
     6. ANCHOR OFFSET — sticky header must not cover the target heading
     ====================================================================== */
  function initAnchorOffset() {
    function jump(hash) {
      if (!hash || hash === '#') return;
      var target;
      try { target = document.querySelector(hash); } catch (e) { return; }
      if (!target) return;
      var top = target.getBoundingClientRect().top + window.scrollY -
        (parseInt(getComputedStyle(document.documentElement)
          .getPropertyValue('--header-h'), 10) || 120) - 16;
      window.scrollTo({ top: top, behavior: 'smooth' });
      /* Make the target programmatically focusable for screen readers. */
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }

    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var hash = a.getAttribute('href');
      if (hash === '#' || a.hasAttribute('data-no-smooth')) return;
      var target;
      try { target = document.querySelector(hash); } catch (err) { return; }
      if (!target) return;
      e.preventDefault();
      history.replaceState(null, '', hash);
      jump(hash);
    });

    if (window.location.hash) {
      setTimeout(function () { jump(window.location.hash); }, 240);
    }
  }

  /* ======================================================================
     7. LAZY IMAGES — native loading=lazy, plus a decode hint
     ====================================================================== */
  function initImages() {
    $$('img').forEach(function (im) {
      if (!im.hasAttribute('loading') && !im.dataset.eager) im.setAttribute('loading', 'lazy');
      if (!im.hasAttribute('decoding')) im.setAttribute('decoding', 'async');
      im.addEventListener('error', function () {
        /* Never leave a broken image icon on a hospital website. */
        if (im.dataset.fallbackApplied) return;
        im.dataset.fallbackApplied = '1';
        im.src = HMS.url('assets/images/brand/og-card.svg');
        im.alt = im.alt || 'Image unavailable';
      });
    });
  }

  /* ======================================================================
     8. PRINT HELPERS
     ====================================================================== */
  function initPrint() {
    $$('[data-print]').forEach(function (b) {
      b.addEventListener('click', function () { window.print(); });
    });
  }

  /* ======================================================================
     9. STATS BAND (built from config, so a client edit updates every page)
     ====================================================================== */
  HMS.renderStats = function (pick) {
    var list = cfg.stats.filter(function (s) {
      return !pick || pick.indexOf(s.id) !== -1;
    });
    return list.map(function (s) {
      return '<div class="stat">' +
        '<span class="stat__value" data-countup="' + s.value + '" data-suffix="' + s.suffix + '">' +
        HMS.fmt.num(s.value) + HMS.esc(s.suffix) + '</span>' +
        '<span class="stat__label">' + HMS.esc(HMS.i18n.field(s, 'label')) +
        (s.verified === false ? ' <span class="badge badge-demo" title="Demonstration figure — ' +
          'to be replaced with a verified number">demo</span>' : '') +
        '</span></div>';
    }).join('');
  };

  /* ======================================================================
     10. BOOT
     ====================================================================== */
  function boot() {
    applyBrand();
    HMS.renderChrome(document.body.dataset.page || '');
    applyHead();

    initHero();
    initInfraTabs();
    initDemoForms();
    initAnchorOffset();
    initImages();
    initPrint();

    HMS.initAccordions();
    HMS.initTabs();
    HMS.initReveal();
    HMS.initCountUp();
    HMS.initGallery();

    /* Page modules register themselves on HMS.pageInit. */
    if (typeof window.PAGE_INIT === 'function') {
      try { window.PAGE_INIT(); }
      catch (err) {
        console.error('Page init failed:', err);
        HMS.toast('Something went wrong on this page',
          'Part of this page could not load. Reloading usually fixes it.', 'error', 8000);
      }
    }

    /* Re-apply translations after page modules have injected their markup. */
    HMS.i18n.apply();
    HMS.initReveal();
    HMS.initCountUp();
    HMS.measureHeader();

    document.body.classList.add('is-ready');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
