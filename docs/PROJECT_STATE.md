# Project State

**Read this file, and `CLAUDE.md`, before making any change.**

| | |
|---|---|
| **Project** | Aarogya Multispeciality Hospital — interactive website prototype |
| **Phase** | Prototype complete, awaiting client review |
| **Last updated** | 2026-12-01 |
| **Status** | All automated checks passing (38 pass, 0 fail, 0 warn) |
| **Next milestone** | Client review. **Production development has not started and must not start** until the client says: *"Prototype approved. Proceed with full development."* |

---

## 1. Objectives

Win a hospital website development contract by demonstrating, in a working prototype, that:

1. The hospital can have a digital presence comparable to a leading private hospital group.
2. The patient journeys that matter — finding a doctor, booking, understanding costs, reaching
   emergency care — work end to end rather than being pictures of themselves.
3. Hospital management can run the site themselves after handover.
4. The work is credible: nothing invented is presented as verified.

Setting: a fictional 220-bed multispeciality hospital in Kumarapalayam, Namakkal District, Tamil Nadu.

---

## 2. Approved requirements

The brief, in full, as reflected in `docs/FEATURE_CHECKLIST.md`. Technical constraints held
throughout: HTML5, CSS3 and vanilla JavaScript; no framework, backend, database, paid API, payment
gateway or OTP; no build step; runs from a plain static server.

---

## 3. Design decisions, and why

| Decision | Reasoning |
|---|---|
| **Teal moved `#087F8C` → `#0E7C86`** | The brief's teal sat at roughly 4.3:1 on white, under the 4.5:1 AA threshold, and it is the link and action colour used constantly at small sizes |
| **Gold accent added (`#C8A560`)** | Navy and teal alone read institutional and cold. A champagne accent at very low frequency is what moves the register from competent to premium |
| **Fixed hero headline, pausable backdrop only** | Four of the reference sites rotate banners with no stable message. The patient should always see the same proposition |
| **Six quick actions, not nine** | Apollo uses four, Medanta nine. Six maps to real patient intent and keeps a clean grid at every breakpoint |
| **All filters optional in the doctor directory** | Manipal requires city, hospital, department and consultation type before showing anything — a wall in front of search for a single-site hospital |
| **Remaining-slot count on every calendar date** | The single best idea found in the research (Manipal). Reproduced as a concept, not as code |
| **Review step before confirmation** | The clearest moment in any booking flow observed |
| **One DOM, CSS-adapted** | Medanta, Mayo and Apollo all ship duplicated desktop/mobile markup — double payload, duplicate IDs, confusing screen-reader output |
| **Generated SVG imagery, not stock photography** | No broken hot-links, no licensing exposure, nothing borrowed from a reference hospital, and a placeholder that looks like a placeholder cannot be mistaken for this hospital's actual theatre |
| **Floating emergency button hidden on mobile** | Avoids stacked sticky elements over the bottom bar. The emergency number stays in the utility bar at the top of every mobile page |
| **Mobile bottom bar = two booking actions (Call, WhatsApp)** | Client feedback, round 1. Both lead to an appointment: Call dials the appointment desk; WhatsApp opens a chat with a booking request pre-written from the page the patient is on |
| **Consultation fees not shown publicly** | Client feedback, round 1. Fees stay in the admin dashboard; `site.showConsultationFee` in `config.js` restores them everywhere |
| **Header menu measures itself** | Tamil labels run ~30% wider than English. `fitNav()` collapses to the drawer whenever the menu would touch the CTA, at any width, language or text size |
| **Tamil interface translated, Tamil clinical content deliberately not** | A mistranslated clinical instruction is a patient-safety issue. The interface explains this rather than silently showing English under a Tamil toggle |
| **Unverified figures carry a visible `demo` badge** | A plausible invented statistic on a hospital site is misrepresentation, not a placeholder |
| **Single pinned header CTA** | Two CTAs plus nine nav items could not fit a 1280px container without shrinking type to an unreadable size. Find a Doctor remains in the nav, quick actions, mega menu and mobile bar |
| **Page scaffolding generators in `tools/`** | 33 pages cannot drift apart in `<head>`, meta tags or script order. Output is plain static HTML; there is no runtime build step |

---

## 4. Completed

