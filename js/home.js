/* ==========================================================================
   home.js — homepage composition
   Fills the mount points in index.html from config and the demonstration
   dataset, so the homepage changes when the admin dashboard changes.
   ========================================================================== */

(function () {
  'use strict';
  var HMS = window.HMS;
  var cfg = HMS.cfg;
  var $ = HMS.$, $$ = HMS.$$;
  var icon = HMS.icon, esc = HMS.esc;

  /* ---------------- hero: emergency block, stats, trust rows ---------------- */
  function hero() {
    var emg = $('#hero-emergency');
    if (emg) {
      emg.innerHTML = icon('siren') +
        '<div><span class="hero__emergency-label" data-i18n="hero.emergencyLabel">' +
        '24-hour emergency helpline</span>' +
        '<a class="hero__emergency-num" href="' + HMS.fmt.telHref(cfg.phone.emergency) + '">' +
        esc(cfg.phone.emergencyLabel) + '</a></div>';
    }

    var stats = $('#hero-stats');
    if (stats) {
      stats.innerHTML = cfg.stats.filter(function (s) {
        return ['beds', 'icu', 'depts', 'doctors'].indexOf(s.id) !== -1;
      }).map(function (s) {
        return '<div class="stat"><span class="stat__value" data-countup="' + s.value +
          '" data-suffix="' + s.suffix + '">' + HMS.fmt.num(s.value) + esc(s.suffix) + '</span>' +
          '<span class="stat__label">' + esc(HMS.i18n.field(s, 'label')) + '</span></div>';
      }).join('');
    }

    var rows = $('#hero-panel-rows');
    if (rows) {
      rows.innerHTML =
        '<div class="hero__panel-row">' + icon('clock') + '<span>Emergency department open ' +
          esc(cfg.hours.emergency.toLowerCase()) + '</span></div>' +
        '<div class="hero__panel-row">' + icon('globe') + '<span>Consultations in Tamil and English</span></div>' +
        '<div class="hero__panel-row">' + icon('mapPin') + '<span>' + esc(cfg.address.city) + ', ' +
          esc(cfg.address.district) + '</span></div>';
    }

    /* Banner override saved from the admin dashboard. */
    var b = HMS.store.get('banner', null);
    if (b) {
      var map = { 'hero-eyebrow': 'eyebrow', 'hero-title': 'title', 'hero-text': 'text' };
      Object.keys(map).forEach(function (id) {
        var el = document.getElementById(id);
        if (el && b[map[id]]) { el.textContent = b[map[id]]; el.removeAttribute('data-i18n'); }
      });
      [['hero-cta1', 'cta1'], ['hero-cta2', 'cta2']].forEach(function (p) {
        var el = document.getElementById(p[0]);
        if (el && b[p[1]]) {
          var span = $('span', el) || el;
          span.textContent = b[p[1]];
          span.removeAttribute('data-i18n');
        }
      });
    }
  }

  /* ---------------- quick actions ---------------- */
  function quickActions() {
    var mount = $('#quick-actions');
    if (!mount) return;
    var items = [
      { k: 'doctor', icon: 'userSearch', href: 'pages/doctors.html' },
      { k: 'book', icon: 'calendar', href: 'pages/appointment.html' },
      { k: 'emergency', icon: 'siren', href: 'pages/emergency.html', emergency: true },
      { k: 'checkup', icon: 'shield', href: 'pages/health-packages.html' },
      { k: 'reports', icon: 'download', href: 'pages/patient-portal.html' },
      { k: 'directions', icon: 'directions', href: cfg.address.directionsUrl, external: true }
    ];
    mount.innerHTML = items.map(function (it) {
      return '<a class="quick-action' + (it.emergency ? ' quick-action--emergency' : '') + '" href="' +
        (it.external ? esc(it.href) : HMS.url(it.href)) + '"' +
        (it.external ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' +
        '<span class="quick-action__icon">' + icon(it.icon) + '</span>' +
        '<span class="quick-action__label" data-i18n="qa.' + it.k + '">' +
          esc(HMS.i18n.t('qa.' + it.k)) + '</span>' +
        '<span class="quick-action__sub" data-i18n="qa.' + it.k + 'Sub">' +
          esc(HMS.i18n.t('qa.' + it.k + 'Sub')) + '</span></a>';
    }).join('');
  }

  /* ---------------- centres of excellence ---------------- */
  function coe() {
    var mount = $('#coe-grid');
    if (!mount) return;
    var list = HMS.getSpecialities().filter(function (s) { return s.coe; })
      .sort(function (a, b) { return (a.coeOrder || 99) - (b.coeOrder || 99); })
      .slice(0, 6);

    if (!list.length) {
      mount.innerHTML = '<p class="summary-empty">No department is currently marked as a Centre of ' +
        'Excellence. Mark one in the admin dashboard and it will appear here.</p>';
      return;
    }

    var imgFor = {
      cardiology: 'cardiology', orthopaedics: 'orthopaedics', neurology: 'neurology',
      obgyn: 'obgyn', oncology: 'oncology', emergency: 'emergency-coe'
    };

    mount.innerHTML = list.map(function (s, i) {
      var img = 'assets/images/facility/' + (imgFor[s.id] || 'consult') + '.svg';
      return '<a class="coe-card' + (i === 0 ? ' coe-card--feature' : '') + '" href="' +
        HMS.url('pages/speciality-details.html?s=' + s.id) + '">' +
        '<span class="coe-card__bg"><img src="' + HMS.url(img) + '" alt="" width="1200" height="800"></span>' +
        '<span class="coe-card__body">' +
          '<span class="coe-card__icon">' + icon(s.icon) + '</span>' +
          '<span class="coe-card__title">' + esc(HMS.i18n.field(s, 'name')) + '</span>' +
          '<span class="coe-card__text">' + esc(HMS.i18n.field(s, 'short')) + '</span>' +
          '<span class="coe-card__more">Explore the department ' + icon('arrowRight') + '</span>' +
        '</span></a>';
    }).join('');
  }

  /* ---------------- about + vision/mission ---------------- */
  function about() {
    var long = $('#about-long');
    if (long) long.textContent = cfg.intro.long;

    var quote = $('#about-quote');
    if (quote) {
      quote.innerHTML = esc(cfg.intro.philosophy) +
        '<cite>Our patient-centric philosophy</cite>';
    }

    var bv = $('#about-badge-value'), bl = $('#about-badge-label');
    var est = cfg.established;
    if (bv) bv.textContent = String(est);
    if (bl) bl.textContent = 'Serving the district since ' + est;

    var vm = $('#vision-mission');
    if (vm) {
      vm.innerHTML =
        '<div class="vm-card"><span class="vm-card__num" aria-hidden="true">01</span>' +
          '<h3>Our vision</h3><p>' + esc(HMS.i18n.lang === 'ta' ? cfg.visionTa : cfg.vision) + '</p></div>' +
        '<div class="vm-card"><span class="vm-card__num" aria-hidden="true">02</span>' +
          '<h3>Our mission</h3><ul class="check-list check-list--teal mt-2">' +
          cfg.mission.map(function (m) {
            return '<li>' + icon('check') + '<span class="text-sm">' + esc(m) + '</span></li>';
          }).join('') + '</ul></div>';
    }
  }

  /* ---------------- stats band ---------------- */
  function stats() {
    var mount = $('#stats-band');
    if (!mount) return;
    mount.innerHTML = HMS.renderStats(['beds', 'depts', 'ot', 'patients']);
  }

  /* ---------------- infrastructure showcase ---------------- */
  function infra() {
    var tabs = $('#infra-tabs'), stage = $('#infra-stage');
    if (!tabs || !stage) return;
    var list = HMS.getFacilities().slice(0, 7);

    tabs.innerHTML = list.map(function (f, i) {
      return '<li role="presentation"><button class="infra-tab" type="button" role="tab" ' +
        'aria-selected="' + (i === 0 ? 'true' : 'false') + '" aria-controls="infra-stage" ' +
        'id="infra-tab-' + i + '">' +
        '<span class="infra-tab__title">' + esc(f.name) + '</span>' +
        '<span class="infra-tab__meta">' + esc(f.meta) + '</span></button></li>';
    }).join('');

    stage.innerHTML = list.map(function (f, i) {
      return '<div class="infra-stage__img' + (i === 0 ? ' is-active' : '') + '">' +
        '<img src="' + HMS.url(f.image) + '" alt="Placeholder illustration: ' + esc(f.name) +
        '" width="1200" height="800"></div>';
    }).join('');
  }

  /* ---------------- packages ---------------- */
  function packages() {
    var mount = $('#pkg-home');
    if (!mount) return;
    var all = HMS.getPackages();
    var featured = all.filter(function (p) { return p.featured; });
    var rest = all.filter(function (p) { return !p.featured; });
    var pick = featured.concat(rest).slice(0, 3);
    mount.innerHTML = pick.map(function (p) {
      return HMS.packageCard(p, { compare: false });
    }).join('');
  }

  /* ---------------- testimonials ---------------- */
  function testimonials() {
    var track = $('#testimonial-track');
    if (!track) return;
    track.innerHTML = HMS.getTestimonials().map(function (t) {
      return '<div class="carousel__slide"><article class="testimonial">' +
        icon('quote', 'testimonial__quote-mark') +
        '<p class="testimonial__text">' + esc(t.text) + '</p>' +
        '<div class="testimonial__who">' +
          '<img class="testimonial__avatar" src="' + HMS.url('assets/images/doctors/patient-avatar.svg') +
            '" alt="" width="44" height="44">' +
          '<div><span class="testimonial__name">' + esc(t.name) + '</span>' +
          '<span class="testimonial__detail">' + esc(t.detail) + '</span></div>' +
        '</div></article></div>';
    }).join('');
  }

  /* ---------------- insurance ---------------- */
  function insurance() {
    var wall = $('#insurance-wall');
    var ins = HMS.data.insurance;
    if (wall) {
      var all = ins.government.concat(ins.insurers, ins.tpas);
      wall.innerHTML = all.map(function (o) {
        return '<div class="logo-tile">' + icon('shield') +
          '<span class="logo-tile__name">' + esc(o.name) + '</span>' +
          '<span class="logo-tile__type">' + esc(o.type) + '</span></div>';
      }).join('');
    }
    var dis = $('#insurance-disclaimer');
    if (dis) dis.innerHTML = icon('alert') + '<div>' + esc(ins.disclaimer) + '</div>';
  }

  /* ---------------- health library ---------------- */
  function library() {
    var chips = $('#library-chips');
    var grid = $('#library-grid');
    var arts = HMS.getArticles().filter(function (a) { return a.status === 'published'; });

    if (chips) {
      var cats = [];
      arts.forEach(function (a) { if (cats.indexOf(a.category) === -1) cats.push(a.category); });
      chips.innerHTML = cats.slice(0, 7).map(function (c) {
        return '<a class="chip" href="' +
          HMS.url('pages/health-library.html?cat=' + encodeURIComponent(c)) + '">' + esc(c) + '</a>';
      }).join('');
    }

    if (grid) {
      var featured = arts.filter(function (a) { return a.featured; });
      var pick = featured.concat(arts.filter(function (a) { return !a.featured; })).slice(0, 3);
      grid.innerHTML = pick.map(function (a) {
        return '<article class="card card--hover">' +
          '<a class="card-link" href="' + HMS.url('pages/article.html?a=' + a.id) + '">' +
            '<span>Read: ' + esc(a.title) + '</span></a>' +
          '<div class="card__media ratio-16-9">' +
            '<img src="' + HMS.url(a.image) + '" alt="" width="800" height="500">' +
            '<span class="card__media-tag">' + esc(a.category) + '</span></div>' +
          '<div class="card__body">' +
            '<h3 class="card__title" style="font-size:var(--fs-h4)">' + esc(a.title) + '</h3>' +
            '<p class="card__text">' + esc(a.excerpt) + '</p>' +
            '<div class="card__foot"><div class="card__meta">' +
              '<span class="card__meta-item">' + icon('user') + esc(a.author) + '</span>' +
              '<span class="card__meta-item">' + icon('clock') + a.readMins + ' min read</span>' +
            '</div></div>' +
          '</div></article>';
      }).join('');
    }
  }

  /* ---------------- location ---------------- */
  function location() {
    var tiles = $('#contact-tiles');
    var a = cfg.address;
    if (tiles) {
      var items = [
        { icon: 'mapPin', label: 'Address',
          value: a.line1 + ', ' + a.line2 + '<br>' + a.city + ', ' + a.district + '<br>' +
            a.state + ' ' + a.pincode },
        { icon: 'directions', label: 'Landmark', value: a.landmark },
        { icon: 'siren', label: 'Emergency, 24 hours',
          value: '<a href="' + HMS.fmt.telHref(cfg.phone.emergency) + '">' +
            esc(cfg.phone.emergencyLabel) + '</a>' },
        { icon: 'ambulance', label: 'Ambulance',
          value: '<a href="' + HMS.fmt.telHref(cfg.phone.ambulance) + '">' +
            esc(cfg.phone.ambulanceLabel) + '</a>' },
        { icon: 'phone', label: 'Appointments',
          value: '<a href="' + HMS.fmt.telHref(cfg.phone.appointment) + '">' +
            esc(cfg.phone.appointmentLabel) + '</a>' },
        { icon: 'clock', label: 'Outpatient hours',
          value: esc(cfg.hours.opd) + '<br>' + esc(cfg.hours.opdSunday) },
        { icon: 'users', label: 'Visiting hours', value: esc(cfg.hours.visiting) }
      ];
      tiles.innerHTML = items.map(function (it) {
        return '<div class="contact-tile"><span class="contact-tile__icon">' + icon(it.icon) + '</span>' +
          '<div><p class="contact-tile__label">' + esc(it.label) + '</p>' +
          '<p class="contact-tile__value">' + it.value + '</p></div></div>';
      }).join('');
    }

    var overlay = $('#map-overlay');
    if (overlay) {
      overlay.innerHTML = '<div><strong class="text-sm">' + esc(cfg.name) + '</strong>' +
        '<p class="text-xs muted">' + esc(a.city) + ', ' + esc(a.state) + ' ' + esc(a.pincode) + '</p></div>' +
        '<a class="btn btn-accent btn-sm" href="' + esc(a.directionsUrl) + '" target="_blank" ' +
        'rel="noopener noreferrer">' + icon('directions') + ' Get directions</a>';
    }
  }

  /* ---------------- boot ---------------- */
  window.PAGE_INIT = function () {
    hero();
    quickActions();
    coe();
    about();
    stats();
    infra();
    packages();
    testimonials();
    insurance();
    library();
    location();

    HMS.renderFeaturedDoctors('#doctor-track', 8);
    HMS.initCarousel('#doctor-carousel');
    HMS.initCarousel('#testimonial-carousel');

    /* Re-render the data-driven sections if the admin dashboard changes
       something in another tab or earlier in this session. */
    document.addEventListener('hms:store', HMS.debounce(function (e) {
      var k = e.detail && e.detail.key;
      if (['doctors', 'specialities', 'packages', 'articles', 'facilities',
        'testimonials', 'banner', '*'].indexOf(k) === -1) return;
      coe(); packages(); library(); infra(); testimonials();
      HMS.renderFeaturedDoctors('#doctor-track', 8);
      HMS.i18n.apply();
    }, 220));
  };
})();
