# Automated deployment to Zone

The Labs site follows the same deployment pattern as `classroom.mishazujev.com`: a push to the `main` branch triggers GitHub Actions, which tests the application, uploads the production files over SSH, restarts PM2, and verifies the public routes.

The workflow deliberately does not use `rsync --delete`. The private `.data/lab-analytics.sqlite` database on Zone is therefore never uploaded, deleted, or replaced.

## Published release — 19 December 2026

The owner approved deployment of the pending reviews and reaffirmed that **K3-19 is practical organic experimental work with an optional gentle food/biochemistry connection**, without deep biochemical mechanisms. [PRs #29–#35](https://github.com/mishazujev/misha-labs/pull/29) were consolidated into their parents and merged, preserving the tested PR #35 source tree. The **food-acid, half-strength dilution, serial dilution, sulfate test/control, limiting-ion sulfate, ethanol and dimethyl ether labs and their completed report work are published** at the [Chemistry lab](https://labs.mishazujev.com/chemistry/lab3d/lab3d.html).

[Production deployment 50458350717](https://github.com/mishazujev/misha-labs/actions/runs/50458350717) succeeded at `2b4c95c295124fbbfa92eebe4184b0a3460fb913`. Configuration, all required tests, SSH identity verification, upload, PM2 restart and public route checks passed. The release candidate passed all required suites plus 111 numerical/language/deployment/host checks and analytics integration; all newly consolidated parent heads passed both Validate runs before merging. Independent live checks matched HTML plus eleven imported modules to merged Git source using LF-normalised SHA256 and confirmed Chemistry/hub/physics media routes. Analytics test requests are intercepted; server-managed analytics data and physics assets remain preserved.

This publishes the completed 12–18 December batches. Earlier dated draft/unpublished labels for #29–#35 are historical and superseded here. Today's separate methanal development is excluded from this release. The prior approval blocker is resolved for these concrete reviews; later feature releases still require authorization. Full pointer-driven bench validation remains open; existing bench scenarios use native pipette calls and controlled time/sample poses. All verification artifacts stay inside ignored project-local folders.

---

## Published release — 11 December 2026

The owner approved deployment of pending updates and reaffirmed K3-19's practical experiment with an optional gentle biochemistry connection. [PR #27](https://github.com/mishazujev/misha-labs/pull/27) was consolidated into [PR #26](https://github.com/mishazujev/misha-labs/pull/26), then into [PR #25](https://github.com/mishazujev/misha-labs/pull/25); all three are merged and published. The **CO2, ethene and ethyne K3-06 investigations, scoped C=O/C=C/C≡C editing and native ammonium/CO2/ethene report exports are live** at the [Chemistry lab](https://labs.mishazujev.com/chemistry/lab3d/lab3d.html). [Deployment 48734851941](https://github.com/mishazujev/misha-labs/actions/runs/48734851941) succeeded at `076b23d1844abf7fbff6a2eb5e69ef9110de16cb`.

All required suites plus 81 numerical/language/deployment/host checks and analytics integration pass; rebuilt HTML and 29 production files packaged. All fourteen selected packaged Chrome scenarios pass. The final review head `a1a296fda623a4270d33c57adf02380212ec576d` passed both Validate runs [48734523917](https://github.com/mishazujev/misha-labs/actions/runs/48734523917) and [48734532974](https://github.com/mishazujev/misha-labs/actions/runs/48734532974). Consolidation preserved the tested source tree; both later parent-head checks passed before the main merge. Production configuration, tests, SSH identity verification, upload, PM2 restart and public route checks succeeded.

Independent live verification matched the HTML and all eleven imported modules to merged Git source using LF-normalised SHA256. Desktop and true 390 px touch-device contexts completed/reset/retried ethyne, ethene, CO2 and ammonium, including actual graph editing, incorrect actions/answers, current inspection/view/rotation gates and four languages. Actual ethene partial/one-centre/completed, CO2 partial/completed and ammonium partial/ion-only/completed JSON plus four-language Markdown downloads pass. Live screenshots inspected; analytics were intercepted so no test student records are submitted. All evidence remains inside ignored project-local artifacts; physics assets and server-managed analytics data are preserved.

This publishes the completed 9–11 December batches and meets today's daily new-lab requirement with **Build ethyne, compare triple bonds and regions** (`k306-ethyne`, K3-06). The full path is **High school → Organic chemistry → Molecular structure and isomerism → Build ethyne, compare triple bonds and regions**. Earlier dated review-only/unpublished labels for PRs #25–#27 are historical and superseded here. Future new feature releases require separate authorization.

**K3-19 scope remains resolved:** a practical organic experiment assessing a question, safe procedure, controls, observations/repeats and justified reasoning. A short familiar food-acid or fat/water context may provide the gentle biochemistry connection; deeper biochemical structures/pathways/mechanisms are outside required scope. The next daily batch is the practical food-acid dilution investigation described below; it is planned, not implemented. No owner decision is needed for this scope.

---

## Published release — 8 December 2026

The owner approved publication of [PR #23](https://github.com/mishazujev/misha-labs/pull/23). The **K3-06 ammonium comparison lab, scoped nitrogen charge editing, native ammonia reports and molecular-lab analytics acceptance are merged and live** at the [Chemistry lab](https://labs.mishazujev.com/chemistry/lab3d/lab3d.html). [Deployment 48017903451](https://github.com/mishazujev/misha-labs/actions/runs/48017903451) succeeded at `72b2f198df7c952807f01030b1f3d366cf2406c6`.

Independent live verification matched the HTML and all eleven imported modules to merged Git source using LF-normalised SHA256. Desktop and true 390 px mobile contexts completed/reset ammonium with a saved learner-built NH3 comparison, rejected invalid N neutralisation and a wrong charge answer, switched EN/ET/RU/UK and downloaded completed ammonia JSON/four-language Markdown and ethane JSON reports. Existing ammonia/ethane completion and water export also pass without page errors. Screenshots inspected; analytics requests were intercepted and all evidence remains inside ignored project-local artifacts. Required deployment checks passed; physics assets and server-managed analytics data are preserved.

**K3-19 owner decision — 8 December:** keep it as a practical organic chemistry experiment, optionally with a gentle biochemistry connection. Assess the question, controlled comparison, safe procedure, observations/repeats and justified conclusion. Familiar food acids or fat/water behaviour can provide context. Deep biochemical structures, mechanisms and pathways are outside required K3-19 scope. This resolves the scope decision; the practical lab remains unfinished. Separate condensation-polymer coverage retains its own course context, and deeper biochemistry ideas remain optional/deferred extensions. Notion and daily development guidance record this decision. Older dated unresolved-decision/review labels below describe historical state and are superseded here.

The 8 December three-action development batch is complete and now published; this release adds no second daily batch. Next development remains scoped C/O double bonds, the distinct K3-06 CO2 lab and ammonium report export. Future new feature releases require separate authorization.

---

## Published release — 7 December 2026

The owner requested deployment of pending updates. [PR #21](https://github.com/mishazujev/misha-labs/pull/21) is merged and published at the [live Chemistry lab](https://labs.mishazujev.com/chemistry/lab3d/lab3d.html): **Build ammonia, compare atoms and electron pairs** (`k306-ammonia`, K3-06), neutral nitrogen graph support and native ethane report exports. The ammonia path is **High school → Organic chemistry → Molecular structure and isomerism → Build ammonia, compare atoms and electron pairs**.

[Deployment 47768658383](https://github.com/mishazujev/misha-labs/actions/runs/47768658383) succeeded at `b07b7a9cc85911a9c30354640f14ec2bba606b71`. All required suites, 73 numerical/language/deployment/host checks, analytics integration, packaging and packaged ammonia/ethane browser scenarios passed before merging. Independent live checks matched HTML plus all eleven imported modules to Git source using LF-normalised SHA256. Desktop and true 390 px mobile contexts completed/reset both ammonia and ethane, rejected a wrong ammonia answer, switched EN/ET/RU/UK and downloaded completed ethane and partial water reports without page errors. Screenshots inspected; analytics intercepted; all evidence remains inside ignored project-local artifacts. Physics assets and server-managed analytics data remain preserved.

This publishes the completed **6 December daily batch**; it does not count as a new 7 December development batch. The next three developer actions remain scoped nitrogen charge editing, the distinct K3-06 ammonium lab, and ammonia report exports. The deployment request took precedence in this run; that new daily lab has not yet been implemented. K3-19 still needs the owner's curriculum decision. Future feature releases require separate authorization.

---

## Verified release - 6 December 2026

The owner requested deployment of pending Chemistry updates. PRs #5-#18 were consolidated through their review branches and merged into current main, preserving the owner physics assets. The [feature deployment](https://github.com/mishazujev/misha-labs/actions/runs/47614804046) succeeded at `9daf4277fcb517be66f4281e3fe2bcd1d12b218f`. Live verification found a missing mobile viewport declaration; [PR #19](https://github.com/mishazujev/misha-labs/pull/19) corrects initial phone layout and adds a true mobile-startup regression. The [corrected deployment](https://github.com/mishazujev/misha-labs/actions/runs/47615389357) succeeded at `b198ff87fd44f4b796bc92825de1b0ac32236785`.

Configuration validation, tests, SSH identity verification, upload, PM2 restart and public route checks passed. Independent checks matched live HTML and all eleven imported modules to the deployed Git source with LF-normalised SHA256; the hub, Chemistry route and media routes were healthy. Live desktop and true mobile contexts completed/reset the ethane task, switched all four languages and downloaded a water report without page errors. The initial mobile layout/visual viewport is now 390 px in the 390 px device test. The complete candidate passed all required suites, 71 node checks and all fourteen packaged browser scenarios; the viewport follow-up passed the updated initial-mobile catalogue test.

The release leaves server-managed analytics data in place; live checks intercepted analytics requests to avoid adding test student records. All evidence is inside ignored `artifacts/chemistry/`. This authorization covers this release and its deployment correction; future chemistry feature releases still require authorization. The configuration and operational instructions below remain applicable.

## Deployment access — 22 November 2026

The seven production variables below, `ZONE_SSH_PRIVATE_KEY` and `ZONE_SSH_KEY_PASSPHRASE` are configured in the GitHub `production` environment. A dedicated Labs key was created with the owner's approval; its private half is stored only in GitHub. The owner enabled its public half for `virt71341` in Zone and supplied the server's Ed25519 SHA256 fingerprint from Zone's SSH panel.

The workflow scans the server's public Ed25519 key and verifies its SHA256 digest against `ZONE_HOST_FINGERPRINT` before installing a trusted host record or using the private key. `ZONE_KNOWN_HOSTS` is no longer required. It will refuse a changed or unverified server key. The preflight also checks required settings and the dedicated remote target path before connecting.

The [release deployment](https://github.com/mishazujev/misha-labs/actions/runs/45002306163) succeeded on 22 November at commit `1e3d445f9a90d66cd186fde9fb76aaf0c84fae32`. Configuration, tests, SSH identity verification, upload, PM2 restart and public route checks all passed. Independent checks matched the live HTML and imported modules to the merged source and loaded the live scene in Chrome on desktop and mobile.

Earlier attempts failed because configuration was absent and then because the encrypted private key was not being unlocked. The workflow now decrypts only its temporary runner copy using the passphrase secret before deriving the public fingerprint and connecting. The correct username is `virt71341`. If a future login fails, compare the logged deployment-key fingerprint with the public key enabled in Zone, then check the username and SSH IP access policy. New public keys may take up to ten minutes to propagate, according to [Zone's SSH setup guide](https://www.zone.ee/help/en/kb/establishing-an-ssh-connection/). Do not disable host verification to bypass a connection failure.

## One-time GitHub setup

Create a separate GitHub repository named `misha-labs`, push this project to its `main` branch, and create a protected GitHub environment named `production`.

Environment secrets:

- `ZONE_SSH_PRIVATE_KEY` — private half of the dedicated Labs deployment key.
- `ZONE_SSH_KEY_PASSPHRASE` — passphrase for the current encrypted private key. The workflow unlocks the temporary runner copy; leave unset for a future key generated without a passphrase.
- No known-hosts secret is needed; the trusted server fingerprint is a production variable.

Environment variables:

- `ZONE_HOST_FINGERPRINT=SHA256:SCSz5G+d4bt7xE/N/aB+M/sDEJ0kc1gHdfocXIoFfBY` (confirmed in Zone by the owner)
- `PRODUCTION_URL=https://labs.mishazujev.com`
- `ZONE_HOST=217.146.69.31` (or the SSH hostname shown by Zone)
- `ZONE_PORT=22`
- `ZONE_USERNAME=virt71341`
- `ZONE_TARGET_PATH=/data02/virt71341/domeenid/www.mishazujev.com/labs`

This is the application directory verified over SSH. Do not use
`/data02/virt71341/domeenid/www.labs.mishazujev.com/htdocs`: despite appearing in
the Zone PM2 form, that directory does not exist in the SSH filesystem.
- `ZONE_PM2_APP=misha-labs`

## One-time Zone setup

1. In Zone, add the public deployment key under SSH access for `virt71341`.
2. Keep the subdomain's `mod_proxy` backend port set to `4173`.
3. Keep the existing PM2 application named `misha-labs` pointed at `zone-start.mjs`.
4. Do not delete `.data/`; it contains private teacher analytics and remains server-managed.

## Normal updates

After the one-time setup, changes deploy with:

```sh
git add .
git commit -m "Describe the update"
git push origin main
```

GitHub shows progress under **Actions → Deploy to Zone**. The workflow tests, uploads, restarts PM2, and checks the hub, Chemistry page, and a hub image.

## Rollback

Revert the faulty commit and push the revert to `main`. The standard deployment workflow will restore the previous version without rewriting Git history or touching the analytics database.

## Troubleshooting

- `503 Service Unavailable`: inspect PM2 logs, confirm `HOST=127.1.61.189`, and confirm mod_proxy port `4173`.
- SSH failure: confirm the public deployment key is still authorized in Zone and update `ZONE_HOST_FINGERPRINT` only after confirming a legitimate server host-key change in Zone.
- Upload failure: confirm `ZONE_TARGET_PATH` is `/data02/virt71341/domeenid/www.mishazujev.com/labs` and `ZONE_USERNAME` is `virt71341`.