### Pages — 33
Home · About · Vision and mission · Leadership · Facilities · Quality and patient safety · Awards ·
Gallery · Contact · Specialities · Speciality detail (21 departments) · Centres of Excellence ·
Find a Doctor · Doctor profile · Patient services · Insurance · Emergency · Health packages ·
Package detail · Appointment booking · Health library · Article · News · Events · Careers ·
Job detail · Patient portal · Privacy policy · Terms · Medical disclaimer · Accessibility ·
Sitemap · Admin dashboard

### Workflows
Appointment booking end to end · reschedule · cancel · duplicate-slot prevention · doctor search and
five filters · package comparison · patient portal (6 sections) · admin dashboard (15 sections with
full CRUD) · admin-to-public reflection · Tamil/English switching with persistence · text-size and
contrast controls.

### Data
21 departments (each with overview, conditions, services, facilities, consultants, preparation, FAQs
and related links) · 27 consultant profiles · 8 health packages · 9 health articles · 5 news items ·
4 events · 5 vacancies · 14 facilities · 8 testimonials · 4 leadership profiles · insurance and TPA
placeholders · synthetic portal records.

### Assets
69 generated SVGs (~300 KB total): 3 hero, 21 facility and Centre-of-Excellence, 32 portraits,
9 article, map, OG card, favicon.

---

## 5. Data architecture

```
js/config.js      -> all hospital branding. The one file a client edits.
js/mock-data.js   -> the shipped demonstration dataset (seed only).
         |
         v  first read seeds localStorage
HMS.store (localStorage, prefix "aarogya.v1.")
         |
         +-- doctors, specialities, packages, articles, news, events, jobs,
         |   facilities, testimonials      <- admin dashboard writes here
         +-- appointments                  <- booking flow writes here
         +-- enquiries, feedback, applications  <- public forms write here
         +-- banner, configOverride        <- admin dashboard writes here
         +-- lang, textsize, contrast, noticeDismissed, bookingDraft
         |
         v  every public page reads through HMS.getDoctors() etc.
Public website
```

This shared store is what makes an admin change appear on the public site. Writing through
`HMS.store.save()` fires an `hms:store` event, and open pages re-render in response.

---

## 6. Current limitations — by design

Each is stated in the interface where a visitor might otherwise assume otherwise:

- No backend, database or API.
- **No authentication.** The portal and admin sign-ins accept any value and say so on screen. Never
  present this as production-grade access control.
- No payment gateway, no OTP, no file upload — all ruled out by the brief.
- Appointments are `localStorage` records: per-browser, lost if site data is cleared, not shared
  between devices.
- Statistics, accreditations and awards are visible placeholders.
- Imagery is generated SVG, not photography.
- No clinical sign-off on any content.
- The map is a schematic illustration, not an embedded live map.
- Google Fonts is the only external request. Self-hosting is recommended for a healthcare site.

---

## 7. Known issues

**None open.** Every defect found during QA was fixed and re-verified.

### Fixed during QA (recorded rather than quietly dropped)

