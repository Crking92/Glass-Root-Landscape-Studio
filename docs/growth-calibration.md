# Small-plant growth calibration — 2026-12-02

This is a targeted review of eight existing palette taxa. No plants, cultivars, photographs or species meshes were added. The Lady Bird Johnson Wildflower Center is the primary botanical reference; NC State Extension supplements muhly spread and Ohio State supplements butterflyweed spread. Reference data retain the terms in [DATA-AND-LICENSE-NOTICES.md](../DATA-AND-LICENSE-NOTICES.md). The original palette source fields and URLs remain intact.

## Reference facts versus design choices

All dimensions below are feet. A selected design target is not a botanical maximum. Installation dimensions, times to target and frogfruit patch diameter are original, editable visualization assumptions; they are not verified nursery specifications, observed annual growth rates, or a calibrated prediction for a particular site.

| Existing palette ID | Species | Reference size / habit | Selected overall height × spread | Assumed installation height × spread | Assumed years to height / spread |
| --- | --- | --- | --- | --- | --- |
| p4 | Phyla nodiflora | Low spreading mat, height to about 0.5; no finite spread verified | 0.5 × 5 patch | 0.167 × 0.5 | 1 / 5 |
| p0 | Schizachyrium scoparium | Dense foliage mound 1.5–2; flower stems can reach 5 or more; source size note includes 7 | 3.5 × 1.5 | 0.75 × 0.4 | 3 / 5 |
| p1 | Muhlenbergia lindheimeri | Overall height 2–5; spread 3–4; bunchgrass | 4 × 3.5 | 1 × 0.75 | 3 / 5 |
| tz-salvia-farinacea | Salvia farinacea | Height 2–3 and approximately equally wide mound | 2.5 × 2.5 | 0.5 × 0.5 | 2 / 4 |
| tz-melampodium-leucanthum | Melampodium leucanthum | Low mound, commonly 0.5–1 high, 1–2 wide | 0.75 × 1.5 | 0.25 × 0.4 | 2 / 4 |
| tz-asclepias-tuberosa | Asclepias tuberosa | WFC height 1–2; OSU spread 1–1.5; stem clump | 1.75 × 1.5 | 0.5 × 0.4 | 3 / 5 |
| tz-asclepias-asperula | Asclepias asperula | Height 1–2; upright / sprawling clump; width unverified | 1.5 × 2 | 0.35 × 0.5 | 3 / 5 |
| tz-asclepias-viridis | Asclepias viridis | Height 9.75–25.5 inches; width unverified | 1.5 × 1.75 | 0.5 × 0.5 | 3 / 5 |

Blackfoot daisy's source includes differing descriptions: a commonly 6–12-inch mound, a size note nearer 6 inches, and occasional plants up to 1–2 feet. Its target uses the low habit. Little bluestem's foliage height must not be confused with its flowering culms; 3.5 feet is a design selection below the source's reported tall culms. Unverified spread values are labeled design allowances in the interface. A separate foliage-only height is not invented for the remaining species.

## References checked

- Frogfruit: https://www.wildflower.org/plants/result.php?id_plant=PHNO2
- Little bluestem: https://www.wildflower.org/plants/result.php?id_plant=SCSC
- Lindheimer's muhly: https://www.wildflower.org/plants/result.php?id_plant=MULI and https://plants.ces.ncsu.edu/plants/muhlenbergia-lindheimeri/
- Mealy blue sage: https://www.wildflower.org/plants/result.php?id_plant=SAFA2
- Blackfoot daisy: https://www.wildflower.org/plants/result.php?id_plant=MELE2
- Butterflyweed: https://www.wildflower.org/plants/result.php?id_plant=ASTU and https://u.osu.edu/plants/asclepias-tuberosa/
- Antelope-horns: https://www.wildflower.org/plants/result.php?id_plant=ASAS
- Green milkweed: https://www.wildflower.org/plants/result.php?id_plant=ASVI2

## Behavior and compatibility

Unconfigured plants in this reviewed set use **Species reference sizes** in growth views. This prevents a small saved symbol from becoming an unintended mature-size ceiling. Saved sizes view always retains the original geometry. Explicit target-size, installation-size and existing-plant settings remain authoritative; changing to the species-reference option is optional for those plants. Other taxa retain their earlier behavior. Profile matching uses both the stable palette ID and exact scientific name, so a cultivar does not silently inherit the wild species' profile.

Height and spread have independent editable times. Frogfruit reaches its low height while the drawn patch continues widening. Bunchgrasses and perennials can broaden after height stabilizes. The program reuses each original plant asset and changes its dimensions; it does not create additional plant objects or change quantities. It does not add stems, simulate seedling recruitment or mortality, or clip expanding patches to beds and paths. The foliage-height distinction is reference information, not a new age-specific leaf/stem geometry model.

New placements and catalog previews use the reviewed design dimensions. This is a runtime design overlay; historical source ranges are retained. Version-1 projects preserve optional growth settings, including the new profile basis and independent height time. Existing saved object dimensions are not migrated.

## Validation

`node qa/growth-preview.mjs` checks every current palette record across stages, unchanged saved geometry, profile matches, per-species targets, independent height/spread development, explicit legacy overrides and metadata validation. Browser cases cover actual controls, small saved objects growing beyond their old cap, source notes, undo, JSON/PNG export, Three.js camera retention and mobile controls. Browser execution results are in the corresponding Growth preview QA run; pure numerical checks alone do not establish visual or biological accuracy.
