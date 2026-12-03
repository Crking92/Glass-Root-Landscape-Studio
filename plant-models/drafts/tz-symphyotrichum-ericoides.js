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
for(let i=0;i<n(2,5+q*2);i++){let z=i*2.39996+r()*.2,H=(.43+r()*.29)*sz,last=pol(z,0,.035*a);const nodes=n(4,9);
 for(let j=1;j<=nodes;j++){let t=j/nodes,p=pol(z,H*t,.09*t*t);tube(last,p,.0026*(1-.55*(j-1)/nodes),.0026*(1-.55*t),stem,4);if(!dry)blade(p,z+j*2.4,.035*(1-.4*t),.0028,green,.35);if(t>.32&&j<nodes){let k=z+j*2.4,L=.16*Math.sin(Math.PI*t),b=add(p,pol(k,.09,L));tube(p,b,.0015,.0005,stem,4);for(let f=1;f<=n(2,3+q);f++){let u=f/n(2,3+q),v=add(p,mul(m.sub(b,p),u)),e=add(v,pol(k+f*1.7,.035,.036));tube(v,e,.0008,.00035,stem,3);if(!dry)blade(v,k+1,.026,.0024,green,.25);head(e,.007,9,[.95,.95,.89],[.86,.68,.13]);}}last=p;}head(last,.007,9,[.95,.95,.89],[.86,.68,.13]);}
return m.finish();
}

export const metadata={
  "id": "tz-symphyotrichum-ericoides",
  "scientific": "Symphyotrichum ericoides",
  "common": "White Heath Aster",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=SYER",
  "morphology": "Numerous tiny narrow leaves on wiry, much-branched shoots; small white rays around yellow discs.",
  "notes": "Creeping rhizomes form colonies (SDSU); candidate for upright stand fill, not flat mat. Seasonal stages are illustrative, not calendar phenology. Geometry approximates floral and leaf microstructure; no imported imagery. Existing nativity retained; county maps not re-audited.",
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
    "scientific": "Symphyotrichum ericoides",
    "habit": "Numerous tiny narrow leaves on wiry, much-branched shoots; small white rays around yellow discs.",
    "reference": {
      "height": [
        1.5,
        3
      ],
      "spread": [
        1,
        1.5
      ],
      "foliage": null
    },
    "design": {
      "height": 2,
      "spread": 1.5,
      "initialHeight": 0.35,
      "initialSpread": 0.35,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/symphyotrichum-ericoides/"
      ],
      [
        "South Dakota State University",
        "https://openprairie.sdstate.edu/nativeplant/400/"
      ]
    ],
    "note": "Reference range from linked evidence; unknown values null. Design and installation targets and growth timing are editable estimates, not measured annual rates. Creeping rhizomes form colonies (SDSU); candidate for upright stand fill, not flat mat. Original exact palette height and width retained as design targets; source range remains independent."
  },
  "triangleCounts": {
    "leafy": {
      "high": 13596,
      "medium": 8316,
      "low": 4620
    },
    "young": {
      "high": 33946,
      "medium": 21708,
      "low": 12670
    },
    "mature": {
      "high": 33946,
      "medium": 21708,
      "low": 12670
    },
    "fall": {
      "high": 33946,
      "medium": 20034,
      "low": 10570
    },
    "dry": {
      "high": 24046,
      "medium": 14418,
      "low": 7798
    }
  },
  "ready": true,
  "tests": "Repository validators via connector evaluator: 75 base, 150 development; profile valid; warnings 0; visual review pending. ; corrected exact palette design targets and rechecked strict profile publication."
};