| # | Defect | Cause | Fix |
|---|---|---|---|
| 1 | `Maximum call stack size exceeded` on the booking page, at every viewport | `i18n.apply()` dispatched `hms:lang`; the booking page listened for it and re-rendered, which called `apply()` again | Only `i18n.set()` dispatches the event now. `apply()` is idempotent |
| 2 | 19px horizontal overflow on every page at 390px | The mobile drawer is `position: fixed` and translated off-screen; an off-screen fixed element still grows `documentElement.scrollWidth` | The drawer lives inside a fixed, viewport-sized, `overflow: hidden` root that clips it |
| 3 | Header overflowed the container at 1280–1680px | Nine nav items plus brand plus two CTAs exceeded a 1280px container | Secondary CTA removed, nav type and padding reduced, collapse breakpoint raised from 1120px to 1299px |
| 4 | Utility bar overflowed between 861 and 1100px | Its items are `white-space: nowrap` and cannot shrink | Items are now shed progressively at 1100px and 980px, emergency last |
| 5 | 263px overflow at 1440px from the mega menus | Panels were centred on their own `<li>`; a 960px panel on a right-hand item extended past the viewport | Panels are positioned against the header container instead |
| 6 | Gallery lightbox never opened | `main.js` runs the shared initialisers before page controllers inject markup, and the wrapper-level "already bound" flag then blocked the real buttons | Binding moved to each button, with the item list read at click time |
| 7 | 108px overflow on the doctor profile at 390px | A `1fr` grid track resolves to `minmax(auto, 1fr)`, so a `min-width` table stretched the track | `min-width: 0` on grid and flex children; single-column tracks use `minmax(0, 1fr)` |
| 8 | Overflow at 320px on three pages | Long email addresses inside `white-space: nowrap` buttons | Buttons wrap below 430px; `overflow-wrap` on long-token elements |
| 9 | 33px overflow on the doctor profile at 320px | `aspect-ratio: 1/1` plus `min-height: 42px` forced calendar cells to 42px wide; seven plus gaps exceeded the column | Height-only cell sizing below 375px |
| 10 | Page titles read "… Hospital \| … Hospital" | The title suffix was appended whenever no `\|` was present | Appended only when the hospital name is absent |
| 11 | Every statistic rendered as `0` without JavaScript, and in full-page screenshots | Count-up markup started at `0` | The final value is in the markup; the animation starts from zero only when it will actually run |
| 12 | Scroll-reveal sections invisible without JavaScript | `[data-reveal] { opacity: 0 }` applied unconditionally | Scoped to `html.js`, which `components.js` sets. Also revealed for print |
| 13 | Bold text on dark grounds at roughly 1.5:1 contrast | The global `strong` colour is dark ink, inherited into the notice bar, hero, footer and CTA band | `strong` inherits the surrounding colour in dark contexts |
| 14 | "Contact Us" ran under "Book Appointment" (English ≥1600px by 1px; Tamil 1300px+ by up to 146px) | Above 1440px the nav used looser padding and the brand tagline appeared, leaving the nav *less* room than at 1440px; Tamil labels are much wider; the nav list overflowed its shrinking flex parent silently | Tight nav spacing at every desktop width; shorter, conventional Tamil labels (முகப்பு, மருத்துவர்கள், உடல் பரிசோதனை); `fitNav()` collapses to the drawer if it still would not fit (client feedback, round 1) |
| 15 | Printing a confirmation printed the whole web page over 3 pages, with no hospital name, address or phone | Generic `window.print()` on the page; the header is hidden in print | `HMS.mountPrintSlip()` builds a one-page A4 slip with hospital identity, reference, appointment details, preparation and emergency note; print CSS hides everything else. Portal "Print" on an appointment uses the same slip (client feedback, round 1) |
| 16 | Hero slideshow pause button half-hidden under the quick-actions panel (1025px+, both languages) | Controls sat 20px from the hero bottom; the panel overlaps the hero by 32px | Controls lifted clear of the overlap |
| 17 | Floating "Emergency" button stayed English on the Tamil site | Label read from config without a language variant | `emergency.fabLabelTa` in config; switches with the language |

---

## 8. Testing status

`tools/qa.py` — static analysis plus real Chrome through Playwright.

- **10 static checks** — links, assets, duplicate IDs, alt text, `aria-controls`, head metadata, TODO
  markers, JavaScript parsing, CSS structure, asset usage.
- **4 browser checks** — console errors across 33 pages × 3 viewports, duplicate IDs in the live DOM,
  horizontal overflow at 8 widths, substantive content on every page.
- **24 end-to-end journey assertions** across 16 journeys.
- **42 screenshots** at 390, 768 and 1440px, visually inspected.

**Result: 38 pass, 0 fail, 0 warn.**

### Not verified — stated plainly
- **No Lighthouse run**, so no score is claimed anywhere.
- **No screen-reader testing** (NVDA, JAWS, VoiceOver). The most valuable outstanding item.
- **No automated accessibility audit** — axe-core was unavailable in the build environment.
- **Chrome only.** Safari (especially iOS), Firefox and Edge untested.
- **No real devices.** Viewport emulation is not a physical phone.
- **Fonts could not load** in the test environment, so testing exercised the fallback stack — useful
  in itself, but font loading needs re-checking with network access.
- **Tamil not reviewed by a native speaker.**
- No load or security testing (no backend to test).

---

## 9. Client feedback

Record feedback here with the date, what was asked, and what was changed.

### Round 1 — 2026-12-01

