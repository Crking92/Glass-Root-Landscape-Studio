// MIT. Original Stella de Oro: basal strap-leaf fans and six-tepaled golden trumpets.
import {plantMesh,add,mul,sub,unit,rad,tint,TAU} from '../ornamental-primitives.mjs';
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const m=plantMesh(seed,detail),{L,rnd}=m,d=Math.max(0,Math.min(1,development)),dry=stage==='dry',green=dry?[.47,.40,.24]:stage==='fall'?[.44,.48,.23]:[.28,.45,.18],fans=1+Math.round(6*d);
 function trumpet(p,a){
  const axis=unit(rad(a,.8,.6)),u=unit(cross(axis,[0,1,0])),v=cross(axis,u),length=.16,width=.075,steps=[3,5,7][L];
  for(let j=0;j<6;j++){const q=j*TAU/6,direction=add(mul(u,Math.cos(q)),mul(v,Math.sin(q))),side=add(mul(u,-Math.sin(q)),mul(v,Math.cos(q)));let prev=p,A=p,B=p;
   for(let k=1;k<=steps;k++){const t=k/steps,spread=width*(.11+.89*t*t),mid=add(add(p,mul(axis,length*(t-.16*t*t*t))),mul(direction,spread)),w=width*(j%2?.34:.48)*Math.sin(Math.PI*t)**.65*(1+.06*Math.cos(6*Math.PI*t)),C=add(mid,mul(side,w)),D=sub(mid,mul(side,w)),col=t<.3?[.51,.58,.13]:[.98,.71,.08];
    m.tri(prev,A,C,col);m.tri(prev,C,mid,col);m.tri(prev,mid,D,tint(col,.91));m.tri(prev,D,B,tint(col,.91));prev=mid;A=C;B=D;
   }
  }
  for(let j=0;j<6;j++){const q=j*TAU/6,start=add(p,add(mul(u,.012*Math.cos(q)),mul(v,.012*Math.sin(q)))),end=add(add(p,mul(axis,.17)),add(mul(u,.025*Math.cos(q)),mul(v,.025*Math.sin(q))));m.tube(start,end,.0011,.0007,[.91,.77,.28],3);m.berry(end,.0036,[.56,.33,.07],3);}
  m.tube(p,add(p,mul(axis,.19)),.0012,.0006,[.71,.70,.23],3);
 }
 for(let i=0;i<fans;i++){const a=i*2.39996+rnd(-.2,.2),root=rad(a,i?rnd(.03,.13):0,.004),leaves=(dry?3:7)+Math.round((dry?3:7+L*4)*d);
  for(let j=0;j<leaves;j++){const q=a+(j%2?Math.PI:0)+rnd(-.22,.22),len=rnd(.47,.73)*(dry?.65:1),w=rnd(.013,.022),n=[5,7,9][L];let prev=root,A=root,B=root;
   for(let k=1;k<=n;k++){const t=k/n,mid=add(root,rad(q,len*.83*t,len*(1.8*t-1.5*t*t))),width=w*Math.sin(Math.PI*t)**.5,side=rad(q+Math.PI/2,width),C=add(mid,side),D=sub(mid,side),col=tint(green,rnd(.90,1.12));m.tri(prev,A,C,col);m.tri(prev,C,mid,col);m.tri(prev,mid,D,tint(col,.84));m.tri(prev,D,B,tint(col,.84));prev=mid;A=C;B=D;}
  }
  if(stage!=='leafy'&&(i%2===0||d>.7)){const scape=m.curve(root,add(root,rad(a,.04,rnd(.57,.70))),.004,.0018,dry?[.45,.35,.20]:[.32,.45,.20],rad(a,.015,.015)),branches=1+Math.round(2*d);
   for(let j=0;j<branches;j++){const start=scape.at(.70+.25*(j+.5)/branches),q=a+j*2.4,tip=add(start,rad(q,.06,.07));m.tube(start,tip,.002,.0012,[.35,.45,.21],3);
    if(dry||stage==='fall')m.berry(tip,.014,dry?[.44,.32,.16]:[.35,.45,.20],4);
    else if(j===0||stage==='mature'&&j===1)trumpet(tip,q);
    else {m.berry(tip,.012,[.50,.56,.16],4);m.berry(add(tip,[0,.019,0]),.009,[.64,.61,.17],4);}
   }
  }
 }
 return m.finish();
}

export const metadata={
  "id": "orn-stella-daylily",
  "scientific": "Hemerocallis 'Stella de Oro'",
  "common": "Stella de Oro daylily (non-native / ornamental)",
  "primary": "https://daylilies.org/cultivar/stella-de-oro/",
  "morphology": "https://www.dcmga.com/plant/daylily-stella-doro/",
  "notes": "Arching basal strap-leaf fans, leafless branching scapes, buds and six-tepaled golden funnels with small green throats, six anthers and a style. Dormant cultivar; sparse tan winter leaves and dry stalks are illustrative. Clump division documented; no carpet-forming colony overlay or added saved plants. Existing nonnative ornamental only; ecology remains unevaluated and owner approval pending.",
  "stageLabels": {
    "leafy": "Foliage",
    "young": "Buds / early flowering",
    "mature": "Flowering",
    "fall": "Late-season foliage / buds",
    "dry": "Dormant / winter"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Fan number, blades per fan and upper scape branches change independently with development. Leaf fans expand within the instance footprint. Flowers and season are independent of architectural development.",
  "growthProfile": {
    "scientific": "Hemerocallis 'Stella de Oro'",
    "habit": "Dormant clump-forming daylily with strap-leaf fans and gold trumpets",
    "reference": {
      "height": [
        0.9166666666666666,
        1
      ],
      "spread": [
        1.5,
        1.5
      ],
      "foliage": null
    },
    "design": {
      "height": 1.5,
      "spread": 2,
      "initialHeight": 0.25,
      "initialSpread": 0.45,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "American Daylily Society cultivar registration",
        "https://daylilies.org/cultivar/stella-de-oro/"
      ],
      [
        "Denton County Master Gardener Association / AgriLife",
        "https://www.dcmga.com/plant/daylily-stella-doro/"
      ]
    ],
    "note": "Reference dimensions describe the exact cultivar in the linked sources; point values are encoded as equal endpoints, not a measured population range. Existing editable palette design targets retained. Installation dimensions and times are estimates, not local field rates. ADS scape height 11 inches, Denton gives 1 ft height and 1.5 ft width. Existing 1.5 x 2 ft design is larger than these references and remains an explicit editable design assumption."
  },
  "eligibility": "Owner requested continued work on existing landscaping records. Existing nonNative flag, separate section and ecology exclusions retained; not a regional-native queue addition.",
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 5236,
      "medium": 3276,
      "low": 1764
    },
    "young": {
      "high": 7560,
      "medium": 5124,
      "low": 3164
    },
    "mature": {
      "high": 9002,
      "medium": 6230,
      "low": 3934
    },
    "fall": {
      "high": 5950,
      "medium": 3850,
      "low": 2226
    },
    "dry": {
      "high": 2142,
      "medium": 1666,
      "low": 1218
    }
  },
  "tests": "75 base and 150 developmental cases passed with repository validators; visual review and real-scene performance pending."
};
