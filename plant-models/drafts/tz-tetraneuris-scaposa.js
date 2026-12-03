// Original MIT procedural mesh; no imported visual assets.
import {mesh} from "../mesh-toolkit.mjs";

export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const m=mesh(seed),{random:r,add,mul,unit,tri,tube,leaf,berry}=m;
 const q=detail==='high'?3:detail==='medium'?2:1,a=Math.max(0,Math.min(1,Number.isFinite(development)?development:1));
 const n=(lo,hi)=>Math.round(lo+(hi-lo)*a), T=Math.PI*2, radial=(z,y=0)=>[Math.cos(z),y,Math.sin(z)];
 const bloom=stage==='young'||stage==='mature',dry=stage==='dry',fruit=stage==='fall',green=[.27,.43,.19],stem=dry?[.43,.32,.20]:[.33,.43,.19];
 const tint=(c,k)=>c.map(v=>Math.min(1,v*k));
 function blade(p,z,L,W,c,arch=.12,teeth=false){let prev=null;const k=q+3;
  for(let i=0;i<=k;i++){let t=i/k,d=radial(z),u=radial(z+Math.PI/2),w=W*Math.sin(Math.PI*t)*(teeth&&i%2?.72:1),mid=add(p,add(mul(d,L*t),[0,L*(arch*t+.18*Math.sin(Math.PI*t)),0])),l=add(mid,mul(u,w)),h=add(mid,mul(u,-w));l[1]-=w*.25;h[1]-=w*.25;if(prev){tri(prev[0],prev[1],mid,c);tri(prev[0],mid,l,c);tri(prev[1],prev[2],h,tint(c,.9));tri(prev[1],h,mid,tint(c,.9));}prev=[l,mid,h];}
 }
 function flower(p,R,petals,col,disc,tilt=0,veins=false){const center=add(p,[0,R*.12,0]);berry(center,R*.23,disc,q+4);for(let i=0;i<petals;i++){let z=T*i/petals,dir=radial(z),side=radial(z+Math.PI/2),b=add(p,mul(dir,R*.20)),mid=add(p,add(mul(dir,R*.68),[0,R*.1+tilt*R*Math.cos(z),0])),tip=add(p,add(mul(dir,R),[0,tilt*R*Math.cos(z),0])),w=R*Math.min(.40,1.5/petals),l=add(mid,mul(side,w)),h=add(mid,mul(side,-w));tri(b,l,mid,col);tri(b,mid,h,col);tri(l,tip,mid,tint(col,.92));tri(mid,tip,h,col);if(veins&&q>1)for(let j=0;j<4;j++){const f=(j-1.5)*w*.22;tri(add(b,[0,.0003,0]),add(mid,add(mul(side,f),[0,.0004,0])),add(mid,add(mul(side,f+w*.035),[0,.0004,0])),[.44,.26,.16]);}}}
 function spent(p,R){berry(p,R*.32,[.46,.35,.20],q+4);for(let i=0;i<q+3;i++){let z=i*T/(q+3);tube(p,add(p,mul(radial(z,.8),R*.64)),R*.025,R*.009,[.72,.66,.49],3);}}
 const head=(p,R,petals,c,disc,tilt=0,veins=false)=>{if(bloom)flower(p,R,petals,c,disc,tilt,veins);else if(fruit||dry)spent(p,R);};
 const pol=(z,h,rad)=>[Math.cos(z)*rad,h,Math.sin(z)*rad];
 const sz=stage==='young'?.85:1;
const c=dry?[.49,.49,.30]:[.43,.53,.39];for(let i=0;i<n(12,28+q*12);i++){let z=i*2.39996+r()*.3;blade(pol(z,.009,.017*a),z,.08+r()*.08,.004+r()*.0015,c,.35+r()*.45);}if(stage!=='leafy')for(let i=0;i<n(2,4+q*3);i++){let z=i*2.4+r()*.3,p=pol(z,.006,.025*a),v=pol(z,(.18+r()*.16)*sz,.05+r()*.075);tube(p,v,.0016,.0009,stem,5);head(v,.021,12,[.99,.78,.08],[.91,.64,.07],.09,true);}
return m.finish();
}

export const metadata={
  "id": "tz-tetraneuris-scaposa",
  "scientific": "Tetraneuris scaposa",
  "common": "Four-nerve Daisy",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=TESC2",
  "morphology": "Dense silvery narrow basal leaves, woody crown and solitary yellow heads on leafless stalks.",
  "notes": "Crown clumping, seed propagation; no verified creeping colony mechanism. Seasonal stages are illustrative, not calendar phenology. Geometry approximates floral and leaf microstructure; no imported imagery. Existing nativity retained; county maps not re-audited.",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Early flowering",
    "mature": "Flowering",
    "fall": "Seedheads",
    "dry": "Dry / dormant"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Development independently adds basal leaves or shoots, stem nodes, flowering laterals and heads according to species habit. No off-footprint recruitment.",
  "growthProfile": {
    "scientific": "Tetraneuris scaposa",
    "habit": "Dense silvery narrow basal leaves, woody crown and solitary yellow heads on leafless stalks.",
    "reference": {
      "height": [
        0,
        1.3333333333333333
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 1.5,
      "spread": 1.5,
      "initialHeight": 0.35,
      "initialSpread": 0.35,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=tesc2"
      ],
      [
        "Texas Master Gardeners",
        "https://txmg.org/hendersonmg/plant-library/four-nerve-daisy/"
      ]
    ],
    "note": "Reference range from linked evidence; unknown values null. Design and installation targets and growth timing are editable estimates, not measured annual rates. Crown clumping, seed propagation; no verified creeping colony mechanism. Original exact palette height and width retained as design targets; source range remains independent."
  },
  "triangleCounts": {
    "leafy": {
      "high": 1280,
      "medium": 832,
      "low": 480
    },
    "young": {
      "high": 2840,
      "medium": 2012,
      "low": 956
    },
    "mature": {
      "high": 2840,
      "medium": 2012,
      "low": 956
    },
    "fall": {
      "high": 2060,
      "medium": 1352,
      "low": 788
    },
    "dry": {
      "high": 2060,
      "medium": 1352,
      "low": 788
    }
  },
  "ready": true,
  "tests": "Repository validators via connector evaluator: 75 base, 150 development; profile valid; warnings 0; visual review pending. ; corrected exact palette design targets and rechecked strict profile publication."
};
