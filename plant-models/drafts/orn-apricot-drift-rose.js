// MIT. Original Meimirrote Apricot Drift: low arching canes and double apricot flowers.
import {plantMesh,add,rad,tint} from '../ornamental-primitives.mjs';
import {roseTools} from '../rose-primitives.mjs';
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const m=plantMesh(seed,detail),R=roseTools(m),{L,rnd}=m,d=Math.max(0,Math.min(1,development)),dry=stage==='dry',wood=[.32,.29,.20],green=stage==='fall'?[.34,.34,.23]:[.25,.42,.24],canes=4+Math.round(10*d);
 for(let i=0;i<canes;i++){const a=i*2.39996+rnd(-.2,.2),r=rnd(.28,.52),h=rnd(.19,.36),stem=m.curve(rad(a,.025),rad(a,r,h),.008,.0018,wood,rad(a,-.025,.12)),shoots=3+Math.round((3+L)*d);
  for(let j=0;j<shoots;j++){const root=stem.at(.10+.85*(j+.5)/shoots),q=a+(j%2?1:-1)*rnd(.5,1.6),twig=m.curve(root,add(root,rad(q,rnd(.10,.18),rnd(.03,.10))),.0022,.0005,wood,rad(q,.015,.02)),nodes=2+L+Math.round(2*d);
   if(!dry)for(let k=0;k<nodes;k++)R.compound(twig.at((k+.5)/nodes),q+(k%2?1:-1)*1.15,rnd(.075,.11),tint(green,rnd(.86,1.15)));
   if(!dry&&stage!=='leafy'&&(i+j)%2===0){const axis=rad(q,.30,.95),end=add(twig.tip,rad(q,.015,.018));m.tube(twig.tip,end,.0017,.0008,[.29,.42,.21],3);
    if(stage==='young'&&(i+j)%4===0)R.bud(end,axis,[.92,.48,.34]);else R.blossom(end,axis,.037,[.97,.61,.43],[10,9,7,6]);
   }
  }
  const p=stem.at(.35);m.tri(p,add(p,rad(a,.012,-.006)),add(p,[0,.008,0]),[.40,.31,.23]);
 }
 return m.finish();
}

export const metadata={
  "id": "orn-apricot-drift-rose",
  "scientific": "Rosa 'Meimirrote'",
  "common": "Apricot Drift rose (non-native / ornamental)",
  "primary": "https://www.driftroses.com/apricot-drift",
  "morphology": "https://starrosesandplants.com/plants/apricot-drift/",
  "notes": "Low spreading connected woody canes, dense compound toothed foliage and double apricot flowers with 32 simplified petals. Breeder confirms Meimirrote; corrected former palette spelling Meimirrot while preserving orn-apricot-drift-rose. This is a managed groundcover rose habit, not evidence of stolons or automatic clonal bed fill. Existing nonnative ornamental only; ecology remains unevaluated and owner approval pending.",
  "stageLabels": {
    "leafy": "Foliage",
    "young": "Buds / early flowering",
    "mature": "Flowering",
    "fall": "Late-season foliage / buds",
    "dry": "Dormant / winter"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Basal arching canes, attached side shoots and compound-leaf nodes change independently with development. Wider crown stays inside the normalized instance footprint; no off-footprint recruitment or colony overlay.",
  "growthProfile": {
    "scientific": "Rosa 'Meimirrote'",
    "habit": "Low arching groundcover rose with double apricot flowers",
    "reference": {
      "height": [
        1.5,
        1.5
      ],
      "spread": [
        2.5,
        2.5
      ],
      "foliage": null
    },
    "design": {
      "height": 1.8,
      "spread": 3,
      "initialHeight": 0.35,
      "initialSpread": 0.6,
      "heightYears": 3,
      "spreadYears": 4
    },
    "sources": [
      [
        "Drift Roses, official cultivar page",
        "https://www.driftroses.com/apricot-drift"
      ],
      [
        "Star Roses and Plants",
        "https://starrosesandplants.com/plants/apricot-drift/"
      ]
    ],
    "note": "Reference dimensions describe the exact cultivar in the linked sources; point values are encoded as equal endpoints, not a measured population range. Existing editable palette design targets retained. Installation dimensions and times are estimates, not local field rates. Breeder nominal target 1.5 x 2.5 ft; retain existing 1.8 x 3 ft design. Meimirrot corrected to Meimirrote, same stable ID."
  },
  "eligibility": "Owner requested continued work on existing landscaping records. Existing nonNative flag, separate section and ecology exclusions retained; not a regional-native queue addition.",
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 81494,
      "medium": 48594,
      "low": 25886
    },
    "young": {
      "high": 94962,
      "medium": 57392,
      "low": 30611
    },
    "mature": {
      "high": 106918,
      "medium": 64568,
      "low": 34202
    },
    "fall": {
      "high": 106918,
      "medium": 64568,
      "low": 34202
    },
    "dry": {
      "high": 7574,
      "medium": 4494,
      "low": 2366
    }
  },
  "tests": "75 base and 150 developmental cases passed with repository validators; visual review and real-scene performance pending."
};
