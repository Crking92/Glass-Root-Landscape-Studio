// Original MIT procedural geometry; Y-up meters.
import {mesh} from "../mesh-toolkit.mjs";
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const m=mesh(seed),{random:r,add,sub,mul,tri,tube,berry}=m,q=detail==='high'?3:detail==='medium'?2:1,a=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),n=(lo,hi)=>Math.round(lo+(hi-lo)*a),T=Math.PI*2,pol=(z,y,R)=>[Math.cos(z)*R,y,Math.sin(z)*R],dry=stage==='dry',fall=stage==='fall',bloom=stage==='young'||stage==='mature';

const g=[.30,.46,.22],stem=dry?[.51,.40,.27]:[.43,.46,.26];
function blade(p,z,L,W){let prev=null,k=q+5;for(let j=0;j<=k;j++){let t=j/k,mid=add(p,pol(z,L*(.25*t+.11*Math.sin(Math.PI*t)),L*t)),w=W*Math.sin(Math.PI*t)*(j%2?.68:1),l=add(mid,pol(z+1.57,-w*.18,w)),h=add(mid,pol(z-1.57,-w*.18,w));if(prev){tri(prev[0],prev[1],mid,g);tri(prev[0],mid,l,g);tri(prev[1],prev[2],h,mul(g,.88));tri(prev[1],h,mid,mul(g,.88));}prev=[l,mid,h];}}
function head(p){let green=[.36,.45,.18];berry(p,.0075,green,q+4);
for(let row=0;row<q+3;row++){let h=-.005+row*.0023;for(let j=0;j<5+q*3;j++){let z=j*T/(5+q*3)+row*.46,b=add(p,pol(z,h,.006)),tip=add(p,pol(z,h+.005,.0085)),l=add(b,pol(z+1.57,0,.0011)),v=add(b,pol(z-1.57,0,.0011));tri(l,tip,v,green);}}
let top=add(p,[0,.007,0]);if(bloom){berry(top,.007,[.88,.61,.08],q+5);for(let j=0;j<12+q*4;j++){let z=j*T/(12+q*4),b=add(top,pol(z,0,.006)),mid=add(top,pol(z,.001,.014)),tip=add(top,pol(z,-.001,.021)),l=add(mid,pol(z+1.57,0,.0018)),h=add(mid,pol(z-1.57,0,.0018));tri(b,l,tip,[.98,.77,.08]);tri(b,tip,h,[.96,.71,.05]);}}else if(fall||dry){berry(top,.006,[.51,.39,.22],5);for(let j=0;j<q+4;j++){let z=j*2.4,v=add(top,pol(z,.001,.004));for(let side of [-1,1])tube(v,add(v,pol(z+side*.2,.006,.002)),.00022,.00014,[.75,.69,.50],3);}}}
for(let i=0;i<n(1,4+q);i++){let z=i*2.39996+r()*.3,root=pol(z,0,.025*a),H=.66+r()*.52,last=root,nodes=n(5,11);
for(let j=1;j<=nodes;j++){let t=j/nodes,p=add(root,pol(z,H*t,.12*t*t));tube(last,p,.004*(1-.65*(j-1)/nodes),.004*(1-.65*t),stem,4);if(!dry&&j<nodes)blade(p,z+j*2.4,.07*(1-.45*t),.009*(1-.4*t));if(j>nodes*.50&&j<nodes){let k=z+j*2.4,b=add(p,pol(k,.10+r()*.08,.07+r()*.055));tube(p,b,.002,.0008,stem,4);if(!dry)blade(add(p,mul(sub(b,p),.4)),k+1,.045,.006);if(stage!=='leafy')head(b);}last=p;}if(stage!=='leafy')head(last);}

return m.finish();
}

export const metadata={
  "id": "tz-grindelia-lanceolata",
  "scientific": "Grindelia lanceolata",
  "common": "Narrowleaf Gumweed",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=GRLA3",
  "morphology": "Upright short-lived herb with toothed narrow leaves, terminal yellow daisies and resinous layered green involucres.",
  "notes": "FNA via World Flora Online gives 30–150 cm height, 12–36 rays, usually toothed leaves, bracts mostly appressed to weakly spreading. Missouri Botanical Garden indexed description supports biennial/short-lived perennial; full page and WFC link inaccessible. No confirmed clonal mechanism; do not imply long-term individual survival. Original procedural approximation; leaf and reproductive details simplified; seasonal states illustrative. No imported imagery or nativity changes.",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Early flowering",
    "mature": "Flowering",
    "fall": "Fruit / seedheads",
    "dry": "Dry / dormant"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Adds branching shoots, alternate leaf nodes and flower-bearing terminal laterals; biennial or short-lived life cycle not simulated as indefinite survival.",
  "growthProfile": {
    "scientific": "Grindelia lanceolata",
    "habit": "Upright short-lived herb with toothed narrow leaves, terminal yellow daisies and resinous layered green involucres.",
    "reference": {
      "height": [
        0.984251968503937,
        4.921259842519685
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 5,
      "spread": 3,
      "initialHeight": 0.3,
      "initialSpread": 0.3,
      "heightYears": 1,
      "spreadYears": 1.5
    },
    "sources": [
      [
        "Flora of North America via World Flora Online",
        "https://worldfloraonline.org/taxon/wfo-0000001689"
      ],
      [
        "MissouriPlants",
        "https://missouriplants.com/Grindelia_lanceolata_page.html"
      ]
    ],
    "note": "FNA via World Flora Online gives 30–150 cm height, 12–36 rays, usually toothed leaves, bracts mostly appressed to weakly spreading. Missouri Botanical Garden indexed description supports biennial/short-lived perennial; full page and WFC link inaccessible. No confirmed clonal mechanism; do not imply long-term individual survival. Existing palette targets preserved; installation stock and timing are editable design estimates, not measured growth rates."
  },
  "triangleCounts": {
    "leafy": {
      "high": 3836,
      "medium": 2928,
      "low": 2140
    },
    "young": {
      "high": 10640,
      "medium": 7284,
      "low": 4720
    },
    "mature": {
      "high": 10640,
      "medium": 7284,
      "low": 4720
    },
    "fall": {
      "high": 11900,
      "medium": 8292,
      "low": 5500
    },
    "dry": {
      "high": 8960,
      "medium": 6132,
      "low": 4000
    }
  },
  "ready": true,
  "tests": "Repository mesh/development functions executed: 75 base, 150 developmental; strict profile true; 0 warnings; . Browser review pending."
};
