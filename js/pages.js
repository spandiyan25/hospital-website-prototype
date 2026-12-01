/* ==========================================================================
   pages.js — per-page controllers, dispatched by what is on the page
   --------------------------------------------------------------------------
   main.js calls window.PAGE_INIT once the shared chrome is in place. This
   file registers that function and routes to the right controller by looking
   for the mount points each page declares, so no page needs its own script
   tag or inline JavaScript.
   ========================================================================== */

(function () {
  'use strict';
  var HMS = window.HMS;
  var cfg = HMS.cfg;
  var $ = HMS.$, $$ = HMS.$$;
  var icon = HMS.icon, esc = HMS.esc;
  var appt = HMS.appt;

  /* ======================================================================
     SHARED HELPERS
     ====================================================================== */

  /* Pages declare icons declaratively: <span data-icon="heart"></span> */
  function fillIcons(root) {
    $$('[data-icon]', root || document).forEach(function (n) {
      if (n.dataset.iconDone) return;
      n.dataset.iconDone = '1';
      n.innerHTML = icon(n.dataset.icon);
    });
  }

  function telBtn(label, number, cls) {
    return '<a class="btn ' + (cls || 'btn-outline') + '" href="' + HMS.fmt.telHref(number) + '">' +
      icon('phone') + ' ' + esc(label) + '</a>';
  }

  function visionMission(mount) {
    if (!mount) return;
    mount.innerHTML =
      '<div class="vm-card"><span class="vm-card__num" aria-hidden="true">01</span>' +
        '<h3>Our vision</h3><p>' +
        esc(HMS.i18n.lang === 'ta' ? cfg.visionTa : cfg.vision) + '</p></div>' +
      '<div class="vm-card"><span class="vm-card__num" aria-hidden="true">02</span>' +
        '<h3>Our mission</h3><ul class="check-list check-list--teal mt-2">' +
        cfg.mission.map(function (m) {
          return '<li>' + icon('check') + '<span class="text-sm">' + esc(m) + '</span></li>';
        }).join('') + '</ul></div>';
  }

  function chairmanMessage(mount) {
    if (!mount) return;
    var c = HMS.data.leadership.filter(function (l) { return l.id === 'chairman'; })[0];
    if (!c) return;
    mount.innerHTML = '<div class="editorial">' +
      '<div><blockquote class="quote-band">' + esc(c.message) +
        '<cite>' + esc(c.name) + ' &middot; ' + esc(c.role) + '</cite></blockquote>' +
        '<p class="text-sm muted mt-6">' + esc(c.bio) + '</p></div>' +
      '<div class="editorial__media"><div class="editorial__media-main" style="aspect-ratio:1/1">' +
        '<img src="' + HMS.url(c.photo) + '" alt="Portrait placeholder for ' + esc(c.name) +
        '" width="480" height="560"></div></div></div>';
  }

  function emptyState(iconKey, title, text, btnHtml) {
    return '<div class="empty-state"><div class="empty-state__icon">' + icon(iconKey) + '</div>' +
      '<h3>' + esc(title) + '</h3><p>' + esc(text) + '</p>' + (btnHtml || '') + '</div>';
  }

  /* ======================================================================
     SPECIALITIES — index
     ====================================================================== */
  function specialitiesPage() {
    var azMount = $('#spec-az');
    if (!azMount) return;
    var band = $('#coe-band');
    var count = $('#spec-count');
    var q = '';

    var emg = $('#spec-emg');
    if (emg) {
      emg.innerHTML = icon('siren') + ' Emergency ' + esc(cfg.phone.emergencyLabel);
      emg.href = HMS.fmt.telHref(cfg.phone.emergency);
    }

    function matches(s) {
      if (!q) return true;
      var hay = (s.name + ' ' + s.short + ' ' + (s.conditions || []).join(' ') + ' ' +
        (s.services || []).join(' ')).toLowerCase();
      return hay.indexOf(q) !== -1;
    }

    function paint() {
      var all = HMS.getSpecialities();
      var list = all.filter(matches);

      if (band) {
        var coe = all.filter(function (s) { return s.coe && matches(s); })
          .sort(function (a, b) { return (a.coeOrder || 99) - (b.coeOrder || 99); });
        band.innerHTML = coe.length
          ? '<p class="eyebrow">Centres of Excellence</p><div class="grid grid-3">' +
            coe.map(function (s) {
              return '<a class="icon-card" href="' +
                HMS.url('pages/speciality-details.html?s=' + s.id) + '">' +
                '<span class="icon-card__icon">' + icon(s.icon) + '</span>' +
                '<h3>' + esc(s.name) + '</h3><p>' + esc(s.short) + '</p></a>';
            }).join('') + '</div>'
          : '';
      }

      if (count) {
        count.innerHTML = '<strong>' + list.length + '</strong> department' +
          (list.length === 1 ? '' : 's') + (q ? ' match your search' : '');
      }

      if (!list.length) {
        azMount.innerHTML = emptyState('search', 'No department matches that search',
          'Try a condition name such as "stone", "asthma" or "pregnancy".');
        return;
      }

      /* Group A–Z by first letter. */
      var groups = {};
      list.slice().sort(function (a, b) { return a.name.localeCompare(b.name); })
        .forEach(function (s) {
          var L = s.name[0].toUpperCase();
          (groups[L] = groups[L] || []).push(s);
        });

      azMount.innerHTML = Object.keys(groups).sort().map(function (L) {
        return '<div class="spec-az__group"><p class="spec-az__letter">' + L + '</p>' +
          groups[L].map(function (s) {
            var n = HMS.doctorsBySpec(s.id).length;
            return '<a class="spec-row" href="' +
              HMS.url('pages/speciality-details.html?s=' + s.id) + '">' +
              '<span class="spec-row__icon">' + icon(s.icon) + '</span>' +
              '<span class="spec-row__body">' +
                '<span class="spec-row__name">' + esc(HMS.i18n.field(s, 'name')) +
                (s.coe ? ' <span class="badge badge-gold">Centre of Excellence</span>' : '') + '</span>' +
                '<span class="spec-row__meta">' + esc(s.short) + '</span>' +
                '<span class="spec-row__meta">' + n + ' consultant' + (n === 1 ? '' : 's') +
                ' &middot; ' + (s.conditions || []).length + ' conditions listed</span>' +
              '</span>' +
              '<span class="spec-row__arrow">' + icon('chevronRight') + '</span></a>';
          }).join('') + '</div>';
      }).join('');
    }

    var qi = $('#spec-q');
    if (qi) qi.addEventListener('input', HMS.debounce(function () {
      q = qi.value.trim().toLowerCase(); paint();
    }, 200));

    document.addEventListener('hms:store', HMS.debounce(function (e) {
      if (e.detail && ['specialities', 'doctors', '*'].indexOf(e.detail.key) !== -1) paint();
    }, 200));

    paint();
  }

  /* ======================================================================
     SPECIALITY DETAIL
     ====================================================================== */
  function specialityDetail() {
    var mount = $('#spec-detail');
    if (!mount) return;
    var s = HMS.specById(HMS.param('s'));
    var heroMount = $('#spec-hero');
    var crumbs = $('#spec-crumbs');

    if (!s) {
      if (heroMount) heroMount.innerHTML = '';
      mount.innerHTML = emptyState('grid', 'Department not found',
        'This department may have been removed in the admin dashboard, or the link may be incomplete.',
        '<a class="btn btn-accent" href="' + HMS.url('pages/specialities.html') + '">' +
        'See all 21 departments</a>');
      return;
    }

    document.title = s.name + ' — Department | ' + cfg.name;
    var docs = HMS.doctorsBySpec(s.id);
    var related = (s.related || []).map(HMS.specById).filter(Boolean);

    if (heroMount) {
      heroMount.innerHTML =
        '<section class="page-hero"><div class="container page-hero__inner">' +
          '<p class="eyebrow">' + (s.coe ? 'Centre of Excellence' : 'Department') + '</p>' +
          '<h1>' + esc(HMS.i18n.field(s, 'name')) + '</h1>' +
          '<p>' + esc(HMS.i18n.field(s, 'short')) + '</p>' +
          '<div class="cluster mt-6">' +
            '<a class="btn btn-accent" href="' + HMS.url('pages/appointment.html?spec=' + s.id) + '">' +
              icon('calendar') + ' Book in this department</a>' +
            (docs.length ? '<a class="btn btn-on-dark" href="' +
              HMS.url('pages/doctors.html?spec=' + s.id) + '">' + icon('userSearch') + ' ' +
              docs.length + ' consultant' + (docs.length === 1 ? '' : 's') + '</a>' : '') +
          '</div>' +
        '</div></section>';
    }

    if (crumbs) {
      crumbs.innerHTML = HMS.breadcrumb([
        { label: 'Home', href: 'index.html' },
        { label: 'Specialities', href: 'pages/specialities.html' },
        { label: s.name }
      ]);
    }

    mount.innerHTML =
      '<div class="spec-layout">' +
        '<div>' +
          '<div class="clinical-flag mb-6">' + icon('alert') +
            '<span>Department content is demonstration material and is pending review by the ' +
            'hospital’s clinicians</span></div>' +

          '<h2>Overview</h2>' +
          (s.overview || []).map(function (p) {
            return '<p class="lead">' + esc(p) + '</p>';
          }).join('') +

          (s.conditions && s.conditions.length
            ? '<h2 class="mt-10">Conditions commonly treated</h2>' +
              '<div class="condition-grid mt-4">' + s.conditions.map(function (c) {
                return '<span class="condition-item">' + icon('check') + '<span>' + esc(c) +
                  '</span></span>';
              }).join('') + '</div>' : '') +

          (s.services && s.services.length
            ? '<h2 class="mt-10">Services available</h2>' +
              '<ul class="check-list check-list--teal mt-4">' + s.services.map(function (c) {
                return '<li>' + icon('check') + '<span>' + esc(c) + '</span></li>';
              }).join('') + '</ul>' : '') +

          (s.facilities && s.facilities.length
            ? '<h2 class="mt-10">Facilities supporting this department</h2>' +
              '<div class="kv-grid mt-4">' + s.facilities.map(function (f) {
                return '<div class="kv"><p class="kv__v" style="font-size:var(--fs-body)">' +
                  esc(f) + '</p></div>';
              }).join('') + '</div>' : '') +

          (docs.length
            ? '<h2 class="mt-10">Consultants in this department</h2>' +
              '<div class="grid grid-2 mt-4">' + docs.map(HMS.doctorCard).join('') + '</div>'
            : '<h2 class="mt-10">Consultants</h2>' +
              '<div class="alert alert-info">' + icon('info') +
              '<div>No consultant is listed for this department in the demonstration data. It may be ' +
              'staffed by referral or run as an inpatient service. Call ' +
              esc(cfg.phone.appointmentLabel) + ' and the desk will arrange a consultation.</div></div>') +

          (s.prep && s.prep.length
            ? '<h2 class="mt-10">Preparing for your visit</h2>' +
              '<div class="clinical-flag mb-4">' + icon('alert') +
              '<span data-i18n="lbl.pendingReview">Pending clinical review</span></div>' +
              '<ul class="check-list mt-4">' + s.prep.map(function (c) {
                return '<li>' + icon('info') + '<span>' + esc(c) + '</span></li>';
              }).join('') + '</ul>' : '') +

          (s.faqs && s.faqs.length
            ? '<h2 class="mt-10">Frequently asked questions</h2><div class="accordion mt-4">' +
              s.faqs.map(function (f, i) {
                return '<div class="accordion__item">' +
                  '<button class="accordion__btn" type="button" aria-expanded="' +
                    (i === 0 ? 'true' : 'false') + '" aria-controls="specfaq-' + i + '">' +
                    '<span>' + esc(f.q) + '</span>' +
                    '<span class="accordion__btn-icon">' + icon('chevronDown') + '</span></button>' +
                  '<div class="accordion__panel" id="specfaq-' + i + '"' +
                    (i === 0 ? '' : ' style="height:0"') + '>' +
                    '<div class="accordion__panel-inner"><p>' + esc(f.a) + '</p></div></div></div>';
              }).join('') + '</div>' : '') +

          (related.length
            ? '<h2 class="mt-10">Related departments</h2><div class="grid grid-2 mt-4">' +
              related.map(function (r) {
                return '<a class="icon-card" href="' +
                  HMS.url('pages/speciality-details.html?s=' + r.id) + '">' +
                  '<span class="icon-card__icon">' + icon(r.icon) + '</span>' +
                  '<h3>' + esc(r.name) + '</h3><p>' + esc(r.short) + '</p></a>';
              }).join('') + '</div>' : '') +
        '</div>' +

        '<aside class="sticky-aside">' +
          '<div class="panel">' +
            '<h2 style="font-size:var(--fs-h4)">Book in ' + esc(s.name) + '</h2>' +
            '<p class="text-sm muted mt-2">Choose a consultant and a time. Slot availability is live.</p>' +
            '<a class="btn btn-accent btn-block mt-4" href="' +
              HMS.url('pages/appointment.html?spec=' + s.id) + '">' + icon('calendar') +
              ' Book an appointment</a>' +
            '<a class="btn btn-outline btn-block mt-2" href="' +
              HMS.fmt.telHref(cfg.phone.appointment) + '">' + icon('phone') + ' ' +
              esc(cfg.phone.appointmentLabel) + '</a>' +
            '<hr><p class="text-xs muted">Outpatient hours: ' + esc(cfg.hours.opd) + '<br>' +
              esc(cfg.hours.opdSunday) + '</p>' +
          '</div>' +
          '<div class="panel panel--sunk mt-4">' +
            '<h2 style="font-size:var(--fs-h4)">Is it urgent?</h2>' +
            '<p class="text-sm muted mt-2">The emergency department is open 24 hours and takes no ' +
              'appointments. Patients are seen by clinical urgency.</p>' +
            '<a class="btn btn-emergency btn-block mt-4" href="' +
              HMS.fmt.telHref(cfg.phone.emergency) + '">' + icon('siren') + ' ' +
              esc(cfg.phone.emergencyLabel) + '</a>' +
            '<a class="btn-link mt-4" href="' + HMS.url('pages/emergency.html') + '">' +
              'Is this an emergency? ' + icon('arrowRight') + '</a>' +
          '</div>' +
        '</aside>' +
      '</div>';

    HMS.initAccordions(mount);
  }

  /* ======================================================================
     CENTRES OF EXCELLENCE page
     ====================================================================== */
  function coeFull() {
    var mount = $('#coe-full');
    if (!mount) return;
    var list = HMS.getSpecialities().filter(function (s) { return s.coe; })
      .sort(function (a, b) { return (a.coeOrder || 99) - (b.coeOrder || 99); });

    if (!list.length) {
      mount.innerHTML = emptyState('award', 'No Centre of Excellence is currently marked',
        'Mark a department as a Centre of Excellence in the admin dashboard and it will appear here.');
      return;
    }

    mount.innerHTML = '<div class="stack" style="gap:var(--s-10)">' + list.map(function (s, i) {
      var docs = HMS.doctorsBySpec(s.id);
      var imgFor = { cardiology: 'cardiology', orthopaedics: 'orthopaedics', neurology: 'neurology',
        obgyn: 'obgyn', oncology: 'oncology', emergency: 'emergency-coe' };
      return '<article class="editorial' + (i % 2 ? ' editorial--reverse' : '') + '">' +
        '<div><p class="eyebrow">Centre of Excellence ' + ('0' + (i + 1)).slice(-2) + '</p>' +
          '<h2>' + esc(s.name) + '</h2>' +
          '<p class="lead">' + esc(s.short) + '</p>' +
          '<p>' + esc((s.overview || [''])[0]) + '</p>' +
          '<div class="kv-grid mt-6">' +
            '<div class="kv"><p class="kv__k">Consultants</p><p class="kv__v">' + docs.length + '</p></div>' +
            '<div class="kv"><p class="kv__k">Conditions treated</p><p class="kv__v">' +
              (s.conditions || []).length + '</p></div>' +
            '<div class="kv"><p class="kv__k">Services</p><p class="kv__v">' +
              (s.services || []).length + '</p></div>' +
          '</div>' +
          '<div class="cluster mt-6">' +
            '<a class="btn btn-outline" href="' +
              HMS.url('pages/speciality-details.html?s=' + s.id) + '">Department detail</a>' +
            '<a class="btn btn-accent" href="' +
              HMS.url('pages/appointment.html?spec=' + s.id) + '">' + icon('calendar') + ' Book</a>' +
          '</div></div>' +
        '<div class="editorial__media"><div class="editorial__media-main">' +
          '<img src="' + HMS.url('assets/images/facility/' + (imgFor[s.id] || 'consult') + '.svg') +
          '" alt="Placeholder illustration for ' + esc(s.name) + '" width="1200" height="800">' +
          '</div></div></article>';
    }).join('') + '</div>';
  }

  /* ======================================================================
     HEALTH LIBRARY
     ====================================================================== */
  function libraryPage() {
    var grid = $('#lib-grid');
    if (!grid) return;
    var state = { q: '', cat: HMS.param('cat') || '' };
    var countEl = $('#lib-count');

    function cats() {
      var out = [];
      HMS.getArticles().forEach(function (a) {
        if (a.status === 'published' && out.indexOf(a.category) === -1) out.push(a.category);
      });
      return out.sort();
    }

    function paintChips() {
      var wrap = $('#lib-cats');
      if (!wrap) return;
      wrap.innerHTML = '<button class="chip" type="button" data-cat="" aria-pressed="' +
        (state.cat ? 'false' : 'true') + '">All</button>' +
        cats().map(function (c) {
          return '<button class="chip" type="button" data-cat="' + esc(c) + '" aria-pressed="' +
            (state.cat === c ? 'true' : 'false') + '">' + esc(c) + '</button>';
        }).join('');
      $$('[data-cat]', wrap).forEach(function (b) {
        b.addEventListener('click', function () {
          state.cat = b.dataset.cat; paintChips(); paint();
        });
      });
    }

    function paint() {
      var list = HMS.getArticles().filter(function (a) {
        if (a.status !== 'published') return false;
        if (state.cat && a.category !== state.cat) return false;
        if (!state.q) return true;
        var hay = (a.title + ' ' + a.excerpt + ' ' + a.category + ' ' +
          (a.tags || []).join(' ')).toLowerCase();
        return hay.indexOf(state.q) !== -1;
      }).sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); });

      if (countEl) {
        countEl.innerHTML = '<strong>' + list.length + '</strong> article' +
          (list.length === 1 ? '' : 's') + (state.cat ? ' in ' + esc(state.cat) : '');
      }

      if (!list.length) {
        grid.innerHTML = '<div style="grid-column:1/-1">' +
          emptyState('search', 'No articles match', 'Try a broader term, or clear the filters.') + '</div>';
        return;
      }

      grid.innerHTML = list.map(function (a) {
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
              '<span class="card__meta-item">' + icon('clock') + a.readMins + ' min</span>' +
              '<span class="card__meta-item">' + icon('calendar') + HMS.fmt.date(a.date, true) + '</span>' +
            '</div></div></div></article>';
      }).join('');
      HMS.initReveal(grid);
    }

    var qi = $('#lib-q');
    if (qi) qi.addEventListener('input', HMS.debounce(function () {
      state.q = qi.value.trim().toLowerCase(); paint();
    }, 200));
    var clear = $('#lib-clear');
    if (clear) clear.addEventListener('click', function () {
      state = { q: '', cat: '' };
      if (qi) qi.value = '';
      paintChips(); paint();
    });

    document.addEventListener('hms:store', HMS.debounce(function (e) {
      if (e.detail && ['articles', '*'].indexOf(e.detail.key) !== -1) { paintChips(); paint(); }
    }, 200));

    paintChips();
    paint();
  }

  /* ======================================================================
     ARTICLE
     ====================================================================== */
  function articlePage() {
    var mount = $('#article');
    if (!mount) return;
    var a = HMS.articleById(HMS.param('a'));
    var crumbs = $('#article-crumbs');

    if (!a || a.status !== 'published') {
      mount.innerHTML = emptyState('fileText', 'Article not available',
        a ? 'This article is currently a draft in the admin dashboard.'
          : 'This article may have been removed, or the link may be incomplete.',
        '<a class="btn btn-accent" href="' + HMS.url('pages/health-library.html') + '">' +
        'Browse the health library</a>');
      return;
    }

    document.title = a.title + ' | ' + cfg.name;
    if (crumbs) {
      crumbs.innerHTML = HMS.breadcrumb([
        { label: 'Home', href: 'index.html' },
        { label: 'Health Library', href: 'pages/health-library.html' },
        { label: a.category }
      ]);
    }

    var headings = [];
    var bodyHtml = (a.body || []).map(function (b, i) {
      if (b.h2) {
        var id = 'h-' + i;
        headings.push({ id: id, text: b.h2 });
        return '<h2 id="' + id + '">' + esc(b.h2) + '</h2>';
      }
      if (b.h3) return '<h3>' + esc(b.h3) + '</h3>';
      if (b.ul) {
        return '<ul>' + b.ul.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul>';
      }
      return '<p>' + esc(b.p || '') + '</p>';
    }).join('');

    var spec = a.spec ? HMS.specById(a.spec) : null;
    var related = HMS.getArticles().filter(function (x) {
      return x.id !== a.id && x.status === 'published' &&
        (x.category === a.category || x.spec === a.spec);
    }).slice(0, 3);

    mount.innerHTML =
      '<div class="spec-layout">' +
        '<article>' +
          '<p class="article-card__cat">' + esc(a.category) + '</p>' +
          '<h1>' + esc(a.title) + '</h1>' +
          '<div class="article-meta mt-4">' +
            '<span>' + icon('user') + ' ' + esc(a.author) + '</span>' +
            '<span>' + icon('calendar') + ' ' + HMS.fmt.date(a.date) + '</span>' +
            '<span>' + icon('clock') + ' ' + a.readMins + ' minute read</span>' +
          '</div>' +
          '<div class="clinical-flag mt-6">' + icon('alert') +
            '<span>Demonstration content — pending clinical review</span></div>' +
          '<div class="card__media ratio-16-9 mt-6" style="border-radius:var(--r-lg);overflow:hidden">' +
            '<img src="' + HMS.url(a.image) + '" alt="" width="800" height="500" data-eager></div>' +
          '<p class="lead mt-8">' + esc(a.excerpt) + '</p>' +
          '<div class="article-body mt-8">' + bodyHtml + '</div>' +

          (a.tags && a.tags.length
            ? '<div class="cluster mt-10">' + a.tags.map(function (t) {
              return '<span class="chip chip-static">' + esc(t) + '</span>';
            }).join('') + '</div>' : '') +

          '<div class="demo-note mt-8">' + icon('alert') +
            '<div><strong>This article has not been reviewed by a clinician.</strong> It was written ' +
            'for a website prototype. Do not use it to make a decision about your own health. If you ' +
            'have symptoms that concern you, see a doctor.</div></div>' +

          (spec ? '<div class="panel panel--sunk mt-8">' +
            '<h2 style="font-size:var(--fs-h4)">Need to see someone about this?</h2>' +
            '<p class="text-sm muted mt-2">This article relates to ' + esc(spec.name) + '.</p>' +
            '<div class="cluster mt-4">' +
              '<a class="btn btn-accent btn-sm" href="' +
                HMS.url('pages/appointment.html?spec=' + spec.id) + '">' + icon('calendar') +
                ' Book in ' + esc(spec.name) + '</a>' +
              '<a class="btn btn-outline btn-sm" href="' +
                HMS.url('pages/speciality-details.html?s=' + spec.id) + '">About the department</a>' +
            '</div></div>' : '') +

          (related.length ? '<h2 class="mt-10">Related reading</h2><div class="grid grid-3 mt-4">' +
            related.map(function (r) {
              return '<article class="card card--hover"><a class="card-link" href="' +
                HMS.url('pages/article.html?a=' + r.id) + '"><span>Read: ' + esc(r.title) +
                '</span></a><div class="card__body"><p class="article-card__cat">' + esc(r.category) +
                '</p><h3 class="card__title" style="font-size:var(--fs-h4)">' + esc(r.title) +
                '</h3><p class="card__text">' + esc(r.excerpt) + '</p></div></article>';
            }).join('') + '</div>' : '') +
        '</article>' +

        '<aside>' +
          (headings.length
            ? '<nav class="panel toc" aria-labelledby="toc-title">' +
              '<p class="toc__title" id="toc-title">On this page</p><ol>' +
              headings.map(function (h) {
                return '<li><a href="#' + h.id + '">' + esc(h.text) + '</a></li>';
              }).join('') + '</ol></nav>' : '') +
          '<div class="panel panel--sunk mt-4">' +
            '<h2 style="font-size:var(--fs-h4)">In an emergency</h2>' +
            '<p class="text-sm muted mt-2">Do not wait for an appointment or look for more information ' +
              'online. Come straight in.</p>' +
            '<a class="btn btn-emergency btn-block mt-4" href="' +
              HMS.fmt.telHref(cfg.phone.emergency) + '">' + icon('siren') + ' ' +
              esc(cfg.phone.emergencyLabel) + '</a>' +
          '</div>' +
        '</aside>' +
      '</div>';

    /* Highlight the table of contents entry for the section in view. */
    var links = $$('.toc a', mount);
    if (links.length && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          links.forEach(function (l) {
            l.classList.toggle('is-active', l.getAttribute('href') === '#' + e.target.id);
          });
        });
      }, { rootMargin: '-25% 0px -65% 0px' });
      headings.forEach(function (h) {
        var el = document.getElementById(h.id);
        if (el) io.observe(el);
      });
    }
  }

  /* ======================================================================
     NEWS / EVENTS
     ====================================================================== */
  function newsPage() {
    var mount = $('#news-list');
    if (!mount) return;
    function paint() {
      var list = HMS.getNews().slice().sort(function (a, b) {
        return (b.date || '').localeCompare(a.date || '');
      });
      mount.innerHTML = list.length
        ? list.map(function (n) {
          return '<article class="panel"><div class="between mb-3">' +
            '<span class="badge badge-teal">' + esc(n.type) + '</span>' +
            '<span class="text-xs muted">' + HMS.fmt.date(n.date) + '</span></div>' +
            '<h2 style="font-size:var(--fs-h3)">' + esc(n.title) + '</h2>' +
            '<p class="mt-3">' + esc(n.text) + '</p></article>';
        }).join('')
        : emptyState('newspaper', 'No news items', 'Add one in the admin dashboard.');
    }
    document.addEventListener('hms:store', HMS.debounce(function (e) {
      if (e.detail && ['news', '*'].indexOf(e.detail.key) !== -1) paint();
    }, 200));
    paint();
  }

  function eventsPage() {
    var mount = $('#events-list');
    if (!mount) return;
    function paint() {
      var today = HMS.fmt.iso(new Date());
      var list = HMS.getEvents().slice().sort(function (a, b) {
        return (a.date || '').localeCompare(b.date || '');
      });
      mount.innerHTML = list.length
        ? list.map(function (ev) {
          var past = ev.date < today;
          return '<article class="card' + (past ? '' : ' card--hover') + '">' +
            '<div class="card__body">' +
              '<div class="between mb-2">' +
                '<span class="badge ' + (past ? 'badge' : 'badge-success') + '">' +
                  (past ? 'Past event' : HMS.fmt.relativeDate(ev.date)) + '</span>' +
                '<span class="badge badge-teal">' + esc(ev.type) + '</span></div>' +
              '<h2 class="card__title">' + esc(ev.title) + '</h2>' +
              '<div class="card__meta mt-2">' +
                '<span class="card__meta-item">' + icon('calendar') + HMS.fmt.date(ev.date) + '</span>' +
                '<span class="card__meta-item">' + icon('clock') + esc(ev.time) + '</span>' +
                '<span class="card__meta-item">' + icon('mapPin') + esc(ev.venue) + '</span>' +
              '</div>' +
              '<p class="card__text mt-3">' + esc(ev.text) + '</p>' +
              '<div class="card__foot">' +
                (past ? '<span class="text-xs muted">This event has passed</span>'
                  : '<a class="btn btn-outline btn-sm" href="' + HMS.url('pages/contact.html') +
                    '">Ask about this event</a>') +
              '</div></div></article>';
        }).join('')
        : emptyState('users', 'No events scheduled', 'Add one in the admin dashboard.');
    }
    document.addEventListener('hms:store', HMS.debounce(function (e) {
      if (e.detail && ['events', '*'].indexOf(e.detail.key) !== -1) paint();
    }, 200));
    paint();
  }

  /* expose for part two */
  HMS._pages = {
    fillIcons: fillIcons, telBtn: telBtn, visionMission: visionMission,
    chairmanMessage: chairmanMessage, emptyState: emptyState,
    specialitiesPage: specialitiesPage, specialityDetail: specialityDetail,
    coeFull: coeFull, libraryPage: libraryPage, articlePage: articlePage,
    newsPage: newsPage, eventsPage: eventsPage
  };
})();

