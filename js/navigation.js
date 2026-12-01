/* ==========================================================================
   navigation.js — renders the shared chrome on every page
   --------------------------------------------------------------------------
   One DOM, adapted by CSS. There is no separate desktop/mobile markup:
   the mega menus and the drawer share the same navigation model (NAV below),
   so a link added there appears in the header, the drawer and the footer.
   ========================================================================== */

(function () {
  'use strict';
  var HMS = window.HMS;
  var cfg = HMS.cfg;
  var $ = HMS.$, $$ = HMS.$$;
  var icon = HMS.icon;
  var esc = HMS.esc;
  var u = HMS.url;

  /* ======================================================================
     NAVIGATION MODEL — the single source of truth for all navigation
     ====================================================================== */
  var NAV = [
    { id: 'home', key: 'nav.home', href: 'index.html' },
    {
      id: 'about', key: 'nav.about', href: 'pages/about.html',
      mega: {
        width: 'narrow',
        cols: [
          { title: 'The hospital', links: [
            { label: 'About the hospital', href: 'pages/about.html', icon: 'building' },
            { label: 'Vision and mission', href: 'pages/vision-mission.html', icon: 'award' },
            { label: 'Leadership and management', href: 'pages/leadership.html', icon: 'users' },
            { label: 'Quality and patient safety', href: 'pages/quality.html', icon: 'shield' },
            { label: 'Awards and accreditations', href: 'pages/awards.html', icon: 'award' }
          ] },
          { title: 'See inside', links: [
            { label: 'Infrastructure and facilities', href: 'pages/facilities.html', icon: 'monitor' },
            { label: 'Hospital gallery', href: 'pages/gallery.html', icon: 'image' },
            { label: 'Hospital news', href: 'pages/news.html', icon: 'newspaper' },
            { label: 'Events and medical camps', href: 'pages/events.html', icon: 'calendar' },
            { label: 'Careers', href: 'pages/careers.html', icon: 'briefcase' }
          ] }
        ]
      }
    },
    {
      id: 'specialities', key: 'nav.specialities', href: 'pages/specialities.html',
      mega: { type: 'specialities' }
    },
    { id: 'doctors', key: 'nav.doctors', href: 'pages/doctors.html' },
    {
      id: 'services', key: 'nav.services', href: 'pages/patient-services.html',
      mega: { type: 'services' }
    },
    { id: 'packages', key: 'nav.packages', href: 'pages/health-packages.html' },
    { id: 'facilities', key: 'nav.facilities', href: 'pages/facilities.html' },
    {
      id: 'library', key: 'nav.library', href: 'pages/health-library.html',
      mega: {
        width: 'narrow',
        cols: [
          { title: 'Health library', links: [
            { label: 'All health articles', href: 'pages/health-library.html', icon: 'fileText' },
            { label: 'Heart health', href: 'pages/health-library.html?cat=Heart%20health', icon: 'heart' },
            { label: 'Diabetes', href: 'pages/health-library.html?cat=Diabetes', icon: 'drop' },
            { label: 'Brain and nerves', href: 'pages/health-library.html?cat=Brain%20and%20nerves', icon: 'brain' },
            { label: 'Pregnancy', href: 'pages/health-library.html?cat=Pregnancy', icon: 'mother' }
          ] },
          { title: 'More', links: [
            { label: 'Bones and joints', href: 'pages/health-library.html?cat=Bones%20and%20joints', icon: 'bone' },
            { label: 'Lungs and breathing', href: 'pages/health-library.html?cat=Lungs%20and%20breathing', icon: 'lungs' },
            { label: 'Infections', href: 'pages/health-library.html?cat=Infections', icon: 'alert' },
            { label: 'Patient guidance', href: 'pages/health-library.html?cat=Patient%20guidance', icon: 'info' },
            { label: 'Hospital news', href: 'pages/news.html', icon: 'newspaper' }
          ] }
        ]
      }
    },
    { id: 'contact', key: 'nav.contact', href: 'pages/contact.html' }
  ];
  HMS.NAV = NAV;

  /* ======================================================================
     MEGA MENU BUILDERS
     ====================================================================== */
  function megaLink(l) {
    return '<li><a class="mega__link" href="' + u(l.href) + '">' +
      icon(l.icon || 'chevronRight') + '<span>' + esc(l.label) + '</span></a></li>';
  }

  function buildSpecialityMega() {
    var specs = HMS.getSpecialities();
    var coe = specs.filter(function (s) { return s.coe; });
    var rest = specs.filter(function (s) { return !s.coe; });
    var half = Math.ceil(rest.length / 2);

    function col(title, list) {
      return '<div class="mega__col"><p class="mega__title">' + esc(title) + '</p><ul class="mega__links">' +
        list.map(function (s) {
          return megaLink({ label: s.name, href: 'pages/speciality-details.html?s=' + s.id, icon: s.icon });
        }).join('') + '</ul></div>';
    }

    return '<div class="mega__grid mega__grid--feature">' +
      col('Centres of Excellence', coe) +
      col('All departments', rest.slice(0, half)) +
      '<div class="mega__col"><p class="mega__title">&nbsp;</p><ul class="mega__links">' +
      rest.slice(half).map(function (s) {
        return megaLink({ label: s.name, href: 'pages/speciality-details.html?s=' + s.id, icon: s.icon });
      }).join('') + '</ul></div>' +
      '</div>' +
      '<div class="mega__footer">' +
      '<a class="btn-link" href="' + u('pages/specialities.html') + '">' +
      'All ' + specs.length + ' departments, A to Z ' + icon('arrowRight') + '</a>' +
      '<a class="btn btn-accent btn-sm" href="' + u('pages/appointment.html') + '">Book an appointment</a>' +
      '</div>';
  }

  function buildServicesMega() {
    var svc = HMS.data.patientServices;
    var third = Math.ceil(svc.length / 3);
    function col(list) {
      return '<ul class="mega__links">' + list.map(function (s) {
        return megaLink({ label: s.name, href: 'pages/patient-services.html#' + s.id, icon: s.icon });
      }).join('') + '</ul>';
    }
    return '<div class="mega__grid mega__grid--feature">' +
      '<div class="mega__col"><p class="mega__title">Coming to hospital</p>' + col(svc.slice(0, third)) + '</div>' +
      '<div class="mega__col"><p class="mega__title">During your stay</p>' + col(svc.slice(third, third * 2)) + '</div>' +
      '<div class="mega__col"><div class="mega__feature">' +
      '<h4>In an emergency</h4>' +
      '<p>The emergency department is open 24 hours and does not take appointments. Patients are seen by clinical urgency.</p>' +
      '<a class="btn btn-emergency btn-sm" href="' + HMS.fmt.telHref(cfg.phone.emergency) + '">' +
      icon('phone') + ' ' + esc(cfg.phone.emergencyLabel) + '</a>' +
      '<a class="btn-link" style="color:var(--c-teal-200)" href="' + u('pages/emergency.html') + '">' +
      'Emergency services ' + icon('arrowRight') + '</a>' +
      '</div></div></div>' +
      '<div class="mega__footer">' +
      '<a class="btn-link" href="' + u('pages/patient-services.html') + '">All patient services ' + icon('arrowRight') + '</a>' +
      '<a class="btn-link" href="' + u('pages/insurance.html') + '">Insurance and cashless treatment ' + icon('arrowRight') + '</a>' +
      '</div>';
  }

  function buildMega(item) {
    if (!item.mega) return '';
    var inner;
    if (item.mega.type === 'specialities') inner = buildSpecialityMega();
    else if (item.mega.type === 'services') inner = buildServicesMega();
    else {
      inner = '<div class="mega__grid mega__grid--2">' + item.mega.cols.map(function (c) {
        return '<div class="mega__col"><p class="mega__title">' + esc(c.title) + '</p>' +
          '<ul class="mega__links">' + c.links.map(megaLink).join('') + '</ul></div>';
      }).join('') + '</div>';
    }
    var cls = 'mega' + (item.mega.width === 'narrow' ? ' mega--narrow' : '');
    return '<div class="' + cls + '" id="mega-' + item.id + '" role="group" ' +
      'aria-label="' + esc(HMS.i18n.t(item.key)) + ' menu">' + inner + '</div>';
  }

  /* ======================================================================
     NOTICE BAR
     ====================================================================== */
  function renderNoticeBar() {
    var n = cfg.site.noticeBar;
    if (!n || !n.enabled) return '';
    if (HMS.store.get('noticeDismissed', false)) return '';
    return '<div class="notice-bar" id="notice-bar"><div class="container notice-bar__inner">' +
      icon('info', 'notice-bar__icon') +
      '<p class="notice-bar__text" data-i18n="site.notice" data-i18n-html="true">' + n.text + '</p>' +
      (n.dismissible ? '<button class="notice-bar__close" type="button" id="notice-close" ' +
        'aria-label="Dismiss this notice">' + icon('x') + '</button>' : '') +
      '</div></div>';
  }

  /* ======================================================================
     UTILITY BAR
     ====================================================================== */
  function renderUtility() {
    var a = cfg.address;
    return '<div class="site-utility"><div class="container site-utility__inner">' +
      '<div class="site-utility__group site-utility__group--left">' +
        '<a class="util-item util-item--emergency" href="' + HMS.fmt.telHref(cfg.phone.emergency) + '">' +
          icon('siren') + '<span data-i18n="util.emergency">Emergency</span>&nbsp;<strong>' +
          esc(cfg.phone.emergencyLabel) + '</strong></a>' +
        '<span class="site-utility__sep" aria-hidden="true"></span>' +
        '<a class="util-item" href="' + HMS.fmt.telHref(cfg.phone.appointment) + '">' +
          icon('phone') + '<span data-i18n="util.appointments">Appointments</span>&nbsp;<strong>' +
          esc(cfg.phone.appointmentLabel) + '</strong></a>' +
        '<span class="site-utility__sep" aria-hidden="true"></span>' +
        '<a class="util-item" href="' + esc(a.mapsUrl) + '" target="_blank" rel="noopener noreferrer">' +
          icon('mapPin') + '<span data-i18n="util.location">' + esc(a.city) + ', ' + esc(a.state) + '</span></a>' +
      '</div>' +
      '<div class="site-utility__group site-utility__group--right">' +
        '<a class="util-item" href="' + u('pages/patient-portal.html') + '">' +
          icon('user') + '<span data-i18n="util.portal">Patient Portal</span></a>' +
        '<span class="site-utility__sep" aria-hidden="true"></span>' +
        '<div class="a11y-controls" role="group" aria-label="Accessibility controls">' +
          '<button class="a11y-btn" type="button" id="a11y-text" ' +
            'aria-label="Increase text size" title="Increase text size">' + icon('textSize') + '</button>' +
          '<button class="a11y-btn" type="button" id="a11y-contrast" aria-pressed="false" ' +
            'aria-label="Toggle high contrast" title="High contrast">' + icon('contrast') + '</button>' +
        '</div>' +
        '<div class="lang-switch" role="group" aria-label="Choose language">' +
          cfg.site.languages.map(function (l) {
            return '<button type="button" data-lang="' + l.code + '" aria-pressed="false" ' +
              'lang="' + l.code + '">' + esc(l.label) + '</button>';
          }).join('') +
        '</div>' +
      '</div>' +
      '</div></div>';
  }

  /* ======================================================================
     HEADER
     ====================================================================== */
  function brandMarkup(forFooter) {
    var mark = cfg.logoImage
      ? '<img class="brand__mark" src="' + u(cfg.logoImage) + '" alt="" width="44" height="44">'
      : '<span class="brand__mark">' + cfg.logoSvg + '</span>';
    return '<a class="brand" href="' + u('index.html') + '"' +
      (forFooter ? '' : ' aria-label="' + esc(cfg.name) + ' — home"') + '>' +
      mark +
      '<span class="brand__text">' +
        '<span class="brand__name">' + esc(cfg.shortName) + '</span>' +
        '<span class="brand__tag">Multispeciality Hospital</span>' +
      '</span></a>';
  }

  function renderHeader(current) {
    var items = NAV.map(function (it) {
      var isCurrent = it.id === current;
      var li = '<li' + (isCurrent ? ' class="is-current"' : '') + '>';
      if (it.mega) {
        li += '<button class="nav-link" type="button" aria-expanded="false" ' +
          'aria-controls="mega-' + it.id + '" data-mega="' + it.id + '">' +
          '<span data-i18n="' + it.key + '">' + esc(HMS.i18n.t(it.key)) + '</span>' +
          icon('chevronDown', 'nav-link__caret') + '</button>' + buildMega(it);
      } else {
        li += '<a class="nav-link" href="' + u(it.href) + '"' +
          (isCurrent ? ' aria-current="page"' : '') + '>' +
          '<span data-i18n="' + it.key + '">' + esc(HMS.i18n.t(it.key)) + '</span></a>';
      }
      return li + '</li>';
    }).join('');

    return '<div class="site-header" id="site-header"><div class="container site-header__inner">' +
      brandMarkup() +
      '<nav class="primary-nav" aria-label="Main navigation"><ul class="nav-list">' + items + '</ul></nav>' +
      '<div class="header-cta">' +
        '<a class="btn btn-accent" href="' + u('pages/appointment.html') + '">' +
          icon('calendar') +
          '<span class="btn-label-full" data-i18n="nav.book">Book Appointment</span>' +
          '<span class="btn-label-short" data-i18n="nav.bookShort">Book</span></a>' +
        '<button class="burger" type="button" id="burger" aria-expanded="false" ' +
          'aria-controls="mobile-drawer" aria-label="Open navigation menu">' +
          '<span></span><span></span><span></span></button>' +
      '</div>' +
      '</div></div>';
  }

  /* ======================================================================
     MOBILE DRAWER — built from the same NAV model
     ====================================================================== */
  function drawerSubLinks(it) {
    if (!it.mega) return '';
    var groups = [];
    if (it.mega.type === 'specialities') {
      var specs = HMS.getSpecialities();
      groups.push({ title: 'Centres of Excellence',
        links: specs.filter(function (s) { return s.coe; }).map(function (s) {
          return { label: s.name, href: 'pages/speciality-details.html?s=' + s.id };
        }) });
      groups.push({ title: 'All departments',
        links: specs.filter(function (s) { return !s.coe; }).map(function (s) {
          return { label: s.name, href: 'pages/speciality-details.html?s=' + s.id };
        }).concat([{ label: 'View all departments', href: 'pages/specialities.html' }]) });
    } else if (it.mega.type === 'services') {
      groups.push({ title: null, links: HMS.data.patientServices.map(function (s) {
        return { label: s.name, href: 'pages/patient-services.html#' + s.id };
      }).concat([{ label: 'Insurance and cashless treatment', href: 'pages/insurance.html' }]) });
    } else {
      it.mega.cols.forEach(function (c) { groups.push({ title: c.title, links: c.links }); });
    }
    return '<ul class="m-nav__sub" id="m-sub-' + it.id + '" hidden>' +
      groups.map(function (g) {
        return (g.title ? '<li class="m-nav__group-title">' + esc(g.title) + '</li>' : '') +
          g.links.map(function (l) {
            return '<li><a href="' + u(l.href) + '">' + esc(l.label) + '</a></li>';
          }).join('');
      }).join('') + '</ul>';
  }

  function renderDrawer(current) {
    var rows = NAV.map(function (it) {
      var has = !!it.mega;
      return '<li>' +
        '<div class="m-nav__row">' +
          '<a class="m-nav__link" href="' + u(it.href) + '"' +
            (it.id === current ? ' aria-current="page"' : '') + '>' +
            '<span data-i18n="' + it.key + '">' + esc(HMS.i18n.t(it.key)) + '</span></a>' +
          (has ? '<button class="m-nav__toggle" type="button" aria-expanded="false" ' +
            'aria-controls="m-sub-' + it.id + '" aria-label="Show ' +
            esc(HMS.i18n.t(it.key)) + ' submenu">' + icon('chevronDown') + '</button>' : '') +
        '</div>' + drawerSubLinks(it) + '</li>';
    }).join('');

    return '<div class="backdrop" id="drawer-backdrop"></div>' +
      '<aside class="mobile-drawer" id="mobile-drawer" aria-label="Navigation menu" aria-hidden="true">' +
        '<div class="mobile-drawer__head">' + brandMarkup() +
          '<button class="mobile-drawer__close" type="button" id="drawer-close" ' +
            'aria-label="Close navigation menu">' + icon('x') + '</button>' +
        '</div>' +
        '<div class="mobile-drawer__body"><ul class="m-nav">' + rows + '</ul>' +
          '<div class="mt-6 stack">' +
            '<a class="btn btn-outline btn-block" href="' + u('pages/patient-portal.html') + '">' +
              icon('user') + ' Patient Portal</a>' +
            '<a class="btn btn-outline btn-block" href="' + u('admin/index.html') + '">' +
              icon('settings') + ' Admin Dashboard (demo)</a>' +
          '</div>' +
        '</div>' +
        '<div class="mobile-drawer__foot">' +
          '<a class="btn btn-emergency btn-block" href="' + HMS.fmt.telHref(cfg.phone.emergency) + '">' +
            icon('siren') + ' Emergency ' + esc(cfg.phone.emergencyLabel) + '</a>' +
          '<a class="btn btn-accent btn-block" href="' + u('pages/appointment.html') + '">' +
            icon('calendar') + '<span data-i18n="nav.book">Book Appointment</span></a>' +
        '</div>' +
      '</aside>';
  }

  /* ======================================================================
     FOOTER
     ====================================================================== */
  function renderFooter() {
    var a = cfg.address;
    var specs = HMS.getSpecialities();
    var deptLinks = specs.slice(0, 10).map(function (s) {
      return '<li><a href="' + u('pages/speciality-details.html?s=' + s.id) + '">' + esc(s.name) + '</a></li>';
    }).join('');

    var patientLinks = [
      ['Find a Doctor', 'pages/doctors.html'],
      ['Book an Appointment', 'pages/appointment.html'],
      ['Health Packages', 'pages/health-packages.html'],
      ['Patient Services', 'pages/patient-services.html'],
      ['Insurance and Cashless', 'pages/insurance.html'],
      ['Patient Portal', 'pages/patient-portal.html'],
      ['Patient Rights', 'pages/patient-services.html#rights'],
      ['Patient Feedback', 'pages/contact.html#feedback']
    ].map(function (p) {
      return '<li><a href="' + u(p[1]) + '">' + esc(p[0]) + '</a></li>';
    }).join('');

    var hospitalLinks = [
      ['About the Hospital', 'pages/about.html'],
      ['Leadership', 'pages/leadership.html'],
      ['Facilities', 'pages/facilities.html'],
      ['Quality and Safety', 'pages/quality.html'],
      ['Awards', 'pages/awards.html'],
      ['Gallery', 'pages/gallery.html'],
      ['News', 'pages/news.html'],
      ['Events and Camps', 'pages/events.html'],
      ['Careers', 'pages/careers.html'],
      ['Admin Dashboard (demo)', 'admin/index.html']
    ].map(function (p) {
      return '<li><a href="' + u(p[1]) + '">' + esc(p[0]) + '</a></li>';
    }).join('');

    var socials = [
      ['facebook', cfg.social.facebook, 'Facebook'],
      ['instagram', cfg.social.instagram, 'Instagram'],
      ['youtube', cfg.social.youtube, 'YouTube'],
      ['linkedin', cfg.social.linkedin, 'LinkedIn'],
      ['twitter', cfg.social.x, 'X']
    ].map(function (s) {
      return '<a href="' + esc(s[1]) + '" target="_blank" rel="noopener noreferrer" ' +
        'aria-label="' + esc(s[2]) + ' (demonstration link)">' + icon(s[0]) + '</a>';
    }).join('');

    return '<footer class="site-footer" id="site-footer">' +
      '<div class="site-footer__top"><div class="container site-footer__grid">' +

        '<div class="footer-brand">' + brandMarkup(true) +
          '<p>' + esc(cfg.intro.short) + '</p>' +
          '<div class="footer-emergency">' +
            '<p class="footer-emergency__label" data-i18n="foot.emergency24">24-hour emergency</p>' +
            '<a class="footer-emergency__num" href="' + HMS.fmt.telHref(cfg.phone.emergency) + '">' +
              esc(cfg.phone.emergencyLabel) + '</a>' +
          '</div>' +
          '<div><h4 data-i18n="foot.followUs">Follow us</h4><div class="socials">' + socials + '</div></div>' +
        '</div>' +

        '<div><h4 data-i18n="foot.depts">Departments</h4><ul class="footer-links">' + deptLinks +
          '<li><a href="' + u('pages/specialities.html') + '"><strong>All ' + specs.length +
          ' departments</strong></a></li></ul></div>' +

        '<div><h4 data-i18n="foot.patients">For Patients</h4><ul class="footer-links">' + patientLinks + '</ul></div>' +

        '<div><h4 data-i18n="foot.hospital">The Hospital</h4><ul class="footer-links">' + hospitalLinks + '</ul></div>' +

        '<div><h4 data-i18n="foot.contact">Contact</h4>' +
          '<div class="footer-contact">' +
            '<div class="footer-contact__row">' + icon('mapPin') + '<span>' +
              esc(a.line1) + '<br>' + esc(a.line2) + '<br>' + esc(a.city) + ', ' + esc(a.district) +
              '<br>' + esc(a.state) + ' ' + esc(a.pincode) + '</span></div>' +
            '<div class="footer-contact__row">' + icon('phone') + '<span>' +
              '<a href="' + HMS.fmt.telHref(cfg.phone.reception) + '">' + esc(cfg.phone.receptionLabel) + '</a>' +
              ' &middot; <a href="' + HMS.fmt.telHref(cfg.phone.appointment) + '">' +
              esc(cfg.phone.appointmentLabel) + '</a></span></div>' +
            '<div class="footer-contact__row">' + icon('ambulance') + '<span>Ambulance ' +
              '<a href="' + HMS.fmt.telHref(cfg.phone.ambulance) + '">' + esc(cfg.phone.ambulanceLabel) + '</a></span></div>' +
            '<div class="footer-contact__row">' + icon('mail') + '<span>' +
              '<a href="mailto:' + esc(cfg.email.general) + '">' + esc(cfg.email.general) + '</a></span></div>' +
            '<div class="footer-contact__row">' + icon('clock') + '<span>Outpatient: ' + esc(cfg.hours.opd) +
              '<br>' + esc(cfg.hours.opdSunday) + '<br>Emergency: ' + esc(cfg.hours.emergency) + '</span></div>' +
          '</div>' +
          '<a class="btn btn-on-dark btn-sm mt-4" href="' + u('pages/contact.html#enquiry') + '">' +
            icon('message') + '<span data-i18n="foot.enquiry">Send an enquiry</span></a>' +
        '</div>' +

      '</div></div>' +

      '<div class="footer-disclaimer"><div class="container">' +
        '<span data-i18n="foot.demoNotice">' + esc(HMS.i18n.t('foot.demoNotice')) + '</span>' +
      '</div></div>' +

      '<div class="site-footer__bottom"><div class="container site-footer__bottom-inner">' +
        '<span>&copy; ' + new Date().getFullYear() + ' ' + esc(cfg.name) + '. ' +
          '<span data-i18n="foot.rights">All rights reserved.</span></span>' +
        '<ul class="policy-links">' +
          '<li><a href="' + u('pages/privacy-policy.html') + '" data-i18n="foot.privacy">Privacy Policy</a></li>' +
          '<li><a href="' + u('pages/terms.html') + '" data-i18n="foot.terms">Terms and Conditions</a></li>' +
          '<li><a href="' + u('pages/medical-disclaimer.html') + '" data-i18n="foot.disclaimer">Medical Disclaimer</a></li>' +
          '<li><a href="' + u('pages/accessibility.html') + '" data-i18n="foot.accessibility">Accessibility</a></li>' +
          '<li><a href="' + u('pages/sitemap.html') + '" data-i18n="foot.sitemap">Sitemap</a></li>' +
        '</ul>' +
      '</div></div></footer>';
  }

  /* ======================================================================
     MOBILE BOTTOM BAR + EMERGENCY FAB
     ====================================================================== */
  /* Mobile bottom bar: two booking actions only.
     - Call dials the appointment desk (not the emergency line; the emergency
       number stays in the utility bar at the top of every mobile page).
     - WhatsApp opens a chat with a booking request already written. The text
       is built at tap time from where the patient is: a doctor's profile, a
       department page, a package, or a half-finished online booking, so the
       desk receives the doctor, department, date and time without having to
       ask. The patient only adds their name and presses send. */
  function bookingWhatsAppText() {
    var q = new URLSearchParams(location.search);
    var lines = ['Hello ' + cfg.shortName + ', I would like to book an appointment.'];
    var doc = null, spec = null, pkg = null, when = '';

    var docId = q.get('doctor') || q.get('d');
    if (docId) doc = HMS.doctorById(docId);
    if (q.get('s')) spec = HMS.specById(q.get('s'));
    if (q.get('p') && HMS.getPackages) {
      pkg = HMS.getPackages().filter(function (x) { return x.id === q.get('p'); })[0] || null;
    }

    /* On the booking page, use whatever the patient has already chosen. */
    if (document.getElementById('booking')) {
      var d = HMS.store.get('bookingDraft', null);
      if (d) {
        if (d.doctorId) doc = HMS.doctorById(d.doctorId) || doc;
        if (d.specId) spec = HMS.specById(d.specId) || spec;
        if (d.date) when = HMS.fmt.dateLong(d.date) + (d.time ? ' at ' + HMS.fmt.time(d.time) : '');
      }
    }
    if (doc && !spec) spec = HMS.specById(doc.spec);

    if (doc) lines.push('Doctor: ' + doc.name);
    if (spec) lines.push('Department: ' + spec.name);
    if (pkg) lines.push('Health package: ' + pkg.name);
    lines.push('Preferred date and time: ' + (when || ''));
    lines.push('Patient name: ');
    lines.push('Age: ');
    lines.push('Returning patient? UHID (if any): ');
    return lines.join('\n');
  }

  function waHref() {
    var n = String(cfg.phone.whatsapp || '').replace(/\D/g, '');
    return 'https://wa.me/' + n + '?text=' + encodeURIComponent(bookingWhatsAppText());
  }
  HMS.bookingWhatsAppHref = waHref;

  function renderBottomBar() {
    return '<nav class="mobile-bottombar" aria-label="Book an appointment">' +
      '<div class="mobile-bottombar__inner">' +
        '<a class="mb-btn mb-btn--call" href="' + HMS.fmt.telHref(cfg.phone.appointment) + '" ' +
          'aria-label="Call ' + esc(cfg.phone.appointmentLabel) + ' to book an appointment">' +
          icon('phone') + '<span data-i18n="mb.callBook">Call to book</span></a>' +
        '<a class="mb-btn mb-btn--wa" id="mb-whatsapp" href="' + esc(waHref()) + '" ' +
          'target="_blank" rel="noopener noreferrer" ' +
          'aria-label="Book an appointment on WhatsApp (opens WhatsApp)">' +
          icon('whatsapp') + '<span data-i18n="mb.waBook">WhatsApp to book</span></a>' +
      '</div></nav>';
  }

  function bindBottomBar() {
    var wa = $('#mb-whatsapp');
    if (!wa) return;
    /* Refresh at tap time so the message reflects the latest booking choices. */
    var refresh = function () { wa.href = waHref(); };
    wa.addEventListener('pointerdown', refresh);
    wa.addEventListener('focus', refresh);
    wa.addEventListener('click', refresh);
  }

  function fabLabel(lang) {
    return lang === 'ta' && cfg.emergency.fabLabelTa ? cfg.emergency.fabLabelTa : cfg.emergency.fabLabel;
  }

  function renderFab() {
    if (!cfg.emergency.showFab) return '';
    return '<a class="emergency-fab" href="' + HMS.fmt.telHref(cfg.phone.emergency) + '" ' +
      'title="Emergency helpline ' + esc(cfg.phone.emergencyLabel) + '" ' +
      'aria-label="Call the emergency helpline on ' + esc(cfg.phone.emergencyLabel) + '">' +
      '<span class="emergency-fab__pulse" aria-hidden="true"></span>' +
      /* Label only: a floating button carrying the full number was wide enough
         to sit over page content. The number stays in the utility bar, the
         footer, the title and the accessible name. */
      icon('siren') + '<span id="fab-label">' + esc(fabLabel(HMS.i18n.lang)) + '</span></a>';
  }

  /* ======================================================================
     BEHAVIOUR
     ====================================================================== */
  function bindMegaMenus() {
    var open = null;

    function closeAll() {
      $$('.mega.is-open').forEach(function (m) { m.classList.remove('is-open'); });
      $$('[data-mega][aria-expanded="true"]').forEach(function (b) {
        b.setAttribute('aria-expanded', 'false');
      });
      open = null;
    }

    $$('[data-mega]').forEach(function (btn) {
      var panel = document.getElementById('mega-' + btn.dataset.mega);
      if (!panel) return;
      var li = btn.closest('li');
      var hoverTimer;

      function openPanel() {
        if (open === panel) return;
        closeAll();
        panel.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
        open = panel;
      }
      function closePanel() {
        panel.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
        if (open === panel) open = null;
      }

      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        if (panel.classList.contains('is-open')) closePanel(); else openPanel();
      });
      btn.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown') {
          e.preventDefault(); openPanel();
          var first = $('a', panel); if (first) first.focus();
        } else if (e.key === 'Escape') { closePanel(); }
      });
      li.addEventListener('mouseenter', function () {
        clearTimeout(hoverTimer);
        if (window.matchMedia('(hover: hover)').matches) hoverTimer = setTimeout(openPanel, 90);
      });
      li.addEventListener('mouseleave', function () {
        clearTimeout(hoverTimer);
        if (window.matchMedia('(hover: hover)').matches) hoverTimer = setTimeout(closePanel, 180);
      });
      panel.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { e.preventDefault(); closePanel(); btn.focus(); }
      });
      /* Close when focus leaves the whole item (keyboard users tabbing out). */
      li.addEventListener('focusout', function (e) {
        if (!li.contains(e.relatedTarget)) closePanel();
      });
    });

    document.addEventListener('click', function (e) {
      if (open && !e.target.closest('.mega') && !e.target.closest('[data-mega]')) closeAll();
    });
  }

  function bindDrawer() {
    var burger = $('#burger');
    var drawer = $('#mobile-drawer');
    var backdrop = $('#drawer-backdrop');
    var closeBtn = $('#drawer-close');
    if (!burger || !drawer) return;
    var lastFocus = null;

    function openDrawer() {
      lastFocus = document.activeElement;
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      backdrop.classList.add('is-open');
      burger.setAttribute('aria-expanded', 'true');
      document.body.classList.add('is-locked');
      if (closeBtn) closeBtn.focus();
      document.addEventListener('keydown', onKey);
    }
    function closeDrawer() {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      backdrop.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('is-locked');
      document.removeEventListener('keydown', onKey);
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    function onKey(e) {
      if (e.key === 'Escape') { closeDrawer(); return; }
      if (e.key !== 'Tab') return;
      var f = $$('a[href], button:not([disabled])', drawer).filter(function (n) {
        return n.offsetParent !== null;
      });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }

    burger.addEventListener('click', function () {
      if (drawer.classList.contains('is-open')) closeDrawer(); else openDrawer();
    });
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);

    $$('.m-nav__toggle', drawer).forEach(function (t) {
      var sub = document.getElementById(t.getAttribute('aria-controls'));
      if (!sub) return;
      t.addEventListener('click', function () {
        var isOpen = t.getAttribute('aria-expanded') === 'true';
        t.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
        sub.hidden = isOpen;
      });
    });

    /* Close on resize up to desktop so state can't get stuck. */
    window.addEventListener('resize', HMS.debounce(function () {
      if (window.innerWidth > 1299 && drawer.classList.contains('is-open')) closeDrawer();
    }, 160));
  }

  function bindStickyHeader() {
    var header = $('#site-header');
    if (!header) return;
    function onScroll() {
      header.classList.toggle('is-stuck', window.scrollY > 8);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* The full menu only stays out when it actually fits. Tamil labels run
     roughly 30% wider than English, and at some widths even English sat
     underneath "Book Appointment". The breakpoint in responsive.css can't
     know how wide the labels are, so the header is measured and falls back to
     the drawer the moment the last item would touch the CTA. */
  function fitNav() {
    var head = $('#site-header');
    var nav = head && $('.primary-nav', head);
    var list = nav && $('.nav-list', nav);
    if (!list) return;
    head.classList.remove('is-compact');
    if (getComputedStyle(nav).display === 'none') return; /* CSS already collapsed it */
    var cta = $('.header-cta', head);
    var last = list.lastElementChild;
    var tooWide = list.scrollWidth > nav.clientWidth + 1 ||
      (cta && last && last.getBoundingClientRect().right > cta.getBoundingClientRect().left - 8);
    if (tooWide) head.classList.add('is-compact');
  }

  function measureHeader() {
    fitNav();
    var wrap = $('#site-header-wrap');
    var h = wrap ? wrap.offsetHeight : 120;
    document.documentElement.style.setProperty('--header-h', h + 'px');
  }

  function bindA11yControls() {
    var sizes = ['', 'lg', 'xl'];
    var saved = HMS.store.get('textsize', '');
    if (saved) document.documentElement.setAttribute('data-textsize', saved);
    var contrast = HMS.store.get('contrast', false);
    if (contrast) document.documentElement.setAttribute('data-contrast', 'high');

    var tBtn = $('#a11y-text');
    if (tBtn) {
      var sync = function () {
        var cur = document.documentElement.getAttribute('data-textsize') || '';
        tBtn.setAttribute('aria-pressed', cur ? 'true' : 'false');
        tBtn.title = 'Text size: ' + (cur === 'xl' ? 'largest' : cur === 'lg' ? 'larger' : 'normal');
      };
      sync();
      tBtn.addEventListener('click', function () {
        var cur = document.documentElement.getAttribute('data-textsize') || '';
        var next = sizes[(sizes.indexOf(cur) + 1) % sizes.length];
        if (next) document.documentElement.setAttribute('data-textsize', next);
        else document.documentElement.removeAttribute('data-textsize');
        HMS.store.set('textsize', next);
        sync();
        measureHeader();
      });
    }

    var cBtn = $('#a11y-contrast');
    if (cBtn) {
      cBtn.setAttribute('aria-pressed', contrast ? 'true' : 'false');
      cBtn.addEventListener('click', function () {
        var on = document.documentElement.getAttribute('data-contrast') === 'high';
        if (on) document.documentElement.removeAttribute('data-contrast');
        else document.documentElement.setAttribute('data-contrast', 'high');
        HMS.store.set('contrast', !on);
        cBtn.setAttribute('aria-pressed', !on ? 'true' : 'false');
      });
    }
  }

  function bindLangSwitch() {
    $$('.lang-switch button').forEach(function (b) {
      b.addEventListener('click', function () {
        HMS.i18n.set(b.dataset.lang);
        measureHeader();
      });
    });
    /* Notice bar text is config-driven, so re-render it on language change. */
    document.addEventListener('hms:lang', function (e) {
      var n = $('#notice-bar .notice-bar__text');
      if (n) n.innerHTML = e.detail.lang === 'ta'
        ? cfg.site.noticeBar.textTa : cfg.site.noticeBar.text;
      var fl = $('#fab-label');
      if (fl) fl.textContent = fabLabel(e.detail.lang);
    });
  }

  function bindNotice() {
    var btn = $('#notice-close');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var bar = $('#notice-bar');
      if (bar) bar.remove();
      HMS.store.set('noticeDismissed', true);
      measureHeader();
    });
  }

  /* ======================================================================
     PUBLIC: render the whole chrome
     ====================================================================== */
  HMS.renderChrome = function (currentPage) {
    var headWrap = $('#site-header-wrap');
    if (headWrap) {
      headWrap.innerHTML = renderNoticeBar() + renderUtility() + renderHeader(currentPage);
    }
    var drawerMount = $('#drawer-mount');
    if (drawerMount) drawerMount.innerHTML = renderDrawer(currentPage);

    var footMount = $('#footer-mount');
    if (footMount) footMount.innerHTML = renderFooter();

    var extras = $('#chrome-extras');
    if (extras) extras.innerHTML = renderBottomBar() + renderFab();

    bindMegaMenus();
    bindDrawer();
    bindStickyHeader();
    bindA11yControls();
    bindLangSwitch();
    bindNotice();
    bindBottomBar();
    measureHeader();
    window.addEventListener('resize', HMS.debounce(measureHeader, 160));
    /* Web fonts change label widths after first paint. */
    window.addEventListener('load', measureHeader);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measureHeader);
    HMS.i18n.apply();
  };

  HMS.measureHeader = measureHeader;

  /* ======================================================================
     BREADCRUMB helper
     ====================================================================== */
  HMS.breadcrumb = function (trail, onDark) {
    var items = trail.map(function (t, i) {
      var last = i === trail.length - 1;
      var sep = i ? '<span class="breadcrumb__sep" aria-hidden="true">/</span>' : '';
      if (last) return '<li aria-current="page">' + sep + esc(t.label) + '</li>';
      return '<li>' + sep + '<a href="' + u(t.href) + '">' + esc(t.label) + '</a></li>';
    }).join('');
    return '<nav class="breadcrumb' + (onDark ? ' breadcrumb--on-dark' : '') +
      '" aria-label="Breadcrumb"><div class="container"><ol>' + items + '</ol></div></nav>';
  };
})();
