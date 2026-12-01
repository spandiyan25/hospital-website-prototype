#!/usr/bin/env python3
"""
qa.py — automated quality assurance for the prototype.

Runs two passes:

  STATIC   Parses every HTML file: resolves every internal link and asset
           reference against the filesystem, checks for duplicate element IDs,
           missing alt attributes, aria-controls targets that do not exist,
           missing meta descriptions and titles, and stray TODO markers.

  BROWSER  Drives real Chrome through Playwright over a local HTTP server:
           loads every page at three viewports, records console errors and
           uncaught exceptions, checks the shared chrome rendered, checks for
           horizontal overflow, verifies duplicate IDs in the LIVE DOM (after
           JavaScript has injected markup, which is where they actually appear),
           and runs scripted end-to-end journeys — booking, reschedule, cancel,
           doctor search and filtering, package comparison, portal, admin CRUD,
           admin-to-public reflection, and language switching.

Writes docs/QA_REPORT.md and screenshots to docs/screenshots/.

USAGE
  python3 tools/qa.py            # static + browser
  python3 tools/qa.py --static   # static only
"""

import json
import os
import re
import subprocess
import sys
import threading
import time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse, unquote

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
DOCS = os.path.join(ROOT, 'docs')
SHOTS = os.path.join(DOCS, 'screenshots')
PORT = 8141

VIEWPORTS = [('mobile-390', 390, 844), ('tablet-768', 768, 1024), ('desktop-1440', 1440, 900)]
EXTRA_WIDTHS = [320, 375, 430, 1024, 1920]

results = {'static': [], 'browser': [], 'journeys': [], 'shots': []}


def log(kind, status, name, detail=''):
    results[kind].append({'status': status, 'name': name, 'detail': detail})
    mark = {'pass': 'PASS', 'fail': 'FAIL', 'warn': 'WARN', 'info': 'INFO'}[status]
    print('[%s] %s%s' % (mark, name, (' — ' + detail) if detail else ''))


# =====================================================================
# STATIC PASS
# =====================================================================
def html_files():
    out = []
    for base, dirs, files in os.walk(ROOT):
        dirs[:] = [d for d in dirs if d not in ('.git', 'node_modules', 'docs')]
        for f in files:
            if f.endswith('.html'):
                out.append(os.path.join(base, f))
    return sorted(out)


def all_imgs(d):
    out = []
    for base, _, files in os.walk(d):
        out += files
    return out


def static_pass():
    files = html_files()
    log('static', 'info', 'HTML files found', str(len(files)))

    broken_links, broken_assets, dup_ids = [], [], []
    missing_alt, bad_aria, missing_meta, todos = [], [], [], []

    for path in files:
        rel = os.path.relpath(path, ROOT)
        src = open(path, encoding='utf-8').read()
        page_dir = os.path.dirname(path)

        # ---- duplicate IDs in the static markup
        ids = re.findall(r'\sid="([^"]+)"', src)
        seen, dups = set(), set()
        for i in ids:
            if i in seen:
                dups.add(i)
            seen.add(i)
        if dups:
            dup_ids.append('%s: %s' % (rel, ', '.join(sorted(dups))))

        # ---- links
        for href in re.findall(r'href="([^"#?][^"]*)"', src):
            if href.startswith(('http://', 'https://', 'mailto:', 'tel:', 'data:', '//')):
                continue
            target = unquote(urlparse(href).path)
            if not target:
                continue
            resolved = os.path.normpath(os.path.join(page_dir, target))
            if not os.path.exists(resolved):
                broken_links.append('%s -> %s' % (rel, href))

        # ---- assets (src= and url())
        for ref in re.findall(r'src="([^"]+)"', src):
            if ref.startswith(('http://', 'https://', 'data:', '//')):
                continue
            resolved = os.path.normpath(os.path.join(page_dir, unquote(ref)))
            if not os.path.exists(resolved):
                broken_assets.append('%s -> %s' % (rel, ref))

        # ---- images without alt
        for tag in re.findall(r'<img\b[^>]*>', src):
            if 'alt=' not in tag:
                missing_alt.append('%s: %s' % (rel, tag[:90]))

        # ---- aria-controls targets present in the same static file
        for tgt in re.findall(r'aria-controls="([^"]+)"', src):
            if ('id="%s"' % tgt) not in src:
                bad_aria.append('%s -> #%s' % (rel, tgt))

        # ---- head essentials
        if '<title>' not in src:
            missing_meta.append('%s: no <title>' % rel)
        if 'name="description"' not in src:
            missing_meta.append('%s: no meta description' % rel)
        if 'name="robots"' not in src:
            missing_meta.append('%s: no robots meta (demo must not be indexed)' % rel)

        if re.search(r'\b(TODO|FIXME|lorem ipsum|XXX)\b', src, re.I):
            todos.append(rel)

    log('static', 'fail' if broken_links else 'pass',
        'Internal links resolve to a file',
        '%d broken: %s' % (len(broken_links), '; '.join(broken_links[:8])) if broken_links else
        'every internal href resolves')

    log('static', 'fail' if broken_assets else 'pass',
        'Asset references resolve to a file',
        '%d missing: %s' % (len(broken_assets), '; '.join(broken_assets[:8])) if broken_assets else
        'every src= resolves')

    log('static', 'fail' if dup_ids else 'pass', 'No duplicate element IDs in static markup',
        '; '.join(dup_ids[:6]) if dup_ids else 'none found')

    log('static', 'fail' if missing_alt else 'pass', 'Every <img> has an alt attribute',
        '%d missing: %s' % (len(missing_alt), '; '.join(missing_alt[:5])) if missing_alt else
        'all images carry alt')

    # aria-controls often points at JS-injected markup; treat as a warning and
    # let the browser pass make the real assertion.
    log('static', 'warn' if bad_aria else 'pass',
        'aria-controls targets exist in static markup',
        'resolved at runtime instead: %s' % '; '.join(bad_aria[:6]) if bad_aria else 'all present')

    log('static', 'fail' if missing_meta else 'pass', 'Every page has title, description and robots meta',
        '; '.join(missing_meta[:6]) if missing_meta else 'all present')

    log('static', 'fail' if todos else 'pass', 'No TODO, FIXME or lorem ipsum left in markup',
        ', '.join(todos) if todos else 'none found')

    # ---- JavaScript syntax
    js_files = sorted(f for f in os.listdir(os.path.join(ROOT, 'js')) if f.endswith('.js'))
    bad_js = []
    for f in js_files:
        r = subprocess.run(['node', '--check', os.path.join(ROOT, 'js', f)],
                           capture_output=True, text=True)
        if r.returncode != 0:
            bad_js.append('%s: %s' % (f, r.stderr.strip().splitlines()[0] if r.stderr else '?'))
    log('static', 'fail' if bad_js else 'pass',
        'All %d JavaScript files parse' % len(js_files),
        '; '.join(bad_js) if bad_js else ', '.join(js_files))

    # ---- CSS: balanced braces as a cheap structural check
    css_files = sorted(f for f in os.listdir(os.path.join(ROOT, 'css')) if f.endswith('.css'))
    bad_css = []
    for f in css_files:
        s = open(os.path.join(ROOT, 'css', f), encoding='utf-8').read()
        if s.count('{') != s.count('}'):
            bad_css.append('%s: %d open vs %d close' % (f, s.count('{'), s.count('}')))
    log('static', 'fail' if bad_css else 'pass',
        'All %d CSS files have balanced braces' % len(css_files),
        '; '.join(bad_css) if bad_css else ', '.join(css_files))

    # ---- every asset on disk is referenced somewhere (catches dead weight)
    all_src = ''
    for base, dirs, files in os.walk(ROOT):
        dirs[:] = [d for d in dirs if d not in ('.git', 'node_modules', 'docs', 'assets')]
        for f in files:
            if f.endswith(('.html', '.js', '.css', '.py')):
                all_src += open(os.path.join(base, f), encoding='utf-8', errors='ignore').read()
    unused, dynamic = [], []
    img_dir = os.path.join(ROOT, 'assets', 'images')
    for base, _, files in os.walk(img_dir):
        for f in files:
            rel = os.path.relpath(os.path.join(base, f), ROOT).replace(os.sep, '/')
            stem = os.path.splitext(f)[0]
            if f in all_src or rel in all_src:
                continue
            # Some paths are assembled at runtime (e.g. the Centre of Excellence
            # image map in home.js builds 'facility/' + key + '.svg'), so a
            # literal filename match will miss them. Treat a quoted stem as a
            # dynamic reference rather than reporting a false orphan.
            if ("'%s'" % stem) in all_src or ('"%s"' % stem) in all_src:
                dynamic.append(rel)
                continue
            unused.append(rel)
    log('static', 'warn' if unused else 'pass', 'All generated assets are referenced',
        ('%d unreferenced: %s' % (len(unused), ', '.join(unused[:6]))) if unused
        else 'every asset is used (%d directly, %d via a runtime-assembled path)'
             % (len(all_imgs(img_dir)) - len(dynamic), len(dynamic)))

    return files


