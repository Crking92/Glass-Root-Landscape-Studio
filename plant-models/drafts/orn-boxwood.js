// MIT. Littleleaf boxwood: dense evergreen opposite-leaved shrub, not a cultivar proxy.
import {plantMesh,add,mix,rad,tint} from '../ornamental-primitives.mjs';
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const m=plantMesh(seed,detail),{L,rnd}=m,d=Math.max(0,Math.min(1,development)),wood=[.36,.30,.20],green=stage==='dry'?[.33,.39,.20]:stage==='fall'?[.32,.43,.20]:[.23,.40,.18];
 const stems=3+Math.round(8*d),twigs=5+Math.round((6+L*2)*d);
 for(let i=0;i<stems;i++){const a=i*2.39996+rnd(-.15,.15),h=.16+.72*(i+.5)/stems,r=rnd(.28,.43)*Math.sqrt(Math.max(.15,1-((h-.46)/.56)**2));
  const stem=m.curve(rad(a,.025),rad(a,r,h),.012,.002,wood,rad(a,-.06,.07));
  for(let j=0;j<twigs;j++){const t=.10+.85*(j+.5)/twigs,root=stem.at(t),az=a+(j%2?1:-1)*rnd(.7,1.9),tip=add(root,rad(az,rnd(.14,.29),rnd(-.02,.16))),shoot=m.curve(root,tip,.003,.0006,wood,rad(az,.02,.025));
   const nodes=4+Math.round(3*d)+L*2;
   for(let k=0;k<nodes;k++){const p=shoot.at((k+.5)/nodes),q=az+k*Math.PI/2,len=rnd(.065,.089)*(L===0?1.18:1);
    for(const sign of [-1,1])m.leaf(p,q+sign*Math.PI/2,len,len*.31,tint(green,rnd(.83,1.18)),rnd(-.05,.7),'obovate');
    if((stage==='young'||stage==='mature')&&k===nodes-2&&j%3===0)m.berry(p,.007,[.68,.70,.35],3);
    if(stage==='fall'&&k===nodes-1&&j%4===0)m.berry(p,.009,[.39,.31,.18],3);
   }
  }
 }
 return m.finish();
}

export const metadata={
  "id": "orn-boxwood",
  "scientific": "Buxus microphylla",
  "common": "Littleleaf boxwood (non-native)",
  "primary": "https://plants.ces.ncsu.edu/plants/buxus-microphylla/",
  "morphology": "https://plants.ces.ncsu.edu/plants/buxus-microphylla/",
  "notes": "Small obovate opposite leaves on connected fine twigs; inconspicuous flowers and brown capsules. Managed rounded form, not Winter Gem or Baby Gem. Live first-pass check prompted more low attached shoots and denser foliage; leaf size enlarged illustratively for landscape readability. Existing owner-authorized nonnative record only; no local native or ecology credit. Original procedural geometry; visual approval pending.",
  "stageLabels": {
    "leafy": "Foliage",
    "young": "Early flowering",
    "mature": "Flowering / mature foliage",
    "fall": "Late season / fruit",
    "dry": "Winter / stressed foliage"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Basal stems, side shoots and leaf-pair counts change independently. Evergreen foliage retained in all seasons; winter bronzing illustrative.",
  "growthProfile": {
    "scientific": "Buxus microphylla",
    "habit": "Rounded evergreen shrub with dense opposite obovate leaves",
    "reference": {
      "height": [
        3,
        4
      ],
      "spread": [
        2,
        4
      ],
      "foliage": null
    },
    "design": {
      "height": 3.5,
      "spread": 3.5,
      "initialHeight": 0.75,
      "initialSpread": 0.75,
      "heightYears": 6,
      "spreadYears": 6
    },
    "sources": [
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/buxus-microphylla/"
      ]
    ],
    "note": "Source height/spread are horticultural reference ranges, not Hays County measurements. Preserve existing palette design targets. Installation sizes and height/spread timing are editable estimates. Managed pruning target; not a cultivar-specific size. Seasonal states do not predict exact calendar dates."
  },
  "eligibility": "Owner requested pass on existing common landscaping plants on 2026-12-07. Keep existing nonNative label, opt-in selection and ecology restrictions; not a regional lane assignment.",
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 25080,
      "medium": 16456,
      "low": 9944
    },
    "young": {
      "high": 25410,
      "medium": 16786,
      "low": 10208
    },
    "mature": {
      "high": 25410,
      "medium": 16786,
      "low": 10208
    },
    "fall": {
      "high": 25344,
      "medium": 16720,
      "low": 10142
    },
    "dry": {
      "high": 25080,
      "medium": 16456,
      "low": 9944
    }
  },
  "tests": "75 base and 150 developmental cases passed with repository validators; visual review and real-scene performance pending."
};
