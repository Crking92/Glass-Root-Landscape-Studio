// Original MIT procedural geometry, Y-up meters.
import {mesh} from "../mesh-toolkit.mjs";
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const m=mesh(seed),{random:r,add,sub,mul,tri,tube,leaf,berry}=m,q=detail==='high'?3:detail==='medium'?2:1,a=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),n=(lo,hi)=>Math.round(lo+(hi-lo)*a),T=Math.PI*2,pol=(z,y,rad)=>[Math.cos(z)*rad,y,Math.sin(z)*rad],dry=stage==='dry',fall=stage==='fall',bloom=stage==='young'||stage==='mature',g=dry?[.43,.35,.21]:[.29,.46,.22],shade=(c,f)=>c.map(v=>Math.min(1,v*f));
function blade(p,z,L,W,c,teeth=false){let prev=null,k=q+3;for(let j=0;j<=k;j++){let t=j/k,mid=add(p,pol(z,L*(.28*t+.16*Math.sin(Math.PI*t)),L*t)),w=W*Math.sin(Math.PI*t)*(teeth&&j%2?.68:1),l=add(mid,pol(z+1.57,-w*.2,w)),h=add(mid,pol(z-1.57,-w*.2,w));if(prev){tri(prev[0],prev[1],mid,c);tri(prev[0],mid,l,c);tri(prev[1],prev[2],h,shade(c,.85));tri(prev[1],h,mid,shade(c,.85));}prev=[l,mid,h];}}
function corolla(p,R,count,col,disc,cup=.1,veins=false){berry(p,R*.13,disc,5);for(let j=0;j<count;j++){let z=j*T/count,b=add(p,pol(z,0,R*.08)),mid=add(p,pol(z,R*cup*.4,R*.60)),tip=add(p,pol(z,R*cup,R)),w=R*Math.min(.52,1.65/count),l=add(mid,pol(z+1.57,R*.025,w)),h=add(mid,pol(z-1.57,R*.025,w)),l2=add(tip,pol(z+1.57,0,w*.48)),h2=add(tip,pol(z-1.57,0,w*.48));tri(b,l,mid,col);tri(b,mid,h,col);tri(l,l2,mid,col);tri(l2,tip,mid,col);tri(mid,tip,h2,shade(col,.96));tri(mid,h2,h,shade(col,.96));if(veins&&q>1){for(let i=-1;i<=1;i++){let end=add(mid,pol(z+1.57,.0002,i*w*.6));tri(add(b,[0,.0003,0]),end,add(end,pol(z+1.57,0,.00018)),[.69,.32,.49]);}}}}

for(let i=0;i<n(3,7+q*4);i++){let z=i*2.39996+r()*.3,root=pol(z,0,.02+.17*a*Math.sqrt(r())),H=.21+r()*.16,prev=root,nodes=n(4,8);
for(let j=1;j<=nodes;j++){let t=j/nodes,p=add(root,pol(z,H*t,.09*t*t));tube(prev,p,.0028*(1-.6*(j-1)/nodes),.0028*(1-.6*t),g,4);if(!dry)blade(p,z+j*2.39996,.065*(1-.5*t),.012*(1-.3*t),g,true);
if(stage!=='leafy'&&j>=nodes-2&&j%2===0){let k=z+j*1.8,v=add(p,pol(k,.028,.032));tube(p,v,.0018,.0009,g,4);if(bloom){let col=[.97,.63+r()*.15,.76+r()*.13];corolla(v,.027,4,col,[.94,.83,.36],.22,true);for(let h=0;h<8;h++){let x=add(v,pol(h*T/8,.011,.006));tube(v,x,.00065,.00035,[.95,.87,.64],3);tube(x,add(x,[0,.004,0]),.00095,.0008,[.90,.72,.17],3);}let x=add(v,[0,.016,0]);tube(v,x,.0008,.0005,[.90,.91,.74],3);for(let h=0;h<4;h++)tube(x,add(x,pol(h*T/4,.001,.004)),.00065,.0005,[.95,.92,.75],3);}else tube(v,add(v,[0,.016,0]),.0035,.0016,fall?[.49,.42,.22]:[.48,.35,.22],6);}prev=p;}}

return m.finish();
}

export const metadata={
  "id": "tz-oenothera-speciosa",
  "scientific": "Oenothera speciosa",
  "common": "Pink Evening Primrose",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=OESP2",
  "morphology": "Low spreading perennial, leafy ascending shoots, broad four-petaled pink cups, eight stamens and four-part stigma.",
  "notes": "Rhizomes and seed recruitment documented by Tennessee Extension; recommend low upright flowering patch layer, not flat polygon. Reference from NC State. Seasonal states illustrative; organ details simplified. No imported imagery or nativity changes.",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Early flowering",
    "mature": "Flowering",
    "fall": "Fruit / seedheads",
    "dry": "Dry / dormant"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Development increases stem number, leaf nodes and flowering laterals independently of scale. No off-footprint recruitment.",
  "growthProfile": {
    "scientific": "Oenothera speciosa",
    "habit": "Low spreading perennial, leafy ascending shoots, broad four-petaled pink cups, eight stamens and four-part stigma.",
    "reference": {
      "height": [
        1,
        2
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 1.5,
      "spread": 2.5,
      "initialHeight": 0.3,
      "initialSpread": 0.3,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/oenothera-speciosa/common-name/white-evening-primrose/"
      ],
      [
        "Tennessee Extension",
        "https://tnyards.utk.edu/oenothera-speciosa/"
      ],
      [
        "UT Austin PRC",
        "https://w3.biosci.utexas.edu/prc/K12/pages/Oenothera%20speciosa.html"
      ]
    ],
    "note": "Rhizomes and seed recruitment documented by Tennessee Extension; recommend low upright flowering patch layer, not flat polygon. Reference from NC State. Existing design targets retained; stock and timing are estimates, not measured growth rates."
  },
  "triangleCounts": {
    "leafy": {
      "high": 4256,
      "medium": 2880,
      "low": 1760
    },
    "young": {
      "high": 11096,
      "medium": 8280,
      "low": 5456
    },
    "mature": {
      "high": 11096,
      "medium": 8280,
      "low": 5456
    },
    "fall": {
      "high": 5016,
      "medium": 3480,
      "low": 2200
    },
    "dry": {
      "high": 1976,
      "medium": 1560,
      "low": 1144
    }
  },
  "ready": true,
  "tests": "Repository mesh/development functions executed: 75 base, 150 developmental; strict profile true; 0 warnings; . Browser review pending."
};
