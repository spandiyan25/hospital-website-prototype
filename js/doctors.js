/* ==========================================================================
   doctors.js — doctor discovery and profiles
     HMS.doctorCard(d)          card markup, reused on home/speciality/directory
     HMS.doctorsPage.init()     the Find a Doctor directory with live filters
     HMS.doctorProfile.init()   individual consultant profile
   ========================================================================== */

(function () {
  'use strict';
  var HMS = window.HMS;
  var cfg = HMS.cfg;
  var $ = HMS.$, $$ = HMS.$$;
  var icon = HMS.icon, esc = HMS.esc;
  var appt = HMS.appt;

  /* ======================================================================
     CARD
     ====================================================================== */
  HMS.doctorCard = function (d) {
    var next = appt.nextAvailable(d);
    var today = appt.availableToday(d);
    return '<article class="doctor-card">' +
      '<div class="doctor-card__media">' +
        '<img src="' + HMS.url(d.photo) + '" alt="Portrait placeholder for ' + esc(d.name) + '" ' +
          'width="480" height="560">' +
        '<span class="doctor-card__avail doctor-card__avail--' + (today ? 'yes' : 'no') + '">' +
          (today ? HMS.i18n.t('lbl.availableToday') : HMS.i18n.t('lbl.notAvailableToday')) + '</span>' +
      '</div>' +
      '<div class="doctor-card__body">' +
        '<h3 class="doctor-card__name"><a href="' +
          HMS.url('pages/doctor-profile.html?d=' + d.id) + '">' + esc(d.name) + '</a></h3>' +
        '<p class="doctor-card__spec">' + esc(HMS.specName(d.spec)) + '</p>' +
        '<p class="doctor-card__qual">' + esc(d.qualifications) + '</p>' +
        '<div class="doctor-card__rows">' +
          '<span class="doctor-card__row">' + icon('award') + '<span>' + d.experience + ' ' +
            HMS.i18n.t('doc.experience') + ' · ' + esc(d.designation) + '</span></span>' +
          '<span class="doctor-card__row">' + icon('globe') + '<span>' +
            esc(d.languages.join(', ')) + '</span></span>' +
          '<span class="doctor-card__row">' + icon('calendar') + '<span>' +
            (next ? HMS.i18n.t('doc.nextAvailable') + ': ' + HMS.fmt.relativeDate(next.date) + ', ' +
              HMS.fmt.time(next.time) : HMS.i18n.t('doc.notAvailable')) + '</span></span>' +
          (HMS.cfg.site.showConsultationFee ? '<span class="doctor-card__row">' + icon('receipt') + '<span>' +
            HMS.i18n.t('doc.fee') + ': ' + HMS.fmt.money(d.fee) + '</span></span>' : '') +
        '</div>' +
        '<div class="doctor-card__actions">' +
          '<a class="btn btn-accent btn-sm" href="' +
            HMS.url('pages/appointment.html?doctor=' + d.id) + '">' + icon('calendar') +
            '<span data-i18n="btn.bookNow">Book Now</span></a>' +
          '<a class="btn btn-outline btn-sm" href="' +
            HMS.url('pages/doctor-profile.html?d=' + d.id) + '">' +
            '<span data-i18n="btn.viewProfile">View Profile</span></a>' +
        '</div>' +
      '</div></article>';
  };

  /* ======================================================================
     DIRECTORY
     ====================================================================== */
  HMS.doctorsPage = {
    state: { q: '', spec: '', avail: '', lang: '', gender: '', sort: 'exp-desc' },

    init: function () {
      var self = this;
      this.grid = $('#doctor-grid');
      if (!this.grid) return;
      this.countEl = $('#doctor-count');
      this.activeEl = $('#active-filters');

      /* Deep link: ?spec=cardiology from a speciality page */
      var qs = HMS.param('spec');
      if (qs && HMS.specById(qs)) this.state.spec = qs;
      var qq = HMS.param('q');
      if (qq) this.state.q = qq;

      this.buildFilters();
      this.bind();
      this.render(true);
    },

    buildFilters: function () {
      var specs = HMS.getSpecialities();
      var docs = HMS.getDoctors();
      var langs = {};
      docs.forEach(function (d) {
        (d.languages || []).forEach(function (l) { langs[l] = true; });
      });

      var specSel = $('#f-spec');
      if (specSel) {
        specSel.innerHTML = '<option value="">' + HMS.i18n.t('doc.all') + '</option>' +
          specs.map(function (s) {
            var n = HMS.doctorsBySpec(s.id).length;
            if (!n) return '';
            return '<option value="' + s.id + '"' +
              (this.state.spec === s.id ? ' selected' : '') + '>' +
              esc(s.name) + ' (' + n + ')</option>';
          }, this).join('');
      }

      var langSel = $('#f-lang');
      if (langSel) {
        langSel.innerHTML = '<option value="">' + HMS.i18n.t('doc.all') + '</option>' +
          Object.keys(langs).sort().map(function (l) {
            return '<option value="' + esc(l) + '">' + esc(l) + '</option>';
          }).join('');
      }

      var qInput = $('#f-q');
      if (qInput && this.state.q) qInput.value = this.state.q;

      /* The search field's icons are injected here rather than hard-coded into
         the page, so they stay in step with the icon set. */
      var wrap = qInput && qInput.parentNode;
      if (wrap && !$('.input-wrap__icon', wrap)) {
        wrap.insertAdjacentHTML('afterbegin', icon('search', 'input-wrap__icon'));
      }
      var clearBtn = $('#f-q-clear');
      if (clearBtn && !clearBtn.innerHTML.trim()) clearBtn.innerHTML = icon('x');
    },

    bind: function () {
      var self = this;
      var qInput = $('#f-q');
      if (qInput) {
        qInput.addEventListener('input', HMS.debounce(function () {
          self.state.q = qInput.value.trim();
          self.render();
        }, 220));
      }
      var clearQ = $('#f-q-clear');
      if (clearQ) {
        clearQ.addEventListener('click', function () {
          qInput.value = ''; self.state.q = ''; self.render(); qInput.focus();
        });
      }
      [['#f-spec', 'spec'], ['#f-avail', 'avail'], ['#f-lang', 'lang'],
        ['#f-gender', 'gender'], ['#f-sort', 'sort']].forEach(function (pair) {
        var el = $(pair[0]);
        if (!el) return;
        el.addEventListener('change', function () {
          self.state[pair[1]] = el.value;
          self.render();
        });
      });
      var clear = $('#f-clear');
      if (clear) {
        clear.addEventListener('click', function () {
          self.state = { q: '', spec: '', avail: '', lang: '', gender: '', sort: 'exp-desc' };
          if (qInput) qInput.value = '';
          ['#f-spec', '#f-avail', '#f-lang', '#f-gender'].forEach(function (s) {
            var el = $(s); if (el) el.value = '';
          });
          var srt = $('#f-sort'); if (srt) srt.value = 'exp-desc';
          self.render();
          HMS.toast('Filters cleared', null, 'info', 2600);
        });
      }
      document.addEventListener('hms:store', function (e) {
        if (e.detail && (e.detail.key === 'doctors' || e.detail.key === 'appointments' || e.detail.key === '*')) {
          self.buildFilters();
          self.render();
        }
      });
    },

    matches: function (d) {
      var s = this.state;
      if (s.spec && d.spec !== s.spec) return false;
      if (s.gender && d.gender !== s.gender) return false;
      if (s.lang && (d.languages || []).indexOf(s.lang) === -1) return false;

      if (s.q) {
        var hay = (d.name + ' ' + d.designation + ' ' + d.qualifications + ' ' +
          HMS.specName(d.spec) + ' ' + (d.expertise || []).join(' ')).toLowerCase();
        if (hay.indexOf(s.q.toLowerCase()) === -1) return false;
      }

      if (s.avail) {
        var today = new Date();
        if (s.avail === 'today') {
          if (!appt.availableCount(d, HMS.fmt.iso(today))) return false;
        } else if (s.avail === 'tomorrow') {
          var t = new Date(today); t.setDate(t.getDate() + 1);
          if (!appt.availableCount(d, HMS.fmt.iso(t))) return false;
        } else if (s.avail === 'week') {
          var any = false;
          for (var i = 0; i < 7 && !any; i++) {
            var dt = new Date(today); dt.setDate(dt.getDate() + i);
            if (appt.availableCount(d, HMS.fmt.iso(dt))) any = true;
          }
          if (!any) return false;
        }
      }
      return true;
    },

    sorted: function (list) {
      var s = this.state.sort;
      var out = list.slice();
      if (s === 'exp-asc') out.sort(function (a, b) { return a.experience - b.experience; });
      else if (s === 'name') out.sort(function (a, b) { return a.name.localeCompare(b.name); });
      else out.sort(function (a, b) { return b.experience - a.experience; });
      return out;
    },

    renderActive: function () {
      if (!this.activeEl) return;
      var s = this.state, chips = [];
      if (s.q) chips.push(['q', 'Search: "' + s.q + '"']);
      if (s.spec) chips.push(['spec', HMS.specName(s.spec)]);
      if (s.avail) chips.push(['avail', { today: 'Available today', tomorrow: 'Available tomorrow',
        week: 'Available this week' }[s.avail]]);
      if (s.lang) chips.push(['lang', 'Speaks ' + s.lang]);
      if (s.gender) chips.push(['gender', s.gender === 'female' ? 'Female doctor' : 'Male doctor']);

      if (!chips.length) { this.activeEl.innerHTML = ''; return; }
      var self = this;
      this.activeEl.innerHTML = chips.map(function (c) {
        return '<button class="chip is-active" type="button" data-drop="' + c[0] + '">' +
          esc(c[1]) + ' ' + icon('x') + '</button>';
      }).join('');
      $$('[data-drop]', this.activeEl).forEach(function (b) {
        b.addEventListener('click', function () {
          var k = b.dataset.drop;
          self.state[k] = '';
          if (k === 'q') { var qi = $('#f-q'); if (qi) qi.value = ''; }
          else { var el = $('#f-' + k); if (el) el.value = ''; }
          self.render();
        });
      });
    },

    render: function (firstLoad) {
      var self = this;
      var list = this.sorted(HMS.getDoctors().filter(function (d) { return self.matches(d); }));

      if (firstLoad) {
        this.grid.innerHTML = HMS.skeletonCards(6, 'doctor');
        HMS.pretendLoad(360).then(function () { self.paint(list); });
      } else {
        this.paint(list);
      }
    },

    paint: function (list) {
      this.renderActive();
      if (this.countEl) {
        this.countEl.innerHTML = '<strong>' + list.length + '</strong> ' +
          HMS.i18n.t('doc.results') + ' ' +
          (list.length === HMS.getDoctors().length ? 'on the panel' : 'match your filters');
      }

      if (!list.length) {
        this.grid.innerHTML =
          '<div class="empty-state" style="grid-column:1/-1">' +
            '<div class="empty-state__icon">' + icon('userSearch') + '</div>' +
            '<h3 data-i18n="doc.noResults">No consultants match these filters</h3>' +
            '<p data-i18n="doc.noResultsText">Try removing a filter, or search by speciality instead of name.</p>' +
            '<div class="cluster" style="justify-content:center">' +
              '<button class="btn btn-outline" type="button" id="empty-clear">' + icon('refresh') +
                ' Clear all filters</button>' +
              '<a class="btn btn-accent" href="' + HMS.fmt.telHref(cfg.phone.appointment) + '">' +
                icon('phone') + ' Call ' + esc(cfg.phone.appointmentLabel) + '</a>' +
            '</div>' +
          '</div>';
        var ec = $('#empty-clear', this.grid);
        if (ec) ec.addEventListener('click', function () {
          var c = $('#f-clear'); if (c) c.click();
        });
        HMS.i18n.apply(this.grid);
        return;
      }

      this.grid.innerHTML = list.map(HMS.doctorCard).join('');
      HMS.i18n.apply(this.grid);
      HMS.initReveal(this.grid);
    }
  };

  /* ======================================================================
     PROFILE
     ====================================================================== */
  HMS.doctorProfile = {
    init: function () {
      var mount = $('#doctor-profile');
      if (!mount) return;
      var id = HMS.param('d');
      var d = id ? HMS.doctorById(id) : null;

      if (!d) {
        mount.innerHTML =
          '<div class="empty-state"><div class="empty-state__icon">' + icon('userSearch') + '</div>' +
          '<h3>Consultant not found</h3>' +
          '<p>This profile may have been removed from the panel in the admin dashboard, or the link ' +
          'may be incomplete.</p>' +
          '<a class="btn btn-accent" href="' + HMS.url('pages/doctors.html') + '">' +
          icon('userSearch') + ' Browse all consultants</a></div>';
        document.title = 'Consultant not found | ' + cfg.name;
        return;
      }

      document.title = d.name + ' — ' + HMS.specName(d.spec) + ' | ' + cfg.name;
      var crumbs = $('#profile-crumbs');
      if (crumbs) {
        crumbs.innerHTML = HMS.breadcrumb([
          { label: 'Home', href: 'index.html' },
          { label: 'Find a Doctor', href: 'pages/doctors.html' },
          { label: d.name }
        ]);
      }

      var next = appt.nextAvailable(d);
      var schedule = appt.weeklySchedule(d);
      var related = HMS.doctorsBySpec(d.spec).filter(function (x) { return x.id !== d.id; }).slice(0, 3);
      var spec = HMS.specById(d.spec);

      mount.innerHTML =
        '<div class="doc-profile">' +
          '<div>' +
            '<div class="doc-profile__photo">' +
              '<img src="' + HMS.url(d.photo) + '" alt="Portrait placeholder for ' + esc(d.name) +
                '" width="480" height="560" data-eager>' +
            '</div>' +
            '<div class="panel panel--tight mt-6">' +
              (cfg.site.showConsultationFee
                ? '<p class="text-xs muted" style="text-transform:uppercase;letter-spacing:.06em;font-weight:600">' +
                    HMS.i18n.t('doc.fee') + '</p>' +
                  '<p class="price"><span class="price__amount">' + HMS.fmt.money(d.fee) + '</span></p>' +
                  '<p class="price__note">Indicative first-consultation fee. Review within 7 days is charged ' +
                    'at a reduced rate.</p>'
                : '<p class="text-xs muted" style="text-transform:uppercase;letter-spacing:.06em;font-weight:600" ' +
                    'data-i18n="doc.bookTitle">Book a consultation</p>') +
              '<a class="btn btn-accent btn-block mt-4" href="' +
                HMS.url('pages/appointment.html?doctor=' + d.id) + '">' + icon('calendar') +
                '<span data-i18n="btn.bookNow">Book Now</span></a>' +
              '<a class="btn btn-outline btn-block mt-2" href="' +
                HMS.fmt.telHref(cfg.phone.appointment) + '">' + icon('phone') + ' ' +
                esc(cfg.phone.appointmentLabel) + '</a>' +
            '</div>' +
            '<div class="badge badge-demo mt-4">' + HMS.i18n.t('lbl.demoData') + '</div>' +
          '</div>' +

          '<div>' +
            '<h1 class="doc-profile__name">' + esc(d.name) + '</h1>' +
            '<p class="doc-profile__spec">' + esc(d.designation) + ' · ' +
              '<a href="' + HMS.url('pages/speciality-details.html?s=' + d.spec) + '">' +
              esc(HMS.specName(d.spec)) + '</a></p>' +
            '<p class="doc-profile__qual">' + esc(d.qualifications) + '</p>' +

            '<div class="doc-profile__facts">' +
              '<div class="kv"><p class="kv__k">Experience</p><p class="kv__v">' + d.experience +
                ' years</p></div>' +
              '<div class="kv"><p class="kv__k">Languages</p><p class="kv__v" style="font-size:1rem">' +
                esc(d.languages.join(', ')) + '</p></div>' +
              '<div class="kv"><p class="kv__k">Next available</p><p class="kv__v" style="font-size:1rem">' +
                (next ? HMS.fmt.relativeDate(next.date) + ', ' + HMS.fmt.time(next.time)
                  : 'Call the desk') + '</p></div>' +
            '</div>' +

            (d.note ? '<div class="demo-note mb-6">' + icon('info') + '<div>' + esc(d.note) + '</div></div>' : '') +

            '<h2>About ' + esc(d.name.split(' ').slice(0, 2).join(' ')) + '</h2>' +
            '<p class="lead">' + esc(d.bio) + '</p>' +

            '<h3 class="mt-8">Areas of expertise</h3>' +
            '<ul class="check-list check-list--teal mt-4">' +
              (d.expertise || []).map(function (e) {
                return '<li>' + icon('check') + '<span>' + esc(e) + '</span></li>';
              }).join('') +
            '</ul>' +

            '<h3 class="mt-8" id="availability">Consultation timings</h3>' +
            '<p class="text-sm muted">Demonstration schedule. Book online to see live slot availability ' +
              'for a specific date.</p>' +
            '<div class="table-wrap mt-4"><table class="table schedule-table">' +
              '<caption class="sr-only">Weekly consultation schedule</caption>' +
              '<thead><tr><th scope="col">Day</th><th scope="col">Sessions</th>' +
                '<th scope="col" class="num">Slots free</th></tr></thead><tbody>' +
              schedule.map(function (r, idx) {
                var dt = new Date(); dt.setHours(0, 0, 0, 0);
                dt.setDate(dt.getDate() + ((idx - dt.getDay() + 7) % 7));
                var free = r.sessions.length ? appt.availableCount(d, HMS.fmt.iso(dt)) : 0;
                return '<tr><th scope="row">' + esc(r.day) + '</th>' +
                  '<td' + (r.sessions.length ? '' : ' class="off"') + '>' +
                  (r.sessions.length ? r.sessions.map(function (s) {
                    return esc(s.range) + (s.label ? ' <span class="text-xs muted">' + esc(s.label) +
                      '</span>' : '');
                  }).join('<br>') : 'No clinic') + '</td>' +
                  '<td class="num">' + (r.sessions.length
                    ? (free ? '<span class="status-dot status-dot--active">' + free + '</span>'
                      : '<span class="status-dot status-dot--inactive">Full</span>')
                    : '—') + '</td></tr>';
              }).join('') +
            '</tbody></table></div>' +

            '<div class="panel panel--sunk mt-8">' +
              '<h3 class="card__title">Book with ' + esc(d.name) + '</h3>' +
              '<p class="text-sm muted mt-2">Pick a date to see available times. Dates with no clinic ' +
                'cannot be selected.</p>' +
              '<div class="grid grid-2 mt-6" style="align-items:start">' +
                '<div id="profile-cal"></div>' +
                '<div id="profile-slots"><p class="summary-empty">Choose a date to see times.</p></div>' +
              '</div>' +
              '<div class="form-actions"><a class="btn btn-accent" id="profile-book" href="' +
                HMS.url('pages/appointment.html?doctor=' + d.id) + '">' + icon('calendar') +
                ' Continue to booking</a></div>' +
            '</div>' +

            (spec ? '<div class="mt-8"><h3>About the department</h3>' +
              '<p>' + esc(spec.overview[0]) + '</p>' +
              '<a class="btn-link mt-2" href="' + HMS.url('pages/speciality-details.html?s=' + spec.id) +
              '">' + esc(spec.name) + ' department ' + icon('arrowRight') + '</a></div>' : '') +

            (related.length ? '<div class="mt-10"><h3>Other consultants in ' +
              esc(HMS.specName(d.spec)) + '</h3><div class="grid grid-3 mt-4">' +
              related.map(HMS.doctorCard).join('') + '</div></div>' : '') +
          '</div>' +
        '</div>';

      var slotsMount = $('#profile-slots', mount);
      var bookBtn = $('#profile-book', mount);
      HMS.calendar($('#profile-cal', mount), {
        doctor: d,
        onSelect: function (iso) {
          HMS.slotPicker(slotsMount, d, iso, function (t) {
            bookBtn.href = HMS.url('pages/appointment.html?doctor=' + d.id);
            HMS.store.set('bookingDraft', {
              step: 4, specId: d.spec, doctorId: d.id, date: iso, time: t, patient: {}
            });
            bookBtn.innerHTML = icon('arrowRight') + ' Continue with ' + HMS.fmt.time(t) +
              ' on ' + HMS.fmt.date(iso, true);
            bookBtn.classList.add('btn-lg');
          });
        }
      });

      /* Person structured data, flagged as demonstration. */
      var ld = document.createElement('script');
      ld.type = 'application/ld+json';
      ld.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Physician',
        name: d.name,
        medicalSpecialty: HMS.specName(d.spec),
        jobTitle: d.designation,
        knowsLanguage: d.languages,
        worksFor: { '@type': 'Hospital', name: cfg.name },
        disambiguatingDescription: 'DEMONSTRATION DATA — fictional profile created for a website prototype.'
      }, null, 2);
      document.head.appendChild(ld);
    }
  };

  /* ======================================================================
     HOMEPAGE: featured consultants carousel
     ====================================================================== */
  HMS.renderFeaturedDoctors = function (mountSel, n) {
    var mount = $(mountSel);
    if (!mount) return;
    /* Pick the most experienced consultant from each Centre of Excellence, so
       the homepage shows breadth rather than one department. */
    var picked = [];
    HMS.getSpecialities().filter(function (s) { return s.coe; }).forEach(function (s) {
      var docs = HMS.doctorsBySpec(s.id).sort(function (a, b) { return b.experience - a.experience; });
      if (docs[0]) picked.push(docs[0]);
    });
    HMS.getDoctors().sort(function (a, b) { return b.experience - a.experience; })
      .forEach(function (d) {
        if (picked.length < (n || 8) && picked.indexOf(d) === -1) picked.push(d);
      });
    picked = picked.slice(0, n || 8);

    mount.innerHTML = picked.map(function (d) {
      return '<div class="carousel__slide">' + HMS.doctorCard(d) + '</div>';
    }).join('');
  };
})();
