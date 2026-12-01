# QA Report

**Generated:** 2026-12-01 12:17:29
**Method:** automated static analysis plus real-browser testing (Chrome via Playwright) over a local
HTTP server. Every result below is the output of an actual check, not an assertion.

## Summary

| | Passed | Failed | Warnings |
|---|---|---|---|
| Static analysis | 10 | 0 | 0 |
| Browser checks | 5 | 0 | 0 |
| End-to-end journeys | 23 | 0 | 0 |
| **Total** | **38** | **0** | **0** |

**No failures.** Every automated check passed.

## 1. Static analysis

Parses every HTML, CSS and JavaScript file in the project.

| Result | Check | Detail |
|---|---|---|
| info | HTML files found | 33 |
| **PASS** | Internal links resolve to a file | every internal href resolves |
| **PASS** | Asset references resolve to a file | every src= resolves |
| **PASS** | No duplicate element IDs in static markup | none found |
| **PASS** | Every <img> has an alt attribute | all images carry alt |
| **PASS** | aria-controls targets exist in static markup | all present |
| **PASS** | Every page has title, description and robots meta | all present |
| **PASS** | No TODO, FIXME or lorem ipsum left in markup | none found |
| **PASS** | All 13 JavaScript files parse | admin.js, appointments.js, components.js, config.js, doctors.js, home.js, main.js, mock-data.js, navigation.js, packages.js, pages.js, patient-portal.js, translations.js |
| **PASS** | All 6 CSS files have balanced braces | animations.css, components.css, design-system.css, global.css, pages.css, responsive.css |
| **PASS** | All generated assets are referenced | every asset is used (63 directly, 6 via a runtime-assembled path) |


## 2. Browser checks

Every page loaded in Chrome at 390&nbsp;px, 768&nbsp;px and 1440&nbsp;px, plus overflow testing at
320, 375, 430, 1024 and 1920&nbsp;px.

| Result | Check | Detail |
|---|---|---|
| **PASS** | No console errors or uncaught exceptions on any page (33 pages x 3 viewports) | clean |
| **PASS** | No duplicate element IDs in the live DOM | none on any page or viewport |
| **PASS** | No horizontal overflow at 390, 768 or 1440px | none |
| **PASS** | Every page renders substantive content | all pages over 400 characters |
| **PASS** | No horizontal overflow at 320, 375, 430, 1024 or 1920px | none |


## 3. End-to-end journeys

Scripted user journeys driven through the real interface, asserting on the resulting DOM and on
localStorage.

| Result | Check | Detail |
|---|---|---|
| **PASS** | Appointment booking, end to end | reference AAR-261201-9QK6 issued; review step shown before confirmation |
| **PASS** | Booking persisted to localStorage | 1 appointment(s) stored |
| **PASS** | Appointment reschedule | history recorded on 1 appointment(s) |
| **PASS** | Duplicate slot booking is prevented | second booking of the same doctor/date/time returned blocked |
| **PASS** | Cancelling an appointment releases its slot | available-slot count increased after cancellation |
| **PASS** | Doctor search, filters and clear | all=27, name search=1, cardiology=2, +female=1, cleared=27 |
| **PASS** | Doctor directory shows a no-results state | empty state rendered |
| **PASS** | Health package comparison | 8 packages, tray opened=True, comparison table rows=25 |
| **PASS** | Patient portal demonstration | dashboard tiles=4, report rows=7, prescriptions=2 |
| **PASS** | Admin create reflects on the public website | dashboard KPIs=8, doctor rows 27 -> 28, found on public directory=1 |
| **PASS** | Editing a schedule changes public slot availability | slots on a future date went from 17 to 0 after clearing sessions |
| **PASS** | Publishing an article reaches the Health Library | article stored=1, visible in library=1 |
| **PASS** | Admin appointment management renders | table or empty state present |
| **PASS** | Reset demo data restores the shipped dataset | 27 doctors after reset, QA-created record removed=True |
| **PASS** | Tamil and English switching, with persistence | headline changed, lang=ta, persisted across navigation=ta, switched back=en |
| **PASS** | Form validation and submission | 5 fields flagged on empty submit, invalid mobile rejected=True, success shown=True, stored=1 |
| **PASS** | Keyboard navigation: skip link and mega menu | skip link focused first=True, menu opens on Enter=True, closes on Escape=True |
| **PASS** | Lightbox opens, closes on Escape and unlocks scroll | opened=True, closed=True, body unlocked=True |
| **PASS** | Mobile drawer, submenu, bottom bar and no stacked sticky elements | bottom bar items=2, drawer opens=True, submenu expands=True, Escape closes=True, emergency button hidden behind bottom bar=True |
| **PASS** | Browser back and forward navigation | profile=Dr. Revathi Nagarajan, back restored 27 cards, forward restored profile=Dr. Revathi Nagarajan |
| **PASS** | Demonstration data persists after a page refresh | appointment AAR-261201-B6GP still present after reload |
| **PASS** | Every header, footer, drawer and bottom-bar link returns 200 | 70 links checked |
| **PASS** | No uncaught exceptions during any journey | clean across all 16 journeys |


## 4. Screenshots

42 screenshots captured at three viewports and visually inspected. Files are in
`docs/screenshots/`.

- **about** — about--desktop-1440.png, about--mobile-390.png, about--tablet-768.png
- **admin** — admin--desktop-1440.png, admin--mobile-390.png, admin--tablet-768.png
- **appointment** — appointment--desktop-1440.png, appointment--mobile-390.png, appointment--tablet-768.png
- **article** — article--desktop-1440.png, article--mobile-390.png, article--tablet-768.png
- **contact** — contact--desktop-1440.png, contact--mobile-390.png, contact--tablet-768.png
- **doctor-profile** — doctor-profile--desktop-1440.png, doctor-profile--mobile-390.png, doctor-profile--tablet-768.png
- **doctors** — doctors--desktop-1440.png, doctors--mobile-390.png, doctors--tablet-768.png
- **emergency** — emergency--desktop-1440.png, emergency--mobile-390.png, emergency--tablet-768.png
- **health-library** — health-library--desktop-1440.png, health-library--mobile-390.png, health-library--tablet-768.png
- **health-packages** — health-packages--desktop-1440.png, health-packages--mobile-390.png, health-packages--tablet-768.png
- **home** — home--desktop-1440.png, home--mobile-390.png, home--tablet-768.png
- **patient-portal** — patient-portal--desktop-1440.png, patient-portal--mobile-390.png, patient-portal--tablet-768.png
- **specialities** — specialities--desktop-1440.png, specialities--mobile-390.png, specialities--tablet-768.png
- **speciality-detail** — speciality-detail--desktop-1440.png, speciality-detail--mobile-390.png, speciality-detail--tablet-768.png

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