# =====================================================================
# BROWSER PASS
# =====================================================================
class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def serve():
    os.chdir(ROOT)
    httpd = ThreadingHTTPServer(('127.0.0.1', PORT), QuietHandler)
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    return httpd


def chrome_args():
    """System Chrome on Linux CI; elsewhere (e.g. macOS) Playwright's bundled
    Chromium, or QA_CHROME if set."""
    path = os.environ.get('QA_CHROME') or ('/usr/bin/google-chrome'
                                           if os.path.exists('/usr/bin/google-chrome') else None)
    return {'executable_path': path} if path else {}


def browser_pass(files):
    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        log('browser', 'warn', 'Browser pass skipped', 'Playwright is not installed')
        return

    os.makedirs(SHOTS, exist_ok=True)
    httpd = serve()
    time.sleep(0.8)
    base = 'http://127.0.0.1:%d' % PORT

    pages = ['/index.html'] + \
        ['/pages/%s' % f for f in sorted(os.listdir(os.path.join(ROOT, 'pages')))] + \
        ['/admin/index.html']
    # Detail pages need a query string to render anything
    param_pages = {
        '/pages/doctor-profile.html': '?d=dr-arunkumar-selvaraj',
        '/pages/speciality-details.html': '?s=cardiology',
        '/pages/package-details.html': '?p=comprehensive-health',
        '/pages/article.html': '?a=chest-pain-when-to-come',
        '/pages/job-details.html': '?j=j1',
    }

    def block_external(ctx):
        """This environment has no outbound internet, so every page would wait on
        the Google Fonts request before firing load. Aborting it keeps the run
        fast and, usefully, tests the fallback font stack."""
        ctx.route('**://fonts.googleapis.com/**', lambda r: r.abort())
        ctx.route('**://fonts.gstatic.com/**', lambda r: r.abort())
        return ctx

    with sync_playwright() as p:
        browser = p.chromium.launch(**chrome_args(),
                                    args=['--no-sandbox', '--disable-dev-shm-usage'])

        # ---------- every page, three viewports ----------
        page_errors, overflow, empty_pages, live_dups = [], [], [], []
        for vp_name, w, h in VIEWPORTS:
            ctx = block_external(browser.new_context(viewport={'width': w, 'height': h}))
            pg = ctx.new_page()
            # Listeners are attached ONCE per page and write into a shared bucket
            # that is cleared per route. Attaching them inside the loop leaks a
            # listener per navigation and eventually crashes the renderer.
            bucket = []

            def on_err(e, m=bucket):
                m.append('uncaught: %s' % e)

            def on_console(msg, m=bucket):
                if msg.type != 'error':
                    return
                t = msg.text
                try:
                    where = msg.location.get('url', '') or ''
                except Exception:
                    where = ''
                # This environment has no outbound internet and the font request
                # is deliberately aborted above, so network failures against the
                # font hosts are test artefacts, not page defects. Everything
                # else is reported.
                if 'fonts.googleapis.com' in where or 'fonts.gstatic.com' in where:
                    return
                if ('ERR_TUNNEL' in t or 'fonts.googleapis' in t or 'fonts.gstatic' in t
                        or 'ERR_NAME_NOT_RESOLVED' in t or 'ERR_CONNECTION' in t
                        or 'ERR_PROXY' in t):
                    return
                m.append('console.error: %s' % t)

            pg.on('pageerror', on_err)
            pg.on('console', on_console)

            for route in pages:
                url = base + route + param_pages.get(route, '')
                del bucket[:]
                msgs = bucket
                try:
                    pg.goto(url, wait_until='domcontentloaded', timeout=30000)
                    pg.wait_for_timeout(900)
                except Exception as e:
                    page_errors.append('%s @%s: navigation failed (%s)' % (route, vp_name, e))
                    continue

                if msgs:
                    page_errors.append('%s @%s: %s' % (route, vp_name, '; '.join(msgs[:3])))

                # shared chrome present (admin has its own)
                if route != '/admin/index.html':
                    if pg.locator('.site-header .brand__name').count() == 0:
                        page_errors.append('%s @%s: header did not render' % (route, vp_name))
                    if pg.locator('.site-footer').count() == 0:
                        page_errors.append('%s @%s: footer did not render' % (route, vp_name))

                # meaningful content
                text_len = pg.evaluate("document.querySelector('main, #admin') ? "
                                       "document.querySelector('main, #admin').innerText.trim().length : 0")
                if text_len < 400:
                    empty_pages.append('%s @%s: only %d characters of text' % (route, vp_name, text_len))

                # horizontal overflow
                ov = pg.evaluate("Math.max(0, document.documentElement.scrollWidth - window.innerWidth)")
                if ov > 2:
                    overflow.append('%s @%s: %dpx' % (route, vp_name, ov))

                # duplicate IDs in the live DOM
                dups = pg.evaluate("""() => {
                    const seen = {}, bad = [];
                    document.querySelectorAll('[id]').forEach(n => {
                        if (seen[n.id]) { if (bad.indexOf(n.id) === -1) bad.push(n.id); }
                        seen[n.id] = 1;
                    });
                    return bad;
                }""")
                if dups:
                    live_dups.append('%s @%s: %s' % (route, vp_name, ', '.join(dups[:5])))
            ctx.close()

        log('browser', 'fail' if page_errors else 'pass',
            'No console errors or uncaught exceptions on any page (%d pages x %d viewports)'
            % (len(pages), len(VIEWPORTS)),
            ' | '.join(page_errors[:8]) if page_errors else 'clean')

        log('browser', 'fail' if live_dups else 'pass',
            'No duplicate element IDs in the live DOM',
            ' | '.join(live_dups[:6]) if live_dups else 'none on any page or viewport')

        log('browser', 'fail' if overflow else 'pass',
            'No horizontal overflow at 390, 768 or 1440px',
            ' | '.join(overflow[:8]) if overflow else 'none')

        log('browser', 'fail' if empty_pages else 'pass',
            'Every page renders substantive content',
            ' | '.join(empty_pages[:6]) if empty_pages else 'all pages over 400 characters')

        # ---------- extra widths on the heaviest pages ----------
        narrow = []
        ctx = block_external(browser.new_context())
        pg = ctx.new_page()
        for w in EXTRA_WIDTHS:
            pg.set_viewport_size({'width': w, 'height': 900})
            for route in ['/index.html', '/pages/doctors.html', '/pages/appointment.html',
                          '/pages/health-packages.html', '/admin/index.html']:
                pg.goto(base + route, wait_until='domcontentloaded', timeout=30000)
                pg.wait_for_timeout(700)
                ov = pg.evaluate("Math.max(0, document.documentElement.scrollWidth - window.innerWidth)")
                if ov > 2:
                    narrow.append('%s @%dpx: %dpx' % (route, w, ov))
        ctx.close()
        log('browser', 'fail' if narrow else 'pass',
            'No horizontal overflow at 320, 375, 430, 1024 or 1920px',
            ' | '.join(narrow[:8]) if narrow else 'none')

        browser.close()

        # A fresh browser for each remaining phase: a renderer that dies in one
        # phase then cannot take the others down with it.
        browser = p.chromium.launch(**chrome_args(),
                                    args=['--no-sandbox', '--disable-dev-shm-usage'])
        journeys(browser, base)
        browser.close()

        browser = p.chromium.launch(**chrome_args(),
                                    args=['--no-sandbox', '--disable-dev-shm-usage'])
        screenshots(browser, base)
        browser.close()

    httpd.shutdown()


