# Design: one look for the whole portal

Y23 and Y24 share one look. Y23's newer styles are the base. Only content differs between the years.

## 1. Where the styles live

| Location | What it holds | Used by |
|---|---|---|
| `src/shared/styles/tokens.css` | All design tokens (`:root` variables, including `--shadow-2xl`) | everything |
| `src/shared/styles/styles.css` | Tailwind, base elements, sign-in, shell, buttons, forms, tables, modals; imports the files below | sign-in pages, Y23, Y24 |
| `src/shared/styles/portal-shell.css`, `select.css`, `motion-interactions.css`, `platform-responsive.css` | Top bar, navigation, footer, dropdown, motion, responsive rules | all |
| `src/shared/styles/academic-overview.css`, `subject-selection.css`, `faculty-preferences.css`, `faculty-directory.css`, `my-preferences.css`, `student-profile.css`, `developer-page.css` | Student screens | Y23, Y24 |
| `src/shared/styles/admin-*.css` | Admin shell, dashboard, lists, forms, profile, reset password, year switch | Y23, Y24 |
| `src/years/y23/styles/year.css` | Y23-only screens: cluster page, guidelines modal, clean popups, modal positioning, exam results, dashboard lists | Y23 |
| `src/years/y24/styles/year.css` | Y24-only screens: cluster page, curriculum and counselor overview, bucket pills, a few small profile and course rules | Y24 |

Each layout imports the shared stylesheet first and then its year sheet, so a year sheet can only add rules for its own screens. A year page loads with a full page load, so one year's sheet never sits on the other year's pages.

## 2. Tokens (final values)

Colour: navy `#24344d` (`--deep`), blue `#356ae6` (`--subject-blue`, focus ring), page background `#fcf1da` (`--subject-bg`), surface `#ffffff`, text `#263449`, muted `#66758a`, border `#f3eedf`, divider `#e9e3d0`. Brand blue `#2563eb` (hover `#1d4ed8`) is the primary button. Amber `#d97706` / `#b45309` is the dropdown focus, the active navigation item and the badges. Header bar: solid `#26364A`.

Fonts: DM Sans (body), Newsreader (headings). Inter and Cormorant Garamond are loaded by the root layout.

Type scale `--text-xs` 12 px to `--text-4xl` 36 px. Spacing `--space-1` 4 px to `--space-12` 48 px. Radius `--radius-xs` 4, `-sm` 6, `-md` 8, `-lg` 12, `-xl` 16, `-full` pill.

Shadows: `--shadow-xs` to `--shadow-xl` as before, and `--shadow-2xl: 0 25px 65px -12px rgba(0,0,0,0.35)` (new: it was used by dialogs but never defined). Motion tokens `--motion-fast` 160 ms and `--motion-ease`.

## 3. Shared screens and components

- **Sign-in** (`/`): two-column card (brand and intro on the left, form on the right), `login-*` classes. Student ID input 52 px high, primary button full width, error text in `.form-error`.
- **Shell**: 62 px solid navy top bar (brand, title, account badge, sign-out), 48 px navigation row, content max width 1480 px with `24px 36px 48px` padding, thin footer.
- **Buttons**: primary blue, secondary white with divider border, 8 px radius.
- **Dropdown**: `Select` component, amber focus ring, 5 px list padding.
- **Tables**: 11 px uppercase header on `#fbf5e6`.
- **Dialogs**: 18 px radius, `--shadow-2xl`.
- **Admin**: same shell as the student portal, plus the Y23 / Y24 switch in the top bar (pill control, the current year is white, a year without a session is dimmed).

## 4. What differs between the years

Only content. The look of a screen is the same in both years.

| Screen or feature | Y23 | Y24 |
|---|---|---|
| Exam results (KPI tiles, tables, pass/fail pills) and admin exam import | Yes | No |
| Dashboard lists (click a tile to see the list, search, download) | Yes | No |
| Admin pagination bar | Yes | No |
| Cluster page | `.cluster-fit-*` (fit card, cohort pill) | `.cluster-tracks-*`, `.cluster-badge-*` |
| Overview | Counselor and KPI blocks of Y23 | Curriculum metric tiles (`.metric-box`) and counselor panel |
| Guidelines modal | `.guidelines-*` styles | Tailwind classes in the component |
| Routes | Deep routes for bucket and course | One segment per page |
| Semester label | Semester 8 | Semester 6 |

## 4a. Changes made by the unification

These Y24 values were replaced by the Y23 ones: page background `#fdf8ee` to `#fcf1da`; primary button amber to blue; top bar translucent to solid navy; active navigation text blue to amber; table header without background to `#fbf5e6`; dialog radius 16 px to 18 px; navigation icons 18 px to 16 px; login panel padding `24px 48px` to `60px 48px`; footer grid with sign-out confirm styling to the plain footer; Y24's global Title Case rule, hidden admin scroll bars, large-screen zoom and global tick box were dropped.

## 5. Rules for future changes

1. A new colour, size or shadow becomes a token in `tokens.css` first.
2. A rule that both years need goes in `src/shared/styles`. A rule for a screen that exists in one year goes in that year's `year.css`.
3. Do not restyle a shared class inside a year sheet. If one year needs a different look, that is a design decision to record here.
4. Y25 gets `src/years/y25/styles/year.css` for its own screens only.

## 6. Accessibility

Focus rings use `--subject-blue` on buttons, links, inputs and selects. Dialogs use `role="dialog"` and `aria-modal`. The sign-in form has real labels, the year switch uses `aria-pressed` and `aria-disabled` with a title, and the password toggle has an accessible name. Known gap: the Y24 guidelines modal still relies on Tailwind classes and has not been re-checked for contrast.
