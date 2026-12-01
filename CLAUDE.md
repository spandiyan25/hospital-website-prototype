# CLAUDE.md — persistent project instructions

Instructions for any AI assistant working on this repository. Read this file **and**
`docs/PROJECT_STATE.md` before making any change.

---

## 1. What this project is

An **interactive website prototype** for a fictional multispeciality hospital ("Aarogya
Multispeciality Hospital", Kumarapalayam, Tamil Nadu), built to win a website development contract.
HTML5, CSS3 and vanilla JavaScript. No framework, no build step, no backend.

**Current phase: prototype, under review.**

> **Do not begin production development** — no backend, no database, no real integrations, no
> deployment — until the client explicitly says: *"Prototype approved. Proceed with full
> development."* Until then, changes are refinements to the prototype.

---

## 2. Before you change anything

1. Read `docs/PROJECT_STATE.md` — it records what is done, what is deliberately out of scope, and
   what is pending.
2. Read `docs/FEATURE_CHECKLIST.md` for the requirement a change relates to.
3. **Inspect the existing implementation before writing anything.** Most things already exist.
   `grep` for the behaviour first; there is usually a helper for it.
4. Do not recreate or restyle approved work. Preserve what already functions.
5. After a significant change, run `python3 tools/qa.py` and update `docs/PROJECT_STATE.md` and
   `docs/QA_REPORT.md`.

---

## 3. Hard rules

### 3.1 Honesty about demonstration content

This is the rule that matters most, because this is a healthcare site and the content is invented.

- **Never present fictional data as verified.** Statistics carry a visible `demo` badge; awards and
  accreditations are explicit placeholders; testimonials are labelled fictional; clinical content is
  flagged *pending clinical review*.
- **Never invent an accreditation, an award year, an infection rate, a mortality figure, a success
  rate or a patient outcome.** If a number is not supplied by the client, leave the slot visibly
  empty. A plausible invented figure on a hospital website is misrepresentation, not a placeholder.
- **Never claim a Lighthouse or audit score that has not been measured.** If asked about
  performance or accessibility scores, say they have not been run.
- **Never remove a demonstration notice, a `demo` badge or a pending-review flag** to make a screen
  look cleaner. They are load-bearing.
- **Never describe the admin or portal sign-in as secure, authenticated or production-grade.**
  There is no authentication of any kind.
- **Never use a real emergency number** (108, 112, or any live service) anywhere, including in
  examples. The configured numbers are deliberately non-routable.

### 3.2 Clinical content

- Everything clinical stays marked *pending clinical review*.
- Do not add a dose, a drug regimen, a diagnostic threshold or a treatment recommendation.
- Emergency guidance must always say: come in, or call — never watch and wait.
- When adding health content, keep the existing register: explain the reasoning, state what is
  uncertain, and tell the reader when to seek help rather than when not to.

### 3.3 Technical constraints

- **HTML5, CSS3, vanilla JavaScript only.** No React, Vue, Angular, jQuery, Bootstrap, Tailwind,
  Node backend, database, paid API, payment gateway or OTP service.
- **No build step.** The site must keep running from a plain static server.
- ES5-compatible syntax in the JS (`var`, `function`, no optional chaining) — it is consistent across
  the codebase and needs no transpilation.
- No new runtime dependency without asking. The only external request is Google Fonts, and
  self-hosting it is a recommendation already on record.

### 3.4 Where things belong

| Change | Goes in |
|---|---|
| Hospital name, logo, numbers, address, hours, social, brand colours, statistics | `js/config.js` — **nowhere else** |
| Doctors, departments, packages, articles, news, events, jobs, facilities, testimonials | `js/mock-data.js` |
| A design token (colour, type size, spacing, shadow, motion) | `css/design-system.css` |
| A reusable component style | `css/components.css` |
| A section-specific layout | `css/pages.css` |
| A breakpoint override | `css/responsive.css` |
| A shared helper, icon, store accessor or widget | `js/components.js` |
| Header, footer, mega menu, drawer, bottom bar, or a navigation link | `js/navigation.js` — the `NAV` model |
| Slot logic, calendar, booking flow | `js/appointments.js` |
| A new page's behaviour | `js/pages.js` |
| An interface string | `js/translations.js` — **both** `en` and `ta` |

**Never hard-code a hospital name, phone number, email or address in a page or a module.** Read it
from `HMS.cfg`.

**Never duplicate navigation markup.** Adding a link to `NAV` in `js/navigation.js` makes it appear
in the header, the mega menu and the drawer. Also add it to `pages.js`'s `sitemapPage()`.

---

## 4. Conventions

### JavaScript

- Everything hangs off the single global `HMS` (`js/components.js`). Do not add other globals.
- `HMS.esc()` every value interpolated into `innerHTML`. Admin forms and search boxes accept user
  input, and the escaping is not decorative.
- `HMS.url(path)` for every internal link and asset path — pages live at two directory depths.
- Read data through `HMS.getDoctors()`, `HMS.getSpecialities()` and friends, never from
  `MOCK_DATA` directly. Those accessors read the localStorage store, which is what makes admin edits
  appear on the public site.
- Write through `HMS.store.save(collection, array)` so the `hms:store` event fires and open pages
  re-render.
- Icons: `HMS.icon('name')`. Add new paths to the `P` map in `js/components.js`.
- A new page controller goes in `js/pages.js` and is called from `PAGE_INIT`. Guard it with a check
  for its mount element so it is inert on other pages.

### CSS

- Use existing tokens. If you need a new spacing value, the scale is wrong, not the component.
- Mobile layouts are **redesigned**, not compressed — and from **one** DOM. Do not add a second
  mobile copy of any markup.
- Any grid or flex child that can contain a wide element needs `min-width: 0`; a `1fr` track with an
  `auto` minimum is the usual cause of horizontal overflow.
- Every new interactive element needs a visible `:focus-visible` state and a 44px minimum touch
  target.
- Any new animation must be suppressed under `prefers-reduced-motion`.

### Accessibility

- One `h1` per page; headings in order.
- Label every form control; put errors in `role="alert"`; set `aria-invalid` on failure.
- Dialogs: focus trap, Escape to close, focus restored on close. Use `HMS.modal()`, which does all
  three.
- `alt` on every image. Decorative images get `alt=""`.
- Never convey information by colour alone.

---

## 5. After making a change

```bash
python3 tools/qa.py          # static analysis + real-browser tests + screenshots
```

A change is not finished until that run is clean. Then:

- Update `docs/PROJECT_STATE.md` — modification history, and known issues if any remain.
- Update `docs/FEATURE_CHECKLIST.md` if a requirement's status changed.
- Update `docs/DESIGN_SYSTEM.md` if a token or component was added.
- If you fixed a defect, record it rather than quietly removing it from the list.

**Fix problems; do not merely report them.** If QA finds a defect, fix it and re-run. If something
genuinely cannot be fixed in this scope, say so explicitly in `PROJECT_STATE.md` under known issues,
with the reason.

---

## 6. Regenerating things

```bash
python3 tools/generate-placeholder-assets.py   # all 69 SVG assets
python3 tools/build-pages.py                   # data-driven page shells
python3 tools/build-pages-content.py           # content pages
python3 tools/build-pages-legal.py             # policy pages
```

**The page generators overwrite the files they own.** If you have hand-edited a generated page, make
the same change in the generator, or do not re-run it. The generators exist so 33 pages cannot drift
apart in their `<head>`, meta tags or script order.

---

## 7. Communication

The reader of this project is a **hospital owner**, not an engineer.

- Explain things in terms of patients and outcomes, not components and modules.
- When something is a limitation, say so plainly and say what it would take to resolve.
- Do not oversell. The prototype is strong; claiming more than it does is how trust is lost at the
  point where it matters.
- When reporting work, say what was verified and how. "Tested" means a test was run.
