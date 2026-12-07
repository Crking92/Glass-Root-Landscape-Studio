// MIT. Mondo grass is a strap-leaved flowering groundcover, not a true grass.
import {plantMesh,add,rad,tint} from '../ornamental-primitives.mjs';
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const m=plantMesh(seed,detail),{L,rnd}=m,d=Math.max(0,Math.min(1,development)),crowns=1+Math.round(8*d),green=stage==='dry'?[.25,.33,.18]:[.16,.31,.14];
 for(let i=0;i<crowns;i++){const a=i*2.39996,root=rad(a,i?rnd(.04,.14):0,.004),blades=10+Math.round((10+L*8)*d);
  for(let j=0;j<blades;j++){const q=j*2.39996+rnd(-.20,.20),length=rnd(.52,.91),width=rnd(.006,.011)*(L===0?1.15:1),n=[5,7,9][L];let prev=root,A=root,B=root;
   for(let k=1;k<=n;k++){const t=k/n,p=add(root,rad(q,length*.72*t,length*(1.7*t-1.45*t*t))),w=width*Math.sin(Math.PI*t)**.45,side=rad(q+Math.PI/2,w),C=add(p,side),D=add(p,rad(q+Math.PI/2,-w)),col=tint(green,rnd(.88,1.16));
    m.tri(prev,A,C,col);m.tri(prev,C,p,col);m.tri(prev,p,D,tint(col,.82));m.tri(prev,D,B,tint(col,.82));prev=p;A=C;B=D;
   }
  }
  if(stage!=='leafy'&&i%2===0){const top=add(root,[0,.24,0]);m.tube(root,top,.002,.001,[.25,.38,.18],3);
   for(let k=0;k<4+L;k++){const p=add(root,[0,.09+k*.025,0]),q=a+k*2.4,tip=add(p,rad(q,.022,-.008));m.tube(p,tip,.001,.0005,[.28,.38,.18],3);
    if(stage==='fall')m.berry(tip,.016,[.12,.25,.71],5);
    else if(stage!=='dry')m.flower(add(tip,[0,-.010,0]),q,.013,[.76,.75,.88],6);
   }
  }
 }
 return m.finish();
}

export const metadata={
  "id": "orn-mondo",
  "scientific": "Ophiopogon japonicus",
  "common": "Mondo grass (non-native)",
  "primary": "https://plants.ces.ncsu.edu/plants/ophiopogon-japonicus/",
  "morphology": "https://plants.ces.ncsu.edu/plants/ophiopogon-japonicus/",
  "notes": "Arching narrow evergreen straps, low partially hidden pale flowers and cobalt blue fruit. Spreads by stolons; no extra saved plants, off-footprint recruitment or colony overlay. Austin warns against planting near preserves: https://www.austintexas.gov/watershed-protection/plant-guide/monkey-grass . Existing-landscape visualization only. Existing owner-authorized nonnative record only; no local native or ecology credit. Original procedural geometry; visual approval pending.",
  "stageLabels": {
    "leafy": "Foliage",
    "young": "Early flowering",
    "mature": "Flowering / mature foliage",
    "fall": "Late season / fruit",
    "dry": "Winter / stressed foliage"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Crown and strap-leaf counts change independently; low racemes retain shorter stature. Runner expansion is represented only by additional crowns inside the model footprint.",
  "growthProfile": {
    "scientific": "Ophiopogon japonicus",
    "habit": "Evergreen strap-leaf clumps connected by underground runners",
    "reference": {
      "height": [
        0.5,
        1
      ],
      "spread": [
        0.5,
        1
      ],
      "foliage": null
    },
    "design": {
      "height": 0.75,
      "spread": 1,
      "initialHeight": 0.25,
      "initialSpread": 0.35,
      "heightYears": 3,
      "spreadYears": 3
    },
    "sources": [
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/ophiopogon-japonicus/"
      ]
    ],
    "note": "Source height/spread are horticultural reference ranges, not Hays County measurements. Preserve existing palette design targets. Installation sizes and height/spread timing are editable estimates. Seasonal states do not predict exact calendar dates."
  },
  "eligibility": "Owner requested pass on existing common landscaping plants on 2026-12-07. Keep existing nonNative label, opt-in selection and ecology restrictions; not a regional lane assignment.",
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 11016,
      "medium": 6552,
      "low": 3240
    },
    "young": {
      "high": 11946,
      "medium": 7332,
      "low": 3870
    },
    "mature": {
      "high": 11946,
      "medium": 7332,
      "low": 3870
    },
    "fall": {
      "high": 11526,
      "medium": 6982,
      "low": 3590
    },
    "dry": {
      "high": 11226,
      "medium": 6732,
      "low": 3390
    }
  },
  "tests": "75 base and 150 developmental cases passed with repository validators; visual review and real-scene performance pending."
};