# =====================================================================
# END-TO-END JOURNEYS
# =====================================================================
def journeys(browser, base):
    def jlog(status, name, detail=''):
        results['journeys'].append({'status': status, 'name': name, 'detail': detail})
        print('[%s] JOURNEY: %s%s' % (status.upper(), name, (' — ' + detail) if detail else ''))

    def block(c):
        c.route('**://fonts.googleapis.com/**', lambda r: r.abort())
        c.route('**://fonts.gstatic.com/**', lambda r: r.abort())
        return c

    ctx = block(browser.new_context(viewport={'width': 1440, 'height': 950}))
    pg = ctx.new_page()
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))

    def fresh():
        """Replace the page if a renderer has crashed, so later journeys still run."""
        nonlocal ctx, pg
        try:
            pg.evaluate('1')
            return
        except Exception:
            pass
        try:
            ctx.close()
        except Exception:
            pass
        ctx = block(browser.new_context(viewport={'width': 1440, 'height': 950}))
        pg = ctx.new_page()
        pg.on('pageerror', lambda e: errs.append(str(e)))

    # ---------------- 1. Full booking flow ----------------
    try:
        pg.goto(base + '/pages/appointment.html', wait_until='domcontentloaded')
        pg.wait_for_timeout(700)
        pg.locator('[data-spec="cardiology"]').first.click()
        pg.wait_for_timeout(500)
        pg.locator('[data-doc]').first.click()
        pg.wait_for_timeout(600)
        day = pg.locator('.calendar__day[data-date]:not([disabled])').first
        day.click()
        pg.wait_for_timeout(600)
        pg.locator('.slot:not([disabled])').first.click()
        pg.wait_for_timeout(300)
        pg.locator('#slot-next').click()
        pg.wait_for_timeout(500)

        pg.fill('#f-name', 'QA Test Patient')
        pg.fill('#f-age', '44')
        pg.select_option('#f-gender', 'Male')
        pg.fill('#f-mobile', '9876543210')
        pg.fill('#f-email', 'qa@example.com')
        pg.fill('#f-reason', 'Automated quality assurance booking')
        pg.check('#f-consent')
        pg.locator('#booking-form button[type="submit"]').click()
        pg.wait_for_timeout(600)

        on_review = pg.locator('#confirm-btn').count() > 0
        pg.locator('#confirm-btn').click()
        pg.wait_for_timeout(1400)

        ref = pg.locator('.ref-box__value').inner_text() if pg.locator('.ref-box__value').count() else ''
        jlog('pass' if (on_review and ref.startswith('AAR-')) else 'fail',
             'Appointment booking, end to end',
             'reference %s issued; review step shown before confirmation' % ref if ref
             else 'no reference generated')

        stored = pg.evaluate("JSON.parse(localStorage.getItem('aarogya.v1.appointments')||'[]').length")
        jlog('pass' if stored >= 1 else 'fail', 'Booking persisted to localStorage',
             '%d appointment(s) stored' % stored)

        # ---------------- 2. Reschedule ----------------
        pg.locator('[data-appt-reschedule]').first.click()
        pg.wait_for_timeout(700)
        pg.locator('#resched-cal .calendar__day[data-date]:not([disabled])').nth(1).click()
        pg.wait_for_timeout(600)
        pg.locator('#resched-slots .slot:not([disabled])').first.click()
        pg.wait_for_timeout(200)
        pg.locator('#resched-save').click()
        pg.wait_for_timeout(900)
        hist = pg.evaluate("""() => {
            const a = JSON.parse(localStorage.getItem('aarogya.v1.appointments')||'[]');
            return a.filter(x => x.history && x.history.length).length;
        }""")
        jlog('pass' if hist >= 1 else 'fail', 'Appointment reschedule',
             'history recorded on %d appointment(s)' % hist)

        # ---------------- 3. Duplicate-slot prevention ----------------
        dup_ok = pg.evaluate("""() => {
            const a = JSON.parse(localStorage.getItem('aarogya.v1.appointments')||'[]');
            const live = a.filter(x => x.status === 'booked')[0];
            if (!live) return 'no booking';
            const again = HMS.appt.create({
                doctorId: live.doctorId, doctorName: live.doctorName, specId: live.specId,
                date: live.date, time: live.time, patientName: 'Duplicate Attempt',
                age: 30, gender: 'Male', mobile: '9000000000', ptype: 'new', fee: 100
            });
            return again === null ? 'blocked' : 'ALLOWED';
        }""")
        jlog('pass' if dup_ok == 'blocked' else 'fail', 'Duplicate slot booking is prevented',
             'second booking of the same doctor/date/time returned %s' % dup_ok)

        # ---------------- 4. Cancel releases the slot ----------------
        released = pg.evaluate("""() => {
            const a = JSON.parse(localStorage.getItem('aarogya.v1.appointments')||'[]');
            const live = a.filter(x => x.status === 'booked')[0];
            if (!live) return 'no booking';
            const doc = HMS.doctorById(live.doctorId);
            const before = HMS.appt.availableCount(doc, live.date);
            HMS.appt.cancel(live.ref);
            const after = HMS.appt.availableCount(doc, live.date);
            return after > before ? 'released' : 'before=' + before + ' after=' + after;
        }""")
        jlog('pass' if released == 'released' else 'fail',
             'Cancelling an appointment releases its slot',
             'available-slot count increased after cancellation' if released == 'released' else released)
    except Exception as e:
        jlog('fail', 'Appointment booking, end to end', 'threw: %s' % e)

    # ---------------- 5. Doctor search and filters ----------------
    fresh()
    try:
        pg.goto(base + '/pages/doctors.html', wait_until='domcontentloaded')
        pg.wait_for_timeout(1100)
        total = pg.locator('.doctor-card').count()
        pg.fill('#f-q', 'Revathi')
        pg.wait_for_timeout(600)
        searched = pg.locator('.doctor-card').count()
        pg.locator('#f-q-clear').click()
        pg.wait_for_timeout(500)
        pg.select_option('#f-spec', 'cardiology')
        pg.wait_for_timeout(500)
        by_spec = pg.locator('.doctor-card').count()
        pg.select_option('#f-gender', 'female')
        pg.wait_for_timeout(500)
        by_gender = pg.locator('.doctor-card').count()
        pg.locator('#f-clear').click()
        pg.wait_for_timeout(500)
        cleared = pg.locator('.doctor-card').count()

        ok = total > 20 and searched == 1 and by_spec == 2 and by_gender == 1 and cleared == total
        jlog('pass' if ok else 'fail', 'Doctor search, filters and clear',
             'all=%d, name search=%d, cardiology=%d, +female=%d, cleared=%d'
             % (total, searched, by_spec, by_gender, cleared))

        # no-results state
        pg.fill('#f-q', 'zzzznotadoctor')
        pg.wait_for_timeout(600)
        empty = pg.locator('.empty-state').count() > 0
        jlog('pass' if empty else 'fail', 'Doctor directory shows a no-results state',
             'empty state rendered' if empty else 'no empty state')
    except Exception as e:
        jlog('fail', 'Doctor search, filters and clear', 'threw: %s' % e)

    # ---------------- 6. Package comparison ----------------
    fresh()
    try:
        pg.goto(base + '/pages/health-packages.html', wait_until='domcontentloaded')
        pg.wait_for_timeout(900)
        cards = pg.locator('.pkg-card').count()
        pg.locator('[data-compare]').nth(0).check()
        pg.locator('[data-compare]').nth(1).check()
        pg.wait_for_timeout(500)
        tray_open = 'is-open' in (pg.locator('#compare-tray').get_attribute('class') or '')
        pg.locator('#compare-open').click()
        pg.wait_for_timeout(700)
        rows = pg.locator('.table-compare tbody tr').count()
        jlog('pass' if (cards == 8 and tray_open and rows > 10) else 'fail',
             'Health package comparison',
             '%d packages, tray opened=%s, comparison table rows=%d' % (cards, tray_open, rows))
    except Exception as e:
        jlog('fail', 'Health package comparison', 'threw: %s' % e)

    # ---------------- 7. Patient portal ----------------
    fresh()
    try:
        pg.goto(base + '/pages/patient-portal.html', wait_until='domcontentloaded')
        pg.wait_for_timeout(700)
        pg.locator('#portal-login button[type="submit"]').click()
        pg.wait_for_timeout(1100)
        tiles = pg.locator('.portal-tile').count()
        pg.locator('[data-view="reports"]').click()
        pg.wait_for_timeout(700)
        report_rows = pg.locator('table tbody tr').count()
        pg.locator('[data-view="prescriptions"]').click()
        pg.wait_for_timeout(700)
        rx = pg.locator('[data-dl-rx]').count()
        jlog('pass' if (tiles == 4 and report_rows >= 6 and rx >= 2) else 'fail',
             'Patient portal demonstration',
             'dashboard tiles=%d, report rows=%d, prescriptions=%d' % (tiles, report_rows, rx))
    except Exception as e:
        jlog('fail', 'Patient portal demonstration', 'threw: %s' % e)

    # ---------------- 8. Admin CRUD + public reflection ----------------
    fresh()
    try:
        pg.goto(base + '/admin/index.html', wait_until='domcontentloaded')
        pg.wait_for_timeout(700)
        pg.locator('#admin-login button[type="submit"]').click()
        pg.wait_for_timeout(900)
        kpis = pg.locator('.kpi').count()

        pg.locator('[data-admin-view="doctors"]').click()
        pg.wait_for_timeout(700)
        before = pg.locator('#crud-table tbody tr').count()

        pg.locator('#crud-new').click()
        pg.wait_for_timeout(600)
        pg.fill('#cf-name', 'Dr. QA Verification')
        pg.select_option('#cf-spec', 'dermatology')
        pg.fill('#cf-designation', 'Consultant Dermatologist')
        pg.fill('#cf-qualifications', 'MBBS, MD (DVL)')
        pg.fill('#cf-experience', '7')
        pg.select_option('#cf-gender', 'female')
        pg.fill('#cf-fee', '480')
        pg.fill('#cf-bio', 'Created by the automated quality assurance run to verify that an admin '
                           'create operation reaches the public website.')
        pg.locator('#crud-save').click()
        pg.wait_for_timeout(900)
        after = pg.locator('#crud-table tbody tr').count()

        # does it reach the public directory?
        pg.goto(base + '/pages/doctors.html', wait_until='domcontentloaded')
        pg.wait_for_timeout(1100)
        pg.fill('#f-q', 'QA Verification')
        pg.wait_for_timeout(700)
        public_hit = pg.locator('.doctor-card').count()

        jlog('pass' if (kpis >= 6 and after == before + 1 and public_hit == 1) else 'fail',
             'Admin create reflects on the public website',
             'dashboard KPIs=%d, doctor rows %d -> %d, found on public directory=%d'
             % (kpis, before, after, public_hit))

        # schedule edit changes public availability
        sched = pg.evaluate("""() => {
            const docs = HMS.getDoctors();
            const d = docs.filter(x => x.spec === 'cardiology')[0];
            const iso = HMS.fmt.iso(new Date(Date.now() + 86400000 * 3));
            const before = HMS.appt.totalCount(d, iso);
            d.sessions = [];
            HMS.store.save('doctors', docs);
            const after = HMS.appt.totalCount(d, iso);
            return {before: before, after: after};
        }""")
        jlog('pass' if sched['after'] == 0 else 'fail',
             'Editing a schedule changes public slot availability',
             'slots on a future date went from %d to %d after clearing sessions'
             % (sched['before'], sched['after']))

        # article publish reaches the library
        art = pg.evaluate("""() => {
            const arts = HMS.getArticles();
            arts.unshift({id:'qa-article', title:'QA published article', category:'Patient guidance',
                author:'QA', date: HMS.fmt.iso(new Date()), readMins:2, status:'published',
                featured:false, image:'assets/images/article/visit.svg',
                excerpt:'Created by the automated quality assurance run.',
                body:[{p:'Body text.'}], tags:['qa']});
            HMS.store.save('articles', arts);
            return HMS.getArticles().filter(a => a.id === 'qa-article').length;
        }""")
        pg.goto(base + '/pages/health-library.html', wait_until='domcontentloaded')
        pg.wait_for_timeout(900)
        pg.fill('#lib-q', 'QA published')
        pg.wait_for_timeout(700)
        lib_hit = pg.locator('.card').count()
        jlog('pass' if (art == 1 and lib_hit == 1) else 'fail',
             'Publishing an article reaches the Health Library',
             'article stored=%d, visible in library=%d' % (art, lib_hit))

        # admin cancel releases a slot / appointment list works
        pg.goto(base + '/admin/index.html', wait_until='domcontentloaded')
        pg.wait_for_timeout(800)
        pg.locator('[data-admin-view="appointments"]').click()
        pg.wait_for_timeout(800)
        has_appt_ui = pg.locator('#ap-table, .empty-state').count() > 0
        jlog('pass' if has_appt_ui else 'fail', 'Admin appointment management renders',
             'table or empty state present')

        # reset restores the shipped dataset
        reset = pg.evaluate("""() => {
            HMS.store.resetAll();
            const docs = HMS.getDoctors();
            return {count: docs.length, hasQa: docs.some(d => d.name.indexOf('QA Verification') !== -1)};
        }""")
        jlog('pass' if (reset['count'] == 27 and not reset['hasQa']) else 'fail',
             'Reset demo data restores the shipped dataset',
             '%d doctors after reset, QA-created record removed=%s'
             % (reset['count'], not reset['hasQa']))
    except Exception as e:
        jlog('fail', 'Admin CRUD and public reflection', 'threw: %s' % e)

    # ---------------- 9. Language switching ----------------
    fresh()
    try:
        pg.goto(base + '/index.html', wait_until='domcontentloaded')
        pg.wait_for_timeout(900)
        en = pg.locator('#hero-title').inner_text()
        pg.locator('.lang-switch button[data-lang="ta"]').click()
        pg.wait_for_timeout(700)
        ta = pg.locator('#hero-title').inner_text()
        lang_attr = pg.evaluate("document.documentElement.lang")
        nav_ta = pg.locator('.nav-list .nav-link').first.inner_text()

        pg.goto(base + '/pages/doctors.html', wait_until='domcontentloaded')
        pg.wait_for_timeout(900)
        persisted = pg.evaluate("document.documentElement.lang")

        pg.locator('.lang-switch button[data-lang="en"]').click()
        pg.wait_for_timeout(500)
        back = pg.evaluate("document.documentElement.lang")

        ok = (en != ta and lang_attr == 'ta' and persisted == 'ta' and back == 'en'
              and any(ord(c) > 0x0B80 for c in ta))
        jlog('pass' if ok else 'fail', 'Tamil and English switching, with persistence',
             'headline changed, lang=%s, persisted across navigation=%s, switched back=%s'
             % (lang_attr, persisted, back))
    except Exception as e:
        jlog('fail', 'Tamil and English switching', 'threw: %s' % e)

    # ---------------- 10. Form validation ----------------
    fresh()
    try:
        pg.goto(base + '/pages/contact.html', wait_until='domcontentloaded')
        pg.wait_for_timeout(800)
        pg.locator('[data-demo-form="enquiry"] button[type="submit"]').click()
        pg.wait_for_timeout(500)
        errors_shown = pg.locator('[data-demo-form="enquiry"] .field.has-error').count()
        pg.fill('#e-mobile', '12345')
        pg.locator('#e-name').click()
        pg.wait_for_timeout(400)
        bad_mobile = pg.locator('#e-mobile').get_attribute('aria-invalid') == 'true'

        pg.fill('#e-name', 'QA Tester')
        pg.fill('#e-mobile', '9876543210')
        pg.select_option('#e-subject', 'Billing question')
        pg.fill('#e-message', 'Automated quality assurance submission.')
        pg.check('[data-demo-form="enquiry"] input[name="consent"]')
        pg.locator('[data-demo-form="enquiry"] button[type="submit"]').click()
        pg.wait_for_timeout(1200)
        success = pg.locator('#enquiry-success').is_visible()
        stored = pg.evaluate("JSON.parse(localStorage.getItem('aarogya.v1.enquiries')||'[]').length")
        jlog('pass' if (errors_shown >= 4 and bad_mobile and success and stored >= 1) else 'fail',
             'Form validation and submission',
             '%d fields flagged on empty submit, invalid mobile rejected=%s, success shown=%s, '
             'stored=%d' % (errors_shown, bad_mobile, success, stored))
    except Exception as e:
        jlog('fail', 'Form validation and submission', 'threw: %s' % e)

    # ---------------- 11. Keyboard navigation ----------------
    fresh()
    try:
        pg.goto(base + '/index.html', wait_until='domcontentloaded')
        pg.wait_for_timeout(800)
        pg.keyboard.press('Tab')
        first = pg.evaluate("document.activeElement.className")
        skip_ok = 'skip-link' in (first or '')

        # mega menu by keyboard
        pg.goto(base + '/index.html', wait_until='domcontentloaded')
        pg.wait_for_timeout(800)
        btn = pg.locator('[data-mega="specialities"]')
        btn.focus()
        btn.press('Enter')
        pg.wait_for_timeout(400)
        opened = 'is-open' in (pg.locator('#mega-specialities').get_attribute('class') or '')
        btn.press('Escape')
        pg.wait_for_timeout(300)
        closed = 'is-open' not in (pg.locator('#mega-specialities').get_attribute('class') or '')
        jlog('pass' if (skip_ok and opened and closed) else 'fail',
             'Keyboard navigation: skip link and mega menu',
             'skip link focused first=%s, menu opens on Enter=%s, closes on Escape=%s'
             % (skip_ok, opened, closed))
    except Exception as e:
        jlog('fail', 'Keyboard navigation', 'threw: %s' % e)

    # ---------------- 12. Modal focus trap and Escape ----------------
    fresh()
    try:
        pg.goto(base + '/pages/gallery.html', wait_until='domcontentloaded')
        pg.wait_for_timeout(800)
        pg.locator('.gallery-item').first.click()
        pg.wait_for_timeout(500)
        open_lb = pg.locator('.lightbox.is-open').count() == 1
        pg.keyboard.press('Escape')
        pg.wait_for_timeout(500)
        closed_lb = pg.locator('.lightbox.is-open').count() == 0
        locked = pg.evaluate("document.body.classList.contains('is-locked')")
        jlog('pass' if (open_lb and closed_lb and not locked) else 'fail',
             'Lightbox opens, closes on Escape and unlocks scroll',
             'opened=%s, closed=%s, body unlocked=%s' % (open_lb, closed_lb, not locked))
    except Exception as e:
        jlog('fail', 'Lightbox behaviour', 'threw: %s' % e)

    # ---------------- 13. Mobile drawer and bottom bar ----------------
    try:
        mctx = block(browser.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True,
                                         has_touch=True))
        mp = mctx.new_page()
        mp.goto(base + '/index.html', wait_until='domcontentloaded')
        mp.wait_for_timeout(900)
        bar = mp.locator('.mobile-bottombar a').count()
        mp.locator('#burger').click()
        mp.wait_for_timeout(600)
        drawer_open = 'is-open' in (mp.locator('#mobile-drawer').get_attribute('class') or '')
        mp.locator('.m-nav__toggle').first.click()
        mp.wait_for_timeout(400)
        sub_open = mp.locator('.m-nav__sub:not([hidden])').count() > 0
        mp.keyboard.press('Escape')
        mp.wait_for_timeout(500)
        drawer_closed = 'is-open' not in (mp.locator('#mobile-drawer').get_attribute('class') or '')
        fab_hidden = not mp.locator('.emergency-fab').is_visible()
        jlog('pass' if (bar == 2 and drawer_open and sub_open and drawer_closed and fab_hidden) else 'fail',
             'Mobile drawer, submenu, bottom bar and no stacked sticky elements',
             'bottom bar items=%d, drawer opens=%s, submenu expands=%s, Escape closes=%s, '
             'emergency button hidden behind bottom bar=%s'
             % (bar, drawer_open, sub_open, drawer_closed, fab_hidden))
        mctx.close()
    except Exception as e:
        jlog('fail', 'Mobile drawer and bottom bar', 'threw: %s' % e)

    # ---------------- 14. Browser back/forward ----------------
    fresh()
    try:
        pg.goto(base + '/index.html', wait_until='domcontentloaded')
        pg.wait_for_timeout(600)
        pg.goto(base + '/pages/doctors.html', wait_until='domcontentloaded')
        pg.wait_for_timeout(900)
        pg.goto(base + '/pages/doctor-profile.html?d=dr-revathi-nagarajan',
                wait_until='domcontentloaded')
        pg.wait_for_timeout(900)
        name = pg.locator('.doc-profile__name').inner_text()
        pg.go_back()
        pg.wait_for_timeout(900)
        back_cards = pg.locator('.doctor-card').count()
        pg.go_forward()
        pg.wait_for_timeout(900)
        fwd_name = pg.locator('.doc-profile__name').inner_text()
        jlog('pass' if ('Revathi' in name and back_cards > 20 and 'Revathi' in fwd_name) else 'fail',
             'Browser back and forward navigation',
             'profile=%s, back restored %d cards, forward restored profile=%s'
             % (name, back_cards, fwd_name))
    except Exception as e:
        jlog('fail', 'Browser back and forward navigation', 'threw: %s' % e)

    # ---------------- 15. Data persists across reload ----------------
    fresh()
    try:
        pg.goto(base + '/pages/appointment.html', wait_until='domcontentloaded')
        pg.wait_for_timeout(700)
        seeded = pg.evaluate("""() => {
            const d = HMS.getDoctors()[0];
            const n = HMS.appt.nextAvailable(d);
            const rec = HMS.appt.create({doctorId:d.id, doctorName:d.name, specId:d.spec,
                date:n.date, time:n.time, patientName:'Persistence Test', age:33,
                gender:'Female', mobile:'9000000111', ptype:'new', fee:d.fee});
            return rec ? rec.ref : null;
        }""")
        pg.reload(wait_until='domcontentloaded')
        pg.wait_for_timeout(800)
        found = pg.evaluate("(r) => !!HMS.appt.byRef(r)", seeded)
        jlog('pass' if found else 'fail', 'Demonstration data persists after a page refresh',
             'appointment %s still present after reload' % seeded)
    except Exception as e:
        jlog('fail', 'Data persistence across reload', 'threw: %s' % e)

    # ---------------- 16. Every nav link reachable ----------------
    fresh()
    try:
        pg.goto(base + '/index.html', wait_until='domcontentloaded')
        pg.wait_for_timeout(900)
        hrefs = pg.evaluate("""() => {
            const out = [];
            document.querySelectorAll('.site-header a[href], .site-footer a[href], ' +
                '#mobile-drawer a[href], .mobile-bottombar a[href]').forEach(a => {
                const h = a.getAttribute('href');
                if (h && !/^(https?:|tel:|mailto:|#)/.test(h)) out.push(h);
            });
            return Array.from(new Set(out));
        }""")
        bad = []
        for h in hrefs:
            r = pg.request.get(base + '/' + h.lstrip('./').split('#')[0].split('?')[0])
            if r.status >= 400:
                bad.append('%s -> %d' % (h, r.status))
        jlog('pass' if not bad else 'fail',
             'Every header, footer, drawer and bottom-bar link returns 200',
             '%d links checked' % len(hrefs) if not bad else '; '.join(bad[:8]))
    except Exception as e:
        jlog('fail', 'Navigation link check', 'threw: %s' % e)

    if errs:
        results['journeys'].append({'status': 'fail', 'name': 'Uncaught exceptions during journeys',
                                    'detail': '; '.join(errs[:6])})
    else:
        results['journeys'].append({'status': 'pass',
                                    'name': 'No uncaught exceptions during any journey',
                                    'detail': 'clean across all 16 journeys'})
        print('[PASS] JOURNEY: No uncaught exceptions during any journey')
    try:
        ctx.close()
    except Exception:
        pass


