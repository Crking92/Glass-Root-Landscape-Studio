# Landscape Studio — handoff for plant and property chats

Updated 2026-12-02. Read this and the current root `AGENTS.md` from `Crking92/Glass-Root-Landscape-Studio` when resuming work; a prior chat summary can describe an older version. Shared changes are in the repository. This document cannot change an already-running chat's cached context.

## Growth preview already implemented

The 2D and Three.js toolbars share Saved sizes, Installation, Years 1/3/5/10 and Mature / target. Season is separate. The authoritative saved project geometry is not resized by changing the viewing year. Current-view exports identify the estimated stage. Client HTML freezes the selected snapshot. Source size, design target, installation stock, growth timing and mesh approval are separate concepts.

Eight core size/habit profiles are reviewed: frogfruit (`p4`), little bluestem (`p0`), Lindheimer's muhly (`p1`), mealy blue sage (`tz-salvia-farinacea`), blackfoot daisy (`tz-melampodium-leucanthum`), butterflyweed (`tz-asclepias-tuberosa`), antelope-horns (`tz-asclepias-asperula`) and green milkweed (`tz-asclepias-viridis`). See `docs/growth-calibration.md` for references, chosen targets and limitations. Do not claim that every palette species or calendar curve has been verified.

Additional reviewed species come from `plant-growth/reviewed-profiles.json`, loaded afresh at editor startup. New model drafts follow `plant-models/GROWTH-CONTRACT.md`, including `metadata.growthProfile` and independently changing developmental geometry. The publisher validates complete assets and merges profiles using `plant-growth/README.md`; existing migration and mature-geometry preservation rules remain intact. This does not change plant quantities, nativity labels or production mesh approvals. Species without profiles retain labeled generic estimates; incomplete new assets remain resumable rather than bypassing publication requirements.

## Property JSON and installed landscapes

Keep version-1 Studio projects and the current `valid()` contract. Plant IDs must exist in the latest palette. Plant `w` and `h` represent the plan spread/depth in feet (normally equal); `height` is vertical height in feet. Do not substitute mesh meters, stage labels or a different file schema.

Use canonical optional `growth` settings:

| Plant situation | Settings |
| --- | --- |
| Existing plant that should stay fixed | `growth: {basis:'existing'}` |
| Saved dimensions describe measured/estimated installation stock | `growth: {basis:'installation', targetSpread, targetHeight, years, heightYears}` using source-supported targets and clearly estimated times |
| Deliberate user-sized mature target | `growth: {basis:'target', initialSpread, initialHeight, years, heightYears}` |
| Reviewed species profile is appropriate | `growth: {basis:'profile'}` or use `StudioGrowth.preparePlant()` when creating an object |

The supported numeric override keys are `initialSpread`, `initialHeight`, `targetSpread`, `targetHeight`, `years` (time to spread) and `heightYears`. Refer to `StudioGrowth.valid()` for exact ranges. Do not invent `age`, `matureWidth`, `growthRate` or other unsupported keys inside `growth`. Exact scientific-name matching keeps wild species separate from named cultivar records.

Preserve user/measured sizes and explicit overrides. Use `existing` for retained trees rather than shrinking them into new installations. Do not silently replace observed planting positions or dimensions with palette defaults. Unknown installation sizes and site conditions must remain estimates. For the eight reviewed profiles, unconfigured year views use reference sizes rather than treating a small saved symbol as a mature ceiling.

Prefer one editable project and the built-in viewing year. Avoid hand-written Year 3 / Year 10 scaling loops or a competing plant list. A previously baked year snapshot must be identified and frozen, or reconstructed from its original installation geometry, before applying another growth preview; otherwise it can be grown twice. Preserve valid private project files without publishing site plans, photos or coordinates to the public repository.

## Verification and coordination

