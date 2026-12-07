// MIT. Existing purple-leaf/pink-flowered ornamental concept; exact clone unknown.
import {plantMesh,add,rad,tint} from '../ornamental-primitives.mjs';
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const m=plantMesh(seed,detail),{L,rnd}=m,d=Math.max(0,Math.min(1,development)),green=stage==='dry'?[.27,.24,.24]:[.34,.13,.24],wood=[.31,.23,.20],stems=3+Math.round(7*d);
 for(let i=0;i<stems;i++){const a=i*2.39996+rnd(-.2,.2),stem=m.curve(rad(a,.02),rad(a,rnd(.30,.50),rnd(.62,.95)),.013,.002,wood,rad(a,-.10,.10)),n=3+Math.round((3+2*L)*d);
  for(let j=0;j<n;j++){const root=stem.at(.18+.78*(j+.5)/n),q=a+(j%2?1:-1)*rnd(.6,1.8),shoot=m.curve(root,add(root,rad(q,rnd(.16,.30),rnd(-.03,.12))),.003,.0006,wood,rad(q,.025,.035)),nodes=5+Math.round(3*d)+L*2;
   for(let k=0;k<nodes;k++){const p=shoot.at((k+.5)/nodes),az=q+(k%2?1:-1)*1.2,len=rnd(.065,.095);
    if(stage!=='dry'||k%3!==0)m.leaf(p,az,len,len*.34,tint(green,rnd(.8,1.25)),rnd(-.12,.38));
    if(stage!=='leafy'&&stage!=='dry'&&k>nodes-4&&j%2===0){const center=add(p,rad(az,.018,.013));m.tube(p,center,.0015,.0007,wood,3);const flowers=stage==='young'?1:stage==='fall'?1:3;
     for(let f=0;f<flowers;f++)m.fringe(add(center,rad(f*2.4,.012*f,.006*f)),az+f,.025,[.91,.24,.50]);
    }
   }
  }
 }
 return m.finish();
}

export const metadata={
  "id": "orn-loropetalum",
  "scientific": "Loropetalum chinense",
  "common": "Purple-leaf loropetalum (non-native)",
  "primary": "https://plants.ces.ncsu.edu/plants/loropetalum-chinense/",
  "morphology": "https://plants.ces.ncsu.edu/plants/loropetalum-chinense/",
  "notes": "Purple foliage and four narrow pink ribbon petals represent the existing ornamental concept, not the white-flowered green wild form. Exact cultivar remains unverified; do not infer cultivar-specific dimensions. Existing owner-authorized nonnative record only; no local native or ecology credit. Original procedural geometry; visual approval pending.",
  "stageLabels": {
    "leafy": "Foliage",
    "young": "Early flowering",
    "mature": "Flowering / mature foliage",
    "fall": "Late season / fruit",
    "dry": "Winter / stressed foliage"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Basal stems, lateral shoots and alternate leaf nodes increase with development. Ribbon flowers stay on short attached stalks; partial cold-stress leaf loss illustrative.",
  "growthProfile": {
    "scientific": "Loropetalum chinense",
    "habit": "Arching purple-leaf ornamental shrub; exact clone unknown",
    "reference": {
      "height": [
        6,
        8
      ],
      "spread": [
        6,
        8
      ],
      "foliage": null
    },
    "design": {
      "height": 7,
      "spread": 7,
      "initialHeight": 0.75,
      "initialSpread": 0.75,
      "heightYears": 4,
      "spreadYears": 5
    },
    "sources": [
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/loropetalum-chinense/"
      ]
    ],
    "note": "Source height/spread are horticultural reference ranges, not Hays County measurements. Preserve existing palette design targets. Installation sizes and height/spread timing are editable estimates. Species-wide range; purple ornamental clone unknown. Seasonal states do not predict exact calendar dates."
  },
  "eligibility": "Owner requested pass on existing common landscaping plants on 2026-12-07. Keep existing nonNative label, opt-in selection and ecology restrictions; not a regional lane assignment.",
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 11400,
      "medium": 6800,
      "low": 3600
    },
    "young": {
      "high": 19500,
      "medium": 13280,
      "low": 8460
    },
    "mature": {
      "high": 33900,
      "medium": 24800,
      "low": 17100
    },
    "fall": {
      "high": 19500,
      "medium": 13280,
      "low": 8460
    },
    "dry": {
      "high": 9800,
      "medium": 5520,
      "low": 2880
    }
  },
  "tests": "75 base and 150 developmental cases passed with repository validators; visual review and real-scene performance pending."
};
