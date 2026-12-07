// MIT. Original Longin Russian sage: upright silvery axes and fine branched blue panicles.
import {sageMesh} from '../sage-primitives.mjs?v=20261207-sages-1';
import {add,rad,tint,TAU} from '../ornamental-primitives.mjs';
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const m=sageMesh(seed,detail),{L,rnd}=m,d=Math.max(0,Math.min(1,development)),dry=stage==='dry',stemColor=[.60,.63,.54],green=[.45,.56,.43],stems=3+Math.round(10*d);
 function whorls(spike,a,count){
  for(let k=0;k<count;k++){const p=spike.at(.12+.80*(k+.5)/count),flowers=L===0?2:3;
   for(let j=0;j<flowers;j++){const q=a+j*TAU/flowers+k*.51,open=!dry&&(stage==='mature'||stage==='young'&&k%2===0||stage==='fall'&&k%5===0);m.bloom(add(p,rad(q,.0025)),rad(q,1,.18),rnd(.011,.014)*(L===0?1.18:1),dry?[.46,.42,.38]:[.50,.43,.64],[.53,.48,.77],open);}
  }
 }
 for(let i=0;i<stems;i++){
  const a=i*2.399963+rnd(-.12,.12),outer=Math.sqrt((i+.5)/stems),root=rad(a,rnd(.01,.055),.003),tip=rad(a,.06+.15*outer,.76+.16*(1-outer)+rnd(-.025,.025)),stem=m.stalk(root,tip,.0055,.0011,stemColor,rad(a,.015,.012)),nodes=4+Math.round((4+L)*d);
  if(!dry)for(let k=0;k<nodes;k++){const t=.10+.51*(k+.5)/nodes,p=stem.at(t),len=rnd(.045,.072),q=a+k*Math.PI/2;for(const sign of [-1,1])m.sageLeaf(p,q+sign*Math.PI/2,len,len*.22,tint(green,rnd(.90,1.10)),true,rnd(.15,.7));}
  const branches=1+Math.round((3+L)*d);
  for(let j=0;j<branches;j++){const t=.36+.47*(j+.5)/branches,start=stem.at(t),q=a+(j%2?1:-1)*rnd(.7,1.1),length=(.10+.06*(1-t))*(.8+.2*d),end=add(start,rad(q,length,.09+.05*(1-t))),branch=m.stalk(start,end,.002,.0005,stemColor,rad(q,.006,.012));
   if(!dry)for(const sign of [-1,1])m.sageLeaf(branch.at(.22),q+sign*Math.PI/2,.045,.010,green,true,.30);
   if(stage!=='leafy')whorls(branch,q,3+L);
  }
  if(stage!=='leafy'){const top={at:t=>stem.at(.60+.38*t)};whorls(top,a,5+Math.round(4*d)+L);}
 }
 return m.finish();
}
export const metadata={
  "id": "orn-longin-russian-sage",
  "scientific": "Salvia yangii 'Longin'",
  "common": "Longin Russian sage (non-native / ornamental)",
  "primary": "https://plantfinder.mobot.org/PlantFinderDetails.aspx?isprofile=0&taxonid=270954",
  "morphology": "https://hort.extension.wisc.edu/articles/russian-sage-perovskia-atriplicifolia/",
  "notes": "Upright woody-based stems, gray-green opposite shallowly lobed leaves and airy narrow branched panicles with small lavender-blue two-lipped flowers. Foliage less divided than many Russian sage forms; flower lips/hairs simplified. Live Studio review prompted enlarged individual flowers for landscape readability while keeping the airy panicle spacing; illustrated flower sizes are not measured dimensions. Bare silvery stems and dry calyces retained in winter. References use Perovskia Longin or Salvia Longin; preserve existing palette Salvia yangii Longin name without asserting hybrid parentage or renaming saved records. No automatic suckering/colony overlay. Original procedural geometry; owner approval pending.",
  "stageLabels": {
    "leafy": "Gray-green leafy growth",
    "young": "Buds / early lavender-blue flowers",
    "mature": "Airy lavender-blue panicles",
    "fall": "Persistent calyces / sparse late flowers",
    "dry": "Bare silvery stems / dry calyces"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Basal stems, opposite leaf-pair nodes, upright side branches and flowering panicle tiers change independently. Four-sided stems and narrow terminal panicles retain upright architecture at low detail. Season independent of development; no off-footprint colony fill.",
  "growthProfile": {
    "scientific": "Salvia yangii 'Longin'",
    "habit": "Upright woody-based sage with narrow airy lavender-blue panicles",
    "reference": {
      "height": [
        3,
        4
      ],
      "spread": [
        2,
        3
      ],
      "foliage": null
    },
    "design": {
      "height": 3.5,
      "spread": 3,
      "initialHeight": 0.55,
      "initialSpread": 0.5,
      "heightYears": 3,
      "spreadYears": 4
    },
    "sources": [
      [
        "Missouri Botanical Garden exact-cultivar reference",
        "https://plantfinder.mobot.org/PlantFinderDetails.aspx?isprofile=0&taxonid=270954"
      ],
      [
        "Wisconsin Extension Longin morphology/alternate size",
        "https://hort.extension.wisc.edu/articles/russian-sage-perovskia-atriplicifolia/"
      ],
      [
        "RHS cultivar treatment",
        "https://www.rhs.org.uk/plants/383689/salvia-longin-pe/details"
      ]
    ],
    "note": "Reference uses Missouri Botanical Garden Longin height 3-4 ft and spread 2-3 ft; Wisconsin gives about 4 x 4 ft and RHS gives 1-1.5 m by 0.5-1 m. Do not combine these into measured local rates. References vary in nomenclatural placement; existing exact palette identity is retained. Existing editable 3.5 x 3 ft target retained. Installation dimensions and independent height/spread times are estimates."
  },
  "eligibility": "Owner requested continued work on these existing landscaping records on 2026-12-07. Retain stable IDs, nonNative classification, separate regular Studio section and ecology exclusions; no regional-native queue addition.",
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 10192,
      "medium": 8216,
      "low": 6448
    },
    "young": {
      "high": 52351,
      "medium": 33956,
      "low": 17602
    },
    "mature": {
      "high": 62959,
      "medium": 42146,
      "low": 20098
    },
    "fall": {
      "high": 42991,
      "medium": 29588,
      "low": 15418
    },
    "dry": {
      "high": 31551,
      "medium": 20670,
      "low": 9178
    }
  },
  "tests": "75 base and 150 developmental cases passed with repository validators; visual review and real-scene performance pending."
};
