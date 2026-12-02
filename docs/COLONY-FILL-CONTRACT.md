# Colony fill — shared Studio and species model contract (v1 pilot)

Owner direction, 2026-12-02: spreading groundcovers should continue thickening after individual height, spread and developmental architecture reach their target. This is a visual estimate of establishment, not a field prediction.

## Current implementation
`studio-growth.js` owns `StudioGrowth.colonyProfiles` and `colonyFill(originalPlant, exactPaletteRecord, stage)`. This is independent of existing `development`, spread, height, and seasonal appearance. Exact ID AND scientific name are required. The index's `colonyViewSnapshot` adds temporary `colonyFill` to the rendered snapshot only; never write it into editable project JSON, quantities, undo history, native flags or ecology calculations. Saved sizes and fixed existing plants get no assumed-age overlay. Client presentation snapshots may retain the derived value, as a frozen view.

| ID | Taxon | Mechanism | Installation | Y1 | Y3 | Y5 | Y10 / mature |
|---|---|---|---:|---:|---:|---:|---:|
| p4 | Phyla nodiflora | Creeping stems root at nodes | 0 | .30 | .72 | .92 | 1 |
| tz-calyptocarpus-vialis | Calyptocarpus vialis | Spreading mat and recruitment | 0 | .25 | .68 | .90 | 1 |
| tz-bouteloua-dactyloides | Bouteloua dactyloides | Stolons and recruitment | 0 | .40 | .80 | .96 | 1 |

Numbers are illustrative fractions of the **additional visual mat layer's capacity**, not percentages of real bed cover, guaranteed time to closure or botanical maximum spread. Actual establishment varies with spacing, seed/stock, competition, light, soil, weather, water and maintenance. Existing underlying foliage remains visible. Sources support habit/mechanism only:
- [Wildflower Center herbarium: frogfruit](https://www.wildflower.org/herbaria/show.php?id=585)
- [Wildflower Center: horseherb](https://www.wildflower.org/plants/result.php?id_plant=cavi2)
- [Extension: buffalograss stolons](https://ask.extension.org/kb/faq.php?id=246774)

The Three.js renderer appends an irregular low foliage surface in normalized coordinates (radial extent <= .49 of plant width, y within [0,1], maximum 96 extra triangles per instance). It reuses instanced batches and accounts for the layer in the existing actual triangle cost allocator. All LODs support it; the original mesh buffers are preserved as an exact prefix, including approved mature geometry. Cache and model signatures include the derived fill state. Buffalograss gets winter tan coloration; broadleaf seasonal stress is not simulated beyond the existing appearance logic. No new plants, no changes to saved dimensions, no off-footprint recruitment, no bed-wide flood fill, no explicit clipping of existing plant footprints to sidewalks. Neighboring mats can visually join where their existing footprints touch or overlap. Gaps outside those footprints remain. Future bed-constrained patch unions/recruitment require explicit geometry and barrier testing. Live visual and GPU performance checks remain necessary.

## Instructions for all plant model chats / automated lanes
- Read this document alongside AGENTS.md, GROWTH-CONTRACT.md, and the shared handoff. Keep the current lane assignments and one-species migration rules.
- When researching an exact taxon, distinguish bunch/clump, creeping stolons, rooting stems, rhizomes, suckers, and seed-recruiting colonies. Record source-supported mechanism, uncertainty, and management constraints in the draft metadata notes / architectureNote; use the existing growthProfile, not a second growth schema. A plant that merely self-seeds is not necessarily a continuous groundcover.
- Model developmental architecture with appropriate runners, ramets, tillers and branches; do not substitute uniform scaling. Keep approved mature buffers byte-for-byte at development=1 and preserve review flags.
- Recommend additional colony-fill candidates in the handoff or the lane's own progress notes, with exact stable ID, scientific name, evidence links, seasonality, proposed visual fill fractions clearly labeled estimates, and a reason to model a continuous patch. Do not change shared colonyProfiles, renderer, publisher, queue or existing profiles from an individual species lane. Coordinator reviews and integrates eligible candidates. No new supplemental or invasive taxa authorized.
- Validate ordinary base/development geometry and profile schema as before. Colony-fill support is additive and not a new publication gate. The coordinator owns age-stage, bounds, monotonic coverage, cache, budget and nonmutation regression testing. No claims of live performance or visual approval without browser evidence.

## Verification
`node qa/colony-fill.mjs` checks monotonic fill, exact IDs, render-only metadata, fixed plants, footprint bounds, preserved base buffers, per-instance cap and cache invalidation. Run existing growth preview/publication tests and focused live checks before declaring production verification. Compare Installation, Year 1, Year 3, Year 5 and Mature on a real planted bed.
