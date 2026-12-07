// MIT. Original cultivar-specific managed boxwood prototype.
import {buildBoxwoodCultivar} from '../boxwood-cultivars.mjs?v=20261207-boxwood-2';
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){return buildBoxwoodCultivar(seed,stage,detail,development,'winter-gem');}
export const metadata={
  "id": "orn-wintergem-boxwood",
  "scientific": "Buxus microphylla 'Winter Gem'",
  "common": "Winter Gem boxwood (non-native / ornamental)",
  "primary": "https://www.saundersbrothers.com/index.cfm/fuseaction/plants.plantDetail/plant_id/1732/typeID/16/index.htm",
  "morphology": "https://hgic.clemson.edu/factsheet/boxwood/",
  "notes": "Original procedural geometry. Small opposite entire leaves on connected shoots; rounded notched leaf tips and inconspicuous axillary flower clusters/capsules. Leaf scale is enlarged for landscape readability. Managed rounded crown is an artistic pruning treatment, not a cultivar identification test. Live Studio review prompted a more domed crown and lower attached foliage, reducing the initial upright outline. No suckering/colony overlay is assumed. Owner approval pending. Winter Gem includes lime-green new shoot tips and a rounded crown. Taxonomic placement and published size descriptions differ among references; retain the existing palette identity rather than merging another cultivar.",
  "stageLabels": {
    "leafy": "Evergreen foliage",
    "young": "New foliage / small flowers",
    "mature": "Managed mature foliage",
    "fall": "Late-season foliage / capsules",
    "dry": "Winter foliage"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Basal axes, attached side shoots and opposite leaf-pair counts change independently. Managed evergreen crown stays leafy in all seasons; seasonal tint is illustrative, not a freeze/disease model.",
  "growthProfile": {
    "scientific": "Buxus microphylla 'Winter Gem'",
    "habit": "Rounded managed evergreen boxwood; lime-green new tips",
    "reference": {
      "height": [
        3,
        4
      ],
      "spread": [
        3,
        4
      ],
      "foliage": null
    },
    "design": {
      "height": 3.5,
      "spread": 3.5,
      "initialHeight": 0.75,
      "initialSpread": 0.75,
      "heightYears": 5,
      "spreadYears": 5
    },
    "sources": [
      [
        "Saunders Brothers cultivar reference",
        "https://www.saundersbrothers.com/index.cfm/fuseaction/plants.plantDetail/plant_id/1732/typeID/16/index.htm"
      ],
      [
        "Clemson Extension cultivar comparison",
        "https://hgic.clemson.edu/factsheet/boxwood/"
      ],
      [
        "NC State Extension morphology and alternate size",
        "https://plants.ces.ncsu.edu/plants/buxus-microphylla/"
      ],
      [
        "Missouri Botanical Garden alternate treatment",
        "https://plantfinder.mobot.org/PlantFinderDetails.aspx?taxonid=449822"
      ]
    ],
    "note": "Reference ranges use Saunders Brothers 3-4 ft height and spread; Clemson gives 4 ft, NC State lists 4-6 ft height, and Missouri Botanical Garden describes 2-3 ft under a different taxonomic treatment. These are conflicting horticultural references, not a local measured range. Retain exact palette name and 3.5 x 3.5 ft editable managed target. Installation dimensions and time estimates are not sourced field growth rates."
  },
  "eligibility": "Owner authorized these existing landscaping records on 2026-12-07. Keep nonNative classification, separate regular Studio section and ecology exclusions; no regional-native lane assignment.",
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 36960,
      "medium": 26752,
      "low": 18656
    },
    "young": {
      "high": 37554,
      "medium": 27346,
      "low": 19250
    },
    "mature": {
      "high": 37554,
      "medium": 27346,
      "low": 19250
    },
    "fall": {
      "high": 38148,
      "medium": 27940,
      "low": 19844
    },
    "dry": {
      "high": 36960,
      "medium": 26752,
      "low": 18656
    }
  },
  "tests": "75 base and 150 developmental cases passed with repository validators; visual review and real-scene performance pending."
};
