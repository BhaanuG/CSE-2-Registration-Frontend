# CSE-2 Registration Frontend

Next.js 16 frontend for the KL University CSE-2 registration portals.

## Routes

| Route | What |
|---|---|
| `/` | Student sign-in. The first two digits of the 10-digit ID pick the year (`23` or `24`) and the page signs in through that year's API. |
| `/y23/4-2/...` | Y23 student portal |
| `/y24/3-2/...` | Y24 student portal |

Each year's own sign-in address (`/y23/4-2/GBS.php`, `/y24/3-2/GBS.php`) sends the visitor to `/`, or on to their portal if they already have a session.

## Layout

- `src/app`: Next routes and layouts. `src/app/SignIn.jsx` is the student sign-in.
- `src/shared`: code and styles used by both years (`styles/` holds tokens and shared stylesheets).
- `src/years/y23`, `src/years/y24`: each year's pages, course logic and year-only styles.

See `DESIGN.md` for the look and `OPEN-QUESTIONS.md` for open points.

## Run

```
cp .env.example .env      # set NEXT_PUBLIC_API_BASE (empty in dev means http://localhost:4000)
npm install
npm run dev
npm run build
```
