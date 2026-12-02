# Shared plant assets — contract v1

Owners: botanical-model chat owns this directory and species-mesh-lab/. Studio chat owns studio-three.js and main editor. Coordinate before replacing the working Studio muhly generator.

## Backlog publication — 2026-12-02, additional regional species

- Published Leadplant (75 validator cases, zero warnings), Indigo Bush (75 validator cases, zero warnings), Bushy Bluestem (75 validator cases, zero warnings), Broomsedge Bluestem (75 validator cases, zero warnings), Eastern Red Columbine (75 validator cases, zero warnings), White Prickly Poppy (75 validator cases, zero warnings), Swanflower (75 validator cases, zero warnings). No palette or main renderer changes; live visual and deployment checks pending. Texas indigo bush held for species-specific morphology confirmation; oversized box elder and Ohio buckeye require LOD optimization before publication.

## Owner approvals and backlog publication — 2026-12-02

- Recorded owner approval of black dalea, Texas hogplum, spiny hackberry and American smoke tree foliage revisions.
- Published Common Yarrow (75 validator cases, zero warnings), Spotflower (75 validator cases, zero warnings), Featherleaf Desertpeony (75 validator cases, zero warnings), Brownfoot (75 validator cases, zero warnings), Bigtooth Maple (75 validator cases, zero warnings). No palette or main renderer changes; live visual and deployment checks pending.

## Owner foliage revisions — 2026-12-02, part B

- Spiny hackberry and American smoke tree: denser attached foliage and inner canopy fill at all LODs. tz-celtis-ehrenbergiana: 75 cases passed; mature H/M/L 14910/11070/8430 triangles; 0 warnings. tz-cotinus-obovatus: 75 cases passed; mature H/M/L 124516/72448/38744 triangles; 0 warnings. Revision flags retained pending visual review; no palette or editor changes.

## Owner foliage revisions — 2026-12-02, part A

- Black dalea and Texas hogplum: denser attached foliage at all LODs. p5: 75 cases passed; mature H/M/L 204960/81228/51156 triangles; 0 warnings. tz-colubrina-texensis: 75 cases passed; mature H/M/L 141990/103608/71370 triangles; 0 warnings. Revision flags retained pending visual review; no palette or editor changes.

## Manual publication backlog — third batch, 2026-12-02

- Registered Black Dalea (validation run 46838277172), Texas Hogplum (validation run 46837512472), American Smoke Tree (validation run 46829198979), Carolina Snailseed (validation run 46813921438), Old Man's Beard (validation run 46807347865), Rose Heath (validation run 46807258917), Desert (Spiny) Hackberry (validation run 46800248521) as review-pending prototypes. Exact draft blobs matched successful 75-case validation runs. No geometry, palette or production defaults changed. Live rendering and deployment not verified.

## Manual publication backlog — second batch, 2026-12-02

- Registered Dayflower (validation run 46868015392), Texas Croton (validation run 46866912029), Goldenmane Tickseed (validation run 46857405442), Larkspur (validation run 46846856462) as review-pending prototypes. All four exact draft blobs matched successful 75-case validation runs. No geometry, palette or production defaults changed. Live rendering and deployment not verified.

## Manual publication backlog — 2026-12-02

- Registered Engelmann's Daisy, Snake Herb, Clasping Coneflower as review-pending prototypes. Exact draft blobs matched successful GitHub Actions validation runs 46921581825, 46909557678 and 46887833771 (75 cases each); no geometry, palette or production defaults changed. Live rendering and deployment not verified. Purple lovegrass remains held because its ready flag is false.

## Species 017–020 — first automation draft publication (lab 0.14)

