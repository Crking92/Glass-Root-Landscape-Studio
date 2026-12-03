# Studio audit improvement plan

The original December 2, 2026 audit is a **provisional 67/100 baseline**, with 21 findings: four high, thirteen medium and four low. It evaluated live source `969396674647bfdb062a67558d5a32f0009c72d6` (UI v0.14.70). The repair snapshot starts from `f0003fc9b1a84f2aa7358ec2566aee95639d7be3`. Later plant publications and other concurrent changes must be rechecked before integration.

The target is demonstrably reliable behavior across the tested scope. No new score is claimed here. A passed source/unit check is distinct from visual review, real browser/device verification, user approval, merging and deployment.

## This repair pass

- GR-QA-02: correct the existing `tz-helenium-amarum` common name to Yellow Sneezeweed, with Bitterweed aliases, following the [Wildflower Center HEAM profile](https://www.wildflower.org/plants/result.php?id_plant=HEAM). Stable ID, scientific name, family, source, saved instances and native eligibility stay intact.
- GR-QA-08: a deliberate edit to the single plant Spread field changes both footprint axes within the same action. Unrelated edits and import alone preserve existing dimensions, including an elliptical footprint.
- GR-QA-16: Three.js modes use one shared camera help string matching the current pointer handler: right drag orbits, middle/Shift drag pans. Duplicate contradictory classic wording is removed; camera behavior itself is unchanged.
- GR-QA-17: remove stale hard-coded plant totals from Traditional and Ecology example descriptions. Generator data is unchanged.
- GR-QA-05 mitigation: surface line details, proposals with costs hidden and estimate CSVs disclose gross horizontal areas and undeducted overlaps. **Net calculations and overlap detection remain open.**

Local Node validation passed `qa/audit-repairs.mjs`, `qa/growth-preview.mjs` (7,940 palette/stage cases) and `qa/growth-publication.mjs`. The repair test executes the actual field handler with a small DOM/action harness, checks data preservation, validates synthetic gross quantities, and parses inline scripts including module syntax. It does not establish real browser undo/redo, gestures, visual rendering or file-download delivery. No original project files were changed. No resumed-branch browser run or deployment is recorded.

## Ownership and integration

Use a fresh branch from current main for each assignment. Read current root instructions and shared handoffs. Inspect open PRs and source SHAs before writing. Keep each runtime file owned by one workstream; coordinate cross-file changes through this plan's integration owner. Every lane owns its own `qa/<lane>-*.mjs` tests and `docs/qa-<lane>-*.md` evidence. Avoid shared test rewrites. Private source plans, photos and coordinates do not belong in public commits.

The editor owner integrates `index.html` adapters for site-review helpers, export/quantity warnings and mobile CSS. The renderer owner integrates pond-renderer and quantity-priority changes in `studio-three.js`. Other lanes supply the working module plus the exact proposed adapter and test fixture; they must report an integration dependency instead of marking an unconnected feature complete. The coordinator merges these focused integration changes sequentially and reruns affected checks. Do not touch concurrent species draft files, registry, approval ledger, queue or shared growth publications.

| Workstream | Exclusive runtime files | Primary work |
|---|---|---|
| renderer: 3D surfaces, camera, plant detail and lighting | `studio-three.js`, `studio-ground-detail.js`, `studio-background.js` | GR-QA-01, GR-QA-11, GR-QA-19, GR-QA-20 |
| editor: 2D editing, selection, imports and catalog | `index.html`, `studio-garden-example.js`, `studio-property-examples.js`, `studio-plan.js`, `studio-catalog-preview.js` | GR-QA-06, GR-QA-07, GR-QA-08, GR-QA-09, GR-QA-14, GR-QA-16, GR-QA-17, GR-QA-18, GR-QA-21 |
| water: Water and structure performance and layout | `studio-pond-builder.js`, `studio-water.js`, `studio-pond-bogs.js`, `studio-deck.js`, `studio-pergola.js`, `studio-gazebo.js`, `studio-pavilion.js`, `studio-sail.js`, `studio-crossing.js` | GR-QA-04, GR-QA-10 |
| site_review: Botanical identity, existing plants and clearance review | `studio-site-review.js` | GR-QA-02, GR-QA-03, GR-QA-13 |
| verification: Benchmarks, roundtrips, estimates and exports | `studio-performance.js`, `studio-client.js`, `studio-sheet.js`, `studio-recovery.js`, `studio-yard-objects.js` | GR-QA-05, GR-QA-12, GR-QA-15 |
| mobile_review: Mobile and accessibility verification | `studio-mobile.css` | GR-QA-21 |

GR-QA-21 is owned by the editor workstream for integration; the mobile workstream supplies CSS, device/accessibility evidence and reviewable adapter changes. Site review owns GR-QA-03/13 helpers; it does not alter private project classifications without evidence. Quantity verification specifies GR-QA-05's net-area contract and fixtures; the renderer and editor owners implement the shared surface priority and calculation integration.

## Findings and acceptance

The complete reproduction, baseline evidence filenames, source locations, confidence, status and acceptance criteria live in [qa-work-items.json](qa-work-items.json). Its original source line numbers are historical anchors; resolve functions in current source before editing.

| Finding | Priority | Owner | Current state | Required result |
|---|---|---|---|---|
| GR-QA-01 | High | renderer | Open | Paving stays continuous across intersecting surfaces on flat/sloped terrain and near/far cameras; object order cannot change priority. No saved geometry or material quantity mutation; screenshots and renderer regression required. |
| GR-QA-02 | High | site_review | Implemented; browser check pending | Stable Helenium ID, exact scientific name, family, source and existing instances remain unchanged; corrected common name/aliases appear consistently in search, catalog, schedules and exports. Verify other suspect joins individually. |
| GR-QA-03 | High | site_review | Open | Evidence-backed retained trees/shrubs stay fixed from Installation through Mature; new planting still grows; mixed scenes retain all coordinates, dimensions and quantities. Original private files stay untouched. |
| GR-QA-04 | High | water | Open | Reproducible before/after pond draw-call breakdown and navigation timings with hardware/build recorded; batching preserves water character, rocks and aquatic silhouettes. An explicit budget is agreed from measurements before closure. |
| GR-QA-05 | Medium | verification | Gross disclosure improved; net work open | Gross basis remains explicit with costs on/off and in CSV. Net mode uses the documented renderer priority, handles partial/rotated/concave overlaps and reports unsupported cases; 24x24 mulch intersected by a 2x30 strip has 48 sq ft overlap and 528 sq ft net mulch, or 4.888889 cu yd at 3 in. |
| GR-QA-06 | Medium | editor | Open | Four-point curved paths retain editable centerline and width through save/reopen, add/remove/move points, undo/redo and both views. Legacy outlines remain compatible; ambiguous outlines are not silently reverse-engineered. |
| GR-QA-07 | Medium | editor | Open | Visible overlay grid over lawn and paving at useful opacity; drawing order preserves labels/handles and exports. Grid visibility and snapping remain independent; zoomed-out spacing caption stays accurate. |
| GR-QA-08 | Medium | editor | Implemented; browser check pending | Editing the single plant Spread updates w/h atomically; invalid edits are rejected; rotation/height/position and nonplant edits preserve unrelated dimensions. Verify real undo/redo, save/reopen and growth preview. Import alone never rewrites an ellipse. |
| GR-QA-09 | Medium | editor | Open | Keyboard-accessible indexed search can select and focus first/middle/last of 10,000 objects with bounded result DOM and measured latency; no dropped items or unintentional movement. |
| GR-QA-10 | Medium | water | Open | Desktop preview and Apply/Cancel remain accessible during lower-field edits; mobile offers an explicit Preview/Edit flow. Apply changes once, Cancel changes nothing, preview does not steal focus. |
| GR-QA-11 | Medium | renderer | Open | Fit property, Fit selection and context views frame design bounds correctly for wide/tall layouts and mobile aspect ratios; zoom/pan does not mutate the project and export framing is documented. |
| GR-QA-12 | Medium | verification | Open | Downloadable reproducible benchmark records build, environment, warmup and sample count; build/update CPU, p50/p95 navigation frames, draw calls/triangles and supported GPU/heap/process data are separated. Unsupported values stay unavailable. |
| GR-QA-13 | Medium | site_review | Open | Read-only stage-specific report distinguishes plant canopy, access, structure and intentional groundcover overlaps, supports documented tolerances, links findings to objects and never edits/clips plants or changes counts. |
| GR-QA-14 | Medium | editor | Open | Invalid JSON/schema/species produces actionable field paths and expected values while preserving the current design; import preview/error download does not drop unknown objects. Old supported schemas still load. |
| GR-QA-15 | Low | verification | Open | Authoritative utility endpoints/connections and derived wire profiles are documented; normalized import-save is idempotent and geometric meaning is preserved. Explicit editable profiles survive by a supported override, if that feature exists. |
| GR-QA-16 | Low | editor | Implemented; browser check pending | One Three.js navigation help string agrees across modes with actual pointer handling; verify right orbit, middle/Shift pan, wheel zoom and edit gestures in a browser. Classic wording stays internally consistent. |
| GR-QA-17 | Low | editor | Implemented; browser check pending | Example descriptions omit brittle hard-coded totals or derive them from generators; generated projects and plant counts are unchanged and UI copy is reviewed. |
| GR-QA-18 | Low | editor | Open | Catalog shows the active season and clearly labels foliage/flower/fruit/dormant illustrations; changing season refreshes without hidden inherited state or unintended project changes. |
| GR-QA-19 | Medium | renderer | Open | Close/selected plants receive recognizable appropriate detail while distant stands preserve species habit and useful projected cover. Demonstrate allocation fairness/hysteresis and bounded cache/triangle cost at large counts. |
| GR-QA-20 | Medium | renderer | Open | Quality limits for shadows and active lights are visible; selected/visible light priority is deterministic; any export-quality option has measured costs. Do not imply engineered illumination or date/location sun analysis. |
| GR-QA-21 | Medium | editor | Open | Phone workflows retain useful canvas area and selected-object actions; keyboard/screen-reader/focus and responsive checks pass. Real iOS/Android gestures, orientation/background recovery and safe areas require recorded device evidence. |

GR-QA-15 is a compatibility condition until authoritative versus derived wire semantics are established. GR-QA-19/20 include intentional quality limits; expose and improve their effect rather than removing limits indiscriminately. GR-QA-12 is an observability gap. GR-QA-03 includes project setup. Preserve these distinctions in reports.

## Deeper verification matrix

Use disposable project copies and restore the starting project/preferences after browser work. Keep private input files local. Synthetic fixtures can be committed when they contain no real-site data.

| Coverage | Required evidence |
|---|---|
| Project examples | All seven residential/property examples, six pond templates and terrain example; record actual counts rather than trusting descriptive copy. |
| Real projects | The supplied municipal park, Senior Center, Cool Springs, acreage and personal examples; preserve original project JSON and compare parsed before/after structures. Use the accepted visual baseline where supplied. |
| Large scenes | At least 100, about 2,000 and 10,000 plants; selected/near/far detail, deterministic LOD allocation, cold/warm load and navigation. Mesh buffer bytes are a subset of memory, never total memory. |
| Growth/colony | Saved, Installation, Y1/Y3/Y5/Y10 and Mature; separate season. Test fixed retained plants, proposed stock, bed boundaries, barriers, hidden barriers and no saved-quantity mutation. |
| Editing | All object types; curved path/stone-run point operations; placement/move/pan/rotate; group editing; undo/redo; layers hide/lock; cancellation and one-step Apply. |
| Structures/water | Every type and nondefault configuration; roof wings/joins, mounting, deck stairs, gazebo/greenhouse, bogs/plumbing/aquatic groups, terrain/slope edges. |
| Export/persistence | Actual delivered 3D PNG, plan PNG, CSV, client HTML and printed/PDF page/scale. Open HTML and exercise frozen growth, navigation, saved views, tour, imagery credits and network dependencies. Do not bypass browser security denials. |
| Desktop input | Right/middle/modifier drags, wheel, 3D placement/movement, keyboard actions/focus and nonmutation during navigation. |
| Mobile/accessibility | Responsive simulation plus physical iPhone/iPad Safari and Android; touch pan/pinch/multitouch, orientation, background/restore, safe areas, keyboard/screen reader and WebGL context recovery. Record untested hardware explicitly. |
| Stability | Repeated load/edit/growth/export/close cycles, cache disposal and supported process/heap/GPU measurements. Record elapsed duration and number of repetitions. |
| Botanical/data | Exact stable ID/scientific/common/family/source joins; representative individual and mass LOD, developmental and seasonal states; BONAP/NAPA county eligibility separate from visual quality and owner-approved supplemental exceptions. |

## Score quality gates

The scores below are the original evaluator's provisional judgments, not measurements of the repaired branch. The acceptance column defines what the next category review must cover. A category can reach 100 only for an explicitly stated tested scope and environment after all its gates have evidence. Missing physical-device, visual, benchmark or export evidence remains unverified.

| Category | Original score | Evidence required for a full category review |
|---|---:|---|
| Overall usability / workflow | 64/100 | Complete create → edit → compare age → quantity review → export → reopen using clear controls; no high-priority workflow blockers. |
| 2D design tools | 72/100 | Editable curves, visible optional grid, bounded selection search, precise import diagnostics, nonmutating pan and reliable undo. |
| 3D graphics | 55/100 | Continuous ordered surfaces, useful framing, recognizable dense silhouettes at appropriate LOD, and clear light/shadow limits. |
| Plant models / botanical accuracy | 65/100 | Exact identity/source joins; botanical structures reviewed across representative LOD/season/development states; county eligibility evidence remains separate. |
| Growth and colony fill | 67/100 | Fixed retained plants, separately growing proposed stock, bounded colony geometry, barrier tests, clear estimated timing and read-only clearance review. |
| Hardscape / structures | 81/100 | All available catalog types and nondefault roof/deck/fence/wall/shade/growing-structure settings survive editing, mounting and roundtrips; visually inspect connections. |
| Water, drainage and terrain | 67/100 | All pond templates, bogs, aquatic groups, equipment/plumbing, contours and sloped terrain pass editing and visual checks with measured performance. |
| Planting composition | 69/100 | Useful saved views and scale, legible proposed/retained planting, appropriate groundcover knitting, reviewable access conflicts and species source distinctions. |
| Performance / scalability | 66/100 | Reproducible measured cold/warm build and navigation, supported memory/GPU metrics, repeated-session stability and declared tested hardware limits. |
| Mobile / accessibility | 62/100 | Task-appropriate canvas area, keyboard/screen-reader/focus checks and recorded physical iOS/Android gesture and recovery evidence. |
| Saving, quantities and exports | 70/100 | Idempotent supported-schema roundtrips, retained utility semantics, disclosed gross/net quantity basis, delivered PNG/CSV/HTML and verified print scale. |
| Professional competitiveness | 61/100 | Independent end-to-end user review across small residential, acreage, municipal and water projects against the agreed task checklist. |

For each category, the reviewer records five gate results: (1) correctness and high-priority findings, (2) ordinary and edge-case workflows, (3) appropriate visual/usability/source review, (4) measured performance and supported-device coverage, and (5) persistence/export/regression evidence. Each gate receives 0 (failed or absent), 10 (partial) or 20 (complete for the declared scope). These are **proposed future scoring rules**, not an automatic recalculation of the original score. Record the evidence and limits beside each gate; do not fill unknowns with full credit or raise a score merely because code was committed. The overall score is reassessed only when all categories have comparable scope and evidence.

## Lane completion record

Each lane returns its branch/PR and base/head SHAs, changed files, finding IDs, exact tests and results, screenshots/benchmark artifacts when appropriate, remaining blockers and integration dependencies. Use states `open`, `implemented`, `unit-tested`, `browser-verified`, `device-verified`, `merged` and `deployed` separately. Record user approval only when explicitly given. A PR description must identify whether the correction, integration and verification are complete.

Start with [QA-CHAT-PROMPTS.txt](QA-CHAT-PROMPTS.txt). Reserve a lane before beginning; do not duplicate an active owner's changes.

