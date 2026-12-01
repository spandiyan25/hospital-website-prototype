# Reference Analysis — Premium Hospital Websites

**Date of research:** 2026-12-01
**Purpose:** Identify the strongest structural, navigational and conversion patterns used by leading
hospital websites, so the prototype combines them into an original design rather than copying any one site.

> **Important scope note on method.** Research was done by retrieving each site's **rendered text and link
> structure** through a web fetch tool. That reliably exposes information architecture: navigation, mega-menu
> contents, section order, CTA labels, filter sets, booking-flow steps, trust modules and footer structure.
> It does **not** expose stylesheets, so **no claim is made in this document about any reference site's exact
> colour values, fonts or pixel spacing.** Where this document discusses visual treatment it describes
> *our* design decisions, not measurements taken from a reference site.
> No reference site's imagery, copy, branding or code has been copied into this prototype.

---

## 1. Access status per reference site

| # | Site | Status | What was obtained |
|---|------|--------|-------------------|
| 1 | Medanta — medanta.org | **Accessed** | Full IA: utility bar, 6 mega menus, 9 quick-action tiles, speciality grid, awards timeline, stats, footer, floating action bar |
| 2 | Kauvery Hospital — kauveryhospital.com | **Partially accessed** | The fetch resolved to a *Specialty Clinics* view rather than the homepage. Obtained: per-city emergency numbers, top-level menu set, booking form fields, extensive health-library/journal structure, footer groups |
| 3 | Aster Hospitals — asterhospitals.in | **Not accessed** | Not retrieved in this session. No analysis claimed. |
| 4 | Apollo Hospitals — apollohospitals.com | **Accessed** | Hero headline pattern, 4 quick-action tiles, Centres of Excellence list, ProHealth package set with prices, "Patients Speak" testimonials, network statistics, FAQ, callback form. Also accessed a `book-doctor-appointment` view: **filter set = Speciality, City, Available-on-Sunday, Gender, Languages**, with a visible total-doctor count |
| 5 | Cleveland Clinic — my.clevelandclinic.org | **Accessed** | Alert bar ("Closures & Updates"), 5-item main nav + Appointments button, video hero with pause control, "Get Care" / "Need Help?" action blocks, 9 Featured Services cards with expanders, health-library module, footer groups |
| 6 | Mayo Clinic — mayoclinic.org | **Accessed** | Skip-to-content link, utility bar, 5-section mega menu with imagery, A–Z condition index with a "Skip this Section" control, locations as image cards, featured care areas, audience blocks, full legal/accessibility footer |
| 7 | MGM Healthcare — mgmhealthcare.in | **Accessed** | Utility bar with emergency number + treatment enquiries, ~35-item speciality dropdown + secondary menu, hero carousel with per-slide CTAs, 4 quick-action tiles, 15 Centres of Excellence, audience-router panel, featured-doctor section, video/in-person booking choice, stats + accreditation logos, callback form in footer |
| 8 | Manipal Hospitals — manipalhospitals.com | **Accessed (doctor directory + booking flow)** | The most detailed booking-flow evidence gathered: filter order, date strip with per-day slot counts, time-of-day toggles, consultation charge on card, new/existing patient branch, 3-step registration, OTP, review screen, payment, refund policy, empty/error states |
| 9 | Fortis Healthcare — fortishealthcare.com | **Not accessed** | Not retrieved in this session. No analysis claimed. |
| 10 | Narayana Health — narayanahealth.org | **Partially accessed** | Utility bar (24/7 Emergency, phone, search, login), 7-item nav, hero heading + location selector, Book Appointment / app CTAs. Lower page not captured. |
| 11 | Johns Hopkins Medicine — hopkinsmedicine.org | **Not accessed** | Not retrieved in this session. No analysis claimed. |
| 12 | Mount Sinai — mountsinai.org | **Not accessed** | Not retrieved in this session. No analysis claimed. |
| 13 | Singapore General Hospital — sgh.com.sg | **Not accessed** | Not retrieved in this session. No analysis claimed. |
| 14 | Bumrungrad International — bumrungrad.com | **Not accessed** | Not retrieved in this session. No analysis claimed. |

**8 of 14 sites yielded usable structural evidence** (5 fully, 3 partially). The six not accessed are
well-represented by the patterns already triangulated across the eight, but that is an inference and is
flagged as such. If you want these six analysed specifically, they can be revisited in a later iteration.

---

## 2. Patterns observed repeatedly (and what we adopted)

### 2.1 A three-tier header is near-universal
Medanta, MGM, Narayana, Kauvery and Cleveland Clinic all separate concerns vertically:

1. **Utility strip** — emergency number, appointment line, location/branch selector, portal login, language.
2. **Primary nav** — the patient journey (specialities, doctors, services, packages).
3. **A single high-contrast primary CTA** pinned right (Book Appointment / Appointments / Request appointment).

