// Original MIT procedural geometry, Y-up meters.
import {mesh} from "../mesh-toolkit.mjs";
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const m=mesh(seed),{random:r,add,sub,mul,tri,tube,leaf,berry}=m,q=detail==='high'?3:detail==='medium'?2:1,a=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),n=(lo,hi)=>Math.round(lo+(hi-lo)*a),T=Math.PI*2;
 const pol=(z,y,rad)=>[Math.cos(z)*rad,y,Math.sin(z)*rad],dry=stage==='dry',fall=stage==='fall',bloom=stage==='young'||stage==='mature',shade=(c,f)=>c.map(v=>Math.min(1,v*f));
 function ribbon(p,z,L,angle,W,c,bend,k=q+3){let prev=null;for(let j=0;j<=k;j++){let t=j/k,mid=add(p,pol(z,L*(Math.sin(angle)*t-bend*t*t),L*Math.cos(angle)*t)),w=W*(.38+.62*Math.sin(Math.PI*t))*(1-t*.99),l=add(mid,pol(z+Math.PI/2,-w*.25,w)),h=add(mid,pol(z-Math.PI/2,-w*.25,w));if(prev){tri(prev[0],prev[1],mid,c);tri(prev[0],mid,l,c);tri(prev[1],prev[2],h,shade(c,.83));tri(prev[1],h,mid,shade(c,.83));}prev=[l,mid,h];}}

for(let i=0;i<n(2,5+q*2);i++){let z=i*2.39996+r()*.3,root=pol(z,0,.035+.16*Math.sqrt(r())*a),c=[.21,.44,.23];
 for(let j=0;j<n(3,5+q);j++){let k=z+j*2.4,H=.27+r()*.25,p=add(root,pol(k,H,.045+r()*.055));tube(root,p,.005,.0025,c,5);let L=.14+r()*.10,W=L*.31,prev=null;
 for(let f=0;f<=q+5;f++){let t=f/(q+5),w=W*(f===0?.12:Math.min(1,t*5)*Math.pow(1-t,.6)),mid=add(p,pol(k,L*.82*t,L*.63*t)),l=add(mid,pol(k+1.57,-w*.14,w)),h=add(mid,pol(k-1.57,-w*.14,w));if(prev){tri(prev[0],prev[1],mid,dry?[.47,.40,.25]:c);tri(prev[0],mid,l,dry?[.47,.40,.25]:c);tri(prev[1],prev[2],h,dry?[.48,.41,.26]:shade(c,.85));tri(prev[1],h,mid,dry?[.48,.41,.26]:shade(c,.85));}prev=[l,mid,h];}}
 if(stage!=='leafy'){let p=add(root,pol(z,.64+r()*.12,.025)),top=add(p,[0,.14+r()*.05,0]);tube(root,p,.005,.003,c,5);tube(p,top,.003,.0018,c,5);for(let f=0;f<n(12,18+q*5);f++){let t=(f+.5)/n(12,18+q*5),k=f*2.4,v=add(p,add(mul(sub(top,p),t),pol(k,0,.011*Math.sin(Math.PI*t)*.7+.004)));if(bloom){let col=[.34,.31,.76];for(let h=0;h<6;h++){let z2=h*T/6,mid=add(v,pol(z2,.001,.0045)),tip=add(v,pol(z2,.002,.008));tri(v,add(mid,pol(z2+1.57,0,.0018)),tip,col);tri(v,tip,add(mid,pol(z2-1.57,0,.0018)),col);}berry(add(v,[0,.003,0]),.0014,[.88,.79,.24],4);}else berry(v,.0035,fall?[.45,.39,.24]:[.52,.42,.28],4);}}}

return m.finish();
}

export const metadata={
  "id": "tz-pontederia-cordata",
  "scientific": "Pontederia cordata",
  "common": "Pickerelweed",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=POCO14",
  "morphology": "Emergent rhizomatous herb with upright heart-based glossy blades and dense blue-violet terminal spikes.",
  "notes": "Texas A&M AquaPlant documents rhizomes; recommend wetland-only upright shoot fill, restricted by planting depth and compatible pond margin. No water plane or off-footprint recruitment in asset. Seasonal states illustrative; tiny reproductive organs are simplified. No nativity changes or imported images.",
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
    "scientific": "Pontederia cordata",
    "habit": "Emergent rhizomatous herb with upright heart-based glossy blades and dense blue-violet terminal spikes.",
    "reference": {
      "height": [
        2,
        4
      ],
      "spread": [
        1.5,
        2
      ],
      "foliage": null
    },
    "design": {
      "height": 3,
      "spread": 2.5,
      "initialHeight": 0.35,
      "initialSpread": 0.35,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/pontederia-cordata/"
      ],
      [
        "Texas A&M AquaPlant",
        "https://aquaplant.tamu.edu/management-options/pickerelweed/"
      ]
    ],
    "note": "Texas A&M AquaPlant documents rhizomes; recommend wetland-only upright shoot fill, restricted by planting depth and compatible pond margin. No water plane or off-footprint recruitment in asset. Current palette targets retained; installation and timing are estimates, not measured rates. Unknown ranges null."
  },
  "triangleCounts": {
    "leafy": {
      "high": 3520,
      "medium": 2268,
      "low": 1344
    },
    "young": {
      "high": 11000,
      "medium": 7488,
      "low": 4704
    },
    "mature": {
      "high": 11000,
      "medium": 7488,
      "low": 4704
    },
    "fall": {
      "high": 6644,
      "medium": 4464,
      "low": 2772
    },
    "dry": {
      "high": 6644,
      "medium": 4464,
      "low": 2772
    }
  },
  "ready": true,
  "tests": "Repository mesh/development functions executed: 75 base, 150 developmental; strict profile true; 0 warnings; . Browser review pending."
};
