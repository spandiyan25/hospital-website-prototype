/* ==========================================================================
   admin.js — frontend-only administrative dashboard demonstration
   --------------------------------------------------------------------------
   PURPOSE
     To show hospital management that they can run the website themselves.
     Every create, edit, delete and status change writes to the same
     localStorage store the public pages read from, so a change here is
     visible on the public site immediately:
        add a doctor        -> appears in Find a Doctor and the mega menu
        edit a schedule     -> changes booking slot availability
        publish an article  -> appears in the Health Library
        cancel appointment  -> releases the slot back into the calendar

   WHAT THIS IS NOT
     There is no authentication, no authorisation, no server and no audit
     trail. The sign-in screen accepts anything and says so. This must never
     be described to a client as production-grade access control.
   ========================================================================== */

(function () {
  'use strict';
  var HMS = window.HMS;
  var cfg = HMS.cfg;
  var $ = HMS.$, $$ = HMS.$$;
  var icon = HMS.icon, esc = HMS.esc;
  var appt = HMS.appt;

  /* ======================================================================
     SIDEBAR MODEL
     ====================================================================== */
  var NAV = [
    { group: 'Overview', items: [
      { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' }
    ] },
    { group: 'Patients', items: [
      { id: 'appointments', label: 'Appointments', icon: 'calendar' },
      { id: 'enquiries', label: 'Contact enquiries', icon: 'message' },
      { id: 'feedback', label: 'Patient feedback', icon: 'bell' }
    ] },
    { group: 'Clinical', items: [
      { id: 'doctors', label: 'Doctors', icon: 'userSearch' },
      { id: 'schedules', label: 'Doctor schedules', icon: 'clock' },
      { id: 'departments', label: 'Departments', icon: 'grid' },
      { id: 'packages', label: 'Health packages', icon: 'package' }
    ] },
    { group: 'Content', items: [
      { id: 'articles', label: 'Health articles', icon: 'fileText' },
      { id: 'news', label: 'News', icon: 'newspaper' },
      { id: 'events', label: 'Events and camps', icon: 'users' },
      { id: 'gallery', label: 'Gallery and facilities', icon: 'image' },
      { id: 'testimonials', label: 'Testimonials', icon: 'quote' },
      { id: 'banners', label: 'Homepage banners', icon: 'monitor' }
    ] },
    { group: 'Organisation', items: [
      { id: 'jobs', label: 'Career listings', icon: 'briefcase' },
      { id: 'config', label: 'Hospital configuration', icon: 'settings' }
    ] }
  ];

  /* ======================================================================
     ENTITY SCHEMAS — drive the tables and the edit forms
     ====================================================================== */
  var SCHEMA = {
    doctors: {
      store: 'doctors', title: 'Doctors', single: 'doctor', idPrefix: 'dr',
      searchKeys: ['name', 'designation', 'qualifications'],
      columns: [
        { k: 'name', label: 'Name' },
        { k: 'spec', label: 'Department', render: function (v) { return esc(HMS.specName(v)); } },
        { k: 'designation', label: 'Designation' },
        { k: 'experience', label: 'Experience', cls: 'num', render: function (v) { return v + ' yrs'; } },
        { k: 'fee', label: 'Fee', cls: 'num', render: function (v) { return HMS.fmt.money(v); } }
      ],
      fields: [
        { k: 'name', label: 'Full name', type: 'text', required: true, help: 'Include the Dr. prefix.' },
        { k: 'spec', label: 'Department', type: 'select', required: true, options: 'specialities' },
        { k: 'designation', label: 'Designation', type: 'text', required: true },
        { k: 'qualifications', label: 'Qualifications', type: 'text', required: true },
        { k: 'experience', label: 'Years of experience', type: 'number', required: true },
        { k: 'gender', label: 'Gender', type: 'select', required: true,
          options: [{ v: 'female', l: 'Female' }, { v: 'male', l: 'Male' }] },
        { k: 'languages', label: 'Languages spoken', type: 'tags',
          help: 'Comma separated, for example: Tamil, English, Telugu' },
        { k: 'fee', label: 'Consultation fee', type: 'number', required: true },
        { k: 'bio', label: 'Professional biography', type: 'textarea', required: true },
        { k: 'expertise', label: 'Areas of expertise', type: 'tags', help: 'Comma separated' },
        { k: 'photo', label: 'Photograph path', type: 'text',
          help: 'Leave blank to use a generated monogram placeholder.' },
        { k: 'note', label: 'Booking note', type: 'textarea',
          help: 'Optional. Shown on the booking screen, for example for inpatient-only services.' }
      ],
      defaults: function () {
        return {
          photo: '', languages: ['Tamil', 'English'], expertise: [], fee: 500, experience: 5,
          sessions: [{ days: [1, 2, 3, 4, 5], start: '10:00', end: '13:00', label: 'Morning OPD' }]
        };
      }
    },

    departments: {
      store: 'specialities', title: 'Departments', single: 'department', idPrefix: 'dept',
      searchKeys: ['name', 'short'],
      columns: [
        { k: 'name', label: 'Department' },
        { k: 'coe', label: 'Centre of Excellence', render: function (v) {
          return v ? '<span class="status-dot status-dot--active">Featured</span>'
            : '<span class="status-dot status-dot--inactive">Standard</span>';
        } },
        { k: 'id', label: 'Consultants', cls: 'num', render: function (v) {
          return String(HMS.doctorsBySpec(v).length);
        } },
        { k: 'icon', label: 'Icon' }
      ],
      fields: [
        { k: 'name', label: 'Department name', type: 'text', required: true },
        { k: 'nameTa', label: 'Department name (Tamil)', type: 'text' },
        { k: 'icon', label: 'Icon key', type: 'select', required: true, options: 'icons' },
        { k: 'coe', label: 'Feature as a Centre of Excellence on the homepage', type: 'checkbox' },
        { k: 'short', label: 'Short description', type: 'textarea', required: true,
          help: 'One sentence. Used on cards and in the mega menu.' },
        { k: 'overview', label: 'Overview paragraphs', type: 'paras', required: true,
          help: 'Separate paragraphs with a blank line.' },
        { k: 'conditions', label: 'Conditions treated', type: 'lines', help: 'One per line' },
        { k: 'services', label: 'Services offered', type: 'lines', help: 'One per line' },
        { k: 'facilities', label: 'Facilities', type: 'lines', help: 'One per line' },
        { k: 'prep', label: 'Patient preparation', type: 'lines', help: 'One per line' }
      ],
      defaults: function () {
        return { coe: false, icon: 'stethoscope', conditions: [], services: [],
          facilities: [], prep: [], faqs: [], related: [] };
      }
    },

    packages: {
      store: 'packages', title: 'Health packages', single: 'package', idPrefix: 'pkg',
      searchKeys: ['name', 'for', 'summary'],
      columns: [
        { k: 'name', label: 'Package' },
        { k: 'price', label: 'Price', cls: 'num', render: function (v) { return HMS.fmt.money(v); } },
        { k: 'tests', label: 'Tests', cls: 'num', render: function (v) { return String((v || []).length); } },
        { k: 'duration', label: 'Duration' },
        { k: 'featured', label: 'Featured', render: function (v) {
          return v ? '<span class="status-dot status-dot--active">Yes</span>'
            : '<span class="status-dot status-dot--inactive">No</span>';
        } }
      ],
      fields: [
        { k: 'name', label: 'Package name', type: 'text', required: true },
        { k: 'icon', label: 'Icon key', type: 'select', required: true, options: 'icons' },
        { k: 'price', label: 'Price', type: 'number', required: true },
        { k: 'wasPrice', label: 'Previous price (struck through)', type: 'number' },
        { k: 'duration', label: 'Approximate duration', type: 'text', required: true },
        { k: 'fasting', label: 'Fasting required', type: 'checkbox' },
        { k: 'featured', label: 'Highlight on the homepage', type: 'checkbox' },
        { k: 'tag', label: 'Ribbon label', type: 'text' },
        { k: 'for', label: 'Intended for', type: 'textarea', required: true },
        { k: 'summary', label: 'Summary', type: 'textarea', required: true },
        { k: 'tests', label: 'Tests included', type: 'lines', required: true, help: 'One per line' },
        { k: 'prep', label: 'Preparation instructions', type: 'lines', help: 'One per line' }
      ],
      defaults: function () {
        return { icon: 'clipboard', fasting: true, featured: false, tests: [], prep: [], faqs: [] };
      }
    },

    articles: {
      store: 'articles', title: 'Health articles', single: 'article', idPrefix: 'art',
      searchKeys: ['title', 'category', 'author'],
      columns: [
        { k: 'title', label: 'Title' },
        { k: 'category', label: 'Category' },
        { k: 'author', label: 'Author' },
        { k: 'date', label: 'Date', render: function (v) { return HMS.fmt.date(v, true); } },
        { k: 'status', label: 'Status', render: function (v) {
          return v === 'published'
            ? '<span class="status-dot status-dot--active">Published</span>'
            : '<span class="status-dot status-dot--draft">Draft</span>';
        } }
      ],
      fields: [
        { k: 'title', label: 'Title', type: 'text', required: true },
        { k: 'category', label: 'Category', type: 'text', required: true },
        { k: 'author', label: 'Author', type: 'text', required: true },
        { k: 'date', label: 'Publication date', type: 'date', required: true },
        { k: 'readMins', label: 'Reading time (minutes)', type: 'number' },
        { k: 'status', label: 'Status', type: 'select', required: true,
          options: [{ v: 'published', l: 'Published' }, { v: 'draft', l: 'Draft' }] },
        { k: 'featured', label: 'Feature on the homepage', type: 'checkbox' },
        { k: 'spec', label: 'Related department', type: 'select', options: 'specialities', allowEmpty: true },
        { k: 'excerpt', label: 'Excerpt', type: 'textarea', required: true },
        { k: 'bodyText', label: 'Article body', type: 'textarea', required: true,
          help: 'Plain paragraphs separated by a blank line. Start a line with ## for a heading.' },
        { k: 'tags', label: 'Tags', type: 'tags', help: 'Comma separated' }
      ],
      defaults: function () {
        return { status: 'draft', featured: false, readMins: 5, tags: [],
          date: HMS.fmt.iso(new Date()), image: 'assets/images/article/visit.svg' };
      }
    },

    news: {
      store: 'news', title: 'News', single: 'news item', idPrefix: 'n',
      searchKeys: ['title', 'type'],
      columns: [
        { k: 'title', label: 'Headline' },
        { k: 'type', label: 'Type' },
        { k: 'date', label: 'Date', render: function (v) { return HMS.fmt.date(v, true); } }
      ],
      fields: [
        { k: 'title', label: 'Headline', type: 'text', required: true },
        { k: 'type', label: 'Type', type: 'text', required: true },
        { k: 'date', label: 'Date', type: 'date', required: true },
        { k: 'text', label: 'Text', type: 'textarea', required: true }
      ],
      defaults: function () { return { type: 'Service update', date: HMS.fmt.iso(new Date()) }; }
    },

    events: {
      store: 'events', title: 'Events and camps', single: 'event', idPrefix: 'e',
      searchKeys: ['title', 'venue', 'type'],
      columns: [
        { k: 'title', label: 'Event' },
        { k: 'type', label: 'Type' },
        { k: 'date', label: 'Date', render: function (v) { return HMS.fmt.date(v, true); } },
        { k: 'venue', label: 'Venue' }
      ],
      fields: [
        { k: 'title', label: 'Event title', type: 'text', required: true },
        { k: 'type', label: 'Type', type: 'text', required: true },
        { k: 'date', label: 'Date', type: 'date', required: true },
        { k: 'time', label: 'Time', type: 'text', required: true },
        { k: 'venue', label: 'Venue', type: 'text', required: true },
        { k: 'text', label: 'Description', type: 'textarea', required: true }
      ],
      defaults: function () { return { type: 'Health camp', date: HMS.fmt.iso(new Date()) }; }
    },

    gallery: {
      store: 'facilities', title: 'Gallery and facilities', single: 'facility', idPrefix: 'fac',
      searchKeys: ['name', 'meta'],
      columns: [
        { k: 'name', label: 'Facility' },
        { k: 'meta', label: 'Detail' },
        { k: 'image', label: 'Image path' }
      ],
      fields: [
        { k: 'name', label: 'Facility name', type: 'text', required: true },
        { k: 'meta', label: 'Short detail', type: 'text', required: true,
          help: 'For example: 7 theatres, laminar airflow' },
        { k: 'text', label: 'Description', type: 'textarea', required: true },
        { k: 'image', label: 'Image path', type: 'text', required: true,
          help: 'Relative to the project root, e.g. assets/images/facility/ot.svg' }
      ],
      defaults: function () { return { image: 'assets/images/facility/consult.svg' }; }
    },

    testimonials: {
      store: 'testimonials', title: 'Testimonials', single: 'testimonial', idPrefix: 't',
      searchKeys: ['name', 'detail', 'text'],
      columns: [
        { k: 'name', label: 'Patient' },
        { k: 'detail', label: 'Context' },
        { k: 'spec', label: 'Department', render: function (v) { return esc(HMS.specName(v)); } }
      ],
      fields: [
        { k: 'name', label: 'Patient name', type: 'text', required: true },
        { k: 'detail', label: 'Context', type: 'text', required: true,
          help: 'For example: Knee replacement, Kumarapalayam' },
        { k: 'spec', label: 'Department', type: 'select', options: 'specialities', allowEmpty: true },
        { k: 'text', label: 'Testimonial', type: 'textarea', required: true }
      ],
      defaults: function () { return {}; }
    },

    jobs: {
      store: 'jobs', title: 'Career listings', single: 'vacancy', idPrefix: 'j',
      searchKeys: ['title', 'dept', 'qualification'],
      columns: [
        { k: 'title', label: 'Role' },
        { k: 'dept', label: 'Department' },
        { k: 'type', label: 'Type' },
        { k: 'vacancies', label: 'Vacancies', cls: 'num' },
        { k: 'posted', label: 'Posted', render: function (v) { return HMS.fmt.date(v, true); } }
      ],
      fields: [
        { k: 'title', label: 'Job title', type: 'text', required: true },
        { k: 'dept', label: 'Department', type: 'text', required: true },
        { k: 'type', label: 'Employment type', type: 'select', required: true,
          options: [{ v: 'Full time', l: 'Full time' }, { v: 'Part time', l: 'Part time' },
            { v: 'Contract', l: 'Contract' }, { v: 'Visiting consultant', l: 'Visiting consultant' }] },
        { k: 'exp', label: 'Experience required', type: 'text', required: true },
        { k: 'qualification', label: 'Qualification', type: 'text', required: true },
        { k: 'vacancies', label: 'Number of vacancies', type: 'number', required: true },
        { k: 'posted', label: 'Posted date', type: 'date', required: true },
        { k: 'about', label: 'About the role', type: 'textarea', required: true },
        { k: 'responsibilities', label: 'Responsibilities', type: 'lines', help: 'One per line' },
        { k: 'requirements', label: 'Requirements', type: 'lines', help: 'One per line' }
      ],
      defaults: function () {
        return { type: 'Full time', vacancies: 1, posted: HMS.fmt.iso(new Date()),
          responsibilities: [], requirements: [] };
      }
    }
  };

  HMS.adminSchema = SCHEMA;
  HMS.adminNav = NAV;
})();

/* ==========================================================================
   ADMIN RUNTIME — shell, generic CRUD, and the bespoke views
   ========================================================================== */
(function () {
  'use strict';
  var HMS = window.HMS;
  var cfg = HMS.cfg;
  var $ = HMS.$, $$ = HMS.$$;
  var icon = HMS.icon, esc = HMS.esc;
  var appt = HMS.appt;
  var SCHEMA = HMS.adminSchema;
  var NAV = HMS.adminNav;

  var ICON_KEYS = ['heart', 'bone', 'brain', 'mother', 'ribbon', 'siren', 'stethoscope', 'scalpel',
    'child', 'kidney', 'stomach', 'lungs', 'skin', 'ear', 'eye', 'activity', 'monitor', 'scan',
    'drop', 'clipboard', 'shield', 'briefcase', 'users', 'package', 'flask', 'pill', 'bed'];

  var Admin = HMS.admin = {
    view: 'dashboard',

    init: function () {
      this.root = $('#admin');
      if (!this.root) return;
      if (HMS.store.get('adminLoggedIn', false)) this.renderShell();
      else this.renderLogin();
    },

    /* ---------------- simulated sign-in ---------------- */
    renderLogin: function () {
      var self = this;
      this.root.innerHTML =
        '<div class="container section" style="max-width:560px">' +
          '<div class="panel">' +
            '<span class="eyebrow">Administration</span>' +
            '<h1 style="font-size:var(--fs-h3)">' + esc(cfg.shortName) + ' website administration</h1>' +
            '<p class="text-sm muted">Manage doctors, departments, packages, articles and enquiries.</p>' +

            '<div class="alert alert-danger mt-6">' + icon('alert') +
              '<div><strong>This is not real access control.</strong> There is no authentication, ' +
              'authorisation, session handling or audit logging in this prototype. Any value signs you ' +
              'in. Do not present this as production-grade security — a live deployment needs ' +
              'server-side authentication, role-based permissions and an audit trail.</div></div>' +

            '<form id="admin-login" class="mt-6" novalidate>' +
              '<div class="field mb-5"><label class="field__label" for="a-user">Username</label>' +
                '<input class="input" id="a-user" type="text" value="' + esc(cfg.adminDemo.user) + '"></div>' +
              '<div class="field mb-5"><label class="field__label" for="a-pass">Password</label>' +
                '<input class="input" id="a-pass" type="password" value="' +
                esc(cfg.adminDemo.password) + '"></div>' +
              '<button class="btn btn-primary btn-block" type="submit">' + icon('logIn') +
                ' Open the demonstration dashboard</button>' +
            '</form>' +
            '<hr><a class="btn-link" href="' + HMS.url('index.html') + '">' + icon('arrowLeft') +
              ' Back to the website</a>' +
          '</div>' +
        '</div>';

      $('#admin-login', this.root).addEventListener('submit', function (e) {
        e.preventDefault();
        HMS.store.set('adminLoggedIn', true);
        self.renderShell();
        HMS.toast('Signed in', 'Demonstration dashboard — changes are stored in this browser.', 'success');
      });
    },

    /* ---------------- shell ---------------- */
    renderShell: function () {
      var self = this;
      this.root.innerHTML =
        '<div class="admin-shell">' +
          '<div class="backdrop" id="admin-backdrop"></div>' +
          '<aside class="admin-side" id="admin-side" aria-label="Dashboard sections">' +
            '<div class="admin-side__brand">' + cfg.logoSvg.replace('<svg', '<svg class="brand__mark"') +
              '<span class="brand__text"><span class="brand__name">' + esc(cfg.shortName) +
              '</span><span class="brand__tag">Administration</span></span></div>' +
            '<div class="admin-side__scroll">' +
              NAV.map(function (g) {
                return '<p class="admin-side__group-title">' + esc(g.group) + '</p>' +
                  '<ul class="admin-side__list">' + g.items.map(function (it) {
                    return '<li><button class="admin-side__link" type="button" data-admin-view="' +
                      it.id + '" aria-current="' + (self.view === it.id ? 'true' : 'false') + '">' +
                      icon(it.icon) + '<span>' + esc(it.label) + '</span></button></li>';
                  }).join('') + '</ul>';
              }).join('') +
            '</div>' +
            '<div class="admin-side__foot">' +
              '<a class="btn btn-on-dark btn-sm btn-block" href="' + HMS.url('index.html') + '">' +
                icon('external') + ' View the website</a>' +
              '<button class="btn btn-ghost btn-sm btn-block" type="button" id="admin-reset" ' +
                'style="color:#FFC9C4">' + icon('refresh') + ' Reset demo data</button>' +
              '<button class="btn btn-ghost btn-sm btn-block" type="button" id="admin-logout" ' +
                'style="color:#A9BCCE">' + icon('logout') + ' Sign out</button>' +
            '</div>' +
          '</aside>' +

          '<main class="admin-main">' +
            '<div class="admin-top">' +
              '<button class="btn btn-outline btn-icon admin-burger" type="button" id="admin-burger" ' +
                'aria-label="Open dashboard menu" aria-expanded="false">' + icon('list') + '</button>' +
              '<div><h1 id="admin-title">Dashboard</h1>' +
                '<p class="admin-top__sub" id="admin-sub">Demonstration dashboard — all changes are ' +
                'stored in this browser only</p></div>' +
              '<div class="cluster">' +
                '<span class="badge badge-demo">' + icon('alert') + ' Demo mode</span>' +
              '</div>' +
            '</div>' +
            '<div class="admin-content" id="admin-content"></div>' +
          '</main>' +
        '</div>';

      $$('[data-admin-view]', this.root).forEach(function (b) {
        b.addEventListener('click', function () {
          self.view = b.dataset.adminView;
          $$('[data-admin-view]', self.root).forEach(function (o) {
            o.setAttribute('aria-current', o === b ? 'true' : 'false');
          });
          $('#admin-side').classList.remove('is-open');
          $('#admin-backdrop').classList.remove('is-open');
          self.renderView();
        });
      });

      var burger = $('#admin-burger'), side = $('#admin-side'), bd = $('#admin-backdrop');
      burger.addEventListener('click', function () {
        var open = side.classList.toggle('is-open');
        bd.classList.toggle('is-open', open);
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      bd.addEventListener('click', function () {
        side.classList.remove('is-open'); bd.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      });

      $('#admin-logout').addEventListener('click', function () {
        HMS.store.set('adminLoggedIn', false);
        self.renderLogin();
      });

      $('#admin-reset').addEventListener('click', function () {
        HMS.confirm({
          title: 'Reset all demonstration data?',
          message: 'Every change you have made — doctors, departments, packages, articles, ' +
            'appointments and enquiries — will be discarded and the original demonstration dataset ' +
            'restored.',
          note: 'This affects only this browser. Useful before a client presentation.',
          confirmLabel: 'Reset everything',
          danger: true
        }).then(function (yes) {
          if (!yes) return;
          HMS.store.resetAll();
          HMS.store.set('adminLoggedIn', true);
          self.renderView();
          HMS.toast('Demonstration data restored', 'The site is back to its shipped state.', 'success');
        });
      });

      this.renderView();
    },

    setTitle: function (t, sub) {
      var h = $('#admin-title'), s = $('#admin-sub');
      if (h) h.textContent = t;
      if (s) s.textContent = sub || 'Demonstration dashboard — all changes are stored in this browser only';
    },

    renderView: function () {
      var box = $('#admin-content');
      if (!box) return;
      var v = this.view;

      if (SCHEMA[v]) { this.renderCrud(v); return; }
      if (typeof this['view_' + v] === 'function') {
        box.innerHTML = this['view_' + v]();
        if (typeof this['bind_' + v] === 'function') this['bind_' + v](box);
        HMS.initAccordions(box);
        HMS.i18n.apply(box);
        return;
      }
      box.innerHTML = '<div class="empty-state"><h3>Section not available</h3></div>';
    },

    /* ======================================================================
       DASHBOARD
       ====================================================================== */
    view_dashboard: function () {
      var docs = HMS.getDoctors(), specs = HMS.getSpecialities();
      var all = HMS.getAppointments();
      var up = appt.upcoming();
      var today = HMS.fmt.iso(new Date());
      var todays = all.filter(function (a) { return a.date === today && a.status === 'booked'; });
      var cancelled = all.filter(function (a) { return a.status === 'cancelled'; });
      var enq = HMS.getEnquiries(), fb = HMS.getFeedback(), apps = HMS.getApplications();
      var arts = HMS.getArticles();

      /* Bookings per department, top 6 — a real signal from the demo data. */
      var byDept = {};
      all.forEach(function (a) {
        if (a.status !== 'booked') return;
        byDept[a.specId] = (byDept[a.specId] || 0) + 1;
      });
      var deptRows = Object.keys(byDept).map(function (k) {
        return { name: HMS.specName(k), n: byDept[k] };
      }).sort(function (a, b) { return b.n - a.n; }).slice(0, 6);
      var maxN = deptRows.length ? deptRows[0].n : 1;

      this.setTitle('Dashboard', 'A live view of the demonstration data behind the public website');

      return '<div class="admin-kpis">' +
          this.kpi('Appointments booked', all.filter(function (a) {
            return a.status === 'booked';
          }).length, 'calendar', 'Created through the public website') +
          this.kpi('Today', todays.length, 'clock', HMS.fmt.dateLong(today)) +
          this.kpi('Upcoming', up.length, 'trendingUp', 'From today onwards') +
          this.kpi('Cancelled', cancelled.length, 'xCircle', 'Slots released back') +
          this.kpi('Consultants', docs.length, 'userSearch', 'On the public panel') +
          this.kpi('Departments', specs.length, 'grid',
            specs.filter(function (s) { return s.coe; }).length + ' featured as Centres of Excellence') +
          this.kpi('Enquiries', enq.length + fb.length, 'message',
            enq.length + ' contact, ' + fb.length + ' feedback') +
          this.kpi('Job applications', apps.length, 'briefcase', 'Via the careers page') +
        '</div>' +

        '<div class="alert alert-warn mt-6">' + icon('alert') +
          '<div><strong>Demonstration environment.</strong> These figures come from activity in this ' +
          'browser, not from a hospital system. Create a booking on the public site and it will appear ' +
          'here within a second; publish an article here and it will appear in the Health Library.</div></div>' +

        '<div class="grid grid-2 mt-6" style="align-items:start">' +
          '<div class="panel">' +
            '<div class="panel__head"><h2 style="font-size:var(--fs-h4);margin:0">' +
              'Bookings by department</h2></div>' +
            (deptRows.length
              ? '<div class="stack">' + deptRows.map(function (r) {
                return '<div><div class="between" style="margin-bottom:6px">' +
                  '<span class="text-sm">' + esc(r.name) + '</span>' +
                  '<strong class="text-sm">' + r.n + '</strong></div>' +
                  '<div class="progress"><div class="progress__bar" style="width:' +
                  Math.round(r.n / maxN * 100) + '%"></div></div></div>';
              }).join('') + '</div>'
              : '<p class="text-sm muted">No bookings yet. Create one on the public website to see ' +
                'this chart populate.</p>') +
          '</div>' +

          '<div class="panel">' +
            '<div class="panel__head"><h2 style="font-size:var(--fs-h4);margin:0">' +
              'Next appointments</h2>' +
              '<button class="btn btn-ghost btn-sm" type="button" data-goto="appointments">' +
              'Manage' + icon('arrowRight') + '</button></div>' +
            (up.length
              ? '<div class="table-wrap"><table class="table"><thead><tr>' +
                '<th scope="col">When</th><th scope="col">Patient</th>' +
                '<th scope="col">Consultant</th></tr></thead><tbody>' +
                up.slice(0, 6).map(function (a) {
                  return '<tr><th scope="row">' + HMS.fmt.date(a.date, true) + '<br>' +
                    '<span class="text-xs muted">' + HMS.fmt.time(a.time) + '</span></th>' +
                    '<td>' + esc(a.patientName) + '</td>' +
                    '<td>' + esc(a.doctorName || '') + '</td></tr>';
                }).join('') + '</tbody></table></div>'
              : '<p class="text-sm muted">Nothing scheduled.</p>') +
          '</div>' +
        '</div>' +

        '<div class="grid grid-2 mt-6" style="align-items:start">' +
          '<div class="panel">' +
            '<div class="panel__head"><h2 style="font-size:var(--fs-h4);margin:0">Content status</h2>' +
              '<button class="btn btn-ghost btn-sm" type="button" data-goto="articles">' +
              'Articles' + icon('arrowRight') + '</button></div>' +
            '<dl class="def-list">' +
              '<div class="def-row"><dt>Published articles</dt><dd>' +
                arts.filter(function (a) { return a.status === 'published'; }).length + '</dd></div>' +
              '<div class="def-row"><dt>Drafts</dt><dd>' +
                arts.filter(function (a) { return a.status !== 'published'; }).length + '</dd></div>' +
              '<div class="def-row"><dt>News items</dt><dd>' + HMS.getNews().length + '</dd></div>' +
              '<div class="def-row"><dt>Upcoming events</dt><dd>' + HMS.getEvents().filter(function (e) {
                return e.date >= today;
              }).length + '</dd></div>' +
              '<div class="def-row"><dt>Health packages</dt><dd>' + HMS.getPackages().length + '</dd></div>' +
              '<div class="def-row"><dt>Open vacancies</dt><dd>' + HMS.getJobs().length + '</dd></div>' +
            '</dl>' +
          '</div>' +

          '<div class="panel">' +
            '<div class="panel__head"><h2 style="font-size:var(--fs-h4);margin:0">' +
              'What changes here affects the public site</h2></div>' +
            '<ul class="check-list check-list--teal">' +
              '<li>' + icon('check') + '<span>Adding a doctor puts them in <strong>Find a Doctor</strong>, ' +
                'the specialities mega menu and the booking flow.</span></li>' +
              '<li>' + icon('check') + '<span>Editing a schedule changes which <strong>slots</strong> ' +
                'the public calendar offers.</span></li>' +
              '<li>' + icon('check') + '<span>Publishing an article makes it appear in the ' +
                '<strong>Health Library</strong>.</span></li>' +
              '<li>' + icon('check') + '<span>Cancelling an appointment <strong>releases its slot</strong> ' +
                'back into the calendar.</span></li>' +
              '<li>' + icon('check') + '<span>Marking a department as a Centre of Excellence features it ' +
                'on the <strong>homepage</strong>.</span></li>' +
            '</ul>' +
          '</div>' +
        '</div>';
    },

    bind_dashboard: function (box) {
      var self = this;
      $$('[data-goto]', box).forEach(function (b) {
        b.addEventListener('click', function () {
          var target = $('[data-admin-view="' + b.dataset.goto + '"]');
          if (target) target.click();
        });
      });
    },

    kpi: function (label, value, ic, trend) {
      return '<div class="kpi"><div class="kpi__top"><p class="kpi__k">' + esc(label) + '</p>' +
        '<span class="kpi__icon">' + icon(ic) + '</span></div>' +
        '<p class="kpi__v">' + HMS.fmt.num(value) + '</p>' +
        '<p class="kpi__trend">' + esc(trend || '') + '</p></div>';
    },

    /* ======================================================================
       APPOINTMENTS
       ====================================================================== */
    view_appointments: function () {
      var all = HMS.getAppointments();
      this.setTitle('Appointment management',
        all.length + ' demonstration appointment' + (all.length === 1 ? '' : 's') +
        ' created through the public website');

      if (!all.length) {
        return '<div class="empty-state"><div class="empty-state__icon">' + icon('calendar') + '</div>' +
          '<h3>No appointments yet</h3>' +
          '<p>Appointments booked on the public website appear here, where they can be cancelled or ' +
          'rescheduled. Cancelling one releases its slot back into the public calendar.</p>' +
          '<a class="btn btn-accent" href="' + HMS.url('pages/appointment.html') + '" target="_blank">' +
          icon('external') + ' Open the booking page</a></div>';
      }

      return '<div class="admin-toolbar">' +
          '<div class="input-wrap">' + icon('search', 'input-wrap__icon') +
            '<input class="input input-search" id="ap-q" type="search" ' +
            'placeholder="Search by patient, reference, consultant or mobile" ' +
            'aria-label="Search appointments"></div>' +
          '<select class="select" id="ap-status" aria-label="Filter by status" style="max-width:190px">' +
            '<option value="">All statuses</option><option value="booked">Confirmed</option>' +
            '<option value="cancelled">Cancelled</option></select>' +
          '<select class="select" id="ap-when" aria-label="Filter by date" style="max-width:190px">' +
            '<option value="">All dates</option><option value="today">Today</option>' +
            '<option value="upcoming">Upcoming</option><option value="past">Past</option></select>' +
          '<button class="btn btn-outline btn-sm" type="button" id="ap-export">' + icon('download') +
            ' Export CSV</button>' +
        '</div>' +
        '<div id="ap-table"></div>';
    },

    bind_appointments: function (box) {
      var self = this;
      if (!$('#ap-table', box)) return;
      var state = { q: '', status: '', when: '' };

      function list() {
        var today = HMS.fmt.iso(new Date());
        return HMS.getAppointments().filter(function (a) {
          if (state.status && a.status !== state.status) return false;
          if (state.when === 'today' && a.date !== today) return false;
          if (state.when === 'upcoming' && !(a.date >= today && a.status === 'booked')) return false;
          if (state.when === 'past' && a.date >= today) return false;
          if (state.q) {
            var hay = [a.patientName, a.ref, a.doctorName, a.mobile, a.uhid]
              .join(' ').toLowerCase();
            if (hay.indexOf(state.q) === -1) return false;
          }
          return true;
        }).sort(function (a, b) { return (b.date + b.time).localeCompare(a.date + a.time); });
      }

      function paint() {
        var rows = list();
        var mount = $('#ap-table', box);
        if (!rows.length) {
          mount.innerHTML = '<div class="empty-state"><h3>No appointments match these filters</h3>' +
            '<p>Clear the search or change the filters above.</p></div>';
          return;
        }
        mount.innerHTML = '<p class="result-count mb-4"><strong>' + rows.length +
          '</strong> appointment' + (rows.length === 1 ? '' : 's') + '</p>' +
          '<div class="table-wrap"><table class="table">' +
          '<caption class="sr-only">Demonstration appointments</caption><thead><tr>' +
          '<th scope="col">Reference</th><th scope="col">Patient</th><th scope="col">Consultant</th>' +
          '<th scope="col">When</th><th scope="col">Status</th>' +
          '<th scope="col" class="num">Actions</th></tr></thead><tbody>' +
          rows.map(function (a) {
            return '<tr><th scope="row"><code>' + esc(a.ref) + '</code></th>' +
              '<td>' + esc(a.patientName) + '<br><span class="text-xs muted">' + esc(a.mobile) +
                ' · ' + esc(a.age || '') + (a.gender ? ', ' + esc(a.gender) : '') + '</span></td>' +
              '<td>' + esc(a.doctorName || '') + '<br><span class="text-xs muted">' +
                esc(HMS.specName(a.specId)) + '</span></td>' +
              '<td>' + HMS.fmt.date(a.date, true) + '<br><span class="text-xs muted">' +
                HMS.fmt.time(a.time) + '</span></td>' +
              '<td>' + (a.status === 'booked'
                ? '<span class="status-dot status-dot--active">Confirmed</span>'
                : '<span class="status-dot status-dot--cancelled">Cancelled</span>') + '</td>' +
              '<td class="num"><div class="table__actions">' +
                '<button class="btn btn-ghost btn-sm" type="button" data-ap-view="' + esc(a.ref) +
                  '" aria-label="View ' + esc(a.ref) + '">' + icon('eye') + '</button>' +
                (a.status === 'booked'
                  ? '<button class="btn btn-ghost btn-sm" type="button" data-appt-reschedule="' +
                    esc(a.ref) + '" aria-label="Reschedule ' + esc(a.ref) + '">' + icon('calendar') +
                    '</button>' +
                    '<button class="btn btn-ghost btn-sm" type="button" data-appt-cancel="' +
                    esc(a.ref) + '" aria-label="Cancel ' + esc(a.ref) + '">' + icon('x') + '</button>'
                  : '') +
              '</div></td></tr>';
          }).join('') + '</tbody></table></div>';

        HMS.bindApptActions(mount, paint);
        $$('[data-ap-view]', mount).forEach(function (b) {
          b.addEventListener('click', function () {
            var rec = appt.byRef(b.dataset.apView);
            if (!rec) return;
            HMS.modal({
              title: 'Appointment ' + rec.ref,
              body: HMS.apptCard(rec, { actions: false }),
              footer: '<button class="btn btn-outline" type="button" data-close>Close</button>'
            });
          });
        });
      }

      var q = $('#ap-q', box);
      q.addEventListener('input', HMS.debounce(function () {
        state.q = q.value.trim().toLowerCase(); paint();
      }, 200));
      $('#ap-status', box).addEventListener('change', function () {
        state.status = this.value; paint();
      });
      $('#ap-when', box).addEventListener('change', function () {
        state.when = this.value; paint();
      });
      $('#ap-export', box).addEventListener('click', function () {
        self.exportCsv(list(), [
          ['ref', 'Reference'], ['date', 'Date'], ['time', 'Time'],
          ['patientName', 'Patient'], ['age', 'Age'], ['gender', 'Gender'],
          ['mobile', 'Mobile'], ['doctorName', 'Consultant'],
          ['specId', 'Department'], ['status', 'Status'], ['reason', 'Reason']
        ], 'appointments');
      });

      paint();
    },

    /* ======================================================================
       DOCTOR SCHEDULES — the view that visibly changes public availability
       ====================================================================== */
    view_schedules: function () {
      this.setTitle('Doctor schedule management',
        'Editing a schedule here immediately changes the slots the public booking calendar offers');
      return '<div class="alert alert-info mb-6">' + icon('info') +
          '<div>Sessions are generated into 20-minute slots. Remove every session from a day and the ' +
          'public calendar will show that day as having no clinic. Save a change, then open the ' +
          'booking page to see it take effect.</div></div>' +
        '<div class="admin-toolbar">' +
          '<div class="input-wrap">' + icon('search', 'input-wrap__icon') +
            '<input class="input input-search" id="sc-q" type="search" ' +
            'placeholder="Search consultants" aria-label="Search consultants"></div>' +
          '<a class="btn btn-outline btn-sm" href="' + HMS.url('pages/appointment.html') +
            '" target="_blank">' + icon('external') + ' Open booking page</a>' +
        '</div>' +
        '<div id="sc-list"></div>';
    },

    bind_schedules: function (box) {
      var self = this;
      var mount = $('#sc-list', box);
      if (!mount) return;
      var q = '';

      function paint() {
        var docs = HMS.getDoctors().filter(function (d) {
          if (!q) return true;
          return (d.name + ' ' + HMS.specName(d.spec)).toLowerCase().indexOf(q) !== -1;
        });
        if (!docs.length) {
          mount.innerHTML = '<div class="empty-state"><h3>No consultants match that search</h3></div>';
          return;
        }
        mount.innerHTML = '<div class="stack">' + docs.map(function (d) {
          var weekly = appt.weeklySchedule(d);
          var next = appt.nextAvailable(d);
          return '<div class="panel panel--tight">' +
            '<div class="panel__head" style="margin-bottom:var(--s-4);padding-bottom:var(--s-3)">' +
              '<div><h3 style="font-size:var(--fs-h4);margin:0">' + esc(d.name) + '</h3>' +
              '<p class="text-xs muted">' + esc(HMS.specName(d.spec)) + ' · ' +
              (d.sessions || []).length + ' session' + ((d.sessions || []).length === 1 ? '' : 's') +
              ' · ' + (next ? 'next free ' + HMS.fmt.date(next.date, true) + ', ' +
                HMS.fmt.time(next.time) : 'no free slots in 3 weeks') + '</p></div>' +
              '<button class="btn btn-outline btn-sm" type="button" data-sc-edit="' + d.id + '">' +
              icon('edit') + ' Edit schedule</button></div>' +
            '<div class="table-wrap"><table class="table"><thead><tr>' +
              HMS.fmt.daysShort.map(function (dd) {
                return '<th scope="col">' + dd + '</th>';
              }).join('') + '</tr></thead><tbody><tr>' +
              weekly.map(function (r) {
                return '<td' + (r.sessions.length ? '' : ' class="off"') + '>' +
                  (r.sessions.length
                    ? r.sessions.map(function (s) {
                      return '<span class="text-xs">' + esc(s.range) + '</span>';
                    }).join('<br>')
                    : '<span class="text-xs muted">—</span>') + '</td>';
              }).join('') + '</tr></tbody></table></div></div>';
        }).join('') + '</div>';

        $$('[data-sc-edit]', mount).forEach(function (b) {
          b.addEventListener('click', function () { self.editSchedule(b.dataset.scEdit, paint); });
        });
      }

      $('#sc-q', box).addEventListener('input', HMS.debounce(function () {
        q = this.value.trim().toLowerCase(); paint();
      }, 200));
      paint();
    },

    editSchedule: function (docId, after) {
      var docs = HMS.getDoctors();
      var d = docs.filter(function (x) { return x.id === docId; })[0];
      if (!d) return;
      var sessions = JSON.parse(JSON.stringify(d.sessions || []));

      function rowHtml(s, i) {
        return '<div class="panel panel--sunk mb-4" data-sess="' + i + '">' +
          '<div class="between mb-3"><strong class="text-sm">Session ' + (i + 1) + '</strong>' +
            '<button class="btn btn-ghost btn-sm" type="button" data-sess-del="' + i + '">' +
            icon('trash') + ' Remove</button></div>' +
          '<div class="form-grid form-grid--3">' +
            '<div class="field"><label class="field__label">Label</label>' +
              '<input class="input" data-f="label" value="' + esc(s.label || '') + '"></div>' +
            '<div class="field"><label class="field__label">Starts</label>' +
              '<input class="input" type="time" data-f="start" value="' + esc(s.start) + '"></div>' +
            '<div class="field"><label class="field__label">Ends</label>' +
              '<input class="input" type="time" data-f="end" value="' + esc(s.end) + '"></div>' +
          '</div>' +
          '<fieldset class="fieldset mt-4"><legend>Days</legend><div class="cluster">' +
            HMS.fmt.daysShort.map(function (dd, k) {
              return '<label class="check"><input type="checkbox" data-day="' + k + '"' +
                (s.days.indexOf(k) !== -1 ? ' checked' : '') + '><span>' + dd + '</span></label>';
            }).join('') + '</div></fieldset></div>';
      }

      var m = HMS.modal({
        title: 'Schedule — ' + d.name,
        large: true,
        body: '<p class="text-sm muted">Slots are generated at 20-minute intervals inside each session. ' +
          'Changes take effect on the public booking calendar as soon as you save.</p>' +
          '<div id="sess-rows" class="mt-6">' + sessions.map(rowHtml).join('') + '</div>' +
          '<button class="btn btn-outline btn-sm" type="button" id="sess-add">' + icon('plus') +
          ' Add a session</button>',
        footer: '<button class="btn btn-outline" type="button" data-close>Cancel</button>' +
          '<button class="btn btn-primary" type="button" id="sess-save">' + icon('save') +
          ' Save schedule</button>'
      });

      function repaint() {
        $('#sess-rows', m.el).innerHTML = sessions.length
          ? sessions.map(rowHtml).join('')
          : '<p class="summary-empty">No sessions. This consultant will show no available dates ' +
            'on the public booking calendar.</p>';
        bindRows();
      }

      function readRows() {
        var out = [];
        $$('[data-sess]', m.el).forEach(function (row) {
          var days = [];
          $$('[data-day]', row).forEach(function (c) {
            if (c.checked) days.push(+c.dataset.day);
          });
          out.push({
            label: $('[data-f="label"]', row).value.trim(),
            start: $('[data-f="start"]', row).value,
            end: $('[data-f="end"]', row).value,
            days: days
          });
        });
        return out;
      }

      function bindRows() {
        $$('[data-sess-del]', m.el).forEach(function (b) {
          b.addEventListener('click', function () {
            sessions = readRows();
            sessions.splice(+b.dataset.sessDel, 1);
            repaint();
          });
        });
      }

      bindRows();
      $('#sess-add', m.el).addEventListener('click', function () {
        sessions = readRows();
        sessions.push({ label: 'New session', start: '10:00', end: '12:00', days: [1, 3, 5] });
        repaint();
      });

      $('#sess-save', m.el).addEventListener('click', function () {
        var next = readRows();
        var bad = next.filter(function (s) {
          return !s.start || !s.end || appt.toMins(s.end) <= appt.toMins(s.start) || !s.days.length;
        });
        if (bad.length) {
          HMS.toast('Check the sessions',
            'Each session needs a start before its end, and at least one day.', 'error');
          return;
        }
        d.sessions = next;
        HMS.store.save('doctors', docs);
        HMS.toast('Schedule saved',
          'The public booking calendar for ' + d.name + ' now reflects this.', 'success');
        m.close();
        if (after) after();
      });
    },

    /* ======================================================================
       BANNERS
       ====================================================================== */
    view_banners: function () {
      this.setTitle('Homepage banners', 'The hero headline and call-to-action shown on the homepage');
      var b = HMS.store.get('banner', {
        eyebrow: HMS.i18n.t('hero.eyebrow'),
        title: HMS.i18n.t('hero.title'),
        text: HMS.i18n.t('hero.text'),
        cta1: HMS.i18n.t('hero.cta1'),
        cta2: HMS.i18n.t('hero.cta2')
      });
      return '<div class="alert alert-info mb-6">' + icon('info') +
          '<div>These values override the homepage hero. Save, then open the homepage to see the ' +
          'change. Reset to defaults restores the shipped copy.</div></div>' +
        '<form class="panel" id="banner-form" novalidate>' +
          '<div class="field mb-5"><label class="field__label" for="b-eyebrow">Eyebrow</label>' +
            '<input class="input" id="b-eyebrow" value="' + esc(b.eyebrow) + '"></div>' +
          '<div class="field mb-5"><label class="field__label" for="b-title">Headline</label>' +
            '<textarea class="textarea" id="b-title" style="min-height:80px">' + esc(b.title) +
            '</textarea></div>' +
          '<div class="field mb-5"><label class="field__label" for="b-text">Supporting text</label>' +
            '<textarea class="textarea" id="b-text">' + esc(b.text) + '</textarea></div>' +
          '<div class="form-grid">' +
            '<div class="field"><label class="field__label" for="b-cta1">Primary button</label>' +
              '<input class="input" id="b-cta1" value="' + esc(b.cta1) + '"></div>' +
            '<div class="field"><label class="field__label" for="b-cta2">Secondary button</label>' +
              '<input class="input" id="b-cta2" value="' + esc(b.cta2) + '"></div>' +
          '</div>' +
          '<div class="form-actions">' +
            '<button class="btn btn-primary" type="submit">' + icon('save') + ' Save banner</button>' +
            '<button class="btn btn-outline" type="button" id="b-reset">' + icon('refresh') +
              ' Reset to default</button>' +
            '<a class="btn btn-ghost" href="' + HMS.url('index.html') + '" target="_blank">' +
              icon('external') + ' View homepage</a>' +
          '</div>' +
        '</form>';
    },

    bind_banners: function (box) {
      var self = this;
      var form = $('#banner-form', box);
      if (!form) return;
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        HMS.store.set('banner', {
          eyebrow: $('#b-eyebrow', box).value,
          title: $('#b-title', box).value,
          text: $('#b-text', box).value,
          cta1: $('#b-cta1', box).value,
          cta2: $('#b-cta2', box).value
        });
        HMS.toast('Banner saved', 'Open the homepage to see it.', 'success');
      });
      $('#b-reset', box).addEventListener('click', function () {
        HMS.store.remove('banner');
        HMS.toast('Banner reset', 'The shipped homepage copy is back.', 'info');
        self.renderView();
      });
    },

    /* ======================================================================
       ENQUIRIES / FEEDBACK (read-only inboxes with status)
       ====================================================================== */
    view_enquiries: function () {
      this.setTitle('Contact enquiries', 'Submitted through the public contact and callback forms');
      return this.inbox('enquiries', 'enquiry');
    },
    bind_enquiries: function (box) { this.bindInbox(box, 'enquiries'); },

    view_feedback: function () {
      this.setTitle('Patient feedback', 'Submitted through the feedback form');
      return this.inbox('feedback', 'feedback entry');
    },
    bind_feedback: function (box) { this.bindInbox(box, 'feedback'); },

    inbox: function (key, single) {
      var rows = HMS.store.get(key, []);
      if (!rows.length) {
        return '<div class="empty-state"><div class="empty-state__icon">' + icon('message') + '</div>' +
          '<h3>Nothing here yet</h3><p>Submit the form on the public website and it will appear here. ' +
          'Nothing is emailed anywhere — this is a local demonstration inbox.</p>' +
          '<a class="btn btn-accent" href="' + HMS.url('pages/contact.html') + '" target="_blank">' +
          icon('external') + ' Open the contact page</a></div>';
      }
      return '<div class="admin-toolbar">' +
          '<div class="input-wrap">' + icon('search', 'input-wrap__icon') +
            '<input class="input input-search" data-inbox-q type="search" placeholder="Search ' +
            esc(single) + 's" aria-label="Search"></div>' +
          '<button class="btn btn-outline btn-sm" data-inbox-export type="button">' +
            icon('download') + ' Export CSV</button>' +
        '</div><div data-inbox-list></div>';
    },

    bindInbox: function (box, key) {
      var self = this;
      var mount = $('[data-inbox-list]', box);
      if (!mount) return;
      var q = '';

      function list() {
        return HMS.store.get(key, []).filter(function (r) {
          if (!q) return true;
          return JSON.stringify(r).toLowerCase().indexOf(q) !== -1;
        });
      }

      function paint() {
        var rows = list();
        if (!rows.length) {
          mount.innerHTML = '<div class="empty-state"><h3>Nothing matches that search</h3></div>';
          return;
        }
        mount.innerHTML = '<p class="result-count mb-4"><strong>' + rows.length + '</strong> item' +
          (rows.length === 1 ? '' : 's') + '</p><div class="stack">' +
          rows.map(function (r) {
            return '<div class="panel panel--tight">' +
              '<div class="between mb-3">' +
                '<div><strong>' + esc(r.name || r.patientName || 'Anonymous') + '</strong>' +
                  '<p class="text-xs muted">' + esc(r.mobile || '') +
                  (r.email ? ' · ' + esc(r.email) : '') + ' · ' +
                  new Date(r.created).toLocaleString('en-IN') + '</p></div>' +
                '<div class="cluster cluster-sm">' +
                  '<span class="badge ' + (r.handled ? 'badge-success' : 'badge-warn') + '">' +
                    (r.handled ? 'Handled' : 'New') + '</span>' +
                  '<button class="btn btn-ghost btn-sm" type="button" data-toggle="' + esc(r.id) + '">' +
                    icon(r.handled ? 'refresh' : 'check') + '</button>' +
                  '<button class="btn btn-ghost btn-sm" type="button" data-del="' + esc(r.id) +
                    '" aria-label="Delete">' + icon('trash') + '</button>' +
                '</div></div>' +
              (r.subject ? '<p class="text-sm"><strong>' + esc(r.subject) + '</strong></p>' : '') +
              '<p class="text-sm">' + esc(r.message || r.comments || '—') + '</p></div>';
          }).join('') + '</div>';

        $$('[data-toggle]', mount).forEach(function (b) {
          b.addEventListener('click', function () {
            var all = HMS.store.get(key, []);
            all.forEach(function (r) { if (r.id === b.dataset.toggle) r.handled = !r.handled; });
            HMS.store.set(key, all);
            paint();
          });
        });
        $$('[data-del]', mount).forEach(function (b) {
          b.addEventListener('click', function () {
            HMS.confirm({
              title: 'Delete this entry?',
              message: 'It will be removed from this demonstration inbox.',
              danger: true, confirmLabel: 'Delete'
            }).then(function (yes) {
              if (!yes) return;
              HMS.store.set(key, HMS.store.get(key, []).filter(function (r) {
                return r.id !== b.dataset.del;
              }));
              paint();
              HMS.toast('Deleted', null, 'success', 2400);
            });
          });
        });
      }

      var qi = $('[data-inbox-q]', box);
      if (qi) qi.addEventListener('input', HMS.debounce(function () {
        q = this.value.trim().toLowerCase(); paint();
      }, 200));
      var ex = $('[data-inbox-export]', box);
      if (ex) ex.addEventListener('click', function () {
        self.exportCsv(list(), [['created', 'Received'], ['name', 'Name'], ['mobile', 'Mobile'],
          ['email', 'Email'], ['subject', 'Subject'], ['message', 'Message'],
          ['handled', 'Handled']], key);
      });
      paint();
    },

    /* ======================================================================
       CONFIGURATION
       ====================================================================== */
    view_config: function () {
      this.setTitle('Hospital configuration', 'Branding, contact details and site behaviour');
      var o = HMS.store.get('configOverride', {});
      function val(path, fallback) {
        return o[path] !== undefined ? o[path] : fallback;
      }
      var a = cfg.address;
      return '<div class="alert alert-warn mb-6">' + icon('alert') +
          '<div>In this prototype, <code>js/config.js</code> is the source of truth — one file holds ' +
          'the hospital name, logo, every phone number, the address, social links and brand colours. ' +
          'This screen demonstrates how those values would be editable from a dashboard once a ' +
          'backend exists. Changes made here are stored locally and applied as overrides.</div></div>' +
        '<form class="panel" id="config-form" novalidate>' +
          '<h2 style="font-size:var(--fs-h4)">Identity</h2>' +
          '<div class="form-grid mt-4">' +
            '<div class="field"><label class="field__label" for="c-name">Hospital name</label>' +
              '<input class="input" id="c-name" data-c="name" value="' +
              esc(val('name', cfg.name)) + '"></div>' +
            '<div class="field"><label class="field__label" for="c-short">Short name</label>' +
              '<input class="input" id="c-short" data-c="shortName" value="' +
              esc(val('shortName', cfg.shortName)) + '"></div>' +
            '<div class="field span-2"><label class="field__label" for="c-tag">Tagline</label>' +
              '<input class="input" id="c-tag" data-c="tagline" value="' +
              esc(val('tagline', cfg.tagline)) + '"></div>' +
          '</div>' +

          '<h2 style="font-size:var(--fs-h4)" class="mt-8">Contact numbers</h2>' +
          '<div class="form-grid mt-4">' +
            '<div class="field"><label class="field__label" for="c-emg">Emergency</label>' +
              '<input class="input" id="c-emg" data-c="phone.emergencyLabel" value="' +
              esc(val('phone.emergencyLabel', cfg.phone.emergencyLabel)) + '"></div>' +
            '<div class="field"><label class="field__label" for="c-amb">Ambulance</label>' +
              '<input class="input" id="c-amb" data-c="phone.ambulanceLabel" value="' +
              esc(val('phone.ambulanceLabel', cfg.phone.ambulanceLabel)) + '"></div>' +
            '<div class="field"><label class="field__label" for="c-appt">Appointments</label>' +
              '<input class="input" id="c-appt" data-c="phone.appointmentLabel" value="' +
              esc(val('phone.appointmentLabel', cfg.phone.appointmentLabel)) + '"></div>' +
            '<div class="field"><label class="field__label" for="c-rec">Reception</label>' +
              '<input class="input" id="c-rec" data-c="phone.receptionLabel" value="' +
              esc(val('phone.receptionLabel', cfg.phone.receptionLabel)) + '"></div>' +
          '</div>' +

          '<h2 style="font-size:var(--fs-h4)" class="mt-8">Address</h2>' +
          '<div class="form-grid mt-4">' +
            '<div class="field span-2"><label class="field__label" for="c-l1">Address line 1</label>' +
              '<input class="input" id="c-l1" data-c="address.line1" value="' +
              esc(val('address.line1', a.line1)) + '"></div>' +
            '<div class="field"><label class="field__label" for="c-city">Town or city</label>' +
              '<input class="input" id="c-city" data-c="address.city" value="' +
              esc(val('address.city', a.city)) + '"></div>' +
            '<div class="field"><label class="field__label" for="c-pin">Pincode</label>' +
              '<input class="input" id="c-pin" data-c="address.pincode" value="' +
              esc(val('address.pincode', a.pincode)) + '"></div>' +
          '</div>' +

          '<h2 style="font-size:var(--fs-h4)" class="mt-8">Brand colours</h2>' +
          '<div class="form-grid form-grid--3 mt-4">' +
            '<div class="field"><label class="field__label" for="c-p">Primary</label>' +
              '<input class="input" id="c-p" type="color" data-c="colors.--brand-primary" value="' +
              esc(val('colors.--brand-primary', cfg.colors['--brand-primary'])) + '"></div>' +
            '<div class="field"><label class="field__label" for="c-a">Accent</label>' +
              '<input class="input" id="c-a" type="color" data-c="colors.--brand-accent" value="' +
              esc(val('colors.--brand-accent', cfg.colors['--brand-accent'])) + '"></div>' +
            '<div class="field"><label class="field__label" for="c-g">Gold</label>' +
              '<input class="input" id="c-g" type="color" data-c="colors.--brand-gold" value="' +
              esc(val('colors.--brand-gold', cfg.colors['--brand-gold'])) + '"></div>' +
          '</div>' +

          '<div class="form-actions">' +
            '<button class="btn btn-primary" type="submit">' + icon('save') +
              ' Save configuration</button>' +
            '<button class="btn btn-outline" type="button" id="c-reset">' + icon('refresh') +
              ' Clear overrides</button>' +
          '</div>' +
        '</form>' +

        '<div class="panel mt-6">' +
          '<h2 style="font-size:var(--fs-h4)">Demonstration data</h2>' +
          '<p class="text-sm muted mt-2">Useful before a client presentation: restore everything to ' +
            'the shipped dataset, or seed some example bookings so the dashboard and portal are not ' +
            'empty.</p>' +
          '<div class="cluster mt-4">' +
            '<button class="btn btn-outline btn-sm" type="button" id="seed-appts">' + icon('plus') +
              ' Seed example appointments</button>' +
            '<button class="btn btn-outline btn-sm" type="button" id="wipe-appts">' + icon('trash') +
              ' Clear all appointments</button>' +
          '</div>' +
        '</div>';
    },

    bind_config: function (box) {
      var self = this;
      var form = $('#config-form', box);
      if (!form) return;

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var o = {};
        $$('[data-c]', form).forEach(function (f) { o[f.dataset.c] = f.value; });
        HMS.store.set('configOverride', o);
        HMS.applyConfigOverride();
        HMS.toast('Configuration saved',
          'Applied across the site. Reload a public page to see the change.', 'success');
      });

      $('#c-reset', box).addEventListener('click', function () {
        HMS.store.remove('configOverride');
        HMS.toast('Overrides cleared', 'config.js values are in force again.', 'info');
        setTimeout(function () { window.location.reload(); }, 700);
      });

      $('#seed-appts', box).addEventListener('click', function () {
        var docs = HMS.getDoctors();
        var names = ['Murugesan K', 'Latha Devi', 'Suresh Kumar R', 'Fathima Nisha',
          'Ravichandran P', 'Deepa Sundaram', 'Arul Prakash', 'Vasanthi M'];
        var made = 0;
        for (var i = 0; i < 8; i++) {
          var d = docs[(i * 3) % docs.length];
          var next = appt.nextAvailable(d);
          if (!next) continue;
          var rec = appt.create({
            doctorId: d.id, doctorName: d.name, specId: d.spec,
            date: next.date, time: next.time,
            patientName: names[i], age: 28 + i * 5,
            gender: i % 2 ? 'Male' : 'Female',
            mobile: '90000 0' + (1000 + i),
            reason: 'Seeded demonstration booking',
            ptype: 'new', fee: d.fee
          });
          if (rec) made++;
        }
        HMS.toast('Seeded ' + made + ' appointment' + (made === 1 ? '' : 's'),
          'They now appear in the dashboard, the portal and the admin list.', 'success');
        self.renderView();
      });

      $('#wipe-appts', box).addEventListener('click', function () {
        HMS.confirm({
          title: 'Clear all appointments?',
          message: 'Every demonstration appointment will be deleted and all slots released.',
          danger: true, confirmLabel: 'Clear them'
        }).then(function (yes) {
          if (!yes) return;
          HMS.saveAppointments([]);
          HMS.toast('Appointments cleared', null, 'success');
          self.renderView();
        });
      });
    },

    /* ======================================================================
       GENERIC CRUD
       ====================================================================== */
    renderCrud: function (viewId) {
      var self = this;
      var sc = SCHEMA[viewId];
      var box = $('#admin-content');
      this.setTitle(sc.title, 'Create, edit and delete — changes appear on the public website immediately');

      box.innerHTML =
        '<div class="admin-toolbar">' +
          '<div class="input-wrap">' + icon('search', 'input-wrap__icon') +
            '<input class="input input-search" id="crud-q" type="search" placeholder="Search ' +
            esc(sc.title.toLowerCase()) + '" aria-label="Search ' + esc(sc.title) + '"></div>' +
          '<button class="btn btn-accent btn-sm" type="button" id="crud-new">' + icon('plus') +
            ' Add ' + esc(sc.single) + '</button>' +
          '<button class="btn btn-outline btn-sm" type="button" id="crud-export">' + icon('download') +
            ' Export CSV</button>' +
        '</div>' +
        '<div id="crud-table"></div>';

      var q = '';

      function rows() {
        return HMS.store.collection(sc.store).filter(function (r) {
          if (!q) return true;
          return sc.searchKeys.some(function (k) {
            return String(r[k] || '').toLowerCase().indexOf(q) !== -1;
          });
        });
      }

      function paint() {
        var list = rows();
        var mount = $('#crud-table', box);
        if (!list.length) {
          mount.innerHTML = '<div class="empty-state">' +
            '<div class="empty-state__icon">' + icon('search') + '</div>' +
            '<h3>' + (q ? 'Nothing matches that search' : 'No ' + esc(sc.title.toLowerCase()) + ' yet') +
            '</h3><p>' + (q ? 'Try a different term.' : 'Add the first one to see it on the public site.') +
            '</p></div>';
          return;
        }
        mount.innerHTML = '<p class="result-count mb-4"><strong>' + list.length + '</strong> ' +
          esc(sc.title.toLowerCase()) + '</p>' +
          '<div class="table-wrap"><table class="table">' +
          '<caption class="sr-only">' + esc(sc.title) + '</caption><thead><tr>' +
          sc.columns.map(function (c) {
            return '<th scope="col"' + (c.cls ? ' class="' + c.cls + '"' : '') + '>' +
              esc(c.label) + '</th>';
          }).join('') + '<th scope="col" class="num">Actions</th></tr></thead><tbody>' +
          list.map(function (r, i) {
            return '<tr>' + sc.columns.map(function (c, ci) {
              var v = r[c.k];
              var cell = c.render ? c.render(v, r) : esc(v === undefined || v === null ? '—' : v);
              return ci === 0 ? '<th scope="row">' + cell + '</th>'
                : '<td' + (c.cls ? ' class="' + c.cls + '"' : '') + '>' + cell + '</td>';
            }).join('') +
            '<td class="num"><div class="table__actions">' +
              '<button class="btn btn-ghost btn-sm" type="button" data-edit="' + esc(r.id) +
                '" aria-label="Edit">' + icon('edit') + '</button>' +
              '<button class="btn btn-ghost btn-sm" type="button" data-dup="' + esc(r.id) +
                '" aria-label="Duplicate">' + icon('package') + '</button>' +
              '<button class="btn btn-ghost btn-sm" type="button" data-del="' + esc(r.id) +
                '" aria-label="Delete">' + icon('trash') + '</button>' +
            '</div></td></tr>';
          }).join('') + '</tbody></table></div>';

        $$('[data-edit]', mount).forEach(function (b) {
          b.addEventListener('click', function () { self.crudForm(viewId, b.dataset.edit, paint); });
        });
        $$('[data-dup]', mount).forEach(function (b) {
          b.addEventListener('click', function () {
            var all = HMS.store.collection(sc.store);
            var src = all.filter(function (r) { return r.id === b.dataset.dup; })[0];
            if (!src) return;
            var copy = JSON.parse(JSON.stringify(src));
            copy.id = sc.idPrefix + '-' + Date.now().toString(36);
            copy.name = copy.name ? copy.name + ' (copy)' : copy.name;
            copy.title = copy.title ? copy.title + ' (copy)' : copy.title;
            all.unshift(copy);
            HMS.store.save(sc.store, all);
            HMS.toast('Duplicated', 'Edit the copy before publishing it.', 'success');
            paint();
          });
        });
        $$('[data-del]', mount).forEach(function (b) {
          b.addEventListener('click', function () {
            var all = HMS.store.collection(sc.store);
            var rec = all.filter(function (r) { return r.id === b.dataset.del; })[0];
            var extra = '';
            if (sc.store === 'specialities') {
              var n = HMS.doctorsBySpec(b.dataset.del).length;
              if (n) extra = n + ' consultant' + (n === 1 ? '' : 's') +
                ' are linked to this department and will show "—" as their department until reassigned.';
            }
            HMS.confirm({
              title: 'Delete this ' + sc.single + '?',
              message: '"' + (rec ? (rec.name || rec.title) : '') +
                '" will be removed from the public website immediately.',
              note: extra || 'This affects only the demonstration data in this browser. ' +
                'Use "Reset demo data" to restore everything.',
              danger: true,
              confirmLabel: 'Delete'
            }).then(function (yes) {
              if (!yes) return;
              HMS.store.save(sc.store, all.filter(function (r) { return r.id !== b.dataset.del; }));
              HMS.toast('Deleted', 'Removed from the public site.', 'success');
              paint();
            });
          });
        });
      }

      $('#crud-q', box).addEventListener('input', HMS.debounce(function () {
        q = this.value.trim().toLowerCase(); paint();
      }, 200));
      $('#crud-new', box).addEventListener('click', function () {
        self.crudForm(viewId, null, paint);
      });
      $('#crud-export', box).addEventListener('click', function () {
        self.exportCsv(rows(), sc.columns.map(function (c) { return [c.k, c.label]; }), sc.store);
      });

      paint();
    },

    /* ---------------- CRUD form ---------------- */
    crudForm: function (viewId, id, after) {
      var sc = SCHEMA[viewId];
      var all = HMS.store.collection(sc.store);
      var isNew = !id;
      var rec = isNew ? Object.assign({ id: null }, sc.defaults())
        : JSON.parse(JSON.stringify(all.filter(function (r) { return r.id === id; })[0] || {}));
      if (!rec) return;

      /* Articles store a structured body; expose it as editable plain text. */
      if (sc.store === 'articles') {
        rec.bodyText = (rec.body || []).map(function (b) {
          if (b.h2) return '## ' + b.h2;
          if (b.h3) return '### ' + b.h3;
          if (b.ul) return b.ul.map(function (l) { return '- ' + l; }).join('\n');
          return b.p || '';
        }).join('\n\n');
      }

      function fieldHtml(f) {
        var v = rec[f.k];
        var fid = 'cf-' + f.k;
        var label = '<label class="field__label" for="' + fid + '">' + esc(f.label) +
          (f.required ? '<span class="req" aria-hidden="true">*</span>' : '') + '</label>';
        var hint = f.help ? '<p class="field__hint">' + esc(f.help) + '</p>' : '';
        var input;

        if (f.type === 'textarea' || f.type === 'paras') {
          var tv = f.type === 'paras' ? (Array.isArray(v) ? v.join('\n\n') : (v || '')) : (v || '');
          input = '<textarea class="textarea" id="' + fid + '" data-k="' + f.k + '" data-t="' +
            f.type + '"' + (f.k === 'bodyText' ? ' style="min-height:280px"' : '') + '>' +
            esc(tv) + '</textarea>';
        } else if (f.type === 'lines') {
          input = '<textarea class="textarea" id="' + fid + '" data-k="' + f.k +
            '" data-t="lines">' + esc((v || []).join('\n')) + '</textarea>';
        } else if (f.type === 'tags') {
          input = '<input class="input" id="' + fid + '" data-k="' + f.k + '" data-t="tags" value="' +
            esc((v || []).join(', ')) + '">';
        } else if (f.type === 'checkbox') {
          input = '<label class="check"><input type="checkbox" id="' + fid + '" data-k="' + f.k +
            '" data-t="checkbox"' + (v ? ' checked' : '') + '><span>Yes</span></label>';
          label = '<span class="field__label">' + esc(f.label) + '</span>';
        } else if (f.type === 'select') {
          var opts = '';
          if (f.options === 'specialities') {
            opts = (f.allowEmpty ? '<option value="">None</option>' : '') +
              HMS.getSpecialities().map(function (s) {
                return '<option value="' + s.id + '"' + (v === s.id ? ' selected' : '') + '>' +
                  esc(s.name) + '</option>';
              }).join('');
          } else if (f.options === 'icons') {
            opts = ICON_KEYS.map(function (k) {
              return '<option value="' + k + '"' + (v === k ? ' selected' : '') + '>' + k + '</option>';
            }).join('');
          } else {
            opts = (f.allowEmpty ? '<option value="">None</option>' : '') +
              f.options.map(function (o) {
                return '<option value="' + esc(o.v) + '"' + (v === o.v ? ' selected' : '') + '>' +
                  esc(o.l) + '</option>';
              }).join('');
          }
          input = '<select class="select" id="' + fid + '" data-k="' + f.k +
            '" data-t="select">' + opts + '</select>';
        } else {
          input = '<input class="input" id="' + fid + '" data-k="' + f.k + '" data-t="' + f.type +
            '" type="' + (f.type === 'number' ? 'number' : f.type === 'date' ? 'date' : 'text') +
            '" value="' + esc(v === undefined || v === null ? '' : v) + '">';
        }

        var wide = ['textarea', 'paras', 'lines'].indexOf(f.type) !== -1;
        return '<div class="field' + (wide ? ' span-2' : '') + '"' +
          (f.required ? ' data-req="1"' : '') + '>' + label + input + hint +
          '<p class="field__error" role="alert"></p></div>';
      }

      var m = HMS.modal({
        title: (isNew ? 'Add ' : 'Edit ') + sc.single,
        large: true,
        body: '<form id="crud-form" novalidate><div class="form-grid">' +
          sc.fields.map(fieldHtml).join('') + '</div>' +
          (sc.store === 'doctors' && isNew
            ? '<div class="alert alert-info mt-6">' + icon('info') +
              '<div>A default weekly schedule is created (Monday to Friday, 10:00 to 13:00). ' +
              'Edit it afterwards under <strong>Doctor schedules</strong>.</div></div>' : '') +
          '</form>',
        footer: '<button class="btn btn-outline" type="button" data-close>Cancel</button>' +
          '<button class="btn btn-primary" type="button" id="crud-save">' + icon('save') +
          ' Save</button>'
      });

      $('#crud-save', m.el).addEventListener('click', function () {
        var form = $('#crud-form', m.el);
        var ok = true, firstBad = null;

        $$('[data-k]', form).forEach(function (f) {
          var wrap = f.closest('.field');
          var req = wrap && wrap.dataset.req === '1';
          var val = f.type === 'checkbox' ? f.checked : f.value.trim();
          var bad = req && (val === '' || val === false);
          if (wrap) {
            wrap.classList.toggle('has-error', !!bad);
            var errBox = $('.field__error', wrap);
            if (errBox) errBox.innerHTML = bad
              ? icon('alert') + '<span>This field is required.</span>' : '';
          }
          if (bad) { ok = false; if (!firstBad) firstBad = f; }
        });

        if (!ok) {
          HMS.toast('Please complete the required fields', null, 'error');
          if (firstBad) firstBad.focus();
          return;
        }

        var out = Object.assign({}, rec);
        $$('[data-k]', form).forEach(function (f) {
          var k = f.dataset.k, t = f.dataset.t;
          if (t === 'checkbox') out[k] = f.checked;
          else if (t === 'tags') out[k] = f.value.split(',').map(function (s) {
            return s.trim();
          }).filter(Boolean);
          else if (t === 'lines') out[k] = f.value.split('\n').map(function (s) {
            return s.trim();
          }).filter(Boolean);
          else if (t === 'paras') out[k] = f.value.split(/\n\s*\n/).map(function (s) {
            return s.trim();
          }).filter(Boolean);
          else if (t === 'number') out[k] = f.value === '' ? null : Number(f.value);
          else out[k] = f.value.trim();
        });

        /* Articles: rebuild the structured body from the plain-text editor. */
        if (sc.store === 'articles') {
          var blocks = [];
          (out.bodyText || '').split(/\n\s*\n/).forEach(function (chunk) {
            var t = chunk.trim();
            if (!t) return;
            if (t.indexOf('### ') === 0) blocks.push({ h3: t.slice(4).trim() });
            else if (t.indexOf('## ') === 0) blocks.push({ h2: t.slice(3).trim() });
            else if (/^- /.test(t)) {
              blocks.push({ ul: t.split('\n').map(function (l) {
                return l.replace(/^-\s*/, '').trim();
              }).filter(Boolean) });
            } else blocks.push({ p: t });
          });
          out.body = blocks;
          delete out.bodyText;
        }

        if (!out.id) {
          var base = HMS.slug(out.name || out.title) || sc.idPrefix;
          var candidate = base;
          var n = 2;
          while (all.some(function (r) { return r.id === candidate; })) {
            candidate = base + '-' + n; n++;
          }
          out.id = candidate;
          if (sc.store === 'doctors' && !out.photo) {
            out.photo = 'assets/images/doctors/patient-avatar.svg';
          }
          all.unshift(out);
        } else {
          for (var i = 0; i < all.length; i++) {
            if (all[i].id === out.id) { all[i] = out; break; }
          }
        }

        HMS.store.save(sc.store, all);
        HMS.toast((isNew ? 'Created' : 'Saved'),
          '"' + (out.name || out.title) + '" is now live on the public website.', 'success');
        m.close();
        if (after) after();
      });
    },

    /* ======================================================================
       CSV EXPORT
       ====================================================================== */
    exportCsv: function (rows, cols, name) {
      if (!rows.length) { HMS.toast('Nothing to export', null, 'warn'); return; }
      function cell(v) {
        if (v === null || v === undefined) return '';
        if (Array.isArray(v)) v = v.join('; ');
        v = String(v);
        /* Guard against a leading =, +, - or @ being treated as a formula
           when the file is opened in a spreadsheet. */
        if (/^[=+\-@]/.test(v)) v = "'" + v;
        return '"' + v.replace(/"/g, '""') + '"';
      }
      var csv = cols.map(function (c) { return cell(c[1]); }).join(',') + '\n' +
        rows.map(function (r) {
          return cols.map(function (c) { return cell(r[c[0]]); }).join(',');
        }).join('\n');

      var blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = name + '-' + HMS.fmt.iso(new Date()) + '.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
      HMS.toast('Exported ' + rows.length + ' row' + (rows.length === 1 ? '' : 's'), a.download, 'success');
    }
  };

})();
