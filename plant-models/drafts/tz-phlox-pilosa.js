// Original MIT procedural geometry, Y-up meters.
import {mesh} from "../mesh-toolkit.mjs";
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const m=mesh(seed),{random:r,add,sub,mul,tri,tube,leaf,berry}=m,q=detail==='high'?3:detail==='medium'?2:1,a=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),n=(lo,hi)=>Math.round(lo+(hi-lo)*a),T=Math.PI*2,pol=(z,y,rad)=>[Math.cos(z)*rad,y,Math.sin(z)*rad],dry=stage==='dry',fall=stage==='fall',bloom=stage==='young'||stage==='mature',g=dry?[.43,.35,.21]:[.29,.46,.22],shade=(c,f)=>c.map(v=>Math.min(1,v*f));
function blade(p,z,L,W,c,teeth=false){let prev=null,k=q+3;for(let j=0;j<=k;j++){let t=j/k,mid=add(p,pol(z,L*(.28*t+.16*Math.sin(Math.PI*t)),L*t)),w=W*Math.sin(Math.PI*t)*(teeth&&j%2?.68:1),l=add(mid,pol(z+1.57,-w*.2,w)),h=add(mid,pol(z-1.57,-w*.2,w));if(prev){tri(prev[0],prev[1],mid,c);tri(prev[0],mid,l,c);tri(prev[1],prev[2],h,shade(c,.85));tri(prev[1],h,mid,shade(c,.85));}prev=[l,mid,h];}}
function corolla(p,R,count,col,disc,cup=.1,veins=false){berry(p,R*.13,disc,5);for(let j=0;j<count;j++){let z=j*T/count,b=add(p,pol(z,0,R*.08)),mid=add(p,pol(z,R*cup*.4,R*.60)),tip=add(p,pol(z,R*cup,R)),w=R*Math.min(.52,1.65/count),l=add(mid,pol(z+1.57,R*.025,w)),h=add(mid,pol(z-1.57,R*.025,w)),l2=add(tip,pol(z+1.57,0,w*.48)),h2=add(tip,pol(z-1.57,0,w*.48));tri(b,l,mid,col);tri(b,mid,h,col);tri(l,l2,mid,col);tri(l2,tip,mid,col);tri(mid,tip,h2,shade(col,.96));tri(mid,h2,h,shade(col,.96));if(veins&&q>1){for(let i=-1;i<=1;i++){let end=add(mid,pol(z+1.57,.0002,i*w*.6));tri(add(b,[0,.0003,0]),end,add(end,pol(z+1.57,0,.00018)),[.69,.32,.49]);}}}}

for(let i=0;i<n(2,5+q*3);i++){let z=i*2.4+r()*.3,root=pol(z,0,.025+.055*a*Math.sqrt(r())),H=.31+r()*.19,last=root,nodes=n(4,8);
for(let j=1;j<=nodes;j++){let t=j/nodes,p=add(root,pol(z,H*t,.065*t*t));tube(last,p,.0025*(1-.6*(j-1)/nodes),.0025*(1-.6*t),g,4);if(!dry&&j<nodes){for(let h=0;h<2;h++)blade(p,z+j*1.57+h*Math.PI,.055*(1-.5*t),.005,g);}last=p;}
if(stage!=='leafy')for(let j=0;j<n(4,8+q*3);j++){let k=j*2.39996,rad=.045*Math.sqrt(j/n(4,8+q*3)),p=add(last,pol(k,.045-.42*rad,rad)),v=add(p,[0,.012,0]);tube(last,p,.0012,.00065,g,3);tube(p,v,.0012,.0021,bloom?[.72,.39,.64]:g,4);if(bloom)corolla(v,.0105,5,[.83,.44+r()*.15,.74+r()*.12],[.60,.27,.56],.03);else berry(v,.0035,[.47,.36,.22],5);}}

return m.finish();
}

export const metadata={
  "id": "tz-phlox-pilosa",
  "scientific": "Phlox pilosa",
  "common": "Downy Phlox",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=PHPI",
  "morphology": "Upright clumping perennial, opposite narrow leaves and rounded clusters of five-lobed pink salverform flowers.",
  "notes": "NC State describes clumping/spreading and root-cutting propagation; exact natural clonal mechanism not confirmed here. No automatic colony overlay. Seasonal states illustrative; organ details simplified. No imported imagery or nativity changes.",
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
    "scientific": "Phlox pilosa",
    "habit": "Upright clumping perennial, opposite narrow leaves and rounded clusters of five-lobed pink salverform flowers.",
    "reference": {
      "height": [
        1,
        2
      ],
      "spread": [
        1,
        1.5
      ],
      "foliage": null
    },
    "design": {
      "height": 1.5,
      "spread": 1.5,
      "initialHeight": 0.3,
      "initialSpread": 0.3,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/phlox-pilosa/"
      ]
    ],
    "note": "NC State describes clumping/spreading and root-cutting propagation; exact natural clonal mechanism not confirmed here. No automatic colony overlay. Existing design targets retained; stock and timing are estimates, not measured growth rates."
  },
  "triangleCounts": {
    "leafy": {
      "high": 4816,
      "medium": 3168,
      "low": 1856
    },
    "young": {
      "high": 17668,
      "medium": 11484,
      "low": 6608
    },
    "mature": {
      "high": 17668,
      "medium": 11484,
      "low": 6608
    },
    "fall": {
      "high": 10528,
      "medium": 6864,
      "low": 3968
    },
    "dry": {
      "high": 6608,
      "medium": 4400,
      "low": 2624
    }
  },
  "ready": true,
  "tests": "Repository mesh/development functions executed: 75 base, 150 developmental; strict profile true; 0 warnings; . Browser review pending."
};
