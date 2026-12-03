// Original MIT procedural mesh; no imported visual assets.
import {mesh} from "../mesh-toolkit.mjs";

export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const m=mesh(seed),{random:r,add,mul,sub,tri,tube,leaf,berry}=m;
const q=detail==='high'?3:detail==='medium'?2:1,a=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),n=(lo,hi)=>Math.round(lo+(hi-lo)*a),T=Math.PI*2;
const pol=(z,h,rad)=>[Math.cos(z)*rad,h,Math.sin(z)*rad],bloom=stage==='mature'||stage==='young',dry=stage==='dry',fall=stage==='fall',g=[.24,.43,.18],bark=[.33,.28,.22];
function blade(p,z,L,W,c,arch=.2,heart=false){let prev=null;let k=q+3;for(let i=0;i<=k;i++){let t=i/k,w=W*(heart?(i===0?0:Math.pow(1-t,.7)*Math.min(1,t*5)):Math.sin(Math.PI*t))*(i%2?.83:1),mid=add(p,pol(z,L*(arch*t+.12*Math.sin(Math.PI*t)),L*t)),l=add(mid,pol(z+Math.PI/2,-w*.15,w)),h=add(mid,pol(z-Math.PI/2,-w*.15,w));if(prev){tri(prev[0],prev[1],mid,c);tri(prev[0],mid,l,c);tri(prev[1],prev[2],h,mul(c,.88));tri(prev[1],h,mid,mul(c,.88));}prev=[l,mid,h];}}
function petals(p,R,count,col,disc,vertical=false,z0=0){berry(p,R*.18,disc,5);for(let i=0;i<count;i++){let z=i*T/count,coord=(x,y)=>vertical?pol(z0,y,x):[x,0,y],d=coord(Math.cos(z),Math.sin(z)),u=coord(-Math.sin(z),Math.cos(z)),b=add(p,mul(d,R*.15)),mid=add(p,mul(d,R*.65)),tip=add(p,mul(d,R)),w=R*.30,l=add(mid,mul(u,w)),h=add(mid,mul(u,-w));tri(b,l,mid,col);tri(b,mid,h,col);tri(l,tip,mid,col);tri(mid,tip,h,mul(col,.88));}}
for(let i=0;i<n(1,3);i++){let z=i*2.39996,root=pol(z,.008,.04*i*a);for(let j=0;j<n(4,7+q*3);j++){let k=j*2.39996+r()*.3,L=.045+r()*.045,p=add(root,pol(k,L*.9,L*.60));tube(root,p,.0015,.00075,g,4);blade(p,k,.035+r()*.035,.019+r()*.008,dry?[.43,.36,.21]:g,.28,true);}if(stage!=='leafy')for(let j=0;j<n(1,3+q);j++){let k=j*2.39996+r(),p=add(root,pol(k,.07+r()*.05,.025+r()*.025));tube(root,p,.0015,.0008,g,4);if(bloom){petals(p,.012,5,[.38,.24,.72],[.95,.92,.75],true,k);}else berry(p,.004,fall?[.35,.42,.24]:bark,5);}}
return m.finish();
}

export const metadata={
  "id": "tz-viola-missouriensis",
  "scientific": "Viola missouriensis",
  "common": "Missouri Violet",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=VIMI3",
  "morphology": "Stemless crowns with triangular, shallow-heart-based toothed leaves and solitary violet flowers near leaf height.",
  "notes": "Rhizomatous colonies documented by WFC; recommend low leafy patch fill, not solid polygons. Seasonal states illustrative. Petal, fruit, leaf vein and root details simplified; no county nativity change.",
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
    "scientific": "Viola missouriensis",
    "habit": "Stemless crowns with triangular, shallow-heart-based toothed leaves and solitary violet flowers near leaf height.",
    "reference": {
      "height": [
        0,
        0.5
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 0.75,
      "spread": 1.5,
      "initialHeight": 0.25,
      "initialSpread": 0.25,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=vimi3"
      ],
      [
        "Ohio University",
        "https://people.ohio.edu/ballardh/vgpena/taxa/violamissouriensis.htm"
      ]
    ],
    "note": "Existing palette design targets retained; stock and timing editable estimates. WFC Texas profile up to 6 in; Ohio University treatment includes taller plants. Rhizomatous colonies documented by WFC; recommend low leafy patch fill, not solid polygons."
  },
  "triangleCounts": {
    "leafy": {
      "high": 1344,
      "medium": 936,
      "low": 600
    },
    "young": {
      "high": 2028,
      "medium": 1506,
      "low": 1056
    },
    "mature": {
      "high": 2028,
      "medium": 1506,
      "low": 1056
    },
    "fall": {
      "high": 1668,
      "medium": 1206,
      "low": 816
    },
    "dry": {
      "high": 1668,
      "medium": 1206,
      "low": 816
    }
  },
  "ready": true,
  "tests": "Repository validators via connector evaluator: 75 base, 150 development; profile valid; warnings 0; visual review pending. "
};
