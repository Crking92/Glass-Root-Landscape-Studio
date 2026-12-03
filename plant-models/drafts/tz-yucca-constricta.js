// Original MIT procedural mesh; no imported visual assets.
import {mesh} from "../mesh-toolkit.mjs";

export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const m=mesh(seed),{random:r,add,mul,sub,tri,tube,leaf,berry}=m;
const q=detail==='high'?3:detail==='medium'?2:1,a=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),n=(lo,hi)=>Math.round(lo+(hi-lo)*a),T=Math.PI*2;
const pol=(z,h,rad)=>[Math.cos(z)*rad,h,Math.sin(z)*rad],bloom=stage==='mature'||stage==='young',dry=stage==='dry',fall=stage==='fall',g=[.24,.43,.18],bark=[.33,.28,.22];
function blade(p,z,L,W,c,arch=.2,heart=false){let prev=null;let k=q+3;for(let i=0;i<=k;i++){let t=i/k,w=W*(heart?(i===0?0:Math.pow(1-t,.7)*Math.min(1,t*5)):Math.sin(Math.PI*t))*(i%2?.83:1),mid=add(p,pol(z,L*(arch*t+.12*Math.sin(Math.PI*t)),L*t)),l=add(mid,pol(z+Math.PI/2,-w*.15,w)),h=add(mid,pol(z-Math.PI/2,-w*.15,w));if(prev){tri(prev[0],prev[1],mid,c);tri(prev[0],mid,l,c);tri(prev[1],prev[2],h,mul(c,.88));tri(prev[1],h,mid,mul(c,.88));}prev=[l,mid,h];}}
function petals(p,R,count,col,disc,vertical=false,z0=0){berry(p,R*.18,disc,5);for(let i=0;i<count;i++){let z=i*T/count,coord=(x,y)=>vertical?pol(z0,y,x):[x,0,y],d=coord(Math.cos(z),Math.sin(z)),u=coord(-Math.sin(z),Math.cos(z)),b=add(p,mul(d,R*.15)),mid=add(p,mul(d,R*.65)),tip=add(p,mul(d,R)),w=R*.30,l=add(mid,mul(u,w)),h=add(mid,mul(u,-w));tri(b,l,mid,col);tri(b,mid,h,col);tri(l,tip,mid,col);tri(mid,tip,h,mul(col,.88));}}
const leaves=n(24,72+q*24),crowns=n(1,2);for(let i=0;i<crowns;i++){let root=pol(i*2.4,.015,i*.24*a),scale=i?.55:1;for(let j=0;j<leaves;j++){let z=j*2.39996+r()*.1,t=(j+.5)/leaves,angle=.20+1.25*t,L=(.35+r()*.22)*scale,W=(.004+r()*.0025)*scale,prev=null,c=mul([.30,.45,.33],.80+r()*.32);for(let k=0;k<=q+5;k++){let u=k/(q+5),rad=L*Math.cos(angle)*u,y=L*Math.sin(angle)*u-L*.12*u*u,mid=add(root,pol(z,y,rad)),w=W*Math.sin(Math.PI*u),l=add(mid,pol(z+Math.PI/2,0,w)),h=add(mid,pol(z-Math.PI/2,0,w));if(prev){tri(prev[0],prev[1],mid,c);tri(prev[0],mid,l,c);tri(prev[1],prev[2],h,mul(c,.86));tri(prev[1],h,mid,mul(c,.86));if(q>1&&j%3===0&&k===3){tube(l,add(l,pol(z+1.8,.005,.011)),.00018,.00010,[.82,.81,.65],3);}}prev=[l,mid,h];}}}if(stage!=='leafy'){let H=1.75+r()*.2,prev=[0,.03,0];for(let j=1;j<=12;j++){let t=j/12,p=[.025*t,H*t,.015*t];tube(prev,p,.012*(1-.75*(j-1)/12),.012*(1-.75*t),dry?bark:[.43,.52,.28],q+4);if(j>=7){let z=j*2.39996,b=add(p,pol(z,.07,.19*(1-(j-7)/8)));tube(p,b,.003,.0012,g,4);for(let f=0;f<n(2,4+q);f++){let u=(f+1)/(n(2,4+q)+1),x=add(p,mul(sub(b,p),u)),v=add(x,pol(z+f*1.7,-.03,.025));tube(x,v,.0012,.0007,g,4);if(bloom){for(let k=0;k<6;k++){let z2=k*T/6,b0=add(v,pol(z2,.004,.003)),m0=add(v,pol(z2,-.015,.013)),tip=add(v,pol(z2,-.030,.009));tri(b0,add(m0,pol(z2+1.57,0,.005)),tip,[.88,.88,.72]);tri(b0,tip,add(m0,pol(z2-1.57,0,.005)),[.80,.84,.68]);}}else{let c=fall?[.46,.47,.26]:[.43,.31,.18];berry(add(v,[0,-.012,0]),.011,c,6);berry(add(v,[0,-.027,0]),.010,c,6);}}}prev=p;}}
return m.finish();
}

export const metadata={
  "id": "tz-yucca-constricta",
  "scientific": "Yucca constricta",
  "common": "Buckley Yucca",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=YUCO",
  "morphology": "Nearly stemless globose rosettes of fine pointed leaves, open tall panicles of pendant cream bells and constricted capsules.",
  "notes": "Single or clustered crowns; local clumping only, no off-footprint expansion. Seasonal states illustrative. Petal, fruit, leaf vein and root details simplified; no county nativity change.",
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
    "scientific": "Yucca constricta",
    "habit": "Stemless globose rosettes of narrow filament-edged leaves; tall open panicle of cream bells.",
    "reference": {
      "height": [
        6,
        8
      ],
      "spread": [
        1,
        3
      ],
      "foliage": null
    },
    "design": {
      "height": 3,
      "spread": 3,
      "initialHeight": 0.75,
      "initialSpread": 0.75,
      "heightYears": 7,
      "spreadYears": 8
    },
    "sources": [
      [
        "Native Plant Society of Texas",
        "https://www.npsot.org/posts/buckleys-yucca-a-nice-ball-with-points/"
      ],
      [
        "Flora of North America",
        "https://efloras.org/florataxon.aspx?flora_id=1&taxon_id=242102059"
      ]
    ],
    "note": "Existing palette design targets retained; stock and timing editable estimates. Height reference is tall bloom scape, spread globe diameter; seasonal height normalization requires review. Single or clustered crowns; local clumping only, no off-footprint expansion. Foliage height is not directly measured by cited diameter; foliage range remains null."
  },
  "triangleCounts": {
    "leafy": {
      "high": 8640,
      "medium": 6240,
      "low": 3840
    },
    "young": {
      "high": 9696,
      "medium": 7152,
      "low": 4608
    },
    "mature": {
      "high": 9696,
      "medium": 7152,
      "low": 4608
    },
    "fall": {
      "high": 10200,
      "medium": 7584,
      "low": 4968
    },
    "dry": {
      "high": 10200,
      "medium": 7584,
      "low": 4968
    }
  },
  "ready": true,
  "tests": "Repository validators via connector evaluator: 75 base, 150 development; profile valid; warnings 0; visual review pending. ; corrected exact palette design targets and rechecked strict profile publication."
};
