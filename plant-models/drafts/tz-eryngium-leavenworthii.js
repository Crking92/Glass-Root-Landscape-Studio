// MIT. Original species-specific procedural mesh; Y-up meters.
import {mesh} from '../mesh-toolkit.mjs';
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const m=mesh(seed),{random:r,add:A,mul:M,sub:S,tri,tube,leaf,berry,pinnate}=m,L=detail==='high'?3:detail==='medium'?2:1,age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),count=(a,b)=>Math.round(a+(b-a)*age),T=2*Math.PI,R=(a,x,y=0)=>[Math.cos(a)*x,y,Math.sin(a)*x],mix=(a,b,t)=>A(a,M(S(b,a),t)),dry=stage==='dry',fall=stage==='fall',bloom=stage==='mature',bud=stage==='young',rep=stage!=='leafy';
const panel=(a,b,c,col)=>{tri(a,b,c,col);tri(a,c,b,M(col,.86))};
const green=dry?[.53,.40,.24]:fall?[.46,.43,.22]:[.25,.44,.20],wood=dry?[.49,.34,.21]:[.32,.46,.22],tan=[.62,.46,.27];
function toothed(o,a,len,w,rise,col,depth=.28){let last=o,left=o,right=o,segments=4+L*2,side=R(a+Math.PI/2,1);for(let i=1;i<=segments;i++){let t=i/segments,mid=A(o,R(a,len*t,len*(rise*t-.20*t*t))),width=w*Math.sin(Math.PI*t)**.7*(i%2?1:1-depth),p=A(mid,M(side,width)),q=A(mid,M(side,-width)),ridge=A(mid,[0,width*.12,0]);panel(last,left,ridge,col);panel(left,p,ridge,col);panel(last,ridge,right,col);panel(right,ridge,q,col);last=ridge;left=p;right=q}}
function headDisk(o,radius,height,col,amount){let last=o,rr=radius;for(let i=1;i<=3+L;i++){let t=i/(3+L),p=A(o,[0,height*t,0]),rad=radius*Math.sqrt(Math.max(.006,1-t*t));tube(last,p,rr,rad,col,8+L*2);last=p;rr=rad;}for(let i=0;i<amount;i++){let f=(i+.5)/amount,az=i*2.39996,rad=radius*Math.sqrt(f),p=A(o,R(az,rad,height*Math.sqrt(1-f)));berry(p,radius*.085,col,4)}}

const violet=dry?[.47,.35,.25]:fall?[.48,.31,.43]:[.49,.19,.62],pale=bloom?[.61,.37,.78]:[.31,.46,.25],stemcol=bloom||fall?violet:wood;
function spiny(o,a,len,w,col){toothed(o,a,len,w,.35,col,.66);for(let j=1;j<=5;j++){let t=j/6,b=A(o,R(a,len*t,len*(.35*t-.20*t*t)));for(let sign of [-1,1]){let az=a+sign*(.78+.25*t),tip=A(b,R(az,w*(1.8-.6*t),w*.25)),left=A(b,R(az+.65,w*.28)),right=A(b,R(az-.65,w*.28));panel(left,right,tip,col);}}}
function pineapple(o){const z=bud?.019:.032,rad=bud?.006:.010,n=5+L*3,k=8+L*4;for(let j=0;j<n;j++){let t=j/n,u=(j+1)/n,ra=rad*(.68+.32*Math.sin(Math.PI*t)),rb=rad*(.68+.32*Math.sin(Math.PI*u));tube(A(o,[0,z*t,0]),A(o,[0,z*u,0]),ra,rb,stemcol,6+L*2);for(let i=0;i<k;i++){let a=i*T/k+j*.31,b=A(o,R(a,ra,z*t)),tip=A(b,R(a,rad*.27,z*.09)),s=R(a+Math.PI/2,rad*.11);panel(A(b,s),A(b,M(s,-1)),tip,violet);if(bloom&&L>1)berry(tip,.0012,[.43,.43,.77],4)}}for(let i=0;i<7;i++){let a=i*T/7;spiny(o,a,.041,.007,stemcol);spiny(A(o,[0,z,0]),a+.2,.022,.004,stemcol)}}
const H=.76*(.80+.22*r()),n=count(5,13),a=r()*T,base=[0,0,0],pt=t=>R(a,.05*t*t,H*t);let last=base;for(let j=1;j<=n;j++){let t=j/n,p=pt(t);tube(last,p,.004*(1-.65*(j-1)/n),.004*(1-.65*t),stemcol,5);if(!dry&&j<n)spiny(p,a+j*2.399,.115*(1-.56*t),.025*(1-.50*t),bloom&&t>.55?violet:green);if(t>.44&&j<n&&j%2===0){let az=a+j*2.399,end=A(p,R(az,.10+.07*r(),.10+.12*r()));tube(p,end,.0023,.0008,stemcol,5);if(!dry)spiny(mix(p,end,.5),az+.8,.063,.012,stemcol);if(rep)pineapple(end);if(age>.4&&j%3===0){let b=mix(p,end,.6),q=A(b,R(az+1,.065,.09));tube(b,q,.0013,.0005,stemcol,4);if(rep)pineapple(q)}}last=p}if(rep)pineapple(last);return m.finish();}
export const metadata={
  "id": "tz-eryngium-leavenworthii",
  "scientific": "Eryngium leavenworthii",
  "common": "Leavenworth's Eryngo",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ERLE11",
  "morphology": "Erect annual with deeply spiny-lobed leaves and purple pineapple-like heads crowned with bracts.",
  "notes": "Distinct elongated purple heads with pointed florets, lower radiating spiny bracts and a terminal tuft; deeply cut leaves rather than rattlesnake-master straps. Annual development is one growing season. No automatic recruitment. Head and spine details are stylized. Existing eligibility preserved; county nativity not independently rechecked.",
  "framing": "bounds",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Buds / early growth",
    "mature": "Flowering",
    "fall": "Fruit / seedheads",
    "dry": "Dry or dormant"
  },
  "growthArchitecture": true,
  "architectureNote": "Development adds stem nodes, spiny leaf lobes and lateral head-bearing branches.",
  "growthProfile": {
    "scientific": "Eryngium leavenworthii",
    "habit": "Erect annual with deeply spiny-lobed leaves and purple pineapple-like heads crowned with bracts.",
    "reference": {
      "height": [
        0,
        3
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 2.5,
      "spread": 1.5,
      "initialHeight": 0.18,
      "initialSpread": 0.2,
      "heightYears": 0.5,
      "spreadYears": 0.5
    },
    "sources": [
      [
        "UT Austin Plant Resources Center",
        "https://w3.biosci.utexas.edu/prc/wildflowers/flower/eryngium-leavenworthii"
      ],
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=erle11"
      ]
    ],
    "note": "Distinct elongated purple heads with pointed florets, lower radiating spiny bracts and a terminal tuft; deeply cut leaves rather than rattlesnake-master straps. Annual development is one growing season. No automatic recruitment. Head and spine details are stylized. Width unverified; stock size and growth duration are editable estimates. Palette dimensions retained."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 1658,
      "medium": 1402,
      "low": 1146
    },
    "young": {
      "high": 16946,
      "medium": 12854,
      "low": 9266
    },
    "mature": {
      "high": 32626,
      "medium": 22710,
      "low": 9266
    },
    "fall": {
      "high": 16946,
      "medium": 12854,
      "low": 9266
    },
    "dry": {
      "high": 15474,
      "medium": 11638,
      "low": 8306
    }
  },
  "tests": "Repository validator functions: 75 base, 150 developmental; no errors or budget warnings. Visual/browser review pending."
};
