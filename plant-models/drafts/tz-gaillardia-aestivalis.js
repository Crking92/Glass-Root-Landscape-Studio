// MIT original procedural species draft. Y-up meters.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const d=Math.max(0,Math.min(1,development)),L=detail==='high'?2:detail==='medium'?1:0,P=[],N=[],C=[],T=2*Math.PI;let s=seed>>>0;const r=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r(),add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rad=(a,w,y)=>[Math.cos(a)*w,y,Math.sin(a)*w],mix=(a,b,t)=>add(a,mul(sub(b,a),t)),shade=(c,k)=>c.map(x=>Math.max(0,Math.min(1,x*k)));
const dry=stage==='dry',fall=stage==='fall',young=stage==='young',bloom=young||stage==='mature',green=[.23,.44,.17],wood=[.37,.30,.23],stem=[.30,.39,.18],tan=[.49,.36,.20];
function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(Math.hypot(...n)<.5)return;for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col)}}
function tube(a,b,w,z,col,k=4){const v=unit(sub(b,a)),u=unit(cross(v,Math.abs(v[1])>.95?[1,0,0]:[0,1,0])),h=cross(v,u);for(let i=0;i<k;i++){const o=t=>add(mul(u,Math.cos(t*T/k)),mul(h,Math.sin(t*T/k))),A=add(a,mul(o(i),w)),B=add(a,mul(o(i+1),w)),D=add(b,mul(o(i),z)),E=add(b,mul(o(i+1),z));tri(A,D,B,col);tri(B,D,E,col)}}
function leaf(p,a,len,w,col,shape='oval',rise=.25){const tip=add(p,rad(a,len,len*rise)),u=rad(a+Math.PI/2,1,0),steps=shape==='oak'?[6,8,12][L]:shape==='tooth'?[4,6,8][L]:[2,3,5][L];let m=p,old=[p,p];for(let k=1;k<=steps;k++){const t=k/steps,b=add(mix(p,tip,t),[0,.12*w*Math.sin(Math.PI*t),0]),f=(shape==='oak'&&k%2?.32:shape==='tooth'&&k%2?.72:1),q=k===steps?0:w*Math.sin(Math.PI*t)*f,edges=[add(b,mul(u,q)),add(b,mul(u,-q))];for(let z=0;z<2;z++){tri(m,old[z],edges[z],col);tri(m,edges[z],b,shade(col,z?.9:1))}m=b;old=edges}}
function berry(p,w,c){const A=add(p,[0,w,0]),B=add(p,[0,-w,0]);for(let k=0;k<6;k++){const u=add(p,rad(k*T/6,w,0)),v=add(p,rad((k+1)*T/6,w,0));tri(A,u,v,c);tri(B,v,u,shade(c,.85))}}
function flower(p,a,w,c,n=5,disc=[.89,.67,.14]){for(let k=0;k<n;k++){const q=a+k*T/n,b=add(p,rad(q,w*.55,w*.08)),tip=add(p,rad(q,w,w*.1)),u=rad(q+Math.PI/2,w*.28,0);tri(p,add(b,u),tip,c);tri(p,tip,sub(b,u),shade(c,.91))}berry(p,w*.14,disc)}
function lip(p,a,len,c){const b=add(p,rad(a,len*.55,len*.24));tube(p,b,len*.12,len*.15,c,4);leaf(b,a,len*.45,len*.18,c,'oval',.22);leaf(b,a,len*.46,len*.28,shade(c,1.1),'oval',-.30)}
function pinnate(p,a,len,col,pairs,tooth=false){const tip=add(p,rad(a,len,len*.2));tube(p,tip,.002,.0006,stem,3);for(let k=1;k<=pairs;k++){const b=mix(p,tip,k/(pairs+1));for(const z of [-1,1])leaf(b,a+z*1.05,len*.38,len*.10,col,tooth?'tooth':'oval',.15)}leaf(mix(p,tip,.82),a,len*.4,len*.11,col,tooth?'tooth':'oval')}
function shoot(root,a,H,W,n,style,fn){let last=root;for(let k=1;k<=n;k++){const t=k/n,p=add(root,rad(a,W*t**1.5,H*t));tube(last,p,.007*(1-.76*t),.005*(1-.76*t),style);fn(p,t,k);last=p}return last}
function head(p,a,w){const disc=w*.43;if(bloom){berry(p,disc,[.40,.10,.14]);for(let k=0;k<[9,17,27][L];k++){const t=k/[9,17,27][L],b=add(p,rad(k*2.39996,disc*Math.sqrt(t),disc*.56*Math.sqrt(1-t)));berry(b,w*.07,shade([.51,.16,.19],j(.8,1.3)))}const n=7+Math.floor(r()*3);for(let k=0;k<n;k++){const q=a+k*T/n,b=add(p,rad(q,disc,.002)),mid=add(p,rad(q,w*.76,.004)),u=rad(q+Math.PI/2,w*.145,0),outer=add(p,rad(q,w,.004));tri(b,add(mid,u),mid,[.76,.30,.07]);tri(b,mid,sub(mid,u),[.76,.30,.07]);for(const z of [-1,0,1]){const c=add(outer,mul(u,z*.62)),v=mul(u,.29);tri(mid,add(c,v),add(c,rad(q,.002,0)),[.98,.76,.15]);tri(mid,add(c,rad(q,.002,0)),sub(c,v),[.98,.76,.15])}}}else{berry(p,disc,[.42,.33,.23]);for(let k=0;k<[8,14,22][L];k++){const q=k*2.39996,t=k/[8,14,22][L],b=add(p,rad(q,disc*Math.sqrt(t),disc*.65*Math.sqrt(1-t))),end=add(b,rad(q,.004,.006));tube(b,end,.0008,.00025,[.69,.62,.46],3)}}}const a=j(0,T),H=j(.32,.48),n=Math.round(5+4*d),root=[0,.012,0];const tip=shoot(root,a,H,.024,n,dry?tan:stem,(p,t,k)=>{const q=a+k*2.39996;if(!dry&&t<.82)leaf(p,q,.075*(1-.62*t),.013*(1-.55*t),shade([.34,.46,.24],j(.85,1.18)),'oval',.19);if(k>1&&k<n&&k%2===0){const e=add(p,rad(q,j(.07,.14),j(.10,.17)));tube(p,e,.0025,.0012,stem,4);const nn=Math.round(2+3*d);for(let z=1;z<=nn;z++){const b=mix(p,e,z/nn);if(!dry)leaf(b,q+z*2.4,.046*(1-.43*z/nn),.009,green,'oval',.22);if(z%2===0&&d>.35){const az=q+z*1.3,h=add(b,rad(az,.075,.08));tube(b,h,.0015,.0007,stem,3);if(stage!=='leafy')head(h,az,.021)}}const c=add(e,rad(q,.027,.075));tube(e,c,.0015,.0007,stem,3);if(stage!=='leafy')head(c,q,.023)}});if(stage!=='leafy')head(tip,a,.024)
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};}
export const metadata={
  "id": "tz-gaillardia-aestivalis",
  "scientific": "Gaillardia aestivalis",
  "common": "Lanceleaf blanketflower",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=GAAE",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=GAAE",
  "notes": "WFC 1–2 ft and perennial; Williamson County flora describes locally annual-appearing var. aestivalis, taproot and no persistent basal rosette. Regional yellow rays, red-purple disk and typically 5–9 rays; other color forms not substituted. Broad palette identity retained. Width unverified. Timing illustrative, not survival or recruitment model. No confirmed clonal spread. Development increases branches, leaf nodes and peduncles. Existing eligibility preserved; county maps not independently reverified. Visual review pending.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Early flowering",
    "mature": "Mature foliage / flowering",
    "fall": "Late season / fruit",
    "dry": "Dormant or dry"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "WFC 1–2 ft and perennial; Williamson County flora describes locally annual-appearing var. aestivalis, taproot and no persistent basal rosette. Regional yellow rays, red-purple disk and typically 5–9 rays; other color forms not substituted. Broad palette identity retained. Width unverified. Timing illustrative, not survival or recruitment model. No confirmed clonal spread. Development increases branches, leaf nodes and peduncles.",
  "growthProfile": {
    "scientific": "Gaillardia aestivalis",
    "habit": "Fine branching upright herb with narrow alternate leaves and few three-lobed yellow rays",
    "reference": {
      "height": [
        1,
        2
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 1.5,
      "spread": 2,
      "initialHeight": 0.25,
      "initialSpread": 0.35,
      "heightYears": 1,
      "spreadYears": 2
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=GAAE"
      ],
      [
        "University of Texas, Williamson County flora",
        "https://w3.biosci.utexas.edu/prc/K12/pages/Gaillardia%20aestivalis%20aestivalis.html"
      ]
    ],
    "note": "WFC 1–2 ft and perennial; Williamson County flora describes locally annual-appearing var. aestivalis, taproot and no persistent basal rosette. Regional yellow rays, red-purple disk and typically 5–9 rays; other color forms not substituted. Broad palette identity retained. Width unverified. Timing illustrative, not survival or recruitment model. No confirmed clonal spread. Development increases branches, leaf nodes and peduncles. Existing palette dimensions retained; stock and timing editable estimates, not observed rates."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 608,
      "medium": 392,
      "low": 284
    },
    "young": {
      "high": 5800,
      "medium": 4040,
      "low": 2684
    },
    "mature": {
      "high": 5800,
      "medium": 4040,
      "low": 2684
    },
    "fall": {
      "high": 2480,
      "medium": 1640,
      "low": 1064
    },
    "dry": {
      "high": 2048,
      "medium": 1424,
      "low": 956
    }
  },
  "tests": "Actual repository validators: 75 base, 150 development; shared profile pass; 0 errors/warnings.  Browser/visual review pending."
};
