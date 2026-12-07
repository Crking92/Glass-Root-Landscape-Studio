// MIT. Upright rosemary: dense opposite linear leaves and axillary bilabiate flowers.
import {plantMesh,add,rad,tint} from '../ornamental-primitives.mjs';
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const m=plantMesh(seed,detail),{L,rnd}=m,d=Math.max(0,Math.min(1,development)),green=stage==='dry'?[.34,.40,.29]:[.27,.40,.28],wood=[.42,.33,.24],stems=4+Math.round(10*d);
 function flowers(p,q){const base=add(p,rad(q,.010,0)),tip=add(base,rad(q,.015,.005));m.tube(p,base,.001,.0007,[.36,.40,.24],3);m.tube(base,tip,.003,.005,[.50,.56,.77],4);m.leaf(tip,q,.014,.009,[.58,.65,.88],-.15);m.leaf(tip,q,.010,.006,[.54,.59,.83],.9);}
 for(let i=0;i<stems;i++){const a=i*2.39996+rnd(-.15,.15),stem=m.curve(rad(a,.03),rad(a,rnd(.20,.40),rnd(.65,.98)),.010,.0018,wood,rad(a,-.06,.03)),branches=3+Math.round((3+L*2)*d);
  for(let j=0;j<branches;j++){const base=stem.at(.15+.8*(j+.5)/branches),q=a+(j%2?1:-1)*rnd(.5,1.4),twig=m.curve(base,add(base,rad(q,rnd(.09,.19),rnd(.10,.21))),.0025,.0004,wood,rad(q,.015,.02)),nodes=6+L*2+Math.round(4*d);
   for(let k=0;k<nodes;k++){const p=twig.at((k+.5)/nodes),az=q+(k%2)*Math.PI/2,len=rnd(.040,.068);
    for(const sign of [-1,1])m.leaf(p,az+sign*Math.PI/2,len,len*.065,tint(green,rnd(.85,1.18)),rnd(.1,.7));
    if(stage!=='leafy'&&stage!=='dry'&&k>nodes/2&&(j+k)%3===0&&(stage!=='fall'||j%3===0))flowers(p,az);
   }
  }
 }
 return m.finish();
}

export const metadata={
  "id": "orn-rosemary",
  "scientific": "Salvia rosmarinus",
  "common": "Rosemary (non-native)",
  "primary": "https://plants.ces.ncsu.edu/plants/salvia-rosmarinus/",
  "morphology": "https://plants.ces.ncsu.edu/plants/salvia-rosmarinus/",
  "notes": "Fine woody branching, narrow opposite leaves and blue axillary two-lipped flowers. Upright unnamed form; no prostrate-cultivar claim. Underside hairs and rolled margins simplified at landscape scale. Existing owner-authorized nonnative record only; no local native or ecology credit. Original procedural geometry; visual approval pending.",
  "stageLabels": {
    "leafy": "Foliage",
    "young": "Early flowering",
    "mature": "Flowering / mature foliage",
    "fall": "Late season / fruit",
    "dry": "Winter / stressed foliage"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Basal woody stems, secondary shoots and leaf-pair counts change independently. Winter foliage retained; no assumed colony recruitment.",
  "growthProfile": {
    "scientific": "Salvia rosmarinus",
    "habit": "Upright evergreen woody shrub with opposite linear leaves",
    "reference": {
      "height": [
        4,
        5
      ],
      "spread": [
        3,
        4
      ],
      "foliage": null
    },
    "design": {
      "height": 4.5,
      "spread": 4,
      "initialHeight": 0.75,
      "initialSpread": 0.75,
      "heightYears": 4,
      "spreadYears": 5
    },
    "sources": [
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/salvia-rosmarinus/"
      ]
    ],
    "note": "Source height/spread are horticultural reference ranges, not Hays County measurements. Preserve existing palette design targets. Installation sizes and height/spread timing are editable estimates. Seasonal states do not predict exact calendar dates."
  },
  "eligibility": "Owner requested pass on existing common landscaping plants on 2026-12-07. Keep existing nonNative label, opt-in selection and ecology restrictions; not a regional lane assignment.",
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 24920,
      "medium": 15792,
      "low": 9072
    },
    "young": {
      "high": 31080,
      "medium": 19796,
      "low": 11536
    },
    "mature": {
      "high": 31080,
      "medium": 19796,
      "low": 11536
    },
    "fall": {
      "high": 27384,
      "medium": 16716,
      "low": 10304
    },
    "dry": {
      "high": 24920,
      "medium": 15792,
      "low": 9072
    }
  },
  "tests": "75 base and 150 developmental cases passed with repository validators; visual review and real-scene performance pending."
};
