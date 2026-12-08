# Open questions (frontend)

| Year | File:line | What | Question |
| --- | --- | --- | --- |
| Y23, Y24 | src/years/y23/portal/services/registrationService.js:34, src/years/y24/portal/services/registrationService.js:34 | The saved `lastRoute` now starts with the year prefix (`/y23/4-2/...`, `/y24/3-2/...`). Routes stored before the move (`/4-2/...`, `/3-2/...`) are rewritten on load with the prefix so "resume where I left off" keeps working. | Does the backend validate `lastRoute` (e.g. must start with `/4-2/`)? If so it must accept the prefixed form. Without the rewrite Y24 would loop between the sign-in page and a stale route. |
| Y23 | src/years/y23/portal/pages/Login.jsx:32 | Resume only happens when `lastRoute` starts with `/y23/4-2/{username}/`. | Unchanged logic, just the prefix. Confirm that is wanted. |
| Y24 | src/years/y24/portal/context/AuthContext.jsx:27 | The sign-in page check was `["/", HOME]`. `/` is now the year picker, so it is `["/y24", HOME]`. | OK? |
| Y24 | src/years/y24/portal/app/routes.jsx:117,140 | The old `/KLEF/...` redirect is now `/y24/KLEF/...` to `/y24/...`. Old bookmarks on the previous domain no longer map, because the prefix is new. | Drop it? |
| Y23, Y24 | package.json | One `react-router` for both: Y23's `^8.5.2` (Y24 was on `^7.18.6`). One `typescript` ^5.7 (Y24 was 6.0.3) and `@types/node` ^22 (Y24 was 24). | Y24 now runs on react-router 8. It built and served, but a full click-through of Y24 against the real API has not been done. |
| Y24 | public/favicon.ico (Y24 repo HEAD) | Y24's tracked `favicon.ico` is a 131-byte Git LFS pointer, not an image. It was not copied. Y24 pages now use `/y24/favicon.png` for icon, shortcut and apple icon. | OK? The picker and Y23 pages use Y23's `favicon.ico`. |
| Y24 | figma-image-loader.js, next.config.mjs (Y24) | Y24 configured a custom `next/image` loader, but no portal file uses `next/image`. Not copied. | Confirm it can stay out. |
| Y23, Y24 | .figma/make/[asset]/route.js (both) | The `.figma/make/[asset]` route reads files that are not tracked and nothing in the UI links to it. Dropped. Only `.figma/make/site.json` is kept (the layouts read it). | OK? |
| Y23 | next.config.mjs (Y23) | Y23 redirected `/` and `/login` to `/4-2/GBS.php`. `/` is now the picker. `/login` has no equivalent; `/y23` already lands on the sign-in page through the portal's catch-all route. | Add a `/login` redirect? |
| Y23 | src/app/y23/[[...slug]]/page.jsx | Y23's catch-all page is server-rendered on demand (as before). Y24's is static (as before, plus `/y24` itself is served by the same page). | Make Y23 static too? Not changed. |
| Y23 | src/app/y23/layout.jsx | The page description says "Semester 8, 2026-27 Even" while the picker and routes say 4-2. | Copy unchanged from Y23. Update? |
| Y24 | src/years/y24/portal/pages/Login.jsx:67 | The sign-in page says "Semester 6, Even semester" while routes say 3-2. | Copy unchanged from Y24. Update? |
| Y23, Y24 | src/shared/request.js | `NEXT_PUBLIC_API_BASE` is read at build time. If it is empty in production the requests go to the frontend's own origin and fail. | Set it in the Vercel project before building. |
| Y23, Y24 | next.config.mjs | Y24 had no security headers; the single config now sends Y23's (`frame-ancestors 'none'`, `X-Frame-Options`, `nosniff`, `Referrer-Policy`) on every page. Y24's `allowedDevOrigins` (a private LAN address) was dropped. | OK? |
| Y23, Y24 | src/years/*/styles/styles.css | Tailwind v4 scans the whole project, so each year's CSS also contains utilities used by the other year. Same class names and rules, no visible effect. | Fine, or restrict with `source(...)`? |
