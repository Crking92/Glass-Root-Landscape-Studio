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
for(let i=0;i<n(2,4+q*2);i++){let z=i*2.39996+r()*.4,H=(.39+r()*.24)*sz,last=pol(z,0,.023*a),nodes=n(3,6);for(let j=1;j<=nodes;j++){let t=j/nodes,p=pol(z,H*t,.10*t*t);tube(last,p,.004*(1-.5*(j-1)/nodes),.004*(1-.5*t),stem,5);if(!dry)blade(p,z+j*Math.PI,.21*(1-.4*t),.013*(1-.35*t),[.29,.47,.30],.25);last=p;}if(!dry){blade(last,z,.115,.012,green,.25);blade(last,z+2.6,.11,.011,green,.25);}if(stage!=='leafy'){for(let f=0;f<n(2,3+q);f++){let k=z+f*2.4,p=add(last,pol(k,.022+r()*.025,.026));tube(last,p,.0012,.0008,stem,4);if(bloom){if(f%3===2)berry(p,.005,[.36,.36,.22],5);else{flower(p,.021,3,[.39,.30,.83],[.95,.74,.10]);for(let j=0;j<6;j++){let v=add(p,pol(j*T/6,.006,.004));tube(p,v,.0004,.0004,[.49,.35,.65],3);berry(v,.0017,[.98,.78,.08],4);}}}else berry(p,.005,fruit?[.38,.48,.25]:[.46,.33,.19],5);}}}
return m.finish();
}

export const metadata={
  "id": "tz-tradescantia-occidentalis",
  "scientific": "Tradescantia occidentalis",
  "common": "Prairie Spiderwort",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=TROC",
  "morphology": "Ascending succulent stems, long strap leaves, terminal bracted clusters of three blue-violet petals and yellow stamens.",
  "notes": "Clump architecture; no confirmed spreading mechanism used in this model. Seasonal stages are illustrative, not calendar phenology. Geometry approximates floral and leaf microstructure; no imported imagery. Existing nativity retained; county maps not re-audited.",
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
    "scientific": "Tradescantia occidentalis",
    "habit": "Ascending succulent stems, long strap leaves, terminal bracted clusters of three blue-violet petals and yellow stamens.",
    "reference": {
      "height": [
        1.5,
        3
      ],
      "spread": [
        0.5,
        1
      ],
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
        "Native Plant Society of Texas",
        "https://www.npsot.org/posts/native-plant/tradescantia-occidentalis/"
      ],
      [
        "South Dakota State University",
        "https://openprairie.sdstate.edu/nativeplant/121/"
      ]
    ],
    "note": "Reference range from linked evidence; unknown values null. Design and installation targets and growth timing are editable estimates, not measured annual rates. Clump architecture; no confirmed spreading mechanism used in this model. Original exact palette height and width retained as design targets; source range remains independent."
  },
  "triangleCounts": {
    "leafy": {
      "high": 2200,
      "medium": 1504,
      "low": 936
    },
    "young": {
      "high": 7280,
      "medium": 5360,
      "low": 3096
    },
    "mature": {
      "high": 7280,
      "medium": 5360,
      "low": 3096
    },
    "fall": {
      "high": 3280,
      "medium": 2224,
      "low": 1368
    },
    "dry": {
      "high": 1680,
      "medium": 1200,
      "low": 792
    }
  },
  "ready": true,
  "tests": "Repository validators via connector evaluator: 75 base, 150 development; profile valid; warnings 0; visual review pending. ; corrected exact palette design targets and rechecked strict profile publication."
};