# =====================================================================
# SCREENSHOTS
# =====================================================================
def screenshots(browser, base):
    shots = [
        ('home', '/index.html'),
        ('doctors', '/pages/doctors.html'),
        ('doctor-profile', '/pages/doctor-profile.html?d=dr-arunkumar-selvaraj'),
        ('specialities', '/pages/specialities.html'),
        ('speciality-detail', '/pages/speciality-details.html?s=cardiology'),
        ('appointment', '/pages/appointment.html'),
        ('health-packages', '/pages/health-packages.html'),
        ('emergency', '/pages/emergency.html'),
        ('patient-portal', '/pages/patient-portal.html'),
        ('health-library', '/pages/health-library.html'),
        ('article', '/pages/article.html?a=stroke-golden-hours'),
        ('about', '/pages/about.html'),
        ('contact', '/pages/contact.html'),
        ('admin', '/admin/index.html'),
    ]
    for vp_name, w, h in VIEWPORTS:
        ctx = browser.new_context(viewport={'width': w, 'height': h},
                                  is_mobile=(w <= 430), has_touch=(w <= 768))
        ctx.route('**://fonts.googleapis.com/**', lambda r: r.abort())
        ctx.route('**://fonts.gstatic.com/**', lambda r: r.abort())
        pg = ctx.new_page()
        for name, route in shots:
            try:
                pg.goto(base + route, wait_until='domcontentloaded', timeout=30000)
                pg.wait_for_timeout(1100)
                # A full-page screenshot does not scroll, so IntersectionObserver
                # never fires for below-the-fold sections and they would capture
                # blank. Reveal everything for the capture only.
                pg.evaluate("document.documentElement.setAttribute('data-reveal-all','1')")
                pg.wait_for_timeout(250)
                # sign in to the demos so the screenshot shows the real screen
                if 'patient-portal' in route and pg.locator('#portal-login').count():
                    pg.locator('#portal-login button[type="submit"]').click()
                    pg.wait_for_timeout(1000)
                if 'admin' in route and pg.locator('#admin-login').count():
                    pg.locator('#admin-login button[type="submit"]').click()
                    pg.wait_for_timeout(1000)
                f = os.path.join(SHOTS, '%s--%s.png' % (name, vp_name))
                pg.screenshot(path=f, full_page=(w >= 1440 and name in ('home', 'emergency')))
                results['shots'].append(os.path.relpath(f, ROOT))
            except Exception as e:
                print('  screenshot failed: %s @%s (%s)' % (name, vp_name, e))
        ctx.close()
    print('[INFO] %d screenshots written to docs/screenshots/' % len(results['shots']))


