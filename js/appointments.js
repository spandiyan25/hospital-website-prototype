/* ==========================================================================
   appointments.js — slot engine + the end-to-end booking flow
   --------------------------------------------------------------------------
   SLOT MODEL
     Each doctor has `sessions`: [{ days:[0-6], start:'HH:MM', end:'HH:MM' }].
     Slots are generated at a fixed interval inside each session window, so a
     schedule change made in the admin dashboard immediately changes what the
     public booking calendar offers.

     Availability is then reduced by:
       - appointments already stored in localStorage (status 'booked')
       - a deterministic "already taken" pattern, so the demo looks like a
         working hospital rather than an empty diary. The pattern is a hash of
         doctor + date + time, so it is stable across reloads and across
         pages — the same slot is never free on one screen and taken on another.

   WHAT THIS IS NOT
     There is no backend, no OTP and no payment. Nothing leaves the browser.
     Every confirmation screen says so.
   ========================================================================== */

(function () {
  'use strict';
  var HMS = window.HMS;
  var cfg = HMS.cfg;
  var $ = HMS.$, $$ = HMS.$$;
  var icon = HMS.icon, esc = HMS.esc;

  var SLOT_MINUTES = 20;

  /* ======================================================================
     ENGINE
     ====================================================================== */
  var appt = HMS.appt = {

    toMins: function (hhmm) {
      var p = String(hhmm).split(':');
      return (+p[0]) * 60 + (+p[1] || 0);
    },
    toHHMM: function (mins) {
      return String(Math.floor(mins / 60)).padStart(2, '0') + ':' +
        String(mins % 60).padStart(2, '0');
    },

    /* Stable pseudo-random 0..99 from a string. */
    hash: function (str) {
      var h = 2166136261;
      for (var i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return Math.abs(h) % 100;
    },

    sessionLabel: function (startMins) {
      if (startMins < 12 * 60) return 'morning';
      if (startMins < 16 * 60) return 'afternoon';
      return 'evening';
    },

    /* All slots a doctor theoretically holds on a date, with booked state. */
    slotsFor: function (doctor, iso) {
      if (!doctor || !doctor.sessions || !iso) return [];
      var parts = iso.split('-');
      var date = new Date(+parts[0], +parts[1] - 1, +parts[2]);
      if (isNaN(date.getTime())) return [];
      var dow = date.getDay();

      var booked = {};
      HMS.getAppointments().forEach(function (a) {
        if (a.status === 'booked' && a.doctorId === doctor.id && a.date === iso) {
          booked[a.time] = true;
        }
      });

      var now = new Date();
      var isToday = HMS.fmt.iso(now) === iso;
      var nowMins = now.getHours() * 60 + now.getMinutes();

      var out = [];
      doctor.sessions.forEach(function (s) {
        if (s.days.indexOf(dow) === -1) return;
        var from = appt.toMins(s.start), to = appt.toMins(s.end);
        for (var m = from; m + SLOT_MINUTES <= to; m += SLOT_MINUTES) {
          var hhmm = appt.toHHMM(m);
          var reason = null;
          if (booked[hhmm]) reason = 'booked';
          else if (isToday && m <= nowMins + 30) reason = 'past';
          else if (appt.hash(doctor.id + iso + hhmm) < 34) reason = 'taken';
          out.push({
            time: hhmm,
            display: HMS.fmt.time(hhmm),
            session: appt.sessionLabel(m),
            sessionLabel: s.label || '',
            available: !reason,
            reason: reason
          });
        }
      });
      out.sort(function (a, b) { return appt.toMins(a.time) - appt.toMins(b.time); });
      return out;
    },

    availableCount: function (doctor, iso) {
      return appt.slotsFor(doctor, iso).filter(function (s) { return s.available; }).length;
    },

    totalCount: function (doctor, iso) {
      return appt.slotsFor(doctor, iso).length;
    },

    /* First date within the booking window that has a free slot. */
    nextAvailable: function (doctor, lookahead) {
      var days = lookahead || 21;
      var d = new Date(); d.setHours(0, 0, 0, 0);
      for (var i = 0; i < days; i++) {
        var iso = HMS.fmt.iso(d);
        var n = appt.availableCount(doctor, iso);
        if (n > 0) {
          var first = appt.slotsFor(doctor, iso).filter(function (s) { return s.available; })[0];
          return { date: iso, count: n, time: first ? first.time : null };
        }
        d.setDate(d.getDate() + 1);
      }
      return null;
    },

    availableToday: function (doctor) {
      return appt.availableCount(doctor, HMS.fmt.iso(new Date())) > 0;
    },

    /* Human-readable weekly schedule, used on doctor profiles. */
    weeklySchedule: function (doctor) {
      var rows = [];
      for (var d = 0; d < 7; d++) {
        var sess = (doctor.sessions || []).filter(function (s) {
          return s.days.indexOf(d) !== -1;
        });
        rows.push({
          day: HMS.fmt.days[d],
          dayShort: HMS.fmt.daysShort[d],
          sessions: sess.map(function (s) {
            return { label: s.label || '', range: HMS.fmt.time(s.start) + ' – ' + HMS.fmt.time(s.end) };
          })
        });
      }
      return rows;
    },

    reference: function () {
      var d = new Date();
      var stamp = String(d.getFullYear()).slice(2) +
        String(d.getMonth() + 1).padStart(2, '0') +
        String(d.getDate()).padStart(2, '0');
      var rand = Math.random().toString(36).slice(2, 6).toUpperCase();
      return cfg.site.appointmentPrefix + '-' + stamp + '-' + rand;
    },

    /* Create — returns the stored record, or null if the slot just went. */
    create: function (rec) {
      var all = HMS.getAppointments();
      var clash = all.some(function (a) {
        return a.status === 'booked' && a.doctorId === rec.doctorId &&
          a.date === rec.date && a.time === rec.time;
      });
      if (clash) return null;
      var full = Object.assign({
        id: 'ap' + Date.now().toString(36),
        ref: appt.reference(),
        status: 'booked',
        created: new Date().toISOString()
      }, rec);
      all.unshift(full);
      HMS.saveAppointments(all);
      return full;
    },

    cancel: function (ref) {
      var all = HMS.getAppointments();
      var found = false;
      all.forEach(function (a) {
        if (a.ref === ref && a.status === 'booked') {
          a.status = 'cancelled';
          a.cancelledAt = new Date().toISOString();
          found = true;
        }
      });
      if (found) HMS.saveAppointments(all);
      return found;
    },

    reschedule: function (ref, iso, time) {
      var all = HMS.getAppointments();
      var rec = all.filter(function (a) { return a.ref === ref; })[0];
      if (!rec) return null;
      var clash = all.some(function (a) {
        return a.status === 'booked' && a.ref !== ref && a.doctorId === rec.doctorId &&
          a.date === iso && a.time === time;
      });
      if (clash) return null;
      rec.history = rec.history || [];
      rec.history.push({ date: rec.date, time: rec.time, changedAt: new Date().toISOString() });
      rec.date = iso;
      rec.time = time;
      rec.status = 'booked';
      HMS.saveAppointments(all);
      return rec;
    },

    byRef: function (ref) {
      return HMS.getAppointments().filter(function (a) { return a.ref === ref; })[0] || null;
    },

    upcoming: function () {
      var today = HMS.fmt.iso(new Date());
      return HMS.getAppointments().filter(function (a) {
        return a.status === 'booked' && a.date >= today;
      }).sort(function (a, b) {
        return (a.date + a.time).localeCompare(b.date + b.time);
      });
    },

    past: function () {
      var today = HMS.fmt.iso(new Date());
      return HMS.getAppointments().filter(function (a) {
        return a.status === 'cancelled' || a.date < today;
      }).sort(function (a, b) { return (b.date + b.time).localeCompare(a.date + a.time); });
    }
  };

  /* ======================================================================
     CALENDAR WIDGET — reusable (booking page and reschedule dialog)
     ====================================================================== */
  HMS.calendar = function (mount, opts) {
    opts = opts || {};
    var doctor = opts.doctor;
    var selected = opts.selected || null;
    var onSelect = opts.onSelect || function () {};
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var maxDate = new Date(today);
    maxDate.setDate(maxDate.getDate() + (cfg.site.bookingLeadDays || 45));
    var view = selected ? new Date(selected.split('-')[0], +selected.split('-')[1] - 1, 1)
      : new Date(today.getFullYear(), today.getMonth(), 1);

    function render() {
      var y = view.getFullYear(), m = view.getMonth();
      var first = new Date(y, m, 1);
      var startPad = first.getDay();
      var daysInMonth = new Date(y, m + 1, 0).getDate();

      var canPrev = new Date(y, m, 1) > new Date(today.getFullYear(), today.getMonth(), 1);
      var canNext = new Date(y, m + 1, 1) <= maxDate;

      var cells = '';
      for (var p = 0; p < startPad; p++) {
        cells += '<div class="calendar__day is-empty" aria-hidden="true"></div>';
      }
      for (var d = 1; d <= daysInMonth; d++) {
        var date = new Date(y, m, d);
        var iso = HMS.fmt.iso(date);
        var past = date < today;
        var beyond = date > maxDate;
        var count = (!past && !beyond && doctor) ? appt.availableCount(doctor, iso) : 0;
        var total = (!past && !beyond && doctor) ? appt.totalCount(doctor, iso) : 0;
        var disabled = past || beyond || (doctor && total === 0) || (doctor && count === 0);
        var isToday = HMS.fmt.iso(today) === iso;
        var cls = 'calendar__day' + (isToday ? ' is-today' : '') +
          (doctor && total > 0 && count === 0 ? ' is-full' : '');
        var label = HMS.fmt.dateLong(iso) +
          (doctor ? (total === 0 ? ' — no clinic'
            : count === 0 ? ' — fully booked'
              : ' — ' + count + ' slots available') : '');
        cells += '<button type="button" class="' + cls + '" data-date="' + iso + '" ' +
          'aria-pressed="' + (selected === iso ? 'true' : 'false') + '" ' +
          'aria-label="' + esc(label) + '"' + (disabled ? ' disabled' : '') + '>' +
          '<span>' + d + '</span>' +
          (doctor && !past && !beyond && total > 0
            ? '<span class="calendar__day-slots">' + (count ? count : 'full') + '</span>' : '') +
          '</button>';
      }

      mount.innerHTML =
        '<div class="calendar__head">' +
          '<span class="calendar__month">' + HMS.fmt.months[m] + ' ' + y + '</span>' +
          '<div class="calendar__nav">' +
            '<button class="calendar__navbtn" type="button" data-cal-prev ' +
              'aria-label="Previous month"' + (canPrev ? '' : ' disabled') + '>' +
              icon('chevronLeft') + '</button>' +
            '<button class="calendar__navbtn" type="button" data-cal-next ' +
              'aria-label="Next month"' + (canNext ? '' : ' disabled') + '>' +
              icon('chevronRight') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="calendar__dow" aria-hidden="true">' +
          HMS.fmt.daysShort.map(function (d) { return '<span>' + d.slice(0, 2) + '</span>'; }).join('') +
        '</div>' +
        '<div class="calendar__grid" role="group" aria-label="Choose an appointment date">' + cells + '</div>' +
        (doctor ? '<div class="calendar__legend">' +
          '<span><i style="background:var(--c-surface-alt);border:1px solid var(--c-line-strong)"></i> Slots available</span>' +
          '<span><i style="background:var(--c-surface-sunk)"></i> No clinic or fully booked</span>' +
          '<span><i style="background:var(--c-navy-800)"></i> Selected</span>' +
          '</div>' : '');

      var prev = $('[data-cal-prev]', mount), next = $('[data-cal-next]', mount);
      if (prev) prev.addEventListener('click', function () {
        view = new Date(view.getFullYear(), view.getMonth() - 1, 1); render();
      });
      if (next) next.addEventListener('click', function () {
        view = new Date(view.getFullYear(), view.getMonth() + 1, 1); render();
      });

      $$('.calendar__day[data-date]', mount).forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.disabled) return;
          selected = b.dataset.date;
          $$('.calendar__day', mount).forEach(function (o) {
            o.setAttribute('aria-pressed', o === b ? 'true' : 'false');
          });
          onSelect(selected);
        });
      });
    }

    render();
    return {
      setDoctor: function (d) { doctor = d; selected = null; render(); },
      selected: function () { return selected; },
      refresh: render
    };
  };

  /* ======================================================================
     SLOT PICKER
     ====================================================================== */
  HMS.slotPicker = function (mount, doctor, iso, onPick) {
    var slots = appt.slotsFor(doctor, iso);
    if (!slots.length) {
      mount.innerHTML = '<div class="empty-state"><div class="empty-state__icon">' +
        icon('calendar') + '</div><h3 data-i18n="bk.noSlots">No slots on this date</h3>' +
        '<p data-i18n="bk.noSlotsText">This consultant does not hold clinic on the date you selected. ' +
        'Pick another date — dates with available slots show a count.</p></div>';
      HMS.i18n.apply(mount);
      return;
    }

    var groups = { morning: [], afternoon: [], evening: [] };
    slots.forEach(function (s) { groups[s.session].push(s); });

    var icons = { morning: 'sunrise', afternoon: 'activity', evening: 'sunset' };
    var html = '<div class="slot-groups">';
    ['morning', 'afternoon', 'evening'].forEach(function (g) {
      if (!groups[g].length) return;
      var free = groups[g].filter(function (s) { return s.available; }).length;
      html += '<div class="slot-group">' +
        '<p class="slot-group__title">' + icon(icons[g]) +
        '<span data-i18n="bk.' + g + '">' + g + '</span> · ' + free + ' of ' +
        groups[g].length + ' available</p><div class="slots">' +
        groups[g].map(function (s) {
          var why = s.reason === 'past' ? 'already passed'
            : s.reason === 'booked' ? 'booked in this demonstration'
              : s.reason === 'taken' ? 'not available' : 'available';
          return '<button type="button" class="slot" data-time="' + s.time + '" ' +
            'aria-pressed="false" aria-label="' + s.display + ' — ' + why + '"' +
            (s.available ? '' : ' disabled') + '>' + s.display + '</button>';
        }).join('') + '</div></div>';
    });
    html += '</div>';

    var totalFree = slots.filter(function (s) { return s.available; }).length;
    if (!totalFree) {
      html += '<div class="alert alert-warn mt-6">' + icon('alert') +
        '<div><strong>All slots on this date are taken.</strong> Choose another date — the calendar ' +
        'shows how many slots each date has left. You can also call ' +
        '<a href="' + HMS.fmt.telHref(cfg.phone.appointment) + '">' +
        esc(cfg.phone.appointmentLabel) + '</a> to ask about a cancellation.</div></div>';
    }

    mount.innerHTML = html;
    $$('.slot[data-time]', mount).forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.disabled) return;
        $$('.slot', mount).forEach(function (o) {
          o.setAttribute('aria-pressed', o === b ? 'true' : 'false');
        });
        onPick(b.dataset.time);
      });
    });
    HMS.i18n.apply(mount);
  };

  /* ======================================================================
     RETURNING-PATIENT LOOKUP
     A returning patient types their UHID or the mobile number they
     registered with, and the booking form fills itself in. Two sources, both
     local to this prototype: the synthetic hospital record used by the
     patient portal, and earlier bookings made in this browser. In production
     this becomes a call to the hospital's HIS/registration system.
     ====================================================================== */
  HMS.findReturningPatient = function (query) {
    var q = String(query || '').trim();
    if (!q) return null;
    var digits = q.replace(/\D/g, '');
    if (digits.length > 10) digits = digits.slice(-10);       /* strip +91 */
    var isMobile = /^\d{10}$/.test(digits) && !/[a-z]/i.test(q);
    var uhid = q.toUpperCase().replace(/\s+/g, '');
    var sameMobile = function (m) {
      var d = String(m || '').replace(/\D/g, '');
      return d.length >= 10 && d.slice(-10) === digits;
    };

    /* Most recent booking first (create() unshifts). */
    var past = HMS.getAppointments().filter(function (a) {
      return isMobile ? sameMobile(a.mobile) : (a.uhid && a.uhid.toUpperCase() === uhid);
    })[0];

    var pp = HMS.data.portal && HMS.data.portal.patient;
    var inRecord = pp && (isMobile ? sameMobile(pp.mobile) : pp.uhid.toUpperCase() === uhid);

    if (!past && !inRecord) return null;
    var out = { uhid: '', patientName: '', age: '', dob: '', gender: '', mobile: '', email: '' };
    if (inRecord) {
      out.uhid = pp.uhid; out.patientName = pp.name; out.age = String(pp.age || '');
      out.gender = pp.gender; out.mobile = String(pp.mobile).replace(/\D/g, ''); out.email = pp.email || '';
      out.source = 'record';
    }
    if (past) {
      /* A later booking is fresher than the static record for contact details. */
      ['patientName', 'age', 'dob', 'gender', 'mobile', 'email'].forEach(function (k) {
        if (past[k]) out[k] = String(past[k]);
      });
      if (!out.uhid && past.uhid && !/^\d+$/.test(past.uhid)) out.uhid = past.uhid;
      out.source = out.source || 'booking';
    }
    return out;
  };

  /* ======================================================================
     PRINTABLE APPOINTMENT SLIP
     Printing the booking page used to print the whole web page: the dark
     banner, the progress steps, the buttons and two pages of layout, and no
     hospital name or address at all (the header is hidden in print). The
     slip below is a single-page document built for paper. While it is
     mounted, print CSS hides everything else, so Ctrl+P prints it too.
     ====================================================================== */
  HMS.mountPrintSlip = function (a) {
    HMS.clearPrintSlip();
    if (!a) return;
    var doc = HMS.doctorById(a.doctorId);
    var cancelled = a.status === 'cancelled';
    var ad = cfg.address;
    var mark = cfg.logoImage
      ? '<img class="print-slip__mark" src="' + HMS.url(cfg.logoImage) + '" alt="" width="48" height="48">'
      : '<span class="print-slip__mark">' + cfg.logoSvg + '</span>';
    var row = function (k, v) {
      return v ? '<tr><th scope="row">' + esc(k) + '</th><td>' + v + '</td></tr>' : '';
    };
    var el = document.createElement('div');
    el.id = 'print-slip';
    el.className = 'print-slip';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML =
      '<header class="print-slip__head">' + mark +
        '<div><p class="print-slip__name">' + esc(cfg.name) + '</p>' +
        '<p class="print-slip__addr">' + esc(ad.line1) + ', ' + esc(ad.city) + ', ' + esc(ad.district) +
          ', ' + esc(ad.state) + ' ' + esc(ad.pincode) + '<br>' +
          'Appointments ' + esc(cfg.phone.appointmentLabel) + ' · ' + esc(cfg.email.appointments) + '</p></div>' +
      '</header>' +
      (cfg.isDemo ? '<p class="print-slip__demo">DEMONSTRATION PROTOTYPE — this is not a real hospital ' +
        'appointment and has no clinical or legal standing.</p>' : '') +
      '<h1 class="print-slip__title">' + (cancelled ? 'Appointment cancelled' : 'Appointment confirmation') + '</h1>' +
      '<div class="print-slip__ref"><span>Reference number</span><strong>' + esc(a.ref) + '</strong></div>' +
      '<p class="print-slip__when">' + HMS.fmt.dateLong(a.date) + ' at ' + HMS.fmt.time(a.time) + '</p>' +
      '<table class="print-slip__table"><tbody>' +
        row('Patient', esc(a.patientName) + (a.age ? ', ' + esc(a.age) + ' yrs' : '') +
          (a.gender ? ' · ' + esc(a.gender) : '')) +
        row('Patient type', a.ptype === 'existing'
          ? 'Returning patient' + (a.uhid ? ' — UHID ' + esc(a.uhid) : '') : 'New patient') +
        row('Mobile', esc(a.mobile || '')) +
        row('Department', esc(HMS.specName(a.specId))) +
        row('Consultant', esc(a.doctorName || (doc ? doc.name : '')) +
          (doc && doc.qualifications ? '<br><small>' + esc(doc.qualifications) + '</small>' : '')) +
        row('Status', cancelled ? 'Cancelled' : 'Confirmed') +
        (cfg.site.showConsultationFee && a.fee ? row('Consultation fee',
          HMS.fmt.money(a.fee) + ' (indicative, payable at the hospital)') : '') +
        row('Reason for visit', esc(a.reason || '')) +
      '</tbody></table>' +
      (cancelled ? '' :
        '<h2 class="print-slip__h2">Before you come</h2>' +
        '<ul class="print-slip__list">' +
          '<li>Please arrive 15 minutes before your appointment time to complete registration.</li>' +
          '<li>Bring all your current medicines in their original strips — not a written list.</li>' +
          '<li>Bring previous reports and imaging films, in date order.</li>' +
          '<li>Bring a photo ID, and your insurance card if you have cover.</li>' +
          '<li>Show this slip, or quote the reference number, at the registration desk.</li>' +
        '</ul>') +
      '<p class="print-slip__emg"><strong>In an emergency do not wait for this appointment.</strong> ' +
        'Call ' + esc(cfg.phone.emergencyLabel) + ' or come straight to the emergency department, open 24 hours.</p>' +
      '<p class="print-slip__foot">Printed ' + esc(new Date().toLocaleString('en-IN')) + '</p>';
    document.body.appendChild(el);
    document.documentElement.classList.add('has-print-slip');
  };

  HMS.clearPrintSlip = function () {
    var old = document.getElementById('print-slip');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    document.documentElement.classList.remove('has-print-slip');
  };

  /* Print one appointment. `keep` leaves the slip mounted afterwards, which
     the confirmation step wants so Ctrl+P keeps printing the slip. */
  HMS.printAppointment = function (a, keep) {
    HMS.mountPrintSlip(a);
    if (!keep) {
      window.addEventListener('afterprint', function done() {
        window.removeEventListener('afterprint', done);
        HMS.clearPrintSlip();
      });
    }
    window.print();
  };

  /* ======================================================================
     APPOINTMENT CARD (portal, confirmation, admin)
     ====================================================================== */
  HMS.apptCard = function (a, opts) {
    opts = opts || {};
    var doc = HMS.doctorById(a.doctorId);
    var cancelled = a.status === 'cancelled';
    return '<article class="appt-card' + (cancelled ? ' is-cancelled' : '') + '">' +
      '<div class="appt-card__top">' +
        '<div><p class="appt-card__when">' + HMS.fmt.dateLong(a.date) + ' · ' +
          HMS.fmt.time(a.time) + '</p>' +
          '<p class="appt-card__who">' + esc(a.doctorName || (doc ? doc.name : '—')) +
          ' · ' + esc(HMS.specName(a.specId)) + '</p></div>' +
        '<span class="badge ' + (cancelled ? 'badge-danger' : 'badge-success') + '">' +
          (cancelled ? 'Cancelled' : 'Confirmed') + '</span>' +
      '</div>' +
      '<dl class="def-list">' +
        '<div class="def-row"><dt>Reference</dt><dd>' + esc(a.ref) + '</dd></div>' +
        '<div class="def-row"><dt>Patient</dt><dd>' + esc(a.patientName) +
          (a.age ? ', ' + esc(a.age) : '') + (a.gender ? ' · ' + esc(a.gender) : '') + '</dd></div>' +
        '<div class="def-row"><dt>Mobile</dt><dd>' + esc(a.mobile || '—') + '</dd></div>' +
        (a.reason ? '<div class="def-row"><dt>Reason</dt><dd>' + esc(a.reason) + '</dd></div>' : '') +
        (a.history && a.history.length ? '<div class="def-row"><dt>Rescheduled</dt><dd>' +
          a.history.length + ' time' + (a.history.length > 1 ? 's' : '') +
          ' — originally ' + HMS.fmt.date(a.history[0].date, true) + ', ' +
          HMS.fmt.time(a.history[0].time) + '</dd></div>' : '') +
      '</dl>' +
      (opts.actions === false || cancelled ? '' :
        '<div class="cluster">' +
          '<button class="btn btn-outline btn-sm" type="button" data-appt-reschedule="' + esc(a.ref) + '">' +
            icon('calendar') + '<span data-i18n="btn.reschedule">Reschedule</span></button>' +
          '<button class="btn btn-ghost btn-sm" type="button" data-appt-cancel="' + esc(a.ref) + '">' +
            icon('x') + '<span data-i18n="btn.cancel">Cancel</span></button>' +
          (opts.print ? '<button class="btn btn-ghost btn-sm" type="button" data-appt-print="' + esc(a.ref) + '">' +
            icon('printer') + '<span data-i18n="btn.print">Print</span></button>' : '') +
        '</div>') +
      '</article>';
  };

  /* Bind reschedule / cancel buttons anywhere they appear. */
  HMS.bindApptActions = function (root, afterChange) {
    var scope = root || document;

    $$('[data-appt-print]', scope).forEach(function (b) {
      if (b.dataset.bound) return;
      b.dataset.bound = '1';
      b.addEventListener('click', function () {
        var rec = appt.byRef(b.dataset.apptPrint);
        if (rec) HMS.printAppointment(rec);
      });
    });

    $$('[data-appt-cancel]', scope).forEach(function (b) {
      if (b.dataset.bound) return;
      b.dataset.bound = '1';
      b.addEventListener('click', function () {
        var ref = b.dataset.apptCancel;
        HMS.confirm({
          title: 'Cancel this appointment?',
          message: 'Reference ' + ref + ' will be cancelled and its time slot released.',
          note: 'This is a demonstration record held in your browser. No hospital system is contacted.',
          confirmLabel: 'Cancel appointment',
          cancelLabel: 'Keep it',
          danger: true
        }).then(function (yes) {
          if (!yes) return;
          if (appt.cancel(ref)) {
            HMS.toast('Appointment cancelled', 'Reference ' + ref + '. The slot is available again.', 'success');
            if (afterChange) afterChange();
          } else {
            HMS.toast('Could not cancel', 'That appointment was not found or is already cancelled.', 'error');
          }
        });
      });
    });

    $$('[data-appt-reschedule]', scope).forEach(function (b) {
      if (b.dataset.bound) return;
      b.dataset.bound = '1';
      b.addEventListener('click', function () {
        var ref = b.dataset.apptReschedule;
        var rec = appt.byRef(ref);
        if (!rec) { HMS.toast('Not found', 'That appointment no longer exists.', 'error'); return; }
        var doc = HMS.doctorById(rec.doctorId);
        if (!doc) { HMS.toast('Consultant unavailable', 'This consultant is no longer on the panel. Please book a new appointment.', 'error'); return; }

        var m = HMS.modal({
          title: 'Reschedule appointment',
          large: true,
          body:
            '<p class="text-sm muted">Reference <strong>' + esc(ref) + '</strong> with ' +
              esc(doc.name) + ', currently ' + HMS.fmt.dateLong(rec.date) + ' at ' +
              HMS.fmt.time(rec.time) + '.</p>' +
            '<div class="grid grid-2 mt-6" style="align-items:start">' +
              '<div id="resched-cal"></div>' +
              '<div id="resched-slots"><p class="summary-empty">Choose a date to see available times.</p></div>' +
            '</div>',
          footer: '<button class="btn btn-outline" type="button" data-close>Keep current time</button>' +
            '<button class="btn btn-primary" type="button" id="resched-save" disabled>Confirm new time</button>'
        });

        var pickedDate = null, pickedTime = null;
        var slotsMount = $('#resched-slots', m.el);
        var saveBtn = $('#resched-save', m.el);

        HMS.calendar($('#resched-cal', m.el), {
          doctor: doc,
          onSelect: function (iso) {
            pickedDate = iso; pickedTime = null;
            saveBtn.disabled = true;
            HMS.slotPicker(slotsMount, doc, iso, function (t) {
              pickedTime = t;
              saveBtn.disabled = false;
            });
          }
        });

        saveBtn.addEventListener('click', function () {
          if (!pickedDate || !pickedTime) return;
          var updated = appt.reschedule(ref, pickedDate, pickedTime);
          if (updated) {
            HMS.toast('Appointment rescheduled',
              HMS.fmt.dateLong(pickedDate) + ' at ' + HMS.fmt.time(pickedTime), 'success');
            m.close();
            if (afterChange) afterChange();
          } else {
            HMS.toast('That slot was just taken', 'Please choose another time.', 'error');
          }
        });
      });
    });
  };
})();