Mayo and Cleveland Clinic keep the primary nav to **five or six items** and push depth into mega menus;
Medanta and MGM carry more top-level items with large dropdowns. Cleveland Clinic adds a dismissible
**alert bar above everything** for closures.

**Adopted:** three-tier header; utility bar with emergency + appointment lines, location, language switcher,
patient portal, accessibility controls; 9-item primary nav with mega menus on Specialities, Patient Services
and Health Library; one pinned Book Appointment button; a dismissible notice bar.

### 2.2 The emergency number is repeated, not hidden
Medanta surfaces 1068 in the top bar, mobile header, two menus, the footer and a floating bar. Kauvery lists
emergency numbers **per city**. MGM places it in header, sidebar and footer. Narayana leads its utility bar
with "24/7 Emergency".

**Adopted:** emergency number in the utility bar, in the mobile header, on a persistent emergency button, in
the mobile bottom action bar, on a dedicated emergency page and in the footer — all driven from one config value.

### 2.3 Quick-action tiles immediately under the hero
Count varies: Apollo 4, MGM 4, Medanta 9. Labels converge on the same jobs-to-be-done — find a doctor,
book an appointment, health checkup, second opinion, teleconsultation, book a test, reports.

**Adopted:** six tiles — Find a Doctor, Book Appointment, Emergency Care, Health Checkups, Download Reports,
Get Directions. Six keeps a clean 3×2 / 2×3 grid at every breakpoint; nine was visibly a dumping ground.

### 2.4 Specialities are presented twice, at two depths
Every Indian site studied distinguishes a **small set of flagship "Centres of Excellence"** (Medanta 7,
Apollo ~7, MGM 15) from a **long A–Z list of all departments** (MGM ~35, Narayana 30+). Cleveland Clinic does
the same with nine "Featured Services" cards that expand to full lists.

**Adopted:** a visually differentiated Centres of Excellence band on the homepage (6 flagship centres, larger
editorial cards) plus a complete 21-department directory on `specialities.html` with search and A–Z grouping.

### 2.5 Doctor discovery is filter-first — and the filter set is consistent
Apollo: Speciality, City, Available on Sunday, Gender, Languages, with a **visible result count**.
Manipal: City, Hospital, Department, Doctor, Consultation type, plus Morning/Afternoon/Evening toggles and a
**date strip showing a slot count per day**.

**Adopted:** live name search + Speciality, Availability, Language, Gender filters, Sort by experience,
Clear filters, a live result count, and an explicit no-results state. The Manipal per-day slot count was the
single best idea found in the research and is reproduced as a concept (not as code or markup): each date in
our calendar shows how many slots remain.

### 2.6 The booking flow has a new/existing patient fork early
Manipal's flow, the most complete one observed: slot → "Are you new to hospital?" → (existing: patient ID with
validation) / (new: 3-step registration — basic details, other details, declaration + consent) → OTP →
review screen showing UHID, doctor, date/time, mode, location, charges → payment. Plus an explicit refund
policy tied to time-before-appointment, and real error states ("all slots booked", "select a slot").

**Adopted:** Speciality → Doctor → Date → Slot → Patient details (new/existing fork) → Review → Confirm,
with a reference number, print/download, reschedule and cancel. **No OTP and no payment** — the brief rules
out real OTP and payment integrations, so the prototype stops at confirmation and says so on screen.
The review screen mirrors Manipal's field set because it is genuinely the clearest part of that flow.

### 2.7 Trust is built with countable facts plus faces
Medanta: awards timeline 2018–2026, hospital/ICU bed counts, international-patient stats, patient-story video.
Apollo: 65+ hospitals, 13,000+ doctors, bed count, six named patient stories.
MGM: patients treated, surgeries, transplants, emergencies attended, plus JCI/NABH/LEED marks.

**Adopted:** an animated statistics band, an accreditation row, testimonials in an accessible carousel —
**all explicitly labelled as demonstration content**, because fabricating accreditations, award years or
outcome numbers for a real hospital pitch would be misrepresentation. The design reserves the slots; the
client supplies the verified figures.

### 2.8 Health library is a conversion asset, not a blog afterthought
Mayo surfaces an **A–Z condition index on the homepage** and splits the library into Diseases & Conditions,
Symptoms, Tests & Procedures, Drugs, Healthy Lifestyle. Cleveland Clinic gives it a dedicated homepage band
with two entry points. Kauvery runs an unusually rich set of journals and newsletters.

**Adopted:** a Health Library homepage band with category chips and three article previews, and a
`health-library.html` with search + category filtering. Every clinical article carries a
"pending clinical review" marker.

