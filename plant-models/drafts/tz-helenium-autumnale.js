// MIT. Original species-specific procedural mesh; Y-up meters.
import {mesh} from '../mesh-toolkit.mjs';
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const m=mesh(seed),{random:r,add:A,mul:M,sub:S,tri,tube,leaf,berry,pinnate}=m,L=detail==='high'?3:detail==='medium'?2:1,age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),count=(a,b)=>Math.round(a+(b-a)*age),T=2*Math.PI,R=(a,x,y=0)=>[Math.cos(a)*x,y,Math.sin(a)*x],mix=(a,b,t)=>A(a,M(S(b,a),t)),dry=stage==='dry',fall=stage==='fall',bloom=stage==='mature',bud=stage==='young',rep=stage!=='leafy';
const panel=(a,b,c,col)=>{tri(a,b,c,col);tri(a,c,b,M(col,.86))};
const green=dry?[.53,.40,.24]:fall?[.46,.43,.22]:[.25,.44,.20],wood=dry?[.49,.34,.21]:[.32,.46,.22],tan=[.62,.46,.27];
function toothed(o,a,len,w,rise,col,depth=.28){let last=o,left=o,right=o,segments=4+L*2,side=R(a+Math.PI/2,1);for(let i=1;i<=segments;i++){let t=i/segments,mid=A(o,R(a,len*t,len*(rise*t-.20*t*t))),width=w*Math.sin(Math.PI*t)**.7*(i%2?1:1-depth),p=A(mid,M(side,width)),q=A(mid,M(side,-width)),ridge=A(mid,[0,width*.12,0]);panel(last,left,ridge,col);panel(left,p,ridge,col);panel(last,ridge,right,col);panel(right,ridge,q,col);last=ridge;left=p;right=q}}
function headDisk(o,radius,height,col,amount){let last=o,rr=radius;for(let i=1;i<=3+L;i++){let t=i/(3+L),p=A(o,[0,height*t,0]),rad=radius*Math.sqrt(Math.max(.006,1-t*t));tube(last,p,rr,rad,col,8+L*2);last=p;rr=rad;}for(let i=0;i<amount;i++){let f=(i+.5)/amount,az=i*2.39996,rad=radius*Math.sqrt(f),p=A(o,R(az,rad,height*Math.sqrt(1-f)));berry(p,radius*.085,col,4)}}

function wing(a,b,angle,w){tube(a,b,w*.36,w*.28,wood,5);for(let j=0;j<3;j++){let az=angle+j*T/3,s=R(az,w),t=R(az,w*.7);panel(a,A(a,s),A(b,t),green);panel(a,A(b,t),b,green)}}
function head(o){const rad=bud?.008:.013;headDisk(o,rad,bud?.005:.012,fall||dry?tan:[.67,.65,.16],20+L*12);if(bloom){let n=12+L*2;for(let j=0;j<n;j++){let a=j*T/n,b=A(o,R(a,.010,.002)),p=A(o,R(a,.019,-.006)),s=R(a+1.57,.005);panel(b,A(p,s),p,[.98,.77,.07]);panel(b,p,A(p,M(s,-1)),[.98,.77,.07]);for(let k=-1;k<=1;k++){let x=A(p,M(s,k*.58)),tip=A(x,R(a,.010,-.006)),w=M(s,.30);panel(A(x,w),tip,A(x,M(w,-1)),[.98,.77,.07])}}}}
const n=count(1,7);for(let i=0;i<n;i++){let a=i*2.399+r()*.4,H=1.00*(.79+.25*r()),base=R(a,.035),pt=t=>A(base,R(a,.095*t*t,H*t)),last=base,nn=count(5,13);for(let j=1;j<=nn;j++){let t=j/nn,p=pt(t),az=a+j*2.399;wing(last,p,az,.006*(1-.55*t));if(!dry&&j<nn)toothed(p,az,.13*(1-.6*t),.020*(1-.5*t),.30,green,.12);if(j<nn&&t>.52&&j%2===0){let b=A(p,R(az,.13+.05*r(),.13+.08*r()));wing(p,b,az,.0035);if(!dry)toothed(mix(p,b,.5),az+.6,.055,.008,.25,green,.15);if(rep)head(b);for(let k=0;k<count(1,3);k++){let x=mix(p,b,.42+.17*k),y=A(x,R(az+(k%2?1:-1),.05+.03*r(),.07+.03*r()));tube(x,y,.0018,.0007,wood,4);if(rep)head(y)}}last=p}if(rep)head(last)}return m.finish();}
export const metadata={
  "id": "tz-helenium-autumnale",
  "scientific": "Helenium autumnale",
  "common": "Common Sneezeweed",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=HEAU",
  "morphology": "Tall erect perennial with winged stems, lanceolate leaves and drooping toothed yellow rays around raised disks.",
  "notes": "Winged stem segments, broader leaves than bitter sneezeweed, raised yellow-green spherical disks and wedge-shaped three-toothed downward rays. Original stylized geometry; no exact flowering calendar or automatic recruitment. Existing eligibility preserved; county nativity not independently rechecked.",
  "framing": "bounds",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Buds / early growth",
    "mature": "Flowering",
    "fall": "Fruit / seedheads",
    "dry": "Dry or dormant"
  },
  "growthArchitecture": true,
  "architectureNote": "Age adds upright shoots, winged nodes, upper lateral subdivisions and inflorescences.",
  "growthProfile": {
    "scientific": "Helenium autumnale",
    "habit": "Tall erect perennial with winged stems, lanceolate leaves and drooping toothed yellow rays around raised disks.",
    "reference": {
      "height": [
        2,
        5
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 3.5,
      "spread": 2.5,
      "initialHeight": 0.35,
      "initialSpread": 0.3,
      "heightYears": 3,
      "spreadYears": 3
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=HEAU"
      ]
    ],
    "note": "Winged stem segments, broader leaves than bitter sneezeweed, raised yellow-green spherical disks and wedge-shaped three-toothed downward rays. Original stylized geometry; no exact flowering calendar or automatic recruitment. Width unverified; stock size and growth duration are editable estimates. Palette dimensions retained."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 10528,
      "medium": 8848,
      "low": 7168
    },
    "young": {
      "high": 66584,
      "medium": 51800,
      "low": 37744
    },
    "mature": {
      "high": 82964,
      "medium": 66360,
      "low": 50484
    },
    "fall": {
      "high": 66584,
      "medium": 51800,
      "low": 37744
    },
    "dry": {
      "high": 59024,
      "medium": 45920,
      "low": 33544
    }
  },
  "tests": "Repository validator functions: 75 base, 150 developmental; no errors or budget warnings. Visual/browser review pending."
};
