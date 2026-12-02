# Shared plant size and growth publication

Read this with root `AGENTS.md`, `plant-models/GROWTH-CONTRACT.md` and `docs/STUDIO-HANDOFF.md`. The unified contract remains authoritative for complete species assets, migration order, developmental geometry, source review and mature-buffer preservation. This document implements its size-profile publication; it does not create a second metadata format or relax registry eligibility.

The current eight core reviews live in `studio-growth.js`; additional reviewed profiles belong in `plant-growth/reviewed-profiles.json`. Studio loads this JSON with `cache: no-store` on page startup. Routine publications need no runtime or editor edits. Exact palette ID **and** scientific name must match. Profile publication does not approve a mesh for production or establish county nativity.

## Plant builders — one complete species per run

Keep the assigned lane and migration queue. Read `plant-models/GROWTH-CONTRACT.md` and export its existing `metadata.growthProfile`, `growthArchitecture:true` and `architectureNote` alongside prior metadata. Use that contract's single profile schema; no `growthReview` wrapper or separate sidecar is required. Capture source-linked sizes and habit during the same candidate morphology research. Builders write only their own candidate/progress paths, not shared JSON, registry, editor or another lane.

All profile dimensions and project geometry are **feet**, while mesh buffers remain **Y-up meters**. Reference ranges are numbers `[minimum, maximum]`, with zero allowed only as an unknown lower bound for an explicit upper limit, or `null` when unverified. At least one height, spread or foliage range must be sourced. Separate foliage height from flower/seed stalk height when evidence permits. Do not invent nursery-stock sizes, spread rates or maturity dates. Design values must be positive; initial sizes must not exceed targets. Height/spread timing is independently editable from 0.25–200 years and remains an estimate.

Use Wildflower Center first, supplemental primary references when needed, and BONAP/NAPA for separate county nativity checks. Preserve source credits and terms; do not harvest bulk source data or images. If evidence or development validation is incomplete, retain a resumable draft and report exactly what is missing. Existing assets remain available. Legacy mesh-only validation is not eligibility for new publication under the unified growth contract; this handoff introduces no additional approval wait or whole-library audit.

## Publisher — shared JSON and age-capable generator together

Keep existing base/development validation, migration order, mature-buffer comparisons, revision flags, identity checks and rejection handling. Only a complete asset eligible under `GROWTH-CONTRACT.md` enters the registry. Publish its `metadata.growthProfile` in the shared JSON alongside its normal registry/ledger integration, preserving the eight core reviews and existing published entries. Missing or invalid profiles remain a specific growth blocker; never fabricate values or mark generic estimates verified.

With a checkout, the size-only helper is:

```sh
node --experimental-default-type=module plant-growth/publish-profile.mjs plant-models/drafts/<palette-id>.js --dry-run
node qa/growth-publication.mjs
node qa/growth-preview.mjs
```

The helper validates profile structure, exact palette identity and units/ranges; it does not verify botanical claims or mesh geometry. Removing `--dry-run` writes only local JSON. The normal `plant-models/publish-drafts.mjs --apply` now merges profiles with eligible registry additions. Commit the resulting JSON and normal publication files together using fresh source and branch SHAs. No routine edit to `studio-growth.js` or `index.html` is needed. Automated jobs must not use the helper's `--replace`; deliberate corrections require fresh source review and comparison with the existing record.

Connector-only runs can fetch `studio-growth.js` and evaluate its original pure API to call `validProfile` / `validPublished`, then merge the candidate's `growthProfile` into current JSON with the same exact ID/name and preservation checks. Use GitHub text-file/tree tools and fresh SHAs, committing registry and profile updates together. A missing local CLI is not a reason to stop after planning.

## New placements and property projects

Use `StudioGrowth.preparePlant(newObject, speciesRecord)` for individual, 3D and mass placement. Reviewed species receive `{basis:'profile'}` automatically; explicit user settings stay intact. Unreviewed species retain labeled editable estimates and can receive a matching review later. Asynchronous data loading refreshes palette and view sizes without modifying saved geometry, quantity, history or camera.

Property builders follow `docs/STUDIO-HANDOFF.md`: preserve measured installation dimensions, mark retained existing plants fixed and use the canonical year selector. Scale, source ranges, chosen design targets, simulated calendar timing and approval of developmental geometry remain distinct claims.
