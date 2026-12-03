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
const col=[.34,.52,.46];function bell(p,a,w){const axis=unit(rad(a,.38,1)),u=unit(cross(axis,[1,0,0])),z=cross(axis,u),off=(q,x,y)=>add(p,add(add(mul(u,x*Math.cos(q)),mul(z,x*Math.sin(q))),mul(axis,y))),n=5;for(let k=0;k<n;k++){const q=k*T/n,root=off(q,w*.12,0),b=off(q,w*.45,w*.38),c=off(q,w*.77,w*.61),l=off(q-.48,w*.88,w*.70),rr=off(q+.48,w*.88,w*.70),tip=off(q,w,w*.73);tri(root,off(q-.45,w*.36,w*.32),b,[.22,.075,.32]);tri(root,b,off(q+.45,w*.36,w*.32),[.29,.11,.43]);tri(b,l,c,[.54,.35,.76]);tri(b,c,rr,[.63,.42,.80]);tri(l,tip,c,[.73,.53,.87]);tri(c,tip,rr,[.63,.43,.81]);if(L>0){tri(root,off(q-.48,w*.10,0),off(q-.45,w*.36,w*.32),[.33,.14,.46]);tri(root,off(q+.45,w*.36,w*.32),off(q+.48,w*.10,0),[.33,.14,.46])}}berry(off(0,0,w*.31),w*.10,[.87,.78,.23]);for(let k=0;k<5;k++)leaf(p,a+k*T/5,w*.36,w*.045,stem,'oval',.55)}const n=Math.round([4,6,9][L]*(.55+.45*d));if(!dry)for(let k=0;k<n;k++)leaf([0,.008,0],k*2.4,.065,.018,col,'oval',.18);const H=j(.37,.54),a=j(0,T),nn=Math.round(5+5*d);const top=shoot([0,.01,0],a,H,.018,nn,dry?tan:stem,(p,t,k)=>{if(!dry)for(const side of [-1,1])leaf(p,a+k*Math.PI/2+side*Math.PI/2,.057*(1-.45*t),.014,shade(col,j(.9,1.12)),'oval',.17);if(t>.43&&k%2===0){const q=a+k*2.4,b=add(p,rad(q,j(.065,.11),j(.09,.15)));tube(p,b,.002,.001,stem,4);if(!dry)leaf(mix(p,b,.5),q+.8,.028,.007,col);if(bloom){bell(b,q,.030);if(d>.45){const e=add(b,rad(q+.8,.028,-.014));tube(b,e,.001,.0007,stem,3);berry(e,.007,[.45,.37,.59])}}else if(fall||dry){tube(b,add(b,[0,.018,0]),.005,.003,tan,5)}}});if(bloom)bell(top,a,.033);else if(fall||dry)tube(top,add(top,[0,.023,0]),.005,.003,tan,5)
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};}
export const metadata={
  "id": "tz-eustoma-exaltatum",
  "scientific": "Eustoma exaltatum",
  "common": "Catchfly Prairie Gentian",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=EUEX5",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=EUEX5",
  "notes": "WFC 1–3 ft height, large bell-shaped corollas and dark throat; width unverified. Broad species identity retained, inland russellianum phenotype not a new subspecies record. Annual seed recruitment, no clonal fill or multi-year individual survival implied. Development changes upper forks, leaves and buds, not uniform scaling. Existing palette eligibility preserved; no independent county map verification. Visual review pending.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Early flowering",
    "mature": "Mature flowering",
    "fall": "Late season / fruit",
    "dry": "Dormant or dry"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "WFC 1–3 ft height, large bell-shaped corollas and dark throat; width unverified. Broad species identity retained, inland russellianum phenotype not a new subspecies record. Annual seed recruitment, no clonal fill or multi-year individual survival implied. Development changes upper forks, leaves and buds, not uniform scaling.",
  "growthProfile": {
    "scientific": "Eustoma exaltatum",
    "habit": "Erect annual with opposite waxy clasping leaves and large purple bell flowers",
    "reference": {
      "height": [
        1,
        3
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 1.5,
      "spread": 1.5,
      "initialHeight": 0.2,
      "initialSpread": 0.25,
      "heightYears": 0.5,
      "spreadYears": 0.5
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=EUEX5"
      ],
      [
        "University of Arizona Extension",
        "https://yavapaiplants.extension.arizona.edu/eustoma-exaltatum"
      ],
      [
        "Native Plant Society of Texas",
        "https://www.npsot.org/posts/native-plant/eustoma-exaltatum/"
      ]
    ],
    "note": "WFC 1–3 ft height, large bell-shaped corollas and dark throat; width unverified. Broad species identity retained, inland russellianum phenotype not a new subspecies record. Annual seed recruitment, no clonal fill or multi-year individual survival implied. Development changes upper forks, leaves and buds, not uniform scaling. Existing palette dimensions retained; stock and timing are editable estimates, not observed rates."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 616,
      "medium": 336,
      "low": 212
    },
    "young": {
      "high": 1198,
      "medium": 758,
      "low": 514
    },
    "mature": {
      "high": 1198,
      "medium": 758,
      "low": 514
    },
    "fall": {
      "high": 656,
      "medium": 376,
      "low": 252
    },
    "dry": {
      "high": 144,
      "medium": 144,
      "low": 144
    }
  },
  "tests": "Actual repository validators: 75 base, 150 development; shared profile pass; 0 errors/warnings.  Browser/visual review pending."
};
