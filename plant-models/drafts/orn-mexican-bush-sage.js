// MIT. Original Salvia leucantha: arching bicolor spikes and opposite gray-green foliage.
import {sageMesh} from '../sage-primitives.mjs?v=20261207-sages-1';
import {add,rad,tint,TAU} from '../ornamental-primitives.mjs';
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const m=sageMesh(seed,detail),{L,rnd}=m,d=Math.max(0,Math.min(1,development)),dry=stage==='dry',green=[.35,.48,.32],wood=dry?[.45,.37,.25]:[.35,.45,.29],stems=3+Math.round(12*d);
 function foliage(stem,a,n){if(dry)return;for(let k=0;k<n;k++){const p=stem.at(.12+.78*(k+.5)/n),q=a+k*Math.PI/2,len=rnd(.083,.125);for(const sign of [-1,1])m.sageLeaf(p,q+sign*Math.PI/2,len,len*.14,tint(green,rnd(.90,1.12)),false,rnd(.05,.65));}}
 function spike(root,a,length){
  const end=add(root,rad(a,length*.48,length*.70)),s=m.stalk(root,end,.0025,.0006,wood,rad(a,-length*.08,length*.08)),rings=4+Math.round(5*d)+L;
  for(let k=0;k<rings;k++){const t=.05+.91*(k+.5)/rings,p=s.at(t),size=(.014-.005*t)*(L===0?1.16:1),flowers=L===0?3:4;
   for(let j=0;j<flowers;j++){const q=a+j*TAU/flowers+k*.46,base=add(p,rad(q,.004)),axis=rad(q,1,.25);m.bloom(base,axis,size,dry?[.43,.32,.31]:stage==='fall'?[.48,.30,.58]:[.47,.25,.63],[.91,.90,.90],!dry&&(stage==='mature'?(j+k)%3!==0:stage==='young'?k%3===0:stage==='fall'?k%4===0:false),true);}
  }
 }
 for(let i=0;i<stems;i++){
  const a=i*2.399963+rnd(-.18,.18),outer=Math.sqrt((i+.5)/stems),root=rad(a,rnd(.012,.055),.003),tip=rad(a,.04+.30*outer,.57+.16*(1-outer)+rnd(-.025,.025)),stem=m.stalk(root,tip,.007,.0018,wood,rad(a,-.045,.055)),branches=1+Math.round((2+L)*d);
  foliage(stem,a,5+Math.round(4*d));
  for(let j=0;j<branches;j++){const t=.22+.49*(j+.5)/branches,start=stem.at(t),q=a+(j%2?1:-1)*rnd(.65,1.2),end=add(start,rad(q,rnd(.08,.16),rnd(.09,.17))),side=m.stalk(start,end,.0026,.0007,wood,rad(q,.02,.015));foliage(side,q,3+Math.round(3*d));if(stage!=='leafy'&&j===branches-1)spike(side.tip,q,.19);}
  if(stage!=='leafy')spike(stem.tip,a,rnd(.23,.29));
 }
 return m.finish();
}
export const metadata={
  "id": "orn-mexican-bush-sage",
  "scientific": "Salvia leucantha",
  "common": "Mexican bush sage (non-native / ornamental)",
  "primary": "https://plants.ces.ncsu.edu/plants/salvia-leucantha/",
  "morphology": "https://www.austintexas.gov/watershed-protection/plant-guide/sage-mexican-bush",
  "notes": "Arching connected leafy stems with opposite narrow gray-green leaves and long terminal spikes of purple calyces and white tubular corollas. Represents the bicolor unnamed species concept, not a named all-purple cultivar. Velvet/hairs and underside whiteness simplified through matte color/folded foliage; no microscopic trichomes. Winter bare stems illustrate frost browning, not a survival forecast. Division/cuttings documented; no continuous colony overlay or off-footprint recruitment. Original procedural geometry; owner visual approval pending.",
  "stageLabels": {
    "leafy": "Leafy growth",
    "young": "Purple calyces / first white flowers",
    "mature": "Purple-and-white flowering",
    "fall": "Persistent calyces / late flowers",
    "dry": "Frost-browned / bare stems"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Basal stem, lateral branch, opposite leaf-pair and spike-whorl counts change independently with development. Curved stem tips arch outward; seasonal flowers remain independent of age. No seed recruitment or expansion beyond the instance footprint.",
  "growthProfile": {
    "scientific": "Salvia leucantha",
    "habit": "Spreading arching subshrub with purple calyces and white corollas",
    "reference": {
      "height": [
        4,
        5
      ],
      "spread": [
        4,
        5
      ],
      "foliage": null
    },
    "design": {
      "height": 4,
      "spread": 4,
      "initialHeight": 0.6,
      "initialSpread": 0.65,
      "heightYears": 3,
      "spreadYears": 3
    },
    "sources": [
      [
        "City of Austin Watershed Protection regional plant guide",
        "https://www.austintexas.gov/watershed-protection/plant-guide/sage-mexican-bush"
      ],
      [
        "NC State Extension morphology and alternate dimensions",
        "https://plants.ces.ncsu.edu/plants/salvia-leucantha/"
      ]
    ],
    "note": "Reference uses Austin's 4-5 ft height and spread, while NC State gives 2-3 ft height/spread; these differing horticultural contexts are not combined into a local measured range. Existing 4 x 4 ft editable design retained. Installation sizes and times are estimates, not measured Hays County rates. Source winter behavior varies by climate; illustrative frost-browned state does not guarantee hardiness."
  },
  "eligibility": "Owner requested continued work on these existing landscaping records on 2026-12-07. Retain stable IDs, nonNative classification, separate regular Studio section and ecology exclusions; no regional-native queue addition.",
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 13680,
      "medium": 10920,
      "low": 8400
    },
    "young": {
      "high": 45240,
      "medium": 36840,
      "low": 23130
    },
    "mature": {
      "high": 51480,
      "medium": 41040,
      "low": 26370
    },
    "fall": {
      "high": 43320,
      "medium": 35160,
      "low": 23130
    },
    "dry": {
      "high": 28200,
      "medium": 22200,
      "low": 13410
    }
  },
  "tests": "75 base and 150 developmental cases passed with repository validators; visual review and real-scene performance pending."
};
