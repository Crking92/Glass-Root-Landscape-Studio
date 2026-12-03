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
for(let i=0;i<n(7,12+q*4);i++){let z=i*2.4+r()*.4;blade(pol(z,.01,.02*a),z,.15+r()*.09,.035, dry?[.45,.43,.25]:green,.35,true);}for(let i=0;i<n(2,4+q*2);i++){let z=i*2.4+r()*.3,H=(1.12+r()*.4)*sz,last=pol(z,0,.03*a);const nodes=n(4,8);for(let j=1;j<=nodes;j++){let t=j/nodes,p=pol(z,H*t,.12*t*t);tube(last,p,.0032*(1-.7*(j-1)/nodes),.0032*(1-.7*t),stem,4);if(!dry&&t<.55){blade(p,z+j*1.6,.10*(1-t),.018,green,.25,true);blade(p,z+j*1.6+Math.PI,.10*(1-t),.018,green,.25,true);}if(t>.55&&j<nodes){let k=z+j*1.8,b=add(p,pol(k,.17,.075));tube(p,b,.0015,.0005,stem,4);for(let f=0;f<n(5,8+q*2);f++){let u=(f+1)/(n(5,8+q*2)+1),v=add(p,mul(m.sub(b,p),u));if(bloom&&u<.7)flower(v,.0045,5,[.46,.35,.75],[.79,.68,.86]);else if(stage!=='leafy')berry(v,.0025,dry?[.42,.31,.2]:[.34,.44,.23],4);}}last=p;}head(last,.004,5,[.46,.35,.75],[.79,.68,.86]);}
return m.finish();
}

export const metadata={
  "id": "tz-verbena-xutha",
  "scientific": "Verbena xutha",
  "common": "Gulf Vervain",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=VEXU",
  "morphology": "Low lobed leaves and tall wiry spikes with tiny violet-blue five-lobed flowers.",
  "notes": "NPSOT documents rhizomes and self-seeding; candidate for upright stand fill, not flat mat. Seasonal stages are illustrative, not calendar phenology. Geometry approximates floral and leaf microstructure; no imported imagery. Existing nativity retained; county maps not re-audited.",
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
    "scientific": "Verbena xutha",
    "habit": "Low lobed leaves and tall wiry spikes with tiny violet-blue five-lobed flowers.",
    "reference": {
      "height": [
        4,
        6
      ],
      "spread": [
        1,
        2
      ],
      "foliage": null
    },
    "design": {
      "height": 5,
      "spread": 1.5,
      "initialHeight": 0.35,
      "initialSpread": 0.35,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Native Plant Society of Texas",
        "https://www.npsot.org/posts/native-plant/verbena-xutha/"
      ]
    ],
    "note": "Reference range from linked evidence; unknown values null. Design and installation targets and growth timing are editable estimates, not measured annual rates. NPSOT documents rhizomes and self-seeding; candidate for upright stand fill, not flat mat. Original exact palette height and width retained as design targets; source range remains independent."
  },
  "triangleCounts": {
    "leafy": {
      "high": 2960,
      "medium": 2048,
      "low": 1296
    },
    "young": {
      "high": 14460,
      "medium": 9792,
      "low": 5688
    },
    "mature": {
      "high": 14460,
      "medium": 9792,
      "low": 5688
    },
    "fall": {
      "high": 6820,
      "medium": 4688,
      "low": 2940
    },
    "dry": {
      "high": 5220,
      "medium": 3664,
      "low": 2364
    }
  },
  "ready": true,
  "tests": "Repository validators via connector evaluator: 75 base, 150 development; profile valid; warnings 0; visual review pending. ; corrected exact palette design targets and rechecked strict profile publication."
};
