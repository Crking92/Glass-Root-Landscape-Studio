// Original MIT procedural mesh; no imported visual assets.
import {mesh} from "../mesh-toolkit.mjs";

export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const m=mesh(seed),{random:r,add,mul,sub,tri,tube,leaf,berry}=m;
const q=detail==='high'?3:detail==='medium'?2:1,a=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),n=(lo,hi)=>Math.round(lo+(hi-lo)*a),T=Math.PI*2;
const pol=(z,h,rad)=>[Math.cos(z)*rad,h,Math.sin(z)*rad],bloom=stage==='mature'||stage==='young',dry=stage==='dry',fall=stage==='fall',g=[.24,.43,.18],bark=[.33,.28,.22];
function blade(p,z,L,W,c,arch=.2,heart=false){let prev=null;let k=q+3;for(let i=0;i<=k;i++){let t=i/k,w=W*(heart?(i===0?0:Math.pow(1-t,.7)*Math.min(1,t*5)):Math.sin(Math.PI*t))*(i%2?.83:1),mid=add(p,pol(z,L*(arch*t+.12*Math.sin(Math.PI*t)),L*t)),l=add(mid,pol(z+Math.PI/2,-w*.15,w)),h=add(mid,pol(z-Math.PI/2,-w*.15,w));if(prev){tri(prev[0],prev[1],mid,c);tri(prev[0],mid,l,c);tri(prev[1],prev[2],h,mul(c,.88));tri(prev[1],h,mid,mul(c,.88));}prev=[l,mid,h];}}
function petals(p,R,count,col,disc,vertical=false,z0=0){berry(p,R*.18,disc,5);for(let i=0;i<count;i++){let z=i*T/count,coord=(x,y)=>vertical?pol(z0,y,x):[x,0,y],d=coord(Math.cos(z),Math.sin(z)),u=coord(-Math.sin(z),Math.cos(z)),b=add(p,mul(d,R*.15)),mid=add(p,mul(d,R*.65)),tip=add(p,mul(d,R)),w=R*.30,l=add(mid,mul(u,w)),h=add(mid,mul(u,-w));tri(b,l,mid,col);tri(b,mid,h,col);tri(l,tip,mid,col);tri(mid,tip,h,mul(col,.88));}}
for(let i=0;i<n(2,5+q*2);i++){let z=i*2.39996+r()*.3,H=.85+r()*.45,root=pol(z,0,.035*a),last=root;const nodes=n(5,11);for(let j=1;j<=nodes;j++){let t=j/nodes,p=add(root,pol(z,H*t,.11*t*t));tube(last,p,.005*(1-.65*(j-1)/nodes),.005*(1-.65*t),dry?bark:g,5);if(!dry)blade(p,z+j*2.39996,.15*(1-.65*t),.023*(1-.5*t),g,.18);last=p;}for(let j=0;j<n(3,5+q);j++){let k=z+j*2.39996,b=add(last,pol(k,.025+r()*.035,.07+r()*.07));tube(last,b,.0017,.0007,g,4);for(let f=0;f<n(2,2+q);f++){let v=add(b,pol(f*2.4,.025+r()*.015,.026));tube(b,v,.0008,.0004,g,3);if(stage==='leafy')continue;berry(v,.004,[.35,.30,.22],5);for(let h=0;h<q+4;h++){let z2=h*T/(q+4),x=add(v,pol(z2,-.002,.004)),y=add(v,pol(z2,-.006,.007));tri(x,y,add(x,pol(z2+1.5,0,.0015)),[.32,.30,.23]);}if(bloom)for(let h=0;h<q+3;h++){let x=add(v,pol(h*2.4,.004,.004)),y=add(x,[0,.008,0]);tube(x,y,.0009,.0006,[.56,.19,.61],3);petals(y,.0026,5,[.69,.28,.76],[.73,.39,.77]);}else for(let h=0;h<q+4;h++){tube(v,add(v,pol(h*2.4,.011,.006)),.0004,.0002,[.69,.56,.39],3);}}}}
return m.finish();
}

export const metadata={
  "id": "tz-vernonia-baldwinii",
  "scientific": "Vernonia baldwinii",
  "common": "Western Ironweed",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=VEBA",
  "morphology": "Stout leafy upright shoots, alternate narrow toothed blades and flat-topped purple disk heads with reflexed bracts.",
  "notes": "Spreading roots documented by WFC; aboveground clonal recruitment unconfirmed; no overlay. Seasonal states illustrative. Petal, fruit, leaf vein and root details simplified; no county nativity change.",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Early flowering",
    "mature": "Flowering",
    "fall": "Fruit / seedheads",
    "dry": "Dry / dormant"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Adds crowns or shoots, leaf count and reproductive branches, not just scaling. No off-footprint recruitment.",
  "growthProfile": {
    "scientific": "Vernonia baldwinii",
    "habit": "Stout leafy upright shoots, alternate narrow toothed blades and flat-topped purple disk heads with reflexed bracts.",
    "reference": {
      "height": [
        2,
        5
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 4,
      "spread": 2.5,
      "initialHeight": 0.25,
      "initialSpread": 0.25,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Missouri Department of Conservation",
        "https://mdc.mo.gov/discover-nature/field-guide/western-ironweed-baldwins-ironweed"
      ],
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=veba"
      ]
    ],
    "note": "Existing palette design targets retained; stock and timing editable estimates. Spreading roots documented by WFC; aboveground clonal recruitment unconfirmed; no overlay."
  },
  "triangleCounts": {
    "leafy": {
      "high": 6974,
      "medium": 4590,
      "low": 2786
    },
    "young": {
      "high": 109494,
      "medium": 53982,
      "low": 22820
    },
    "mature": {
      "high": 109494,
      "medium": 53982,
      "low": 22820
    },
    "fall": {
      "high": 32934,
      "medium": 17694,
      "low": 8456
    },
    "dry": {
      "high": 30514,
      "medium": 16110,
      "low": 7532
    }
  },
  "ready": true,
  "tests": "Repository validators via connector evaluator: 75 base, 150 development; profile valid; warnings 0; visual review pending. "
};