- Antelope-horns milkweed (`tz-asclepias-asperula`): manually triggered Lane 1 draft, low ascending stems, narrow alternate leaves, pale green umbels with dark floral hoods and curved follicles. [Wildflower Center](https://www.wildflower.org/plants/result.php?id_plant=ASAS). Mature seed 42 high/medium/low triangles: 48,582 / 21,084 / 8,980.
- Butterflyweed (`tz-asclepias-tuberosa`): unattended Lane 1 draft, upright branching stems, narrow alternate leaves, orange flattened umbels and spindle pods. [Wildflower Center](https://www.wildflower.org/plants/result.php?id_plant=ASTU), [UW Extension](https://hort.extension.wisc.edu/articles/butterflyweed-asclepias-tuberosa/). 49,280 / 31,790 / 20,770.
- Sideoats grama (`p2`): automated draft, narrow basal foliage, unilateral pendent flowering branches and orange-red accents, tan dry heads. [Wildflower Center](https://www.wildflower.org/plants/result.php?id_plant=BOCU). 46,272 / 24,360 / 9,880.
- Escarpment live oak (`p8`): automated draft, short trunk, broad branching canopy, elliptic foliage, acorns and spring catkins. [Wildflower Center](https://www.wildflower.org/plants/result.php?id_plant=QUFU). 234,310 / 107,590 / 49,990. Canopy leaf sprays and twig connectivity need particular visual review. Registry adapts array metadata to text notes, with primary URL used as morphology link.
- 300 raw and 300 normalized configurations passed, including exact stable ID/scientific match to palette, repeatability and seed variation. No existing geometry altered; eight pending owner reviews, twelve approved. All new shapes are original procedural interpretations; source prose and images not imported. Live browser/deployment and botanical visual review outstanding; low-detail oak and butterflyweed remain comparatively expensive. The manual publication completed the pending drafts while unattended publisher had reported zero publications.

## Species 015–016 — blackfoot daisy and American beautyberry (lab 0.13)

- Blackfoot daisy, stable ID `tz-melampodium-leucanthum`: [Wildflower Center MELE2](https://www.wildflower.org/plants/result.php?id_plant=MELE2), [Flora of North America](https://efloras.org/florataxon.aspx?flora_id=1&taxon_id=250067172). Low branching mound, opposite narrow gray-green leaves with occasional lobing, individual terminal heads with 8–12 cream-white rays and yellow disk florets. Buds, dry heads and partial winter foliage illustrative; hair and fruit detail simplified. Mature seed 42 high/medium/low triangles 86,322 / 27,132 / 8,287. Default 1.5 ft height × 2.5 ft spread unchanged.
- American beautyberry, stable ID `tz-callicarpa-americana`: [Wildflower Center CAAM2](https://www.wildflower.org/plants/result.php?id_plant=CAAM2), [NC State Extension](https://plants.ces.ncsu.edu/plants/callicarpa-americana/). Arching woody shrub with opposite broad toothed leaves, pale pink axillary flowers, purple fruit rings hugging branches in fall and sparser retained winter fruit. Fruit density, leaf color and retention illustrative. Mature seed 42 high/medium/low triangles 191,024 / 43,968 / 11,504; fall 613,692 / 78,416 / 19,568. High-detail fruit stage is expensive; use medium or low for landscape-scale instances pending performance refinement. Default 5.5 ft height × 4.5 ft spread unchanged.
- All 150 raw and 150 normalized combinations passed geometry validation, deterministic seed and exact scientific-name lookup tests passed, lab module syntax checked. Prior twelve approvals and four pending models preserved accurately. True-scale controls retained; browser appearance, performance and Pages deployment unverified. No main-editor edits or production promotion.

## Species 013–014 — mealy blue sage and Texas lantana (lab 0.12)

- Mealy blue sage, stable ID `tz-salvia-farinacea`, [Wildflower Center SAFA2](https://www.wildflower.org/plants/result.php?id_plant=SAFA2) and [reference gallery](https://www.wildflower.org/gallery/species.php?id_plant=SAFA2). Upright to spreading herbaceous mound, opposite gray-green lanceolate leaves concentrated below upper flower spikes, blue bilabiate flowers arranged in close whorls with pale mealy calyces. Lateral spike shoots connected; winter dry spikes and partial foliage stylized. Mature seed 42 high/medium/low triangles 105,916 / 40,008 / 15,024. Studio default 2.5 ft tall × 2.5 ft spread unchanged.
- Texas lantana, stable ID `tz-lantana-urticoides`, [Wildflower Center LAUR2](https://www.wildflower.org/plants/result.php?id_plant=LAUR2), [Gibson Williamson County morphology](https://w3.biosci.utexas.edu/prc/K12/pages/Lantana%20urticoides.html). Spreading woody shrub with opposite broad coarse-toothed leaves, long axillary peduncles, compact rounded yellow-centered orange-red heads of four-lobed tubular florets, dark fruit in illustrative fall stage. Microscopic hairs and occasional prickles omitted. Native species, not L. camara or named hybrid. Mature seed 42 high/medium/low triangles 323,760 / 61,080 / 12,920; high geometry reduced from initial 519,192. Studio default 4.5 ft tall × 4 ft spread unchanged.
- Final 150 raw and 150 normalized combinations passed; deterministic seed and exact scientific-name lookup tests passed. Lab module syntax checked, true-scale controls and previous model imports preserved. Twelve approved species and boxed cenizo untouched; two new models pending visual review. Live deployment/browser and landscape-scale performance unverified. No production or palette edits; hourly workers should skip registered IDs.

## True-scale reference preview — lab 0.11.1

- Owner requested a six-foot human reference. Added optional True scale (feet) view with a stylized standing 6 ft figure and measured ground grid; Close-up remains default. Reads current Studio palette dimensions from the same-origin index.html JSON without executing its script. Does not duplicate plant data, change any generator, edit production scene code, or alter saved projects.
- Scales normalized plant mesh to current default height/spread in feet (converted to meters), re-normalizes normals, and places figure alongside plant. Grid starts at 1 ft spacing and increases for exceptionally large scenes; actual interval is displayed. Camera fits each scene so zoom is not locked between species; relative size within each view is physically consistent. Seasonal and managed forms retain design dimensions, not growth-age simulation. Existing estimate flags and height overrides shown. If the palette cannot load, true scale is disabled and close-up remains available.
- Tested all 359 palette dimension records, 10 synthetic reference cases, and 26 real low-detail scene cases (12 species plus boxed cenizo, each with/without person). Heights, finite matching buffers, and exact 1.8288 m person height passed; inline lab script syntax passed. Actual browser rendering and deployment still need review. No new species in this feature batch; 12 approved species retained.

## Species 011–012 — Turk's cap and rock rose (lab 0.11)

- Owner liked boxed cenizo after positive feedback on revised flame acanthus, natural cenizo and prickly pear; record these as accepted in review ledger, including managed form separately. Ten prior species and one managed form retained, no production promotion.
- Turk's cap, stable ID `tz-malvaviscus-arboreus-var-drummondii`: [Wildflower Center MAARD](https://www.wildflower.org/plants/result.php?id_plant=MAARD), [Gibson Williamson County account](https://w3.biosci.utexas.edu/prc/K12/pages/Malvaviscus%20arboreus%20drummondii.html). Multi-stem branching, broad alternate lobed toothed leaves, long petioles, solitary twisted overlapping crimson petals with extended staminal column, red segmented fleshy fruit. Microscopic hairs omitted; winter thinning illustrative. Mature seed 42 high/medium/low 111,139 / 42,820 / 10,231 triangles.
- Rock rose, stable ID `tz-pavonia-lasiopetala`: [Wildflower Center PALA13](https://www.wildflower.org/plants/result.php?id_plant=PALA13), [Gibson Williamson County account](https://w3.biosci.utexas.edu/prc/K12/pages/Pavonia%20lasiopetala.html). Lower spreading many-stemmed shrub, alternate smaller ovate toothed leaves, open five pink fan petals with pale throat and yellow anthers, brown segmented fruit. Winter retention illustrative, hairs simplified. Mature seed 42 high/medium/low 139,160 / 36,624 / 8,836 triangles.
- 150 raw and 150 normalized configurations passed numerical validation, seed repeatability and variation checks passed; lab script syntax passed. Draft paths retained for automation deduplication, prior models unmodified. Two new prototypes pending visual review; live deployment and performance not independently verified. Main editor unchanged.

## Cenizo optional managed form — lab 0.10.2

- Owner requested a recently pruned, boxed evergreen shrub after positive feedback on the revised three spotlight models. Added optional `form: 'pruned-box'` for the same cenizo species ID; all five natural seeded forms remain default and unchanged. No duplicate taxon or cultivar. Clipped sides and flat top with subtly rounded edges and tapered lower crown, individually modeled silver foliage and occasional retained flowers (recent pruning is an illustrative managed condition, not a pruning recommendation or flowering prediction).
- New managed form: 200,914 / 80,962 / 28,186 triangles for mature seed 42 high/medium/low. All 75 raw and 75 normalized managed-form configurations passed; repeatability, seed variation, default natural equivalence, unsupported form rejection and lab syntax passed. Lab-only growth-form selector; main editor does not yet persist or select this form, nor were previous project records altered. Browser visual review and deployment pending.

## Owner review 01 — flame acanthus, cenizo and prickly pear (lab 0.10.1)

- Flame acanthus: owner requested mature 5–6 ft height and denser flowers. Five high-detail mature seeds measure 5.98, 5.69, 5.06, 5.79 and 5.67 ft in raw mesh; increased floral site probability and extended flowering down distal shoots. Main palette default height 4 → 5.5 ft, with explicit owner design-height override and original botanical source range 3–5 ft retained. Existing project object dimensions unchanged.
- Cenizo: five seed-driven crown proportions/asymmetries; more low lateral branches, varied upright/spreading shoots and fuller axillary bloom coverage; broadens petal silhouettes. High-detail geometry is heavier; performance review pending.
- Prickly pear: five rather than seven basal pads at high detail, fewer daughter pads and more space between basal branches. Spines, flowers and fruit retained.
- Mature seed 42 high/medium/low triangles: flame 115,136 / 44,456 / 8,696; cenizo 385,772 / 103,836 / 29,296; pear 58,860 / 23,894 / 5,166. 225 raw and 225 normalized revised configurations passed; seed repeatability/variation and syntax checks passed. All three remain pending owner review. Earlier seven generators untouched. Browser visual review, deployment and performance not independently verified.

## Species 008–010 — flame acanthus, Texas sage and Texas prickly pear (lab 0.10)

- Owner-requested spotlight batch, published from the existing lane draft paths to avoid duplicate work. Stable IDs `p9`, `tz-leucophyllum-frutescens`, `tz-opuntia-engelmannii`. Seven approved earlier models untouched. Future lane workers/publisher must skip registered IDs regardless of quote style or draft existence. Review ledger marks all three pending; no production promotion.
- Flame acanthus: [Wildflower Center ANQUW](https://www.wildflower.org/plants/result.php?id_plant=ANQUW). Loose woody pale-barked deciduous shrub, opposite lanceolate light green leaves, distal red-orange tubular flowers and stylized extended stamens, winter bare branching. Bark exfoliation and capsules simplified. Mature seed 42 triangles 73,458 / 25,448 / 6,836.
- Texas sage/cenizo: [Wildflower Center LEFR3](https://www.wildflower.org/plants/result.php?id_plant=LEFR3), [NC State Extension](https://plants.ces.ncsu.edu/plants/leucophyllum-frutescens/). Dense irregular silver-gray crown, crowded alternate rounded leaves, solitary axillary flared five-lobed pink-lavender flowers, retained winter foliage. Stellate hairs represented by color rather than literal hairs; flowering flush illustrative. Mature seed 42 triangles 241,296 / 64,476 / 18,584.
- Texas prickly pear: [Wildflower Center OPENL](https://www.wildflower.org/plants/result.php?id_plant=OPENL), [Flora of North America species account](https://efloras.org/florataxon.aspx?flora_id=1&taxon_id=242415194). Central Texas var. lindheimeri informs appearance; broader existing species ID retained. Branched flattened pads, areoles, yellowish spines, distal yellow many-tepaled flowers, red-purple tunas, green winter pads. Glochids stylized by color only. Mature seed 42 triangles 158,484 / 48,118 / 8,376.
- 225 raw and 225 normalized new-model configurations passed finite/matching arrays, color/bounds tests; deterministic ID/name equality and seed variation passed. Full 750-case combined attempt timed out; do not claim pass. Data-driven lab dropdown and extra source notes/stage labels/framing for new models; lab script syntax passed. Live deployment, actual appearance and performance not independently verified. No main editor, palette or previous generator changes.

## Species 007 — Texas frogfruit (lab 0.9)

- Added original `frogfruit.js` using existing stable palette ID `p4`, Phyla nodiflora. Six previously approved species geometry files untouched.
- Primary [Wildflower Center PHNO2](https://www.wildflower.org/plants/result.php?id_plant=PHNO2); supplemental [A. C. Gibson, Vascular Plants of Williamson County](https://w3.biosci.utexas.edu/prc/K12/pages/Phyla%20nodiflora.html) and [Kew morphology](https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:194567-2/general-information). Creeping stems root at nodes in nature; opposite spatulate/obovate leaves toothed distally; small axillary pedunculate, purple-bracted headlike spikes, becoming cylindrical; semi-evergreen. Subsurface roots and microscopic hairs omitted.
- Low irregular connected mat with branching runners, paired wedge-based serrated leaves, ascending peduncles and rings of tiny pale pink-white four-lobed corollas around purple spikes. Five individual seeds, five appearance stages, three levels of detail. Fine features selectively enlarged at lower detail; winter thinning/browning and fall flowering density illustrative, not exact phenology. No variety or cultivar claim.
- Mature seed 42: 89,493 / 31,304 / 8,904 triangles (high/medium/low). All 75 raw frogfruit configurations and 525 normalized shared model configurations passed finite/matching buffer, bounds and color tests. ID/scientific-name lookup, seed reproducibility and variation, lab syntax passed. Higher default viewing angle and bounds-based framing for low groundcover; switching species resets preview camera. Actual browser appearance, deployment and performance still unverified. Main editor, palette and production defaults unchanged. Next detailed species: antelope horns milkweed.

## First palette expansion — 44 provisional concept plants (2026-11-27)

- Owner authorized basic versions of the reviewed candidate plants. Main editor palette-only coordinated change: 26 priority nursery entries plus 18 additional Austin NPSOT taxa (Gregg's mistflower counted once). Existing 315 records byte-identical in the inline array; total 359. New IDs stable `tz-*`. Gregg's mistflower accepted name Conoclinium dissectum retains nursery synonym in aliases; Fallujia spelling corrected to Fallugia. Candidate sources: [Native Texas Nursery public catalog](https://nativetx.com/wholesale/catalog), [NPSOT Austin spring plant sale](https://www.npsot.org/chapters/austin/austin-plant-sale-list/), [Wildflower Center Central Texas collection](https://www.wildflower.org/collections/printable.php?collection=TX_central). Candidate listing is not county nativity evidence.
- New rows use existing generic growth-form renderers, editable illustrative dimensions and bloom colors, explicit provisional/range review pending labels in plant search, mass selection and selected-plant inspector. No new ecological claims or bloom months; unknown ecology excluded from evidence-based positive filters, illustrative height and color excluded from their evidence filters. No named selections, unresolved mixes, nonnative screening queue or invasive-risk holds included. Full BONAP county screening, taxonomy and species-specific morphology/phenology still pending. No private prices.
- Validated 44 new scientific-name searches, exclusion from nectar/bloom month/height filters, unique IDs and names, prior 315 records unchanged, inline script syntax. Browser placement/export and live deployment still unverified. Six approved detailed models unchanged; generic additions are not counted as detailed species models. Main scene renderer untouched. Next detailed model: frogfruit.

## Owner visual review and palette expansion checkpoint (2026-11-27)

- Owner explicitly accepted all six current lab prototypes, including red yucca. Preserve current geometry for all six as visual benchmarks; this is not automatic production promotion. Existing 315 palette taxa are owner-approved under the established native-range rules; do not redo their prior nativity review or alter their IDs.
- [Palette expansion review](palette-expansion-review.json) records 216 botanical-label nursery rows (101 exact existing matches, 115 other rows), plus five supplemental common-name-only rows. It contains no prices, stock counts or customer data. Of the unmatched rows, 26 are priority native-range candidates, 33 require origin/invasive screening, 37 are named selections/hybrids, nine risk holds, five infraspecific reviews, four potential spelling/synonym matches and one unresolved mix. Counts refer to rows, not distinct species. Additional 19 names from NPSOT Austin plant sale are absent by exact name, including Gregg's mistflower under its accepted name candidate already present in nursery review. No automatic synonym merges or unverified native labels.
- Confirmed invasive evidence sources recorded for Lantana camara, Ruellia simplex, Lantana montevidensis, Sphagneticola trilobata (Florida evidence) and Vitex rotundifolia (coastal evidence); other risk holds remain unresolved, not confirmed invasive. All held outside planting palette. No private pricing data published. No main editor/palette changes in this batch; candidate records staged for coordinated additions and BONAP range screening. Next individual mesh: frogfruit.

## Native-first palette policy — owner direction

- Prioritize straight species native to Hays County and the owner's selected surrounding counties, then other Texas natives and carefully selected nearby-region natives. Confirm county distribution using BONAP/NAPA before assigning local-native labels. Do not equate Texas-native with Hays-native. Range expansion and exact county boundaries remain to be coordinated.
- Selected nonnative ornamentals may eventually be added in a separate opt-in category after screening. Clearly identify origin, taxon/cultivar identity and evidence; never imply equal ecological value or a native designation. Unreviewed status is not a safety claim.
- Screen proposed additions against [Texas Invasives](https://www.texasinvasives.org/plant_database/), [Texas Department of Agriculture regulated list](https://texasagriculture.gov/Regulatory-Programs/Plant-Quality/Noxious-and-Invasive-Plants), and relevant regional evidence. Absence from the regulated list does not establish noninvasiveness. Exclude known invasive taxa from normal planting recommendations; any future existing-site inventory/removal visualization must be explicitly labeled, separated from recommended palette and respect applicable restrictions. No exotic species added or current palette recategorized in this batch. Main Studio UI implementation requires coordination.
- Private pricing and Professional Studio deferred at owner's request.

## Species 006 — red yucca (lab 0.8)

- Added original `red-yucca.js` under existing stable palette ID `tz-hesperaloe-parviflora`, Hesperaloe parviflora. Previous five species generators byte-identical.
- Primary [Wildflower Center HEPA8](https://www.wildflower.org/plants/result.php?id_plant=HEPA8): basal evergreen linear leaves, arching pink flowering stalks, coral tubular flowers about 35 mm, plum winter foliage, capsules. Supplement [Oregon State University](https://landscapeplants.oregonstate.edu/plants/hesperaloe-parviflora): narrow leathery blue-green leaves with marginal fibers, 2.5–3 cm woody capsules. [FNA searchable species excerpt](https://www.efloras.org/florataxon.aspx?flora_id=1&taxon_id=242101656) supports marginal threads and narrow blades; full page returned 403. No county-level native designation assigned.
- Clumping basal rosettes, channel-shaped thick arching blades, attached curled fibers, multiple tall branching pink stalks with coral tubular flowers and six stylized tepal tips, early buds, green/brown capsules, plum-tinted evergreen winter foliage. Five seeds, five illustrative stages, three LODs; selected fine dimensions and counts artistic. No yellow selection or cultivar modeled. Bounds-based lab framing used for red yucca; stage labels adapted.
- Mature seed 42: 51,380 / 19,140 / 5,616 triangles. All 75 raw red yucca and 450 normalized registry cases passed finite/matching buffers, bounded colors and normalized dimensions; seed repeatability/variation and exact ID/name match passed; lab syntax passed. Browser appearance, deployment and performance pending. Main editor and palette untouched; no production promotion.

## Realism review 06 — fuller mountain laurel (lab 0.7.1)

- Owner requested denser foliage and fuller flowers. Compound leaves per twig increased 8/6/4 to 10/8/5 (high/medium/low), leaflets slightly larger, raceme length and flowers per raceme increased (13/10/7 to 18/14/9); more terminal racemes and occasional additional distal racemes. Existing trunk, branch, and pod construction retained. Source citations unchanged; counts and proportions are artistic.
- Mature seed 42 triangle counts: 244,436 / 97,920 / 31,596 (previously 184,572 / 69,408 / 23,788). All 75 laurel raw mesh configurations passed finite/matching array checks and lab syntax passed. Higher cost still requires real performance review. No other species generators, main editor or palette edited. Previous laurel blob `2bd77a779a7f4a144242852e8815d2cbae40f36e` preserved in history; visual/browser/deployment verification pending.

## Species 005 — Texas mountain laurel (lab 0.7)

- Added original `texas-mountain-laurel.js` under stable palette ID `p7`, Dermatophyllum secundiflorum. Existing four species generators preserved byte-for-byte. Owner gave positive visual feedback on mistflower lab 0.6.1; preserve its current geometry as visual benchmark, not default production approval.
- Primary [Wildflower Center DESE5](https://www.wildflower.org/plants/result.php?id_plant=DESE5), checked 2026-11-27: evergreen, typically multitrunk small tree, dark leathery pinnate leaves with seven to nine rounded leaflets, drooping lavender racemes, persistent gray-to-brown pods. [Oregon State University](https://landscapeplants.oregonstate.edu/plants/dermatophyllum-secundiflorum) supports alternate pinnate leaves, entire rounded leaflets, pea flowers, constricted pods; [Texas Wildbuds](https://texaswildbuds.com/dermatophyllum-secundiflorum.html) supports drooping racemes. No new county-level nativity determination.
- Original connected curved trunk/branch meshes, three to five trunks, alternate compound leaves with three or four paired leaflets plus terminal leaflet, modeled banner/wings/keel petals, drooping raceme axes and constricted pod surfaces. Evergreen foliage across all stages; young/mature = early/full flowering, fall/dry = pod-bearing, leafy = foliage only. Stage labels illustrate appearance rather than calendar prediction. Foliage colors, branching, numbers and fine parts are artistic approximations; seed interiors, microscopic pubescence and bark microtexture omitted.
- Mature seed 42: 184,572 / 69,408 / 23,788 triangles (high/medium/low); all 75 raw laurel configurations and 375 normalized registry configurations passed numerical checks, seed repeatability/variation and exact ID/name lookup passed, lab syntax passed. Tree-specific bounds-based camera framing added to lab; earlier species framing unchanged. Actual browser appearance, camera behavior, deployment and performance pending; no mass proxy yet, no production approval. Main editor, studio-three.js and palette untouched.

## Realism review 05 — fragrant mistflower terminal bouquets (lab 0.6.1)

- Owner reference photo emphasizes white clusters at outward branch ends, separated by leafy green canopy. Revised only mistflower bloom placement and cluster geometry; no image copied. Existing Wildflower Center AGHA4 and Texas Wildbuds citations retained.
- Distal shoots are prioritized, with occasional upper secondary bouquets. A shared peduncle supports three or four short secondary sprays, each bearing tightly grouped heads; one central head completes the gently domed cap. High/medium/low have 17/13/10 modeled heads per bouquet. These counts and dimensions are artistic, not diagnostic measurements. Early buds and dry structures retained.
- Mature seed 42 high-detail bloom sites 115 → 54; medium 48 → 30; low 26 → 18. Triangle counts high 312,734 → 252,428; medium 68,538 → 58,962; low 16,822 → 17,874. All 75 mistflower cases passed raw finite buffer and normalized bounds/color checks. Leafy meshes bit-identical across all 15 seed/LOD cases; other species source blobs unchanged. Seed repeatability/variation and lab script syntax passed. Live browser appearance, deployment, and performance pending. Previous mistflower mesh preserved in Git blob `59211b1ee52048cc8ef25705c25c783e0f67b925`. No editor or scene changes, no production promotion.

## Species 004 — fragrant mistflower / shrubby boneset (lab 0.6)

- Added original `fragrant-mistflower.js` for existing palette ID `tz-ageratina-havanensis`, Ageratina havanensis. Prototype, not production approved. Both grass visual benchmarks and autumn sage module preserved byte-for-byte.
- Primary: [Wildflower Center AGHA4](https://www.wildflower.org/plants/result.php?id_plant=AGHA4), checked 2026-11-26: rounded 2–6 ft multistem shrub; opposite petiolate triangular-to-ovate pointed leaves, coarse teeth/wavy margins, three main veins; terminal fuzzy pinkish-white flower clusters; bristled cypselae; leaves often persist in winter. Supplement: [Texas Wildbuds](https://www.texaswildbuds.com/ageratina-havanensis.html), discoid heads, five-toothed tubular corollas and projecting styles; no ray florets. FNA species page returned 403; its searchable excerpt and the primary source support persistent foliage. Existing Hays Asteraceae exact species record not located in attempted paths; not claimed as consulted. No new BONAP county-nativity check.
- Model: tapered branching, opposite serrated/pointed leaf pairs, three stylized veins at high detail, irregular terminal clusters of separate heads with individual white/cream/pale-pink florets and projecting styles. Crossed ribbons approximate small tubes and style geometry to reduce triangles. Head/floret counts, margins, color, and dry bristles are stylized, not exact diagnostic specimens. Mild winter retains reduced foliage; palette deciduous flag unchanged. Five seeded individuals, five illustrative stages and three LODs.
- Mature seed 42 triangle counts: 312,734 / 68,538 / 16,822 (high/medium/low). First high-detail mesh was 564,512 triangles; optimized before review. High remains costly and requires actual browser/landscape performance evaluation. All 300 registry combinations passed finite matching arrays, normalized dimensions and bounded color validation; repeatability/variation and exact ID/name lookup passed, lab script syntax passed. Browser appearance, deployment and performance unverified. Main editor, studio-three.js and palette untouched.

## Realism review 04 — autumn sage (lab 0.5.3)

- Owner gave positive visual feedback on little bluestem in lab 0.5.2. Both grass benchmarks are preserved: grass module blob `7296c65c731933eef9b60ddde199ed086fa63df7` unchanged. Positive lab review is not default production approval.
- Autumn sage p6: fuller, uneven woody mound; more lower and interior leafy branches, varied stem heights and outward curvature, connected axillary shoots, opposite rounded leaves and nuanced green tones. More distinct three-lobed lower corolla lip, red color variation, slightly varied raceme orientation and flowering density. Selective detail exaggeration for landscape readability; no cultivar, exact phenology, or new county-nativity claim. Existing Wildflower Center SAGR4 and Gibson Williamson County citations retained without repeating completed research. Mild winter foliage behavior remains unchanged in principle; existing palette not edited.
- Mature seed 42 triangle counts: 191,286 / 64,528 / 15,880 (high/medium/low); increased versus prior 181,662 / 59,766 / 13,568 despite simplifying leaf tessellation. All 75 sage configurations passed finite matching geometry checks, repeatability and variation checked; all 225 registry configurations passed normalized bounds and color checks; lab script syntax passed. No live browser rendering or performance verification. Prior sage geometry preserved in Git history (blob `d053074962e24fb524ab7e89d559eaef38a0143a`). Main editor, engine and palette untouched. Next: visual review, then fragrant mistflower.

## Realism review 03 — little bluestem (lab 0.5.2)

- Owner gave positive visual feedback on dense muhly flowerheads in lab 0.5.1; preserve as the current visual benchmark, not production approval. All 75 muhly seed/stage/detail combinations are bit-identical to prior geometry.
- Little bluestem p0: fuller basal foliage (520 high-detail ribbons), alternating culm leaves with simplified sheath segments, more natural spread and stem angles, nonflowering leafy shoots, separate terminal 2.5–5 cm racemes, paired spikelets, and more visible silvery cilia approximated with crossed tapered ribbons. Blue-green to copper, bronze and straw color variation; no specific cultivar or variety claim. Fine structures are selectively exaggerated for readability. Existing Wildflower Center and Grass ID Lab citations retained; source record checked for separate racemes, blade widths, paired spikelets and silvery hairs (Gould 1975 pp.608–609).
- Mature seed 42 triangles: 139,104 / 41,052 / 10,136 (high/medium/low), previously 150,912 / 41,936 / 9,912. All 150 grass configurations passed finite matching buffer checks; high detail triangle count fell despite fuller foliage. Sage unchanged. Browser appearance and performance still need review. No production promotion, no changes to main editor, scene engine or palette.

## Realism review 02 — dense Lindheimer muhly flowerheads (lab 0.5.1)

- User-provided visual reference (Robert Perry credit visible) shows densely flowered cream-colored panicles. Used as a visual reference only; no image copied into repository. Existing Wildflower Center and Grass ID Lab citations retained. The contracted to somewhat opening panicle remains consistent with the documented regional-flora morphology.
- Mature maximum branch spread parameter reduced from 37 mm to 18 mm (not a measured botanical dimension); paired staggered short ascending branches with spikelets extending nearly to the branch base. High detail uses 24 branch levels × 2 branches × 4 spikelet shapes per head, versus 17 × 1 × 5 previously. Cream/silver palette, slightly enlarged fine geometry for landscape readability, young heads remain more contracted, dry heads remain pale straw. Culm and leaf geometry unchanged.
- Mature seed 42: 155,040 / 45,120 / 10,760 triangles (high/medium/low). 150 grass configurations passed finite matching buffer checks; all little bluestem and leafy muhly configurations matched previous position/normal/color buffers exactly. Sage generator and main editor untouched. Browser/deployment/visual review pending; no production approval.

## Realism review 01 — grasses and lab switching (lab 0.5)

- User screenshot showed autumn sage selected while the previous little bluestem title and geometry remained visible. The exact browser cause was not reproduced; stale cached registry or unhandled rebuild failure were plausible. Lab now requests versioned shared modules, uses exact stable palette IDs as selector values, uploads typed arrays directly, and clears the old mesh with an explicit diagnostic if a switch fails. Removed the distracting dark ground disk, improved neutral backdrop, close-up framing and preview shading. The lab still uses its existing raw WebGL preview, with Three.js-compatible shared assets; main scene lighting untouched.
- Revised unapproved grass prototypes using existing botanical research: denser leaf ribbons, varied brighter natural colors, wider basal silhouettes; little bluestem now has attached alternating lower culm leaves, more open individual stem arrangement and visible silky raceme hairs. Muhly retains its basal fountain and narrow-to-loosening elongated panicles; mature heads open somewhat further. Fine structures enlarged selectively for legibility; not an exact measured specimen. Prior geometry preserved in Git history (grass blob `2d64f1ce35d1e3f76ac691e394759572a59efe35`). Sage geometry unchanged.
- Mature seed 42 revised triangle counts: muhly 125,248 / 36,780 / 9,200; little bluestem 150,912 / 41,936 / 9,912; sage 181,662 / 59,766 / 13,568 (high/medium/low). All 225 normalized configurations passed finite buffer, matching attribute and bounds checks. Simulated DOM/GPU switching p0→p6→p1→p6→p0 and invalid-ID clearing/recovery passed, including expected triangle counts. Browser/cache/GPU behavior and visual quality still need live review; no promotion to production approved. No main editor files modified.

## Advanced botanical realism batch 01 — Autumn sage (lab 0.4)

- Added original `autumn-sage.js`, existing palette ID `p6` / Salvia greggii, status **prototype**, not production approved. Existing grass geometry remains unchanged. Studio's opt-in registry consumer exists; actual appearance in Studio and lab is pending browser review.
- Primary: [Lady Bird Johnson Wildflower Center SAGR4](https://www.wildflower.org/plants/result.php?id_plant=SAGR4), checked 2026-11-26: mounding shrub, opposite simple elliptic/obovate leaves, rounded tips, variable entire to finely serrulate margins, terminal racemes, red usually prevalent in wild; evergreen/semi-evergreen in warm climates. Palette currently says deciduous; no palette changes, dry preview retains approximately 75% of modeled leaf nodes, not a universal winter prediction.
- Supplement: [A. C. Gibson, Vascular Plants of Williamson County, Salvia greggii](https://w3.biosci.utexas.edu/prc/K12/pdf/Salvia%20greggii): multistem woody base, decussate leaves (8–48 × 3–22 mm), terminal paired flowers, ~25 mm bilateral corolla, hood and broad three-lobed lower lip, ribbed reddish calyx. Model uses tapered branches, clustered axillary leaves, 16–36 mm principal leaf lengths, separate tubular flowers/buds, red with subtle variation, no cultivar claim. Nutlets, microscopic glands, precise calyx ribs and marginal teeth not represented; dry calyx-like structures are stylized. No new county-level nativity verification.
- Five seeds, five appearance states, three detail levels. Leafy = no flowers; young = early flowering; mature/fall = stronger flowering; dry = reduced foliage, illustrative persistent calyces. Same seeded overall framework, density varies by LOD. Geometry is not a calendar forecast or a diagnostic voucher. Per-stage normalization retains existing contract.
- Final mature seed 42: 181,662 / 59,766 / 13,568 triangles (high/medium/low). High is a close-up prototype; lower modes need further performance review for mass planting. No mass proxy yet. All 225 configurations across three species validated normalized finite arrays, matching attribute lengths, bounded colors and dimensions. Sage seed repeatability, variation, exact ID/name match and lab script syntax passed. Actual WebGL/Three.js appearance, frame rate, deployment and user approval unverified.
- Changes confined to plant-models/ and species-mesh-lab/; main editor, studio-three.js, root README and palette untouched per cross-chat scope. Main conversation can update root release summary when coordinating integration.

## Consumer API

```js
import {findPlantModel, buildPlantModel, createPlantGeometry, plantModels} from './plant-models/registry.js';
const model = findPlantModel('p1'); // or exact scientific name
const geometry = createPlantGeometry(THREE, model.id, {
  seed: 42, stage: 'mature', detail: 'medium'
});
// Geometry is normalized by default. Scale to saved object dimensions in feet:
// mesh.scale.set(object.w, object.height, object.w);
// Material: white, vertexColors:true, side:THREE.DoubleSide.
// Dispose and reuse geometry in the Studio's existing instancing pipeline.
```

Use the caller's pinned Three.js r180 namespace. The generator itself has no engine dependency. Returned attributes are non-indexed Float32Array positions, normals and colors, three components each. Coordinates are Y-up, origin at the base. Default buildPlantModel units are meters; createPlantGeometry defaults to normalized spread and height. Normalization uses twice maximum absolute horizontal coordinate and maximum Y, with inverse-transpose normal correction. It fits the supplied stage/detail bounds independently; visual state changes can therefore alter relative foliage proportions in a fixed-height project instance. Linear sRGB vertex colors default for Three.js; display RGB preserves the old raw WebGL preview. Do not normalize or convert colors twice.

Stages: leafy, young, mature, fall, dry; illustrative, not calendar phenology. Detail: high, medium, low. Mass proxy not supplied yet; retain Studio's existing fallback for mass scenes. Seed is uint32; lab exposes five fixed seeds. Registry exact scientific names and palette IDs: p1 Muhlenbergia lindheimeri, p0 Schizachyrium scoparium, p6 Salvia greggii. Unknown keys return null from findPlantModel and throw from buildPlantModel. All registered species are prototypes, not production approved. Studio has an opt-in shared registry comparison path; browser review is pending. Source notes remain in lab and registry; no source photos copied, no new county nativity decision.

## Handoff and tests

The exact prior lab generator was extracted without geometry changes. Lab imports the shared registry and requests meter/display RGB geometry, retaining its existing native WebGL viewer. Studio retains its own default rendering and has an opt-in shared registry comparison path; do not claim default production integration until the other chat coordinates promotion and visual review. Suggested integration: use exact ID/name lookup, prototype gate, normalized geometry adapter, species-specific bucket key, and existing mass fallback; preserve project dimensions and classic view. Keep shared model geometry and production scene lighting separate.

Verified 150 combinations of 2 species × 5 states × 3 detail levels × 5 seeds for finite buffers, matched lengths, linear colors and normalized bounds. Three.js adapter tested with simulated BufferGeometry/BufferAttribute classes, not a real Three.js browser session. Existing lab geometry preserved; actual browser deployment and visual quality remain unverified. Future work: Three.js lab viewer, mass proxies, lower triangle budgets, source-backed new species, real visual review.

## Green milkweed — 2026-11-29

Asclepias viridis (`tz-asclepias-viridis`), draft blob `8272a0d2c6056966cfa5ad67477e33c2714d3c54`. Original procedural geometry; sources and primary-profile HTTP 403 limitation retained in registry metadata. Publisher passed 75 raw combinations (finite matched nonindexed buffers, display RGB, positive bounds, repeatability and seed variation) and 75 normalized combinations (unit bounds, finite normals and exact ID/name lookup). Pending owner review; browser and deployment not verified.

## Unified growth retrofit — 2026-12-02

Mealy blue sage and blackfoot daisy now have independent developmental architecture, using their existing reviewed size profiles. Each passed 75 base cases, 150 development cases, and 75 exact mature-buffer comparisons against the previous generator; no validation warnings. Mature approvals are retained, juvenile appearance still requires visual review. The registry and Lab cache key were updated. No new species, saved-project changes or production default promotion. Live browser and deployment checks pending.

## Growth migration — five additional species

- Antelope-horns, butterflyweed and green milkweed: independent shoot and leaf-node development; butterflyweed also develops flowering laterals. Little bluestem and Lindheimer's muhly: blade/tiller and culm density progression. Existing eight size profiles retained. Geometry development remains an artistic approximation, separate from season and estimated calendar rates.
- All five passed 75 base plus 150 development cases per species, zero errors/warnings; mature geometry matched previous generators exactly in 75 comparisons per species. Registry routes all five to their updated generators. No mature approval changes. Live browser validation pending.

## Woody growth migration — flame acanthus and autumn sage

Both existing approved species now have independent stem/lateral/leaf development and source-linked size profiles in plant-growth/reviewed-profiles.json. Each passed 75 base and 150 development cases, zero warnings, and 75 exact mature-buffer comparisons. Flame acanthus retains the owner-selected 5.5-ft design target, above the usual reference height range. Installation dimensions and times are illustrative estimates. No production default or prior visual approval changed; browser QA pending.

## Texas sage growth migration

Natural and optional clipped forms both independently develop stems and foliage sprays. Each passed 75 base and 150 development cases, zero warnings and 75 exact mature-buffer comparisons. Shared size profile added from Wildflower Center and NC State Extension, with separate illustrative installation dimensions and growth timing. Existing form approvals retained; younger variants and live browser validation pending.

## Texas mountain laurel growth migration

Adds progressive basal trunk thickness/count, crown branching, twigs and compound leaf sprays. Passed 75 base and 150 development cases, zero warnings, and 75 exact mature-buffer comparisons. Shared size profile uses usual 10–15-ft reference height and a reported 15-ft representative spread. Chosen editable 12-by-10-ft target and slow-growth timing are design assumptions. Existing mature approval retained; juvenile appearance and browser verification pending.

## Turk's cap growth migration

Adds independent basal stems, lateral branching and foliage-node development. Passed 75 base and 150 development cases, zero warnings, and 75 exact mature-buffer comparisons. Shared size profile uses Austin's 2–6-ft height and 3–5-ft spread ranges; 4-by-4-ft target and growth timing are editable estimates. Existing mature approval retained; younger forms and live browser verification pending.

## Escarpment live oak growth migration

Adds independently increasing trunk/scaffold radii, primary and secondary limbs, twigs and foliage density. Passed 75 base cases, 120 additional juvenile cases, 75 exact mature buffer comparisons and 30 default/explicit mature comparisons; mature developmental cases are covered by the base checks. No warnings or errors. Source profile: Wildflower Center 20–40 ft height, UC Davis 30–40 ft spread, OSU slow growth. 35-by-40-ft target, installation size and growth durations are editable estimates. Mature geometry and existing approval unchanged. Browser verification pending.

## Requested bigtooth maple and false indigo bush revisions

Bigtooth maple: short connected tapered trunk group, low forked scaffolds, denser interior/lower crown, larger display leaves. False indigo bush: added lower vegetative laterals around 11–46% of stem height; flowering tips preserved. Both now have independent developmental geometry and sourced size profiles. Each passed 75 base and 150 development cases, zero warnings. Mature geometry deliberately changed at owner request; previous review holds retained and both flagged for re-review. Live browser/visual QA pending.

## Red yucca and Texas lantana growth migration

Red yucca develops rosette offsets, individual leaves and scapes; Texas lantana develops basal stems, branching and foliage nodes. Each passed 75 base and 150 developmental cases with zero warnings, plus 75 exact mature-buffer comparisons. Size profiles added with Wildflower Center and Austin guide references. Timing estimates are illustrative. Existing mature approvals and production defaults retained; browser verification pending.

## Texas redbud and yaupon growth migration

Added independently developing trunk count, stem/limb thickness, branching and foliage. Redbud: 75 base and 150 development cases; yaupon: 75 base and 120 additional juvenile cases (mature subset covers remaining development cases). Each matched all 75 prior mature buffers, no warnings or errors. Source-linked size profiles use Austin and Wildflower Center references; installation and times are design estimates. Yaupon retains legacy young-stage proportions and female-fruit appearance for compatibility, not age or sex predictions. Mature approvals and production defaults unchanged; visual/browser verification pending.

## Fragrant mistflower and rock rose growth migration

Added developmental basal stem count, lateral branching, shoots and leaf nodes. Each passed 75 base and 150 development cases and 75 exact mature-buffer comparisons, with zero warnings or errors. Added source-linked profiles from Austin Watershed Protection and Wildflower Center. Chosen stock sizes and timing are editable design estimates. Existing approval and production defaults unchanged; live browser and visual QA pending.

## Texas sotol and damianita growth migration

Sotol: increasing radial leaf count, woody base thickness, reproductive clusters. Damianita: increasing basal shoots, lateral branches, shoots and leaf nodes. Each passed 75 base and 150 development checks and 75 exact mature comparisons, zero warnings/errors. Source-linked sizes from Wildflower Center and Austin Watershed Protection. Sotol separates 9–15-ft stalk reference from 1.5–2.5-ft foliage reference; 3.5-ft landscape target follows Austin. Single-height normalization may compress stalks, so separate seasonal height calibration remains a renderer limitation. Stock size and timing are illustrative; live browser verification and juvenile visual review pending. Mature approvals and defaults unchanged.

## Purple prairie clover and black dalea growth migration

Purple prairie clover develops additional basal shoots and compound leaf sites; black dalea develops basal woody axes, laterals, secondary shoots and compound foliage. Both passed 75 base and 150 development cases and 75 exact mature buffer comparisons each, zero warnings. Existing black dalea foliage revision retained. Source-linked size profiles use Wildflower Center, Missouri Botanical Garden, USDA Forest Service and Austin Watershed Protection. Installation and timing are editable design estimates. Mature approvals and production defaults unchanged; live browser review pending.

## Lanceleaf coreopsis and Carolina ponyfoot growth migration

Coreopsis develops basal foliage and flowering stems; ponyfoot develops creeping runners, nodes and lateral branches. Each passed 75 base and 150 developmental cases and 75 exact original mature buffer comparisons with zero warnings. Coreopsis design size uses Wildflower Center and NC State references. Ponyfoot height follows Wildflower Center and Bexar County herbarium evidence; the 2-ft coverage patch is a design allowance, not a biological spread limit. Timing and nursery dimensions are estimates. No recruitment or ecological competition simulation. Existing approvals and production defaults unchanged; live browser verification pending.

## Horseherb and aromatic aster growth migration

Horseherb adds creeping stems, nodes and lateral shoots; aromatic aster develops additional basal stems, branches and leaf sites. Each passed 75 base and 150 developmental cases and 75 exact original mature buffer comparisons with zero warnings. Size profiles reference regional Wildflower Center evidence, Austin Watershed Protection, AgriLife and NC State Extension. Horseherb's 2-ft patch is a design allowance, not a biological maximum. Timing and nursery dimensions remain estimates; mowing, recruitment and competition are not dynamically simulated. Existing approvals and production defaults unchanged; live browser verification pending.

## Cherokee sedge and blue grama growth migration

Both develop additional blades and reproductive culms as the clump establishes. Each passed 75 base and 150 development cases, plus 75 exact original mature buffer comparisons, with no warnings. Sources: Wildflower Center and NC State Extension. Cherokee sedge distinguishes foliage height and flowering height in its reference data; blue grama spread is a design allowance. Timing and stock dimensions are estimates. Single-height normalization and live browser review remain outstanding. Existing approvals and production defaults unchanged.

## Buffalograss and inland sea oats growth migration

Buffalograss develops additional stolons, nodes and blades per tuft, retaining sex-specific reproductive geometry. Inland sea oats develops additional culms, broad leaves and branched panicles. Each passed 75 base and 150 developmental cases, plus 75 exact original mature buffer comparisons, with no warnings. Source profiles: Wildflower Center, NC State Extension and Austin Watershed Protection. Two-foot buffalograss patch is a coverage allowance, not maximum spread; sea oats uses a 3-ft clump target within Austin's 3–6+ ft range. Timing and stock dimensions illustrative. Mowing, reseeding and plant competition not simulated; prior approvals and production defaults unchanged. Browser verification pending.

## Canada wildrye and big bluestem growth migration

Both develop additional culms and leaf sites, preserving the nodding awned wildrye spikes and branched big bluestem racemes. Each passed 75 base and 150 developmental cases plus 75 exact original mature buffer comparisons with zero warnings. Size references independently checked at Wildflower Center and NC State Extension. Height includes reproductive culms; nursery sizes and timing remain editable estimates. No recruitment, grazing, fire or rhizome dynamics. Previous approvals and production defaults unchanged; live browser review pending.

## Silver bluestem and Texas grama growth migration

Both develop more basal blades and reproductive culms as clumps establish, preserving mature seedhead forms. Each passed 75 base and 150 development cases plus 75 exact original mature buffer comparisons, with zero warnings. Size sources: Wildflower Center, Texas A&M Plants of Texas Rangelands, Native Plant Society of Texas. Silver bluestem uses the existing species ID; intended native subspecies torreyana is distinguished in its growth profile from introduced subspecies; county and subspecies nativity not independently reverified. Width for silver bluestem and stock sizes/timing for both are design estimates. Previous mature approvals and production defaults unchanged; live browser verification pending.

## Purple threeawn and bushy bluestem growth migration

Both develop additional blades and reproductive culms; bushy bluestem also develops more leaf sites per tiller. Preserve three divergent awns and bushy paired silky racemes. Each passed 75 base and 150 developmental cases and 75 exact original mature buffer comparisons with zero warnings. Verified references: Wildflower Center, Texas A&M Plants of Texas Rangelands, NC State Extension. Purple threeawn source discrepancy (annual/perennial) noted; use regional perennial interpretation, no lifespan simulation. NC State uses Anatherum glomeratum; preserve existing palette scientific name Andropogon glomeratus. Stock sizes, timing and threeawn spread remain design estimates. Prior review status and production defaults unchanged; live browser verification pending.

## Broomsedge bluestem and Illinois bundleflower growth migration

Broomsedge develops more tillers and leaf sites while preserving sheathed hairy seedheads. Bundleflower develops basal stems and compound leaf-bearing nodes with additional axillary reproductive sites. Each passed 75 base and 150 developmental cases and 75 exact original mature buffer comparisons with zero warnings. Verified size sources: Texas A&M Plants of Texas Rangelands, NC State Extension and Wildflower Center. Bundleflower spread and stock sizes/timing are editable design estimates. Previous review status and production defaults unchanged; live browser verification pending.

## Blue mistflower and winecup growth migration

Blue mistflower develops additional shoots, opposite leaf pairs and terminal corymb branches. Winecup develops spreading stems, leaf nodes and solitary flower sites. Each passed 75 base and 150 developmental cases and 75 exact mature buffer comparisons with zero warnings. Size references: Wildflower Center, NC State Extension and Austin Watershed Protection. Stock sizes, target selections and growth durations are editable design estimates. Winecup rainfall-driven dormancy and mistflower colony spread are not dynamically simulated. Prior review statuses and production defaults unchanged; live browser and scene performance verification pending.
