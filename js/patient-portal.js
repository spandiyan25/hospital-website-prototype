/* ==========================================================================
   patient-portal.js — frontend-only patient portal demonstration
   --------------------------------------------------------------------------
   Deliberately NOT authentication. There is no password check, no session
   token, no server. The login screen accepts anything and says so on screen.
   Its purpose is to show the hospital what a patient portal built on top of
   their future Hospital Management System would feel like.
   ========================================================================== */

(function () {
  'use strict';
  var HMS = window.HMS;
  var cfg = HMS.cfg;
  var $ = HMS.$, $$ = HMS.$$;
  var icon = HMS.icon, esc = HMS.esc;
  var appt = HMS.appt;

  var VIEWS = [
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { id: 'appointments', label: 'Appointments', icon: 'calendar' },
    { id: 'reports', label: 'Reports', icon: 'fileText' },
    { id: 'prescriptions', label: 'Prescriptions', icon: 'pill' },
    { id: 'invoices', label: 'Bills and invoices', icon: 'receipt' },
    { id: 'profile', label: 'My profile', icon: 'user' }
  ];

  HMS.portal = {
    view: 'dashboard',

    init: function () {
      this.mount = $('#portal');
      if (!this.mount) return;
      if (HMS.store.get('portalLoggedIn', false)) this.renderShell();
      else this.renderLogin();
    },

    /* ---------------- login (simulated) ---------------- */
    renderLogin: function () {
      var self = this;
      this.mount.innerHTML =
        '<div class="login-card panel">' +
          '<h1 style="font-size:var(--fs-h3)">Patient portal</h1>' +
          '<p class="text-sm muted">Sign in to see appointments, reports, prescriptions and bills.</p>' +

          '<div class="demo-note mt-6">' + icon('alert') +
            '<div><strong>Simulated sign-in.</strong> This portal has no authentication of any kind. ' +
            'Any value is accepted and nothing is verified or transmitted. A live deployment would ' +
            'authenticate against the hospital information system with OTP verification.</div></div>' +

          '<form id="portal-login" class="mt-6" novalidate>' +
            '<div class="field mb-5">' +
              '<label class="field__label" for="p-uhid">Patient ID (UHID) or mobile number</label>' +
              '<input class="input" id="p-uhid" name="uhid" type="text" ' +
                'value="' + esc(cfg.portalDemo.uhid) + '" autocomplete="off">' +
              '<p class="field__hint">Pre-filled with the demonstration patient.</p>' +
            '</div>' +
            '<div class="field mb-5">' +
              '<label class="field__label" for="p-pass">Password</label>' +
              '<input class="input" id="p-pass" name="password" type="password" ' +
                'value="' + esc(cfg.portalDemo.password) + '" autocomplete="off">' +
              '<p class="field__hint">Not checked. Change it or clear it — you will still be let in.</p>' +
            '</div>' +
            '<button class="btn btn-accent btn-block" type="submit">' + icon('logIn') +
              ' Sign in to the demonstration portal</button>' +
          '</form>' +

          '<hr>' +
          '<p class="text-xs muted">Synthetic records only. The patient, reports, prescriptions and ' +
            'invoices in this portal are invented for the prototype and contain no real medical data.</p>' +
        '</div>';

      $('#portal-login', this.mount).addEventListener('submit', function (e) {
        e.preventDefault();
        var btn = $('button[type="submit"]', e.target);
        btn.classList.add('is-loading');
        btn.innerHTML = '<span class="spinner"></span> Signing in…';
        HMS.pretendLoad(620).then(function () {
          HMS.store.set('portalLoggedIn', true);
          self.renderShell();
          HMS.toast('Signed in', 'Demonstration portal — synthetic records only.', 'success');
        });
      });
    },

    /* ---------------- shell ---------------- */
    renderShell: function () {
      var self = this;
      var p = HMS.data.portal.patient;

      this.mount.innerHTML =
        '<div class="portal-shell">' +
          '<nav class="portal-nav" aria-label="Patient portal sections">' +
            '<div class="portal-nav__user">' +
              '<span class="portal-nav__avatar">' + esc(HMS.fmt.initials(p.name)) + '</span>' +
              '<span><span class="portal-nav__name">' + esc(p.name) + '</span>' +
              '<span class="portal-nav__id">' + esc(p.uhid) + '</span></span>' +
            '</div>' +
            '<ul class="portal-nav__list">' +
              VIEWS.map(function (v) {
                return '<li><button class="portal-nav__link" type="button" data-view="' + v.id + '" ' +
                  'aria-current="' + (self.view === v.id ? 'true' : 'false') + '">' +
                  icon(v.icon) + '<span>' + esc(v.label) + '</span></button></li>';
              }).join('') +
            '</ul>' +
            '<div style="padding:var(--s-4);border-top:1px solid var(--border)">' +
              '<button class="btn btn-ghost btn-sm btn-block" type="button" id="portal-logout">' +
                icon('logout') + ' Sign out</button>' +
            '</div>' +
          '</nav>' +
          '<div id="portal-view"></div>' +
        '</div>';

      $$('[data-view]', this.mount).forEach(function (b) {
        b.addEventListener('click', function () {
          self.view = b.dataset.view;
          $$('[data-view]', self.mount).forEach(function (o) {
            o.setAttribute('aria-current', o === b ? 'true' : 'false');
          });
          self.renderView();
        });
      });

      $('#portal-logout', this.mount).addEventListener('click', function () {
        HMS.store.set('portalLoggedIn', false);
        self.view = 'dashboard';
        self.renderLogin();
        HMS.toast('Signed out', null, 'info', 2600);
      });

      this.renderView();
    },

    renderView: function () {
      var box = $('#portal-view', this.mount);
      if (!box) return;
      box.innerHTML = '<p class="summary-empty"><span class="spinner spinner--dark"></span></p>';
      var self = this;
      HMS.pretendLoad(220).then(function () {
        box.innerHTML = self['view_' + self.view]();
        HMS.bindApptActions(box, function () { self.renderView(); });
        HMS.initAccordions(box);
        HMS.i18n.apply(box);
        HMS.initReveal(box);
        $$('[data-dl-report]', box).forEach(function (b) {
          b.addEventListener('click', function () { self.downloadReport(b.dataset.dlReport); });
        });
        $$('[data-dl-rx]', box).forEach(function (b) {
          b.addEventListener('click', function () { self.downloadRx(b.dataset.dlRx); });
        });
        $$('[data-print]', box).forEach(function (b) {
          b.addEventListener('click', function () { window.print(); });
        });
      });
    },

    head: function (title, sub) {
      return '<div class="between mb-6"><div><h1 style="font-size:var(--fs-h2);margin:0">' +
        esc(title) + '</h1>' + (sub ? '<p class="text-sm muted mt-2">' + sub + '</p>' : '') +
        '</div><span class="badge badge-demo">' + HMS.i18n.t('lbl.demoData') + '</span></div>';
    },

    /* ---------------- dashboard ---------------- */
    view_dashboard: function () {
      var p = HMS.data.portal.patient;
      var up = appt.upcoming();
      var reports = HMS.data.portal.reports;
      var pending = HMS.data.portal.invoices.filter(function (i) { return i.status === 'Pending'; });
      var next = up[0];

      return this.head('Welcome back, ' + p.name.split(' ')[0],
        'Your appointments, reports and bills in one place.') +

        '<div class="portal-tiles">' +
          '<div class="portal-tile"><p class="portal-tile__k">Upcoming appointments</p>' +
            '<p class="portal-tile__v">' + up.length + '</p></div>' +
          '<div class="portal-tile"><p class="portal-tile__k">Reports available</p>' +
            '<p class="portal-tile__v">' + reports.filter(function (r) {
              return r.status === 'Ready';
            }).length + '</p></div>' +
          '<div class="portal-tile"><p class="portal-tile__k">Prescriptions</p>' +
            '<p class="portal-tile__v">' + HMS.data.portal.prescriptions.length + '</p></div>' +
          '<div class="portal-tile"><p class="portal-tile__k">Pending bills</p>' +
            '<p class="portal-tile__v">' + pending.length + '</p></div>' +
        '</div>' +

        (next
          ? '<div class="panel mt-6"><div class="panel__head"><h2 style="font-size:var(--fs-h4);margin:0">' +
            'Your next appointment</h2></div>' + HMS.apptCard(next, { actions: true }) + '</div>'
          : '<div class="panel mt-6"><h2 style="font-size:var(--fs-h4)">No upcoming appointments</h2>' +
            '<p class="text-sm muted mt-2">Book one through the website and it will appear here.</p>' +
            '<a class="btn btn-accent mt-4" href="' + HMS.url('pages/appointment.html') + '">' +
            icon('calendar') + ' Book an appointment</a></div>') +

        '<div class="grid grid-2 mt-6">' +
          '<div class="panel"><h2 style="font-size:var(--fs-h4)">Recent reports</h2>' +
            '<div class="stack mt-4">' +
              reports.slice(0, 3).map(function (r) {
                return '<div class="report-row"><span class="report-row__icon">' +
                  icon(r.type === 'imaging' ? 'scan' : 'flask') + '</span>' +
                  '<span class="report-row__body"><span class="report-row__title">' + esc(r.name) +
                  '</span><span class="report-row__meta">' + HMS.fmt.date(r.date, true) + ' · ' +
                  esc(r.dept) + '</span></span>' +
                  (r.status === 'Ready'
                    ? '<button class="btn btn-outline btn-sm" type="button" data-dl-report="' +
                      esc(r.id) + '">' + icon('download') + '</button>'
                    : '<span class="badge badge-warn">Processing</span>') + '</div>';
              }).join('') +
            '</div></div>' +
          '<div class="panel"><h2 style="font-size:var(--fs-h4)">Pending bills</h2>' +
            (pending.length
              ? '<div class="stack mt-4">' + pending.map(function (i) {
                return '<div class="report-row"><span class="report-row__icon">' + icon('receipt') +
                  '</span><span class="report-row__body"><span class="report-row__title">' +
                  esc(i.desc) + '</span><span class="report-row__meta">' + esc(i.no) + ' · ' +
                  HMS.fmt.date(i.date, true) + '</span></span><strong>' + HMS.fmt.money(i.amount) +
                  '</strong></div>';
              }).join('') + '</div>' +
              '<p class="text-xs muted mt-4">Online payment is not part of this prototype. ' +
              'Bills are settled at the billing counter.</p>'
              : '<p class="text-sm muted mt-4">Nothing pending.</p>') +
          '</div>' +
        '</div>';
    },

    /* ---------------- appointments ---------------- */
    view_appointments: function () {
      var up = appt.upcoming(), past = appt.past();
      return this.head('Appointments', 'Reschedule or cancel an upcoming appointment.') +
        '<div class="between mb-4"><h2 style="font-size:var(--fs-h4);margin:0">' +
          HMS.i18n.t('lbl.upcoming') + ' (' + up.length + ')</h2>' +
          '<a class="btn btn-accent btn-sm" href="' + HMS.url('pages/appointment.html') + '">' +
          icon('plus') + ' Book new</a></div>' +
        (up.length
          ? '<div class="stack">' + up.map(function (a) {
            return HMS.apptCard(a, { actions: true });
          }).join('') + '</div>'
          : '<div class="empty-state"><div class="empty-state__icon">' + icon('calendar') + '</div>' +
            '<h3>No upcoming appointments</h3><p>Appointments you book on this site appear here, ' +
            'and can be rescheduled or cancelled from this screen.</p>' +
            '<a class="btn btn-accent" href="' + HMS.url('pages/appointment.html') + '">' +
            icon('calendar') + ' Book an appointment</a></div>') +

        '<h2 style="font-size:var(--fs-h4)" class="mt-10">' + HMS.i18n.t('lbl.past') +
          ' and cancelled (' + past.length + ')</h2>' +
        (past.length
          ? '<div class="stack mt-4">' + past.slice(0, 10).map(function (a) {
            return HMS.apptCard(a, { actions: false });
          }).join('') + '</div>'
          : '<p class="text-sm muted mt-2">Nothing yet.</p>');
    },

    /* ---------------- reports ---------------- */
    view_reports: function () {
      var reports = HMS.data.portal.reports;
      return this.head('Laboratory and imaging reports',
        'Sample reports for the demonstration patient. Downloads are generated in the browser.') +
        '<div class="table-wrap"><table class="table">' +
          '<caption class="sr-only">Reports for the demonstration patient</caption>' +
          '<thead><tr><th scope="col">Report</th><th scope="col">Department</th>' +
            '<th scope="col">Date</th><th scope="col">Status</th>' +
            '<th scope="col" class="num">Download</th></tr></thead><tbody>' +
          reports.map(function (r) {
            return '<tr><th scope="row">' + esc(r.name) + '</th>' +
              '<td>' + esc(r.dept) + '</td>' +
              '<td>' + HMS.fmt.date(r.date, true) + '</td>' +
              '<td>' + (r.status === 'Ready'
                ? '<span class="status-dot status-dot--active">Ready</span>'
                : '<span class="status-dot status-dot--draft">Processing</span>') + '</td>' +
              '<td class="num">' + (r.status === 'Ready'
                ? '<button class="btn btn-outline btn-sm" type="button" data-dl-report="' + esc(r.id) +
                  '">' + icon('download') + ' Download</button>'
                : '<span class="text-xs muted">Not ready</span>') + '</td></tr>';
          }).join('') +
        '</tbody></table></div>' +
        '<div class="demo-note mt-6">' + icon('info') +
          '<div>These are <strong>synthetic reports</strong> with no clinical values in them. A live ' +
          'portal would fetch signed PDF reports from the laboratory information system.</div></div>';
    },

    /* ---------------- prescriptions ---------------- */
    view_prescriptions: function () {
      var rx = HMS.data.portal.prescriptions;
      return this.head('Prescriptions', 'Issued at your previous consultations.') +
        '<div class="stack">' +
          rx.map(function (r, i) {
            return '<div class="panel">' +
              '<div class="panel__head"><div><h2 style="font-size:var(--fs-h4);margin:0">' +
                HMS.fmt.date(r.date) + '</h2>' +
                '<p class="text-sm muted">' + esc(r.doctor) + ' · ' + esc(r.spec) + '</p></div>' +
                '<button class="btn btn-outline btn-sm" type="button" data-dl-rx="' + esc(r.id) + '">' +
                icon('download') + ' Download</button></div>' +
              '<div class="table-wrap"><table class="table">' +
                '<caption class="sr-only">Prescription dated ' + HMS.fmt.date(r.date) + '</caption>' +
                '<thead><tr><th scope="col">Medicine</th><th scope="col">How to take it</th>' +
                '<th scope="col">Duration</th></tr></thead><tbody>' +
                r.items.map(function (it) {
                  return '<tr><th scope="row">' + esc(it.drug) + '</th><td>' + esc(it.dose) +
                    '</td><td>' + esc(it.duration) + '</td></tr>';
                }).join('') +
              '</tbody></table></div>' +
              '<div class="alert alert-info mt-4">' + icon('info') + '<div><strong>Advice:</strong> ' +
                esc(r.advice) + '</div></div></div>';
          }).join('') +
        '</div>' +
        '<div class="demo-note mt-6">' + icon('alert') +
          '<div><strong>Synthetic prescriptions.</strong> These are invented for the prototype. ' +
          'Do not treat anything on this screen as medical advice, and never take a medicine because ' +
          'a demonstration website listed it.</div></div>';
    },

    /* ---------------- invoices ---------------- */
    view_invoices: function () {
      var inv = HMS.data.portal.invoices;
      var total = inv.reduce(function (s, i) { return s + i.amount; }, 0);
      var pending = inv.filter(function (i) { return i.status === 'Pending'; })
        .reduce(function (s, i) { return s + i.amount; }, 0);

      return this.head('Bills and invoices', 'Billing history for the demonstration patient.') +
        '<div class="portal-tiles mb-6">' +
          '<div class="portal-tile"><p class="portal-tile__k">Invoices</p>' +
            '<p class="portal-tile__v">' + inv.length + '</p></div>' +
          '<div class="portal-tile"><p class="portal-tile__k">Total billed</p>' +
            '<p class="portal-tile__v" style="font-size:var(--fs-h3)">' + HMS.fmt.money(total) + '</p></div>' +
          '<div class="portal-tile"><p class="portal-tile__k">Pending</p>' +
            '<p class="portal-tile__v" style="font-size:var(--fs-h3)">' + HMS.fmt.money(pending) + '</p></div>' +
        '</div>' +
        '<div class="table-wrap"><table class="table">' +
          '<caption class="sr-only">Invoices for the demonstration patient</caption>' +
          '<thead><tr><th scope="col">Invoice</th><th scope="col">Description</th>' +
            '<th scope="col">Date</th><th scope="col" class="num">Amount</th>' +
            '<th scope="col">Status</th></tr></thead><tbody>' +
          inv.map(function (i) {
            return '<tr><th scope="row">' + esc(i.no) + '</th><td>' + esc(i.desc) + '</td>' +
              '<td>' + HMS.fmt.date(i.date, true) + '</td>' +
              '<td class="num">' + HMS.fmt.money(i.amount) + '</td>' +
              '<td>' + (i.status === 'Paid'
                ? '<span class="status-dot status-dot--active">Paid</span>'
                : '<span class="status-dot status-dot--draft">Pending</span>') + '</td></tr>';
          }).join('') +
        '</tbody></table></div>' +
        '<div class="cluster mt-6">' +
          '<button class="btn btn-outline btn-sm" type="button" data-print>' + icon('printer') +
            ' Print statement</button>' +
        '</div>' +
        '<div class="demo-note mt-6">' + icon('info') +
          '<div><strong>No payment gateway.</strong> Online payment is deliberately out of scope for ' +
          'this prototype. Bills are settled at the hospital billing counter.</div></div>';
    },

    /* ---------------- profile ---------------- */
    view_profile: function () {
      var p = HMS.data.portal.patient;
      return this.head('My profile', 'Synthetic patient record.') +
        '<div class="panel">' +
          '<dl class="def-list">' +
            '<div class="def-row"><dt>Patient ID (UHID)</dt><dd>' + esc(p.uhid) + '</dd></div>' +
            '<div class="def-row"><dt>Name</dt><dd>' + esc(p.name) + '</dd></div>' +
            '<div class="def-row"><dt>Age and gender</dt><dd>' + p.age + ' · ' + esc(p.gender) + '</dd></div>' +
            '<div class="def-row"><dt>Blood group</dt><dd>' + esc(p.bloodGroup) + '</dd></div>' +
            '<div class="def-row"><dt>Mobile</dt><dd>' + esc(p.mobile) + '</dd></div>' +
            '<div class="def-row"><dt>Email</dt><dd>' + esc(p.email) + '</dd></div>' +
            '<div class="def-row"><dt>Address</dt><dd>' + esc(p.address) + '</dd></div>' +
            '<div class="def-row"><dt>Allergies</dt><dd>' + esc(p.allergies) + '</dd></div>' +
            '<div class="def-row"><dt>Emergency contact</dt><dd>' + esc(p.emergencyContact) + '</dd></div>' +
          '</dl>' +
          '<div class="alert alert-warn mt-6">' + icon('alert') +
            '<div>Editing is disabled in this prototype. In a live portal, changes to contact details ' +
            'would be verified by OTP before being written to the hospital record, and clinical fields ' +
            'such as allergies would be editable only by clinical staff.</div></div>' +
        '</div>' +
        '<div class="panel mt-6">' +
          '<h2 style="font-size:var(--fs-h4)">How this would integrate</h2>' +
          '<p class="text-sm mt-2">This portal is a frontend shell. In a production deployment each ' +
            'section maps to a Hospital Management System endpoint:</p>' +
          '<ul class="check-list check-list--teal mt-4">' +
            '<li>' + icon('check') + '<span><strong>Appointments</strong> — read and write against ' +
              'the OPD scheduling module, with real slot locking.</span></li>' +
            '<li>' + icon('check') + '<span><strong>Reports</strong> — signed PDFs pulled from the ' +
              'laboratory and radiology information systems.</span></li>' +
            '<li>' + icon('check') + '<span><strong>Prescriptions</strong> — read-only from the ' +
              'electronic medical record.</span></li>' +
            '<li>' + icon('check') + '<span><strong>Invoices</strong> — from the billing module, with ' +
              'an optional payment gateway.</span></li>' +
            '<li>' + icon('check') + '<span><strong>Identity</strong> — UHID plus OTP against the ' +
              'registered mobile number, with session expiry and audit logging.</span></li>' +
          '</ul>' +
        '</div>';
    },

    /* ---------------- downloads (generated client-side) ---------------- */
    downloadReport: function (id) {
      var r = HMS.data.portal.reports.filter(function (x) { return x.id === id; })[0];
      if (!r) return;
      var p = HMS.data.portal.patient;
      var text = [
        cfg.name.toUpperCase(),
        cfg.address.city + ', ' + cfg.address.state,
        '',
        '*** SYNTHETIC DEMONSTRATION REPORT — NO CLINICAL VALUES ***',
        '',
        'Patient    : ' + p.name + '  (' + p.uhid + ')',
        'Age / sex  : ' + p.age + ' / ' + p.gender,
        'Report     : ' + r.name,
        'Department : ' + r.dept,
        'Dated      : ' + HMS.fmt.dateLong(r.date),
        'Status     : ' + r.status,
        '',
        'This file contains no measured results. It exists to demonstrate that a patient',
        'portal can deliver a report download without a backend. In a live deployment this',
        'would be the signed PDF issued by the laboratory or radiology information system,',
        'carrying reference ranges and the reporting pathologist or radiologist.',
        '',
        'Generated by a website prototype on ' + new Date().toLocaleString('en-IN')
      ].join('\n');
      this.saveText(text, 'report-' + r.id + '-' + HMS.slug(r.name) + '.txt');
    },

    downloadRx: function (id) {
      var r = HMS.data.portal.prescriptions.filter(function (x) { return x.id === id; })[0];
      if (!r) return;
      var p = HMS.data.portal.patient;
      var text = [
        cfg.name.toUpperCase(),
        cfg.address.city + ', ' + cfg.address.state,
        '',
        '*** SYNTHETIC DEMONSTRATION PRESCRIPTION — NOT MEDICAL ADVICE ***',
        '',
        'Patient : ' + p.name + '  (' + p.uhid + ')',
        'Doctor  : ' + r.doctor + ' — ' + r.spec,
        'Dated   : ' + HMS.fmt.dateLong(r.date),
        '',
        'MEDICINES'
      ].concat(r.items.map(function (it, i) {
        return '  ' + (i + 1) + '. ' + it.drug + ' — ' + it.dose + ' — ' + it.duration;
      })).concat([
        '',
        'ADVICE',
        '  ' + r.advice,
        '',
        'This prescription is invented for a website prototype. It is not issued by any',
        'clinician, carries no signature, and must not be used to obtain or take medicine.',
        '',
        'Generated ' + new Date().toLocaleString('en-IN')
      ]).join('\n');
      this.saveText(text, 'prescription-' + r.id + '.txt');
    },

    saveText: function (text, filename) {
      var blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
      HMS.toast('Downloaded', filename, 'success');
    }
  };
})();
