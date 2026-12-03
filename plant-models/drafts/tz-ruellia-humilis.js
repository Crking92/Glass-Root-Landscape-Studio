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
const n=Math.round(3+9*d);for(let i=0;i<n;i++){const a=i*2.39996+j(-.2,.2);shoot(rad(a,.025,0),a,j(.18,.36),j(.08,.24),Math.round(4+4*d),stem,(p,t,k)=>{if(!dry){for(const z of [-1,1])leaf(p,a+z*1.5,j(.04,.09),.015,shade(green,j(.8,1.2)),'oval',.05);if(k>2&&r()<.35+.35*d){const q=a+(k%2?1:-1),tip=add(p,rad(q,.07,.04));tube(p,tip,.002,.001,stem);leaf(tip,q,.045,.014,green);if(bloom){const b=add(tip,[0,.025,0]);tube(tip,b,.005,.012,[.53,.32,.70]);flower(b,q,.026,[.66,.40,.83],5,[.76,.55,.86])}}}if((fall||dry)&&k%3===0)tube(p,add(p,rad(a,.008,.022)),.004,.002,tan)})}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};}
export const metadata={
  "id": "tz-ruellia-humilis",
  "scientific": "Ruellia humilis",
  "common": "Prairie Petunia",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=RUHU",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=ruhu",
  "notes": "Usually under one foot; upper height 2 ft. Fibrous roots, seed recruitment, no creeping mat assumed. Internodes and branching change; capsule simplified. Numerical validation passed; visual density, reproductive geometry and browser performance remain unreviewed. Existing nativity flags unchanged; county map not independently checked.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Early flowering",
    "mature": "Mature",
    "fall": "Late season / fruit",
    "dry": "Dormant or stressed"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Usually under one foot; upper height 2 ft. Fibrous roots, seed recruitment, no creeping mat assumed. Internodes and branching change; capsule simplified.",
  "growthProfile": {
    "scientific": "Ruellia humilis",
    "habit": "Low leafy branched forb with purple funnel flowers",
    "reference": {
      "height": [
        0,
        2
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 1,
      "spread": 1.5,
      "initialHeight": 0.3,
      "initialSpread": 0.35,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=RUHU"
      ],
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=ruhu"
      ]
    ],
    "note": "Usually under one foot; upper height 2 ft. Fibrous roots, seed recruitment, no creeping mat assumed. Internodes and branching change; capsule simplified. Editable design, installation stock and timing are estimates, not measured rates."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 5136,
      "medium": 3168,
      "low": 2184
    },
    "young": {
      "high": 6756,
      "medium": 4788,
      "low": 3804
    },
    "mature": {
      "high": 6756,
      "medium": 4788,
      "low": 3804
    },
    "fall": {
      "high": 5328,
      "medium": 3360,
      "low": 2376
    },
    "dry": {
      "high": 960,
      "medium": 960,
      "low": 960
    }
  },
  "tests": "75 base and 150 developmental cases passed using actual repository validate and validateDevelopment functions; zero errors or warnings. StudioGrowth.validProfile and validPublished both passed. CLI not run; browser/visual approval pending."
};