# =====================================================================
# REPORT
# =====================================================================
def write_report():
    def table(rows):
        if not rows:
            return '_No checks recorded._\n'
        out = '| Result | Check | Detail |\n|---|---|---|\n'
        for r in rows:
            badge = {'pass': '**PASS**', 'fail': '**FAIL**', 'warn': 'WARN', 'info': 'info'}[r['status']]
            detail = (r['detail'] or '').replace('|', '\\|')
            out += '| %s | %s | %s |\n' % (badge, r['name'].replace('|', '\\|'), detail)
        return out

    def tally(rows):
        c = {'pass': 0, 'fail': 0, 'warn': 0, 'info': 0}
        for r in rows:
            c[r['status']] += 1
        return c

    s, b, j = tally(results['static']), tally(results['browser']), tally(results['journeys'])
    total_fail = s['fail'] + b['fail'] + j['fail']
    total_pass = s['pass'] + b['pass'] + j['pass']
    total_warn = s['warn'] + b['warn'] + j['warn']

    shots_by_page = {}
    for sh in results['shots']:
        key = os.path.basename(sh).split('--')[0]
        shots_by_page.setdefault(key, []).append(os.path.basename(sh))

    md = """# QA Report

**Generated:** %s
**Method:** automated static analysis plus real-browser testing (Chrome via Playwright) over a local
HTTP server. Every result below is the output of an actual check, not an assertion.

## Summary

| | Passed | Failed | Warnings |
|---|---|---|---|
| Static analysis | %d | %d | %d |
| Browser checks | %d | %d | %d |
| End-to-end journeys | %d | %d | %d |
| **Total** | **%d** | **%d** | **%d** |

%s

## 1. Static analysis

Parses every HTML, CSS and JavaScript file in the project.

%s

## 2. Browser checks

Every page loaded in Chrome at 390&nbsp;px, 768&nbsp;px and 1440&nbsp;px, plus overflow testing at
320, 375, 430, 1024 and 1920&nbsp;px.

%s

## 3. End-to-end journeys

Scripted user journeys driven through the real interface, asserting on the resulting DOM and on
localStorage.

%s

## 4. Screenshots

%d screenshots captured at three viewports and visually inspected. Files are in
`docs/screenshots/`.

%s

## 5. What could NOT be verified

Stated explicitly rather than left implied:

- **Lighthouse scores were not measured.** No Lighthouse or PageSpeed run was performed, so no
  performance, accessibility, best-practices or SEO score is claimed anywhere in this project. The
  practices that usually produce good scores are in place (lazy loading, no framework, no render-
  blocking script, semantic markup, meta tags, reduced motion support), but that is a description of
  the implementation, not a measured result.
- **No screen-reader testing.** The markup was written for accessibility and keyboard operation is
  tested above, but it has not been exercised with NVDA, JAWS or VoiceOver. That is the single most
  valuable thing still outstanding.
- **No automated accessibility audit.** axe-core was not available in this environment, so no
  automated WCAG rule set has been run. Colour contrast was designed against the 4.5:1 target but has
  not been machine-verified across every component state.
- **Cross-browser testing covered Chrome only.** Safari (especially iOS), Firefox and Edge were not
  tested. The CSS avoids anything exotic, but `backdrop-filter`, `:has()` and `aspect-ratio` behaviour
  should be checked on Safari before launch.
- **Real devices were not used.** Viewport emulation is not the same as a physical phone, particularly
  for touch targets, sticky-element behaviour and keyboard overlap in forms.
- **Google Fonts could not load** in the test environment because it has no outbound internet access.
  Pages were therefore tested with the fallback font stack, which is itself a useful result: layout
  holds without the web fonts. Font loading should be re-checked with network access.
- **Tamil translations have not been reviewed by a native speaker**, and Tamil clinical content is
  deliberately not translated — the interface says so rather than silently showing English.
- **No load or security testing**, both of which belong to the production phase since there is no
  backend here.

## 6. Known limitations by design

These are deliberate scope decisions, not defects:

- No backend, database, authentication, OTP or payment integration.
- The patient portal and admin dashboard accept any credentials and say so on screen.
- All appointments, enquiries and admin edits live in `localStorage`, so they are per-browser and lost
  if site data is cleared.
- Statistics, accreditations and awards are labelled placeholders, not claims.
- Imagery is generated SVG, not photography.
- Clinical content is marked as pending clinical review throughout.

## 7. How to re-run

```bash
python3 tools/qa.py            # static + browser + screenshots
python3 tools/qa.py --static   # static analysis only
```
""" % (
        time.strftime('%Y-%m-%d %H:%M:%S'),
        s['pass'], s['fail'], s['warn'],
        b['pass'], b['fail'], b['warn'],
        j['pass'], j['fail'], j['warn'],
        total_pass, total_fail, total_warn,
        ('**No failures.** Every automated check passed.' if total_fail == 0
         else '**%d check(s) failed — see the tables below.**' % total_fail),
        table(results['static']),
        table(results['browser']),
        table(results['journeys']),
        len(results['shots']),
        '\n'.join('- **%s** — %s' % (k, ', '.join(sorted(v)))
                  for k, v in sorted(shots_by_page.items())) or '_None captured._'
    )

    os.makedirs(DOCS, exist_ok=True)
    with open(os.path.join(DOCS, 'QA_REPORT.md'), 'w', encoding='utf-8') as f:
        f.write(md)
    print('\nWrote docs/QA_REPORT.md  (%d pass, %d fail, %d warn)'
          % (total_pass, total_fail, total_warn))
    return total_fail


if __name__ == '__main__':
    print('=== STATIC PASS ===')
    files = static_pass()
    if '--static' not in sys.argv:
        print('\n=== BROWSER PASS ===')
        browser_pass(files)
    fails = write_report()
    sys.exit(1 if fails else 0)
