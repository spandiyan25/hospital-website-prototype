# Aarogya Multispeciality Hospital — Interactive Website Prototype

A complete, fully interactive hospital website prototype built in **HTML5, CSS3 and vanilla
JavaScript**. No framework, no build step, no backend.

> ### This is a demonstration prototype
> **Aarogya Multispeciality Hospital is a fictional hospital** invented to present this design.
> Every doctor, department write-up, statistic, price, testimonial, accreditation, phone number and
> email address is illustrative. Clinical content is marked *pending clinical review* throughout and
> must be reviewed by the hospital's own clinicians before any launch. The phone numbers are
> deliberately non-routable so no live service can be reached by accident, and they are not India's
> real emergency numbers. Appointment booking, the patient portal and the admin dashboard are
> simulations held in `localStorage`; nothing is transmitted anywhere.

---

## Run it

No build, no install, no dependencies. Any static server will do:

```bash
cd hospital-website-prototype

python3 -m http.server 8000        # then open http://localhost:8000
# or
npx serve .
# or
php -S localhost:8000
```

Then open **http://localhost:8000**.

Opening `index.html` directly from the filesystem mostly works, but some browsers restrict
`localStorage` on `file://`, which breaks the booking, portal and admin demonstrations. Use a server.

### The three things to show a client first

| | URL | What it proves |
|---|---|---|
| 1 | `/pages/appointment.html` | The booking journey works end to end: real slot availability, a review step, a reference number, printable confirmation, reschedule and cancel |
| 2 | `/pages/doctors.html` | Doctor discovery with live search, five filters, result counts and a no-results state |
| 3 | `/admin/index.html` | The hospital can run the site themselves — add a doctor, then find them in the public directory |

**Demonstration sign-ins** (any value is accepted; both screens say so):

- Patient portal — UHID `AAR-2026-00418`, password `demo1234`
- Admin dashboard — user `admin`, password `demo1234`

In the admin sidebar, **Reset demo data** restores everything to the shipped state — worth running
before a client presentation. **Seed example appointments** (under Hospital configuration) fills the
dashboard and portal so they are not empty.

---

## What is in here

### 33 pages, all fully built

**Hospital information** — Home, About, Vision and mission, Leadership and management,
Infrastructure and facilities, Quality and patient safety, Awards and accreditations, Hospital
gallery, Contact us

**Medical specialities** — All specialities (21 departments, A–Z with search), individual department
pages, Centres of Excellence

**Doctors and appointments** — Find a Doctor (live filters), individual consultant profiles with
availability calendars, the six-step booking flow

**Patient services** — 12 service sections, Insurance and cashless treatment, Emergency and trauma
care, Patient portal demonstration

**Health packages** — 8 packages, comparison, individual package pages

**Health library** — 9 clinical articles with category filtering, individual article pages, Hospital
news, Events and medical camps

**Careers** — Vacancy listing, individual vacancy pages with application forms

**Policies** — Privacy policy, Terms and conditions, Medical disclaimer, Accessibility, Sitemap

**Administration** — a 15-section dashboard demonstration

### Interactive workflows that actually work

- **Appointment booking** — Speciality → Doctor → Date → Slot → Patient details → Review → Confirm,
  with a 20-minute slot engine, per-date remaining-slot counts, past-date and past-slot blocking,
  duplicate-slot prevention, a new/existing patient fork, inline validation, a unique reference
  number, print and text download, reschedule and cancel.
- **Doctor discovery** — live name search plus speciality, availability, language and gender filters,
  sorting, removable filter chips, result counts and an explicit no-results state.
- **Health packages** — search, sort, fasting filter, and side-by-side comparison of up to three
  packages built from the union of their test lists.
- **Patient portal** — dashboard, appointments (reschedule and cancel), reports, prescriptions,
  invoices and profile, with client-side file downloads.
- **Admin dashboard** — create, edit, duplicate, delete, search, filter and CSV export across
  doctors, schedules, departments, packages, articles, news, events, gallery, testimonials and
  careers, plus appointment management, enquiry and feedback inboxes, homepage banner editing and
  hospital configuration. Changes appear on the public site immediately.
- **Tamil and English** — switchable, with the preference persisted across pages and Tamil-compatible
  typography. Tamil clinical content is deliberately *not* machine-translated; the interface says so.
- **Accessibility controls** — three text sizes and a high-contrast mode, both persisted.

---

## Project structure

```text
hospital-website-prototype/
├── index.html                  Homepage
├── pages/                      30 internal pages
├── admin/index.html            Admin dashboard demonstration
├── assets/
│   ├── images/                 69 generated SVG placeholders
│   │   ├── hero/ facility/ doctors/ article/ brand/
│   ├── icons/                  (icons are inline SVG in js/components.js)
│   └── fonts/                  (fonts load from Google Fonts; see note below)
├── css/
│   ├── design-system.css       Tokens: colour, type, space, radius, shadow, motion
│   ├── global.css              Reset, base elements, layout primitives, utilities
│   ├── components.css          Buttons, header, menus, cards, forms, calendar, modals…
│   ├── pages.css               Section-specific layouts
│   ├── animations.css          Keyframes, scroll reveal, reduced-motion suppression
│   └── responsive.css          Breakpoint overrides, 320px → 1920px
├── js/
│   ├── config.js               ** ALL hospital branding — the one file to edit **
│   ├── mock-data.js            Demonstration dataset
│   ├── components.js           HMS namespace: store, icons, modals, toasts, widgets
│   ├── translations.js         English/Tamil dictionary and i18n runtime
│   ├── navigation.js           Header, mega menus, drawer, footer, bottom bar
│   ├── appointments.js         Slot engine, calendar, booking flow
│   ├── doctors.js              Directory, filters, profiles
│   ├── packages.js             Packages, comparison, detail
│   ├── pages.js                Per-page controllers
│   ├── home.js                 Homepage composition
│   ├── patient-portal.js       Portal demonstration
│   ├── admin.js                Admin dashboard
│   └── main.js                 Bootstrap
├── tools/
│   ├── generate-placeholder-assets.py   Regenerates every SVG asset
│   ├── build-pages.py                   Scaffolds the data-driven page shells
│   ├── build-pages-content.py           Scaffolds the content pages
│   ├── build-pages-legal.py             Scaffolds the policy pages
│   └── qa.py                            Automated static + browser QA
├── docs/
│   ├── REFERENCE_ANALYSIS.md   What was learned from 8 reference hospital sites
│   ├── DESIGN_SYSTEM.md        The design system, and the reasoning behind it
│   ├── FEATURE_CHECKLIST.md    Every brief requirement, with its status
│   ├── QA_REPORT.md            Actual test results, and what could not be verified
│   ├── PROJECT_STATE.md        Living project state — read this before changes
│   └── screenshots/            Captured at 390, 768 and 1440px
├── CLAUDE.md                   Persistent instructions for future AI-assisted work
└── README.md
```

