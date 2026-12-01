# Design System

Every token lives in `css/design-system.css`. Brand colours are mirrored in `js/config.js` and
written onto `:root` at runtime, so a rebrand is a three-value edit in one file.

---

## 1. The idea behind the design

Healthcare sites fail in one of two directions. Most Indian hospital sites are **dense** — nine quick
links, eight rotating banners, a mega menu with 35 items — which signals capability but makes the
patient work. The international reference sites are **restrained** to the point of thinness: five nav
items and a video, which reads as calm but leaves an Indian patient hunting for the department list.

This prototype takes a position: **editorial density**. Generous whitespace and a restrained palette,
but information-rich where the patient actually needs it — a doctor card that answers *can I see this
person on Thursday and what will it cost* without a click; a calendar that shows how many slots each
date has left; a filter bar that reports its result count.

Three rules follow from that, and they are visible throughout:

1. **Restraint where it signals quality, density where it serves the patient.** The hero has one
   headline and two buttons. The doctor card has eleven pieces of information.
2. **Nothing moves that the patient did not ask to move.** The hero's headline is fixed; only the
   backdrop transitions, slowly, with a pause control. No auto-advancing content carousels.
3. **A claim is marked or it is not made.** Every unverified figure carries a visible `demo` badge
   and every clinical statement carries a *pending clinical review* flag. In healthcare, a
   confident-looking invented number is not a placeholder, it is a misrepresentation.

---

## 2. Colour

### Brand

| Token | Value | Role |
|---|---|---|
| `--c-navy-800` / `--brand-primary` | `#0B2341` | Primary brand. Header, footer, primary buttons, dark bands |
| `--c-teal-700` / `--brand-accent` | `#0E7C86` | Primary action. Booking CTAs, links, active states |
| `--c-gold-600` / `--brand-gold` | `#C8A560` | Accent, used sparingly. Eyebrow rules, featured ribbons, the hero's panel title |
| `--c-navy-900` | `#061626` | Deepest ground — footer, toast, gradient end |
| `--c-teal-200` | `#A8D8DC` | Light teal on dark grounds |
| `--c-gold-050` | `#FBF6EC` | Demonstration-notice ground |

The brief's starting palette was deep navy `#0B2341`, teal `#087F8C` and background `#F4F8FA`. **Two
changes were made**, both for contrast rather than taste:

- **Teal moved from `#087F8C` to `#0E7C86`.** The original sat at roughly 4.3:1 against white — just
  under the 4.5:1 WCAG AA threshold for body text. Since teal is the link and action colour, it is
  used at small sizes constantly, so it had to clear the bar rather than nearly clear it.
- **A gold accent was added** (`#C8A560`) and used very sparingly. The navy–teal pair alone reads
  institutional and slightly cold; a champagne accent at low frequency is what separates "competent
  regional hospital" from "premium". It appears on eyebrow rules, the featured-package ribbon and the
  hero panel title — and nowhere as a text colour on white, where it would fail contrast.

### Neutrals

| Token | Value | Role |
|---|---|---|
| `--c-ink` | `#142536` | Headings |
| `--c-ink-soft` | `#3C4F62` | Body text |
| `--c-muted` | `#5F7488` | Secondary text, labels |
| `--c-muted-light` | `#8699A9` | Disabled, placeholder |
| `--c-line` | `#DFE7EE` | Borders, dividers |
| `--c-line-strong` | `#C3D0DB` | Input borders — stronger, because a form field must look like one |
| `--c-surface` | `#FFFFFF` | Cards |
| `--c-surface-alt` | `#F4F8FA` | Page ground |
| `--c-surface-sunk` | `#ECF2F6` | Recessed sections |

### Status

| Token | Value | Role |
|---|---|---|
| `--c-emergency` | `#B3261E` | Emergency only. Never used for ordinary destructive actions |
| `--c-success` | `#1C7A5A` | Confirmed, available, paid |
| `--c-warn` | `#9A6400` | Pending clinical review, drafts, processing |

**Emergency red is reserved.** It appears on the emergency number, the emergency page, the mobile
call button and the triage "come immediately" card — and nowhere else. A hospital site that uses red
for generic delete buttons has spent the one colour that must mean exactly one thing.

### Contrast

Text and interactive colours were chosen against the 4.5:1 (normal text) and 3:1 (large text, UI
borders) targets. Key pairs:

