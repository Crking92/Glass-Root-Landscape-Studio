// Original MIT procedural geometry, Y-up meters.
import {mesh} from "../mesh-toolkit.mjs";
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const m=mesh(seed),{random:r,add,sub,mul,tri,tube,leaf,berry}=m,q=detail==='high'?3:detail==='medium'?2:1,a=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),n=(lo,hi)=>Math.round(lo+(hi-lo)*a),T=Math.PI*2;
 const pol=(z,y,rad)=>[Math.cos(z)*rad,y,Math.sin(z)*rad],dry=stage==='dry',fall=stage==='fall',bloom=stage==='young'||stage==='mature',shade=(c,f)=>c.map(v=>Math.min(1,v*f));
 function ribbon(p,z,L,angle,W,c,bend,k=q+3){let prev=null;for(let j=0;j<=k;j++){let t=j/k,mid=add(p,pol(z,L*(Math.sin(angle)*t-bend*t*t),L*Math.cos(angle)*t)),w=W*(.38+.62*Math.sin(Math.PI*t))*(1-t*.99),l=add(mid,pol(z+Math.PI/2,-w*.25,w)),h=add(mid,pol(z-Math.PI/2,-w*.25,w));if(prev){tri(prev[0],prev[1],mid,c);tri(prev[0],mid,l,c);tri(prev[1],prev[2],h,shade(c,.83));tri(prev[1],h,mid,shade(c,.83));}prev=[l,mid,h];}}

const count=n(10,30+q*16),c=dry?[.58,.48,.30]:fall?[.48,.49,.25]:[.34,.47,.25];
for(let i=0;i<count;i++){let z=i*2.39996+r()*.2,rad=(.02+.15*Math.sqrt(r()))*(.5+.5*a),root=pol(z,0,rad),H=.19+r()*.18,prev=root;
 for(let j=1;j<=4;j++){let t=j/4,p=add(root,pol(z,H*t,.045*t*t));tube(prev,p,.0009*(1-.65*(j-1)/4),.0009*(1-.65*t),c,3);if(j<4){let k=z+j*2.4;ribbon(p,k,.055+r()*.09,.25+r()*.55,.0007,shade(c,.85+r()*.3),.35,3+q);}prev=p;}
 if(stage!=='leafy'&&i%2===0){let L=.018+r()*.018,top=add(prev,[0,L,0]);tube(prev,top,.00045,.0002,c,3);for(let f=0;f<4+q*2;f++){let u=(f+.5)/(4+q*2),k=f*2.4,v=add(prev,pol(k,L*u,.0028*(.5+Math.sin(Math.PI*u)))),end=add(v,pol(k,.002,.0018));tube(add(prev,[0,L*u,0]),v,.00023,.00012,c,3);let col=bloom?[.47,.30,.38]:[.61,.51,.34];tube(v,end,.0007,.0003,col,3);}}}

return m.finish();
}

export const metadata={
  "id": "tz-muhlenbergia-utilis",
  "scientific": "Muhlenbergia utilis",
  "common": "Aparejo Grass",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=MUUT",
  "morphology": "Rhizomatous fine grass, short slender culms, threadlike blades and tiny interrupted contracted panicles.",
  "notes": "Scaly creeping rhizomes documented by Kew GrassBase; recommend low upright fine-shoot fill, not a solid mat. Seedheads unawned. Palette 2 ft height exceeds GrassBase 20–40 cm culms; retain target pending coordinator review. Seasonal states illustrative; tiny reproductive organs are simplified. No nativity changes or imported images.",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Early flowering",
    "mature": "Flowering",
    "fall": "Fruit / seedheads",
    "dry": "Dry / winter"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Adds independent shoots, leaves and reproductive branch counts as development increases; local clump density distinct from landscape colony fill.",
  "growthProfile": {
    "scientific": "Muhlenbergia utilis",
    "habit": "Rhizomatous fine grass, short slender culms, threadlike blades and tiny interrupted contracted panicles.",
    "reference": {
      "height": [
        0.6561679790026247,
        1.3123359580052494
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 2,
      "spread": 2.5,
      "initialHeight": 0.35,
      "initialSpread": 0.35,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Kew GrassBase",
        "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:164921-2/general-information"
      ]
    ],
    "note": "Scaly creeping rhizomes documented by Kew GrassBase; recommend low upright fine-shoot fill, not a solid mat. Seedheads unawned. Palette 2 ft height exceeds GrassBase 20–40 cm culms; retain target pending coordinator review. Current palette targets retained; installation and timing are estimates, not measured rates. Unknown ranges null."
  },
  "triangleCounts": {
    "leafy": {
      "high": 7488,
      "medium": 5208,
      "low": 3312
    },
    "young": {
      "high": 12402,
      "medium": 8370,
      "low": 5106
    },
    "mature": {
      "high": 12402,
      "medium": 8370,
      "low": 5106
    },
    "fall": {
      "high": 12402,
      "medium": 8370,
      "low": 5106
    },
    "dry": {
      "high": 12402,
      "medium": 8370,
      "low": 5106
    }
  },
  "ready": true,
  "tests": "Repository mesh/development functions executed: 75 base, 150 developmental; strict profile true; 0 warnings; . Browser review pending."
};
