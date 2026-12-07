// MIT. Original Radrazz shrub rose; open red cups, not Double Knock Out.
import {plantMesh,add,rad,tint} from '../ornamental-primitives.mjs';
import {roseTools} from '../rose-primitives.mjs';
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const m=plantMesh(seed,detail),R=roseTools(m),{L,rnd}=m,d=Math.max(0,Math.min(1,development)),dry=stage==='dry',green=stage==='fall'?[.33,.26,.25]:[.25,.42,.23],wood=[.34,.29,.19],canes=4+Math.round(9*d);
 for(let i=0;i<canes;i++){const a=i*2.39996+rnd(-.17,.17),height=.24+.64*(i+.5)/canes,stem=m.curve(rad(a,.025),rad(a,rnd(.17,.36),height),.010,.0024,wood,rad(a,-.04,.035)),shoots=3+Math.round((3+L)*d);
  for(let j=0;j<shoots;j++){const root=stem.at(.10+.83*(j+.5)/shoots),q=a+(j%2?1:-1)*rnd(.6,1.6),twig=m.curve(root,add(root,rad(q,rnd(.15,.27),rnd(.03,.19))),.0028,.0006,wood,rad(q,.018,.022)),nodes=2+L+Math.round(2*d);
   if(!dry)for(let k=0;k<nodes;k++){const p=twig.at((k+.5)/nodes);R.compound(p,q+(k%2?1:-1)*1.1,rnd(.11,.16),tint(green,rnd(.88,1.12)));}
   if(!dry&&stage!=='leafy'&&(j+i)%2===0){const axis=rad(q,.5,.85),end=add(twig.tip,rad(q,.023,.025));m.tube(twig.tip,end,.0019,.0011,[.27,.42,.20],3);
    if(stage==='young'||stage==='fall'&&(i+j)%3===0)R.bud(end,axis,[.72,.14,.27]);else R.blossom(end,axis,.049,[.80,.10,.25],[7,3]);
   }
  }
  const point=stem.at(.32);m.tri(point,add(point,rad(a,.018,-.008)),add(point,[0,.012,0]),[.42,.30,.21]);
 }
 return m.finish();
}

export const metadata={
  "id": "orn-knockout-rose",
  "scientific": "Rosa 'Radrazz'",
  "common": "Red Knock Out rose (non-native / ornamental)",
  "primary": "https://www.knockoutroses.com/the-knock-out-rose",
  "morphology": "https://blogs.ifas.ufl.edu/nassauco/2017/05/28/fact-sheet-knock-rose-radrazz/",
  "notes": "Dense branching shrub with compound toothed foliage, small prickles, pointed buds and shallow red cups with ten petals and visible yellow anthers. Original Radrazz, not double-flowered Radtko. Winter leaf loss and bloom density are illustrative; no annual timing claim. Existing nonnative ornamental only; ecology remains unevaluated and owner approval pending.",
  "stageLabels": {
    "leafy": "Foliage",
    "young": "Buds / early flowering",
    "mature": "Flowering",
    "fall": "Late-season foliage / buds",
    "dry": "Dormant / winter"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Cane, side-shoot and compound-leaf counts increase independently with development. Leaves remain connected to their twigs; no uniform mature-mesh scaling or colony overlay.",
  "growthProfile": {
    "scientific": "Rosa 'Radrazz'",
    "habit": "Rounded bushy landscape rose with open cherry-red flower cups",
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
      "height": 4,
      "spread": 4,
      "initialHeight": 0.75,
      "initialSpread": 0.75,
      "heightYears": 3,
      "spreadYears": 3
    },
    "sources": [
      [
        "Knock Out Roses, cultivar originator",
        "https://www.knockoutroses.com/the-knock-out-rose"
      ],
      [
        "Star Roses and Plants",
        "https://starrosesandplants.com/plants/knock-out/"
      ],
      [
        "UF IFAS Extension",
        "https://blogs.ifas.ufl.edu/nassauco/2017/05/28/fact-sheet-knock-rose-radrazz/"
      ]
    ],
    "note": "Reference dimensions describe the exact cultivar in the linked sources; point values are encoded as equal endpoints, not a measured population range. Existing editable palette design targets retained. Installation dimensions and times are estimates, not local field rates. Source 3–4 ft height and width; retain existing 4 x 4 ft design."
  },
  "eligibility": "Owner requested continued work on existing landscaping records. Existing nonNative flag, separate section and ecology exclusions retained; not a regional-native queue addition.",
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 75673,
      "medium": 45123,
      "low": 24037
    },
    "young": {
      "high": 77077,
      "medium": 46365,
      "low": 25090
    },
    "mature": {
      "high": 92001,
      "medium": 55519,
      "low": 29887
    },
    "fall": {
      "high": 86835,
      "medium": 52335,
      "low": 28288
    },
    "dry": {
      "high": 7033,
      "medium": 4173,
      "low": 2197
    }
  },
  "tests": "75 base and 150 developmental cases passed with repository validators; visual review and real-scene performance pending."
};
