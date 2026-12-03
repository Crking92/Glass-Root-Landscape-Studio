// Original MIT procedural geometry, Y-up meters.
import {mesh} from "../mesh-toolkit.mjs";
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const m=mesh(seed),{random:r,add,sub,mul,tri,tube,leaf,berry}=m,q=detail==='high'?3:detail==='medium'?2:1,a=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),n=(lo,hi)=>Math.round(lo+(hi-lo)*a),T=Math.PI*2,pol=(z,y,rad)=>[Math.cos(z)*rad,y,Math.sin(z)*rad],dry=stage==='dry',fall=stage==='fall',bloom=stage==='young'||stage==='mature',g=dry?[.43,.35,.21]:[.29,.46,.22],shade=(c,f)=>c.map(v=>Math.min(1,v*f));
function blade(p,z,L,W,c,teeth=false){let prev=null,k=q+3;for(let j=0;j<=k;j++){let t=j/k,mid=add(p,pol(z,L*(.28*t+.16*Math.sin(Math.PI*t)),L*t)),w=W*Math.sin(Math.PI*t)*(teeth&&j%2?.68:1),l=add(mid,pol(z+1.57,-w*.2,w)),h=add(mid,pol(z-1.57,-w*.2,w));if(prev){tri(prev[0],prev[1],mid,c);tri(prev[0],mid,l,c);tri(prev[1],prev[2],h,shade(c,.85));tri(prev[1],h,mid,shade(c,.85));}prev=[l,mid,h];}}
function corolla(p,R,count,col,disc,cup=.1,veins=false){berry(p,R*.13,disc,5);for(let j=0;j<count;j++){let z=j*T/count,b=add(p,pol(z,0,R*.08)),mid=add(p,pol(z,R*cup*.4,R*.60)),tip=add(p,pol(z,R*cup,R)),w=R*Math.min(.52,1.65/count),l=add(mid,pol(z+1.57,R*.025,w)),h=add(mid,pol(z-1.57,R*.025,w)),l2=add(tip,pol(z+1.57,0,w*.48)),h2=add(tip,pol(z-1.57,0,w*.48));tri(b,l,mid,col);tri(b,mid,h,col);tri(l,l2,mid,col);tri(l2,tip,mid,col);tri(mid,tip,h2,shade(col,.96));tri(mid,h2,h,shade(col,.96));if(veins&&q>1){for(let i=-1;i<=1;i++){let end=add(mid,pol(z+1.57,.0002,i*w*.6));tri(add(b,[0,.0003,0]),end,add(end,pol(z+1.57,0,.00018)),[.69,.32,.49]);}}}}

for(let i=0;i<n(3,7+q*2);i++){let z=i*2.39996+r()*.3,root=pol(z,0,.025*a),H=.16+r()*.19,R=.13+r()*.07,last=root,nodes=n(4,7);
for(let j=1;j<=nodes;j++){let t=j/nodes,p=add(root,pol(z,H*t,R*t));tube(last,p,.004*(1-.76*(j-1)/nodes),.004*(1-.76*t),j<3?[.43,.34,.22]:g,4);if(!dry)blade(p,z+j*2.4,.026+r()*.015,.014,g,true);
if(j>=3&&j<nodes){let k=z+j*2.4,b=add(p,pol(k,.035+r()*.03,.05));tube(p,b,.0018,.00065,g,4);if(!dry){blade(b,k+1,.032,.016,g,true);blade(add(p,mul(sub(b,p),.45)),k-1,.028,.014,g,true);}if(stage!=='leafy'){if(bloom)corolla(b,.007,3+Math.floor(r()*3),[.96,.76,.09],[.81,.53,.07],.03);else berry(b,.003,[.52,.42,.24],5);}}last=p;}if(bloom)corolla(last,.007,4,[.96,.75,.09],[.81,.53,.07]);}

return m.finish();
}

export const metadata={
  "id": "tz-perityle-lindheimeri",
  "scientific": "Perityle lindheimeri",
  "common": "Rocky Daisy",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=PELI3",
  "morphology": "Low rocky subshrub with spreading woody shoots, rounded toothed leaves and tiny yellow heads with 3–5 rays.",
  "notes": "FNA gives typical 18–45 cm, extremes 10–60 cm; existing 2 ft target near upper extreme. No documented creeping colony mechanism found. FNA indexed text available, full page not retrievable in current web session. Seasonal states illustrative; organ details simplified. No imported imagery or nativity changes.",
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
    "scientific": "Perityle lindheimeri",
    "habit": "Low rocky subshrub with spreading woody shoots, rounded toothed leaves and tiny yellow heads with 3–5 rays.",
    "reference": {
      "height": [
        0.5905511811023622,
        1.4763779527559056
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 2,
      "spread": 2,
      "initialHeight": 0.3,
      "initialSpread": 0.3,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Flora of North America",
        "https://efloras.org/florataxon.aspx?flora_id=1&taxon_id=250067327"
      ]
    ],
    "note": "FNA gives typical 18–45 cm, extremes 10–60 cm; existing 2 ft target near upper extreme. No documented creeping colony mechanism found. FNA indexed text available, full page not retrievable in current web session. Existing design targets retained; stock and timing are estimates, not measured growth rates."
  },
  "triangleCounts": {
    "leafy": {
      "high": 5044,
      "medium": 3608,
      "low": 2412
    },
    "young": {
      "high": 7308,
      "medium": 5514,
      "low": 3972
    },
    "mature": {
      "high": 7308,
      "medium": 5514,
      "low": 3972
    },
    "fall": {
      "high": 5564,
      "medium": 4048,
      "low": 2772
    },
    "dry": {
      "high": 1664,
      "medium": 1408,
      "low": 1152
    }
  },
  "ready": true,
  "tests": "Repository mesh/development functions executed: 75 base, 150 developmental; strict profile true; 0 warnings; . Browser review pending."
};
