# Design: visual contract for the student registration portals

This file records the UI that exists today in the two portals, so that it is kept exactly when they are merged into one frontend.

- **Y23**: 4th year, semester 4-2. Source today: `/4-2/...`. Target prefix: `/y23/...`.
- **Y24**: 3rd year, semester 3-2. Source today: `/3-2/...`. Target prefix: `/y24/...`.
- **Y25**: comes later. Section 7 says how to add it.

Every value below was copied from the source files named next to it. Where the old `docs/DESIGN.md` or `docs/ACCESSIBILITY.md` disagreed with the code, the code wins, and the disagreement is listed in section 6 ("Corrections to the old docs").

"Winning value" means the value the browser applies after the cascade. `src/app/(frontend)/styles.css` imports the other stylesheets with `@import` lines at its end, so the imported rules come later and win. Context-only rules (for example `.admin-form-grid .portal-select-button`) are noted where they matter.

Paths are relative to each repo root. The stylesheet folder is `src/app/(frontend)/styles/`, shortened below to `styles/`.

---

## 1. Purpose

1. This is the visual contract. Y23 and Y24 keep their current look when merged. Any change to a shared value has to be a deliberate, listed change here.
2. Shared foundations (section 2) are one set. Year-specific values are listed in tables with both values, and stay scoped to that year's routes.
3. Y25 is not designed yet. Section 7 gives the steps for adding it without changing Y23 or Y24.

---

## 2. Shared foundations

All tokens are defined in `styles.css` at the top (`:root`) and in later `:root` blocks in the same file. Where two blocks set the same name, the later block wins. The "final" column shows the winning value.

### 2.1 Colour tokens

Identical in Y23 and Y24 unless the table in 2.2 says otherwise.

