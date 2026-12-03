# Unified plant asset and growth contract (v1)

For the single shared Studio/Mesh Lab workflow, one complete species has:
- Stable palette ID and exact scientific name; original procedural mesh with seeded variation, high/medium/low LOD, existing seasonal appearances, and a fourth argument `development=1` in `buildSpecies(seed,stage,detail,development)`. The normalized development parameter ranges 0 (installation) through .25, .5, .75, 1 (mature). Change actual architecture (branches, shoots, tillers, runners, rosettes, leaf count etc.) appropriate to habit; do not just uniformly scale a mature mesh. Season is independent of development. Retain nonempty, valid geometry at each stage; no unsupported exact age-to-phenology claims.
- Export metadata with all previous fields, plus `growthArchitecture:true`, `architectureNote` (what changes and limitations), and `growthProfile` as specified below. Only mark ready after passing both validators.
- Exact, independently checked botanical source links (Wildflower Center preferred; regional floras/extension supplement; BONAP for native distribution, not size). Preserve reference ranges separately from editable design assumptions. Record unknown dimensions as null; do not invent a published range. Installation size and growth duration are estimates, not observed annual rates. Do not scrape or copy copyrighted source prose.
- Growth profile schema (dimensions in feet, time in years):
```js
growthProfile: {
 scientific: "Exact palette name",
 habit: "Species-specific habit",
 reference: {height: [min,max], spread: null, foliage: null},
 design: {height: 3, spread: 3, initialHeight: .5, initialSpread: .5, heightYears: 3, spreadYears: 4},
 sources: [["Source name","https://..."]],
 note: "Explain sourced size/habit, unknowns, and estimated design/installation/growth assumptions."
}
```
The values above are schema examples, not botanical facts. Include at least one sourced dimension, or explicitly record all as unknown and hold for further research; new published profiles require at least one numeric range. Design defaults are not automatically biological maxima or measured growth rates.

Validation: run `node plant-models/validate-drafts.mjs plant-models/drafts/ID.js`. Publisher additionally requires development validation, and installs the exact-name profile into `plant-growth/reviewed-profiles.json` and age-enabled generator into registry.js together. See `plant-growth/README.md` for the publication helper, strict profile validation and connector-only procedure; this uses the same `metadata.growthProfile`, not a second metadata format. Legacy drafts may still pass old mesh-only validation so existing assets are not broken, but cannot enter the registry without the new contract. Existing registered assets remain available; retrofit one species at a time, preserving approved mature geometry byte-for-byte at development 1. Track age and size separately from prior visual approval; no approval inferred for juvenile variants. Do not replace previous eight reviewed profiles without evidence. Only publisher/coordinator writes registry, review ledger and shared profile JSON; routine species publication no longer rewrites studio-growth.js or the editor cache key. Runtime changes still belong to the coordinator. Workers own their species files, not shared renderer/registry. Site preview uses five quantized development states derived from editable size/time assumptions; not a scientific age prediction. Existing plants and saved sizes retain mature architecture.

Migration snapshot is in automation-queue.json (87 registered at cutover, 101 existing draft files including 21 not registered, one age-ready pilot and eight pre-existing sourced profiles). Counts are cutover counts, not ongoing progress. Work through registered assets and unpublished backlog, preserve revision flags, then build new complete assets. Frogfruit's first implementation is in frogfruit.js, with 375 valid development/seed/season/LOD cases and 75 exact mature-buffer comparisons. Live browser and performance verification remain required before production promotion.

## Colony-forming species (additive visualization contract)
Read `../docs/COLONY-FILL-CONTRACT.md` when modeling spreading taxa. Record source-supported spread mechanisms and recommended candidate IDs in existing metadata notes and lane progress. Separate colony density from the fourth `development` argument; preserve approved mature buffers. Do not write the shared colony curves from a species lane or introduce a competing growth schema. Existing readiness gates stay unchanged.
