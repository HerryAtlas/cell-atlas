# Real-browser lesson smoke tests

After `pnpm build`, run `pnpm test:models` for both the Vite web gallery and
the portable document. It checks 14 WebGL scenes, 59 parts, animation pixels,
pause, replay, pointer controls, captions and phone width. Results are in
`tests/browser-results/procedural/`. The test uses the Playwright package in
this folder or PLAYWRIGHT_MODULE and the optionally provided BROWSER_EXECUTABLE.

`node tests/browser/specimen-access.mjs` verifies old links and short links,
closes the original tab, stops its own loopback server and reopens all 14
models from the browser cache. Pass the standalone HTML file as the first
argument to check it without a network connection as well.

`node tests/browser/main-gallery.mjs` checks all seven opening movements at desktop
and phone widths, including onboarding, chapter navigation, orbit/zoom, WebGL errors
and division playback. Screenshots and a report are written to
`tests/browser-results/opening/`. Inspect them alongside the section-model gallery;
the opening scene uses its own camera and post-processing.

`node tests/browser/model-gallery.mjs` additionally checks all fourteen built
models at 1440×1000 and 390×844, exercises orbit/zoom, checks WebGL and console
errors, and saves screenshots plus `report.json` in `tests/browser-results/models/`.
Inspect those screenshots for framing, structure visibility and label overlap;
successful loading alone does not establish visual quality. Use the same browser
setup and `BROWSER_EXECUTABLE` below. `pnpm test` also checks production model
geometry, animation transforms, membrane orientation and rendering budgets.

`pnpm test:browser` runs transport, FRAP and the plugin integration suites in real
desktop and mobile browsers. FRAP covers both chapter entry links, actual ROI
raycasting, four-step completion, curve comparisons, repeated runs, draft/answer
reloads, reduced motion, switching lessons on the same shell, and isolated
restart/clear behavior. To run only that lesson, use `node tests/browser/frap-smoke.mjs`
with the same browser environment variables described below.

`pnpm test:plugin` runs only plugin integration. It loads the actual built
`client.js` using a minimal DSH loader/slot adapter and real React 18 StrictMode.
It does not reimplement the course, renderer or plugin UI. On desktop and mobile
it completes both lessons through SectionModelViewer, reloads the plugin during
each experiment, verifies separate saves, reopens completed review and clears
FRAP without changing transport. It also checks Escape, focus restoration,
unrelated host controls and actual canvas picking. All external requests are
blocked and asserted absent, including Netlify. This validates the bundle's
browser integration; it does not launch or replace the installed DSH desktop app.

Installed DSH validation (2026-10-29, Windows): both lessons reached completion
through the actual client UI, including canvas identification and target experiments.
A full app exit/relaunch retained transport's ATP 0 / gradient 60 result and FRAP's
40 / 100 result (plateau 52, half-time 3.47) independently. Transport's partial ordering
also survived closing/reopening the plugin. Existing records were retained. Ctrl+R did
not reload this installed client, so persistence was checked with a full restart.
The desktop overlay now reserves 40 px for DSH native controls; the browser host also
checks that lesson actions and the textbook fit below that reserved strip.

This optional development suite uses Playwright with a real WebGL2 browser and the built docs page. It is independent from the mocked UI unit tests and adds no public-site runtime dependency.

## Setup and run

From the repository root, with Node 20+ and pnpm:

~~~sh
pnpm install
pnpm build
pnpm build:demo
pnpm --dir tests/browser install
pnpm --dir tests/browser exec playwright install chromium
pnpm test:browser
~~~

Alternatively use an installed Edge/Chrome executable. In PowerShell:

~~~powershell
$env:BROWSER_EXECUTABLE = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
pnpm test:browser
~~~

BROWSER_CHANNEL can select a Playwright-supported installed channel when BROWSER_EXECUTABLE is absent. PLAYWRIGHT_MODULE optionally points to an existing absolute Playwright package directory.

## Coverage

- Desktop 1440x960 and mobile 390x844, each in a fresh browser context.
- Standalone `guide.html` usage page loads on both viewports.
- Four-page onboarding reaches the new complete lesson guide and the controls page.
- Real canvas clicks/raycasting, mobile model peek and return to the lesson.
- Restart confirmation, cancel, Escape, confirmed reset and history notice.
- Target experiment versus free exploration; parameter changes invalidate completion.
- Completion requires every stage; completed lessons remain reviewable.
- Console/page errors fail the run. Missing browser or WebGL2 fails rather than silently skipping.

The test binds a temporary server to 127.0.0.1 and closes it with the browser. It invokes no AI or memory service. Screenshots go to ignored tests/browser-results/. Canvas click coordinates intentionally assume the current lesson camera and the two stated viewports; update them if the camera/layout changes.

Playback regression also checks slow/normal automatic dwell, rate-band status, invalidation on edits, and live reduced-motion preference changes.

Persistence coverage includes actual reloads during recognition, mechanism, experiment and partial ordering, completed review, confirmed clearing, and recovery from an incompatible saved version. The comparison table is checked at both viewport sizes.

### Written procedures

- Run `node tests/browser/lab-procedures.mjs` with the desktop host running on
  loopback (default port 18764). A clean browser visits all seven benches plus
  the FRAP lesson. The test checks control values, local Jarvis step answers
  and actual readouts. It blocks remote tutor requests and leaves audio off.
- Run `node tests/browser/observation-steps.mjs` after building the classroom
  and the single-file gallery. It checks every procedure, timed cue, paused
  still, phone caption, return to playback and sample text downloads. It also
  checks 32 camera views, restoration after focusing and direct step links.
  Both tests save screenshots under `tests/browser-results/procedures/`.
- Run `node tests/browser/membrane-inspection.mjs` to compare the two leaflet
  orientations, a full channel and its cutaway, sugar attachments and
  cholesterol in the classroom, web and offline viewers.
