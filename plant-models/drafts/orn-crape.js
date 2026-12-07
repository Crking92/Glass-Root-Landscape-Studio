// MIT. Crape myrtle with connected vase-like trunks, leafy twigs and terminal panicles.
import {plantMesh,add,rad,mix,tint} from '../ornamental-primitives.mjs';
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const m=plantMesh(seed,detail),{L,rnd}=m,d=Math.max(0,Math.min(1,development)),dry=stage==='dry',wood=[.62,.49,.38],green=stage==='fall'?[.70,.33,.13]:[.28,.45,.20],trunks=2+Math.round(3*d);
 function panicle(root,a){
  const length=rnd(.12,.20),end=add(root,rad(a,.025,length));m.tube(root,end,.0025,.0007,wood,3);
  const count=[6,10,15][L],fruit=stage==='fall'||dry;
  for(let k=0;k<count;k++){const t=(k+.5)/count,q=a+k*2.39996,p=mix(root,end,t),tip=add(p,rad(q,length*.32*(1-t),length*.04));m.tube(p,tip,.0012,.0004,wood,3);
   if(fruit)m.berry(tip,.010,[.40,.28,.17],4);
   else if(stage==='young'&&k%2)m.berry(tip,.008,[.57,.37,.38],4);
   else m.flower(tip,q,.024,[.89,.36,.56],6);
  }
 }
 for(let i=0;i<trunks;i++){const a=i*2.39996+rnd(-.13,.13),top=rad(a,rnd(.16,.26),rnd(.72,.88)),trunk=m.curve(rad(a,.035),top,.032,.011,wood,rad(a,-.07,.02)),branches=2+Math.round(3*d);
  for(let j=0;j<branches;j++){const t=.40+.55*(j+.5)/branches,base=trunk.at(t),q=a+(j%2?1:-1)*rnd(.35,1.15),scaffold=m.curve(base,add(base,rad(q,rnd(.26,.45),rnd(.20,.40))),.012,.002,wood,rad(q,.04,.03)),twigs=3+Math.round((2+L*2)*d);
   for(let k=0;k<twigs;k++){const start=scaffold.at(.25+.7*(k+.5)/twigs),az=q+(k%2?1:-1)*rnd(.45,1.3),shoot=m.curve(start,add(start,rad(az,rnd(.10,.19),rnd(.08,.18))),.0028,.0005,wood,rad(az,.015,.02)),nodes=4+L+Math.round(2*d);
    if(!dry)for(let z=0;z<nodes;z++){const p=shoot.at((z+.5)/nodes),q2=az+(z%2?1:-1)*1.2,len=rnd(.044,.069);m.leaf(p,q2,len,len*.32,tint(green,rnd(.83,1.18)),rnd(-.12,.55));if(z%3===0)m.leaf(p,q2+Math.PI,len*.9,len*.27,tint(green,.87),.1);}
    if(stage!=='leafy'&&(stage==='mature'||k%2===0))panicle(shoot.tip,az);
   }
  }
 }
 return m.finish();
}

export const metadata={
  "id": "orn-crape",
  "scientific": "Lagerstroemia indica",
  "common": "Crape myrtle (non-native)",
  "primary": "https://plants.ces.ncsu.edu/plants/lagerstroemia-indica/",
  "morphology": "https://plants.ces.ncsu.edu/plants/lagerstroemia-indica/",
  "notes": "Connected, tapered vase-like trunks with fine leafy twigs, six-petaled pink panicles, autumn orange foliage and winter capsules. NC State describes opposite/subopposite foliage, Texas Forest Service alternate; simplified variable arrangement, no identification claim. No topping or knuckle pruning. Existing owner-authorized nonnative record only; no local native or ecology credit. Original procedural geometry; visual approval pending.",
  "stageLabels": {
    "leafy": "Foliage",
    "young": "Early flowering",
    "mature": "Flowering / mature foliage",
    "fall": "Late season / fruit",
    "dry": "Leafless / capsules"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Trunk count, scaffold count, attached twig count and leaf nodes change independently. Winter leafless; panicle/fruit states illustrative, not calendar growth.",
  "growthProfile": {
    "scientific": "Lagerstroemia indica",
    "habit": "Multi-trunked deciduous tree with terminal flower panicles",
    "reference": {
      "height": [
        6,
        30
      ],
      "spread": [
        6,
        30
      ],
      "foliage": null
    },
    "design": {
      "height": 15,
      "spread": 12,
      "initialHeight": 5,
      "initialSpread": 2.5,
      "heightYears": 12,
      "spreadYears": 14
    },
    "sources": [
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/lagerstroemia-indica/"
      ]
    ],
    "note": "Source height/spread are horticultural reference ranges, not Hays County measurements. Preserve existing palette design targets. Installation sizes and height/spread timing are editable estimates. Seasonal states do not predict exact calendar dates."
  },
  "eligibility": "Owner requested pass on existing common landscaping plants on 2026-12-07. Keep existing nonNative label, opt-in selection and ecology restrictions; not a regional lane assignment.",
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 25200,
      "medium": 15200,
      "low": 7720
    },
    "young": {
      "high": 68200,
      "medium": 37800,
      "low": 18070
    },
    "mature": {
      "high": 127800,
      "medium": 68750,
      "low": 30970
    },
    "fall": {
      "high": 52200,
      "medium": 29800,
      "low": 14470
    },
    "dry": {
      "high": 42300,
      "medium": 22800,
      "low": 10470
    }
  },
  "tests": "75 base and 150 developmental cases passed with repository validators; visual review and real-scene performance pending."
};
