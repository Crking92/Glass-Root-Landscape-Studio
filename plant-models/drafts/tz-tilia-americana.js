// Original MIT procedural geometry; open-grown deciduous tree.
import {mesh} from "../mesh-toolkit.mjs";
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const m=mesh(seed),{random:r,add,mul,sub,tri,tube,leaf,berry}=m;
 const H=21.336000000000002,W=5.3340000000000005,elm=false,q=detail==='high'?3:detail==='medium'?2:1,a=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),n=(lo,hi)=>Math.round(lo+(hi-lo)*a),T=Math.PI*2;
 const dry=stage==='dry',fall=stage==='fall',bloom=stage==='young'||stage==='mature',pol=(z,h,rad)=>[Math.cos(z)*rad,h,Math.sin(z)*rad],bark=elm?[.27,.26,.23]:[.38,.35,.31],fol=fall?[.65,.63,.25]:[.25,.43,.19];
 const trunkH=H*(elm?.43:.89),trunkR=H*(elm?.018:.016),trunkTop=[H*.015,trunkH,H*.008];
 let prev=[0,0,0];for(let j=1;j<=8;j++){let t=j/8,p=mul(trunkTop,t);tube(prev,p,trunkR*(1-.9*(j-1)/8),trunkR*(1-.9*t),bark,q+4);prev=p;}
 function panel(p,z,L,c){let w=L*(elm?.22:.40),side=pol(z+1.57,0,w),tip=add(p,pol(z,L*.14,L)),mid=add(p,pol(z,L*.12,L*(elm?.50:.28))),l=add(mid,side),h=add(mid,mul(side,-1));if(!elm){let left=add(p,pol(z+1.1,.02,L*.28)),right=add(p,pol(z-1.1,.02,L*.28));tri(p,left,l,c);tri(p,h,right,c);tri(p,l,mid,c);tri(p,mid,h,c);}else{tri(p,l,mid,c);tri(p,mid,h,c);}tri(l,tip,mid,c);tri(mid,tip,h,mul(c,.88));}
 function canopy(p,z,s){let count=n(5,8+q*6);for(let k=0;k<count;k++){let t=k*2.39996+r()*.2,R=s*(.15+.85*Math.sqrt(r())),y=(r()-.45)*s*.9,base=add(p,pol(t,y,R)),L=s*(.40+r()*.32);panel(base,t,L,mul(fol,.78+r()*.40));}}
 const main=n(4,elm?10:12);
 for(let i=0;i<main;i++){let z=i*2.39996+r()*.32,t=(i+.5)/main,baseY=elm?H*(.20+.19*t):H*(.30+.48*t),p=mul(trunkTop,baseY/trunkH),len=W*(elm?(.64+.29*t):(.30+.58*Math.sin(Math.PI*t))),mid=add(p,pol(z,H*(elm?.31:.12),len*.50)),end=add(p,pol(z,H*(elm?(.46+.08*r()):(.14+.07*r())),len));tube(p,mid,trunkR*(elm?.52:.38)*(1-.35*t),trunkR*.13,bark,q+3);tube(mid,end,trunkR*.13,trunkR*.035,bark,q+3);
 const bcount=n(2,4+q);for(let j=0;j<bcount;j++){let u=(j+.8)/bcount,anchor=add(mid,mul(sub(end,mid),u)),k=z+(j%2?1:-1)*(.55+r()*.65),tip=add(anchor,pol(k,H*(elm?(.04-.08*u):.04),W*(.12+r()*.10)));tube(anchor,tip,trunkR*.065,trunkR*.015,bark,4);
 for(let f=0;f<n(2,2+q);f++){let z2=k+f*2.39996,b=add(anchor,mul(sub(tip,anchor),(f+1)/(n(2,2+q)+1))),e=add(b,pol(z2,H*(elm?-.018:.025),W*.08));tube(b,e,trunkR*.018,trunkR*.004,bark,3);if(!dry){canopy(e,z2,W*(elm?.19:.20));if(f%3===0&&stage!=='leafy'){if(elm){let x=add(e,[0,-.08,0]);if(fall)leaf(x,pol(z2,-.3,1),.15,.055,[.71,.63,.34],3);else if(bloom)berry(x,.035,[.50,.31,.19],5);}else{let x=add(e,[0,-.10,0]);leaf(x,pol(z2,-.4,1),.24,.045,[.65,.68,.28],3);for(let h=0;h<3;h++){let y=add(x,pol(h*T/3,-.13,.07));tube(x,y,.008,.003,[.53,.55,.26],3);berry(y,bloom?.035:.05,bloom?[.84,.82,.48]:[.58,.48,.30],5);}}}}}
 }}
 if(!dry&&!elm)canopy(trunkTop,0,W*.20);return m.finish();
}

export const metadata={
  "id": "tz-tilia-americana",
  "scientific": "Tilia americana",
  "common": "American Basswood",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=TIAM",
  "morphology": "Broad rounded-pyramidal crown, heart-shaped toothed leaves, pale cymes on bracts and dry nutlets.",
  "notes": "Open-grown form; larger foliage panels represent groups of leaves rather than exact individual leaf size, and reproductive organs are simplified. Seasonal states illustrative; no clonal recruitment or nativity change.",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Early flowering",
    "mature": "Mature foliage / bloom",
    "fall": "Autumn / illustrative fruit",
    "dry": "Dormant"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Development adds primary scaffold limbs, secondary branches, twigs and canopy clusters, not merely scale. Mature tree is not a cultivar.",
  "growthProfile": {
    "scientific": "Tilia americana",
    "habit": "Broad rounded-pyramidal crown, heart-shaped toothed leaves, pale cymes on bracts and dry nutlets.",
    "reference": {
      "height": [
        60,
        80
      ],
      "spread": [
        30,
        60
      ],
      "foliage": null
    },
    "design": {
      "height": 70,
      "spread": 35,
      "initialHeight": 6,
      "initialSpread": 2,
      "heightYears": 30,
      "spreadYears": 35
    },
    "sources": [
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/tilia-americana/"
      ]
    ],
    "note": "Reference range from NC State Extension; current palette target retained. Installation stock and development duration are estimates, not measured local rates. Elm samaras are spring organs; combined fall display is illustrative, not calendar phenology."
  },
  "triangleCounts": {
    "leafy": {
      "high": 69268,
      "medium": 37320,
      "low": 17036
    },
    "young": {
      "high": 79348,
      "medium": 45960,
      "low": 20636
    },
    "mature": {
      "high": 79348,
      "medium": 45960,
      "low": 20636
    },
    "fall": {
      "high": 79348,
      "medium": 45960,
      "low": 20636
    },
    "dry": {
      "high": 3592,
      "medium": 2640,
      "low": 1832
    }
  },
  "ready": true,
  "tests": "Repository validators via connector evaluator: 75 base, 150 development; profile valid; warnings 0; visual review pending. "
};
