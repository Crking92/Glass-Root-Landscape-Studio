// MIT. Original species-specific procedural mesh; Y-up meters.
import {mesh} from '../mesh-toolkit.mjs';
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const m=mesh(seed),{random:r,add:A,mul:M,sub:S,tri,tube,leaf,berry,pinnate}=m,L=detail==='high'?3:detail==='medium'?2:1,age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),count=(a,b)=>Math.round(a+(b-a)*age),T=2*Math.PI,R=(a,x,y=0)=>[Math.cos(a)*x,y,Math.sin(a)*x],mix=(a,b,t)=>A(a,M(S(b,a),t)),dry=stage==='dry',fall=stage==='fall',bloom=stage==='mature',bud=stage==='young',rep=stage!=='leafy';
const panel=(a,b,c,col)=>{tri(a,b,c,col);tri(a,c,b,M(col,.86))};
const green=dry?[.53,.40,.24]:fall?[.46,.43,.22]:[.25,.44,.20],wood=dry?[.49,.34,.21]:[.32,.46,.22],tan=[.62,.46,.27];
function toothed(o,a,len,w,rise,col,depth=.28){let last=o,left=o,right=o,segments=4+L*2,side=R(a+Math.PI/2,1);for(let i=1;i<=segments;i++){let t=i/segments,mid=A(o,R(a,len*t,len*(rise*t-.20*t*t))),width=w*Math.sin(Math.PI*t)**.7*(i%2?1:1-depth),p=A(mid,M(side,width)),q=A(mid,M(side,-width)),ridge=A(mid,[0,width*.12,0]);panel(last,left,ridge,col);panel(left,p,ridge,col);panel(last,ridge,right,col);panel(right,ridge,q,col);last=ridge;left=p;right=q}}
function headDisk(o,radius,height,col,amount){let last=o,rr=radius;for(let i=1;i<=3+L;i++){let t=i/(3+L),p=A(o,[0,height*t,0]),rad=radius*Math.sqrt(Math.max(.006,1-t*t));tube(last,p,rr,rad,col,8+L*2);last=p;rr=rad;}for(let i=0;i<amount;i++){let f=(i+.5)/amount,az=i*2.39996,rad=radius*Math.sqrt(f),p=A(o,R(az,rad,height*Math.sqrt(1-f)));berry(p,radius*.085,col,4)}}

function cup(o){const base=A(o,[0,-.009,0]),col=dry||fall?tan:[.33,.52,.20];tube(base,o,.007,.011,col,8+L*2);for(let j=0;j<5;j++){let y=-.008+j*.0017,rad=.006+j*.001,nn=8+L*3;for(let k=0;k<nn;k++){let a=k*T/nn+j*.4,b=A(o,R(a,rad,y)),mid=A(b,R(a,.004,.004)),tip=A(mid,R(a,.003,-.006)),s=R(a+1.57,.0011);panel(b,A(mid,s),tip,col);panel(b,tip,A(mid,M(s,-1)),col)}}headDisk(o,.010,bud?.002:.004,fall||dry?tan:bud?[.62,.69,.39]:[.83,.57,.06],12+L*8);if(bloom){const nn=25+L*5;for(let j=0;j<nn;j++){let a=j*T/nn,b=A(o,R(a,.009,.001)),mid=A(o,R(a,.015,.002)),tip=A(o,R(a,.022,-.001)),s=R(a+1.57,.002);panel(b,A(mid,s),tip,[.99,.78,.07]);panel(b,tip,A(mid,M(s,-1)),[.99,.78,.07]);}}}
const stems=count(1,5+L);for(let i=0;i<stems;i++){let a=i*2.399+r()*.4,H=.55*(.70+.35*r()),base=R(a,.025),pt=t=>A(base,R(a,.11*t*t,H*t)),last=base,n=count(4,11);for(let j=1;j<=n;j++){let t=j/n,p=pt(t);tube(last,p,.004*(1-.68*(j-1)/n),.004*(1-.68*t),dry?wood:[.56,.56,.43],5);if(!dry&&j<n)toothed(p,a+j*2.399,.048*(1-.40*t),.011*(1-.3*t),.31,green,.38);if(j<n&&t>.38&&j%2===0){let az=a+j*2.399,b=A(p,R(az,.08+.05*r(),.10+.055*r()));tube(p,b,.002,.0008,wood,4);if(!dry)toothed(mix(p,b,.42),az+.7,.032,.009,.2,green,.4);if(rep)cup(b);if(age>.4&&j%3===0){let q=mix(p,b,.58),e=A(q,R(az+1,.038,.052));tube(q,e,.0012,.0006,wood,4);if(rep)cup(e)}}last=p}if(rep)cup(last)}return m.finish();}
export const metadata={
  "id": "tz-grindelia-squarrosa",
  "scientific": "Grindelia squarrosa",
  "common": "Curlycup Gumweed",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=GRSQ",
  "morphology": "Stiff branched forb with clasping saw-toothed leaves and yellow heads above recurved resinous bracts.",
  "notes": "Distinguished by recurved tips on several tiers of involucre bracts, thick toothed leaves and yellow rays. Resinous cup shown geometrically rather than glossy texture. Short-lived annual/biennial/perennial habits vary; no persistent clonal mat assumed. Existing eligibility preserved; county nativity not independently rechecked.",
  "framing": "bounds",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Buds / early growth",
    "mature": "Flowering",
    "fall": "Fruit / seedheads",
    "dry": "Dry or dormant"
  },
  "growthArchitecture": true,
  "architectureNote": "Age adds upright stem count, nodes, secondary branch count and terminal flower heads.",
  "growthProfile": {
    "scientific": "Grindelia squarrosa",
    "habit": "Stiff branched forb with clasping saw-toothed leaves and yellow heads above recurved resinous bracts.",
    "reference": {
      "height": [
        0.6666666666666666,
        2.9166666666666665
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 2,
      "spread": 2.5,
      "initialHeight": 0.2,
      "initialSpread": 0.3,
      "heightYears": 1,
      "spreadYears": 2
    },
    "sources": [
      [
        "Texas A&M AgriLife",
        "https://rangeplants.tamu.edu/plant/curlycup-gumweed/"
      ],
      [
        "Utah State Extension",
        "https://extension.usu.edu/rangeplants/forbs-herbaceous/curlycup-gumweed"
      ]
    ],
    "note": "Distinguished by recurved tips on several tiers of involucre bracts, thick toothed leaves and yellow rays. Resinous cup shown geometrically rather than glossy texture. Short-lived annual/biennial/perennial habits vary; no persistent clonal mat assumed. Width unverified; stock size and growth duration are editable estimates. Palette dimensions retained."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 8624,
      "medium": 6090,
      "low": 3972
    },
    "young": {
      "high": 41584,
      "medium": 28770,
      "low": 18372
    },
    "mature": {
      "high": 47984,
      "medium": 33670,
      "low": 21972
    },
    "fall": {
      "high": 41584,
      "medium": 28770,
      "low": 18372
    },
    "dry": {
      "high": 34096,
      "medium": 23674,
      "low": 15252
    }
  },
  "tests": "Repository validator functions: 75 base, 150 developmental; no errors or budget warnings. Visual/browser review pending."
};