| Foreground | Background | Ratio | Use |
|---|---|---|---|
| `#142536` | `#FFFFFF` | ~14.5:1 | Headings |
| `#3C4F62` | `#FFFFFF` | ~8.9:1 | Body |
| `#5F7488` | `#FFFFFF` | ~4.9:1 | Secondary |
| `#0E7C86` | `#FFFFFF` | ~4.6:1 | Links, accent text |
| `#FFFFFF` | `#0B2341` | ~14.8:1 | Text on primary |
| `#FFFFFF` | `#0E7C86` | ~4.6:1 | Text on accent buttons |
| `#B3261E` | `#FFFFFF` | ~6.1:1 | Emergency text |

These are computed values, **not** machine-verified across every component state — see
`QA_REPORT.md`. A `data-contrast="high"` mode in the utility bar darkens text, strengthens borders
and underlines links for anyone who needs more.

---

## 3. Typography

| Token | Family | Role |
|---|---|---|
| `--font-display` | Plus Jakarta Sans | Headings, statistics, prices, brand |
| `--font-body` | Inter | Body, UI, forms, labels |
| `--font-tamil` | Noto Sans Tamil | All Tamil text |

Both Latin families are geometric humanist sans — close enough to feel like one system, different
enough that a heading reads as a heading. Inter was chosen for body text specifically for its tall
x-height and unambiguous numerals, which matters on a site full of phone numbers, dates, slot times
and prices.

### Scale

Fluid, `clamp()`-based, roughly a 1.2 ratio, so there are no breakpoint jumps in type size:

| Token | Range |
|---|---|
| `--fs-display` | 2.5rem → 4.25rem |
| `--fs-h1` | 2rem → 3.125rem |
| `--fs-h2` | 1.625rem → 2.375rem |
| `--fs-h3` | 1.3125rem → 1.75rem |
| `--fs-h4` | 1.125rem → 1.3125rem |
| `--fs-lead` | 1.0625rem → 1.25rem |
| `--fs-body` | 1rem |
| `--fs-sm` | 0.9375rem |
| `--fs-xs` | 0.8125rem |
| `--fs-eyebrow` | 0.75rem, uppercase, 0.14em tracking |

Line heights: 1.1 display, 1.25 headings, 1.55 body, 1.7 long-form. Negative tracking on large
display sizes (-0.025em), none below `--fs-h4` — tightening small text hurts legibility.

### Tamil typography

Tamil is not a drop-in substitution, and three adjustments are made when `lang="ta"`:

1. **Larger sizes step down.** `--fs-display` drops from 4.25rem to 3.25rem at the top end. Tamil
   glyphs are taller and words are longer; a headline that balances in English overflows in Tamil.
2. **Line height loosens to 1.3** on headings. Tamil has ascenders and descenders English does not,
   and tight leading causes them to collide.
3. **Letter-spacing resets to zero**, and eyebrow tracking drops from 0.14em to 0.06em. Tracking
   applied to Tamil breaks the visual connection between a consonant and its vowel sign.

`overflow-wrap: anywhere` on translated nodes prevents a long compound word breaking a layout.

### Accessible text sizing

`data-textsize="lg"` and `"xl"` on `<html>` set the root font size to 112.5% and 125%. Because the
entire scale is in `rem` and `clamp()`, the whole interface scales proportionally rather than
overlapping — and the header height is re-measured so sticky offsets stay correct.

---

## 4. Spacing and layout

A 4px base scale: `--s-1` 0.25rem through `--s-12` 6.5rem.

| Token | Value |
|---|---|
| `--section-y` | `clamp(3.25rem, 2rem + 5vw, 6.5rem)` |
| `--gutter` | `clamp(1.125rem, 0.5rem + 2.5vw, 2.5rem)` |
| `--maxw` | 1280px (1360px above 1600px viewports) |
| `--maxw-narrow` | 760px — long-form reading measure |

Text is held to a 62–68 character measure on long-form pages regardless of container width, because
a 1400px-wide paragraph is unreadable no matter how premium the typeface.

Two runtime-measured custom properties keep the sticky chrome honest:
`--header-h` (recalculated on resize, text-size change and language switch) and `--bottombar-h` (58px
under 768px, 0 above). Anchor scrolling, sticky asides and the toast stack all read from them, which
is why a heading never ends up hidden behind the header.

---

## 5. Radius, elevation, motion

**Radius is deliberately restrained** — 3px to 12px, with full pills only on chips and the emergency
button. Heavily rounded cards read as consumer-app, and the brief explicitly ruled out excessive
rounding. A hospital should look institutionally solid.

**Five elevation levels**, all tinted with the brand navy rather than neutral black
(`rgba(11, 35, 65, …)`), so shadows sit in the palette instead of greying it.

