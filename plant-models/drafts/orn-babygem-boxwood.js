// MIT. Original cultivar-specific managed boxwood prototype.
import {buildBoxwoodCultivar} from '../boxwood-cultivars.mjs?v=20261207-boxwood-2';
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){return buildBoxwoodCultivar(seed,stage,detail,development,'gregem');}
export const metadata={
  "id": "orn-babygem-boxwood",
  "scientific": "Buxus microphylla 'Gregem'",
  "common": "Baby Gem boxwood (non-native / ornamental)",
  "primary": "https://southernlivingplants.com/wp-content/uploads/Boxwood_Baby_Gem.pdf",
  "morphology": "https://hgic.clemson.edu/factsheet/boxwood/",
  "notes": "Original procedural geometry. Small opposite entire leaves on connected shoots; rounded notched leaf tips and inconspicuous axillary flower clusters/capsules. Leaf scale is enlarged for landscape readability. Managed rounded crown is an artistic pruning treatment, not a cultivar identification test. Live Studio review prompted a more domed crown and lower attached foliage, reducing the initial upright outline. No suckering/colony overlay is assumed. Owner approval pending. Baby Gem (Gregem) has a finer, denser green managed crown; it is distinct from Winter Gem and the unnamed species record.",
  "stageLabels": {
    "leafy": "Evergreen foliage",
    "young": "New foliage / small flowers",
    "mature": "Managed mature foliage",
    "fall": "Late-season foliage / capsules",
    "dry": "Winter foliage"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Basal axes, closely spaced attached shoots and opposite leaf-pair counts change independently. Fine evergreen foliage remains in winter. Density/shape are managed rendering choices, not a measured comparative cultivar trial.",
  "growthProfile": {
    "scientific": "Buxus microphylla 'Gregem'",
    "habit": "Dense fine-leaved rounded evergreen boxwood, managed compact",
    "reference": {
      "height": [
        4,
        4
      ],
      "spread": [
        4,
        5
      ],
      "foliage": null
    },
    "design": {
      "height": 3,
      "spread": 3,
      "initialHeight": 0.6,
      "initialSpread": 0.65,
      "heightYears": 6,
      "spreadYears": 6
    },
    "sources": [
      [
        "Southern Living Plant Collection cultivar fact sheet",
        "https://southernlivingplants.com/wp-content/uploads/Boxwood_Baby_Gem.pdf"
      ],
      [
        "Clemson Extension cultivar habit and managed size",
        "https://hgic.clemson.edu/factsheet/boxwood/"
      ],
      [
        "NC State Extension species morphology",
        "https://plants.ces.ncsu.edu/plants/buxus-microphylla/"
      ]
    ],
    "note": "Brand reference gives Gregem nominal 4 ft tall and 4-5 ft wide; equal height endpoints encode a nominal value. Clemson gives 4 x 4 ft and notes plants often pruned to 2-3 ft. Existing 3 x 3 ft design remains a managed target below unpruned reference size. Installation dimensions and time estimates remain editable assumptions, not local field rates."
  },
  "eligibility": "Owner authorized these existing landscaping records on 2026-12-07. Keep nonNative classification, separate regular Studio section and ecology exclusions; no regional-native lane assignment.",
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 46032,
      "medium": 34080,
      "low": 24480
    },
    "young": {
      "high": 46896,
      "medium": 34728,
      "low": 25128
    },
    "mature": {
      "high": 46896,
      "medium": 34728,
      "low": 25128
    },
    "fall": {
      "high": 47760,
      "medium": 35376,
      "low": 25776
    },
    "dry": {
      "high": 46032,
      "medium": 34080,
      "low": 24480
    }
  },
  "tests": "75 base and 150 developmental cases passed with repository validators; visual review and real-scene performance pending."
};
