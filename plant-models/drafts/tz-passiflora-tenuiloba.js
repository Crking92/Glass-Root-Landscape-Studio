// Original MIT procedural geometry, Y-up meters.
import {mesh} from "../mesh-toolkit.mjs";
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const m=mesh(seed),{random:r,add,sub,mul,tri,tube,leaf,berry}=m,q=detail==='high'?3:detail==='medium'?2:1,a=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),n=(lo,hi)=>Math.round(lo+(hi-lo)*a),T=Math.PI*2,pol=(z,y,rad)=>[Math.cos(z)*rad,y,Math.sin(z)*rad],dry=stage==='dry',fall=stage==='fall',bloom=stage==='young'||stage==='mature',g=dry?[.43,.35,.21]:[.29,.46,.22],shade=(c,f)=>c.map(v=>Math.min(1,v*f));
function blade(p,z,L,W,c,teeth=false){let prev=null,k=q+3;for(let j=0;j<=k;j++){let t=j/k,mid=add(p,pol(z,L*(.28*t+.16*Math.sin(Math.PI*t)),L*t)),w=W*Math.sin(Math.PI*t)*(teeth&&j%2?.68:1),l=add(mid,pol(z+1.57,-w*.2,w)),h=add(mid,pol(z-1.57,-w*.2,w));if(prev){tri(prev[0],prev[1],mid,c);tri(prev[0],mid,l,c);tri(prev[1],prev[2],h,shade(c,.85));tri(prev[1],h,mid,shade(c,.85));}prev=[l,mid,h];}}
function corolla(p,R,count,col,disc,cup=.1,veins=false){berry(p,R*.13,disc,5);for(let j=0;j<count;j++){let z=j*T/count,b=add(p,pol(z,0,R*.08)),mid=add(p,pol(z,R*cup*.4,R*.60)),tip=add(p,pol(z,R*cup,R)),w=R*Math.min(.52,1.65/count),l=add(mid,pol(z+1.57,R*.025,w)),h=add(mid,pol(z-1.57,R*.025,w)),l2=add(tip,pol(z+1.57,0,w*.48)),h2=add(tip,pol(z-1.57,0,w*.48));tri(b,l,mid,col);tri(b,mid,h,col);tri(l,l2,mid,col);tri(l2,tip,mid,col);tri(mid,tip,h2,shade(col,.96));tri(mid,h2,h,shade(col,.96));if(veins&&q>1){for(let i=-1;i<=1;i++){let end=add(mid,pol(z+1.57,.0002,i*w*.6));tri(add(b,[0,.0003,0]),end,add(end,pol(z+1.57,0,.00018)),[.69,.32,.49]);}}}}

for(let i=0;i<n(1,3+q);i++){let z=i*2.39996+r()*.2,H=.45+r()*.60,prev=pol(z,0,.025*a),nodes=n(5,12);
for(let j=1;j<=nodes;j++){let t=j/nodes,k=z+t*2.8,p=pol(k,H*t,.09+.23*t),c=dry?[.48,.37,.23]:g;tube(prev,p,.0028*(1-.64*(j-1)/nodes),.0028*(1-.64*t),c,4);
if(!dry){let v=add(p,pol(k,.015,.032));tube(p,v,.0013,.0007,g,3);blade(v,k+1.43,.052+r()*.015,.008,g);blade(v,k-1.43,.052+r()*.015,.008,g);blade(v,k,.014+r()*.013,.006,g);if(j%4===0){blade(v,k+2.1,.028,.006,g);blade(v,k-2.1,.028,.006,g);}
let u=p;for(let f=1;f<=5+q;f++){let s=f/(5+q),e=add(p,pol(k+s*T,.012+s*.022,.010+s*.006));tube(u,e,.00055,.00042,g,3);u=e;}}
if(stage!=='leafy'&&j%3===0){let v=add(p,pol(k,.018,.039));tube(p,v,.0011,.00065,c,4);if(bloom){corolla(v,.010,5,[.68,.75,.40],[.71,.69,.30],.03);for(let h=0;h<8+q*2;h++){let e=add(v,pol(h*T/(8+q*2),.002,.005));tube(v,e,.0005,.00025,[.84,.80,.50],3);}tube(v,add(v,[0,.006,0]),.0012,.0008,[.62,.72,.31],4);for(let h=0;h<5;h++)berry(add(v,pol(h*T/5,.006,.0025)),.0014,[.82,.74,.36],4);}else berry(v,.008,fall?[.17,.13,.22]:[.38,.31,.25],6);}prev=p;}}

return m.finish();
}

export const metadata={
  "id": "tz-passiflora-tenuiloba",
  "scientific": "Passiflora tenuiloba",
  "common": "Slenderlobe Passionflower",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=PATE9",
  "morphology": "Low tendril climber with birdwing-shaped deeply divided leaves, small green petal-less flowers and dark berries.",
  "notes": "NPSOT reports stems trailing or low climbing about 4 ft; reference is stem length, not unsupported vertical height. FNA documents variable leaf lobing. Model a low supported vine, no trellis geometry; no confirmed clonal colony mechanism. Seasonal states illustrative; organ details simplified. No imported imagery or nativity changes.",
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
    "scientific": "Passiflora tenuiloba",
    "habit": "Low tendril climber with birdwing-shaped deeply divided leaves, small green petal-less flowers and dark berries.",
    "reference": {
      "height": [
        0,
        4
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 4,
      "spread": 3,
      "initialHeight": 0.3,
      "initialSpread": 0.3,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Native Plant Society of Texas",
        "https://www.npsot.org/posts/native-plant/passiflora-tenuiloba/"
      ],
      [
        "Flora of North America",
        "https://efloras.org/florataxon.aspx?flora_id=1&taxon_id=250100983"
      ],
      [
        "Taxonomic revision of Passiflora",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC4233625/"
      ]
    ],
    "note": "NPSOT reports stems trailing or low climbing about 4 ft; reference is stem length, not unsupported vertical height. FNA documents variable leaf lobing. Model a low supported vine, no trellis geometry; no confirmed clonal colony mechanism. Existing design targets retained; stock and timing are estimates, not measured growth rates."
  },
  "triangleCounts": {
    "leafy": {
      "high": 9504,
      "medium": 6720,
      "low": 4416
    },
    "young": {
      "high": 13824,
      "medium": 10080,
      "low": 6912
    },
    "mature": {
      "high": 13824,
      "medium": 10080,
      "low": 6912
    },
    "fall": {
      "high": 9984,
      "medium": 7120,
      "low": 4736
    },
    "dry": {
      "high": 1056,
      "medium": 880,
      "low": 704
    }
  },
  "ready": true,
  "tests": "Repository mesh/development functions executed: 75 base, 150 developmental; strict profile true; 0 warnings; . Browser review pending."
};
