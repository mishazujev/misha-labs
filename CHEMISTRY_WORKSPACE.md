# Chemistry workspace organization

Keep chemistry source, scripts and generated evidence inside this checkout. The active repository is `mishazujev/misha-labs`; `chemistry-labs-daily` remains a separate read-only historical project.

On 30 November 2026, 50 clearly chemistry-owned loose files were moved out of the parent coding directory. Native PowerShell moves verified every destination stayed inside this project, preserved names/content without overwriting, and checked SHA256 immediately after each move. No chemistry-prefixed loose files were present in the `python` directory; its physics images/scripts and other unrelated projects were left in place.

| Moved material | Count | Destination |
| --- | ---: | --- |
| Screenshots | 36 | `artifacts/chemistry/screenshots/YYYY-MM-DD/` or `legacy/` |
| PR-body notes | 3 | `artifacts/chemistry/notes/legacy/` |
| HTML snapshots | 2 | `artifacts/chemistry/snapshots/legacy/` |
| Historical one-off verification scripts | 6 | `artifacts/chemistry/scripts/YYYY-MM-DD/` or `legacy/` |
| Public deployment key | 1 | `artifacts/chemistry/deployment/legacy/` |
| Maintained controls/phase browser scenarios | 2 | `scripts/check-chemistry-controls.cjs`, `scripts/check-chemistry-phases.cjs` |

The local manifest is `artifacts/chemistry/manifests/2026-11-30.json`: original/destination paths, sizes and move-time hashes. Historical artifacts stay untracked and out of the deployment package. Archived scripts preserve their original historical content and targets; they are records, not maintained runnable checks. Use the supported scripts in `scripts/` for current validation. The two promoted scenarios were adapted after the verified move to use portable module/server paths and the shared artifact helper.

All maintained `scripts/check-chemistry*.cjs` scenarios use `scripts/chemistry-artifacts.cjs`. It creates screenshots under `artifacts/chemistry/screenshots/YYYY-MM-DD/` in Europe/Tallinn time, and private test database/download output under `artifacts/chemistry/runtime/YYYY-MM-DD/`. `LAB_SCREENSHOT_DIR` may override the screenshot path only with a directory inside this checkout; directories are created as needed. Set `PLAYWRIGHT_MODULE` when Playwright is supplied externally and ensure Chrome is installed. Each scenario runs an isolated packaged server and closes its browser/server.

After rebuilding `lab3d/lab3d.html` and running `npm run deploy:prepare`, run a maintained scenario with `node scripts/check-chemistry-controls.cjs` or the relevant check. Do not write screenshots, temporary PR bodies, downloaded reports, HTML snapshots or helper scripts beside project folders. Put new one-off helpers under ignored `artifacts/chemistry/`; put maintained checks under `scripts/`. Do not commit large generated evidence or add it to the production allowlist.
