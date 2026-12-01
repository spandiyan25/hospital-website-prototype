/* ==========================================================================
   components.js — shared foundation for every page
   --------------------------------------------------------------------------
   Exposes one global: window.HMS
     HMS.cfg        the hospital config object
     HMS.data       the demonstration dataset
     HMS.store      localStorage-backed store (seeded from HMS.data)
     HMS.icon(name) returns an inline SVG string
     HMS.$ / $$     query helpers
     HMS.toast / HMS.modal / HMS.lightbox
     HMS.initAccordions / initTabs / initCarousel / initReveal / initCountUp
     HMS.fmt        formatters (money, date, time, phone)
   No page should duplicate any of this.
   ========================================================================== */

(function () {
  'use strict';

  var cfg = window.HOSPITAL_CONFIG;
  var data = window.MOCK_DATA;

  var HMS = window.HMS = {
    cfg: cfg,
    data: data,
    version: '1.0.0'
  };

  /* Scroll-reveal styles are scoped to html.js so that a visitor without
     JavaScript is never left looking at opacity:0 sections. */
  document.documentElement.classList.add('js');

  /* ======================================================================
     1. DOM HELPERS
     ====================================================================== */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }
  HMS.$ = $;
  HMS.$$ = $$;

  HMS.el = function (tag, attrs, html) {
    var n = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === 'class') n.className = attrs[k];
        else if (k === 'text') n.textContent = attrs[k];
        else if (attrs[k] !== null && attrs[k] !== undefined) n.setAttribute(k, attrs[k]);
      });
    }
    if (html !== undefined && html !== null) n.innerHTML = html;
    return n;
  };

  /* Escape text destined for innerHTML. Used on every value that could ever
     originate from user input (admin forms, booking forms, search boxes). */
  HMS.esc = function (s) {
    if (s === null || s === undefined) return '';
    return String(s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };

  HMS.slug = function (s) {
    return String(s || '').toLowerCase().trim()
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  };

  HMS.param = function (key) {
    return new URLSearchParams(window.location.search).get(key);
  };

  /* Pages live at the root (index.html) and in /pages. `base` resolves links
     and asset paths correctly from either depth without duplicated markup. */
  HMS.base = (function () {
    var p = window.location.pathname;
    return (/\/(pages|admin)\//.test(p)) ? '../' : './';
  })();
  HMS.url = function (path) {
    if (!path || /^(https?:|tel:|mailto:|#|\/)/.test(path)) return path;
    return HMS.base + path.replace(/^\.\//, '');
  };

  /* ======================================================================
     2. ICONS — hand-authored, stroke-based, 24x24. No icon-font dependency.
     ====================================================================== */
  var P = {
    /* clinical */
    heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7.5 3c0 5.4-7.5 10-7.5 10z"/>',
    pulse: '<path d="M2 12h4l2-5 3 10 3-7 2 2h6"/>',
    bone: '<path d="M7 4a2.5 2.5 0 0 0-2.3 3.5A2.5 2.5 0 0 0 6.6 11l6.8 6.8a2.5 2.5 0 0 0 3.6 3.1 2.5 2.5 0 0 0 3.2-3.5 2.5 2.5 0 0 0-1.9-3.5L11.5 7.1A2.5 2.5 0 0 0 7 4z"/>',
    brain: '<path d="M9 4a3 3 0 0 0-3 3 2.6 2.6 0 0 0-1.5 4.6A3 3 0 0 0 6 17a3 3 0 0 0 3 3V4z"/><path d="M15 4a3 3 0 0 1 3 3 2.6 2.6 0 0 1 1.5 4.6A3 3 0 0 1 18 17a3 3 0 0 1-3 3V4z"/><path d="M12 4v16"/>',
    mother: '<circle cx="12" cy="5.5" r="2.5"/><path d="M8 21v-5a4 4 0 0 1 8 0v5"/><path d="M12 13.5a2.5 2.5 0 0 0 0 5"/>',
    ribbon: '<path d="M12 3c2.5 2.8 2.5 5.8 0 8.6C9.5 8.8 9.5 5.8 12 3z"/><path d="M12 11.6 8 21l4-2.6 4 2.6-4-9.4z"/>',
    siren: '<path d="M6 17a6 6 0 0 1 12 0z"/><path d="M4 21h16"/><path d="M12 3v2"/><path d="M5 7l1.4 1.4"/><path d="M19 7l-1.4 1.4"/>',
    stethoscope: '<path d="M5 3v6a4 4 0 0 0 8 0V3"/><path d="M9 13v3a5 5 0 0 0 5 5h1"/><circle cx="18" cy="17" r="2.5"/>',
    scalpel: '<path d="M14 3 21 10l-9 2z"/><path d="M12 12 4 20"/><path d="M4 20H2v-2"/>',
    child: '<circle cx="12" cy="6" r="2.5"/><path d="M12 8.5V15"/><path d="M8 11h8"/><path d="M9.5 21 12 15l2.5 6"/>',
    kidney: '<path d="M9 4c3 0 4 2.5 4 6s1 3 3 3-1 7-5 7-6-3.5-6-8S6 4 9 4z"/><path d="M9 10c1.5 1 2 2.5 2 4"/>',
    stomach: '<path d="M8 3v5c0 4 3 3 5 5s1 8-3 8-6-3-6-6"/><path d="M13 13c2.5 0 4-1.5 4-4"/>',
    lungs: '<path d="M12 4v10"/><path d="M12 9c-1.5-1-4 0-5 2s-1.5 7 1 7 2.5-2 4-2"/><path d="M12 9c1.5-1 4 0 5 2s1.5 7-1 7-2.5-2-4-2"/>',
    skin: '<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="10" r="1"/><circle cx="14" cy="14" r="1.4"/><circle cx="15.5" cy="8.5" r="0.8"/>',
    ear: '<path d="M8 20c0-3-2-4-2-8a6 6 0 0 1 12 0c0 3-3 3-3 6a2.5 2.5 0 0 1-4.5 1.5"/><path d="M10 9a2 2 0 0 1 4 0c0 1.5-2 1.5-2 3"/>',
    eye: '<path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3"/>',
    activity: '<path d="M3 12h3.5l2.5-7 3.5 14 2.5-7H21"/>',
    monitor: '<rect x="2.5" y="4" width="19" height="12" rx="2"/><path d="M5.5 10h2l1-2.5 1.5 5 1.5-4 1 1.5h5"/><path d="M9 20h6"/><path d="M12 16v4"/>',
    scan: '<path d="M4 8V6a2 2 0 0 1 2-2h2"/><path d="M20 8V6a2 2 0 0 0-2-2h-2"/><path d="M4 16v2a2 2 0 0 0 2 2h2"/><path d="M20 16v2a2 2 0 0 1-2 2h-2"/><path d="M3 12h18"/>',
    drop: '<path d="M12 3.5 7.6 9a6 6 0 1 0 8.8 0z"/>',
    syringe: '<path d="M16 3l5 5"/><path d="M18.5 5.5 9 15l-1.5 4.5L3 21l1.5-4.5L14 7"/><path d="M11 9l4 4"/>',
    pill: '<rect x="3" y="9" width="18" height="6.5" rx="3.25" transform="rotate(-40 12 12)"/><path d="M8.5 15.5 15.5 8.5"/>',
    flask: '<path d="M9 3h6"/><path d="M10 3v5L5 19a2 2 0 0 0 1.8 2h10.4A2 2 0 0 0 19 19l-5-11V3"/><path d="M7.5 14h9"/>',
    bed: '<path d="M3 20V8"/><path d="M3 12h14a4 4 0 0 1 4 4v4"/><path d="M3 20h18"/><circle cx="8" cy="9" r="2"/>',
    ambulance: '<rect x="1.5" y="7" width="14" height="9" rx="1.5"/><path d="M15.5 10h3l3 3.5V16h-6z"/><circle cx="6" cy="18.5" r="2"/><circle cx="17" cy="18.5" r="2"/><path d="M6.5 11.5h4"/><path d="M8.5 9.5v4"/>',
    /* general ui */
    phone: '<path d="M21 16.5v2.8a1.7 1.7 0 0 1-1.9 1.7 16.5 16.5 0 0 1-7.2-2.6 16.2 16.2 0 0 1-5-5A16.5 16.5 0 0 1 4.3 6.2 1.7 1.7 0 0 1 6 4.3h2.8a1.7 1.7 0 0 1 1.7 1.5c.1.9.3 1.7.6 2.5a1.7 1.7 0 0 1-.4 1.8l-1.2 1.2a13 13 0 0 0 5 5l1.2-1.2a1.7 1.7 0 0 1 1.8-.4c.8.3 1.6.5 2.5.6a1.7 1.7 0 0 1 1.5 1.7z"/>',
    mapPin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3.5 2"/>',
    mail: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M3 6.5l9 6 9-6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18"/><path d="M8 3v4"/><path d="M16 3v4"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M16.2 16.2 21 21"/>',
    user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 21a7 7 0 0 1 14 0"/>',
    userSearch: '<circle cx="10" cy="8" r="3.5"/><path d="M3.5 20a6.5 6.5 0 0 1 10-5.5"/><circle cx="17" cy="16" r="3.5"/><path d="M19.6 18.6 22 21"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 5.2a3.2 3.2 0 0 1 0 5.6"/><path d="M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/>',
    clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1"/><path d="M8.5 10h7"/><path d="M8.5 14h7"/><path d="M8.5 17.5h4"/>',
    shield: '<path d="M12 3 4.5 6v6c0 4.6 3.1 7.7 7.5 9 4.4-1.3 7.5-4.4 7.5-9V6z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
    briefcase: '<rect x="2.5" y="7" width="19" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M2.5 12h19"/>',
    award: '<circle cx="12" cy="9" r="5.5"/><path d="M8.5 13.5 7 21l5-2.5 5 2.5-1.5-7.5"/>',
    check: '<path d="M4.5 12.5 9 17 19.5 6.5"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="M8 12.2l2.8 2.8L16.2 9"/>',
    x: '<path d="M6 6l12 12"/><path d="M18 6 6 18"/>',
    xCircle: '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6"/><path d="M15 9l-6 6"/>',
    chevronDown: '<path d="M6 9l6 6 6-6"/>',
    chevronUp: '<path d="M6 15l6-6 6 6"/>',
    chevronLeft: '<path d="M15 5l-7 7 7 7"/>',
    chevronRight: '<path d="M9 5l7 7-7 7"/>',
    arrowRight: '<path d="M4 12h15"/><path d="M13 6l6 6-6 6"/>',
    arrowLeft: '<path d="M20 12H5"/><path d="M11 6l-6 6 6 6"/>',
    alert: '<path d="M12 3.5 2.5 20h19z"/><path d="M12 9.5v4.5"/><circle cx="12" cy="17" r=".6" fill="currentColor" stroke="none"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><circle cx="12" cy="8" r=".7" fill="currentColor" stroke="none"/>',
    download: '<path d="M12 3.5v11"/><path d="M7.5 10 12 14.5 16.5 10"/><path d="M4 18.5v1a1.5 1.5 0 0 0 1.5 1.5h13a1.5 1.5 0 0 0 1.5-1.5v-1"/>',
    printer: '<path d="M7 9V3.5h10V9"/><rect x="3.5" y="9" width="17" height="7.5" rx="2"/><path d="M7 14h10v6.5H7z"/>',
    filter: '<path d="M3.5 5.5h17l-6.5 7.5v6l-4 2v-8z"/>',
    sliders: '<path d="M4 7h10"/><path d="M18 7h2"/><path d="M4 17h4"/><path d="M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
    sunrise: '<path d="M12 4v4"/><path d="M5.5 10.5 7 12"/><path d="M18.5 10.5 17 12"/><path d="M3 18h18"/><path d="M8 18a4 4 0 0 1 8 0"/>',
    sunset: '<path d="M12 10V6"/><path d="M5.5 12.5 7 11"/><path d="M18.5 12.5 17 11"/><path d="M3 18h18"/><path d="M8 18a4 4 0 0 1 8 0"/>',
    plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    edit: '<path d="M4 20h4L20 8l-4-4L4 16z"/><path d="M14.5 5.5 18.5 9.5"/>',
    trash: '<path d="M4 7h16"/><path d="M9 7V4.5h6V7"/><path d="M6 7l1 13h10l1-13"/><path d="M10 11v6"/><path d="M14 11v6"/>',
    save: '<path d="M4.5 4.5h11L19.5 8.5v11h-15z"/><path d="M8 4.5v5h7"/><rect x="8" y="13" width="8" height="6.5"/>',
    quote: '<path d="M9 7c-2.8 0-4.5 2-4.5 4.5S6 16 8 16c-.3 1.6-1.5 2.6-3 3 3.5.4 7-2 7-7C12 9 11 7 9 7z"/><path d="M19 7c-2.8 0-4.5 2-4.5 4.5S16 16 18 16c-.3 1.6-1.5 2.6-3 3 3.5.4 7-2 7-7C22 9 21 7 19 7z"/>',
    play: '<path d="M7 4.5 19 12 7 19.5z"/>',
    pause: '<rect x="7" y="5" width="3.5" height="14" rx="1"/><rect x="13.5" y="5" width="3.5" height="14" rx="1"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c3 3.4 3 14.6 0 18"/><path d="M12 3c-3 3.4-3 14.6 0 18"/>',
    textSize: '<path d="M3 19 8 5l5 14"/><path d="M4.8 14.5h6.4"/><path d="M14 19l3.5-9L21 19"/><path d="M15.4 16h4.2"/>',
    contrast: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18z" fill="currentColor" stroke="none"/>',
    wheelchair: '<circle cx="11" cy="4.5" r="2"/><path d="M11 7v6h5l3 7"/><circle cx="11.5" cy="16.5" r="4.5"/>',
    logIn: '<path d="M14 4.5h4.5A1.5 1.5 0 0 1 20 6v12a1.5 1.5 0 0 1-1.5 1.5H14"/><path d="M4 12h11"/><path d="M11 8l4 4-4 4"/>',
    logout: '<path d="M10 4.5H5.5A1.5 1.5 0 0 0 4 6v12a1.5 1.5 0 0 0 1.5 1.5H10"/><path d="M20 12H9"/><path d="M16 8l4 4-4 4"/>',
    receipt: '<path d="M5.5 3h13v18l-2.2-1.6-2.2 1.6-2.1-1.6L9.8 21l-2.1-1.6L5.5 21z"/><path d="M9 8h6"/><path d="M9 12h6"/>',
    creditCard: '<rect x="2.5" y="5.5" width="19" height="13" rx="2"/><path d="M2.5 10h19"/><path d="M6 14.5h3"/>',
    fileText: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 12h6"/><path d="M9 16h6"/>',
    message: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8"/><path d="M8 12.5h5"/>',
    bell: '<path d="M18 16V11a6 6 0 0 0-12 0v5l-1.5 2.5h15z"/><path d="M10 19a2 2 0 0 0 4 0"/>',
    home: '<path d="M4 11 12 4l8 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-6h4v6"/>',
    building: '<rect x="4.5" y="3" width="15" height="18" rx="1.5"/><path d="M8.5 7h3"/><path d="M12.5 7h3"/><path d="M8.5 11h3"/><path d="M12.5 11h3"/><path d="M10 21v-5h4v5"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1"/><rect x="13.5" y="3.5" width="7" height="7" rx="1"/><rect x="3.5" y="13.5" width="7" height="7" rx="1"/><rect x="13.5" y="13.5" width="7" height="7" rx="1"/>',
    list: '<path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><circle cx="4" cy="6" r="1.1"/><circle cx="4" cy="12" r="1.1"/><circle cx="4" cy="18" r="1.1"/>',
    package: '<path d="M12 3 3.5 7.5v9L12 21l8.5-4.5v-9z"/><path d="M3.5 7.5 12 12l8.5-4.5"/><path d="M12 12v9"/>',
    image: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="M4 17l5-4 3.5 3 3-2.5 4.5 4"/>',
    newspaper: '<path d="M4 5h12v15H4z"/><path d="M16 9h4v9a2 2 0 0 1-2 2h-2"/><path d="M7 9h6"/><path d="M7 12.5h6"/><path d="M7 16h4"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3"/><path d="M12 18.5v3"/><path d="M2.5 12h3"/><path d="M18.5 12h3"/><path d="M5.6 5.6 7.7 7.7"/><path d="M16.3 16.3l2.1 2.1"/><path d="M18.4 5.6l-2.1 2.1"/><path d="M7.7 16.3l-2.1 2.1"/>',
    dashboard: '<rect x="3.5" y="3.5" width="7.5" height="9" rx="1.5"/><rect x="13" y="3.5" width="7.5" height="5.5" rx="1.5"/><rect x="3.5" y="14.5" width="7.5" height="6" rx="1.5"/><rect x="13" y="11" width="7.5" height="9.5" rx="1.5"/>',
    trendingUp: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    chart: '<path d="M4 20V4"/><path d="M4 20h16"/><rect x="7" y="12" width="3" height="5"/><rect x="12" y="8" width="3" height="9"/><rect x="17" y="14" width="3" height="3"/>',
    external: '<path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v5a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 19V7.5A1.5 1.5 0 0 1 5.5 6h5"/>',
    refresh: '<path d="M20 11a8 8 0 1 0-2.3 6.4"/><path d="M20 5v6h-6"/>',
    zoomIn: '<circle cx="11" cy="11" r="7"/><path d="M16.2 16.2 21 21"/><path d="M11 8.5v5"/><path d="M8.5 11h5"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
    directions: '<path d="M12 2.5 21.5 12 12 21.5 2.5 12z"/><path d="M9.5 13.5v-2a2 2 0 0 1 2-2h4"/><path d="M13.5 7.5 15.5 9.5 13.5 11.5"/>',
    whatsapp: '<path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z"/><path d="M8.8 8.6c0 3 2.6 5.6 5.6 5.6.6 0 1.1-.5 1.1-1.1l-1.6-.8-.9 1a5.6 5.6 0 0 1-2.3-2.3l1-.9-.8-1.6c-.6 0-1.1.5-1.1 1.1z"/>',
    facebook: '<path d="M14.5 8.5h2.5V5h-2.5A3.5 3.5 0 0 0 11 8.5V11H8.5v3.5H11V21h3.5v-6.5H17L17.5 11h-3V9.5a1 1 0 0 1 1-1z"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="4"/><circle cx="16.8" cy="7.2" r="1" fill="currentColor" stroke="none"/>',
    youtube: '<rect x="2.5" y="6" width="19" height="12" rx="3.5"/><path d="M10.5 9.5 15 12l-4.5 2.5z"/>',
    linkedin: '<rect x="3.5" y="3.5" width="17" height="17" rx="2"/><path d="M8 10.5V17"/><circle cx="8" cy="7.5" r="1.1"/><path d="M12 17v-3.5a2 2 0 0 1 4 0V17"/><path d="M12 10.5V17"/>',
    twitter: '<path d="M4 4l6.5 8.5L4.5 20h2l5-5.6L16 20h4l-6.8-9L19.5 4h-2l-4.8 5.3L9 4z"/>'
  };

  HMS.icon = function (name, cls) {
    var body = P[name];
    if (!body) body = P.info;
    return '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" fill="none" ' +
      'stroke="currentColor" stroke-width="1.7" stroke-linecap="round" ' +
      'stroke-linejoin="round" aria-hidden="true" focusable="false">' + body + '</svg>';
  };
  HMS.hasIcon = function (n) { return !!P[n]; };

  /* ======================================================================
     3. FORMATTERS
     ====================================================================== */
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
    'August', 'September', 'October', 'November', 'December'];
  var MON_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var DAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  HMS.fmt = {
    months: MONTHS, monthsShort: MON_SHORT, days: DAYS, daysShort: DAY_SHORT,

    money: function (n) {
      if (n === null || n === undefined || isNaN(n)) return '—';
      return cfg.site.currency + Number(n).toLocaleString('en-IN');
    },
    num: function (n) { return Number(n || 0).toLocaleString('en-IN'); },

    /* 'YYYY-MM-DD' -> '18 November 2026' */
    date: function (iso, short) {
      if (!iso) return '—';
      var p = String(iso).split('-');
      if (p.length < 3) return iso;
      var d = new Date(+p[0], +p[1] - 1, +p[2]);
      if (isNaN(d.getTime())) return iso;
      return d.getDate() + ' ' + (short ? MON_SHORT : MONTHS)[d.getMonth()] + ' ' + d.getFullYear();
    },
    dateLong: function (iso) {
      if (!iso) return '—';
      var p = String(iso).split('-');
      var d = new Date(+p[0], +p[1] - 1, +p[2]);
      if (isNaN(d.getTime())) return iso;
      return DAYS[d.getDay()] + ', ' + d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear();
    },
    iso: function (d) {
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' +
        String(d.getDate()).padStart(2, '0');
    },
    /* '14:30' -> '2:30 PM' */
    time: function (hhmm) {
      if (!hhmm) return '—';
      var p = String(hhmm).split(':');
      var h = +p[0], m = p[1] || '00';
      var ap = h >= 12 ? 'PM' : 'AM';
      var hr = h % 12 || 12;
      return hr + ':' + m + ' ' + ap;
    },
    telHref: function (s) { return 'tel:' + String(s || '').replace(/[^\d+]/g, ''); },
    initials: function (name) {
      var parts = String(name || '').replace(/^(Dr\.|Mr\.|Mrs\.|Ms\.)\s*/i, '').trim().split(/\s+/);
      return (parts.slice(0, 2).map(function (p) { return p[0]; }).join('') || '?').toUpperCase();
    },
    relativeDate: function (iso) {
      var today = new Date(); today.setHours(0, 0, 0, 0);
      var p = String(iso).split('-');
      var d = new Date(+p[0], +p[1] - 1, +p[2]);
      var diff = Math.round((d - today) / 86400000);
      if (diff === 0) return 'Today';
      if (diff === 1) return 'Tomorrow';
      if (diff === -1) return 'Yesterday';
      if (diff > 1 && diff < 7) return 'In ' + diff + ' days';
      if (diff < -1 && diff > -7) return Math.abs(diff) + ' days ago';
      return HMS.fmt.date(iso, true);
    }
  };

  /* ======================================================================
     4. STORE — localStorage with seeding, versioning and change events
     Admin writes here; public pages read here. That shared store is what
     makes an admin edit appear on the public site.
     ====================================================================== */
  var PREFIX = cfg.site.storagePrefix;

  var Store = {
    _mem: {},          /* fallback if localStorage is unavailable */
    _ok: (function () {
      try {
        window.localStorage.setItem(PREFIX + 'probe', '1');
        window.localStorage.removeItem(PREFIX + 'probe');
        return true;
      } catch (e) { return false; }
    })(),

    get: function (key, fallback) {
      try {
        var raw = this._ok ? window.localStorage.getItem(PREFIX + key) : this._mem[key];
        if (raw === null || raw === undefined) return fallback;
        return JSON.parse(raw);
      } catch (e) { return fallback; }
    },

    set: function (key, value) {
      var raw;
      try { raw = JSON.stringify(value); } catch (e) { return false; }
      try {
        if (this._ok) window.localStorage.setItem(PREFIX + key, raw);
        else this._mem[key] = raw;
      } catch (e) {
        /* Quota exceeded or private mode: fall back to memory so the session
           keeps working, and tell the user once. */
        this._mem[key] = raw;
        if (!this._warned) {
          this._warned = true;
          HMS.toast('Saved for this page only', 'Your browser is not allowing local storage, so demonstration data will not persist after a refresh.', 'warn');
        }
      }
      document.dispatchEvent(new CustomEvent('hms:store', { detail: { key: key, value: value } }));
      return true;
    },

    remove: function (key) {
      try {
        if (this._ok) window.localStorage.removeItem(PREFIX + key);
        delete this._mem[key];
      } catch (e) { /* no-op */ }
      document.dispatchEvent(new CustomEvent('hms:store', { detail: { key: key } }));
    },

    /* Returns the live collection: seeded from MOCK_DATA the first time,
       then whatever the admin dashboard has saved. */
    collection: function (name) {
      var saved = this.get(name, null);
      if (saved && Array.isArray(saved)) return saved;
      var seed = data[name] ? JSON.parse(JSON.stringify(data[name])) : [];
      this.set(name, seed);
      return seed;
    },

    save: function (name, arr) { return this.set(name, arr); },

    /* Reset everything back to the shipped demonstration dataset. */
    resetAll: function () {
      var keys = [];
      try {
        if (this._ok) {
          for (var i = 0; i < window.localStorage.length; i++) {
            var k = window.localStorage.key(i);
            if (k && k.indexOf(PREFIX) === 0) keys.push(k);
          }
          keys.forEach(function (k) { window.localStorage.removeItem(k); });
        }
      } catch (e) { /* no-op */ }
      this._mem = {};
      document.dispatchEvent(new CustomEvent('hms:store', { detail: { key: '*' } }));
    }
  };
  HMS.store = Store;

  /* Convenience accessors used across pages. Each falls back to the seeded
     dataset so a page works even before the admin has saved anything. */
  HMS.getDoctors = function () { return Store.collection('doctors'); };
  HMS.getSpecialities = function () { return Store.collection('specialities'); };
  HMS.getPackages = function () { return Store.collection('packages'); };
  HMS.getArticles = function () { return Store.collection('articles'); };
  HMS.getNews = function () { return Store.collection('news'); };
  HMS.getEvents = function () { return Store.collection('events'); };
  HMS.getJobs = function () { return Store.collection('jobs'); };
  HMS.getFacilities = function () { return Store.collection('facilities'); };
  HMS.getTestimonials = function () { return Store.collection('testimonials'); };
  HMS.getAppointments = function () { return Store.get('appointments', []); };
  HMS.saveAppointments = function (a) { return Store.set('appointments', a); };
  HMS.getEnquiries = function () { return Store.get('enquiries', []); };
  HMS.getFeedback = function () { return Store.get('feedback', []); };
  HMS.getApplications = function () { return Store.get('applications', []); };

  HMS.doctorById = function (id) {
    return HMS.getDoctors().filter(function (d) { return d.id === id; })[0] || null;
  };
  HMS.specById = function (id) {
    return HMS.getSpecialities().filter(function (s) { return s.id === id; })[0] || null;
  };
  HMS.packageById = function (id) {
    return HMS.getPackages().filter(function (p) { return p.id === id; })[0] || null;
  };
  HMS.articleById = function (id) {
    return HMS.getArticles().filter(function (a) { return a.id === id; })[0] || null;
  };
  HMS.jobById = function (id) {
    return HMS.getJobs().filter(function (j) { return j.id === id; })[0] || null;
  };
  HMS.specName = function (id) {
    var s = HMS.specById(id);
    return s ? s.name : '—';
  };
  HMS.doctorsBySpec = function (specId) {
    return HMS.getDoctors().filter(function (d) { return d.spec === specId; });
  };

  /* ======================================================================
     5. TOASTS
     ====================================================================== */
  function toastStack() {
    var s = $('#toast-stack');
    if (!s) {
      s = HMS.el('div', { id: 'toast-stack', class: 'toast-stack', role: 'status',
        'aria-live': 'polite', 'aria-atomic': 'false' });
      document.body.appendChild(s);
    }
    return s;
  }

  HMS.toast = function (title, msg, type, ms) {
    var icons = { success: 'checkCircle', error: 'xCircle', warn: 'alert', info: 'info' };
    var t = HMS.el('div', { class: 'toast toast--' + (type || 'info') });
    t.innerHTML =
      HMS.icon(icons[type] || 'info', 'toast__icon') +
      '<div class="toast__body"><span class="toast__title">' + HMS.esc(title) + '</span>' +
      (msg ? '<span class="toast__msg">' + HMS.esc(msg) + '</span>' : '') + '</div>' +
      '<button class="toast__close" type="button" aria-label="Dismiss notification">' +
      HMS.icon('x') + '</button>';
    var close = function () {
      t.classList.add('is-leaving');
      setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 240);
    };
    $('.toast__close', t).addEventListener('click', close);
    toastStack().appendChild(t);
    setTimeout(close, ms || 5200);
    return t;
  };

  /* ======================================================================
     6. MODAL — focus-trapped, Escape-closable, restores focus on close
     ====================================================================== */
  var modalStack = [];

  HMS.modal = function (opts) {
    opts = opts || {};
    var wrap = HMS.el('div', { class: 'modal', role: 'presentation' });
    var titleId = 'modal-title-' + Math.random().toString(36).slice(2, 8);
    wrap.innerHTML =
      '<div class="modal__backdrop" data-close></div>' +
      '<div class="modal__dialog' + (opts.large ? ' modal__dialog--lg' : '') + '" role="dialog" ' +
      'aria-modal="true" aria-labelledby="' + titleId + '">' +
      '<div class="modal__head"><h2 id="' + titleId + '">' + HMS.esc(opts.title || '') + '</h2>' +
      '<button class="modal__close" type="button" data-close aria-label="Close dialog">' +
      HMS.icon('x') + '</button></div>' +
      '<div class="modal__body">' + (opts.body || '') + '</div>' +
      (opts.footer ? '<div class="modal__foot">' + opts.footer + '</div>' : '') +
      '</div>';
    document.body.appendChild(wrap);

    var prevFocus = document.activeElement;
    var dialog = $('.modal__dialog', wrap);

    function focusables() {
      return $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), ' +
        'textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', dialog)
        .filter(function (n) { return n.offsetParent !== null; });
    }

    function onKey(e) {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab') return;
      var f = focusables();
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }

    function close() {
      wrap.classList.remove('is-open');
      document.removeEventListener('keydown', onKey);
      modalStack = modalStack.filter(function (m) { return m !== api; });
      if (!modalStack.length) document.body.classList.remove('is-locked');
      setTimeout(function () {
        if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
        if (prevFocus && prevFocus.focus) prevFocus.focus();
      }, 240);
      if (opts.onClose) opts.onClose();
    }

    $$('[data-close]', wrap).forEach(function (n) { n.addEventListener('click', close); });
    document.addEventListener('keydown', onKey);
    document.body.classList.add('is-locked');

    requestAnimationFrame(function () {
      wrap.classList.add('is-open');
      var f = focusables();
      (f.length ? f[0] : dialog).focus();
    });

    var api = { el: wrap, dialog: dialog, body: $('.modal__body', wrap), close: close };
    modalStack.push(api);
    if (opts.onOpen) opts.onOpen(api);
    return api;
  };

  HMS.confirm = function (opts) {
    return new Promise(function (resolve) {
      var m = HMS.modal({
        title: opts.title || 'Please confirm',
        body: '<p>' + HMS.esc(opts.message || '') + '</p>' +
          (opts.note ? '<div class="demo-note mt-4">' + HMS.icon('info') +
            '<div>' + HMS.esc(opts.note) + '</div></div>' : ''),
        footer: '<button class="btn btn-outline" type="button" data-no>' +
          HMS.esc(opts.cancelLabel || 'Cancel') + '</button>' +
          '<button class="btn ' + (opts.danger ? 'btn-emergency' : 'btn-primary') +
          '" type="button" data-yes>' + HMS.esc(opts.confirmLabel || 'Confirm') + '</button>',
        onClose: function () { resolve(false); }
      });
      $('[data-yes]', m.el).addEventListener('click', function () {
        resolve(true); m.close();
      });
      $('[data-no]', m.el).addEventListener('click', function () { m.close(); });
    });
  };

  /* ======================================================================
     7. LIGHTBOX (gallery)
     ====================================================================== */
  HMS.lightbox = function (items, index) {
    var i = index || 0;
    var box = HMS.el('div', { class: 'lightbox', role: 'dialog', 'aria-modal': 'true',
      'aria-label': 'Image viewer' });
    box.innerHTML =
      '<button class="lightbox__close" type="button" aria-label="Close image viewer">' +
      HMS.icon('x') + '</button>' +
      '<img class="lightbox__img" alt="">' +
      '<p class="lightbox__cap"></p>' +
      '<div class="lightbox__nav">' +
      '<button class="lightbox__btn" type="button" data-prev aria-label="Previous image">' +
      HMS.icon('chevronLeft') + '</button>' +
      '<button class="lightbox__btn" type="button" data-next aria-label="Next image">' +
      HMS.icon('chevronRight') + '</button></div>';
    document.body.appendChild(box);
    document.body.classList.add('is-locked');

    var img = $('.lightbox__img', box), cap = $('.lightbox__cap', box);
    var prevFocus = document.activeElement;

    function show() {
      var it = items[i];
      img.src = it.src;
      img.alt = it.alt || it.caption || '';
      cap.textContent = (it.caption || '') + ' (' + (i + 1) + ' of ' + items.length + ')';
    }
    function step(n) { i = (i + n + items.length) % items.length; show(); }
    function close() {
      box.classList.remove('is-open');
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('is-locked');
      setTimeout(function () {
        if (box.parentNode) box.parentNode.removeChild(box);
        if (prevFocus && prevFocus.focus) prevFocus.focus();
      }, 240);
    }
    function onKey(e) {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
    }
    $('.lightbox__close', box).addEventListener('click', close);
    $('[data-prev]', box).addEventListener('click', function () { step(-1); });
    $('[data-next]', box).addEventListener('click', function () { step(1); });
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    document.addEventListener('keydown', onKey);
    show();
    requestAnimationFrame(function () {
      box.classList.add('is-open');
      $('.lightbox__close', box).focus();
    });
  };

  /* ======================================================================
     8. WIDGET INITIALISERS
     ====================================================================== */
  HMS.initAccordions = function (root) {
    $$('.accordion__btn', root || document).forEach(function (btn) {
      if (btn.dataset.bound) return;
      btn.dataset.bound = '1';
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (!panel) return;
      var inner = $('.accordion__panel-inner', panel);
      if (btn.getAttribute('aria-expanded') === 'true' && inner) {
        panel.style.height = inner.offsetHeight + 'px';
      }
      btn.addEventListener('click', function () {
        var open = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', open ? 'false' : 'true');
        panel.style.height = open ? '0px' : (inner ? inner.offsetHeight : 0) + 'px';
      });
    });
    /* Keep open panels correct after a resize changes text wrapping. */
    if (!HMS._accResize) {
      HMS._accResize = true;
      window.addEventListener('resize', HMS.debounce(function () {
        $$('.accordion__btn[aria-expanded="true"]').forEach(function (b) {
          var p = document.getElementById(b.getAttribute('aria-controls'));
          var inner = p && $('.accordion__panel-inner', p);
          if (p && inner) p.style.height = inner.offsetHeight + 'px';
        });
      }, 160));
    }
  };

  HMS.initTabs = function (root) {
    $$('[role="tablist"]', root || document).forEach(function (list) {
      if (list.dataset.bound) return;
      list.dataset.bound = '1';
      var tabs = $$('[role="tab"]', list);
      function select(tab) {
        tabs.forEach(function (t) {
          var on = t === tab;
          t.setAttribute('aria-selected', on ? 'true' : 'false');
          t.tabIndex = on ? 0 : -1;
          var p = document.getElementById(t.getAttribute('aria-controls'));
          if (p) p.hidden = !on;
        });
      }
      tabs.forEach(function (tab) {
        tab.addEventListener('click', function () { select(tab); });
        tab.addEventListener('keydown', function (e) {
          var i = tabs.indexOf(tab), n = null;
          if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = tabs[(i + 1) % tabs.length];
          else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = tabs[(i - 1 + tabs.length) % tabs.length];
          else if (e.key === 'Home') n = tabs[0];
          else if (e.key === 'End') n = tabs[tabs.length - 1];
          if (n) { e.preventDefault(); select(n); n.focus(); }
        });
      });
    });
  };

  /* Carousel: track-based, keyboard accessible, responsive slide width */
  HMS.initCarousel = function (sel) {
    var root = typeof sel === 'string' ? $(sel) : sel;
    if (!root || root.dataset.bound) return null;
    root.dataset.bound = '1';
    var track = $('.carousel__track', root);
    var slides = $$('.carousel__slide', track);
    var prev = $('[data-carousel-prev]', root);
    var next = $('[data-carousel-next]', root);
    var dotsWrap = $('.carousel__dots', root);
    var index = 0;

    function perView() {
      var w = root.offsetWidth;
      var min = +(root.dataset.min || 320);
      return Math.max(1, Math.min(slides.length, Math.floor(w / min) || 1));
    }
    function maxIndex() { return Math.max(0, slides.length - perView()); }

    function layout() {
      var pv = perView();
      var gap = 24;
      var w = (root.offsetWidth - gap * (pv - 1)) / pv;
      slides.forEach(function (s) { s.style.width = w + 'px'; });
      if (index > maxIndex()) index = maxIndex();
      apply();
    }
    function apply() {
      var pv = perView();
      var gap = 24;
      var w = (root.offsetWidth - gap * (pv - 1)) / pv;
      track.style.transform = 'translateX(' + (-index * (w + gap)) + 'px)';
      if (prev) prev.disabled = index <= 0;
      if (next) next.disabled = index >= maxIndex();
      if (dotsWrap) {
        $$('.carousel__dot', dotsWrap).forEach(function (d, i) {
          d.setAttribute('aria-current', i === index ? 'true' : 'false');
        });
      }
      slides.forEach(function (s, i) {
        var visible = i >= index && i < index + pv;
        $$('a, button', s).forEach(function (n) {
          if (visible) n.removeAttribute('tabindex');
          else n.setAttribute('tabindex', '-1');
        });
      });
    }
    function go(i) { index = Math.max(0, Math.min(maxIndex(), i)); apply(); }

    if (dotsWrap) {
      dotsWrap.innerHTML = '';
      for (var i = 0; i <= maxIndex(); i++) {
        (function (n) {
          var d = HMS.el('button', { class: 'carousel__dot', type: 'button',
            'aria-label': 'Go to item ' + (n + 1) });
          d.addEventListener('click', function () { go(n); });
          dotsWrap.appendChild(d);
        })(i);
      }
    }
    if (prev) prev.addEventListener('click', function () { go(index - 1); });
    if (next) next.addEventListener('click', function () { go(index + 1); });
    root.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
    });
    window.addEventListener('resize', HMS.debounce(function () {
      if (dotsWrap) {
        var want = maxIndex() + 1;
        if ($$('.carousel__dot', dotsWrap).length !== want) {
          dotsWrap.innerHTML = '';
          for (var k = 0; k < want; k++) {
            (function (n) {
              var d = HMS.el('button', { class: 'carousel__dot', type: 'button',
                'aria-label': 'Go to item ' + (n + 1) });
              d.addEventListener('click', function () { go(n); });
              dotsWrap.appendChild(d);
            })(k);
          }
        }
      }
      layout();
    }, 150));
    layout();
    return { go: go, next: function () { go(index + 1); }, prev: function () { go(index - 1); } };
  };

  HMS.initReveal = function (root) {
    var nodes = $$('[data-reveal], [data-reveal-children]', root || document)
      .filter(function (n) { return !n.dataset.revealBound; });
    if (!nodes.length) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      nodes.forEach(function (n) { n.dataset.revealBound = '1'; n.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    nodes.forEach(function (n) { n.dataset.revealBound = '1'; io.observe(n); });
  };

  HMS.initCountUp = function (root) {
    var nodes = $$('[data-countup]', root || document)
      .filter(function (n) { return !n.dataset.countBound; });
    if (!nodes.length) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function run(node) {
      var target = +node.dataset.countup;
      var suffix = node.dataset.suffix || '';
      /* The final value is already in the markup so that a visitor without
         JavaScript sees the real number. Only start from zero when we are
         actually going to animate. */
      if (reduce || !isFinite(target)) {
        node.textContent = HMS.fmt.num(target) + suffix; return;
      }
      node.textContent = '0';
      var dur = 1250, t0 = null;
      function frame(ts) {
        if (!t0) t0 = ts;
        var p = Math.min(1, (ts - t0) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        node.textContent = HMS.fmt.num(Math.round(target * eased)) + (p === 1 ? suffix : '');
        if (p < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }

    if (!('IntersectionObserver' in window)) { nodes.forEach(run); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.4 });
    nodes.forEach(function (n) { n.dataset.countBound = '1'; io.observe(n); });
  };

  /* Binds per BUTTON rather than per wrapper, and reads the item list at click
     time. main.js runs the shared initialisers before the page controllers have
     injected their markup, so a wrapper-level "already bound" flag left the
     real buttons unbound once they arrived. */
  HMS.initGallery = function (root) {
    $$('[data-gallery]', root || document).forEach(function (wrap) {
      $$('.gallery-item', wrap).forEach(function (b) {
        if (b.dataset.galleryBound) return;
        b.dataset.galleryBound = '1';
        b.addEventListener('click', function () {
          var btns = $$('.gallery-item', wrap);
          var items = btns.map(function (n) {
            var im = $('img', n);
            return { src: im ? im.src : '', alt: im ? im.alt : '', caption: n.dataset.caption || '' };
          });
          HMS.lightbox(items, btns.indexOf(b));
        });
      });
    });
  };

  HMS.debounce = function (fn, ms) {
    var t;
    return function () {
      var a = arguments, c = this;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(c, a); }, ms || 150);
    };
  };

  /* ======================================================================
     9. FORM VALIDATION
     ====================================================================== */
  var RULES = {
    required: function (v) { return String(v || '').trim().length > 0 ? null : 'This field is required.'; },
    name: function (v) {
      v = String(v || '').trim();
      if (!v) return 'Please enter a name.';
      if (v.length < 3) return 'Please enter the full name.';
      if (!/^[A-Za-z஀-௿.\s'-]+$/.test(v)) return 'Use letters only — no numbers or symbols.';
      return null;
    },
    mobile: function (v) {
      var d = String(v || '').replace(/\D/g, '');
      if (!d) return 'Please enter a mobile number.';
      if (d.length === 12 && d.indexOf('91') === 0) d = d.slice(2);
      if (d.length !== 10) return 'Enter a 10-digit mobile number.';
      if (!/^[6-9]/.test(d)) return 'An Indian mobile number starts with 6, 7, 8 or 9.';
      return null;
    },
    email: function (v) {
      v = String(v || '').trim();
      if (!v) return null; /* optional unless marked required */
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? null : 'Enter a valid email address.';
    },
    emailRequired: function (v) {
      if (!String(v || '').trim()) return 'Please enter an email address.';
      return RULES.email(v);
    },
    age: function (v) {
      if (String(v || '').trim() === '') return 'Please enter an age.';
      var n = Number(v);
      if (isNaN(n) || n < 0 || n > 120) return 'Enter an age between 0 and 120.';
      return null;
    },
    checked: function (v, field) {
      var box = $('input[type="checkbox"]', field);
      return box && box.checked ? null : 'Please tick this box to continue.';
    }
  };
  HMS.rules = RULES;

  HMS.validateField = function (field) {
    var input = $('.input, .select, .textarea, input[type="checkbox"]', field);
    var kind = field.dataset.validate;
    if (!kind) return true;
    var val = input ? (input.type === 'checkbox' ? input.checked : input.value) : '';
    var err = null;
    kind.split('|').some(function (k) {
      if (RULES[k]) { err = RULES[k](val, field); return !!err; }
      return false;
    });
    var box = $('.field__error', field);
    if (err) {
      field.classList.add('has-error');
      if (box) box.innerHTML = HMS.icon('alert') + '<span>' + HMS.esc(err) + '</span>';
      if (input) input.setAttribute('aria-invalid', 'true');
    } else {
      field.classList.remove('has-error');
      if (input) input.removeAttribute('aria-invalid');
    }
    return !err;
  };

  HMS.validateForm = function (scope) {
    var fields = $$('[data-validate]', scope);
    var ok = true, firstBad = null;
    fields.forEach(function (f) {
      if (f.closest('[hidden]')) return;
      if (!HMS.validateField(f)) { ok = false; if (!firstBad) firstBad = f; }
    });
    if (firstBad) {
      var input = $('.input, .select, .textarea, input', firstBad);
      if (input) input.focus();
      firstBad.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
    return ok;
  };

  HMS.bindLiveValidation = function (scope) {
    $$('[data-validate]', scope).forEach(function (f) {
      if (f.dataset.vBound) return;
      f.dataset.vBound = '1';
      var input = $('.input, .select, .textarea, input', f);
      if (!input) return;
      input.addEventListener('blur', function () { HMS.validateField(f); });
      input.addEventListener('input', function () {
        if (f.classList.contains('has-error')) HMS.validateField(f);
      });
      input.addEventListener('change', function () {
        if (f.classList.contains('has-error')) HMS.validateField(f);
      });
    });
  };

  /* ======================================================================
     10. SKELETON HELPER — used to simulate async loading honestly
     ====================================================================== */
  HMS.skeletonCards = function (n, kind) {
    var out = '';
    for (var i = 0; i < (n || 3); i++) {
      out += '<div class="skeleton-card" aria-hidden="true">' +
        (kind === 'doctor' ? '<div class="skeleton skeleton--media"></div>' : '') +
        '<div class="skeleton-card__body">' +
        '<div class="skeleton skeleton--title"></div>' +
        '<div class="skeleton skeleton--text"></div>' +
        '<div class="skeleton skeleton--text"></div></div></div>';
    }
    return out;
  };

  /* Simulated latency so loading states are demonstrable without faking
     a backend. Deliberately short. */
  HMS.pretendLoad = function (ms) {
    return new Promise(function (r) { setTimeout(r, ms === undefined ? 320 : ms); });
  };

})();

/* ==========================================================================
   CONFIG OVERRIDES
   The admin dashboard can save flat, dotted-path overrides for config.js
   values (hospital name, phone numbers, address, brand colours). They are
   applied here, before anything renders, so an admin edit is visible on every
   public page. config.js remains the source of truth; this is a thin layer
   over it, and clearing the overrides restores the file's values.
   ========================================================================== */
(function () {
  'use strict';
  var HMS = window.HMS;
  if (!HMS) return;

  HMS.applyConfigOverride = function () {
    var o = HMS.store.get('configOverride', null);
    if (!o) return;
    Object.keys(o).forEach(function (path) {
      var bits = path.split('.');
      var target = HMS.cfg;
      for (var i = 0; i < bits.length - 1; i++) {
        if (!target[bits[i]]) return;
        target = target[bits[i]];
      }
      var leaf = bits[bits.length - 1];
      /* Keep the dialable number in step with an edited display label. */
      target[leaf] = o[path];
      if (/Label$/.test(leaf)) {
        var raw = leaf.replace(/Label$/, '');
        if (target[raw] !== undefined) {
          var digits = String(o[path]).replace(/[^\d]/g, '');
          if (digits.length >= 6) {
            target[raw] = digits.length === 10 ? '+91 ' + digits : '+91 ' + digits.replace(/^91/, '');
          }
        }
      }
    });
  };

  /* Applied as soon as this file loads, ahead of any rendering. */
  HMS.applyConfigOverride();
})();