| Token | Final value | Alias / used for |
|---|---|---|
| `--institution-navy` | `#24344d` | Source of `--deep` and `--subject-navy` |
| `--deep` (`--subject-navy`) | `#24344d` | Secondary button text/border; navy accents |
| `--subject-blue` | `#356ae6` | `--green`, `--success`; focus outline (`button:focus-visible`, `a:focus-visible`, `input:focus-visible`, `select:focus-visible`) |
| `--green` | `#356ae6` | Eyebrow text; primary button base border before the later override (see 4.1) |
| `--subject-blue-secondary` | `#6b8fd6` | `--gold`; left border of the status stamp |
| `--subject-selected` | `#fef08a` | Form-error background |
| `--subject-selected-text` | `#854d0e` | `--error`; primary button hover in the first `.primary-btn` rule |
| `--subject-border` | `#f3eedf` | `--line` |
| `--subject-divider` | `#e9e3d0` | `--line-dark`; secondary button border |
| `--subject-text` | `#263449` | `--ink`; login context text |
| `--subject-muted` | `#66758a` | `--muted`, `--warning` |
| `--subject-faint` | `#8995a5` | Least important text |
| `--subject-soft` | `#fbf3e2` | `--pale` |
| `--subject-surface` | `#ffffff` | `--paper` |
| `--brand-navy` | `#1e293b` | |
| `--brand-navy-light` | `#334155` | |
| `--brand-navy-dark` | `#0f172a` | |
| `--brand-blue` | `#2563eb` | Primary button background (final rule, 4.1) |
| `--brand-blue-hover` | `#1d4ed8` | Primary button hover (final rule) |
| `--brand-blue-subtle` | `#eff6ff` | |
| `--brand-blue-border` | `#bfdbfe` | |
| `--surface-elevated` | `#ffffff` | First `:root` block |
| `--surface-card` | `#ffffff` | Tables, inputs, cards |
| `--surface-subtle` | `#fbf3e2` | Final (the earlier block's `#f8fafc` is overridden) |
| `--surface-hover` | `#f1f5f9` | |
| `--surface-muted` | `#f4ecdc` | |
| `--text-primary` | `#0f172a` | First `:root` block |
| `--text-secondary` | `#475569` | First `:root` block |
| `--text-main` | `#0f172a` | Headings and body text in admin |
| `--text-body` | `#334155` | |
| `--text-muted` | `#64748b` | Labels and table headers |
| `--text-tertiary` | `#94a3b8` | |
| `--text-inverse` | `#ffffff` | Text on brand blue |
| `--border-subtle` | `#e2e8f0` | |
| `--border-default` | `#e2e8f0` | Cards, tables |
| `--border-strong` | `#cbd5e1` | Inputs |
| `--border-focus` | `#3b82f6` | |
| `--border-active` | `#3b82f6` | |
| `--accent-glow` | `0 0 0 3px rgba(59,130,246,0.15)` | Defined, not referenced by the rules checked |

Colours written directly in rules (not tokens) that recur:

| Value | Used for |
|---|---|
| `#d97706` (amber 600) | Select focus and open border; select ring `rgba(217,119,6,0.14)`; checkbox focus (Y24); clean popup header (Y23); guidelines modal (Y23) |
| `#b45309` (amber 700) | Selected dropdown option text; active nav text (≤960 px); hover states |
| `#fef3c7` | Active (highlighted) dropdown option |
| `#ebdcc5` | Dropdown list border; login context divider |
| `#fefce8` | Login context background; badge and subject-tag tint |
| `#fde68a` | Badge and subject-tag border |
| `#92400e` | Badge and subject-tag text |
| `#fef2f2` / `#fecaca` / `#dc2626` | Reset action pill (background / border / text) |
| `#166534`, `#dcfce7` / `#991b1b`, `#fee2e2` / `#475569`, `#f1f5f9` | Exam status pass / fail / none (Y23 only) |

### 2.2 Year-specific colour values

| Token or rule | Y23 | Y24 | Source |
|---|---|---|---|
| `--subject-bg` (`--wash`, page background, `body`) | `#fcf1da` | `#fdf8ee` | `styles.css` line 9 |
| `--surface-base` | `#fcf1da` | `#fdf8ee` | `styles.css` second `:root` block |
| Solid header colour (`.topbar`, winning value) | `#26364A` solid (`!important`) | `rgba(15, 23, 42, 0.82)` (`!important`) | `styles/portal-shell.css` `.topbar` |
| Primary button background | `#2563eb` (`--brand-blue`) | `#d97706` (amber) | Final `.primary-btn` rule in each year (4.1) |
| Primary button border | transparent | `#b45309` | Same |
| Primary button hover | `#1d4ed8` | `#b45309` background, `#92400e` border | Same |
| Active nav item text (desktop) | `#b45309` | `#2563eb` (`!important`) | `styles/portal-shell.css` (`.nav-item-btn.active`) |
| Active nav item underline | `#d97706` | `#1d4ed8` (`!important`) | Same |
| Active nav item text (≤960 px) | `#b45309` on `#fffbeb` | `#b45309` on `#fffbeb` | `platform-responsive.css` / `portal-shell.css` |
| Admin table header background | `#fbf5e6` | none in the `.admin-data-table th` rule | `styles/admin-*.css` |
| Global checkbox tick (`input[type="checkbox"]`) | none | 18 px, amber when ticked | `styles/portal-shell.css` |

### 2.3 Fonts and font sizes

| Use | Value | Source |
|---|---|---|
| Google Fonts `@import` | `DM Sans` 400/500/600/700; `Newsreader` opsz 6–72, wght 600 | line 1 of `styles.css` (both years) |
| Body font | `var(--font-sans)`, which resolves to `'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif` | `styles.css` |
| `--font-serif` | `'Newsreader', Georgia, serif` | `styles.css` |
| `--font-mono` | `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace` | `styles.css` |
| Inter | `next/font/google`, variable `--font-inter` | `src/app/(frontend)/layout.jsx` (both years) |
| Cormorant Garamond | `next/font/google`, variable `--font-cormorant`; used by a few rules | `layout.jsx`; `styles.css` |
| Serif headings | `Newsreader`: `.login-intro h1`, `.login-form-wrap h2`, `.password-card h1`, `.reset-card h1`, `.portal-title strong` | `styles.css` |

Type scale (final `:root` block):

| Token | Value |
|---|---|
| `--text-xs` | 0.75rem (12 px) |
| `--text-sm` | 0.875rem (14 px) |
| `--text-base` | 1rem (16 px) |
| `--text-lg` | 1.125rem (18 px) |
| `--text-xl` | 1.25rem (20 px) |
| `--text-2xl` | 1.5rem (24 px) |
| `--text-3xl` | 1.875rem (30 px) |
| `--text-4xl` | 2.25rem (36 px) |

Most used literal sizes (count of declarations in the stylesheets, Y23 / Y24): 11 px (88 / 89), `var(--text-xs)` (60 / 62), 12 px (51 / 48), 13 px (50 / 49), 10 px (43 / 43), `var(--text-sm)` (34 / 32), 14 px (25 / 23), 15 px (16 / 14).

Fixed sizes in components:

| Component | Size |
|---|---|
| Page title `.page-heading h1` | 24 px, weight 700, line-height 1.3, letter-spacing -0.02em |
| Login heading `.login-form-wrap h2` | 42 px Newsreader, line-height 1.15 |
| Login labels `.login-form label` | 16 px, weight 650, `#1e293b` |
| Login inputs `.login-form input` | 15.5 px, height 52 px |
| Eyebrow `.eyebrow` | 12 px, weight 700, uppercase, letter-spacing 0.12em, `var(--green)` |
| Brand name `.brand strong` | 13.5 px, weight 700 |
| Brand sub-line `.brand span` | 11 px, `var(--muted)` |
| Primary and secondary buttons | 13 px / 600 (Y24 final); 14 px / 600 (Y23 final) |
| Table header `.admin-data-table th` | Y23: 11 px, letter-spacing 0.06em, `#64748b`. Y24: `var(--text-xs)`, letter-spacing 0.05em, `var(--text-muted)` |
| Dropdown option `.portal-select-option` | 13 px, weight 500 |
| Admin input `.admin-text-input` | `var(--text-sm)` (14 px) |

Text case rules:

- Y24 `styles.css` applies `text-transform: capitalize !important` to `h1, h2, h3, dt, .eyebrow, .kicker, .metric-title, .tier-badge, .faculty-table th, .admin-table-wrap th`, and others.
- Y23 applies `text-transform: capitalize` to `.brand strong`, `.portal-title strong`, `.drawer-title-group h2` and others (`styles/motion-interactions.css`, section 10). Y23 does not have the Y24 global list.

### 2.4 Spacing

Final `--space-*` tokens (`styles.css`, both years):

| Token | Value |
|---|---|
| `--space-1` | 0.25rem (4 px) |
| `--space-2` | 0.5rem (8 px) |
| `--space-3` | 0.75rem (12 px) |
| `--space-4` | 1rem (16 px) |
| `--space-5` | 1.25rem (20 px) |
| `--space-6` | 1.5rem (24 px) |
| `--space-8` | 2rem (32 px) |
| `--space-10` | 2.5rem (40 px) |
| `--space-12` | 3rem (48 px) |

Layout values:

| Use | Value | Source |
|---|---|---|
| Content max width | `1480px`, centred | `.topbar-inner`, `.nav-inner`, `.content` (both) |
| `.content` padding, desktop | `24px 36px 48px` (`portal-shell.css`, winning) | Base `styles.css` value `46px 36px 76px` is overridden |
| `.content` padding, ≤768 px | `16px` | `styles.css` |
| `.topbar-inner` height | Y23: 62 px. Y24: 56 px. Padding `0 28px` | `portal-shell.css` |
| `.nav-inner` height | 48 px (both) | `portal-shell.css` |
| `.nav-item-btn` height | 48 px (desktop, both); 46 px at ≤960 px (Y24) / 48 px (Y23) | `portal-shell.css`, `styles.css` |
| Button padding, Y23 | `0.625rem 1.25rem` (final `.primary-btn`); `0 18px` (secondary, min-height 44 px) | `styles.css` |
| Button padding, Y24 | `clamp(0.42rem, 0.8vh, 0.52rem) 1.35rem` (primary); `… 1.15rem` (secondary) | `styles.css` |
| Login panel padding | Y23 `60px 48px`. Y24 `24px 48px`, min-height `calc(100vh - 44px)` | `styles.css` |
| Login form field gap | 28 px (`.login-form` grid) | `styles.css` (both) |
| Dropdown list padding | 5 px; option padding `8px 10px` | `styles/select.css` (Y23) and `styles/portal-shell.css` (Y24), identical |

### 2.5 Border radius

Final radius tokens (later `:root` block; this overrides the earlier block's `--radius-md: 10px` and `--radius-lg: 14px`):

| Token | Value |
|---|---|
| `--radius-xs` | 4 px |
| `--radius-sm` | 6 px |
| `--radius-md` | 8 px |
| `--radius-lg` | 12 px |
| `--radius-xl` | 16 px |
| `--radius-full` | 9999 px |

Most used literal radii (Y23 / Y24): `var(--radius-md)` (37 / 36), 8 px (38 / 37), `var(--radius-xs)` (15 / 14), `var(--radius-full)` (15 / 15), 6 px (15 / 8), 10 px (14 / 13), `var(--radius-xl)` (12 / 12), `var(--radius-lg)` (11 / 11), 12 px (20 / 19), 14 px (10 / 10), 4 px (9 / 11).

Named uses:

| Element | Value |
|---|---|
| Primary and secondary buttons | Y23 final: primary `--radius-md` (8 px), secondary 6 px. Y24: 8 px both |
| Login input `.login-form input` | 14 px (`!important`) |
| Admin table container `.admin-table-container` | `--radius-xl` (16 px) |
| Admin input `.admin-text-input` | `--radius-md` (8 px) |
| Clean popup card (Y23) | 18 px |
| Admin confirm dialog | Y23: 18 px. Y24: `--radius-xl` (16 px) |
| Dropdown list (`.portal-select-list`) | 10 px; options 7 px |
| Reset action pill | `--radius-full` |
| Status and chip pills (`.badge-residency`, `.badge-cluster`, `.exam-status`) | `--radius-full` |
| Brand logo | 8 px on the login card; 6 px on the top bar (`.topbar .brand-logo`) |

### 2.6 Shadows

Final shadow tokens (later block, both years):

| Token | Value |
|---|---|
| `--shadow-xs` | `0 1px 2px 0 rgba(15,23,42,0.04)` |
| `--shadow-sm` | `0 1px 3px 0 rgba(15,23,42,0.08), 0 1px 2px -1px rgba(15,23,42,0.08)` |
| `--shadow-md` | `0 4px 6px -1px rgba(15,23,42,0.07), 0 2px 4px -2px rgba(15,23,42,0.05)` |
| `--shadow-lg` | `0 10px 15px -3px rgba(15,23,42,0.08), 0 4px 6px -4px rgba(15,23,42,0.04)` |
| `--shadow-xl` | `0 20px 25px -5px rgba(15,23,42,0.08), 0 8px 10px -6px rgba(15,23,42,0.04)` |
| `--shadow-glow` | `0 0 0 3px rgba(37,99,235,0.15)` |
| `--shadow-2xl` | **Not defined in either year.** Used by `.admin-confirm-dialog` (Y24) and in `admin-shell.css` and `admin-reset-password.css` (both). The shadow silently disappears. Define it or replace it. |

Earlier-block shadows that are overridden: `--shadow-subtle`, `--shadow-card`, `--shadow-hover`.

Literal shadows in use:

| Value | Used for |
|---|---|
| `0 25px 65px -12px rgba(0,0,0,0.35)` | Dialogs and popups (`.clean-popup-card`, `.guidelines-modal-container`, `.admin-confirm-dialog` in Y23) |
| `0 14px 34px -6px rgba(28,25,23,0.24)` | Dropdown list `.portal-select-list` |
| `0 4px 20px rgba(0,0,0,0.08)` | Top bar |
| `0 4px 20px -2px rgba(36,52,77,0.05)` | Common shadow (used in several rules; the components were not traced) |
| `0 1px 2px rgba(15,23,42,0.08)` / `0 3px 6px rgba(15,23,42,0.12)` | Primary button at rest and hover (Y23 and Y24, first rules) |
| `0 1px 2px rgba(180,83,9,0.2)` | Primary button shadow (Y24 final) |

### 2.7 Breakpoints

Widths used in the stylesheets. "Both" means the same width exists in both years. The media lines are in `styles/platform-responsive.css` unless a file is named.

| Width | Where |
|---|---|
| 460 px, 480 px | `styles.css` (both) |
| 600 px | `platform-responsive.css` (both); `clean-popup-modal.css` (Y23) |
| 640 px | `platform-responsive.css` (both); `admin-shell.css` (both); `developer-page.css` (both); `cluster-selection.css`, `exam-results.css`, `modal-positioning.css`, `admin-y24.css` (Y23) |
| 700 px | `styles.css` (both) |
| 760 px | `styles.css` and `admin-reset-password.css` (both); `styles.css` `max-height: 760px` is Y24's login rule |
| 768 px | `platform-responsive.css`, `portal-shell.css`, `styles.css` (both) |
| 860 px | `platform-responsive.css` (both) |
| 900 px | `styles.css`, `platform-responsive.css`, `faculty-preferences.css`, `subject-selection.css`, `admin-reset-password.css`, `admin-profile.css`, `developer-page.css` (both) |
| 960 px | `platform-responsive.css` and `admin-profile.css` (both); `cluster-selection.css` (Y23). The menu bar is hidden and the menu button shown at this width |
| 961–1080 px | `platform-responsive.css` (both): range rule |
| 1000 px | `styles.css`, `platform-responsive.css` (both) |
| 1024 px | `platform-responsive.css` (both) |
| 1050 px | `styles.css` (both) |
| 1080 px | `platform-responsive.css` (both) |
| 1100 px | `developer-page.css` (both) |
| 1200 px | `platform-responsive.css` (both); `admin-profile.css` (both); `cluster-selection.css` (Y24) |
| 1250 px | `styles.css` (both) |
| 2200 px (min) | `platform-responsive.css` (Y24 only): zoom 1.25 on the portal shell |
| 3000 px and 1300 px tall (min) | `platform-responsive.css` (Y24 only): zoom 1.75 on the portal shell |

The content max width (1480 px) is not a breakpoint. It is listed in 2.4.

Pointer rules: `@media (pointer: coarse)` in `platform-responsive.css` (both): minimum 42 px touch targets (`.nav-item-btn` 42 px; inputs 42 px; dropdown options 44 px).

Reduced motion: `@media (prefers-reduced-motion: reduce)` in `motion-interactions.css` (both): see section 2.8.

Y24-only behaviour: `.login-panel` is short on screens ≤760 px tall (`styles.css`).

### 2.8 Motion

From `styles/motion-interactions.css` (both years; the files differ only in whitespace and Y23's extra section 10).

Duration tokens:

| Token | Value | Use |
|---|---|---|
| `--motion-instant` | 120 ms | Button transform |
| `--motion-fast` | 160 ms | Hover and focus colour and border changes; `.modal-backdrop-centered` fade |
| `--motion-standard` | 220 ms | Page change (`.page-transition`); `.admin-confirm-dialog` (Y24); badge pop |
| `--motion-notice` | 280 ms | Login panel entrance (`.login-form-wrap` `page-enter`) |
| `--motion-overlay` | 300 ms | Overlays |

Easing tokens:

| Token | Value |
|---|---|
| `--motion-ease` | `cubic-bezier(0.16, 1, 0.3, 1)` (the motion file is loaded last, so it overrides `styles.css`'s `cubic-bezier(0.22, 1, 0.36, 1)`) |
| `--motion-ease-out` | `cubic-bezier(0, 0, 0.2, 1)` |
| `--motion-ease-in` | `cubic-bezier(0.4, 0, 1, 1)` |
| `--motion-ease-spring` | `cubic-bezier(0.2, 0.8, 0.2, 1)` |

Transition tokens (later block in `styles.css`): `--transition-fast` 150 ms `cubic-bezier(0.4,0,0.2,1)`; `--transition-normal` 200 ms; `--transition-smooth` 300 ms.

Keyframes:

| Name | From → to | Used by |
|---|---|---|
| `smooth-page-enter` | opacity 0, `translateY(6px)` → 1, 0 | `.page-transition` (220 ms) |
| `smooth-tab-swap` | opacity 0, `translateY(4px)` → 1, 0 | `.bucket-content`, `.preference-content`, `.credential-state`, `.admin-content-workspace` (160 ms) |
| `modal-backdrop-in` | opacity 0 → 1 | `.modal-backdrop-centered` |
| `modal-enter` | opacity 0, `translateY(10px) scale(0.985)` → 1, 0, 1 | Dialogs (Y24 `.admin-confirm-dialog` 220 ms) |
| `drawer-slide-in` | `translateX(100%)` → 0 | Defined; usage not traced |
| `dropdown-pop` | opacity 0, `translateY(-4px) scale(0.98)` → 1, 0, 1 | Defined; usage not traced |
| `badge-pop` | `scale(0.9)` → `1.05` (60%) → 1 | `.cluster-radio-indicator.is-selected` (220 ms, spring easing) |
| `globalModalFadeUp` | Y23 only: used by `.admin-confirm-dialog` and `.clean-popup-card` (0.22 s) | `modal-positioning.css`, `clean-popup-modal.css` |
| `cleanPopupFadeIn`, `cleanPopupCardSlide` | Y23 only: backdrop 180 ms; card scale 0.95 and `translateY(12px)` → 220 ms | `clean-popup-modal.css` |

Interaction rules:

- Buttons: `transform` 120 ms and colour, border and shadow 160 ms on the motion ease. Active: `scale(0.985)`. Disabled: no transform, no pointer events.
- Cards (`.cluster-card`, `.subject-card`, `.preference-select-card`, `.metric-pill`, `.metric-chip`, `.pref-cell-filled`): 160 ms on border, shadow, transform and background. Active: `scale(0.99)` on `.cluster-card` and `.subject-card` only.
- Nav items: colour 160 ms; `.nav-item-btn:hover` has no transform.
- Inputs: colour, background, border and shadow 160 ms.
- Reduced motion (both years): animations and transitions go to `0.01ms`, `animation-iteration-count: 1`, `scroll-behavior: auto`. The Y23 file also turns off the card and nav `:active` scale.

---

## 3. Layout

### 3.1 Portal shell (student)

Component: `src/portal/components/layout/PortalShell.jsx`. Wrapped by `src/portal/app/routes.jsx`.

Structure, in order:

1. `div.app-shell.page-shell-{page}`: `min-height: 100vh`, flex column, background `var(--wash)`.
2. `header.topbar` (sticky, z-index 100, blur 14px). Inside, `.topbar-inner` (grid `1fr auto 1fr`, max 1480 px):
   - `button.student-mobile-menu-btn` (menu icon, `aria-label="Toggle navigation menu"`). Opens the nav on small screens.
   - `Brand compact`: `.brand` with `img.brand-logo` (alt "KLEF university logo") and the name "Koneru Lakshmaiah Education Foundation".
   - `.portal-title`: `strong` "Academic Registration Portal"; `span` "CSE-2 · Academic Semester 8" (Y23) or "CSE-2 · ACADEMIC SEMESTER 6" (Y24). The semester is hard-coded in both files. (Y23's `semester` variable is `8`. Y24 computes one but does not use it.)
   - `.account-menu`: `.account-user-badge` with `.account-avatar-sm` (GraduationCap icon 15), `.account-info-text` with `.account-role-label` "Registration No" and `.account-id-label` (the student ID). Then `button.signout-button` (LogOut icon 16, `aria-label="Sign out"`).
3. `nav.main-nav[aria-label="Main navigation"]` > `.nav-inner` > seven `button.nav-item-btn` (`.active` on the current page): Academic Overview, Cluster Selection, Course Selection, Faculty Preferences, Faculty Directory, My Preference, My Profile. Icons from Lucide, 16 px (Y23) or 18 px (Y24).
4. `main.content.page-{page}` > `.page-transition` (keyed by page) > children. The save-error banner is `.admin-feedback-banner.feedback-error` with `role="alert"`.
5. `PortalFooter`.

Mobile (≤960 px): `.main-nav` is hidden (`display: none`) and the menu button toggles it (class `mobile-open`). Both years hide `.portal-title` at ≤768 px. Nav items become full-width rows (`justify-content: flex-start`, `border-radius: 8px`).

Footer (`src/portal/components/layout/PortalFooter.jsx`):

| | Y23 | Y24 |
|---|---|---|
| Element | Plain `<footer>` (no class) | `footer.portal-footer`: 3-column grid (`1fr auto 1fr`), padding `12px 36px`, 13 px, min-height 44 px |
| Left | "Koneru Lakshmaiah Education Foundation" | Link to kluniversity.in, "Koneru Lakshmaiah Education Foundation" |
| Centre | Link "Designed & Developed by GBS" to the developer page (state `from`) | Same link, class `footer-developer-highlight` |
| Right | "Academic Registration Portal · CSE-2" | Button "Academic Registration Portal · CSE-2". When signed in it opens a sign-out confirm dialog (`OverlayPortal`, amber header "Confirm Sign Out", buttons Cancel and "Log out") |

### 3.2 Sign-in page

Component: `src/portal/pages/Login.jsx`. Styles: `styles.css` (`.login-*` rules), with `.primary-btn` and `.secondary-btn` from the shared rules.

Structure: `.login-page` > `.login-shell` (grid `60fr 40fr`, min-height `calc(100vh - 55px)`) > two columns.

- Left, `.login-context` (background `#fefce8`, right border 1.5px `#ebdcc5`, padding `48px clamp(48px, 8vw, 132px)`): `.login-intro` with `.eyebrow`, `h1` (Newsreader), a paragraph; `.term-note`; a decorative ring (`::after`, 520 px circle with amber-tinted rings). Hidden at ≤900 px.
- Right, `.login-panel` (flex column, centred). Y23 padding `60px 48px`; Y24 `24px 48px`. Contains `.login-form-wrap` (width `min(100%, 460px)`) with `h2` (Newsreader 42 px), a `.muted` line, `.login-form` (grid, gap 28 px, margin-top 16 px), `.password-field` (Show/Hide), `.form-error`, `.primary-btn` (submit), and `.login-help` (links).

Small screens (≤768 px): one column (`grid-template-columns: 1fr`), padding 16 px, the `.mobile-brand` logo shown above the form.

After sign-in for a student, `RegistrationGuidelinesModal` appears (section 4.4).

### 3.3 Admin shell

Component: `src/portal/pages/Admin.jsx`. Route: `/y23/Admin/G-Bhaanu-Sai/:pageName?` (guarded by `user.role === "admin"`; otherwise redirects to sign-in).

Structure: `div.app-shell.page-shell-admin` > `header.topbar` (same classes as the student shell: `.topbar-inner`, `.student-mobile-menu-btn`, `Brand compact`, `.portal-title`, `.account-menu`, `.signout-button`) > `nav.main-nav[aria-label="Admin navigation"]` > `.nav-inner` > eight `button.nav-item-btn` (from `src/portal/pages/admin/adminConfig.js`, `adminNavigation`): Dashboard, Students List, Faculty List, Course Buckets, Course Catalog, Reset Password, Admin Accounts, My Profile > `main.content.admin-content-workspace` > `.page-transition` > the page.

- The admin shell has **no footer**.
- Nav links are `/<prefix>/Admin/G-Bhaanu-Sai/<Key>.php` (keys in section 4.3).
- Y23's `Admin.jsx` imports `styles/admin-y24.css` (see section 5).
- Y23's `Admin.jsx` renders the record-delete confirmation (`.admin-confirm-dialog` with `.admin-confirm-header`, `.admin-confirm-body`, `.admin-confirm-actions`). Y24's `Admin.jsx` has no such markup. Both render `RecordModal`.

The old `admin-sidebar`, `admin-topbar`, `admin-nav-item` and `admin-stat-card` classes exist in `styles/admin-shell.css` but are not used by any component in either year. Do not build on them without checking.

---

## 4. Screens

### 4.1 Shared button rules (apply to every screen)

Final winning rules after the cascade. Source files: `styles.css` (first rules), `styles/portal-shell.css`, `styles/motion-interactions.css`.

| Class | Y23 (final) | Y24 (final) |
|---|---|---|
| `.primary-btn` | Background `#2563eb`; text `#ffffff`; border `1px solid transparent`; radius 8 px (`--radius-md`); padding `0.625rem 1.25rem`; 14 px / 600; shadow `--shadow-xs`. Hover: background `#1d4ed8`, shadow `--shadow-sm`, `translateY(-1px)`. Active: `translateY(0) scale(0.985)` | Background `#d97706`; text `#ffffff`; border `1px solid #b45309`; radius 8 px; padding `clamp(0.42rem,0.8vh,0.52rem) 1.35rem`; 13 px / 600; shadow `0 1px 2px rgba(180,83,9,0.2)`. Hover: background `#b45309`, border `#92400e` |
| `.secondary-btn` | Background `var(--paper)` (#fff); text `var(--deep)` (#24344d); border `1px solid #e9e3d0` (`--line-dark`); radius 6 px; min-height 44 px; 14 px / 600. Hover: background `#f8fafc`, text and border `var(--green)`, `translateY(-1px)` | Background `#ffffff`; text `#44403c`; border `1px solid #e7e5e4`; radius 8 px; min-height 44 px; 13 px / 600; shadow `--shadow-xs` |
| `button:focus-visible` (all) | `2px solid #356ae6`, offset 2 px | Same |
| `button:disabled` | cursor not-allowed, opacity 0.45 (`@layer base`); no transform, no pointer events (motion) | Same |
| `.reset-action-pill` | Padding `6px 14px`; radius full; background `#fef2f2`; border `1px solid #fecaca`; text `#dc2626`; `--text-xs` / 600 | Same |
| `.admin-action-btn` | Transition rules in `motion-interactions.css`; the visual style was not traced | Same |

Both years' `.primary-btn` read as "one main action per area" (old DESIGN.md rule). Y24's amber button matches the old Y24 doc. Y23's blue button does not match the old Y23 doc (see section 6).

### 4.2 Student screens

Route prefixes: Y23 `/y23/…` (source `/4-2/…`); Y24 `/y24/…` (source `/3-2/…`). Student paths:

- Y23: `/y23/{StudentID}/{Name}/Student/{Page}`
- Y24: `/y24/{StudentID}/{Name}/{Page}` (no `/Student/` segment)

| Screen | URL path (Y23, with `/y23`) | URL path (Y24, with `/y24`) | Page component | Stylesheet | What is on it |
|---|---|---|---|---|---|
| Sign-in | `/y23/GBS.php` | `/y24/GBS.php` | `src/portal/pages/Login.jsx` | `styles.css` (`.login-*`) | Split sign-in (section 3.2). Student ID and password, Show/Hide, form error, links to help. |
| Academic Overview | `/y23/{id}/{name}/Student/Academic-Overview.php` | `/y24/{id}/{name}/Academic-Overview.php` | `src/portal/pages/AcademicOverview.jsx` | `styles/academic-overview.css` | Curriculum summary. Y23: `.curriculum-kpis-grid` KPI row, the `ExamResults` block (CGPA, credits, courses passed, not-cleared, value-added tiles; exam tables) and the counsellor panel. Y24: `.curriculum-metrics-grid` of `.metric-box` tiles and the counsellor panel. |
| Cluster Selection | `/y23/{id}/{name}/Student/Cluster-Selection.php` | `/y24/{id}/{name}/Cluster-Selection.php` | `src/portal/pages/ClusterSelection.jsx` | `styles/cluster-selection.css` | Cluster cards with the cluster range, the specialisation banner and the Cluster 1 / Cluster 2 choices. Y23 uses `.cluster-fit-*` (fit card, cohort pill, alert, back button). Y24 uses `.cluster-tracks-*`, `.cluster-badge-*` and `.cluster-notice`. |
| Course Selection (buckets) | `/y23/{id}/{name}/Student/Subject-Selection.php`, and deep `…/Subject-Selection/{bucketNum}/{bucketCode}.php` | `/y24/{id}/{name}/Subject-Selection.php` | `src/portal/pages/SubjectSelection.jsx` | `styles/subject-selection.css` | Bucket list (`.bucket-nav-item`), subject cards (`.subject-cards-grid`, `.subject-card`, `.card-radio-mark`), credit meter and hours (`.card-credits`, L-T-P-S), `.status-stamp`, `.selected-indicator-pill`, `.reset-action-pill`, reset confirm. |
| Faculty Preferences | `/y23/{id}/{name}/Student/Faculty-Preferences.php`, and deep `…/Faculty-Preferences/{bucketNum}/{bucketCode}/{courseName}/{courseCode}.php` | `/y24/{id}/{name}/Faculty-Preferences.php` | `src/portal/pages/FacultyPreferences.jsx` | `styles/faculty-preferences.css` | Per-course lecturer ranking: `.lecture-preference-card`, `.subcomponent-tables`, `.rank-badge`, `.tier-header`, `.subcomponent-tier-locked/active`. Reset dialog (`.admin-confirm-dialog`). Y24 also downloads the faculty directory PDF (`facultyDirectoryPdfService.js`). |
| Faculty Directory | `/y23/{id}/{name}/Student/Faculty-Directory.php` | `/y24/{id}/{name}/Faculty-Directory.php` | `src/portal/pages/FacultyDirectory.jsx` | `styles/faculty-directory.css` | Searchable table (`.admin-table-container`, `.admin-data-table`, `.admin-search-input`, `.admin-select-filter`). PDF options in a dialog: Y23 `.clean-popup-card` ("Download faculty directory PDF options"), Y24 `.faculty-download-modal-dialog`. |
| My Preference | `/y23/{id}/{name}/Student/My-Preference.php` | `/y24/{id}/{name}/My-Preference.php` | `src/portal/pages/MyPreferences.jsx` | `styles/my-preferences.css` | Summary table of the student's choices (`.summary-table`, `.sub-ranked-chip`, `.summary-bucket-tag`). PNG download (`.summary-download-btn`, html-to-image, pixel ratio 2). Unregistered notice (`.unregistered-notice-text`). Reset all (`.reset-action-pill`). |
| My Profile | `/y23/{id}/{name}/Student/My-Profile.php` | `/y24/{id}/{name}/My-Profile.php` | `src/portal/pages/MyProfile.jsx` | `styles/student-profile.css` | Profile card (`.profile-card-main`, `.profile-avatar-wrap`), read-only fields (`.profile-fields-grid`, `.field-input.readonly`), password change (`.security-card`, `.credential-toggle-btn`, `PasswordInput`). |
| Developer | `/y23/Developer/G-Bhaanu-Sai.php` | `/y24/Developer/G-Bhaanu-Sai.php` | `src/portal/pages/Developer.jsx` | `styles/developer-page.css` | Scroll story (`.developer-story`, `.scroll-char`) and reference links (`.developer-reference-card`). `.return-portal` link back. |

Student-side notes:

- Routes not listed resolve to sign-in. Y23 also redirects older `/8-2/…` and `/4-2/{id}/{name}/{page}` (without `/Student/`) addresses. Y24 redirects `/KLEF/…` addresses.
- Every student page is wrapped by `PortalShell` (section 3.1) and gets the autosave error banner.

### 4.3 Admin screens

Admin URL: `/<prefix>/Admin/G-Bhaanu-Sai/<Key>.php`, where the key is one of the table's keys. Unknown keys show the dashboard.

| Screen | Key / URL path (Y23 `/y23`) | URL path (Y24 `/y24`) | Page component | Stylesheet | What is on it |
|---|---|---|---|---|---|
| Admin dashboard | `Dashboard` / `/y23/Admin/G-Bhaanu-Sai/Dashboard.php` | `/y24/Admin/G-Bhaanu-Sai/Dashboard.php` | `src/portal/pages/admin/DashboardPage.jsx` | `styles/admin-dashboard.css`; Y23 also `styles/dashboard-lists.css` | "System Overview" stat tiles (`.admin-stat-pill-card accent-{accent}`, `.stat-pill-main`, `.stat-pill-value`, `.stat-pill-body`); action list (`.admin-action-btn`; heading "Administration Tasks" in Y23, "Quick Actions" in Y24); Y23 "Registration Progress"; Y24 "Recently Updated Students". Y23 tiles open `StudentListDialog` (dashboard lists). Both years render `BulkDataPanel` and `AdminPresence`. |
| Students List | `Students` / `/y23/Admin/G-Bhaanu-Sai/Students.php` | `/y24/Admin/G-Bhaanu-Sai/Students.php` | `src/portal/pages/admin/StudentsPage.jsx` | `styles/admin-students.css` | Student table with filters (All Clusters, All Residencies), Add Student Profile, edit, reset password (`StudentLoginDialog`), and the record modal (`RecordModal`). Y23 adds exam results to the student data (`ExamResults`). |
| Faculty List | `Faculty` / `/y23/Admin/G-Bhaanu-Sai/Faculty.php` | `/y24/Admin/G-Bhaanu-Sai/Faculty.php` | `src/portal/pages/admin/FacultyPage.jsx` | `styles/admin-faculty-buckets.css` | Faculty allocations table: EMP ID, name, section, components (`.badge-component-tag`), course code. Allocate Faculty, edit, delete. |
| Course Buckets | `Buckets` / `/y23/Admin/G-Bhaanu-Sai/Buckets.php` | `/y24/Admin/G-Bhaanu-Sai/Buckets.php` | `src/portal/pages/admin/BucketsPage.jsx` | `styles/admin-faculty-buckets.css` | Bucket table (`.bucket-code-pill`, `.subject-code-tag`), Add Course Bucket, Bucket Detail Profile (`.clean-popup-*` in Y23), "Active in Portal" / "Active in Registration" labels. |
| Course Catalog | `Courses` / `/y23/Admin/G-Bhaanu-Sai/Courses.php` | `/y24/Admin/G-Bhaanu-Sai/Courses.php` | `src/portal/pages/admin/CoursesPage.jsx` | No page file. Shared `styles/admin-shell.css` and `styles.css` | Course table with bucket and credit filters, Add Course, course details (`.clean-popup-*` in Y23). |
| Reset Password | `Reset-Password` / `/y23/Admin/G-Bhaanu-Sai/Reset-Password.php` | `/y24/Admin/G-Bhaanu-Sai/Reset-Password.php` | `src/portal/pages/admin/ResetPasswordPage.jsx` | `styles/admin-reset-password.css` | Enter Student ID (`.admin-search-input`), "Account Verified" step, Reset Student Password, Confirm Credential Reset dialog (`.admin-confirm-dialog`). |
| Admin Accounts | `Admins` / `/y23/Admin/G-Bhaanu-Sai/Admins.php` | `/y24/Admin/G-Bhaanu-Sai/Admins.php` | `src/portal/pages/admin/AdminsPage.jsx` | No page file. Shared `styles/admin-shell.css` | Table of admin accounts. Add Admin Account, edit, delete, reset password (icon buttons with titles). |
| My Profile (admin) | `My-Profile` / `/y23/Admin/G-Bhaanu-Sai/My-Profile.php` | `/y24/Admin/G-Bhaanu-Sai/My-Profile.php` | `src/portal/pages/admin/AdminProfilePage.jsx` | `styles/admin-profile.css` | Admin ID and institutional details, Change Password (current, new, confirm). Y23 also has "Edit Contact Info" and uses `clean-popup-*` for some panels. |

Admin helper components (both years unless marked):

| Component | File | Notes |
|---|---|---|
| Record editor | `src/portal/pages/admin/RecordModal.jsx` | Uses the field definitions in `adminConfig.js` (Students, Faculty, Buckets, Courses, Admins). |
| Bulk import and export | `src/portal/pages/admin/BulkDataPanel.jsx`, `bulkImport.js`, `bulkExport.js` | Both years. Y23 also has `examImport.js` and `readTables.js` (exam results and reading Excel, Word and PDF tables). |
| Presence | `src/portal/pages/admin/AdminPresence.jsx` | Both years. |
| Student list dialog | `src/portal/pages/admin/StudentListDialog.jsx` | Y23 only (`clean-popup-*`, `dashboard-list-*`). |
| Student login dialog | `src/portal/pages/admin/StudentLoginDialog.jsx` | Both years. |

### 4.4 Other dialogs and screens

| Dialog | File | Year | Notes |
|---|---|---|---|
| Registration guidelines (after sign-in) | Y23: `src/portal/components/academic/RegistrationGuidelinesModal.jsx`; Y24: `src/portal/components/common/RegistrationGuidelinesModal.jsx` | Both | Numbered rules, an agreement checkbox, and a Proceed button that is enabled only when the checkbox is ticked (Y23 `.guidelines-proceed-btn.active` / `.disabled`; Y24 the same `agreed` state). See 4.5. |
| Password support | `src/portal/components/common/PasswordSupportModal.jsx` | Both | Help dialog for passwords. |
| Sign-out confirm | `src/portal/components/layout/PortalFooter.jsx` | Y24 only | Section 3.1. |

---

## 5. Components

Class names and key styles. Values are the winning values unless stated.

### 5.1 Buttons

See 4.1 for the two main buttons. Also:

| Class | Use | Key style |
|---|---|---|
| `.primary-btn` | Main action per area | See 4.1 |
| `.secondary-btn` | Second action | See 4.1 |
| `.reset-action-pill` | Reset, destructive-looking action | Red text on pale red, full radius |
| `.nav-item-btn` / `.nav-item-badge` | Top navigation items | 46–48 px high, 13–14 px; active is underlined |
| `.student-mobile-menu-btn` | Menu toggle on small screens | Icon button in the header |
| `.signout-button` | Sign out | Icon button in the header |
| `.summary-download-btn`, `.faculty-download-icon-btn`, `.admin-action-btn`, `.admin-primary-btn` | Download and admin actions | Named in the motion file for interaction only. Style lives in the page stylesheets. |
| `.text-btn`, `.back-to-login`, `.login-help a` | Text links styled as buttons | Interaction only in the motion file |

### 5.2 Inputs

| Class / element | Key style (both years unless stated) |
|---|---|
| `.login-form input` | Height 52 px; radius 14 px; padding `0 14px`; border `1px solid #e9e3d0`; background white; font 15.5 px. Focus outline `3px solid rgba(53,106,230,0.2)`, offset 2 px. |
| `.admin-text-input` | Height 44 px; padding-left 42 px (room for an icon), padding-right 14 px; border `1px solid #cbd5e1`; radius 8 px; font 14 px; background `#ffffff`; text `#0f172a` |
| `.admin-search-box`, `.admin-search-input` | Search field with leading icon; `.admin-search-box:focus-within` |
| `.admin-form-grid input`, `.admin-form-grid textarea`, `.admin-form-grid select` | Form grid in admin modals |
| Generic `input`, `select`, `textarea` (motion) | Colour, background, border, shadow 160 ms; `input:focus` outline above |
| `input[type="checkbox"]` (Y24 only) | 18 px square; radius 5 px; border `1.5px solid #a8a29e`; when checked `#d97706` with a white tick. Focus outline `2px solid #d97706`. |
| `.guidelines-native-checkbox`, `.guidelines-custom-checkbox` (Y23) | Custom box, 6 px radius; when checked `#d97706` |

### 5.3 Select (dropdown)

Component: `src/portal/components/common/Select.jsx` (identical in both years). Use it instead of a native `<select>`.

- Props: same as `<select>`: `<option>` children, `value`, `onChange` (reads `event.target.value`), plus `className`, `disabled`, `required`, `icon`.
- Markup: `span.portal-select` > `button.portal-select-button[role=combobox]` > `.portal-select-value` and `.portal-select-arrow` (ChevronDown, `#78716c`, rotates when open). The list is a fixed-position element with `.portal-select-list` and `.portal-select-option` items (`role=option`).
- Keyboard: Arrow Up and Down, Home, End, Enter and Space choose, Escape closes, Tab closes, typing letters jumps to the matching option (700 ms window).
- Opens upwards when there is not enough room below (max height 280 px).

Styles (identical in both years; Y23 in `styles/select.css`, Y24 in `styles/portal-shell.css`):

| Part | Value |
|---|---|
| `.portal-select-button:focus-visible`, `[aria-expanded="true"]` | Border `#d97706`; ring `0 0 0 3px rgba(217,119,6,0.14)` |
| `.portal-select-list` | Fixed; z-index 100000; background white; border `1.5px solid #ebdcc5`; radius 10 px; shadow `0 14px 34px -6px rgba(28,25,23,0.24)`; padding 5 px |
| `.portal-select-option` | Min-height 36 px (44 px on touch); padding `8px 10px`; radius 7 px; 13 px / 500; colour `#1e293b` |
| `.portal-select-option.active` | Background `#fef3c7` |
| `.portal-select-option.selected` | Text `#b45309`; weight 700 |
| `.portal-select-option[aria-disabled="true"]` | Text `#a8a29e` |
| Admin form selects | `.admin-form-grid .portal-select-button`: height 42 px, radius `--radius-md`, border `--border-strong`, focus border `#2563eb` with ring `rgba(37,99,235,0.12)` (Y23 in `admin-y24.css`; Y24 in `styles.css`) |
| Filter selects | `.admin-select-filter .portal-select` min-width 150 px; `.admin-filter-bar .portal-select` min-width 150 px; `.page-size-picker` min-width 76 px (Y23 `admin-y24.css`) |

### 5.4 Modals, dialogs and popups

| Element | Component / class | Key style |
|---|---|---|
| Overlay container | `OverlayPortal` (`src/portal/components/common/OverlayPortal.jsx`). Y23: default class `modal-portal-overlay`, locks body scroll (restores on close), closes on Escape. Y24: renders children into `document.body` only | Both mount into `document.body` |
| Centred backdrop | `.modal-backdrop-centered` | Fixed, full viewport. Background `rgba(15,23,42,0.52)` + blur 5 px (Y23) or `rgba(15,23,42,0.55)` + blur 4 px (Y24). Padding 16 px. Fade `modal-backdrop-in` 160 ms |
| Confirm dialog | `.admin-confirm-dialog` (with `.admin-confirm-header`, `-icon-wrap`, `-body`, `-summary-box`, `-row`, `-actions`) | Width 480 px; max-width `calc(100vw - 32px)` (Y23) or `92vw` (Y24); white; border none (Y23) or `1px solid #e2e8f0` (Y24); radius 18 px (Y23) or `--radius-xl` 16 px (Y24); shadow Y23 `0 25px 65px -12px rgba(0,0,0,0.35)`, Y24 `--shadow-2xl` (**undefined**). Animation: Y23 `globalModalFadeUp` 0.22 s; Y24 `modal-enter` 220 ms. The body scrolls on short screens (Y24). |
| Clean popup (Y23 only) | `.clean-popup-backdrop`, `.clean-popup-card`, `.clean-popup-header` (+ `.header-orange` `#ea580c`, `.header-indigo` `#4f46e5`, `.header-slate` `#1e293b`), `.clean-popup-header-icon` (38 px, radius 10 px, white 20%), `.clean-popup-header-text` (h3 16 px / 700; p 11.5 px), `.clean-popup-close-btn` (32 px circle), `.clean-popup-body` (padding `22px 24px`, gap 18 px), `.clean-popup-pill-grid` (2 columns, gap 14 px), `.clean-popup-pill-card`, `.clean-popup-pill-label`, `.clean-popup-pill-val`, `.clean-popup-pill-desc`, `.clean-popup-detail-row`, `.clean-popup-detail-label`, `.clean-popup-detail-value`, `.clean-popup-detail-box`, `.clean-popup-footer`, `.clean-popup-btn-action`, `.clean-popup-btn-dismiss` | Backdrop `rgba(15,23,42,0.5)`, blur 4 px, z 99999, fade 180 ms. Card `min(640px, 94vw)`, radius 18 px, white, same dialog shadow, card entrance 220 ms. Header background `#d97706`, white text, padding `16px 20px` |
| Guidelines modal | Y23: `.guidelines-modal-backdrop`, `.guidelines-modal-container` (radius 18 px), `.guidelines-modal-header` (gradient `#d97706` → `#b45309`), `.guidelines-modal-body`, `.guidelines-list`, `.guideline-item` (`-special` `#fefce8`), `.guideline-num` (`.dark` `#d97706`), `.guidelines-agreement-strip` (`#fefce8`), `.guidelines-checkbox-label`, `.guidelines-custom-checkbox` (`.checked` `#d97706`), `.guidelines-actions` (`#fafaf9`), `.guidelines-proceed-btn` (radius 9999 px; `.active` `#d97706` with `0 4px 14px rgba(217,119,6,0.3)`; `.disabled` `#e2e8f0`). Y24: Tailwind classes only (no `.guidelines-*` rules): `max-w-[940px]`, `rounded-2xl`, header `bg-gradient-to-r from-[#c25900] to-[#d97706]`, items with `h-6 w-6 rounded-full` numbers, `bg-amber-50/90` and `border-l-amber-500` on the special item | Y23 width `min(960px, 94vw)` (`modal-positioning.css`); Y24 `max-w-[940px]`, header `#c25900` → `#d97706`. Both: `role="dialog"` `aria-modal="true"`, labelled by the title. |
| Sign-out confirm (Y24 only) | Tailwind, in `PortalFooter.jsx` | `max-w-[420px]`, `rounded-2xl`, header `bg-amber-600`, confirm button `bg-amber-600` |

Modal positioning: `styles/modal-positioning.css` (Y23 only) sets the placement and mobile sizes for `.guidelines-modal-backdrop`, `.admin-confirm-dialog`, `.clean-popup-card`, `.guidelines-modal-container`, `.admin-modal`, `.drawer-header`, `.student-detail-drawer` and `.admin-modal footer`. Y24 places modals in `styles.css` and `portal-shell.css` (`.modal-backdrop-centered`, `.admin-confirm-dialog`, `.admin-confirm-row` …).

### 5.5 Tables

| Part | Class | Key style |
|---|---|---|
| Container | `.admin-table-container` (also `.my-preferences-table-wrap`) | Background white; border `1px solid #e2e8f0`; radius 16 px; shadow `--shadow-xs`; `overflow-x: auto`; width 100%. Y24's global rule hides scroll bars (`*` has `scrollbar-width: none`), except here and on `.my-preferences-table-wrap`, which keep a thin bar |
| Table | `.admin-data-table` | Width 100%; `border-collapse: collapse`; left aligned |
| Header cell | `th` in `.admin-data-table` | Padding `0.875rem 1.25rem`; uppercase; weight 700. Y23: 11 px, letter-spacing 0.06em, `#64748b`, background `#fbf5e6`. Y24: 12 px, letter-spacing 0.05em, `var(--text-muted)` |
| Sortable header | `.sortable-th` | Used in both years |
| Rows | `.admin-table-row`, `.admin-table-empty` | Empty-state row for "No faculty allocations found" and similar |
| Summary (My Preference) | `.summary-table`, `.summary-subject-sub`, `.summary-bucket-tag`, `.summary-bucket-tag-muted`, `.subject-meta-cell`, `.pref-cell-*`, `.component-tag-cell`, `.sub-ranked-grid`, `.sub-ranked-chip`, `.sub-chip-*` | Printable table, also exported as PNG |
| Subcomponent tables (Faculty Preferences) | `.subcomponent-tables`, `.subcomponent-table-wrap`, `.subcomponent-table`, `.tier-header`, `.tier-title`, `.table-caption` | Locked and active tiers: `.subcomponent-tier-locked`, `.subcomponent-tier-active` |
| Exam tables (Y23) | `.exam-table`, `.exam-table-wrap`, `.exam-term`, `.exam-terms`, `.exam-source`, `.exam-discrepancy`, `.exam-note` | `styles/exam-results.css` |
| Dashboard list table (Y23) | `.dashboard-list-table`, `.dashboard-list-card`, `.dashboard-list-body`, `.dashboard-list-search`, `.dashboard-list-tools`, `.dashboard-list-count`, `.dashboard-list-download`, `.dashboard-list-empty` | `styles/dashboard-lists.css` |

Tables scroll sideways inside their box. The page itself never scrolls sideways.

### 5.6 KPI tiles and stat cards

| Tile | Year | Classes | Key style |
|---|---|---|---|
| Curriculum metrics (Y24) | Y24 | `.curriculum-metrics-grid` > `.metric-box` (`.metric-title`, `.metric-number`) | `.curriculum-metrics-grid .metric-box` (in `styles/academic-overview.css`, with a mobile override in `platform-responsive.css`); `.metric-box .metric-title` (`text-transform: capitalize`). Number colours are Tailwind (`text-blue-600`, `text-emerald-600`, `text-purple-600`) |
| Curriculum KPIs (Y23) | Y23 | `.curriculum-kpis-grid` (4 columns, `grid-cols-4 gap-4`) | Layout only. Tile styling comes from the admin/dashboard classes |
| Exam KPIs (Y23) | Y23 | `.exam-kpis`, `.exam-kpis-compact`, `.exam-kpi`, `.exam-kpi-blue` / `-green` / `-purple` / `-red` / `-amber` | `.exam-kpi`: padding `0.85rem 1rem`; border `1px solid #e2e8f0`; radius 0.5rem; background `#f8fafc`; centred. Value colours: blue `#1d4ed8`, green `#047857`, purple `#7e22ce`, red `#b91c1c`, amber `#b45309` |
| Admin stat tiles (both) | Both | `.admin-stat-pill-card` with `accent-{name}`; `.stat-pill-main`, `.stat-pill-category`, `.stat-pill-value`, `.stat-pill-body`, `.stat-pill-icon-circle` | `.admin-stat-pill-card` has `will-change: transform, box-shadow` (motion). Accent colours are set per `accent-*` class in `styles/admin-dashboard.css` (for example `.page-shell-admin .admin-stat-pill-card.accent-blue`, `.accent-indigo`) |
| Metric pill and chip | Both | `.metric-pill`, `.metric-chip`, `.clickable-metric-pill` | Defined in the stylesheets (`motion-interactions.css` lists `.metric-pill` and `.metric-chip` for transitions), but no component uses them in either year. Do not rely on them without checking. |

Status of the old "KPI tile" docs: the old docs did not describe any tile. This section is the first record.

### 5.7 Status pills and badges

Only the classes listed here have CSS in either year.

| Class | Year | Key style | Use |
|---|---|---|---|
| `.badge-residency` | Both | 11 px / 600; padding `2px 8px`; background `--surface-subtle`; text `--text-body`; border `1px solid --border-default`; radius full | Hosteler, Day Scholar |
| `.badge-cluster` | Both | 11 px / 700; padding `2px 8px`; background `#fefce8`; text `#92400e`; border `1px solid #fde68a`; radius full | Cluster label |
| `.badge-component-tag` | Both | 20 × 20 px; radius xs; 10 px / 700; background `#fefce8`; border `#fde68a`; text `#92400e` | Component letter L, T, P, S |
| `.subject-code-tag` | Both | `--text-xs` / 700; padding `2px 6px`; background `#fefce8`; text `#92400e`; border `1px solid #fde68a`; radius xs | Course code |
| `.bucket-code-pill` | Both | Scoped: only under `.subject-selection-page` and `.preference-subject-head` | Bucket code |
| `.exam-status` + `.exam-status-pass` / `-fail` / `-none` | Y23 only | `.exam-status`: inline-block, `0.1rem 0.45rem`, radius 999 px, 0.7 rem / 700, nowrap. Pass `#dcfce7` / `#166534`; fail `#fee2e2` / `#991b1b`; none `#f1f5f9` / `#475569` | Exam result |
| `.selected-indicator-pill`, `.pref-saved-pill`, `.comp-pill`, `.rank-badge`, `.cohort-chip` | Both | Defined in the page stylesheets | Selection and ranking indicators |
| `.form-feedback-pill` | Both | Padding `0.75rem 1rem`; radius 8 px; 12 px / 600 | Inline form message |
| `.status-pill`, `.badge-complete`, `.badge-pending`, `.badge-action` | **Neither** | No CSS rule exists. Y24's `FacultyPreferences.jsx` uses `status-pill` once; it is unstyled | The old Y24 doc describes these, but they are not in the code. Either add the rules (green Complete, amber Pending, grey Action required) or remove the names from the docs. |

### 5.8 Password inputs and rules

| Part | File / class | Key style |
|---|---|---|
| Field | `src/portal/components/common/PasswordInput.jsx`, `.password-field` | Input plus a Show/Hide button inside the field. Button: absolute, right 10 px, spanning the field's height; text colour `var(--green)` (`#356ae6`), weight 700, 14 px. Y23 adds an Eye/EyeOff icon (16 px) with text "Show"/"Hide", and `aria-pressed` and `title`. Y24 is text only, with `aria-pressed`. |
| Rules list | `src/portal/components/common/PasswordRules.jsx` (rules from `src/portal/utils/validation.js`) | `ul.grid` (two columns at ≥640 px), `text-xs`, `aria-label="Password rules"`. Met rule: `font-semibold text-emerald-700` with "✓". Unmet rule: `text-slate-500` with "○". Updates while typing. |

### 5.9 Feedback messages

| Class | Use | Key style |
|---|---|---|
| `.admin-feedback-banner` (+ `.feedback-success` / `.feedback-error`) | Page-level message, `role="alert"` for errors | Padding `14px 18px`; radius 12 px; 14 px. Green for success and red for error (old Y24 doc; the success and error colours are defined in `styles.css` at `.feedback-success` and `.feedback-error`). Hidden after 7 seconds (old docs). |
| `.form-feedback-pill` (+ `.form-message.success`) | Inline form message | Padding `0.75rem 1rem`; radius 8 px; 12 px / 600 |
| `.form-error` | Sign-in and form error | Padding `10px 12px`; border-left `3px solid #356ae6`; background `#fef08a`; text `#854d0e`; 12 px |
| `.admin-status-toast` | Toast message in admin | Used in both years' components; **no CSS rule exists**, so it is unstyled |

### 5.10 Brand and logo

| Part | Y23 | Y24 |
|---|---|---|
| Component | `src/portal/components/common/Brand.jsx` (base64 logo from `logoBase64.js`, falls back to `/assets/klef-logo.png`) | `src/portal/components/common/Brand.jsx` (uses `/assets/klef-logo.png` directly) |
| Logo, sign-in | `.brand-logo` 63 px high, max 215 px wide, padding `4px 8px`, white background, radius 8 px, shadow `0 2px 6px rgba(0,0,0,0.16)` | Same |
| Logo, top bar | `.topbar .brand-logo` 42 px high, max 145 px, padding `3px 5px`, radius 6 px, shadow | Same (base rule; Y24's `.topbar .brand-logo` is not changed) |
| Name | `.brand strong` 13.5 px / 700 | Same |

### 5.11 Other shared components

| Component | File | Notes |
|---|---|---|
| Page heading | `src/portal/components/common/PageHeading.jsx` | `.page-heading` > `.heading-main` (`p.eyebrow` kicker, `h1`, `p.heading-description`) and `.heading-aside`. |
| Overlay portal | `src/portal/components/common/OverlayPortal.jsx` | See 5.4. |

---

## 6. Differences between Y23 and Y24

### 6.1 Features only in one year

| Feature | Y23 | Y24 |
|---|---|---|
| Exam results (CGPA, credits, courses passed, not-cleared, value-added tiles; exam tables; pass/fail status) | Yes: `src/portal/components/ExamResults.jsx`, `styles/exam-results.css`; used by `AcademicOverview.jsx`, `StudentsPage.jsx`, `BulkDataPanel.jsx`; server in `src/lib/exam-results.js` and `portal-api/[resource]/route.js` | No |
| Exam import from spreadsheet and documents | `src/portal/pages/admin/examImport.js`, `readTables.js` | No |
| Dashboard lists (click a dashboard tile to see the list, search, download) | `src/portal/pages/admin/StudentListDialog.jsx`, `styles/dashboard-lists.css` | No |
| Faculty directory PDF | In `FacultyDirectory.jsx` (jsPDF, autotable). Header band navy `#26364A` (38, 54, 74); cream `#fdf8ee`/`#f7f0e1` table | In `src/portal/services/facultyDirectoryPdfService.js`, used by `FacultyPreferences.jsx` and `FacultyDirectory.jsx`. Header band amber `#d97706`; `#fffbeb`; `#fcd34d` |
| Global sign-out confirm in the footer | No | Yes (`PortalFooter.jsx`) |
| Global tick box | No | Yes (`input[type="checkbox"]`, `portal-shell.css`) |
| `.metric-box` KPI tiles | No | Yes (`AcademicOverview.jsx`) |
| Recently Updated Students on the admin dashboard | No | Yes (per `DashboardPage.jsx`) |
| Clean popup system (`.clean-popup-*`) | Yes (`styles/clean-popup-modal.css`) | No |
| Guidelines modal styles (`.guidelines-*`) | Yes (`styles/guidelines-modal.css`) | No (Tailwind classes only) |
| Modal positioning file | Yes (`styles/modal-positioning.css`) | No |
| `select.css` imported separately | Yes (`styles.css` line 6084) | No (same rules inside `styles/portal-shell.css`) |
| `admin-y24.css` (imported by Y23's `Admin.jsx`) | Yes | No |
| Motion section "universal capitalisation" and `.nav-item-btn:active` scale 0.99 | Yes (`motion-interactions.css` section 10) | No (Title Case rule lives in `styles.css` instead) |
| Scroll-bar rules for admin pages (`html:has(.admin-shell)` etc.) | No (scroll bars thin) | Yes: hidden on admin pages and popups; `*` scroll bar width `none` |
| Zoom at very large screens (2200 px and 3000 px) | No | Yes (`platform-responsive.css`) |
| Login panel short-screen rule (`max-height: 760px`) | No | Yes |
| Logo: base64 with fallback | Yes | No (`/assets/klef-logo.png` only) |
| `OverlayPortal` scroll lock and Escape | Yes (locks body scroll, Escape closes) | No (portal only) |
| Password Show/Hide icon | Yes (Eye icon, text) | No (text only) |
| Semester label in header | "Academic Semester 8" | "ACADEMIC SEMESTER 6" |
| Cluster page layout | `.cluster-fit-*` (fit card, cohort pill, back button) | `.cluster-tracks-*`, `.cluster-badge-*`, `.cluster-notice` |
| Subject-selection title | "Course Bucket Selection" | "Bucket-Wise Course Selection" |
| Route structure | Deep routes for bucket and course: `…/Subject-Selection/{bucket}/{code}.php`, `…/Faculty-Preferences/…` | One segment per page: `…/{Page}.php` |
| Admin route guard | `AdminRoute` redirects non-admins | `Admin` route, checks `isAdmin` in the page |

### 6.2 Style differences

| Element | Y23 | Y24 |
|---|---|---|
| Background | `#fcf1da` | `#fdf8ee` |
| Primary button | Blue `#2563eb` | Amber `#d97706` |
| Top bar | `#26364A` solid | `rgba(15,23,42,0.82)` |
| Active nav text (desktop) | Amber `#b45309` | Blue `#2563eb` |
| Table header | `#fbf5e6` background, 11 px | No background, 12 px |
| Dialog and popup radius | 18 px | 16 px (`--radius-xl`) |
| Dialog shadow | `0 25px 65px -12px rgba(0,0,0,0.35)` | `--shadow-2xl` (undefined) |
| Nav icons | 16 px | 18 px |
| Login panel padding | `60px 48px` | `24px 48px` |
| Footer | Plain `<footer>` | `.portal-footer` grid |
| Page padding (`.content`) | Same (24 px 36 px 48 px) | Same |

Both years share the same tokens except the two background values in 2.2, the same `Select` component and the same motion tokens.

---

## 7. Rules for future changes

### 7.1 Rules

1. **Do not change tokens per page.** Change a token in `styles.css` (or `:root` in `styles/motion-interactions.css`) only for every screen that uses it, and record the change in this file. A page must not redefine `--deep`, `--green`, `--wash`, `--radius-*`, `--shadow-*` or `--motion-*`.
2. **Keep each year's CSS scoped to its routes.** Y23 rules must not affect Y24 pages, and the reverse. In the merged frontend, year-only stylesheets must be imported only by that year's route tree, or wrapped in a year root class set by the route layout (for example `.year-y23` and `.year-y24`). The two background values in 2.2 are year-scoped, so they must be set on the year root, not on `:root`.
3. **Reuse the components in section 5.** New parts start from `.primary-btn`, `.secondary-btn`, `Select`, `PasswordInput`, `PageHeading`, `OverlayPortal` and the table and dialog classes. Do not add a new colour.
4. **Use the shared tokens for new code.** Tailwind colour classes (`amber-600`, `slate-500`) are used in several files today. For new code, prefer the tokens in 2.1.
5. **Do not add rules for classes that have no owner.** Check section 5.6 and 5.7 before using `metric-pill`, `metric-chip`, `status-pill` or `badge-*`. They are listed as unused or unstyled.
6. **Define any token you use.** `--shadow-2xl` is missing today. Add it to the shared tokens, or change the rule.
7. **Check every change at the widths in section 2.7**, plus a phone turned sideways, and with the keyboard alone.

### 7.2 Steps for adding Y25

1. **Routes.** In `src/portal/utils/routes.js`, set a new `HOME` (for example `/y25/GBS.php`) and `ADMIN_HOME`. Keep `pageSegments` identical unless Y25's pages differ, and note any difference in section 6.
2. **Route table.** In `src/portal/app/routes.jsx`, add the Y25 sign-in, developer, admin and student routes under the `/y25/` prefix. Use the Y24 route shape (one page segment) unless Y25 needs deep links.
3. **Year root and styles.** Create a year root class (for example `.year-y25`) and a `styles/y25/` folder, or a scoped section at the end of `styles.css`. Put Y25-only values in that scope only. Import the shared foundations (section 2) and do not copy their values.
4. **Tokens.** Start from section 2. Add a row to 2.2 for each year-specific value.
5. **Shell text.** Update the semester label in `PortalShell.jsx` (currently hard-coded in both years) and the footer in `PortalFooter.jsx`.
6. **Screens.** Add Y25's screens to section 4 with the same columns: screen name, URL path, page component file, stylesheet, what is on it.
7. **Differences.** Record every feature and style that Y25 has and the others do not, in section 6.
8. **Check.** Run the phone, tablet, laptop, large-monitor and sideways-phone checks (section 2.7), the keyboard-only check, and a reduced-motion check. Confirm Y23 and Y24 pages are unchanged.
9. **Accessibility.** Update section 8 for Y25.

---

## 8. Accessibility

Target: WCAG 2.2 level AA. Not formally audited, so full conformance is not claimed. This section combines `docs/ACCESSIBILITY.md` from both repos. The two files are nearly identical; the differences are noted.

### 8.1 What is supported

| Area | Support | Source |
|---|---|---|
| Screen sizes | Laid out for phones, tablets, laptops and large monitors. Y24 says it was checked from 320 px to 4K. Pages do not scroll sideways; wide tables scroll inside their box. | Both docs |
| Touch | On touch screens, buttons, fields and list entries are at least 42 px high (`@media (pointer: coarse)`: `.nav-item-btn` 42 px, inputs 42 px; dropdown options 44 px) | Both docs; code |
| Dropdowns | `Select` is a combo box with a listbox: arrow keys, Home, End, Enter, Space, Escape, Tab, and typing the first letters. Announces the active option (`aria-activedescendant`). | Both docs; `Select.jsx` |
| Dialogs | Marked as dialogs (`role="dialog"`, `aria-modal="true"`). Most close with Escape. Content scrolls on short screens so buttons stay reachable (Y24). | Both docs; code |
| Messages | Error banners use `role="alert"`. Messages disappear after 7 seconds. | Both docs |
| Forms | Labels on fields. Password rules update while typing. | Both docs |
| Motion | Animations and transitions are switched off when the device asks for reduced motion. | Both docs; `motion-interactions.css` |
| Zoom | Browser zoom is not blocked. | Both docs |

### 8.2 Known gaps

Both years:

- Keyboard focus is not always kept inside an open dialog.
- Messages that disappear after 7 seconds may be too quick for some people.
- In some admin tables, opening a record by clicking its row works only with a mouse. The buttons at the end of the row work with the keyboard.
- Scroll bars are hidden in places, so it is less obvious that a page continues.
- The PDF and PNG downloads are not tagged for screen readers. The same information is on the page.
- Colour contrast has not been measured everywhere.

Y23 only:

- Success messages are not always announced to screen readers.
- Colour contrast has not been measured on the navy header and the blue links.

Y24 only:

- The Y24 doc says messages are announced by screen readers "in most places". The Y23 doc lists success messages as not always announced; the Y24 doc has no such entry.

### 8.3 Reporting problems

Each repo's `ACCESSIBILITY.md` gives the same contact address for problems: email the address listed there with the page, device and browser, and what happened. If a problem stops a student from making their choices, the department can help directly. The address is in both files; keep it there rather than copying it here.

---

## 9. Corrections to the old docs

The old `docs/DESIGN.md` files were checked against the code. These entries were wrong and have been corrected above:

| Old doc | Old claim | What the code does |
|---|---|---|
| Y23 | Background `#fdf8ee` | `#fcf1da` (`--subject-bg`, `--surface-base`) |
| Y23 | Main button is navy with a blue edge | Primary button is brand blue `#2563eb`, hover `#1d4ed8`, white text, transparent border |
| Y23 | Header navy `#24344d` | Header is `#26364A` (solid); `#24344d` is `--institution-navy` used for `--deep` |
| Y23 | Table headers `--pale` `#fbf3e2` | `.admin-data-table th` is `#fbf5e6` |
| Y23 | Buttons 6 px radius | Primary is 8 px (`--radius-md`); secondary 6 px |
| Y23 | Y24 | Header `#24344d`, slightly see-through | Header is `rgba(15,23,42,0.82)` |
| Y24 | Active menu item amber | Desktop active item is blue `#2563eb`; amber only at ≤960 px |
| Y24 | `.status-pill` and `.badge-*` with Complete, Pending and Action styles | No CSS for them in either year |
| Y24 | Main buttons amber | Correct: `#d97706` (final rule) |
| Both | `@import` for fonts is dropped by the build, so fonts never load | The `@import` is present on line 1 of `styles.css` in both repos. Whether the build drops it was **not verified** here (no build was run). Check the served CSS before relying on either statement. |
| Both | Dropdown `Select` opens upwards when there is no room | Correct (`Select.jsx`) |
| Both | Faculty Directory PDF "two versions" | Y23 has one builder (`FacultyDirectory.jsx`, `handleDownloadPdf`) with two modes, `student` and `entire`. Y24's `facultyDirectoryPdfService.js` has two A4 document builds (lines 37 and 182). |

Other statements from the old docs that were **not re-checked** against the code in this pass, and are kept as the old docs wrote them: the link preview (CSE-2 logo on white, 1200 × 630); the My Preference PNG logo being added only for the download (Y24); the table widths and screen-size behaviour notes in the Y24 table at 640, 768, 900 and 1000 px. Verify these before relying on them.

---

## 10. Summary

1. This file is the visual contract for the Y23 (4th year, `/y23`) and Y24 (3rd year, `/y24`) student and admin portals, which keep their current look when merged; Y25 comes later.
2. It records the shared tokens (colour, font, spacing, radius, shadow, breakpoints, motion) with the exact values from the cascade, and lists the two year-specific values side by side.
3. It maps each screen (student and admin), its URL, page file and stylesheet, plus the layouts for the shell, sign-in and admin shell.
4. It lists the components (buttons, inputs, Select, dialogs and popups, tables, KPI tiles, status pills, password inputs, feedback) with class names and key styles, and the differences between the two years.
5. It gives the rules for future changes, the steps for adding Y25, the merged accessibility notes, and the corrections to the old docs, including the undefined `--shadow-2xl` and the unstyled `.status-pill` and `.badge-*` names.
