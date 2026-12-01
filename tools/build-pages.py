#!/usr/bin/env python3
"""
build-pages.py — writes the HTML shell for every page under pages/.

WHY A GENERATOR
  Every page shares the same <head>, the same script order and the same mount
  points for the header, footer, drawer and mobile bar. Hand-maintaining 30
  copies of that boilerplate is how sites end up with a stale script tag on one
  page and a missing meta description on another. The generator guarantees they
  are identical; only the body content differs.

  The OUTPUT is plain static HTML with no build step at runtime. You can edit
  the generated files directly afterwards — this script is a scaffolding tool,
  not a dependency. Re-running it overwrites the files it owns.

USAGE
  python3 tools/build-pages.py
"""

import os

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
PAGES = os.path.join(ROOT, 'pages')

SCRIPTS_DEFAULT = ['config', 'mock-data', 'components', 'translations', 'navigation',
                   'appointments', 'doctors', 'packages', 'pages', 'main']


def shell(slug, nav_id, title, description, body, scripts=None, extra_head=''):
    scripts = scripts or SCRIPTS_DEFAULT
    script_tags = '\n'.join(
        '<script src="../js/%s.js"></script>' % s for s in scripts)
    html = f"""<!DOCTYPE html>
<html lang="en" data-lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{description}">
<meta name="robots" content="noindex, nofollow, noarchive">
<meta name="theme-color" content="#0B2341">

<meta property="og:type" content="website">
<meta property="og:site_name" content="Aarogya Multispeciality Hospital">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{description}">
<meta property="og:image" content="../assets/images/brand/og-card.svg">
<meta property="og:locale" content="en_IN">
<meta name="twitter:card" content="summary_large_image">

<link rel="icon" type="image/svg+xml" href="../assets/images/brand/favicon.svg">
<link rel="canonical" href="{slug}.html">

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Inter:wght@400;500;600;700&family=Noto+Sans+Tamil:wght@400;500;600;700&display=swap">

<link rel="stylesheet" href="../css/design-system.css">
<link rel="stylesheet" href="../css/global.css">
<link rel="stylesheet" href="../css/components.css">
<link rel="stylesheet" href="../css/pages.css">
<link rel="stylesheet" href="../css/animations.css">
<link rel="stylesheet" href="../css/responsive.css">
{extra_head}</head>

<body data-page="{nav_id}">
<a class="skip-link" href="#main">Skip to main content</a>
<div class="site-header-wrap" id="site-header-wrap"></div>

<main id="main">
{body}
</main>

<div id="footer-mount"></div>
<div id="drawer-mount"></div>
<div id="chrome-extras"></div>

{script_tags}
</body>
</html>
"""
    path = os.path.join(PAGES, slug + '.html')
    os.makedirs(PAGES, exist_ok=True)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(html)
    return 'pages/%s.html' % slug


def hero(eyebrow, h1, lead, crumb_id=None):
    """Standard dark page hero with a breadcrumb slot filled by pages.js."""
    crumbs = '<div id="%s"></div>' % crumb_id if crumb_id else ''
    return f"""  <section class="page-hero">
    <div class="container page-hero__inner">
      <p class="eyebrow">{eyebrow}</p>
      <h1>{h1}</h1>
      <p>{lead}</p>
    </div>
  </section>
  {crumbs}
"""


