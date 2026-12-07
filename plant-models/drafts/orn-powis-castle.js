// MIT. Original Artemisia Powis Castle: a silver mound of finely divided foliage.
import {plantMesh,add,mul,unit,rad,tint,TAU} from '../ornamental-primitives.mjs';
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const m=plantMesh(seed,detail),{L,rnd}=m,d=Math.max(0,Math.min(1,development)),cool=stage==='dry',silver=cool?[.52,.57,.49]:stage==='young'?[.66,.71,.63]:[.59,.65,.57],wood=[.42,.39,.29],stems=3+Math.round(8*d);
 function dividedLeaf(p,a,len){
  const axis=unit(rad(a,1,rnd(.10,.55))),tip=add(p,mul(axis,len)),pairs=2+L,rachis={at:t=>add(p,mul(axis,len*t))};m.tube(p,tip,.0008,.0002,silver,3);
  for(let k=0;k<pairs;k++){const t=.14+.65*(k+.5)/pairs,base=rachis.at(t),l=len*(.44-.23*t);
   for(const sign of [-1,1]){const q=a+sign*.94,branch={tip:add(base,rad(q,l,l*.15)),at:t=>add(base,rad(q,l*t,l*.15*t))};m.tube(base,branch.tip,.0004,.0001,silver,3);
    for(let b=0;b<2;b++){const r=branch.at(.28+.45*b),s=q+(b%2?-1:1)*.77;m.leaf(r,s,l*.63,l*(L===0?.19:.14),tint(silver,rnd(.92,1.08)),.20,'oval');}
    m.leaf(branch.tip,q,l*.45,l*(L===0?.16:.12),silver,.25,'oval');
   }
  }
  m.leaf(tip,a,len*.21,len*(L===0?.065:.05),silver,.25,'oval');
 }
 for(let i=0;i<stems;i++){
  const a=i*2.399963+rnd(-.18,.18),root=rad(a,i%3===0?.07:.02,.003),main=m.curve(root,rad(a,.08,.28+.18*(i+.5)/stems),.008,.0018,wood,rad(a,.01,.025)),shoots=3+Math.round((4+L)*d);
  for(let j=0;j<shoots;j++){const q=a+j*2.399963+rnd(-.12,.12),y=.08+.50*(j+.5)/shoots,r=.36*Math.sqrt(Math.max(.08,1-((y-.32)/.29)**2)),start=main.at(.15+.69*(j+.5)/shoots),end=rad(q,r,y),twig=m.curve(start,end,.002,.0004,wood,rad(q,.02,.012)),leaves=3+Math.round((3+L)*d);
   for(let k=0;k<leaves;k++){if(cool&&k%3===0)continue;const t=.12+.83*(k+.5)/leaves;dividedLeaf(twig.at(t),q+k*2.399963,rnd(.065,.105)*(L===0?1.13:1));}
   if((stage==='mature'||stage==='fall')&&i%5===0&&j===shoots-1){const head=add(twig.tip,[.013,.025,0]);m.tube(twig.tip,head,.0007,.0004,silver,3);for(let b=0;b<3;b++)m.berry(add(head,rad(b*TAU/3,.007,-.003*b)),.0035,stage==='fall'?[.49,.43,.25]:[.67,.62,.28],3);}
  }
 }
 return m.finish();
}
export const metadata={
  "id": "orn-powis-castle",
  "scientific": "Artemisia 'Powis Castle'",
  "common": "Powis Castle artemisia (non-native / ornamental)",
  "primary": "https://plants.ces.ncsu.edu/plants/artemisia-powis-castle/",
  "morphology": "https://www.rhs.org.uk/plants/92327/artemisia-powis-castle/details",
  "notes": "Low woody-based mound with alternate, finely divided silver-gray leaves. Slender terminal leaf segments are simplified original geometry, not flat solid foliage sheets. Live scale review prompted enlarged segment widths, especially at low detail, to preserve silver foliage visibility without extra triangles; these are artistic widths, not measured leaf dimensions. Rare small dull-yellow heads are sparse and inconspicuous; no showy daisy flowers. Mild-winter foliage retention varies; reduced cool-season foliage is illustrative. NC State documents rhizomatous spread beyond individual mounds: model only bounded crown additions, no colony overlay, automatic recruitment or native/ecology credit. Owner approval pending.",
  "stageLabels": {
    "leafy": "Silver foliage",
    "young": "Fresh silver foliage",
    "mature": "Mature foliage / rare small heads",
    "fall": "Late foliage / small dry heads",
    "dry": "Cool-season reduced foliage"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Basal crowns, attached woody shoots, alternate divided leaves and linear leaf segments change independently. New crowns stay inside the instance footprint. Semi-evergreen reduction is illustrative; no field prediction or off-footprint rhizome expansion.",
  "growthProfile": {
    "scientific": "Artemisia 'Powis Castle'",
    "habit": "Woody-based silver mound with finely divided alternate leaves",
    "reference": {
      "height": [
        2,
        3
      ],
      "spread": [
        1,
        4
      ],
      "foliage": null
    },
    "design": {
      "height": 2,
      "spread": 3,
      "initialHeight": 0.4,
      "initialSpread": 0.6,
      "heightYears": 3,
      "spreadYears": 4
    },
    "sources": [
      [
        "NC State Extension exact-cultivar morphology and dimensions",
        "https://plants.ces.ncsu.edu/plants/artemisia-powis-castle/"
      ],
      [
        "RHS cultivar habit",
        "https://www.rhs.org.uk/plants/92327/artemisia-powis-castle/details"
      ]
    ],
    "note": "Reference uses NC State height 2-3 ft and dimension-table width 1-4 ft. Its text distinguishes individual mounds about 2 ft wide from unrestrained rhizomatous spread to about 6 ft; the latter is not a fixed single-plant width or a spread rate. Retain existing managed 2 x 3 ft editable target. Installation sizes and times are estimates, not field measurements. No continuous colony fill enabled for this ornamental."
  },
  "eligibility": "Owner requested continued work on these existing landscaping records on 2026-12-07. Retain stable IDs, nonNative classification, separate regular Studio section and ecology exclusions; no regional-native queue addition.",
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 128568,
      "medium": 76648,
      "low": 39996
    },
    "young": {
      "high": 128568,
      "medium": 76648,
      "low": 39996
    },
    "mature": {
      "high": 128640,
      "medium": 76720,
      "low": 40068
    },
    "fall": {
      "high": 128640,
      "medium": 76720,
      "low": 40068
    },
    "dry": {
      "high": 82830,
      "medium": 45496,
      "low": 27368
    }
  },
  "tests": "75 base and 150 developmental cases passed with repository validators; visual review and real-scene performance pending."
};
