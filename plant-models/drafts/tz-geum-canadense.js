// MIT. Original species-specific procedural mesh; Y-up meters.
import {mesh} from '../mesh-toolkit.mjs';
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const m=mesh(seed),{random:r,add:A,mul:M,sub:S,tri,tube,leaf,berry,pinnate}=m,L=detail==='high'?3:detail==='medium'?2:1,age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),count=(a,b)=>Math.round(a+(b-a)*age),T=2*Math.PI,R=(a,x,y=0)=>[Math.cos(a)*x,y,Math.sin(a)*x],mix=(a,b,t)=>A(a,M(S(b,a),t)),dry=stage==='dry',fall=stage==='fall',bloom=stage==='mature',bud=stage==='young',rep=stage!=='leafy';
const panel=(a,b,c,col)=>{tri(a,b,c,col);tri(a,c,b,M(col,.86))};
const green=dry?[.53,.40,.24]:fall?[.46,.43,.22]:[.25,.44,.20],wood=dry?[.49,.34,.21]:[.32,.46,.22],tan=[.62,.46,.27];
function toothed(o,a,len,w,rise,col,depth=.28){let last=o,left=o,right=o,segments=4+L*2,side=R(a+Math.PI/2,1);for(let i=1;i<=segments;i++){let t=i/segments,mid=A(o,R(a,len*t,len*(rise*t-.20*t*t))),width=w*Math.sin(Math.PI*t)**.7*(i%2?1:1-depth),p=A(mid,M(side,width)),q=A(mid,M(side,-width)),ridge=A(mid,[0,width*.12,0]);panel(last,left,ridge,col);panel(left,p,ridge,col);panel(last,ridge,right,col);panel(right,ridge,q,col);last=ridge;left=p;right=q}}
function headDisk(o,radius,height,col,amount){let last=o,rr=radius;for(let i=1;i<=3+L;i++){let t=i/(3+L),p=A(o,[0,height*t,0]),rad=radius*Math.sqrt(Math.max(.006,1-t*t));tube(last,p,rr,rad,col,8+L*2);last=p;rr=rad;}for(let i=0;i<amount;i++){let f=(i+.5)/amount,az=i*2.39996,rad=radius*Math.sqrt(f),p=A(o,R(az,rad,height*Math.sqrt(1-f)));berry(p,radius*.085,col,4)}}

function lyrate(o,a,len){const end=A(o,R(a,len*.78,len*.18));tube(o,end,.0015,.0007,green,4);for(let j=1;j<=2;j++){let p=mix(o,end,j/3);for(let s of [-1,1])toothed(p,a+s*1.1,len*.32,len*.105,.12,green,.38)}toothed(end,a,len*.46,len*.21,.1,green,.35);for(let s of [-1,1])toothed(end,a+s*.90,len*.28,len*.13,.16,green,.35)}
function flower(o){if(fall||dry){headDisk(o,.007,.008,tan,8+L*6);for(let j=0;j<9+L*6;j++){let a=j*2.399,b=A(o,R(a,.005,.006)),c=A(b,R(a,.004,.005)),p=A(c,R(a+.8,.002,-.001));tube(b,c,.0004,.00025,tan,3);tube(c,p,.00025,.00012,tan,3)}return}if(bud){berry(o,.005,[.46,.58,.24],6);return}let radius=.006;for(let j=0;j<5;j++){let a=j*T/5,p=A(o,R(a,.003,.001)),mid=A(p,R(a,.005,.001)),tip=A(p,R(a,.008,.002)),s=R(a+1.57,.003);panel(p,A(mid,s),tip,[.95,.95,.88]);panel(p,tip,A(mid,M(s,-1)),[.95,.95,.88]);leaf(o,R(a+T/10,1,-.15),.006,.0018,green,3)}headDisk(o,.003,.002,[.81,.69,.23],10+L*3)}
const n=count(4,14+L*3);for(let i=0;i<n;i++){let a=i*2.399+r()*.3;lyrate(R(a,.008),a,.095+.07*r())}
for(let i=0;i<count(1,5);i++){let a=i*2.399+r()*.6,base=R(a,.018),H=(.33+.10*r()),n=count(3,8),pt=t=>A(base,R(a,.08*t*t,H*t)),last=base;for(let j=1;j<=n;j++){let t=j/n,p=pt(t);tube(last,p,.0025*(1-.7*(j-1)/n),.0025*(1-.7*t),wood,4);if(!dry&&j<n&&j%2===0)toothed(p,a+j*2.4,.055*(1-.5*t),.012,.25,green);if(j>=Math.ceil(n*.55)&&j<n&&j%2===0){let az=a+j*2.399,end=A(p,R(az,.052,.06));tube(p,end,.0012,.0005,wood,4);if(rep)flower(end)}last=p}if(rep)flower(last)}return m.finish();}
export const metadata={
  "id": "tz-geum-canadense",
  "scientific": "Geum canadense",
  "common": "White Avens",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=GECA7",
  "morphology": "Low semi-evergreen basal leaves with slender flowering stems, small white flowers and hooked seed clusters.",
  "notes": "Typical 4–18 inches, occasional taller stems up to 4 ft. Lyrate basal compound leaves with enlarged terminal leaflet; small white five-petaled flowers and clustered hooked achenes. Basal foliage retained in mild dry-season preview. Seed recruitment can maintain a patch but no creeping mat modeled. Existing eligibility preserved; county nativity not independently rechecked.",
  "framing": "bounds",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Buds / early growth",
    "mature": "Flowering",
    "fall": "Fruit / seedheads",
    "dry": "Dry or dormant"
  },
  "growthArchitecture": true,
  "architectureNote": "Development independently adds basal leaves, reproductive stems, nodes and lateral peduncles.",
  "growthProfile": {
    "scientific": "Geum canadense",
    "habit": "Low semi-evergreen basal leaves with slender flowering stems, small white flowers and hooked seed clusters.",
    "reference": {
      "height": [
        0.3333333333333333,
        1.5
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 1.5,
      "spread": 1.5,
      "initialHeight": 0.2,
      "initialSpread": 0.25,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=geca7"
      ]
    ],
    "note": "Typical 4–18 inches, occasional taller stems up to 4 ft. Lyrate basal compound leaves with enlarged terminal leaflet; small white five-petaled flowers and clustered hooked achenes. Basal foliage retained in mild dry-season preview. Seed recruitment can maintain a patch but no creeping mat modeled. Width unverified; stock size and growth duration are editable estimates. Palette dimensions retained."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 13216,
      "medium": 9200,
      "low": 5856
    },
    "young": {
      "high": 13336,
      "medium": 9320,
      "low": 5976
    },
    "mature": {
      "high": 17216,
      "medium": 12480,
      "low": 8496
    },
    "fall": {
      "high": 20216,
      "medium": 14520,
      "low": 9576
    },
    "dry": {
      "high": 19136,
      "medium": 13680,
      "low": 8976
    }
  },
  "tests": "Repository validator functions: 75 base, 150 developmental; no errors or budget warnings. Visual/browser review pending."
};