Refresh file and branch SHAs before writes; other chats and plant automations work concurrently. Preserve unrelated source changes, approved geometry and user decisions. Run `node qa/growth-preview.mjs` and `node qa/growth-publication.mjs` for growth-related code/data work, with focused browser checks when controls or rendering change. Numerical checks do not establish field accuracy. Report what is implemented, what actually passed and which dimensions/rates remain unverified.

## Large mass-planting model priorities

2026-12-02: For improved mature visual cover in large planted scenes, the next candidate set is Zexmenia (`tz-wedelia-acapulcensis-var-hispida`, ready growth-aware draft), horseherb (`tz-calyptocarpus-vialis`, legacy prototype retrofit), inland sea oats (`tz-chasmanthium-latifolium`, legacy prototype retrofit), twistleaf yucca (`tz-yucca-rupicola`), skeleton-leaf goldeneye (`tz-viguiera-stenoloba`) and Mexican oregano (`supp-lippia-graveolens`, supplemental record; confirm eligibility before expanding the queue). Keep the normal migration order, lane ownership and publisher validation. No changes to registry, shared size profiles, queue or review approvals in the manual Zexmenia draft pass. Zexmenia passed 75 base and 150 development validation cases using the repository functions; visual review and publisher integration pending. Low-detail mesh foliage is enlarged illustratively, with 4,662 triangles at seed 42 mature; mass/proxy scene rendering still needs independent coverage/performance review. Do not use the new draft to claim all existing instances render with it. No private property geometry or county verification included.

Follow-up: Twistleaf Yucca (`tz-yucca-rupicola`) now has a complete growth-aware draft, with independently varying rosette offsets and leaf counts, twisted concave evergreen blades, flower bells and capsules. 75 base + 150 developmental tests passed using the actual repository validator functions; shared profile validation passed. Mature low-detail geometry is 3,760 triangles (seed 42). Preserve foliage versus flower-stalk height distinction: the current single-height normalization can compress the stalk, so live Studio review is still needed. No registry, publisher, queue, or review-ledger changes. Horseherb and inland sea oats retain their prior mature visual approvals; future age variants still require review. No site data published.

2026-12-02 continuation: Horseherb now has a registered growth-capable prototype (production integration remains false). Skeleton-leaf goldeneye (`tz-viguiera-stenoloba`) is an existing provisional palette entry, not in the approved automation lanes. A research-only, `ready:false` candidate exists at `plant-models/candidates/senior-center/tz-viguiera-stenoloba.js`; 75 base and 150 development cases passed with the actual repository validators, mature low LOD 7,888 triangles at seed 42. County-level BONAP eligibility and invasive screening are unresolved; keep out of publisher/registry and do not promote the nativity label. The 3 ft design height/spread preserves the current palette estimate, with source ranges and timing assumptions recorded separately. Dense low-detail canopy and large-scene performance still need visual/browser testing. Mexican oregano remains supplemental and on eligibility hold. No private site file or shared renderer/queue changed.

2026-12-02 owner decision: Build Mexican oregano (`supp-lippia-graveolens`, exact taxon `Lippia graveolens`) for supplemental landscape use despite not being a verified target-region native. This is a one-species exception, not authorization for other exotics or invasive plants. Retain the existing supplemental palette label and ecology restrictions. Complete growth-aware draft committed at `plant-models/drafts/supp-lippia-graveolens.js` (75 base + 150 developmental cases passed; mature low detail 8,258 triangles at seed 42). The existing publisher whitelist does not include supplemental IDs: coordinator must implement a narrowly scoped explicit assignment for this existing ID before publication, validate the profile and geometry normally, and preserve prototype/visual-review separation. Do not insert it into the verified regional native queue or infer user visual approval. Local BONAP county status remains unresolved. Sources distinguish the white-flowered Lippia from pink-flowered Poliomintha; verify actual installed taxon against field/specification when available. Existing 5 ft height/4 ft spread design retained, timing estimated. No site layout or shared renderer changed.