### Two notes on the structure

**`js/pages.js` and `js/home.js` are additions** to the structure in the brief. The alternative was an
inline `<script>` block on every page, which is harder to maintain and impossible to cache.

**`tools/` holds scaffolding scripts, not a build step.** The site is plain static HTML and runs with
no build process whatsoever. The generators produce the page shells so that 33 pages cannot drift
apart in their `<head>`, meta tags or script order. You can edit the generated HTML directly
afterwards — but note that re-running a generator overwrites the files it owns.

---

## Rebranding it

Everything a client can rebrand is in **`js/config.js`**. One file:

```js
window.HOSPITAL_CONFIG = {
  name: 'Aarogya Multispeciality Hospital',
  shortName: 'Aarogya',
  tagline: 'Advanced care, close to home',
  logoSvg: '<svg …>',            // or set logoImage to a file path
  phone:   { emergency, ambulance, appointment, reception, whatsapp },
  email:   { general, appointments, careers, feedback, grievance },
  address: { line1, line2, city, district, state, pincode, landmark, mapsUrl, lat, lng },
  hours:   { emergency, opd, opdSunday, pharmacy, lab, visiting, visitingIcu },
  social:  { facebook, instagram, youtube, linkedin, x },
  colors:  { '--brand-primary', '--brand-accent', '--brand-gold' },
  stats:   [ … ],                // each with verified: true|false
  …
};
```

The colours are written onto `:root` at runtime, so changing three hex values rebrands every
component. No other file hard-codes a hospital name, phone number or address — and the admin
dashboard's *Hospital configuration* screen demonstrates editing these values from a UI.

### Replacing the placeholder imagery

All 69 images are generated SVG in the brand palette — chosen so nothing is a broken hot-link, a
licensing problem, or a photograph borrowed from another hospital's site. Keep the paths and aspect
ratios and drop real photography in:

| Folder | Size | Used for |
|---|---|---|
| `assets/images/hero/` | 1920 × 1080 | Homepage hero backdrops |
| `assets/images/facility/` | 1200 × 800 | Facilities, gallery, Centres of Excellence |
| `assets/images/doctors/` | 480 × 560 | Consultant and leadership portraits |
| `assets/images/article/` | 800 × 500 | Health library articles |

Then update the extensions in `js/mock-data.js` and `js/config.js`. No CSS or HTML changes needed.
`python3 tools/generate-placeholder-assets.py` regenerates the placeholders at any time.

---

## Running the QA suite

```bash
python3 tools/qa.py            # static analysis + real-browser tests + screenshots
python3 tools/qa.py --static   # static analysis only (no browser needed)
```

The browser pass needs Playwright and a Chrome binary. It loads every page at three viewports,
records console errors, checks for duplicate IDs in the live DOM and horizontal overflow at eight
widths, and drives 16 scripted end-to-end journeys. Results — including what could **not** be
verified — are written to `docs/QA_REPORT.md`.

---

## Deliberate scope boundaries

Not oversights — decisions, and each is stated in the interface where a user would otherwise assume
otherwise:

- **No backend, database or API.** Everything is client-side.
- **No authentication.** The portal and admin sign-ins accept any value and say so on screen. This
  must never be presented to a client as production-grade access control.
- **No payment gateway and no OTP**, both ruled out by the brief.
- **No real appointments.** Bookings are `localStorage` records, per-browser, lost if site data is
  cleared.
- **No verified statistics, accreditations or awards.** Those slots are visibly marked as
  placeholders rather than filled with invented figures.
- **No clinical sign-off.** Every clinical statement is marked pending review.

---

## Technology

HTML5 · CSS3 (custom properties, grid, container-free fluid type) · Vanilla JavaScript (ES5-compatible
syntax, no transpilation) · `localStorage` · inline SVG icons · Google Fonts (Plus Jakarta Sans, Inter,
Noto Sans Tamil).

No React, Vue, Angular, jQuery, Bootstrap, Tailwind, Node backend, database or paid API — as specified.

**One external dependency to be aware of:** fonts load from Google Fonts, which means visitors'
browsers contact Google. For a production healthcare site, self-host the fonts in
`assets/fonts/` — it removes a third-party request, improves privacy and speeds up first paint.

---

## Current status

**Prototype — awaiting review.** Development stops here, as instructed. Full-stack development,
database implementation, real integrations and deployment begin only on explicit approval.

See **`docs/PROJECT_STATE.md`** for completed work, known limitations, open questions and next steps,
and **`docs/FEATURE_CHECKLIST.md`** for every requirement in the brief with its status.
