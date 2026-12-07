export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),grow=(a,b)=>Math.round(a+(b-a)*age);

let s=seed>>>0; const rand=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);
const P=[],N=[],C=[],add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,c,col){let n=unit(cross(sub(b,a),sub(c,a)));for(const v of [a,b,c]){P.push(...v);N.push(...n);C.push(...col);}}
const q=detail==='high'?3:detail==='medium'?2:1, wood=[.38,.30,.23], green=stage==='fall'?[.59,.57,.24]:[.28,.45,.19], dry=stage==='dry', bloom=stage==='mature', size=stage==='young'?.65:1;
function tube(a,b,r,t,col){let d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=cross(d,u),n=q+4;for(let i=0;i<n;i++){let radial=j=>add(mul(u,Math.cos(j*6.283185/n)),mul(v,Math.sin(j*6.283185/n)));let x=radial(i),y=radial(i+1),A=add(a,mul(x,r)),B=add(a,mul(y,r)),D=add(b,mul(x,t)),E=add(b,mul(y,t));tri(A,B,D,col);tri(B,E,D,col);}}
function leaflet(a,d,L,W,col){let u=unit(cross(d,[0,1,0])),b=add(a,mul(d,L)),m=add(a,mul(d,L*.48)),l=add(m,mul(u,W)),r=add(m,mul(u,-W)),ridge=add(m,[0,W*.2,0]);for(const [x,y] of [[a,l],[l,b],[b,r],[r,a]]){tri(x,y,ridge,col);tri(y,x,ridge,mul(col,.83));}}
function leaf(a,angle){let d=[Math.cos(angle),.23,Math.sin(angle)],u=[-Math.sin(angle),.08,Math.cos(angle)],L=.19*size;let end=add(a,mul(d,L));tube(a,end,.0015,.0006,green);for(let j=1;j<=6;j++){let p=add(a,mul(d,L*j/7));for(let sign of [-1,1])leaflet(p,unit(add(mul(u,sign),mul(d,.48))),.038*size*(1-j*.045),.012*size,green);}leaflet(end,unit(d),.034*size,.011*size,green);}
function spike(a,angle){let d=unit([.25*Math.cos(angle),1,.25*Math.sin(angle)]),L=.15*size,end=add(a,mul(d,L));tube(a,end,.002,.0008,wood);for(let j=0;j<q*9;j++){let f=(j+.5)/(q*9),ang=j*2.39996,rad=[Math.cos(ang),0,Math.sin(ang)],p=add(add(a,mul(d,L*f)),mul(rad,.012*(1-f*.65))),tip=add(p,mul(rad,.009));let col=bloom?[.37,.12,.51]:[.42,.29,.16];tube(p,tip,.004,.002,col);if(bloom)tube(tip,add(tip,[0,.006,0]),.0018,.0012,[.95,.65,.13]);}}
for(let i=0;i<grow(2,7+q*2);i++){let angle=i*2.39996+rand()*.4,h=(1.35+rand()*.65)*size,r=(.45+rand()*.45)*size,a=[.06*Math.cos(angle),0,.06*Math.sin(angle)],b=[r*.55*Math.cos(angle),h*.53,r*.55*Math.sin(angle)],c=[r*Math.cos(angle),h,r*Math.sin(angle)];tube(a,b,.018*size,.009*size,wood);tube(b,c,.009*size,.002*size,wood);
for(let j=0;j<grow(2,4+q);j++){let f=.15+.8*j/(grow(2,4+q)-1),p=add(b,mul(sub(c,b),f)),ang=angle+(j%2?1:-1)*(1+rand()*.6),len=(.28+rand()*.25)*size,tip=add(p,[Math.cos(ang)*len,len*.65,Math.sin(ang)*len]);tube(p,tip,.004,.0012,wood);if(!dry)for(let k=0;k<grow(2,3+q);k++)leaf(add(p,mul(sub(tip,p),(k+1)/(grow(2,3+q)+1))),ang+(k%2?1.1:-1.1));if(bloom||dry||stage==='fall')spike(tip,ang);}
if(!dry)leaf(c,angle);if(bloom||dry||stage==='fall')spike(c,angle);}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-amorpha-roemeriana",
  "scientific": "Amorpha roemeriana",
  "common": "Texas Indigo Bush",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=AMRO2",
  "morphology": "Deciduous shrub, alternate pinnate leaves, purple single-petal flowers, legume fruit; Wildflower Center profile verified.",
  "notes": "Original MIT procedural geometry. Branch dimensions, leaflet counts, raceme form, anther colors and brown fruit clusters are artistic genus-level approximations, not verified species diagnostics. No county nativity claim. Growth retrofit: Development adds basal woody stems, laterals and compound leaf-bearing shoots. Existing palette target retained.",
  "triangleCounts": {
    "leafy": {
      "high": 67600,
      "medium": 40612,
      "low": 22176
    },
    "young": {
      "high": 67600,
      "medium": 40612,
      "low": 22176
    },
    "mature": {
      "high": 147680,
      "medium": 74800,
      "low": 32436
    },
    "fall": {
      "high": 108368,
      "medium": 58168,
      "low": 27576
    },
    "dry": {
      "high": 42406,
      "medium": 18612,
      "low": 6030
    }
  },
  "tests": "Repository validator functions: 75 base, 150 developmental; no errors or budget warnings. Visual/browser review pending.",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Young",
    "mature": "Flowering",
    "fall": "Fall fruiting",
    "dry": "Dormant"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development adds basal woody stems, laterals and compound leaf-bearing shoots.",
  "growthProfile": {
    "scientific": "Amorpha roemeriana",
    "habit": "Deciduous branching shrub with alternate pinnate leaves and purple flower spikes.",
    "reference": {
      "height": [
        0,
        10
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 4,
      "spread": 3,
      "initialHeight": 0.7,
      "initialSpread": 0.5,
      "heightYears": 4,
      "spreadYears": 5
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=AMRO2"
      ]
    ],
    "note": "Upper height limit from source; retain existing smaller design target, width not independently sourced. Stock dimensions and calendar growth durations are illustrative estimates."
  }
};