**Motion** uses four durations (140/220/420/900ms) and three easings. The defaults are an
`ease-out` for entrances and a spring only on toasts. Everything is suppressed under
`prefers-reduced-motion: reduce` — scroll reveals resolve to visible, the hero stops transitioning,
count-up numbers jump to their final value, and the emergency button's pulse is removed entirely.

---

## 6. Components

Roughly 25 components in `css/components.css`, each with a single clear job:

**Buttons** — one `.btn` base with eight variants via CSS custom properties, three sizes, plus
loading and icon-only states. Minimum 46px tall (38px small), which clears the 44px touch target.

**Cards** — `.card`, `.icon-card`, `.doctor-card`, `.pkg-card`, `.coe-card`, `.testimonial`,
`.appt-card`, `.kpi`. The `.card-link` overlay pattern makes a whole card clickable while keeping
nested buttons operable and the link text available to screen readers.

**Forms** — `.field` wrapper with label, hint, inline error and `aria-invalid`; `.input`, `.select`,
`.textarea`, `.check`, `.radio-tile`. Validation is live on blur and re-validates on input once a
field has errored, so the message disappears as soon as it is fixed.

**Calendar and slots** — the most considered component here. Each date shows its **remaining slot
count**, dates with no clinic are disabled and struck through, past dates are blocked, and a legend
explains the states. Borrowed as a concept from Manipal's directory (see `REFERENCE_ANALYSIS.md`),
which was the single best idea found in the research.

**Navigation** — three-tier header (notice bar, utility bar, primary nav), mega menus that open on
hover with a delay *and* on click *and* on keyboard, a mobile drawer with collapsible submenus, and a
two-button mobile booking bar (Call to book, WhatsApp to book). All built from **one** navigation model in `js/navigation.js`, so a link
added there appears in the header, the drawer and the footer.

**Dialogs** — focus-trapped, Escape-closable, scroll-locking, focus-restoring on close. Used for
rescheduling, package comparison, admin forms and confirmations.

**Feedback** — toasts (four kinds, auto-dismissing, dismissible), skeleton loaders for simulated
async, spinners, and empty states that always offer a way forward rather than just reporting failure.

---

## 7. Responsive strategy

Breakpoints: **1600, 1280, 1120, 1024, 860, 768, 430, 390, 375, 320px**.

Mobile is **redesigned, not compressed** — and one DOM, not two. The reference sites consistently
ship separate desktop and mobile markup for the same content; it doubles payload, risks duplicate
IDs and produces confusing screen-reader output. Here CSS adapts a single DOM.

What actually changes below 768px:

- The hero becomes text-first; the glass stats panel moves below the content and its stat grid goes
  two-up.
- Quick actions stop overlapping the hero and become a 2×3 card grid, then a single stacked column
  with horizontal icon-and-label rows at 320px.
- The emergency floating button is **hidden**, so it cannot stack with the bottom bar (the emergency number stays in the mobile utility bar) —
  the brief's "no overlapping sticky elements" requirement taken literally.
- Modals become bottom sheets with full-width stacked buttons.
- Tables scroll horizontally inside a bordered container rather than breaking the page.
- The calendar's per-date slot count is dropped below 375px, where it stops being legible.
- The compare tray and toast stack lift above the bottom bar.

`@media (hover: none)` reveals content that otherwise appears on hover, so nothing is unreachable on
a touch device. `@media (forced-colors: active)` restores borders for Windows high-contrast mode.

---

## 8. Accessibility built into the system

- Skip link as the first focusable element on every page.
- 3px `:focus-visible` outline with 2px offset, never removed.
- 44px minimum touch targets.
- Semantic landmarks, one `h1` per page, logical heading order.
- `aria-expanded`, `aria-controls`, `aria-pressed`, `aria-current`, `aria-live` on result counts.
- Focus trapping and restoration in every dialog.
- Table captions and scoped headers.
- `prefers-reduced-motion` honoured throughout.
- Text size and contrast controls in the utility bar, both persisted.
- No information conveyed by colour alone — every status dot carries text.

What has **not** been verified is stated plainly in `QA_REPORT.md` and on the Accessibility page:
no screen-reader testing, no automated audit, no testing with disabled users.

---

## 9. Extending the system

**A new colour** → add it to `design-system.css` and, if client-configurable, to `config.js.colors`.
**A new component** → `components.css`, using existing tokens only. If you need a new spacing value,
the scale is wrong, not the component.
**A new icon** → add a path to the `P` map in `js/components.js` and use `HMS.icon('name')`. Icons
are inline SVG with `stroke="currentColor"`, so they inherit colour and never need a second file.
**A new page** → add it to the relevant generator in `tools/`, or copy an existing page's `<head>`
and mount points verbatim. Add it to the navigation model in `js/navigation.js` and to the sitemap.