def built():
    out = []

    # ================================================================
    # DATA-DRIVEN PAGES (thin shells; pages.js / module JS fills them)
    # ================================================================

    out.append(shell(
        'doctors', 'doctors',
        'Find a Doctor — Aarogya Multispeciality Hospital',
        'Search 27 consultants across 21 departments by name, speciality, availability, language and gender. See qualifications, experience and the next available consultation before you book.',
        hero('Find a Doctor',
             'Search by name, speciality, availability or language',
             'Every consultant’s qualifications, experience, languages and next free slot are shown before you book. All filters are optional — the full panel is listed by default.') +
        """  <section class="section">
    <div class="container">

      <div class="filter-bar mb-8">
        <div class="input-wrap">
          <input class="input input-search" id="f-q" type="search"
                 placeholder="Search by doctor name, speciality or area of expertise"
                 data-i18n-attr="placeholder:doc.search" aria-label="Search consultants">
          <button class="input-wrap__clear" type="button" id="f-q-clear" aria-label="Clear search"></button>
        </div>

        <div class="filter-bar__row">
          <div class="field">
            <label class="field__label" for="f-spec" data-i18n="doc.speciality">Speciality</label>
            <select class="select" id="f-spec"></select>
          </div>
          <div class="field">
            <label class="field__label" for="f-avail" data-i18n="doc.availability">Availability</label>
            <select class="select" id="f-avail">
              <option value="" data-i18n="doc.anyDay">Any day</option>
              <option value="today" data-i18n="doc.today">Available today</option>
              <option value="tomorrow" data-i18n="doc.tomorrow">Available tomorrow</option>
              <option value="week" data-i18n="doc.thisWeek">Available this week</option>
            </select>
          </div>
          <div class="field">
            <label class="field__label" for="f-lang" data-i18n="doc.language">Language spoken</label>
            <select class="select" id="f-lang"></select>
          </div>
          <div class="field">
            <label class="field__label" for="f-gender" data-i18n="doc.gender">Doctor’s gender</label>
            <select class="select" id="f-gender">
              <option value="" data-i18n="doc.all">All</option>
              <option value="female" data-i18n="doc.female">Female</option>
              <option value="male" data-i18n="doc.male">Male</option>
            </select>
          </div>
          <div class="field">
            <label class="field__label" for="f-sort" data-i18n="doc.sort">Sort by</label>
            <select class="select" id="f-sort">
              <option value="exp-desc" data-i18n="doc.sortExp">Most experienced first</option>
              <option value="exp-asc" data-i18n="doc.sortExpAsc">Least experienced first</option>
              <option value="name" data-i18n="doc.sortName">Name, A to Z</option>
            </select>
          </div>
        </div>

        <div class="filter-bar__foot">
          <p class="result-count" id="doctor-count" role="status" aria-live="polite"></p>
          <div class="cluster">
            <div class="cluster cluster-sm" id="active-filters"></div>
            <button class="btn btn-ghost btn-sm" type="button" id="f-clear">
              <span data-i18n="btn.clearFilters">Clear filters</span>
            </button>
          </div>
        </div>
      </div>

      <div class="grid grid-3" id="doctor-grid"></div>

      <div class="demo-note mt-10">
        <div><strong>All 27 consultant profiles are fictional demonstration data.</strong> Names,
        qualifications, biographies, experience and schedules were created for this prototype and must
        be replaced with the hospital’s real panel before launch.</div>
      </div>
    </div>
  </section>
"""))

    out.append(shell(
        'doctor-profile', 'doctors',
        'Consultant profile — Aarogya Multispeciality Hospital',
        'Consultant profile: qualifications, experience, areas of expertise, weekly consultation timings and live slot availability.',
        '<div id="profile-crumbs"></div>\n'
        '  <section class="section"><div class="container" id="doctor-profile"></div></section>\n'))

    out.append(shell(
        'specialities', 'specialities',
        'Medical Specialities — 21 departments | Aarogya Multispeciality Hospital',
        'All 21 clinical departments at Aarogya Multispeciality Hospital, Kumarapalayam: cardiology, orthopaedics, neurology, obstetrics and gynaecology, oncology, emergency and trauma care, and more.',
        hero('Medical specialities',
             '21 departments, six Centres of Excellence',
             'Each department page sets out the conditions treated, the services and facilities available, the consultants, how to prepare for a visit, and the questions patients ask most.') +
        """  <section class="section">
    <div class="container">
      <div class="spec-layout">
        <div>
          <div class="input-wrap mb-8">
            <input class="input input-search" id="spec-q" type="search"
                   placeholder="Search departments, conditions or services"
                   aria-label="Search departments">
          </div>
          <p class="result-count mb-6" id="spec-count" role="status" aria-live="polite"></p>
          <div id="coe-band" class="mb-10"></div>
          <div class="spec-az" id="spec-az"></div>
        </div>
        <aside class="sticky-aside">
          <div class="panel">
            <h2 style="font-size:var(--fs-h4)">Not sure which department?</h2>
            <p class="text-sm muted mt-2">Start with General Medicine. The physician works up the
            problem and refers you onward — which is faster and cheaper than guessing.</p>
            <a class="btn btn-accent btn-block mt-4" href="appointment.html?spec=general-medicine">
              Book General Medicine</a>
            <a class="btn btn-outline btn-block mt-2" href="doctors.html">Browse all consultants</a>
          </div>
          <div class="panel panel--sunk mt-4">
            <h2 style="font-size:var(--fs-h4)">In an emergency</h2>
            <p class="text-sm muted mt-2">Do not book online. The emergency department is open 24 hours
            and sees patients by clinical urgency.</p>
            <a class="btn btn-emergency btn-block mt-4" id="spec-emg" href="emergency.html">
              Emergency services</a>
          </div>
        </aside>
      </div>
      <div class="clinical-flag mt-10">
        <span data-i18n="lbl.pendingReview">Pending clinical review</span>
      </div>
      <p class="text-xs muted mt-2">All department content is written for demonstration purposes and
      requires review and sign-off by the hospital’s own clinicians before publication.</p>
    </div>
  </section>
"""))

    out.append(shell(
        'speciality-details', 'specialities',
        'Department — Aarogya Multispeciality Hospital',
        'Department overview: conditions treated, services, facilities, consultants, patient preparation and frequently asked questions.',
        '<div id="spec-hero"></div>\n<div id="spec-crumbs"></div>\n'
        '  <section class="section"><div class="container" id="spec-detail"></div></section>\n'))

    out.append(shell(
        'centres-of-excellence', 'specialities',
        'Centres of Excellence | Aarogya Multispeciality Hospital',
        'Six Centres of Excellence where specialists, equipment and theatre time are concentrated: cardiology, orthopaedics, neurology, obstetrics and gynaecology, oncology, and emergency and trauma care.',
        hero('Centres of Excellence',
             'Six services built in depth rather than breadth',
             'A Centre of Excellence at Aarogya means three things: a named consultant team, dedicated equipment, and protected theatre or procedure time — so a complex case is not competing for resources.') +
        """  <section class="section">
    <div class="container">
      <div id="coe-full"></div>
      <div class="panel panel--sunk mt-10">
        <h2 style="font-size:var(--fs-h3)">What makes a Centre of Excellence different</h2>
        <div class="grid grid-3 mt-6">
          <div><h3 style="font-size:var(--fs-h4)">A standing team</h3>
            <p class="text-sm muted">Not a visiting consultant once a week. A resident team that can be
            assembled at 2 AM, which is when the difficult cases arrive.</p></div>
          <div><h3 style="font-size:var(--fs-h4)">Dedicated equipment</h3>
            <p class="text-sm muted">Equipment that belongs to the service rather than being shared
            across the hospital, so a procedure is never deferred for want of a machine.</p></div>
          <div><h3 style="font-size:var(--fs-h4)">Protected time</h3>
            <p class="text-sm muted">Reserved theatre and procedure slots, so an urgent case is added
            the same day rather than joining a general waiting list.</p></div>
        </div>
      </div>
    </div>
  </section>
"""))

    out.append(shell(
        'health-packages', 'packages',
        'Health Checkup Packages | Aarogya Multispeciality Hospital',
        'Eight preventive health checkup packages with demonstration pricing: basic, comprehensive, executive, cardiac, diabetes, women’s wellness, senior citizen and annual preventive screening. Compare up to three side by side.',
        hero('Health checkup packages',
             'Find it before it finds you',
             'Diabetes, kidney disease, fatty liver and early coronary disease are all common here and all silent until they are advanced. These packages exist to catch them while something can still be done.') +
        """  <section class="section">
    <div class="container">
      <div class="filter-bar mb-8" id="compare">
        <div class="filter-bar__row">
          <div class="field">
            <label class="field__label" for="pkg-q">Search packages or tests</label>
            <div class="input-wrap">
              <input class="input input-search" id="pkg-q" type="search"
                     placeholder="For example: heart, thyroid, women" aria-label="Search packages">
            </div>
          </div>
          <div class="field">
            <label class="field__label" for="pkg-fasting">Fasting</label>
            <select class="select" id="pkg-fasting">
              <option value="">Any</option>
              <option value="yes">Fasting required</option>
              <option value="no">No fasting</option>
            </select>
          </div>
          <div class="field">
            <label class="field__label" for="pkg-sort">Sort by</label>
            <select class="select" id="pkg-sort">
              <option value="price-asc">Price, lowest first</option>
              <option value="price-desc">Price, highest first</option>
              <option value="tests">Most tests included</option>
              <option value="name">Name, A to Z</option>
            </select>
          </div>
        </div>
        <div class="filter-bar__foot">
          <p class="result-count" id="pkg-count" role="status" aria-live="polite"></p>
          <p class="text-xs muted">Tick <strong>Compare</strong> on up to three packages to see them
          side by side.</p>
        </div>
      </div>

      <div class="grid grid-3" id="pkg-grid"></div>

      <div class="panel panel--sunk mt-10">
        <h2 style="font-size:var(--fs-h3)">How a checkup visit runs</h2>
        <div class="grid grid-4 mt-6">
          <div><p class="eyebrow eyebrow--plain">Step 1</p><h3 style="font-size:var(--fs-h4)">Book</h3>
            <p class="text-sm muted">Choose a package and a morning slot. Fasting packages are
            scheduled early so you are not waiting without food.</p></div>
          <div><p class="eyebrow eyebrow--plain">Step 2</p><h3 style="font-size:var(--fs-h4)">Samples</h3>
            <p class="text-sm muted">Blood and urine collection first, then breakfast is provided
            before the remaining tests.</p></div>
          <div><p class="eyebrow eyebrow--plain">Step 3</p><h3 style="font-size:var(--fs-h4)">Tests</h3>
            <p class="text-sm muted">Imaging, ECG and any cardiac or lung function testing, with staff
            guiding you between departments.</p></div>
          <div><p class="eyebrow eyebrow--plain">Step 4</p><h3 style="font-size:var(--fs-h4)">Review</h3>
            <p class="text-sm muted">A physician goes through every result with you — included in the
            package price, not an extra consultation.</p></div>
        </div>
      </div>

      <div class="demo-note mt-8">
        <div><strong>Demonstration prices and contents.</strong> Package pricing, test lists and
        preparation instructions are illustrative and pending clinical review. No claim is made about
        what any package will or will not detect.</div>
      </div>
    </div>
  </section>

  <div class="compare-tray" id="compare-tray" role="region" aria-label="Package comparison"></div>
"""))

    out.append(shell(
        'package-details', 'packages',
        'Health checkup package | Aarogya Multispeciality Hospital',
        'Health checkup package detail: tests included, who it is for, how to prepare, duration and frequently asked questions.',
        '<div id="pkg-crumbs"></div>\n'
        '  <section class="section"><div class="container" id="pkg-detail"></div></section>\n'
        '  <div class="compare-tray" id="compare-tray" role="region" aria-label="Package comparison"></div>\n'))

    out.append(shell(
        'appointment', 'packages',
        'Book an Appointment | Aarogya Multispeciality Hospital',
        'Book an outpatient appointment: choose a department, consultant, date and time slot, enter patient details and confirm. Demonstration booking — no real appointment is created.',
        """  <section class="page-hero">
    <div class="container page-hero__inner">
      <p class="eyebrow" data-i18n="bk.title">Book an appointment</p>
      <h1>Choose a department, a consultant and a time</h1>
      <p>Six steps, and you can change anything before confirming. In an emergency do not use this
      form — call the emergency number or come straight to the emergency department.</p>
    </div>
  </section>

  <section class="section" id="booking">
    <div class="container">
      <div class="demo-note mb-8">
        <div><strong>This is a demonstration booking flow.</strong> It behaves like the real thing —
        real slot availability, duplicate-slot prevention, rescheduling and cancellation — but nothing
        is sent anywhere. No hospital is contacted, no message is sent, and your details stay in this
        browser.</div>
      </div>

      <ol class="stepper" id="booking-stepper"></ol>

      <div class="booking-layout">
        <div id="booking-stage"></div>
        <aside class="summary-card" id="booking-summary" aria-label="Appointment summary"></aside>
      </div>
    </div>
  </section>
""",
        scripts=['config', 'mock-data', 'components', 'translations', 'navigation',
                 'appointments', 'doctors', 'packages', 'pages', 'main']))

    out.append(shell(
        'health-library', 'library',
        'Health Library | Aarogya Multispeciality Hospital',
        'Health articles written by our clinicians: chest pain warning signs, diabetes complication screening, stroke recognition, antenatal care, kidney stones, knee pain, dengue and inhaler technique.',
        hero('Health library',
             'The questions patients actually ask',
             'Written by our consultants in answer to what comes up in the consulting room — not search-engine filler. Every clinical article is marked as pending clinical review in this prototype.') +
        """  <section class="section">
    <div class="container">
      <div class="filter-bar mb-8">
        <div class="input-wrap">
          <input class="input input-search" id="lib-q" type="search"
                 placeholder="Search articles, symptoms or conditions" aria-label="Search articles">
        </div>
        <div class="cluster" id="lib-cats"></div>
        <div class="filter-bar__foot">
          <p class="result-count" id="lib-count" role="status" aria-live="polite"></p>
          <button class="btn btn-ghost btn-sm" type="button" id="lib-clear">
            <span data-i18n="btn.clearFilters">Clear filters</span></button>
        </div>
      </div>
      <div class="grid grid-3" id="lib-grid"></div>
    </div>
  </section>
"""))

    out.append(shell(
        'article', 'library',
        'Health article | Aarogya Multispeciality Hospital',
        'Health article from the Aarogya Multispeciality Hospital health library, written by our consultants. Demonstration content, pending clinical review.',
        '<div id="article-crumbs"></div>\n'
        '  <section class="section"><div class="container" id="article"></div></section>\n'))

    out.append(shell(
        'news', 'about',
        'Hospital News | Aarogya Multispeciality Hospital',
        'Service updates, infrastructure additions and quality initiatives at Aarogya Multispeciality Hospital, Kumarapalayam.',
        hero('Hospital news',
             'Service updates and additions',
             'What has changed at the hospital — new services, extended hours, equipment and quality initiatives.') +
        '  <section class="section"><div class="container"><div class="stack" id="news-list"></div></div></section>\n'))

    out.append(shell(
        'events', 'about',
        'Events and Medical Camps | Aarogya Multispeciality Hospital',
        'Free screening camps, awareness sessions, CPR training and antenatal classes at Aarogya Multispeciality Hospital, Kumarapalayam.',
        hero('Events and medical camps',
             'Screening camps, training and patient education',
             'Most of these are free and open to anyone. Camps are conducted in Tamil; bring any previous reports you have.') +
        '  <section class="section"><div class="container"><div class="grid grid-2" id="events-list"></div></div></section>\n'))

    out.append(shell(
        'careers', 'about',
        'Careers | Aarogya Multispeciality Hospital',
        'Current vacancies at Aarogya Multispeciality Hospital, Kumarapalayam: nursing, emergency medicine, radiography, physiotherapy and administration.',
        hero('Careers',
             'Work where the difficult cases arrive first',
             'A district hospital on a highway corridor sees a breadth of clinical work that a larger city unit often does not. These are the roles currently open.') +
        """  <section class="section">
    <div class="container">
      <div class="admin-toolbar">
        <div class="input-wrap">
          <input class="input input-search" id="job-q" type="search"
                 placeholder="Search roles or departments" aria-label="Search vacancies">
        </div>
        <select class="select" id="job-dept" style="max-width:230px" aria-label="Filter by department">
          <option value="">All departments</option>
        </select>
      </div>
      <p class="result-count mb-6" id="job-count" role="status" aria-live="polite"></p>
      <div class="stack" id="job-list"></div>

      <div class="panel panel--sunk mt-10">
        <h2 style="font-size:var(--fs-h3)">How to apply</h2>
        <p class="text-sm muted mt-2">Apply through the form on a role’s page, or email your
        curriculum vitae with the role in the subject line. Shortlisted candidates are called for an
        interview and, for clinical roles, a practical assessment.</p>
        <div class="cluster mt-6">
          <a class="btn btn-outline" id="careers-mail" href="#">Email the recruitment desk</a>
        </div>
      </div>
    </div>
  </section>
"""))

    out.append(shell(
        'job-details', 'about',
        'Vacancy | Aarogya Multispeciality Hospital',
        'Vacancy detail: responsibilities, requirements and application form.',
        '<div id="job-crumbs"></div>\n'
        '  <section class="section"><div class="container" id="job-detail"></div></section>\n'))

    out.append(shell(
        'gallery', 'about',
        'Hospital Gallery | Aarogya Multispeciality Hospital',
        'Gallery of hospital facilities: operation theatres, intensive care, patient rooms, laboratory, emergency department, radiology, dialysis and reception.',
        hero('Hospital gallery',
             'Inside the hospital',
             'Operation theatres, intensive care, patient rooms, diagnostics and patient areas. Select any image to view it larger.') +
        """  <section class="section">
    <div class="container">
      <div class="demo-note mb-8">
        <div><strong>These are generated placeholder illustrations, not photographs.</strong> They were
        created for this prototype so that nothing is a broken link or a borrowed photograph from
        another hospital’s website. Replace them with the hospital’s own photography at the same
        paths — see <code>tools/generate-placeholder-assets.py</code> for the sizes.</div>
      </div>
      <div class="gallery-grid" id="gallery-grid" data-gallery></div>
    </div>
  </section>
"""))

    out.append(shell(
        'facilities', 'facilities',
        'Infrastructure and Facilities | Aarogya Multispeciality Hospital',
        'Hospital infrastructure: seven modular operation theatres, 48 critical care beds, diagnostic laboratory, 24-hour radiology, dialysis unit, pharmacy and patient rooms.',
        hero('Infrastructure and facilities',
             'What the services are actually built on',
             'A department is only as good as the theatre, the intensive care bed and the laboratory behind it. This is what is on site.') +
        """  <section class="section">
    <div class="container">
      <div class="grid grid-2" id="fac-list" data-reveal-children></div>

      <div class="panel panel--sunk mt-10">
        <h2 style="font-size:var(--fs-h3)">Room categories and tariffs</h2>
        <p class="text-sm muted mt-2">Room tariffs are displayed at the admission desk before you choose
        a category, because the category you choose affects both your bill and your insurance cover —
        most policies cap room rent as a percentage of the sum insured.</p>
        <div class="table-wrap mt-6">
          <table class="table">
            <caption class="sr-only">Room categories (demonstration)</caption>
            <thead><tr><th scope="col">Category</th><th scope="col">Occupancy</th>
              <th scope="col">Attendant</th><th scope="col">Included</th></tr></thead>
            <tbody>
              <tr><th scope="row">Suite</th><td>Single</td><td>Two, with a sofa bed</td>
                <td>Private washroom, television, refrigerator, attendant meals</td></tr>
              <tr><th scope="row">Single room</th><td>Single</td><td>One, attendant bed</td>
                <td>Private washroom, television</td></tr>
              <tr><th scope="row">Twin sharing</th><td>Two</td><td>One, chair</td>
                <td>Shared washroom, curtain partition</td></tr>
              <tr><th scope="row">General ward</th><td>Six to eight</td><td>Daytime only</td>
                <td>Partitioned bays, shared washroom</td></tr>
            </tbody>
          </table>
        </div>
        <p class="text-xs muted mt-4">Every category has piped oxygen and suction at the bedside and a
        nurse call system. Demonstration content — actual categories and tariffs to be confirmed.</p>
      </div>
    </div>
  </section>
"""))

    out.append(shell(
        'contact', 'contact',
        'Contact Us | Aarogya Multispeciality Hospital',
        'Contact Aarogya Multispeciality Hospital, Kumarapalayam: emergency and appointment numbers, address, directions, outpatient and visiting hours, enquiry and feedback forms.',
        hero('Contact us',
             'How to reach us, and who to ask',
             'Emergency and appointment lines are answered around the clock. Written enquiries are acknowledged within two working days.') +
        """  <section class="section">
    <div class="container">
      <div class="contact-layout">
        <div>
          <div class="stack" id="contact-tiles"></div>
          <div class="map-embed mt-6">
            <img src="../assets/images/brand/map.svg"
                 alt="Schematic placeholder map showing the hospital location in Kumarapalayam, Tamil Nadu"
                 width="1200" height="820">
            <div class="map-embed__overlay" id="map-overlay"></div>
          </div>
          <div class="panel panel--sunk mt-6">
            <h2 style="font-size:var(--fs-h4)">Getting here</h2>
            <ul class="check-list mt-4" id="getting-here"></ul>
          </div>
        </div>

        <div>
          <div class="panel" id="enquiry">
            <h2 style="font-size:var(--fs-h3)">Send an enquiry</h2>
            <p class="text-sm muted mt-2">For appointments, estimates, insurance questions or anything
            else. This is a demonstration form — nothing is emailed anywhere.</p>

            <div class="alert alert-success mt-6" id="enquiry-success" hidden>
              <div><strong data-i18n="form.sent">Thank you — your message has been recorded</strong>
              <p class="text-xs mt-2" data-i18n="form.sentText">This is a demonstration form. Nothing was
              sent to the hospital.</p>
              <p class="text-xs mt-2">It is visible in the admin dashboard under Contact enquiries, which
              shows how the hospital would triage written enquiries.</p></div>
            </div>

            <form class="mt-6" data-demo-form="enquiry" data-success-target="enquiry-success" novalidate>
              <div class="form-grid">
                <div class="field span-2" data-validate="name">
                  <label class="field__label" for="e-name">
                    <span data-i18n="form.yourName">Your name</span>
                    <span class="req" aria-hidden="true">*</span></label>
                  <input class="input" id="e-name" name="name" type="text" required autocomplete="name">
                  <p class="field__error" role="alert"></p>
                </div>
                <div class="field" data-validate="mobile">
                  <label class="field__label" for="e-mobile">
                    <span data-i18n="form.yourMobile">Mobile number</span>
                    <span class="req" aria-hidden="true">*</span></label>
                  <input class="input" id="e-mobile" name="mobile" type="tel" required
                         inputmode="numeric" autocomplete="tel">
                  <p class="field__error" role="alert"></p>
                </div>
                <div class="field" data-validate="email">
                  <label class="field__label" for="e-email" data-i18n="form.yourEmail">Email address</label>
                  <input class="input" id="e-email" name="email" type="email" autocomplete="email">
                  <p class="field__hint" data-i18n="form.optional">Optional</p>
                  <p class="field__error" role="alert"></p>
                </div>
                <div class="field span-2" data-validate="required">
                  <label class="field__label" for="e-subject">
                    <span data-i18n="form.subject">Subject</span>
                    <span class="req" aria-hidden="true">*</span></label>
                  <select class="select" id="e-subject" name="subject" required>
                    <option value="">Please choose</option>
                    <option>Appointment or consultation</option>
                    <option>Treatment cost estimate</option>
                    <option>Insurance or cashless treatment</option>
                    <option>Reports and records</option>
                    <option>Billing question</option>
                    <option>Feedback or complaint</option>
                    <option>Careers</option>
                    <option>Something else</option>
                  </select>
                  <p class="field__error" role="alert"></p>
                </div>
                <div class="field span-2" data-validate="required">
                  <label class="field__label" for="e-message">
                    <span data-i18n="form.message">Message</span>
                    <span class="req" aria-hidden="true">*</span></label>
                  <textarea class="textarea" id="e-message" name="message" required></textarea>
                  <p class="field__error" role="alert"></p>
                </div>
              </div>
              <div class="field mt-5" data-validate="checked">
                <label class="check"><input type="checkbox" name="consent" required>
                  <span>I understand this is a demonstration form and that no message is sent to any
                  hospital.</span></label>
                <p class="field__error" role="alert"></p>
              </div>
              <div class="form-actions">
                <button class="btn btn-accent" type="submit">
                  <span data-i18n="btn.submit">Submit</span></button>
              </div>
            </form>
          </div>

          <div class="panel mt-6" id="feedback">
            <h2 style="font-size:var(--fs-h3)">Patient feedback</h2>
            <p class="text-sm muted mt-2">Read by the medical director’s office. Complaints are
            acknowledged within 48 hours and answered in writing.</p>

            <div class="alert alert-success mt-6" id="feedback-success" hidden>
              <div><strong>Thank you for the feedback</strong>
              <p class="text-xs mt-2">Recorded in this browser only, and visible in the admin dashboard
              under Patient feedback.</p></div>
            </div>

            <form class="mt-6" data-demo-form="feedback" data-success-target="feedback-success" novalidate>
              <div class="form-grid">
                <div class="field" data-validate="name">
                  <label class="field__label" for="fb-name">Your name
                    <span class="req" aria-hidden="true">*</span></label>
                  <input class="input" id="fb-name" name="name" type="text" required>
                  <p class="field__error" role="alert"></p>
                </div>
                <div class="field" data-validate="mobile">
                  <label class="field__label" for="fb-mobile">Mobile number
                    <span class="req" aria-hidden="true">*</span></label>
                  <input class="input" id="fb-mobile" name="mobile" type="tel" required inputmode="numeric">
                  <p class="field__error" role="alert"></p>
                </div>
                <div class="field span-2" data-validate="required">
                  <label class="field__label" for="fb-dept">Which department or service?
                    <span class="req" aria-hidden="true">*</span></label>
                  <select class="select" id="fb-dept" name="department" required></select>
                  <p class="field__error" role="alert"></p>
                </div>
                <div class="field span-2" data-validate="required">
                  <label class="field__label" for="fb-rating">How was your experience?
                    <span class="req" aria-hidden="true">*</span></label>
                  <select class="select" id="fb-rating" name="rating" required>
                    <option value="">Please choose</option>
                    <option>Very good</option><option>Good</option><option>Acceptable</option>
                    <option>Poor</option><option>Very poor</option>
                  </select>
                  <p class="field__error" role="alert"></p>
                </div>
                <div class="field span-2" data-validate="required">
                  <label class="field__label" for="fb-message">Your feedback
                    <span class="req" aria-hidden="true">*</span></label>
                  <textarea class="textarea" id="fb-message" name="message" required></textarea>
                  <p class="field__error" role="alert"></p>
                </div>
              </div>
              <div class="form-actions">
                <button class="btn btn-outline" type="submit">Send feedback</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
"""))

    out.append(shell(
        'patient-portal', 'services',
        'Patient Portal (demonstration) | Aarogya Multispeciality Hospital',
        'Frontend-only patient portal demonstration: appointments, laboratory reports, prescriptions, invoices and profile, using synthetic records.',
        """  <section class="page-hero">
    <div class="container page-hero__inner">
      <p class="eyebrow">Patient portal</p>
      <h1>Appointments, reports, prescriptions and bills</h1>
      <p>A demonstration of how a patient portal built on top of the hospital’s future management
      system would work. Synthetic records only — no authentication, no real medical data.</p>
    </div>
  </section>

  <section class="section"><div class="container" id="portal"></div></section>
""",
        scripts=['config', 'mock-data', 'components', 'translations', 'navigation',
                 'appointments', 'doctors', 'packages', 'patient-portal', 'pages', 'main']))

    return out


if __name__ == '__main__':
    made = built()
    print('Wrote %d pages:' % len(made))
    for p in made:
        print('  ', p)