/* ==========================================================================
   BOOKING PAGE CONTROLLER
   Speciality -> Doctor -> Date -> Slot -> Patient details -> Review -> Confirm
   Deep links supported: ?spec=<id>  ?doctor=<id>  ?pkg=<id>  ?ref=<ref>
   ========================================================================== */
(function () {
  'use strict';
  var HMS = window.HMS;
  var cfg = HMS.cfg;
  var $ = HMS.$, $$ = HMS.$$;
  var icon = HMS.icon, esc = HMS.esc;
  var appt = HMS.appt;

  var STEPS = [
    { key: 'bk.step1', label: 'Speciality' },
    { key: 'bk.step2', label: 'Doctor' },
    { key: 'bk.step3', label: 'Date' },
    { key: 'bk.step4', label: 'Time slot' },
    { key: 'bk.step5', label: 'Your details' },
    { key: 'bk.step6', label: 'Review' },
    { key: 'bk.step7', label: 'Confirmed' }
  ];

  HMS.bookingPage = {
    state: { step: 0, specId: null, doctorId: null, date: null, time: null, patient: {}, record: null },

    init: function () {
      var self = this;
      this.root = $('#booking');
      if (!this.root) return;

      this.stepperEl = $('#booking-stepper');
      this.stageEl = $('#booking-stage');
      this.summaryEl = $('#booking-summary');

      /* Deep links from doctor profiles, speciality pages and packages. */
      var qSpec = HMS.param('spec');
      var qDoc = HMS.param('doctor');
      var qPkg = HMS.param('pkg');

      if (qDoc) {
        var d = HMS.doctorById(qDoc);
        if (d) { this.state.doctorId = d.id; this.state.specId = d.spec; this.state.step = 2; }
      } else if (qSpec && HMS.specById(qSpec)) {
        this.state.specId = qSpec;
        this.state.step = 1;
      }
      if (qPkg) {
        var p = HMS.packageById(qPkg);
        if (p) {
          this.state.package = p.id;
          this.state.specId = this.state.specId || 'general-medicine';
          this.state.step = this.state.step || 1;
        }
      }

      /* Restore an in-progress booking if the user navigated away mid-flow. */
      var draft = HMS.store.get('bookingDraft', null);
      if (draft && !qDoc && !qSpec && draft.step > 0 && draft.step < 5) {
        this.state = Object.assign(this.state, draft);
      }

      document.addEventListener('hms:lang', function () { self.render(); });
      this.render();
    },

    save: function () {
      if (this.state.step > 0 && this.state.step < 6) {
        HMS.store.set('bookingDraft', {
          step: this.state.step, specId: this.state.specId, doctorId: this.state.doctorId,
          date: this.state.date, time: this.state.time, patient: this.state.patient
        });
      } else {
        HMS.store.remove('bookingDraft');
      }
    },

    go: function (n) {
      this.state.step = Math.max(0, Math.min(STEPS.length - 1, n));
      this.save();
      this.render();
      if (this.stageEl) {
        var top = this.root.getBoundingClientRect().top + window.scrollY -
          (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h'), 10) || 120) - 20;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    },

    /* ---------------- stepper ---------------- */
    renderStepper: function () {
      if (!this.stepperEl) return;
      var cur = this.state.step;
      this.stepperEl.innerHTML = STEPS.map(function (s, i) {
        var cls = i < cur ? 'is-done' : i === cur ? 'is-active' : '';
        return '<li class="stepper__item ' + cls + '"' +
          (i === cur ? ' aria-current="step"' : '') + '>' +
          '<span class="stepper__dot">' + (i < cur ? icon('check') : (i + 1)) + '</span>' +
          '<span class="stepper__label" data-i18n="' + s.key + '">' + esc(s.label) + '</span></li>';
      }).join('');
    },

    /* ---------------- summary aside ---------------- */
    renderSummary: function () {
      if (!this.summaryEl) return;
      var s = this.state;
      var spec = s.specId ? HMS.specById(s.specId) : null;
      var doc = s.doctorId ? HMS.doctorById(s.doctorId) : null;
      var rows = [];
      if (spec) rows.push(['Department', HMS.i18n.field(spec, 'name')]);
      if (doc) rows.push(['Consultant', doc.name]);
      if (doc && cfg.site.showConsultationFee) rows.push(['Fee', HMS.fmt.money(doc.fee) + ' (indicative)']);
      if (s.date) rows.push(['Date', HMS.fmt.dateLong(s.date)]);
      if (s.time) rows.push(['Time', HMS.fmt.time(s.time)]);
      if (s.patient && s.patient.patientName) rows.push(['Patient', s.patient.patientName]);

      this.summaryEl.innerHTML =
        '<div class="summary-card__head"><h3 data-i18n="bk.summary">Appointment summary</h3>' +
          '<p>Demonstration booking — nothing is sent anywhere</p></div>' +
        '<div class="summary-card__body">' +
          (rows.length
            ? '<dl class="def-list">' + rows.map(function (r) {
              return '<div class="def-row"><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>';
            }).join('') + '</dl>'
            : '<p class="summary-empty" data-i18n="bk.summaryEmpty">Your selections will appear here as you go.</p>') +
        '</div>' +
        '<div class="summary-card__foot">' +
          '<div class="alert alert-danger text-xs">' + icon('siren') +
            '<div><strong>In an emergency, do not book online.</strong> Call ' +
            '<a href="' + HMS.fmt.telHref(cfg.phone.emergency) + '">' +
            esc(cfg.phone.emergencyLabel) + '</a> or come straight to the emergency department.</div></div>' +
        '</div>';
    },

    /* ---------------- stages ---------------- */
    render: function () {
      HMS.clearPrintSlip();
      this.renderStepper();
      this.renderSummary();
      var fn = [this.stepSpec, this.stepDoctor, this.stepDate, this.stepSlot,
        this.stepDetails, this.stepReview, this.stepConfirmed][this.state.step];
      fn.call(this);
      HMS.i18n.apply(this.root);
      HMS.initReveal(this.stageEl);
    },

    head: function (titleKey, title, sub) {
      return '<div class="booking-step__head"><h2 data-i18n="' + titleKey + '">' + esc(title) + '</h2>' +
        (sub ? '<p>' + sub + '</p>' : '') + '</div>';
    },

    backBtn: function (to) {
      return '<button class="btn btn-ghost" type="button" data-back="' + to + '">' +
        icon('arrowLeft') + '<span data-i18n="btn.back">Back</span></button>';
    },

    bindBack: function () {
      var self = this;
      $$('[data-back]', this.stageEl).forEach(function (b) {
        b.addEventListener('click', function () { self.go(+b.dataset.back); });
      });
    },

    /* STEP 1 — speciality */
    stepSpec: function () {
      var self = this;
      var specs = HMS.getSpecialities();
      this.stageEl.innerHTML =
        this.head('bk.chooseSpec', 'Which department do you need?',
          'Not sure? Choose <strong>General Medicine</strong> — the physician will direct you to the right ' +
          'specialist, which avoids repeating investigations in the wrong department.') +
        '<div class="choice-grid" data-reveal-children>' +
          specs.map(function (s) {
            var n = HMS.doctorsBySpec(s.id).length;
            return '<button class="choice" type="button" data-spec="' + s.id + '" aria-pressed="' +
              (self.state.specId === s.id ? 'true' : 'false') + '">' +
              '<span class="choice__icon">' + icon(s.icon) + '</span>' +
              '<span class="choice__body"><span class="choice__title">' +
              esc(HMS.i18n.field(s, 'name')) + '</span>' +
              '<span class="choice__sub">' + n + ' consultant' + (n === 1 ? '' : 's') + '</span></span></button>';
          }).join('') +
        '</div>';

      $$('[data-spec]', this.stageEl).forEach(function (b) {
        b.addEventListener('click', function () {
          self.state.specId = b.dataset.spec;
          self.state.doctorId = null; self.state.date = null; self.state.time = null;
          self.go(1);
        });
      });
    },

    /* STEP 2 — doctor */
    stepDoctor: function () {
      var self = this;
      var spec = HMS.specById(this.state.specId);
      var docs = HMS.doctorsBySpec(this.state.specId);

      if (!docs.length) {
        this.stageEl.innerHTML =
          this.head('bk.chooseDoc', 'Choose a consultant') +
          '<div class="empty-state"><div class="empty-state__icon">' + icon('userSearch') + '</div>' +
          '<h3>No consultant listed for ' + esc(spec ? spec.name : 'this department') + '</h3>' +
          '<p>This department is staffed through referral or runs as an inpatient service. ' +
          'Please call ' + esc(cfg.phone.appointmentLabel) + ' and the desk will arrange a consultation.</p>' +
          '<div class="cluster" style="justify-content:center">' + this.backBtn(0) +
          '<a class="btn btn-accent" href="' + HMS.fmt.telHref(cfg.phone.appointment) + '">' +
          icon('phone') + ' Call the appointment line</a></div></div>';
        this.bindBack();
        return;
      }

      this.stageEl.innerHTML =
        this.head('bk.chooseDoc', 'Choose a consultant',
          esc(spec ? spec.name : '') + ' — ' + docs.length + ' consultant' + (docs.length === 1 ? '' : 's') +
          '. The next available slot is shown for each.') +
        '<div class="stack" data-reveal-children>' +
          docs.map(function (d) {
            var next = appt.nextAvailable(d);
            return '<button class="doc-pick" type="button" data-doc="' + d.id + '" aria-pressed="' +
              (self.state.doctorId === d.id ? 'true' : 'false') + '">' +
              '<span class="doc-pick__avatar"><img src="' + HMS.url(d.photo) + '" alt="" width="56" height="56"></span>' +
              '<span class="doc-pick__body">' +
                '<span class="doc-pick__name">' + esc(d.name) + '</span>' +
                '<span class="doc-pick__meta">' + esc(d.designation) + ' · ' + d.experience +
                  ' years · ' + esc(d.languages.join(', ')) + '</span>' +
                '<span class="doc-pick__meta">' + (next
                  ? '<strong style="color:var(--c-success)">Next: ' + HMS.fmt.relativeDate(next.date) +
                    ', ' + HMS.fmt.time(next.time) + '</strong>'
                  : '<span class="muted">No slots in the next three weeks</span>') + '</span>' +
              '</span>' +
              (cfg.site.showConsultationFee ? '<span class="doc-pick__fee">' + HMS.fmt.money(d.fee) + '</span>' : '') +
              '</button>';
          }).join('') +
        '</div>' +
        (docs.some(function (d) { return d.note; })
          ? '<div class="demo-note mt-6">' + icon('info') + '<div>' +
            esc(docs.filter(function (d) { return d.note; })[0].note) + '</div></div>' : '') +
        '<div class="form-actions">' + this.backBtn(0) + '</div>';

      $$('[data-doc]', this.stageEl).forEach(function (b) {
        b.addEventListener('click', function () {
          self.state.doctorId = b.dataset.doc;
          self.state.date = null; self.state.time = null;
          self.go(2);
        });
      });
      this.bindBack();
    },

    /* STEP 3 — date */
    stepDate: function () {
      var self = this;
      var doc = HMS.doctorById(this.state.doctorId);
      if (!doc) { this.go(1); return; }

      this.stageEl.innerHTML =
        this.head('bk.chooseDate', 'Choose a date',
          'Consulting with <strong>' + esc(doc.name) + '</strong>. The number on each date is how many ' +
          'slots are still free. Dates with no clinic or no remaining slots cannot be selected.') +
        '<div class="grid grid-2" style="align-items:start">' +
          '<div id="booking-cal"></div>' +
          '<div class="panel panel--sunk">' +
            '<h3 class="card__title">Weekly clinic timings</h3>' +
            '<div class="table-wrap mt-4"><table class="table schedule-table">' +
              '<caption class="sr-only">Weekly consultation schedule for ' + esc(doc.name) + '</caption>' +
              '<thead><tr><th scope="col">Day</th><th scope="col">Sessions</th></tr></thead><tbody>' +
              appt.weeklySchedule(doc).map(function (r) {
                return '<tr><th scope="row">' + esc(r.day) + '</th>' +
                  '<td' + (r.sessions.length ? '' : ' class="off"') + '>' +
                  (r.sessions.length
                    ? r.sessions.map(function (s) { return esc(s.range); }).join('<br>')
                    : 'No clinic') + '</td></tr>';
              }).join('') +
            '</tbody></table></div>' +
            '<p class="text-xs muted mt-4">Timings are demonstration data. Clinic schedules in a live ' +
            'deployment would come from the hospital information system.</p>' +
          '</div>' +
        '</div>' +
        '<div class="form-actions">' + this.backBtn(1) + '</div>';

      HMS.calendar($('#booking-cal', this.stageEl), {
        doctor: doc,
        selected: this.state.date,
        onSelect: function (iso) {
          self.state.date = iso;
          self.state.time = null;
          self.go(3);
        }
      });
      this.bindBack();
    },

    /* STEP 4 — slot */
    stepSlot: function () {
      var self = this;
      var doc = HMS.doctorById(this.state.doctorId);
      if (!doc || !this.state.date) { this.go(2); return; }

      this.stageEl.innerHTML =
        this.head('bk.chooseSlot', 'Choose a time',
          esc(doc.name) + ' · <strong>' + HMS.fmt.dateLong(this.state.date) + '</strong>') +
        '<div id="booking-slots"></div>' +
        '<div class="form-actions">' + this.backBtn(2) +
          '<button class="btn btn-accent" type="button" id="slot-next" disabled>' +
          '<span data-i18n="btn.next">Continue</span>' + icon('arrowRight') + '</button></div>';

      var nextBtn = $('#slot-next', this.stageEl);
      HMS.slotPicker($('#booking-slots', this.stageEl), doc, this.state.date, function (t) {
        self.state.time = t;
        nextBtn.disabled = false;
        self.renderSummary();
      });
      if (this.state.time) nextBtn.disabled = false;
      nextBtn.addEventListener('click', function () { self.go(4); });
      this.bindBack();
    },

    /* STEP 5 — patient details */
    stepDetails: function () {
      var self = this;
      var p = this.state.patient || {};

      this.stageEl.innerHTML =
        this.head('bk.step5', 'Your details',
          'We collect only what is needed to hold the slot. Nothing is sent outside this browser.') +
        '<form id="booking-form" novalidate>' +
          '<fieldset class="fieldset mb-6">' +
            '<legend data-i18n="bk.patientType">Have you visited us before?</legend>' +
            '<div class="radio-tiles">' +
              '<label class="radio-tile"><input type="radio" name="ptype" value="new"' +
                (p.ptype !== 'existing' ? ' checked' : '') + '>' +
                '<span><span class="radio-tile__title" data-i18n="bk.newPatient">I am a new patient</span>' +
                '<span class="radio-tile__desc" data-i18n="bk.newPatientSub">First visit to this hospital</span></span></label>' +
              '<label class="radio-tile"><input type="radio" name="ptype" value="existing"' +
                (p.ptype === 'existing' ? ' checked' : '') + '>' +
                '<span><span class="radio-tile__title" data-i18n="bk.existingPatient">I have visited before</span>' +
                '<span class="radio-tile__desc" data-i18n="bk.existingPatientSub">I have a UHID or a registered mobile number</span></span></label>' +
            '</div>' +
          '</fieldset>' +

          '<div class="field mb-6" id="uhid-field" data-validate="required"' +
            (p.ptype === 'existing' ? '' : ' hidden') + '>' +
            '<label class="field__label" for="f-uhid" data-i18n="bk.uhidOrMobile">Patient ID (UHID) or registered mobile number</label>' +
            '<div class="lookup-row">' +
              '<input class="input" id="f-uhid" name="uhid" type="text" placeholder="AAR-2026-00418" ' +
                'value="' + esc(p.uhid || '') + '" autocomplete="off" aria-describedby="uhid-hint uhid-status">' +
              '<button class="btn btn-outline" type="button" id="uhid-find">' + icon('search') +
                '<span data-i18n="bk.findMe">Find my details</span></button>' +
            '</div>' +
            '<p class="field__hint" id="uhid-hint">The UHID is printed at the top of any previous bill or report. ' +
              'For the demonstration, try <code>' + esc(cfg.portalDemo.uhid) + '</code> or <code>' +
              esc(cfg.portalDemo.mobile) + '</code>.</p>' +
            '<p class="lookup-status" id="uhid-status" role="status" aria-live="polite"></p>' +
            '<p class="field__error" role="alert"></p>' +
          '</div>' +

          '<div class="form-grid">' +
            '<div class="field span-2" data-validate="name">' +
              '<label class="field__label" for="f-name">' +
                '<span data-i18n="bk.patientName">Patient’s full name</span>' +
                '<span class="req" aria-hidden="true">*</span></label>' +
              '<input class="input" id="f-name" name="patientName" type="text" required ' +
                'autocomplete="name" value="' + esc(p.patientName || '') + '">' +
              '<p class="field__error" role="alert"></p>' +
            '</div>' +

            '<div class="field" data-validate="age">' +
              '<label class="field__label" for="f-age"><span data-i18n="bk.age">Age</span>' +
                '<span class="req" aria-hidden="true">*</span></label>' +
              '<input class="input" id="f-age" name="age" type="number" min="0" max="120" required ' +
                'inputmode="numeric" value="' + esc(p.age || '') + '">' +
              '<p class="field__hint">Or give a date of birth below if you prefer.</p>' +
              '<p class="field__error" role="alert"></p>' +
            '</div>' +

            '<div class="field">' +
              '<label class="field__label" for="f-dob" data-i18n="bk.dob">Date of birth</label>' +
              '<input class="input" id="f-dob" name="dob" type="date" value="' + esc(p.dob || '') + '">' +
              '<p class="field__hint" data-i18n="form.optional">Optional</p>' +
            '</div>' +

            '<div class="field" data-validate="required">' +
              '<label class="field__label" for="f-gender"><span data-i18n="bk.gender">Gender</span>' +
                '<span class="req" aria-hidden="true">*</span></label>' +
              '<select class="select" id="f-gender" name="gender" required>' +
                '<option value="">Please choose</option>' +
                ['Female', 'Male', 'Other', 'Prefer not to say'].map(function (g) {
                  return '<option' + (p.gender === g ? ' selected' : '') + '>' + g + '</option>';
                }).join('') +
              '</select><p class="field__error" role="alert"></p>' +
            '</div>' +

            '<div class="field" data-validate="mobile">' +
              '<label class="field__label" for="f-mobile"><span data-i18n="bk.mobile">Mobile number</span>' +
                '<span class="req" aria-hidden="true">*</span></label>' +
              '<input class="input" id="f-mobile" name="mobile" type="tel" required ' +
                'inputmode="numeric" autocomplete="tel" placeholder="98765 43210" ' +
                'value="' + esc(p.mobile || '') + '">' +
              '<p class="field__error" role="alert"></p>' +
            '</div>' +

            '<div class="field span-2" data-validate="email">' +
              '<label class="field__label" for="f-email" data-i18n="bk.email">Email address</label>' +
              '<input class="input" id="f-email" name="email" type="email" autocomplete="email" ' +
                'value="' + esc(p.email || '') + '">' +
              '<p class="field__hint" data-i18n="form.optional">Optional</p>' +
              '<p class="field__error" role="alert"></p>' +
            '</div>' +

            '<div class="field span-2">' +
              '<label class="field__label" for="f-reason" data-i18n="bk.reason">Reason for visit</label>' +
              '<textarea class="textarea" id="f-reason" name="reason" ' +
                'placeholder="For example: chest discomfort on walking for the last two weeks">' +
                esc(p.reason || '') + '</textarea>' +
              '<p class="field__hint" data-i18n="bk.reasonHint">Optional. A line or two helps the consultant prepare.</p>' +
            '</div>' +
          '</div>' +

          '<div class="field mt-6" data-validate="checked">' +
            '<label class="check"><input type="checkbox" id="f-consent" name="consent" required' +
              (p.consent ? ' checked' : '') + '>' +
              '<span data-i18n="bk.consent">I understand this is a demonstration booking and that no ' +
              'real appointment is created.</span></label>' +
            '<p class="field__error" role="alert"></p>' +
          '</div>' +

          '<div class="form-actions">' + this.backBtn(3) +
            '<button class="btn btn-accent" type="submit">' +
            '<span data-i18n="btn.next">Continue</span>' + icon('arrowRight') + '</button></div>' +
        '</form>';

      var form = $('#booking-form', this.stageEl);
      var uhidField = $('#uhid-field', this.stageEl);

      var uhidInput = $('#f-uhid', form);
      var uhidStatus = $('#uhid-status', form);
      var lastLookup = null;

      var fillFrom = function (found) {
        var set = function (id, v) {
          var el = $(id, form);
          if (!el || v === undefined || v === null || v === '') return;
          el.value = v;
          el.classList.add('is-autofilled');
          el.removeAttribute('aria-invalid');
          var f = el.closest('.field');
          if (f) { f.classList.remove('has-error'); var er = $('.field__error', f); if (er) er.textContent = ''; }
        };
        set('#f-name', found.patientName);
        set('#f-age', found.age);
        set('#f-dob', found.dob);
        set('#f-gender', found.gender);
        set('#f-mobile', found.mobile);
        set('#f-email', found.email);
      };

      var lookup = function (quiet) {
        var q = uhidInput.value.trim();
        if (!q) {
          if (!quiet) { uhidStatus.className = 'lookup-status is-error'; uhidStatus.textContent = HMS.i18n.t('bk.lookupEmpty'); }
          return;
        }
        if (q === lastLookup && quiet) return;
        lastLookup = q;
        var found = HMS.findReturningPatient(q);
        if (found) {
          fillFrom(found);
          self.state.foundUhid = found.uhid || '';
          uhidStatus.className = 'lookup-status is-ok';
          uhidStatus.innerHTML = icon('checkCircle') + '<span>' +
            esc(HMS.i18n.t('bk.lookupFound').replace('{name}', found.patientName.split(' ')[0])) + '</span>';
        } else {
          self.state.foundUhid = '';
          uhidStatus.className = 'lookup-status is-error';
          uhidStatus.innerHTML = icon('info') + '<span>' + esc(HMS.i18n.t('bk.lookupNone')) + '</span>';
        }
      };

      $$('input[name="ptype"]', form).forEach(function (r) {
        r.addEventListener('change', function () {
          uhidField.hidden = r.value !== 'existing';
          if (r.value === 'existing' && r.checked) uhidInput.focus();
        });
      });
      $('#uhid-find', form).addEventListener('click', function () { lookup(false); });
      uhidInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') { e.preventDefault(); lookup(false); }
      });
      /* Look up as soon as a complete UHID or 10-digit mobile has been typed or pasted. */
      uhidInput.addEventListener('input', function () {
        var v = uhidInput.value.trim();
        if (/^[A-Z]{3}-\d{4}-\d{5}$/i.test(v) || /^(\+?91)?\d{10}$/.test(v.replace(/[\s-]/g, ''))) lookup(true);
      });
      uhidInput.addEventListener('change', function () { lookup(true); });

      /* Signed in to the patient portal: they are returning by definition. */
      if (!p.patientName && HMS.store.get('portalLoggedIn', false)) {
        $('input[name="ptype"][value="existing"]', form).checked = true;
        uhidField.hidden = false;
        uhidInput.value = cfg.portalDemo.uhid;
        lookup(true);
      }

      HMS.bindLiveValidation(form);

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!HMS.validateForm(form)) {
          HMS.toast('Please check the highlighted fields', null, 'error');
          return;
        }
        var data = {};
        $$('input, select, textarea', form).forEach(function (f) {
          if (!f.name) return;
          if (f.type === 'radio') { if (f.checked) data[f.name] = f.value; }
          else if (f.type === 'checkbox') data[f.name] = f.checked;
          else data[f.name] = f.value.trim();
        });
        if (data.ptype !== 'existing') data.uhid = '';
        else if (/^[\d\s+-]+$/.test(data.uhid || '')) data.uhid = self.state.foundUhid || '';
        self.state.patient = data;
        self.go(5);
      });
      this.bindBack();
    },

    /* STEP 6 — review */
    stepReview: function () {
      var self = this;
      var s = this.state;
      var doc = HMS.doctorById(s.doctorId);
      var spec = HMS.specById(s.specId);
      var p = s.patient;

      /* Guard: the slot may have been taken while the form was open. */
      var stillFree = appt.slotsFor(doc, s.date).some(function (x) {
        return x.time === s.time && x.available;
      });

      this.stageEl.innerHTML =
        this.head('bk.step6', 'Review your appointment',
          'Check these details before confirming. Nothing has been booked yet.') +
        (stillFree ? '' :
          '<div class="alert alert-warn mb-6">' + icon('alert') +
          '<div><strong>This slot is no longer available.</strong> It was taken while you were filling ' +
          'in your details. Please go back and choose another time.</div></div>') +
        '<div class="panel">' +
          '<div class="panel__head"><h3>Appointment</h3>' +
            '<button class="btn btn-ghost btn-sm" type="button" data-back="2">' + icon('edit') +
            ' Change date or time</button></div>' +
          '<dl class="def-list">' +
            '<div class="def-row"><dt>Department</dt><dd>' + esc(spec ? spec.name : '—') + '</dd></div>' +
            '<div class="def-row"><dt>Consultant</dt><dd>' + esc(doc ? doc.name : '—') + '<br>' +
              '<span class="text-xs muted">' + esc(doc ? doc.qualifications : '') + '</span></dd></div>' +
            '<div class="def-row"><dt>Date</dt><dd>' + HMS.fmt.dateLong(s.date) + '</dd></div>' +
            '<div class="def-row"><dt>Time</dt><dd>' + HMS.fmt.time(s.time) + '</dd></div>' +
            (cfg.site.showConsultationFee
              ? '<div class="def-row"><dt>Consultation fee</dt><dd>' + HMS.fmt.money(doc ? doc.fee : 0) +
                  ' <span class="text-xs muted">(indicative — payable at the hospital)</span></dd></div>'
              : '') +
            '<div class="def-row"><dt>Location</dt><dd>' + esc(cfg.address.line1) + ', ' +
              esc(cfg.address.city) + ' ' + esc(cfg.address.pincode) + '</dd></div>' +
          '</dl>' +
        '</div>' +

        '<div class="panel mt-6">' +
          '<div class="panel__head"><h3>Patient</h3>' +
            '<button class="btn btn-ghost btn-sm" type="button" data-back="4">' + icon('edit') +
            ' Change details</button></div>' +
          '<dl class="def-list">' +
            '<div class="def-row"><dt>Name</dt><dd>' + esc(p.patientName) + '</dd></div>' +
            '<div class="def-row"><dt>Age / gender</dt><dd>' + esc(p.age) +
              (p.dob ? ' (born ' + HMS.fmt.date(p.dob, true) + ')' : '') + ' · ' + esc(p.gender) + '</dd></div>' +
            '<div class="def-row"><dt>Mobile</dt><dd>' + esc(p.mobile) + '</dd></div>' +
            (p.email ? '<div class="def-row"><dt>Email</dt><dd>' + esc(p.email) + '</dd></div>' : '') +
            '<div class="def-row"><dt>Patient type</dt><dd>' +
              (p.ptype === 'existing' ? 'Existing patient' + (p.uhid ? ' · ' + esc(p.uhid) : '') : 'New patient') +
              '</dd></div>' +
            (p.reason ? '<div class="def-row"><dt>Reason for visit</dt><dd>' + esc(p.reason) + '</dd></div>' : '') +
          '</dl>' +
        '</div>' +

        '<div class="demo-note mt-6">' + icon('info') +
          '<div><strong>This will create a demonstration record only.</strong> No appointment is made with ' +
          'any hospital, no message is sent, and your details stay in this browser. To book a real ' +
          'appointment at a live deployment you would use this same flow connected to the hospital system.</div></div>' +

        '<div class="alert alert-info mt-6">' + icon('clipboard') +
          '<div><strong data-i18n="pi.bring">What to bring</strong><ul class="mt-2" style="padding-left:1.1rem">' +
          '<li data-i18n="pi.bringMeds">All your current medicines in their original strips — not a written list.</li>' +
          '<li data-i18n="pi.bringReports">Previous reports and imaging films, in date order.</li>' +
          '<li data-i18n="pi.bringId">A photo ID, and your insurance card if you have cover.</li></ul>' +
          '<p class="mt-2" data-i18n="pi.arrive">Please arrive 15 minutes before your appointment time ' +
          'to complete registration.</p></div></div>' +

        '<div class="form-actions">' + this.backBtn(4) +
          '<button class="btn btn-primary btn-lg" type="button" id="confirm-btn"' +
          (stillFree ? '' : ' disabled') + '>' + icon('checkCircle') +
          '<span data-i18n="btn.confirm">Confirm Booking</span></button></div>';

      var btn = $('#confirm-btn', this.stageEl);
      if (btn) {
        btn.addEventListener('click', function () {
          btn.classList.add('is-loading');
          btn.innerHTML = '<span class="spinner"></span> Confirming…';
          HMS.pretendLoad(700).then(function () {
            var rec = appt.create({
              doctorId: doc.id,
              doctorName: doc.name,
              specId: spec.id,
              date: s.date,
              time: s.time,
              patientName: p.patientName,
              age: p.age,
              dob: p.dob,
              gender: p.gender,
              mobile: p.mobile,
              email: p.email,
              reason: p.reason,
              ptype: p.ptype,
              uhid: p.uhid || '',
              fee: doc.fee,
              packageId: s.package || null
            });
            if (!rec) {
              btn.classList.remove('is-loading');
              btn.innerHTML = icon('checkCircle') + ' Confirm Booking';
              HMS.toast('That slot was just taken', 'Please choose another time.', 'error', 7000);
              self.go(3);
              return;
            }
            self.state.record = rec;
            HMS.store.remove('bookingDraft');
            self.go(6);
          });
        });
      }
      this.bindBack();
    },

    /* STEP 7 — confirmation */
    stepConfirmed: function () {
      var self = this;
      var rec = this.state.record;
      if (!rec) { this.go(0); return; }
      var doc = HMS.doctorById(rec.doctorId);

      this.stageEl.innerHTML =
        '<div class="confirm-hero">' +
          '<div class="confirm-hero__tick">' + icon('checkCircle') + '</div>' +
          '<h2 data-i18n="bk.confirmed">Your demonstration booking is confirmed</h2>' +
          '<p class="lead" style="margin-inline:auto">' + esc(rec.patientName) + ' with ' +
            esc(doc ? doc.name : '') + '<br><strong>' + HMS.fmt.dateLong(rec.date) + ' at ' +
            HMS.fmt.time(rec.time) + '</strong></p>' +
          '<div class="ref-box"><span class="ref-box__label" data-i18n="bk.refNo">Reference number</span>' +
            '<span class="ref-box__value">' + esc(rec.ref) + '</span></div>' +
          '<div class="cluster" style="justify-content:center">' +
            '<button class="btn btn-outline" type="button" data-print>' + icon('printer') +
              '<span data-i18n="btn.print">Print</span></button>' +
            '<button class="btn btn-outline" type="button" id="dl-confirm">' + icon('download') +
              '<span data-i18n="btn.download">Download</span></button>' +
            '<a class="btn btn-ghost" href="' + HMS.url('pages/patient-portal.html') + '">' +
              icon('user') + ' See it in the patient portal</a>' +
          '</div>' +
        '</div>' +

        '<div class="demo-note">' + icon('alert') +
          '<div><strong>This is not a real hospital appointment.</strong> The record exists only in this ' +
          'browser so the prototype can demonstrate the full journey, including rescheduling and ' +
          'cancellation. No hospital has been contacted and no message has been sent to ' +
          esc(rec.mobile) + '.</div></div>' +

        '<div class="mt-8">' + HMS.apptCard(rec, { actions: true }) + '</div>' +

        '<div class="panel mt-6">' +
          '<h3 class="card__title">Before you come</h3>' +
          '<ul class="check-list mt-4">' +
            '<li>' + icon('check') + '<span data-i18n="pi.bringMeds">All your current medicines in their original strips — not a written list.</span></li>' +
            '<li>' + icon('check') + '<span data-i18n="pi.bringReports">Previous reports and imaging films, in date order.</span></li>' +
            '<li>' + icon('check') + '<span data-i18n="pi.bringId">A photo ID, and your insurance card if you have cover.</span></li>' +
            '<li>' + icon('check') + '<span data-i18n="pi.arrive">Please arrive 15 minutes before your appointment time to complete registration.</span></li>' +
          '</ul>' +
          '<div class="cluster mt-6">' +
            '<a class="btn btn-outline btn-sm" href="' + esc(cfg.address.directionsUrl) + '" ' +
              'target="_blank" rel="noopener noreferrer">' + icon('directions') + ' Get directions</a>' +
            '<a class="btn btn-ghost btn-sm" href="' + HMS.fmt.telHref(cfg.phone.appointment) + '">' +
              icon('phone') + ' ' + esc(cfg.phone.appointmentLabel) + '</a>' +
          '</div>' +
        '</div>' +

        '<div class="form-actions">' +
          '<button class="btn btn-ghost" type="button" id="book-another">' + icon('plus') +
          ' Book another appointment</button></div>';

      HMS.bindApptActions(this.stageEl, function () {
        var updated = appt.byRef(rec.ref);
        if (updated) { self.state.record = updated; self.render(); }
      });

      $('#book-another', this.stageEl).addEventListener('click', function () {
        self.state = { step: 0, specId: null, doctorId: null, date: null, time: null, patient: {}, record: null };
        HMS.store.remove('bookingDraft');
        self.go(0);
      });

      var dl = $('#dl-confirm', this.stageEl);
      if (dl) dl.addEventListener('click', function () { downloadConfirmation(rec); });

      HMS.mountPrintSlip(rec);
      $$('[data-print]', this.stageEl).forEach(function (b) {
        b.addEventListener('click', function () { HMS.printAppointment(self.state.record || rec, true); });
      });
    }
  };

  /* Download the confirmation as a plain-text file — no library, no backend. */
  function downloadConfirmation(rec) {
    var doc = HMS.doctorById(rec.doctorId);
    var a = cfg.address;
    var lines = [
      cfg.name.toUpperCase(),
      a.line1 + ', ' + a.line2,
      a.city + ', ' + a.district + ', ' + a.state + ' ' + a.pincode,
      'Appointments: ' + cfg.phone.appointmentLabel + '   Emergency: ' + cfg.phone.emergencyLabel,
      '',
      '*** DEMONSTRATION APPOINTMENT CONFIRMATION — NOT A REAL BOOKING ***',
      '',
      'Reference number : ' + rec.ref,
      'Patient          : ' + rec.patientName + ' (' + rec.age + ', ' + rec.gender + ')',
      'Patient type     : ' + (rec.ptype === 'existing' ? 'Existing' + (rec.uhid ? ' — ' + rec.uhid : '') : 'New'),
      'Mobile           : ' + rec.mobile,
      'Department       : ' + HMS.specName(rec.specId),
      'Consultant       : ' + (doc ? doc.name + ' — ' + doc.qualifications : rec.doctorName),
      'Date             : ' + HMS.fmt.dateLong(rec.date),
      'Time             : ' + HMS.fmt.time(rec.time),
      cfg.site.showConsultationFee
        ? 'Consultation fee : ' + HMS.fmt.money(rec.fee) + ' (indicative, payable at the hospital)' : '',
      rec.reason ? 'Reason for visit : ' + rec.reason : '',
      '',
      'BEFORE YOU COME',
      '- Bring all current medicines in their original strips, not a written list.',
      '- Bring previous reports and imaging films, in date order.',
      '- Bring a photo ID and your insurance card if you have cover.',
      '- Arrive 15 minutes early to complete registration.',
      '',
      'IN AN EMERGENCY do not wait for this appointment. Call ' + cfg.phone.emergencyLabel +
        ' or come directly to the emergency department, which is open 24 hours.',
      '',
      'This file was generated by a website prototype. ' + cfg.name + ' is a fictional hospital and',
      'this confirmation has no clinical or legal standing.',
      'Generated ' + new Date().toLocaleString('en-IN')
    ].filter(function (l) { return l !== ''; }).join('\n');

    var blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
    var link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'appointment-' + rec.ref + '.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(function () { URL.revokeObjectURL(link.href); }, 2000);
    HMS.toast('Confirmation downloaded', 'appointment-' + rec.ref + '.txt', 'success');
  }
  HMS.downloadConfirmation = downloadConfirmation;
})();
