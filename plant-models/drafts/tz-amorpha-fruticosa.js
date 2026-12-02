export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
let s=seed>>>0;const rnd=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296);
const p=[],n=[],c=[],add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,d,col){const q=unit(cross(sub(b,a),sub(d,a)));if(!Math.hypot(...q))return;for(const v of [a,b,d]){p.push(...v);n.push(...q);c.push(...col)}}
function tube(a,b,r,t,col,k=5){const w=unit(sub(b,a)),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u);const ring=(o,rad,i)=>add(o,mul(add(mul(u,Math.cos(i*6.283185307/k)),mul(v,Math.sin(i*6.283185307/k))),rad));for(let i=0;i<k;i++){const A=ring(a,r,i),B=ring(a,r,i+1),C=ring(b,t,i+1),D=ring(b,t,i);tri(A,B,C,col);tri(A,C,D,col)}}
const wood=[.39,.29,.19],green=stage==='fall'?[.62,.55,.23]:[.24,.43,.17],lod={high:3,medium:2,low:1}[detail]||3,scale=1;
function blade(o,dir,len,width,col){const d=unit(dir),u=unit(cross(d,[0,1,0])),v=unit(cross(u,d));let prevL=o,prevR=o;for(let i=1;i<=6;i++){const t=i/6,w=width*Math.pow(Math.sin(Math.PI*t),.65),mid=add(add(o,mul(d,len*t)),mul(v,.008*Math.sin(Math.PI*t))),L=add(mid,mul(u,w)),R=add(mid,mul(u,-w));tri(prevL,prevR,R,col);tri(prevL,R,L,col);prevL=L;prevR=R}}
function leaf(o,ang){const d=[Math.cos(ang),.15,Math.sin(ang)],side=[-Math.sin(ang),0,Math.cos(ang)],tip=add(o,mul(d,.23));tube(o,tip,.0018,.0006,green,3);for(let j=1;j<=6;j++)for(const sign of [-1,1]){const a=add(o,mul(d,j*.032));blade(a,add(mul(d,.5),mul(side,sign)),.048*(1-j*.055),.012,green)}blade(tip,d,.04,.011,green)}
function spike(o,dir){const d=unit(dir),end=add(o,mul(d,.125));tube(o,end,.002,.0008,wood,4);for(let j=0;j<12;j++){const a=add(o,mul(d,.009*j));for(let k=0;k<lod+2;k++){const ang=k*6.283185307/(lod+2)+j*2.4,rad=[Math.cos(ang),.15,Math.sin(ang)],b=add(a,mul(rad,.009*(1-j/18)));if(stage==='mature'){blade(a,rad,.012,.004,[.24,.09,.39]);tube(b,add(b,[0,.009,0]),.0007,.0005,[.95,.55,.09],3)}else{tube(a,b,.003,.002,[.48,.34,.18],4)}}}}
for(let i=0;i<Math.max(2,Math.round((5+lod*2)*(.34+.66*development)));i++){const ang=i*2.39996+rnd()*.5,h=(1.9+rnd()*.9)*scale,spread=(.45+rnd()*.65)*scale,d=[Math.cos(ang),0,Math.sin(ang)],base=mul(d,.07*rnd()),mid=add(mul(d,spread*.35),[0,h*.56,0]),top=add(mul(d,spread),[0,h,0]);tube(base,mid,.025*scale,.014*scale,wood,7);tube(mid,top,.014*scale,.004,wood,6);
// Lower vegetative laterals at 12–46% of shoot height; retain independent upper flowering architecture.
{const saved=s;s=(Math.imul(seed+197,2654435761)^Math.imul(i+1,1597334677))>>>0;const lower=Math.max(2,Math.round((lod+2)*(.55+.45*development)));for(let j=0;j<lower;j++){const t=.20+.62*j/(lower-1),a=add(base,mul(sub(mid,base),t)),theta=ang+j*2.399+.4*rnd(),dir=[Math.cos(theta),0,Math.sin(theta)],b=add(a,add(mul(dir,.24+.23*rnd()),[0,.09+.18*rnd(),0]));tube(a,b,.0055,.0015,wood,5);if(stage!=='dry'){const sites=Math.max(2,Math.round((lod+3)*(.6+.4*development)));for(let k=0;k<sites;k++){if(stage==='fall'&&rnd()<.35)continue;const node=add(a,mul(sub(b,a),.12+.83*k/(sites-1)));leaf(node,theta+k*2.4);}}}s=saved;}
for(let j=0;j<Math.max(2,Math.round((3+lod)*(.50+.50*development)));j++){const t=.25+j*.7/(2+lod),a=add(mid,mul(sub(top,mid),t)),theta=ang+j*2.4,side=[Math.cos(theta),0,Math.sin(theta)],b=add(a,add(mul(side,.32+rnd()*.22),[0,.25+rnd()*.2,0]));tube(a,b,.006,.0018,wood,5);if(stage!=='dry')for(let k=1;k<=Math.max(2,Math.round((3+lod)*(.55+.45*development)));k++){if(stage==='fall'&&rnd()<.35)continue;leaf(add(a,mul(sub(b,a),k/(4+lod))),theta+k*2.4)}if(stage==='mature'||stage==='fall'||stage==='dry')spike(b,[side[0]*.3,1,side[2]*.3]);}
}
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)};
}

export const metadata = {
  "id": "tz-amorpha-fruticosa",
  "scientific": "Amorpha fruticosa",
  "common": "False indigo bush",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=AMFR",
  "morphology": "Multi-stem deciduous shrub with pinnate leaves, terminal purple racemes and orange anthers; can form thickets.",
  "notes": "Owner-requested lower vegetative branches begin near basal stems; upper flowering shoots remain airy. Spring appearance no longer implies plant age. Branch counts and seasonal changes illustrative; pods simplified.",
  "triangleCounts": {
    "leafy": {
      "high": 109670,
      "medium": 61389,
      "low": 29876
    },
    "young": {
      "high": 109670,
      "medium": 61389,
      "low": 29876
    },
    "mature": {
      "high": 177518,
      "medium": 98469,
      "low": 47236
    },
    "fall": {
      "high": 104330,
      "medium": 58765,
      "low": 29224
    },
    "dry": {
      "high": 33704,
      "medium": 18684,
      "low": 8960
    }
  },
  "tests": {
    "baseCases": 75,
    "developmentCases": 150,
    "warnings": 0,
    "revision": "Owner-requested mature geometry revision; intentionally not identical to prior model."
  },
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Spring foliage",
    "mature": "Flowering",
    "fall": "Fall pods",
    "dry": "Dormant"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "More basal stems, low laterals, upper branches and compound leaf sites as development increases. Season remains independent.",
  "growthProfile": {
    "scientific": "Amorpha fruticosa",
    "habit": "Loose spreading multi-stem deciduous shrub, sometimes thicket forming",
    "reference": {
      "height": [
        6,
        12
      ],
      "spread": [
        6,
        15
      ],
      "foliage": null
    },
    "design": {
      "height": 8,
      "spread": 10,
      "initialHeight": 1.5,
      "initialSpread": 1,
      "heightYears": 6,
      "spreadYears": 7
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=AMFR"
      ],
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/amorpha-fruticosa/common-name/indigo-bush/"
      ]
    ],
    "note": "Wildflower Center describes 6–12 ft height; NC State lists 6–15 ft spread. Design target and nursery dimensions and time to target are editable estimates, not measured growth rates."
  }
};