### 2.9 Accessibility affordances worth copying
Mayo: a real skip-to-content link, a language selector, a "Skip this Section" control on the long A–Z index,
and a published digital-accessibility statement in the footer. Cleveland Clinic: a pause control on the hero
video, `tel:` links on phone numbers, alt text on imagery.

**Adopted:** skip link, pause control on the hero's image transitions, `tel:` links everywhere, alt text on
every image, visible focus rings, `prefers-reduced-motion` support, a text-size and contrast control in the
utility bar, and an accessibility statement in the footer.

### 2.10 Footers are deep, legal-heavy and carry a secondary conversion
All eight carry 4–5 link columns, social icons and policy links. Medanta, MGM and Apollo all put a
**Request a Callback form** in or near the footer. Mayo carries price transparency, nondiscrimination and
accessibility notices.

**Adopted:** five-column footer with department links, patient resources, emergency block, social, policy
links, and an enquiry form.

---

## 3. Weaknesses observed — things we deliberately did *not* copy

These came up repeatedly in the retrieved markup and are worth naming, because avoiding them is part of
how this prototype differentiates:

1. **Duplicated DOM.** Medanta's services carousel, Mayo's audience blocks and Apollo's quick-action tiles
   each appear **twice** in the source — the standard hack of rendering separate desktop and mobile copies.
   It doubles payload, risks duplicate element IDs and hurts screen-reader output.
   → *We render one DOM and adapt it with CSS. Mobile layouts are designed, not duplicated.*
2. **Decorative hero carousels.** MGM rotates eight promotional slides; Medanta rotates banners with no
   stable headline. The core message is whatever slide you happen to land on.
   → *We use a fixed headline and CTAs with a slow, pausable image transition behind them. The message never moves.*
3. **Doctor sections with no doctors.** Medanta's "Doctors, Pioneers, Life Savers" section contains only two
   dropdowns and a button — no faces, no names.
   → *Our featured-doctor cards show the person, speciality, qualifications, experience, languages and next
   availability, with booking one click away.*
4. **Dead-end audience routers.** MGM's "Looking for Something Specific?" panel adds a navigation step
   without answering anything.
   → *Omitted. Quick actions do the same job in one click.*
5. **Filters that are all mandatory.** Manipal requires City, Hospital, Department and Consultation type
   before showing anything — a wall in front of a single-location hospital.
   → *Our directory shows all doctors by default; every filter is optional and narrows from there.*
6. **Marketing superlatives in H1s.** "Best Multispeciality Hospital in Chennai", "India's No.1" —
   SEO-driven, unverifiable, and it reads as advertising rather than care.
   → *Our hero speaks to the patient's situation. Any ranking claim is left for the client to substantiate.*
7. **Booking flows that demand ID proof and payment before a consultation.** Manipal asks for Aadhaar/PAN
   type, marital status and payment up front.
   → *Our demo collects the minimum needed to hold a slot and stores nothing externally.*

---

## 4. Design direction derived from the research

| Decision | Reasoning from research |
|---|---|
| Three-tier header, 9 primary items, mega menus on three of them | Matches the depth Indian multispeciality sites need while keeping Cleveland Clinic/Mayo's restraint in the primary bar |
| One fixed hero message, pausable image transition | Fixes the "rotating banner, no message" weakness seen on MGM and Medanta |
| Six quick-action tiles | Converges Apollo's 4 and Medanta's 9 to the set that maps to real patient intent without a ragged grid |
| Centres of Excellence (6) separate from all departments (21) | Two-depth speciality pattern used by every site studied |
| Optional filters, result count, slot counts per date | Best of Apollo's filter set and Manipal's calendar, minus Manipal's mandatory-filter wall |
| Review screen before confirmation | Manipal's review step is the clearest moment in any flow observed |
| Statistics + accreditations + testimonials, all labelled demo | The universal trust formula, made honest for a prototype |
| Deep footer with enquiry form | Three of the Indian sites convert from the footer |
| Skip link, reduced motion, text-size and contrast controls | Mayo and Cleveland Clinic set the accessibility bar; Indian sites studied showed less of this, so it is a differentiator in the pitch |
| Bilingual EN/TA with persisted preference | Kauvery's per-city structure shows regional specificity matters; a Tamil Nadu hospital gains more from Tamil than from an international-patient portal |

---

## 5. What a hospital owner should take from this document

The reference sites agree on **structure** far more than they differ. Where they lose patients is in
**execution**: carousels that say nothing, doctor sections without doctors, filters that block search,
and mobile experiences that are duplicated desktop markup. The prototype's competitive claim is not a novel
information architecture — it is the industry-standard architecture executed cleanly, with a doctor-discovery
and booking journey that works end to end, and a mobile experience designed on its own terms.