| Asked | Changed |
|---|---|
| "Contact Us" and "Book Appointment" overlap in the header | Defect 14 below. Header spacing unified at every desktop width, and the header now measures itself and switches to the menu button whenever the full menu would not fit |
| Remove consultation fees from public display | Removed from doctor cards, doctor profiles, booking doctor list, booking summary, review step, printed slip and downloaded confirmation. Still editable in admin. Config switch `site.showConsultationFee` (default `false`). Patient-services copy updated to say fees are explained at the registration desk |
| Check appointment printing | Defect 15 below. New one-page printable appointment slip |
| Tamil version also overlaps | Defects 14, 16, 17. Every page swept in Tamil and English at 390 / 768 / 1280 / 1440px for overlapping controls and spilling text — clean |
| Returning patients should have details auto-filled | "I have visited before" now takes a UHID **or** registered mobile number, with "Find my details". Matches the hospital record (portal demo patient) and earlier bookings in this browser, and fills name, age, date of birth, gender, mobile and email. Runs automatically once a complete UHID/mobile is typed, and pre-fills for a patient signed in to the portal |
| Mobile: two bottom buttons, Call and WhatsApp, both for booking (automation) | Bottom bar replaced. Call → appointment desk. WhatsApp → `wa.me` chat with a pre-written booking request that includes the doctor, department, package, and chosen date/time from wherever the patient is. See section 11 for what full WhatsApp automation would take |

---

## 10. Modification history

| Date | Change |
|---|---|
| 2026-12-01 | Initial build: reference research, design system, 33 pages, all interactive workflows, bilingual support, QA harness, documentation |
| 2026-12-01 | QA pass 1: 6 failures found. Fixed defects 1–6 above |
| 2026-12-01 | QA pass 2: 1 failure. Fixed defects 7–9 (grid min-content floors, token wrapping, calendar sizing) |
| 2026-12-01 | QA pass 3: clean. Visual inspection of screenshots found defects 10–13; all fixed |
| 2026-12-01 | Client feedback round 1 (section 9): header overlap, fees hidden, print slip, Tamil overlap sweep, returning-patient auto-fill, two-button mobile booking bar. Defects 14–17 fixed. `qa.py` now uses Playwright's bundled Chromium (or `QA_CHROME`) when `/usr/bin/google-chrome` is absent |

---

## 11. Pending / open questions for the client

**Content the hospital must supply before launch**

1. Real hospital name, logo, tagline and brand colours.
2. Verified statistics — beds, ICU beds, theatres, annual outpatient volume.
3. Accreditations and licences, with awarding body, number, scope and validity.
4. The real consultant panel, with qualifications, experience and clinic timings.
5. Professional photography — exteriors, theatres, ICU, rooms, diagnostics, reception, and consented
   portraits.
6. Consented patient testimonials.
7. Confirmed insurance and TPA empanelments.
8. Real contact numbers, email addresses and social accounts.
9. Actual consultation fees, package prices and room tariffs.
10. **Clinical review and sign-off of every clinical statement on the site.**

**Decisions needed**

- Is a Hospital Management System already in place, or planned? It determines whether the portal and
  booking read live data or stay forms-plus-notification.
- Online payment for appointments and packages: in or out of scope?
- Is a live map embed wanted, with the third-party request that implies?
- Should Tamil clinical content be professionally translated and clinically reviewed, or should the
  interface stay bilingual with English clinical content?
- Who will maintain content after handover, and what training do they need?
- Is WhatsApp appointment confirmation wanted?
- **WhatsApp booking automation.** The prototype opens WhatsApp with a pre-written booking request
  (no integration, nothing sent automatically). Fully automatic booking over WhatsApp — the patient
  chats, a bot offers real slots and confirms — needs the WhatsApp Business Platform (Meta-approved
  business number, message templates, per-conversation charges) connected to the hospital's
  appointment system. That is production work; decide whether it is in scope.
- Which number should the mobile "Call to book" button dial — the appointment desk (current) or a
  separate call-centre line?

**Questions the agency should ask before quoting**

- Expected appointment volume, which determines whether slot locking needs to be server-side.
- Whether the hospital needs multi-branch support later.
- Accessibility compliance obligations — some empanelments and public-sector tie-ups impose them.
- Data residency and retention requirements under the Digital Personal Data Protection Act 2023.

---

## 12. Next steps

**Immediate (this phase)**
1. Client review of the prototype.
2. Iterate on feedback. Refinement only — not production development.
3. Collect the content list in section 11.

**On approval only**
4. Architecture and technology selection for the full build.
5. Backend, database and authentication design.
6. Hospital Management System integration design.
7. Accessibility audit with a screen reader and an automated rule set.
8. Cross-browser and real-device testing.
9. Security review, including a penetration test before any patient data is handled.
10. Content migration, clinical sign-off and launch planning.
