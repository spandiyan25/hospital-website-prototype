/* ==========================================================================
   packages.js — health checkup packages: cards, comparison, detail, booking
   ========================================================================== */

(function () {
  'use strict';
  var HMS = window.HMS;
  var cfg = HMS.cfg;
  var $ = HMS.$, $$ = HMS.$$;
  var icon = HMS.icon, esc = HMS.esc;

  var COMPARE_KEY = 'comparePackages';
  var MAX_COMPARE = 3;

  /* ======================================================================
     CARD
     ====================================================================== */
  HMS.packageCard = function (p, opts) {
    opts = opts || {};
    var shown = (p.tests || []).slice(0, 5);
    var more = (p.tests || []).length - shown.length;
    var inCompare = HMS.packages.compareList().indexOf(p.id) !== -1;

    return '<article class="pkg-card' + (p.featured ? ' pkg-card--featured' : '') + '">' +
      (p.featured ? '<span class="pkg-card__ribbon">' + esc(p.tag || 'Popular') + '</span>' : '') +
      '<div class="pkg-card__head">' +
        '<span class="pkg-card__icon">' + icon(p.icon || 'clipboard') + '</span>' +
        '<h3 class="pkg-card__title">' + esc(HMS.i18n.field(p, 'name')) + '</h3>' +
        '<p class="pkg-card__for">' + esc(p.for) + '</p>' +
        '<div class="price"><span class="price__amount">' + HMS.fmt.money(p.price) + '</span>' +
          (p.wasPrice ? '<span class="price__was">' + HMS.fmt.money(p.wasPrice) + '</span>' : '') +
        '</div>' +
        '<p class="price__note">Demonstration price · ' + esc(p.duration) + '</p>' +
      '</div>' +
      '<div class="pkg-card__body">' +
        '<p class="card__text">' + esc(p.summary) + '</p>' +
        '<ul class="pkg-card__tests">' +
          shown.map(function (t) {
            return '<li>' + icon('check') + '<span>' + esc(t) + '</span></li>';
          }).join('') +
        '</ul>' +
        (more > 0 ? '<p class="pkg-card__more">+ ' + more + ' more tests included</p>' : '') +
      '</div>' +
      '<div class="pkg-card__foot">' +
        '<div class="cluster">' +
          '<a class="btn btn-accent btn-sm" href="' +
            HMS.url('pages/appointment.html?pkg=' + p.id) + '">' + icon('calendar') +
            ' Book this checkup</a>' +
          '<a class="btn btn-outline btn-sm" href="' +
            HMS.url('pages/package-details.html?p=' + p.id) + '">Details</a>' +
        '</div>' +
        (opts.compare === false ? '' :
          '<label class="check pkg-compare-row">' +
            '<input type="checkbox" data-compare="' + p.id + '"' + (inCompare ? ' checked' : '') + '>' +
            '<span data-i18n="btn.compare">Compare</span></label>') +
      '</div></article>';
  };

  /* ======================================================================
     COMPARE TRAY
     ====================================================================== */
  HMS.packages = {
    compareList: function () {
      return HMS.store.get(COMPARE_KEY, []);
    },

    toggleCompare: function (id) {
      var list = this.compareList();
      var i = list.indexOf(id);
      if (i === -1) {
        if (list.length >= MAX_COMPARE) {
          HMS.toast('You can compare three packages',
            'Remove one from the comparison bar first.', 'warn');
          return false;
        }
        list.push(id);
      } else {
        list.splice(i, 1);
      }
      HMS.store.set(COMPARE_KEY, list);
      this.renderTray();
      return true;
    },

    clearCompare: function () {
      HMS.store.set(COMPARE_KEY, []);
      this.renderTray();
      $$('[data-compare]').forEach(function (c) { c.checked = false; });
    },

    renderTray: function () {
      var tray = $('#compare-tray');
      if (!tray) return;
      var list = this.compareList();
      var self = this;

      if (!list.length) { tray.classList.remove('is-open'); tray.innerHTML = ''; return; }

      tray.innerHTML =
        '<div class="compare-tray__items">' +
          list.map(function (id) {
            var p = HMS.packageById(id);
            if (!p) return '';
            return '<span class="compare-tray__item">' + esc(p.name) +
              '<button type="button" data-remove="' + id + '" aria-label="Remove ' + esc(p.name) +
              ' from comparison">' + icon('x') + '</button></span>';
          }).join('') +
        '</div>' +
        '<div class="cluster">' +
          '<button class="btn btn-ghost btn-sm" type="button" id="compare-clear" ' +
            'style="color:#A9BCCE">Clear</button>' +
          '<button class="btn btn-gold btn-sm" type="button" id="compare-open"' +
            (list.length < 2 ? ' disabled' : '') + '>' + icon('list') +
            ' Compare ' + list.length + '</button>' +
        '</div>';
      tray.classList.add('is-open');

      $$('[data-remove]', tray).forEach(function (b) {
        b.addEventListener('click', function () {
          self.toggleCompare(b.dataset.remove);
          var cb = $('[data-compare="' + b.dataset.remove + '"]');
          if (cb) cb.checked = false;
        });
      });
      $('#compare-clear', tray).addEventListener('click', function () { self.clearCompare(); });
      var open = $('#compare-open', tray);
      if (open) open.addEventListener('click', function () { self.openCompare(); });
    },

    openCompare: function () {
      var list = this.compareList().map(HMS.packageById).filter(Boolean);
      if (list.length < 2) return;

      /* Union of all tests across the selected packages, so every row is
         comparable rather than each card listing only its own contents. */
      var allTests = [];
      list.forEach(function (p) {
        (p.tests || []).forEach(function (t) {
          if (allTests.indexOf(t) === -1) allTests.push(t);
        });
      });

      var head = '<tr><th scope="col">Included</th>' +
        list.map(function (p) {
          return '<th scope="col">' + esc(p.name) + '<br>' +
            '<span class="text-xs muted" style="font-weight:400">' + HMS.fmt.money(p.price) +
            '</span></th>';
        }).join('') + '</tr>';

      var metaRows = [
        ['Demonstration price', list.map(function (p) { return HMS.fmt.money(p.price); })],
        ['Approximate duration', list.map(function (p) { return p.duration; })],
        ['Fasting required', list.map(function (p) { return p.fasting ? 'Yes' : 'No'; })],
        ['Number of tests', list.map(function (p) { return String((p.tests || []).length); })],
        ['Intended for', list.map(function (p) { return p.for; })]
      ].map(function (r) {
        return '<tr><td>' + esc(r[0]) + '</td>' +
          r[1].map(function (v) { return '<td>' + esc(v) + '</td>'; }).join('') + '</tr>';
      }).join('');

      var testRows = allTests.map(function (t) {
        return '<tr><td>' + esc(t) + '</td>' +
          list.map(function (p) {
            var has = (p.tests || []).indexOf(t) !== -1;
            return '<td>' + (has
              ? '<span class="tick">' + icon('check') + '<span class="sr-only">Included</span></span>'
              : '<span class="cross">' + icon('x') + '<span class="sr-only">Not included</span></span>') +
              '</td>';
          }).join('') + '</tr>';
      }).join('');

      var bookRow = '<tr><td>Book</td>' + list.map(function (p) {
        return '<td><a class="btn btn-accent btn-sm" href="' +
          HMS.url('pages/appointment.html?pkg=' + p.id) + '">Book</a></td>';
      }).join('') + '</tr>';

      HMS.modal({
        title: 'Compare health checkup packages',
        large: true,
        body: '<div class="table-wrap"><table class="table table-compare">' +
          '<caption class="sr-only">Comparison of selected health checkup packages</caption>' +
          '<thead>' + head + '</thead><tbody>' + metaRows +
          '<tr><td colspan="' + (list.length + 1) + '" style="background:var(--c-surface-alt);' +
          'font-weight:700;text-transform:uppercase;letter-spacing:.06em;font-size:.75rem">' +
          'Tests included</td></tr>' + testRows + bookRow + '</tbody></table></div>' +
          '<div class="demo-note mt-6">' + icon('info') + '<div>Prices and contents are ' +
          '<strong>demonstration data</strong>. Preparation instructions are pending clinical review.</div></div>',
        footer: '<button class="btn btn-outline" type="button" data-close>Close</button>'
      });
    },

    bindCards: function (root) {
      var self = this;
      $$('[data-compare]', root || document).forEach(function (cb) {
        if (cb.dataset.bound) return;
        cb.dataset.bound = '1';
        cb.addEventListener('change', function () {
          var ok = self.toggleCompare(cb.dataset.compare);
          if (!ok) cb.checked = false;
        });
      });
      this.renderTray();
    }
  };

  /* ======================================================================
     LIST PAGE
     ====================================================================== */
  HMS.packagesPage = {
    init: function () {
      var grid = $('#pkg-grid');
      if (!grid) return;
      var self = this;
      this.grid = grid;
      this.state = { q: '', sort: 'price-asc', fasting: '' };

      var q = $('#pkg-q');
      if (q) {
        q.addEventListener('input', HMS.debounce(function () {
          self.state.q = q.value.trim().toLowerCase(); self.render();
        }, 200));
      }
      var sort = $('#pkg-sort');
      if (sort) sort.addEventListener('change', function () {
        self.state.sort = sort.value; self.render();
      });
      var fast = $('#pkg-fasting');
      if (fast) fast.addEventListener('change', function () {
        self.state.fasting = fast.value; self.render();
      });

      document.addEventListener('hms:store', function (e) {
        if (e.detail && (e.detail.key === 'packages' || e.detail.key === '*')) self.render();
      });

      this.render();
    },

    render: function () {
      var s = this.state;
      var list = HMS.getPackages().filter(function (p) {
        if (s.fasting === 'yes' && !p.fasting) return false;
        if (s.fasting === 'no' && p.fasting) return false;
        if (!s.q) return true;
        var hay = (p.name + ' ' + p.for + ' ' + p.summary + ' ' + (p.tests || []).join(' ')).toLowerCase();
        return hay.indexOf(s.q) !== -1;
      });

      if (s.sort === 'price-desc') list.sort(function (a, b) { return b.price - a.price; });
      else if (s.sort === 'tests') list.sort(function (a, b) {
        return (b.tests || []).length - (a.tests || []).length;
      });
      else if (s.sort === 'name') list.sort(function (a, b) { return a.name.localeCompare(b.name); });
      else list.sort(function (a, b) { return a.price - b.price; });

      var count = $('#pkg-count');
      if (count) count.innerHTML = '<strong>' + list.length + '</strong> package' +
        (list.length === 1 ? '' : 's');

      if (!list.length) {
        this.grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1">' +
          '<div class="empty-state__icon">' + icon('search') + '</div>' +
          '<h3>No packages match that search</h3>' +
          '<p>Try a broader term, such as "heart", "diabetes" or "women".</p></div>';
        return;
      }
      this.grid.innerHTML = list.map(function (p) { return HMS.packageCard(p); }).join('');
      HMS.packages.bindCards(this.grid);
      HMS.i18n.apply(this.grid);
      HMS.initReveal(this.grid);
    }
  };

  /* ======================================================================
     DETAIL PAGE
     ====================================================================== */
  HMS.packageDetail = {
    init: function () {
      var mount = $('#pkg-detail');
      if (!mount) return;
      var p = HMS.packageById(HMS.param('p'));

      if (!p) {
        mount.innerHTML = '<div class="empty-state">' +
          '<div class="empty-state__icon">' + icon('package') + '</div>' +
          '<h3>Package not found</h3><p>This package may have been removed in the admin dashboard.</p>' +
          '<a class="btn btn-accent" href="' + HMS.url('pages/health-packages.html') + '">' +
          'See all health packages</a></div>';
        return;
      }

      document.title = p.name + ' | ' + cfg.name;
      var crumbs = $('#pkg-crumbs');
      if (crumbs) {
        crumbs.innerHTML = HMS.breadcrumb([
          { label: 'Home', href: 'index.html' },
          { label: 'Health Packages', href: 'pages/health-packages.html' },
          { label: p.name }
        ]);
      }

      var others = HMS.getPackages().filter(function (x) { return x.id !== p.id; }).slice(0, 3);

      mount.innerHTML =
        '<div class="spec-layout">' +
          '<div>' +
            '<span class="eyebrow">Health checkup package</span>' +
            '<h1>' + esc(p.name) + '</h1>' +
            '<p class="lead">' + esc(p.summary) + '</p>' +

            '<div class="kv-grid mt-6">' +
              '<div class="kv"><p class="kv__k">Demonstration price</p><p class="kv__v">' +
                HMS.fmt.money(p.price) + '</p></div>' +
              '<div class="kv"><p class="kv__k">Duration</p><p class="kv__v" style="font-size:1rem">' +
                esc(p.duration) + '</p></div>' +
              '<div class="kv"><p class="kv__k">Fasting</p><p class="kv__v" style="font-size:1rem">' +
                (p.fasting ? 'Required' : 'Not required') + '</p></div>' +
              '<div class="kv"><p class="kv__k">Tests included</p><p class="kv__v">' +
                (p.tests || []).length + '</p></div>' +
            '</div>' +

            '<h2 class="mt-10">Who this is for</h2>' +
            '<p>' + esc(p.for) + '</p>' +

            '<h2 class="mt-10">Tests included</h2>' +
            '<ul class="check-list check-list--teal mt-4">' +
              (p.tests || []).map(function (t) {
                return '<li>' + icon('check') + '<span>' + esc(t) + '</span></li>';
              }).join('') +
            '</ul>' +

            '<h2 class="mt-10">How to prepare</h2>' +
            '<div class="clinical-flag mb-4">' + icon('alert') +
              '<span data-i18n="lbl.pendingReview">Pending clinical review</span></div>' +
            '<ul class="check-list mt-4">' +
              (p.prep || []).map(function (t) {
                return '<li>' + icon('info') + '<span>' + esc(t) + '</span></li>';
              }).join('') +
            '</ul>' +

            '<h2 class="mt-10">Common questions</h2>' +
            '<div class="accordion mt-4">' +
              (p.faqs || []).map(function (f, i) {
                return '<div class="accordion__item">' +
                  '<button class="accordion__btn" type="button" aria-expanded="' +
                    (i === 0 ? 'true' : 'false') + '" aria-controls="pkgfaq-' + i + '">' +
                    '<span>' + esc(f.q) + '</span><span class="accordion__btn-icon">' +
                    icon('chevronDown') + '</span></button>' +
                  '<div class="accordion__panel" id="pkgfaq-' + i + '"' +
                    (i === 0 ? '' : ' style="height:0"') + '>' +
                    '<div class="accordion__panel-inner"><p>' + esc(f.a) + '</p></div></div></div>';
              }).join('') +
            '</div>' +

            '<div class="demo-note mt-8">' + icon('info') +
              '<div><strong>Demonstration content.</strong> Prices, test lists and preparation ' +
              'instructions are illustrative and must be confirmed and clinically reviewed before ' +
              'publication. No medical claim is made about what this package will detect.</div></div>' +

            (others.length ? '<h2 class="mt-10">Other packages</h2><div class="grid grid-3 mt-4">' +
              others.map(function (o) { return HMS.packageCard(o, { compare: false }); }).join('') +
              '</div>' : '') +
          '</div>' +

          '<aside class="sticky-aside">' +
            '<div class="panel">' +
              '<div class="price"><span class="price__amount">' + HMS.fmt.money(p.price) + '</span>' +
                (p.wasPrice ? '<span class="price__was">' + HMS.fmt.money(p.wasPrice) + '</span>' : '') +
              '</div>' +
              '<p class="price__note">Demonstration price</p>' +
              '<a class="btn btn-accent btn-block mt-4" href="' +
                HMS.url('pages/appointment.html?pkg=' + p.id) + '">' + icon('calendar') +
                ' Book this checkup</a>' +
              '<a class="btn btn-outline btn-block mt-2" href="' +
                HMS.fmt.telHref(cfg.phone.appointment) + '">' + icon('phone') + ' ' +
                esc(cfg.phone.appointmentLabel) + '</a>' +
              '<hr>' +
              '<p class="text-xs muted">Checkup collection runs ' + esc(cfg.hours.lab) + '. ' +
                'Fasting packages are scheduled in the morning.</p>' +
            '</div>' +
            '<div class="panel panel--sunk mt-4">' +
              '<h3 class="card__title" style="font-size:1rem">Not sure which to choose?</h3>' +
              '<p class="text-sm muted mt-2">Compare packages side by side, or call the checkup desk ' +
                'and describe your age and any conditions.</p>' +
              '<a class="btn btn-ghost btn-sm mt-4" href="' +
                HMS.url('pages/health-packages.html#compare') + '">' + icon('list') +
                ' Compare all packages</a>' +
            '</div>' +
          '</aside>' +
        '</div>';

      HMS.initAccordions(mount);
      HMS.packages.bindCards(mount);
      HMS.i18n.apply(mount);
    }
  };
})();
