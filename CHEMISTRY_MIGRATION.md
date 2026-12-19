# Chemistry migration audit — 22 November 2026

The live site's source repository is `mishazujev/misha-labs`. The server maps `/chemistry/lab3d/lab3d.html` to `lab3d/lab3d.html`, generated from `head3d.html`, shared `lab/` code, translations, decor, elements and `main3d.js`. Imported modules must be included in both `scripts/prepare-deploy.mjs` and the public file list in `server.mjs`.

## Published release — 19 December 2026

The owner approved deployment of the pending reviews and reaffirmed that **K3-19 is practical organic experimental work with an optional gentle food/biochemistry connection**, without deep biochemical mechanisms. [PRs #29–#35](https://github.com/mishazujev/misha-labs/pull/29) were consolidated into their parents and merged, preserving the tested PR #35 source tree. The **food-acid, half-strength dilution, serial dilution, sulfate test/control, limiting-ion sulfate, ethanol and dimethyl ether labs and their completed report work are published** at the [Chemistry lab](https://labs.mishazujev.com/chemistry/lab3d/lab3d.html).

[Production deployment 50458350717](https://github.com/mishazujev/misha-labs/actions/runs/50458350717) succeeded at `2b4c95c295124fbbfa92eebe4184b0a3460fb913`. Configuration, all required tests, SSH identity verification, upload, PM2 restart and public route checks passed. The release candidate passed all required suites plus 111 numerical/language/deployment/host checks and analytics integration; all newly consolidated parent heads passed both Validate runs before merging. Independent live checks matched HTML plus eleven imported modules to merged Git source using LF-normalised SHA256 and confirmed Chemistry/hub/physics media routes. Analytics test requests are intercepted; server-managed analytics data and physics assets remain preserved.

This publishes the completed 12–18 December batches. Earlier dated draft/unpublished labels for #29–#35 are historical and superseded here. Today's separate methanal development is excluded from this release. The prior approval blocker is resolved for these concrete reviews; later feature releases still require authorization. Full pointer-driven bench validation remains open; existing bench scenarios use native pipette calls and controlled time/sample poses. All verification artifacts stay inside ignored project-local folders.

---

## Native dimethyl ether comparison and ethanol exports — 18 December 2026

Built on verified PR #34 (`8d303bf`), preserving #29–#33. Native `k306-dimethylether` (confirmed K3-06) adds a distinct learner-built comparison in `high/organic/structure`: independently retain fully inspected ethanol, then build/inspect current ether and compare actual O–C/H versus O–C/C neighbours. Same formula/electron counts do not establish connectivity. Current views/rotation/carbon/oxygen proof and a valid independent reference drive completion; edits invalidate current proof, reset clears both models. Legacy K3.04/K3.05 enumeration and existing references remain intact.

Ethanol exports preserve actual graphs/IDs, carbon/oxygen sites, bonding/lone pairs and current view/rotation/site proof as independent partial/completed/stale snapshots. Supplied geometry has no angle claim; missing angles are omitted. All required suites plus 111 checks, analytics integration, packaging and twenty-one selected packaged browser scenarios pass. Native comparison desktop/true-mobile and actual ethanol partial/site-only/completed/stale JSON/four-language Markdown checks pass, including independent reference/current proof, actual graph/site IDs and omission of absent angles. Screenshots inspected. See [draft PR #35](https://github.com/mishazujev/misha-labs/pull/35), implementation `506ea57`. No historical source/generated page copied; artifacts remain project-local. Unmerged/unpublished; no release attempted today. See README for review/validation and next work.

## Native ethanol reference and limiting-ion exports — 17 December 2026

Built on verified PR #33 (`55ba33d`), preserving #29–#32. Native `k306-ethanol` (confirmed K3-06) adds a distinct learner-built ethanol activity in `high/organic/structure`. Actual C–C–O–H connectivity, explicit H, eight bonding pairs/two oxygen lone pairs and current carbon/oxygen/view/rotation evidence drive completion. Same-formula ether connectivity cannot pass as ethanol. Supplied diagrams/conformer map actual learner IDs; no measured-angle or general solver claim. Legacy K3.04/K3.05 enumeration and existing references remain intact.

Limiting-ion exports preserve original pre-dose predictions (including incorrect hypotheses), recorded actual solid+dissolved/all-vessel inventories, donor loss/conservation, current freshness/PPE/readiness and independent source/history snapshots. All required suites plus 107 checks, analytics integration, packaging and twenty selected packaged browser scenarios pass. Native ethanol desktop/true-mobile and actual limiting-ion partial/baseline/completed/stale JSON/four-language Markdown checks pass, including original incorrect predictions, actual conserved inventories, current readiness/stale proof and source preservation. Screenshots inspected. See [draft PR #34](https://github.com/mishazujev/misha-labs/pull/34), implementation `7992577`. No historical source/generated page copied; all artifacts remain project-local. Unmerged/unpublished; no release attempted today. See README for review/validation and next work.

## Native limiting-ion comparison and sulfate exports — 16 December 2026

Built on verified PR #32 (`9e459f5`), preserving #29–#31. Native `k117-sulfate-limit` (confirmed K1-17 only) adds a distinct low/high-sulfate comparison in `high/general/ionreactions`, retaining a pre-dose prediction and actual equal-dose/all-vessel solid+dissolved inventories. Different initial sulfate amounts yield sulfate-limited A and barium-limited B; small equilibrium residues remain. Current revision/conditions, actual baseline/final evidence and justified reasoning drive completion. The original sulfate-positive/blank activity remains intact.

Native sulfate test/control reports preserve actual all-vessel baseline/current inventories, conserved ions, recipient additions, finite donor loss and independent current/stale proof/PPE/answers/notebook. All required suites plus 103 checks, analytics integration, final packaging and nineteen selected packaged browser scenarios pass. New-lab desktop/true-mobile checks and actual sulfate partial/baseline/completed/stale JSON/four-language Markdown downloads pass, including independent current/history state and a single additions table. Screenshots inspected. See [draft PR #33](https://github.com/mishazujev/misha-labs/pull/33), implementation `77acbcd`. Model mmol/illustrative settling/virtual prepared-reagent limits remain explicit. No historical source/generated page copied; artifacts stay inside ignored project-local folders. Unmerged/unpublished; no release attempt today. See README for review/validation and next work.

## Native sulfate comparison and serial reports — 15 December 2026

Built on verified PR #31 (`769f13d`), preserving #29/#30. Native `k117-sulfate` (confirmed K1-17 only) adds the actual finite-donor sulfate-positive/nitrate-blank investigation in `high/general/ionreactions`. Shared BaSO4 particles/bed/settling/shake and four-language inspector use the existing equilibrium inventory without changing AgCl/CuOH2 or inventing measured sediment/filtrate claims. Native aliquots preserve all-vessel Ba/SO4/Cl and drive baseline/current assessment; stale repaired proof cannot pass.

Serial-dilution JSON/four-language Markdown exports retain all five actual stages/all three inventories, intermediate source/donor losses, conservation/calculation/units/answer and independent current-proof/PPE status. Existing reports, published labs and legacy K3.04/K3.05 remain intact. No historical-project source/generated page was copied. All artifacts stay inside ignored project folders; no repeat of the completed workspace migration. [Draft PR #32](https://github.com/mishazujev/misha-labs/pull/32), implementation `b77afdc`, is unmerged/unpublished; automatic approval review blocked pending release consolidation. All required suites plus 98 checks, analytics integration, packaging and eighteen selected packaged browser scenarios pass, including native sulfate four-language inspector/shake and desktop/true-mobile reset, plus actual serial JSON/four-language Markdown downloads. Screenshots inspected. See README for review/validation and next work.

## Native serial-dilution extension — 14 December 2026

The new review branch builds on verified PR #30 (`8154265`), preserving #29, while published main remains `b84b6b4`. Native `k116-serial` (K1-16) adds a distinct C→A→B serial-dilution investigation in `high/general/concentration`. All five actual states derive donor losses, intermediate composition, moles/litres and concentrations from native transfers, conserving both ions across all three samples. Historical intermediate snapshots remain independent; edits invalidate current final proof. The final B is 0.025 mol/L, with 0.5/0.5/1 mmol retained in A/B/C. Exact model volumes do not claim physical calibration or gravimetric preparation.

Native single-dilution JSON/four-language Markdown exports preserve actual stage/current inventories, conserved totals, recorded calculation/donor loss, numeric answer, current freshness/readiness and independent history. Stale repaired setups cannot export complete. Existing reports, published labs and legacy IDs remain intact. No historical-project source or generated page was copied. All three new batches remain unmerged/unpublished; see README for validation and review links.

## Native concentration extension — 13 December 2026

The new review branch builds on verified PR #29 (`1802a96`) while published main remains `b84b6b4`. Native `k116-dilution` (K1-16) uses a finite prepared NaCl donor, actual native pipette transfers and an empty receiver. Baseline/aliquot/diluted observations derive actual donor loss, conserved Na/Cl, moles/litres and final-volume concentration. Edits invalidate current proof; exact model volumes do not claim physical flask/meniscus or gravimetric standard-solution validation. The translated `high/general/concentration` topic and browsable leaf are native catalogue entries.

Food-acid exports preserve the draft/locked practical plan, actual current state and independent retained trials/notebooks with explicit current freshness/readiness. Stale repaired setups preserve history but cannot export as complete. Existing published labs/reports and legacy IDs remain intact. No historical-project files or generated page were copied. Both new batches remain unmerged/unpublished; see README for validation and review links.

## Native practical extension — 12 December 2026

The new review branch starts from published main `b84b6b4`. Native `k319-foodacid` (K3-19) reuses the actual acetate-equilibrium engine, sample transfers, 10 mL pipette and notebook in the existing `high/organic/carboxylic` tree. It adds a pre-dose editable plan, matched acid/water blank observations, conserved 2 mmol acid across a twofold dilution, two fresh independent retained trials and revision-based current-proof gates. Question/procedure text is retained for teacher review; automatic assessment checks selected design, actual setup and evidence-based conclusions. Deterministic model repeats are not physical uncertainty measurements. This follows the owner's practical/light-biochemistry scope; broader independent experiments remain unfinished.

Native ethyne exports now preserve actual triple-bond order, both current two-region carbon inspections, five pairs/ten electrons and the bounded OpenStax 180° reference, with independent partial/one-centre/completed snapshots. Existing published references/reports and legacy IDs remain intact. No historical-project files or generated page were copied. The 12 December batch is unmerged/unpublished; see README for validation and the review link. The 11 December release below remains live.

## Publication update — 11 December 2026

PRs #27 → #26 → #25 are consolidated/merged and published in [deployment 48734851941](https://github.com/mishazujev/misha-labs/actions/runs/48734851941) at `076b23d1844abf7fbff6a2eb5e69ef9110de16cb`. Scoped C=O/C=C/C≡C, native CO2/ethene/ethyne labs and ammonium/CO2/ethene exports are live. Independent HTML/all-eleven-module hashes and desktop/true-mobile completion/reset/retry, invalid actions/answers, four languages and actual report downloads pass, with analytics intercepted. The owner reaffirmed practical K3-19 with only a gentle biochemistry touch. Earlier dated review-only labels for these batches are historical and superseded here. See README/DEPLOYMENT for complete release evidence.

## Molecular graph extension — 11 December 2026

The new branch builds on verified PR #26 (`d86a96a`) and preserves PR #25. Scoped neutral C≡C editing and explicit C2H2 recognition derive both actual two-neighbour carbon centres and a supplied linear 180° reference from graph IDs. Actual order-three bonds are never treated as an atom endpoint; deleting atom ID 3 preserves unrelated triple bonds. Weighted valence is checked before mutation and edits invalidate both centre inspections and current view/rotation proof. Native `k306-ethyne` adds a distinct K3-06 investigation in `high/organic/structure`; no general multiple-bond/geometry/orbital model is implied.

Native ethene reports preserve actual atom IDs/C=C order, both three-region carbon neighbourhoods/current inspection revisions and six pairs/twelve electrons, with bounded planar 120° limits and independent partial/one-centre/completed snapshots. Existing references, reports and legacy IDs remain intact. No historical-project files or generated page were copied. The owner approved deployment and reaffirmed practical K3-19 with only a gentle biochemistry connection. See README for validation and final release evidence; older dated review-state notes below are historical.

## Molecular graph extension — 10 December 2026

The new review branch builds on verified PR #25 (head `88e117f`) while published main remains `3fd8630`. Scoped neutral C=C editing and explicit C2H4 recognition now derive both three-neighbour carbon centres and bounded planar 120° positions from actual graph IDs. All centre/view/rotation proof is invalidated on edits; native `k306-ethene` requires both current inspections. Existing C=O/single-bond/N(+1) references remain intact, and the CO2 activity retains C=O-only double controls. No general geometry/force/orbital model is introduced.

Native CO2 reports preserve actual atom IDs/bond orders, terminal oxygen lone-pair sites, two carbon bonding regions and current proof with bounded 180° model limits. Incomplete graphs assert no reference geometry or oxygen lone-pair sites; independent snapshots preserve state. No historical-project files or generated page were copied. K3-19 retains the owner-confirmed practical experiment/light-biochemistry scope. Today's ethene/C=C/CO2-export work and its PR #25 dependency remain unmerged/unpublished; see README for review and verification.

## Molecular graph extension — 9 December 2026

Published main `3fd8630` includes methane/water/ethane/ammonia/ammonium references and reports through ammonia. The new review branch adds scoped neutral C=O double bonds with weighted valence/shared-pair checks and a distinct native K3-06 `k306-co2` activity. Two-endpoint legacy single-bond arrays are preserved; an optional third field stores double-bond order and is excluded from all endpoint/connectivity/deletion operations. Only validated neutral O=C=O receives graph-ID-based linear positions and two lone pairs per actual oxygen. Its four shared pairs are distinguished from carbon's two bonding regions. All order edits invalidate current proof; no general multiple-bond/Lewis/force model is introduced.

Native ammonium reports now preserve explicit charges, current NH4+ evidence and the independent saved learner-built NH3 comparison, distinguishing ion-only readiness from the full comparison. Earlier reports and neutral/charged references remain intact. No old-project files or generated page were copied. K3-19 retains the owner's confirmed practical experiment/light-biochemistry scope. Today's CO2/double-bond/ammonium-export work is unmerged/unpublished; see README for review and verification.

## Publication update — 8 December 2026

PR #23 is merged and published in [deployment 48017903451](https://github.com/mishazujev/misha-labs/actions/runs/48017903451) at `72b2f198df7c952807f01030b1f3d366cf2406c6`. Independent live source/hash and desktop/true-mobile ammonium/comparison/report checks pass. The original implementation notes below retain historical review state; today’s ammonium/charge/ammonia-export work is now published. K3-19 scope is confirmed as a practical organic experiment with an optional gentle biochemistry connection; deeper biochemical models are outside its required scope. See README/DEPLOYMENT for current evidence.

## Molecular graph extension — 8 December 2026

Published main `e239eab` includes the earlier methane/water/ethane/ammonia references and reports through ethane. The new review branch adds scoped N formal-charge editing (neutral N ≤ 3, explicit N(+1) ≤ 4) and the distinct native K3-06 `k306-ammonium` comparison activity. Learners save their actual inspected/rotated neutral NH3 graph before building NH4+. Independent comparison state survives the intended edits; current graph evidence is invalidated on charge/bond/atom changes and reset clears both models. Only validated NH4+ receives its graph-ID-based tetrahedral reference/no-lone-pair claim. This is not a general charged-species, Lewis, force or proton-transfer model. Native ammonia reports preserve explicit graph, one bounded lone pair and current evidence. Teacher analytics accepts the five native molecular IDs, with isolated project-local integration checks.

No historical-project files were changed or copied. Existing neutral references and legacy K3.04/K3.05 remain intact. The 6 December batch below was published on 7 December in PR #21; its original review-state description is historical. The ammonium/charge/ammonia-export batch is now merged and published. See README for the review link and current verification.

## Molecular graph extension — 6 December 2026

Published main `89c2af9` includes the earlier methane/water/ethane work and corrected mobile viewport. The new review branch adds a distinct native `k306-ammonia` investigation: explicit neutral N/H editing with N ≤ 3, connected NH3 recognition, a single bounded lone pair and graph-ID-based pyramidal positions using `MOLECULE_MODELS.nh3.angle` (107°). Every edit invalidates observations; no arbitrary nitrogen/charged-ion or general Lewis/geometry prediction is introduced. Ethane report snapshots now preserve both actual carbon neighbourhoods and current inspection revisions alongside graph/view/rotation evidence. Existing published labs and legacy IDs remain intact. No historical-project files were changed; this new batch is unpublished.

The 3–5 December implementation notes below retain their original review-state history; those earlier changes were published in the separate 6 December release recorded in README/DEPLOYMENT.md.

## Molecular graph extension — 5 December 2026

The current review branch builds on the verified methane/water editor with a distinct native `k306-ethane` investigation. Connected saturated C2H6, both carbon neighbourhoods and all seven shared pairs derive from actual explicit graph IDs/bonds. One idealised staggered reference provides tetrahedral bond directions at both carbon centres, reusing the approximately 109.5° tetrahedral teaching reference confirmed in K3-06. Learners must inspect both centres at the current revision; every edit clears that evidence along with views/rotation. No general geometry, force or conformational-energy solver is introduced. Water exports now preserve explicit graph/current evidence, its bounded lone-pair reference and a separate methane angle comparison. Existing methane/water and legacy IDs remain intact. No old-project files were changed; unpublished.

## Molecular graph extension — 4 December 2026

The current review branch builds on the verified 3 December explicit graph rather than replacing it with the older implicit-H editor. Shared C/H/O valence checking now supports O ≤ 2, actual connected H2O recognition and reference-only water lone pairs. The new native `k306-water` investigation derives structural/electron-dot/rotatable bent 3D views from learner-created graph IDs. It reuses `MOLECULE_MODELS.h2o.angle` (104.5°) and the existing methane reference; angles are not computed by a general VSEPR or force model. Methane report snapshots now preserve explicit atoms/bonds and current graph/view/rotation evidence. Broader molecular variants, multiple bond orders, condensed formulas and K3-07 editing remain open. No old-project files were changed; unpublished.

## Molecular graph audit - 3 December 2026

Read-only inspection of the historical project's `public/labs/chemistry/course-models.mjs` found `hydrogens`, `bondError`, `setBond`, `molecularCounts` and `molecularFormula`. Its graph computes implicit hydrogens, supports several bond orders and rejects ring creation. The new methane activity asks learners to add every hydrogen explicitly, so those functions were not copied wholesale. The shared `lab3d/molecule_graph.mjs` carries over useful validation principles: validate both endpoints before mutation, reject excess valence, preserve actual graph connectivity and derive the formula from state. It additionally rejects self/duplicate bonds and clears all view/rotation evidence on any edit. Deleting an atom removes its incident bonds.

This is a scoped C/H single-bond foundation with one idealised tetrahedral methane reference. The 3D positions are assigned to actual graph IDs only after validating connected CH4; they are not a force minimisation or general VSEPR solver. No old generated page was copied, and no files in the old project were changed. Four-language learner controls, invalid-action feedback, successful/wrong attempts and reset are verified in the correct project. Broader molecular variants and K3-07 remain unfinished.

Previous work remains in `C:/Users/user/coding/chemistry-labs-daily`, branch `chemistry/granular-transfer-k1-k3`, commit `9e7279c0bcd7bf235e7a2a03fd0ca746446a44f3`, [classroom-connect-91 PR #1](https://github.com/mishazujev/classroom-connect-91/pull/1). Do not copy its generated page over this project's page: this project has newer capability-based mechanics, equipment, lessons, Ukrainian support, heating, distillation and analytics.

| Previous work | Current source and migration status |
| --- | --- |
| Granular transfer | `GRAVITY_SOLIDS` already transfers discrete pieces and aggregate NaCl via falling particles. It is not the previous per-grain wall/settling model. The 28 November review branch adds persistent aggregate NaCl bench piles, collected/sink ledgers and verified finite beaker/source/receiver/spill conservation. The 29 November review branch additionally verifies finite 20 g stock-jar/spatula delivery, exhaustion and collected/sink waste. Full per-grain walls and cabinet chunks remain open. |
| K1-16 standard solution | No K1-16 task/catalogue entry or equivalent standard-solution workflow found. Existing balance and sample chemistry can support a native activity. Port the lesson only after reconciling equipment and curriculum IDs. |
| K3-06/07 molecular editor | Published references through ammonium are extended by PR #25 C=O/CO2/ammonium exports, PR #26 C=C/ethene/CO2 exports and the 11 December C≡C/ethyne/ethene-export batch. These scoped graph-driven models preserve legacy K3.04/K3.05. Other charged species/molecules, arbitrary multiple bonds, condensed formulas, general geometry and the broader K3-07 editor remain open. All three batches are merged/live in the 11 December release; evidence is recorded in README. |
| Sample-preserving liquid transfer | **Ported this run.** Previously beaker transfers omitted thermal/reaction history and pipettes also omitted solvents. `sample_transfer.mjs` now supplies one composition/mixing/draining model to the actual bench paths. Six numerical tests cover conservation, dilution, temperature, heat history, preset reagents and partial/rejected dosing. |
| Read-only sample inspector | **Implemented in the current review branch.** Beaker selection/tap and Refresh show analytical amounts, concentration, temperature and liquid/solid inventory without changing the sample. The report is inside the open guide, and four languages were checked in Chrome. Not yet published. |
| Overflow and spill cleanup | **Liquid overflow/cleanup implemented in the current review branch.** Capacity acceptance, persistent coloured puddles, composition and collected waste are conserved through pour, pipette and 0.05 mL drop paths. Cleanup preserves the trial. Aggregate NaCl spill accounting/cleanup is implemented and verified in the 28 November review branch; broader solid types remain open. Not yet published. |
| Cap-controlled flow | **Implemented in the current review branch.** The shared gate blocks closed caps/stopcocks, including stock flow, cabinet pouring and closed-bottle pipetting. Explicit cap choices survive later drags; an active bottle has close/open controls. Numerical and actual UI stop/restart checks passed. Not yet published. |
| Density layers and shaken separation | **Implemented in the 23 November review branch, depending on PR #5.** Water/hexane and water/DCM render density-ordered binary layers and an interface, with UI shake/recovery and conserved amounts. Unknown mixtures are explicitly unmodelled. The 25 November review branch adds selective lower-phase withdrawal for water/hexane or water/DCM with aqueous NaCl in the mounted separatory funnel. Mutual solubility and general solute partitioning remain pending. Not published. |

## Publishing

[Publishing is restored](https://github.com/mishazujev/misha-labs/actions/runs/45002306163). At the initial 22 November inspection, both repository and production environment variable lists were empty, and no secret names were listed at either scope. The owner authorized the release, approved a dedicated key, enabled its public half in Zone and supplied the server fingerprint. Seven variables plus the private-key/passphrase secrets are configured. The workflow unlocks its temporary key and verifies the server identity before connecting; no known-hosts secret is needed. See [DEPLOYMENT.md](DEPLOYMENT.md) for current setup and troubleshooting.

The preflight, tests, remote access, upload, PM2 restart and public route checks passed for release `1e3d445f9a90d66cd186fde9fb76aaf0c84fae32`. Independent live-file comparisons matched the source, and Chrome loaded the public Three.js scene with language controls and lab guide on desktop and mobile. This confirms publication of the migrated transfer feature, not completion of the remaining curriculum or a full pointer-driven lab attempt. New feature releases remain subject to authorization.

## Next developer actions

- [x] Port read-only sample inspection and verify amounts, concentration, temperature and all existing languages (review branch; not published).
- [x] Port capacity-limited acceptance, liquid overflow composition and cleanup/waste accounting; verify pour, pipette and small-drop paths (review branch; solid-spill handling remains pending).
- [x] Port explicit cap-controlled flow using the current mechanical profiles; verify immediate stop/restart and closed-bottle pipetting (review branch; not published).
- [x] Limit dissolution for configured NaCl/KNO3/NH4Cl water-based reference cases; actual spatula and cabinet paths tested (23 November review branch; uncurated compounds remain pending).
- [x] Implement density-ordered water/hexane and water/DCM layers, shake and recovery (23 November review branch; not published).
- [x] Show AgCl particles, settling/resuspension and dilution-driven removal using the existing precipitation model (23 November review branch; not published).
- [ ] Author a native K3-11 water/nonpolar reference activity.
- [ ] Implement selective lower-phase withdrawal.
- [ ] Curate and apply saturation data for the remaining cabinet compounds.

Then reconcile the granular and lesson ports, condition-limited dissolution, AgCl settling, and K3-11 solvent comparisons. Keep the Notion history linked to its original project while marking migration state explicitly. A checked implementation item is not proof of deployment.

## 28 November review follow-up

Native Chloride detective (`k117-chloride`, K1-17 with a limited K1-18 choice), finite aggregate NaCl beaker/spill accounting and native copper/K3-11 JSON/Markdown exports are implemented on `chemistry/chloride-spills-reports`, stacked on PR #10. Maintained native sources and verified mechanisms were extended; no generated page from the former project was copied. See README for the full tree path, checks and remaining scope. Unmerged/unpublished.

## 29 November review follow-up

`chemistry/miscibility-stock-reports` extends the maintained native sources on PR #11: new K3-11 miscibility lab (`k311-mixing`), chloride JSON/Markdown reports with blind labels, and finite NaCl jar/spatula accounting. Rebuilt production page and 54 checks pass; README records full hierarchy, browser evidence and limitations. No former-project generated page was copied. Unmerged/unpublished; the broader granular and curriculum migrations stay open.

## 30 November review follow-up

`chemistry/carbonate-reports-cleanup` extends PR #12 with native K1-17 carbonate/acid gas comparison (`k117-carbonate`, limited K1-18 equation choice) and K3-11 miscibility exports. Maintained sources were rebuilt; 57 numerical/language/deployment/host checks pass. Existing engine CO2 release is recorded cumulatively without changing equilibrium or bubble calculations. Fifty loose chemistry artifacts were relocated inside this project; supported browser checks and future evidence paths are project-local. See README and CHEMISTRY_WORKSPACE.md for hierarchy, browser evidence, archive manifest and limits. Pipette-discard waste accounting was deferred for the owner-requested cleanup and remains open. Unmerged/unpublished; no former-project generated page was copied.

## 1 December review follow-up

`chemistry/neutralisation-waste-predictions` extends PR #13 with native K1-17 Neutralisation or dilution? (`k117-neutralisation`), separate native pipette waste accounting and locked pre-transfer K3 miscibility predictions retained in reports. Maintained source was rebuilt; 61 checks pass. The former project stays read-only and no generated page was copied. See README for the full tree path, controlled partial-neutralisation protocol, browser evidence and remaining limits. Unmerged/unpublished.

## 2 December review follow-up

`chemistry/agcl-series-reports-stock` extends PR #14 with native K1-17 AgCl dose-series activity (`k117-agcl-series`), neutralisation JSON/Markdown exports and non-destructive stock-return rejection. Maintained source was rebuilt; 65 checks pass. The finite AgNO3 donor and matched water control are native apparatus, and actual equilibrium amounts conserve silver/chloride. All new artifacts remain project-local; no former-project generated page was copied. Full molecular graph editing remains unmigrated and is now the next shared K3-06 foundation plus one methane reference activity; legacy static K3.04/K3.05 IDs stay unchanged. See README for the full hierarchy, browser evidence and limitations. Unmerged/unpublished.
