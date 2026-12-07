// MIT. Original Agapanthus africanus: evergreen strap-leaf crowns and radial blue umbels.
import {plantMesh,add,mul,sub,unit,rad,tint,TAU} from '../ornamental-primitives.mjs';
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const m=plantMesh(seed,detail),{L,rnd}=m,d=Math.max(0,Math.min(1,development)),dry=stage==='dry',green=dry?[.24,.36,.22]:[.22,.40,.20],crowns=1+Math.round(4*d);
 function floret(p,axis,a){
  const u=unit(cross(axis,[0,1,0])),v=cross(axis,u),len=rnd(.048,.061),width=.022,n=[3,4,5][L];
  for(let j=0;j<6;j++){const q=a+j*TAU/6,dir=add(mul(u,Math.cos(q)),mul(v,Math.sin(q))),side=add(mul(u,-Math.sin(q)),mul(v,Math.cos(q)));let prev=p,A=p,B=p;
   for(let k=1;k<=n;k++){const t=k/n,mid=add(add(p,mul(axis,len*t)),mul(dir,width*(.12+.88*t*t))),w=width*.48*Math.sin(Math.PI*t*.94)**.55,C=add(mid,mul(side,w)),D=sub(mid,mul(side,w)),col=j%2?[.35,.43,.76]:[.40,.49,.84];
    m.tri(prev,A,C,col);m.tri(prev,C,mid,tint(col,.87));m.tri(prev,mid,D,tint(col,.87));m.tri(prev,D,B,tint(col,.95));
    if(L>0&&k>1){const e=mul(side,width*.035),start=add(prev,mul(axis,.0003)),end=add(mid,mul(axis,.0003));m.tri(sub(start,e),add(start,e),add(end,e),[.21,.29,.62]);m.tri(sub(start,e),add(end,e),sub(end,e),[.21,.29,.62]);}
    prev=mid;A=C;B=D;
   }
  }
  for(let j=0;j<6;j++){const q=j*TAU/6,end=add(add(p,mul(axis,len*.95)),add(mul(u,.008*Math.cos(q)),mul(v,.008*Math.sin(q))));m.tube(p,end,.0006,.0004,[.52,.57,.81],3);m.berry(end,.0017,[.60,.48,.29],3);}
  m.tube(p,add(p,mul(axis,len*1.04)),.0007,.0004,[.52,.59,.80],3);
 }
 for(let i=0;i<crowns;i++){
  const a=i*2.399963+rnd(-.2,.2),root=rad(a,i?rnd(.025,.10):0,.004),leaves=6+Math.round((5+L*2)*d),n=[5,7,9][L];
  for(let j=0;j<leaves;j++){const q=a+(j%2?Math.PI:0)+rnd(-.25,.25),len=rnd(.32,.43),width=rnd(.009,.014);let prev=root,A=root,B=root;
   for(let k=1;k<=n;k++){const t=k/n,mid=add(root,rad(q,len*t,len*(1.65*t-1.37*t*t))),w=width*Math.sin(Math.PI*t)**.35,side=rad(q+Math.PI/2,w),C=add(mid,side),D=sub(mid,side);m.tri(prev,A,C,green);m.tri(prev,C,mid,green);m.tri(prev,mid,D,tint(green,.83));m.tri(prev,D,B,tint(green,.83));prev=mid;A=C;B=D;}
  }
 }
 if(stage!=='leafy')for(let i=0;i<1+Math.round(3*d);i++){
  const a=i*2.399963+rnd(-.2,.2),root=rad(a,i?rnd(.03,.09):0,.004),center=add(root,rad(a,i?.16:.015,.55+.07*i/Math.max(1,Math.round(3*d))+rnd(-.022,.022))),scape=m.curve(root,center,.0045,.003,dry?[.43,.36,.23]:[.28,.42,.24],rad(a,.01,.006)),florets=[15,21,27][L];
  for(let j=0;j<florets;j++){const y=-.36+1.32*(j+.5)/florets,q=j*2.399963+a,axis=unit(rad(q,Math.sqrt(1-y*y),y)),p=add(center,mul(axis,rnd(.071,.09)));
   m.tube(scape.tip,p,.0012,.00065,dry?[.43,.36,.23]:[.32,.45,.27],3);
   if(stage==='fall'||dry){for(let k=0;k<3;k++)m.berry(add(p,rad(q+k*TAU/3,.003,.002)),.006,dry?[.43,.31,.18]:[.34,.44,.23],3);}
   else if(stage==='young'&&j%3!==0){m.tube(p,add(p,mul(axis,.025)),.0045,.003,[.36,.42,.68],4);m.berry(add(p,mul(axis,.024)),.004,[.42,.48,.76],4);}
   else floret(p,axis,q);
  }
 }
 return m.finish();
}
export const metadata={
  "id": "orn-agapanthus",
  "scientific": "Agapanthus africanus",
  "common": "African lily (non-native / ornamental)",
  "primary": "https://pza.sanbi.org/agapanthus-africanus",
  "morphology": "https://pza.sanbi.org/agapanthus-praecox",
  "notes": "Evergreen basal strap-leaf crowns and upright leafless scapes carry outward/upward-facing blue umbels with six perianth segments and darker midstripes. Follows the existing exact A. africanus identity and open-faced africanus morphology, not nodding walshii or commonly mislabeled A. praecox/hybrids. SANBI notes true africanus is difficult in cultivation. Illustrated flower/crown counts and managed design footprint are artistic choices. First live preview prompted wider separated scape tips and varied head heights so distinct umbels remain legible. Rhizomatous clump growth stays inside the instance; no continuous colony overlay or added saved plants. Original procedural geometry; owner approval pending.",
  "stageLabels": {
    "leafy": "Evergreen foliage",
    "young": "Buds / opening umbel",
    "mature": "Blue flowering umbels",
    "fall": "Green capsules / foliage",
    "dry": "Dry seedheads / evergreen leaves"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Rhizome-crown number, leaves per crown and scape number change independently; each scape has an unbranched lower stalk and radiating pedicels above. Evergreen winter leaves retained. No species substitution or off-footprint recruitment.",
  "growthProfile": {
    "scientific": "Agapanthus africanus",
    "habit": "Evergreen rhizomatous clump; strap leaves and blue umbels",
    "reference": {
      "height": [
        0,
        2.296587926509186
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 2.5,
      "spread": 2.5,
      "initialHeight": 0.4,
      "initialSpread": 0.5,
      "heightYears": 3,
      "spreadYears": 4
    },
    "sources": [
      [
        "SANBI PlantZAfrica exact-species description",
        "https://pza.sanbi.org/agapanthus-africanus"
      ],
      [
        "SANBI PlantZAfrica identity/misapplication comparison",
        "https://pza.sanbi.org/agapanthus-praecox"
      ]
    ],
    "note": "SANBI gives flower stalks usually under 700 mm; reference height encodes that upper-limit scape measurement in feet with zero meaning an unknown lower bound, not zero-height mature plants. Leaf length about 350 mm and width about 15 mm are not foliage-height measurements. Exact spread and foliage height remain unverified/null. Retained 2.5 x 2.5 ft palette design is an editable illustrative target, not a measured species maximum. Installation sizes and timing are estimates. Many cultivated plants called africanus are actually praecox or hybrids; no silent retaxonomizing."
  },
  "eligibility": "Owner authorized these existing landscaping records on 2026-12-07. Keep nonNative classification, separate regular Studio section and ecology exclusions; no regional-native lane assignment.",
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 2550,
      "medium": 1690,
      "low": 990
    },
    "young": {
      "high": 13014,
      "medium": 8794,
      "low": 4846
    },
    "mature": {
      "high": 28710,
      "medium": 18986,
      "low": 9726
    },
    "fall": {
      "high": 5382,
      "medium": 3866,
      "low": 2526
    },
    "dry": {
      "high": 5382,
      "medium": 3866,
      "low": 2526
    }
  },
  "tests": "75 base and 150 developmental cases passed with repository validators; visual review and real-scene performance pending."
};