/* ==========================================================================
   pages.js — part two: careers, gallery, facilities, contact, static pages,
   and the PAGE_INIT dispatcher
   ========================================================================== */
(function () {
  'use strict';
  var HMS = window.HMS;
  var cfg = HMS.cfg;
  var $ = HMS.$, $$ = HMS.$$;
  var icon = HMS.icon, esc = HMS.esc;
  var P = HMS._pages;

  /* ======================================================================
     CAREERS
     ====================================================================== */
  function careersPage() {
    var mount = $('#job-list');
    if (!mount) return;
    var state = { q: '', dept: '' };
    var countEl = $('#job-count');

    var mail = $('#careers-mail');
    if (mail) {
      mail.href = 'mailto:' + cfg.email.careers + '?subject=Application';
      mail.innerHTML = icon('mail') + ' ' + esc(cfg.email.careers);
    }

    var deptSel = $('#job-dept');
    if (deptSel) {
      var depts = [];
      HMS.getJobs().forEach(function (j) { if (depts.indexOf(j.dept) === -1) depts.push(j.dept); });
      deptSel.innerHTML = '<option value="">All departments</option>' +
        depts.sort().map(function (d) {
          return '<option value="' + esc(d) + '">' + esc(d) + '</option>';
        }).join('');
      deptSel.addEventListener('change', function () { state.dept = this.value; paint(); });
    }

    function paint() {
      var list = HMS.getJobs().filter(function (j) {
        if (state.dept && j.dept !== state.dept) return false;
        if (!state.q) return true;
        return (j.title + ' ' + j.dept + ' ' + j.qualification).toLowerCase()
          .indexOf(state.q) !== -1;
      }).sort(function (a, b) { return (b.posted || '').localeCompare(a.posted || ''); });

      if (countEl) {
        countEl.innerHTML = '<strong>' + list.length + '</strong> open role' +
          (list.length === 1 ? '' : 's') +
          ' &middot; ' + list.reduce(function (s, j) { return s + (+j.vacancies || 0); }, 0) +
          ' vacancies in total';
      }

      mount.innerHTML = list.length ? list.map(function (j) {
        return '<article class="job-row">' +
          '<div class="job-row__body">' +
            '<h2 class="job-row__title"><a href="' + HMS.url('pages/job-details.html?j=' + j.id) +
              '">' + esc(j.title) + '</a></h2>' +
            '<div class="card__meta">' +
              '<span class="card__meta-item">' + icon('grid') + esc(j.dept) + '</span>' +
              '<span class="card__meta-item">' + icon('briefcase') + esc(j.type) + '</span>' +
              '<span class="card__meta-item">' + icon('award') + esc(j.exp) + '</span>' +
              '<span class="card__meta-item">' + icon('users') + j.vacancies + ' vacanc' +
                (j.vacancies === 1 ? 'y' : 'ies') + '</span>' +
              '<span class="card__meta-item">' + icon('calendar') + 'Posted ' +
                HMS.fmt.date(j.posted, true) + '</span>' +
            '</div>' +
            '<p class="card__text mt-3">' + esc(j.about) + '</p>' +
          '</div>' +
          '<a class="btn btn-accent" href="' + HMS.url('pages/job-details.html?j=' + j.id) + '">' +
            'View and apply</a></article>';
      }).join('') : P.emptyState('briefcase', 'No roles match',
        'Clear the filters, or email the recruitment desk with your curriculum vitae.');
    }

    var qi = $('#job-q');
    if (qi) qi.addEventListener('input', HMS.debounce(function () {
      state.q = qi.value.trim().toLowerCase(); paint();
    }, 200));

    document.addEventListener('hms:store', HMS.debounce(function (e) {
      if (e.detail && ['jobs', '*'].indexOf(e.detail.key) !== -1) paint();
    }, 200));

    paint();
  }

  function jobDetail() {
    var mount = $('#job-detail');
    if (!mount) return;
    var j = HMS.jobById(HMS.param('j'));
    var crumbs = $('#job-crumbs');

    if (!j) {
      mount.innerHTML = P.emptyState('briefcase', 'Vacancy not found',
        'This role may have been filled or removed.',
        '<a class="btn btn-accent" href="' + HMS.url('pages/careers.html') + '">See all open roles</a>');
      return;
    }

    document.title = j.title + ' — Careers | ' + cfg.name;
    if (crumbs) {
      crumbs.innerHTML = HMS.breadcrumb([
        { label: 'Home', href: 'index.html' },
        { label: 'Careers', href: 'pages/careers.html' },
        { label: j.title }
      ]);
    }

    mount.innerHTML =
      '<div class="spec-layout">' +
        '<div>' +
          '<p class="eyebrow">' + esc(j.dept) + '</p>' +
          '<h1>' + esc(j.title) + '</h1>' +
          '<div class="kv-grid mt-6">' +
            '<div class="kv"><p class="kv__k">Employment type</p><p class="kv__v" ' +
              'style="font-size:1rem">' + esc(j.type) + '</p></div>' +
            '<div class="kv"><p class="kv__k">Experience</p><p class="kv__v" ' +
              'style="font-size:1rem">' + esc(j.exp) + '</p></div>' +
            '<div class="kv"><p class="kv__k">Vacancies</p><p class="kv__v">' + j.vacancies +
              '</p></div>' +
            '<div class="kv"><p class="kv__k">Posted</p><p class="kv__v" style="font-size:1rem">' +
              HMS.fmt.date(j.posted, true) + '</p></div>' +
          '</div>' +

          '<h2 class="mt-10">About the role</h2><p class="lead">' + esc(j.about) + '</p>' +

          '<h2 class="mt-10">Responsibilities</h2>' +
          '<ul class="check-list check-list--teal mt-4">' +
            (j.responsibilities || []).map(function (r) {
              return '<li>' + icon('check') + '<span>' + esc(r) + '</span></li>';
            }).join('') + '</ul>' +

          '<h2 class="mt-10">Requirements</h2>' +
          '<ul class="check-list mt-4">' +
            (j.requirements || []).map(function (r) {
              return '<li>' + icon('check') + '<span>' + esc(r) + '</span></li>';
            }).join('') + '</ul>' +
          '<p class="text-sm muted mt-4"><strong>Qualification:</strong> ' +
            esc(j.qualification) + '</p>' +

          '<div class="panel mt-10" id="apply">' +
            '<h2 style="font-size:var(--fs-h3)">Apply for this role</h2>' +
            '<p class="text-sm muted mt-2">A demonstration form. Nothing is sent — the submission ' +
              'is stored in this browser and appears in the admin dashboard.</p>' +

            '<div class="alert alert-success mt-6" id="apply-success" hidden>' +
              '<div><strong>Application recorded</strong>' +
              '<p class="text-xs mt-2">In this demonstration only. Nothing was sent to the hospital.</p>' +
              '</div></div>' +

            '<form class="mt-6" data-demo-form="application" data-success-target="apply-success" ' +
              'novalidate>' +
              '<input type="hidden" name="role" value="' + esc(j.title) + '">' +
              '<input type="hidden" name="dept" value="' + esc(j.dept) + '">' +
              '<div class="form-grid">' +
                '<div class="field" data-validate="name">' +
                  '<label class="field__label" for="ap-name">Your name' +
                    '<span class="req" aria-hidden="true">*</span></label>' +
                  '<input class="input" id="ap-name" name="name" type="text" required ' +
                    'autocomplete="name"><p class="field__error" role="alert"></p></div>' +
                '<div class="field" data-validate="mobile">' +
                  '<label class="field__label" for="ap-mobile">Mobile number' +
                    '<span class="req" aria-hidden="true">*</span></label>' +
                  '<input class="input" id="ap-mobile" name="mobile" type="tel" required ' +
                    'inputmode="numeric" autocomplete="tel"><p class="field__error" role="alert"></p></div>' +
                '<div class="field span-2" data-validate="emailRequired">' +
                  '<label class="field__label" for="ap-email">Email address' +
                    '<span class="req" aria-hidden="true">*</span></label>' +
                  '<input class="input" id="ap-email" name="email" type="email" required ' +
                    'autocomplete="email"><p class="field__error" role="alert"></p></div>' +
                '<div class="field" data-validate="required">' +
                  '<label class="field__label" for="ap-exp">Years of experience' +
                    '<span class="req" aria-hidden="true">*</span></label>' +
                  '<input class="input" id="ap-exp" name="experience" type="number" min="0" max="60" ' +
                    'required><p class="field__error" role="alert"></p></div>' +
                '<div class="field" data-validate="required">' +
                  '<label class="field__label" for="ap-qual">Highest qualification' +
                    '<span class="req" aria-hidden="true">*</span></label>' +
                  '<input class="input" id="ap-qual" name="qualification" type="text" required>' +
                    '<p class="field__error" role="alert"></p></div>' +
                '<div class="field span-2">' +
                  '<label class="field__label" for="ap-note">Anything you would like us to know</label>' +
                  '<textarea class="textarea" id="ap-note" name="message"></textarea>' +
                  '<p class="field__hint">Optional. Attach your curriculum vitae by email after ' +
                    'submitting — file upload is out of scope for this prototype.</p></div>' +
              '</div>' +
              '<div class="field mt-5" data-validate="checked">' +
                '<label class="check"><input type="checkbox" name="consent" required>' +
                  '<span>I understand this is a demonstration form and no application is actually ' +
                  'submitted.</span></label><p class="field__error" role="alert"></p></div>' +
              '<div class="form-actions">' +
                '<button class="btn btn-accent" type="submit">Submit application</button>' +
                '<a class="btn btn-outline" href="mailto:' + esc(cfg.email.careers) + '?subject=' +
                  encodeURIComponent('Application: ' + j.title) + '">' + icon('mail') +
                  ' Email instead</a>' +
              '</div>' +
            '</form>' +
          '</div>' +
        '</div>' +

        '<aside class="sticky-aside">' +
          '<div class="panel">' +
            '<h2 style="font-size:var(--fs-h4)">Apply</h2>' +
            '<p class="text-sm muted mt-2">' + j.vacancies + ' vacanc' +
              (j.vacancies === 1 ? 'y' : 'ies') + ' &middot; ' + esc(j.type) + '</p>' +
            '<a class="btn btn-accent btn-block mt-4" href="#apply">Go to the form</a>' +
            '<a class="btn btn-outline btn-block mt-2" href="' + HMS.url('pages/careers.html') + '">' +
              'All open roles</a>' +
          '</div>' +
          '<div class="panel panel--sunk mt-4">' +
            '<h2 style="font-size:var(--fs-h4)">Questions about the role?</h2>' +
            '<p class="text-sm muted mt-2">The recruitment desk can answer questions about shifts, ' +
              'rotation and the interview process.</p>' +
            '<a class="btn-link mt-4" href="mailto:' + esc(cfg.email.careers) + '">' +
              esc(cfg.email.careers) + '</a>' +
          '</div>' +
        '</aside>' +
      '</div>';
  }

  /* ======================================================================
     GALLERY / FACILITIES
     ====================================================================== */
  function galleryPage() {
    var mount = $('#gallery-grid');
    if (!mount) return;
    var list = HMS.getFacilities();
    mount.innerHTML = list.map(function (f, i) {
      return '<button class="gallery-item' + (i % 5 === 0 ? ' gallery-item--tall' : '') +
        '" type="button" data-caption="' + esc(f.name + ' — ' + f.meta) + '" ' +
        'aria-label="View larger: ' + esc(f.name) + '">' +
        '<img src="' + HMS.url(f.image) + '" alt="Placeholder illustration: ' + esc(f.name) +
        '" width="1200" height="800">' +
        '<span class="gallery-item__cap">' + esc(f.name) + '</span></button>';
    }).join('');
    HMS.initGallery(mount.parentNode);
  }

  function facilitiesPage() {
    var mount = $('#fac-list');
    if (!mount) return;
    mount.innerHTML = HMS.getFacilities().map(function (f) {
      return '<article class="card">' +
        '<div class="card__media ratio-16-9">' +
          '<img src="' + HMS.url(f.image) + '" alt="Placeholder illustration: ' + esc(f.name) +
          '" width="1200" height="800">' +
          '<span class="card__media-tag">' + esc(f.meta) + '</span></div>' +
        '<div class="card__body">' +
          '<h2 class="card__title">' + esc(f.name) + '</h2>' +
          '<p class="card__text">' + esc(f.text) + '</p></div></article>';
    }).join('');
  }

  /* ======================================================================
     CONTACT
     ====================================================================== */
  function contactPage() {
    var tiles = $('#contact-tiles');
    if (!tiles && !$('#service-faqs')) return;
    var a = cfg.address;

    if (tiles) {
      var items = [
        { icon: 'siren', label: 'Emergency, 24 hours',
          value: '<a href="' + HMS.fmt.telHref(cfg.phone.emergency) + '">' +
            esc(cfg.phone.emergencyLabel) + '</a>' },
        { icon: 'ambulance', label: 'Ambulance',
          value: '<a href="' + HMS.fmt.telHref(cfg.phone.ambulance) + '">' +
            esc(cfg.phone.ambulanceLabel) + '</a>' },
        { icon: 'phone', label: 'Appointments',
          value: '<a href="' + HMS.fmt.telHref(cfg.phone.appointment) + '">' +
            esc(cfg.phone.appointmentLabel) + '</a>' },
        { icon: 'phone', label: 'Reception',
          value: '<a href="' + HMS.fmt.telHref(cfg.phone.reception) + '">' +
            esc(cfg.phone.receptionLabel) + '</a>' },
        { icon: 'mail', label: 'General enquiries',
          value: '<a href="mailto:' + esc(cfg.email.general) + '">' + esc(cfg.email.general) + '</a>' },
        { icon: 'mapPin', label: 'Address',
          value: esc(a.line1) + ', ' + esc(a.line2) + '<br>' + esc(a.city) + ', ' +
            esc(a.district) + '<br>' + esc(a.state) + ' ' + esc(a.pincode) },
        { icon: 'clock', label: 'Outpatient hours',
          value: esc(cfg.hours.opd) + '<br>' + esc(cfg.hours.opdSunday) },
        { icon: 'users', label: 'Visiting hours',
          value: esc(cfg.hours.visiting) + '<br><span class="text-xs muted">Intensive care: ' +
            esc(cfg.hours.visitingIcu) + '</span>' },
        { icon: 'flask', label: 'Laboratory', value: esc(cfg.hours.lab) },
        { icon: 'pill', label: 'Pharmacy', value: esc(cfg.hours.pharmacy) }
      ];
      tiles.innerHTML = items.map(function (it) {
        return '<div class="contact-tile"><span class="contact-tile__icon">' + icon(it.icon) +
          '</span><div><p class="contact-tile__label">' + esc(it.label) + '</p>' +
          '<p class="contact-tile__value">' + it.value + '</p></div></div>';
      }).join('');
    }

    var overlay = $('#map-overlay');
    if (overlay) {
      overlay.innerHTML = '<div><strong class="text-sm">' + esc(cfg.name) + '</strong>' +
        '<p class="text-xs muted">' + esc(a.city) + ', ' + esc(a.state) + ' ' + esc(a.pincode) +
        '</p></div><a class="btn btn-accent btn-sm" href="' + esc(a.directionsUrl) +
        '" target="_blank" rel="noopener noreferrer">' + icon('directions') + ' Get directions</a>';
    }

    var getting = $('#getting-here');
    if (getting) {
      getting.innerHTML = [
        a.landmark,
        'Bus: the Kumarapalayam bus stand is directly opposite; most town and Erode–Salem services stop there.',
        'Train: Erode Junction is the nearest major railway station, with taxis and autos available.',
        'By road: approach from NH-544 and turn at the Bhavani bridge junction.',
        'Parking: two-wheeler and four-wheeler parking on site, with the ambulance bay kept clear.',
        'Step-free entry at both the main and emergency entrances; wheelchairs at the door.'
      ].map(function (t) {
        return '<li>' + icon('check') + '<span>' + esc(t) + '</span></li>';
      }).join('');
    }

    var fbDept = $('#fb-dept');
    if (fbDept) {
      fbDept.innerHTML = '<option value="">Please choose</option>' +
        HMS.getSpecialities().map(function (s) {
          return '<option>' + esc(s.name) + '</option>';
        }).join('') +
        ['Emergency department', 'Laboratory', 'Radiology', 'Pharmacy', 'Billing',
          'Reception', 'Nursing', 'Housekeeping', 'Something else'].map(function (o) {
          return '<option>' + esc(o) + '</option>';
        }).join('');
    }

    var faqs = $('#service-faqs');
    if (faqs && !faqs.children.length) renderFaqs(faqs, HMS.data.faqs, 'cfaq');
  }

  function renderFaqs(mount, list, prefix) {
    mount.innerHTML = list.map(function (f, i) {
      return '<div class="accordion__item">' +
        '<button class="accordion__btn" type="button" aria-expanded="' +
          (i === 0 ? 'true' : 'false') + '" aria-controls="' + prefix + '-' + i + '">' +
          '<span>' + esc(f.q) + '</span><span class="accordion__btn-icon">' +
          icon('chevronDown') + '</span></button>' +
        '<div class="accordion__panel" id="' + prefix + '-' + i + '"' +
          (i === 0 ? '' : ' style="height:0"') + '>' +
          '<div class="accordion__panel-inner"><p>' + esc(f.a) + '</p></div></div></div>';
    }).join('');
    HMS.initAccordions(mount);
  }

  /* ======================================================================
     PATIENT SERVICES
     ====================================================================== */
  function servicesPage() {
    var mount = $('#services-content');
    if (!mount) return;
    var list = HMS.data.patientServices;

    mount.innerHTML = list.map(function (s) {
      var body;
      if (s.rights) {
        body = '<div class="grid grid-2 mt-6">' +
          '<div><h3 style="font-size:var(--fs-h4)">Your rights</h3>' +
            '<ul class="check-list check-list--teal mt-4">' + s.rights.map(function (r) {
              return '<li>' + icon('check') + '<span>' + esc(r) + '</span></li>';
            }).join('') + '</ul></div>' +
          '<div><h3 style="font-size:var(--fs-h4)">Your responsibilities</h3>' +
            '<ul class="check-list mt-4">' + s.responsibilities.map(function (r) {
              return '<li>' + icon('check') + '<span>' + esc(r) + '</span></li>';
            }).join('') + '</ul></div></div>';
      } else {
        body = '<ul class="check-list mt-4">' + (s.points || []).map(function (p) {
          return '<li>' + icon('check') + '<span>' + esc(p) + '</span></li>';
        }).join('') + '</ul>';
      }
      return '<section class="panel mb-6" id="' + s.id + '">' +
        '<div class="cluster mb-3"><span class="icon-card__icon">' + icon(s.icon) + '</span>' +
        '<h2 style="font-size:var(--fs-h3);margin:0">' + esc(s.name) + '</h2></div>' +
        '<p class="lead">' + esc(s.summary) + '</p>' + body + '</section>';
    }).join('');

    var toc = $('#services-toc');
    if (toc) {
      toc.innerHTML = list.map(function (s) {
        return '<li><a href="#' + s.id + '">' + esc(s.name) + '</a></li>';
      }).join('');
    }

    var contacts = $('#svc-contacts');
    if (contacts) {
      contacts.innerHTML =
        P.telBtn('Reception ' + cfg.phone.receptionLabel, cfg.phone.reception, 'btn-outline btn-sm') +
        P.telBtn('Appointments ' + cfg.phone.appointmentLabel, cfg.phone.appointment, 'btn-outline btn-sm') +
        P.telBtn('Emergency ' + cfg.phone.emergencyLabel, cfg.phone.emergency, 'btn-emergency btn-sm');
    }

    var faqs = $('#service-faqs');
    if (faqs) renderFaqs(faqs, HMS.data.faqs, 'sfaq');
  }

  /* ======================================================================
     INSURANCE
     ====================================================================== */
  function insurancePage() {
    var ins = HMS.data.insurance;
    var dis = $('#ins-disclaimer');
    if (!dis) return;
    dis.innerHTML = icon('alert') + '<div>' + esc(ins.disclaimer) + '</div>';

    var proc = $('#ins-process');
    if (proc) {
      proc.innerHTML = ins.process.map(function (p, i) {
        return '<div><p class="eyebrow eyebrow--plain">Step ' + (i + 1) + '</p>' +
          '<h3 style="font-size:var(--fs-h4)">' + esc(p.title) + '</h3>' +
          '<p class="text-sm muted">' + esc(p.text) + '</p></div>';
      }).join('');
    }

    var nc = $('#ins-notcovered');
    if (nc) {
      nc.innerHTML = ins.notCovered.map(function (t) {
        return '<li>' + icon('xCircle') + '<span>' + esc(t) + '</span></li>';
      }).join('');
    }

    var wall = $('#ins-wall');
    if (wall) {
      wall.innerHTML = ins.government.concat(ins.insurers, ins.tpas).map(function (o) {
        return '<div class="logo-tile">' + icon('shield') +
          '<span class="logo-tile__name">' + esc(o.name) + '</span>' +
          '<span class="logo-tile__type">' + esc(o.type) + '</span></div>';
      }).join('');
    }
  }

  /* ======================================================================
     EMERGENCY
     ====================================================================== */
  function emergencyPage() {
    var actions = $('#emg-actions');
    if (!actions) return;

    actions.innerHTML =
      '<a class="emergency-call" href="' + HMS.fmt.telHref(cfg.phone.emergency) + '">' +
        icon('siren') + '<span><span class="emergency-call__label">Emergency helpline</span>' +
        '<span class="emergency-call__num">' + esc(cfg.phone.emergencyLabel) + '</span></span></a>' +
      '<a class="btn btn-light btn-lg" href="' + HMS.fmt.telHref(cfg.phone.ambulance) + '">' +
        icon('ambulance') + ' Ambulance ' + esc(cfg.phone.ambulanceLabel) + '</a>' +
      '<a class="btn btn-on-dark btn-lg" href="' + esc(cfg.address.directionsUrl) +
        '" target="_blank" rel="noopener noreferrer">' + icon('directions') + ' Directions</a>';

    var note = $('#emg-triage-note');
    if (note) note.innerHTML = icon('alert') + '<div>' + esc(cfg.emergency.triageNote) + '</div>';

    var amb = $('#emg-ambulance-note');
    if (amb) amb.textContent = cfg.emergency.ambulanceNote;

    var ambActions = $('#emg-ambulance-actions');
    if (ambActions) {
      ambActions.innerHTML =
        P.telBtn('Ambulance ' + cfg.phone.ambulanceLabel, cfg.phone.ambulance, 'btn-emergency') +
        P.telBtn('Reception ' + cfg.phone.receptionLabel, cfg.phone.reception, 'btn-outline');
    }

    var demo = $('#emg-demo-note');
    if (demo) {
      demo.innerHTML = icon('alert') +
        '<div><strong>These are non-routable demonstration numbers.</strong> They will not reach any ' +
        'hospital or emergency service, and they are deliberately not India’s real emergency ' +
        'numbers. In a genuine emergency, contact your local emergency services. The hospital’s real ' +
        'numbers replace these in one edit to <code>js/config.js</code>.</div>';
    }
  }

  /* ======================================================================
     QUALITY / AWARDS / VISION / LEADERSHIP / ABOUT / SITEMAP
     ====================================================================== */
  function qualityPage() {
    var mount = $('#quality-list');
    if (!mount) return;
    mount.innerHTML = HMS.data.quality.map(function (q, i) {
      return '<div class="icon-card"><span class="icon-card__icon">' +
        icon(['shield', 'checkCircle', 'pill', 'flask', 'users', 'user', 'bed', 'message'][i % 8]) +
        '</span><h3>' + esc(q.title) + '</h3><p>' + esc(q.text) + '</p></div>';
    }).join('');

    var acc = $('#accreditation-status');
    if (acc) {
      acc.innerHTML = '<div class="table-wrap mt-4"><table class="table">' +
        '<caption class="sr-only">Accreditation status</caption><thead><tr>' +
        '<th scope="col">Accreditation</th><th scope="col">Covers</th>' +
        '<th scope="col">Status</th></tr></thead><tbody>' +
        cfg.accreditations.map(function (a) {
          return '<tr><th scope="row">' + esc(a.name) + '</th><td>' + esc(a.full) + '</td>' +
            '<td><span class="status-dot status-dot--draft">Placeholder</span></td></tr>';
        }).join('') + '</tbody></table></div>' +
        '<div class="demo-note mt-4">' + icon('alert') +
        '<div><strong>No accreditation is claimed.</strong> These rows are layout placeholders. Each ' +
        'should carry the awarding body, the certificate number, the scope and the valid-until date, ' +
        'so a patient can verify it rather than take it on trust.</div></div>';
    }
  }

  function awardsPage() {
    var dis = $('#awards-disclaimer');
    if (!dis) return;
    dis.innerHTML = icon('alert') + '<div>' + esc(HMS.data.awards.disclaimer) + '</div>';
    var grid = $('#awards-grid');
    if (grid) {
      grid.innerHTML = HMS.data.awards.items.map(function (a) {
        return '<div class="card"><div class="card__body">' +
          '<span class="badge badge-demo">Reserved slot</span>' +
          '<h2 class="card__title" style="font-size:var(--fs-h4)">' + esc(a.title) + '</h2>' +
          '<p class="card__text">' + esc(a.body) + '</p>' +
          '<div class="card__foot"><span class="text-xs muted">Year: ' + esc(a.year) +
          '</span></div></div></div>';
      }).join('');
    }
  }

  function visionPage() {
    var v = $('#vision-text');
    if (!v) return;
    v.textContent = HMS.i18n.lang === 'ta' ? cfg.visionTa : cfg.vision;
    var ml = $('#mission-list');
    if (ml) {
      ml.innerHTML = cfg.mission.map(function (m) {
        return '<li class="mb-3"><strong>' + esc(m) + '</strong></li>';
      }).join('');
    }
    var ph = $('#philosophy-text');
    if (ph) ph.textContent = cfg.intro.philosophy;
  }

  function leadershipPage() {
    var mount = $('#leaders');
    if (!mount) return;
    P.chairmanMessage($('#chairman-message'));
    mount.innerHTML = HMS.data.leadership.map(function (l) {
      return '<article class="leader-card"><div class="leader-card__photo">' +
        '<img src="' + HMS.url(l.photo) + '" alt="Portrait placeholder for ' + esc(l.name) +
        '" width="480" height="560"></div>' +
        '<h2 class="leader-card__name">' + esc(l.name) + '</h2>' +
        '<p class="leader-card__role">' + esc(l.role) + '</p>' +
        '<p class="leader-card__bio">' + esc(l.bio) + '</p></article>';
    }).join('');
  }

  function aboutPage() {
    var long = $('#about-long');
    if (!long) return;
    long.textContent = cfg.intro.long;

    var quote = $('#about-quote');
    if (quote) {
      quote.innerHTML = esc(cfg.intro.philosophy) + '<cite>Our patient-centric philosophy</cite>';
    }

    P.visionMission($('#vision-mission'));
    P.chairmanMessage($('#chairman-message'));

    var stats = $('#stats-band');
    if (stats) stats.innerHTML = HMS.renderStats(['beds', 'icu', 'depts', 'doctors', 'ot', 'patients', 'emg', 'villages']);

    var infra = $('#infra-highlights');
    if (infra) {
      infra.innerHTML = HMS.getFacilities().slice(0, 6).map(function (f) {
        return '<div class="icon-card"><span class="icon-card__icon">' + icon('monitor') + '</span>' +
          '<h3>' + esc(f.name) + '</h3><p>' + esc(f.meta) + '</p></div>';
      }).join('');
    }
  }

  function accessibilityPage() {
    var mount = $('#a11y-contact');
    if (!mount) return;
    mount.innerHTML =
      '<a class="btn btn-accent" href="' + HMS.url('pages/contact.html#feedback') + '">' +
        icon('message') + ' Tell us about a problem</a>' +
      '<a class="btn btn-outline" href="mailto:' + esc(cfg.email.feedback) + '">' +
        icon('mail') + ' ' + esc(cfg.email.feedback) + '</a>' +
      P.telBtn('Reception ' + cfg.phone.receptionLabel, cfg.phone.reception, 'btn-ghost');
  }

  function sitemapPage() {
    var mount = $('#sitemap');
    if (!mount) return;
    var specs = HMS.getSpecialities();
    var groups = [
      { title: 'Hospital information', links: [
        ['Home', 'index.html'], ['About the hospital', 'pages/about.html'],
        ['Vision and mission', 'pages/vision-mission.html'],
        ['Leadership and management', 'pages/leadership.html'],
        ['Infrastructure and facilities', 'pages/facilities.html'],
        ['Quality and patient safety', 'pages/quality.html'],
        ['Awards and accreditations', 'pages/awards.html'],
        ['Hospital gallery', 'pages/gallery.html'], ['Contact us', 'pages/contact.html']] },
      { title: 'Medical specialities', links: [
        ['All specialities', 'pages/specialities.html'],
        ['Centres of Excellence', 'pages/centres-of-excellence.html']]
        .concat(specs.map(function (s) {
          return [s.name, 'pages/speciality-details.html?s=' + s.id];
        })) },
      { title: 'Doctors and appointments', links: [
        ['Find a Doctor', 'pages/doctors.html'],
        ['Book an appointment', 'pages/appointment.html'],
        ['Patient portal (demo)', 'pages/patient-portal.html']] },
      { title: 'Patient services', links: HMS.data.patientServices.map(function (s) {
        return [s.name, 'pages/patient-services.html#' + s.id];
      }).concat([
        ['Insurance and cashless treatment', 'pages/insurance.html'],
        ['Emergency and trauma care', 'pages/emergency.html']]) },
      { title: 'Health packages', links: [['All health packages', 'pages/health-packages.html']]
        .concat(HMS.getPackages().map(function (p) {
          return [p.name, 'pages/package-details.html?p=' + p.id];
        })) },
      { title: 'Health library and news', links: [
        ['Health library', 'pages/health-library.html'], ['Hospital news', 'pages/news.html'],
        ['Events and medical camps', 'pages/events.html']]
        .concat(HMS.getArticles().filter(function (a) {
          return a.status === 'published';
        }).map(function (a) { return [a.title, 'pages/article.html?a=' + a.id]; })) },
      { title: 'Careers', links: [['Careers', 'pages/careers.html']]
        .concat(HMS.getJobs().map(function (j) {
          return [j.title, 'pages/job-details.html?j=' + j.id];
        })) },
      { title: 'Policies', links: [
        ['Privacy policy', 'pages/privacy-policy.html'],
        ['Terms and conditions', 'pages/terms.html'],
        ['Medical disclaimer', 'pages/medical-disclaimer.html'],
        ['Accessibility', 'pages/accessibility.html'],
        ['Sitemap', 'pages/sitemap.html']] },
      { title: 'Administration', links: [['Admin dashboard (demo)', 'admin/index.html']] }
    ];

    mount.innerHTML = groups.map(function (g) {
      return '<div class="panel panel--tight"><h2 style="font-size:var(--fs-h4)">' +
        esc(g.title) + '</h2><ul class="footer-links mt-4" style="gap:.4rem">' +
        g.links.map(function (l) {
          return '<li><a style="color:var(--c-teal-800)" href="' + HMS.url(l[1]) + '">' +
            esc(l[0]) + '</a></li>';
        }).join('') + '</ul></div>';
    }).join('');
  }

  /* ======================================================================
     DISPATCHER
     ====================================================================== */
  window.PAGE_INIT = function () {
    P.fillIcons();

    /* Module-owned pages */
    if ($('#doctor-grid') && HMS.doctorsPage) HMS.doctorsPage.init();
    if ($('#doctor-profile') && HMS.doctorProfile) HMS.doctorProfile.init();
    if ($('#pkg-grid') && HMS.packagesPage) HMS.packagesPage.init();
    if ($('#pkg-detail') && HMS.packageDetail) HMS.packageDetail.init();
    if ($('#booking') && HMS.bookingPage) HMS.bookingPage.init();
    if ($('#portal') && HMS.portal) HMS.portal.init();
    if ($('#compare-tray') && HMS.packages) HMS.packages.renderTray();

    /* Pages owned by this file */
    P.specialitiesPage();
    P.specialityDetail();
    P.coeFull();
    P.libraryPage();
    P.articlePage();
    P.newsPage();
    P.eventsPage();
    careersPage();
    jobDetail();
    galleryPage();
    facilitiesPage();
    contactPage();
    servicesPage();
    insurancePage();
    emergencyPage();
    qualityPage();
    awardsPage();
    visionPage();
    leadershipPage();
    aboutPage();
    accessibilityPage();
    sitemapPage();

    P.fillIcons();
    HMS.initAccordions();
    HMS.initTabs();
    HMS.initGallery();
  };
})();
