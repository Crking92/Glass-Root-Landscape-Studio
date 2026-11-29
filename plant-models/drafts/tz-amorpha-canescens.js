// Original procedural leadplant mesh, MIT.
export function buildSpecies(seed=42,stage='mature',detail='high'){
let s=seed>>>0;const rnd=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);
const p=[],n=[],c=[],D={high:0,medium:1,low:2}[detail]??0;
const add=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]), mul=(a,k)=>a.map(v=>v*k), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,d,col){const q=unit(cross(sub(b,a),sub(d,a)));for(const v of [a,b,d]){p.push(...v);n.push(...q);c.push(...col)}}
function tube(a,b,r,t,col,k=5){const w=unit(sub(b,a)),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u);for(let i=0;i<k;i++){const ring=j=>add(mul(u,Math.cos(j*6.283185/k)),mul(v,Math.sin(j*6.283185/k)));const x=ring(i),y=ring(i+1),A=add(a,mul(x,r)),B=add(a,mul(y,r)),C=add(b,mul(y,t)),E=add(b,mul(x,t));tri(A,B,C,col);tri(A,C,E,col)}}
function blade(a,dir,len,width,col){const u=unit(dir),v=unit(cross(u,[0,1,0])),w=unit(cross(v,u)),mid=add(a,mul(u,len*.5)),tip=add(a,mul(u,len)),ridge=add(mid,mul(w,width*.18));const outline=[a,add(add(a,mul(u,len*.23)),mul(v,width*.75)),add(mid,mul(v,width)),add(add(a,mul(u,len*.8)),mul(v,width*.65)),tip,add(add(a,mul(u,len*.8)),mul(v,-width*.65)),add(mid,mul(v,-width)),add(add(a,mul(u,len*.23)),mul(v,-width*.75))];for(let i=0;i<8;i++){tri(ridge,outline[i],outline[(i+1)%8],col);tri(ridge,outline[(i+1)%8],outline[i],col.map(x=>x*.86))}}
const dry=stage==='dry',fall=stage==='fall',young=stage==='young',bloom=stage==='mature',scale=young?.58:1;
const wood=[.35,.32,.25],stem=[.53,.57,.47],leaf=fall?[.61,.58,.36]:[.47,.57,.48];
function foliage(a,angle,L){const u=[Math.cos(angle),.20,Math.sin(angle)],v=[-Math.sin(angle),0,Math.cos(angle)],end=add(a,mul(u,L));tube(a,end,.0008,.00035,stem,3);const pairs=[16,15,12][D];for(let j=0;j<pairs;j++){const t=(j+1)/(pairs+1),base=add(a,mul(u,L*t));for(const sign of [-1,1]){const col=leaf.map(x=>x*(.89+rnd()*.17));blade(base,add(mul(v,sign),mul(u,.38)),.014*(.7+.3*Math.sin(t*Math.PI)),.0035,col)}}blade(end,u,.012,.003,leaf)}
function spike(a,angle,L,lean){const b=add(a,[Math.cos(angle)*lean,L,Math.sin(angle)*lean]);tube(a,b,.0015,.0005,dry?wood:stem,4);const count=[55,36,22][D];for(let j=0;j<count;j++){const t=(j+.5)/count,ang=j*2.39996,rad=.0055*(1-.55*t),u=[Math.cos(ang),.25,Math.sin(ang)],base=add(add(a,mul(sub(b,a),t)),mul(u,rad));if(bloom){blade(base,u,.006,.0023,[.38+rnd()*.13,.20,.62+rnd()*.12]);const tip=add(base,mul(u,.008));tube(base,tip,.00045,.00035,[.67,.25,.40],3);tube(tip,add(tip,mul(u,.0018)),.0011,.0008,[.96,.65,.12],3)}else{tube(base,add(base,mul(u,.004)),.0016,.0009,dry?[.32,.26,.19]:[.48,.39,.25],4)}}}
const stems=young?5:9;
for(let i=0;i<stems;i++){const angle=i*2.39996+rnd()*.5,H=(.42+rnd()*.23)*scale,R=(.12+rnd()*.19)*scale;let prev=[Math.cos(angle)*.025,0,Math.sin(angle)*.025];for(let j=1;j<=8;j++){const t=j/8,a=[Math.cos(angle)*R*t*t,H*t,Math.sin(angle)*R*t*t];tube(prev,a,.006*(1-.8*(j-1)/8),.006*(1-.8*t),j<3?wood:stem,[7,5,4][D]);if(!dry&&j>1&&j<8)foliage(a,angle+j*2.4,.085*scale*(.8+rnd()*.3));if(j===5||j===7){const ang=angle+(j===5?-1:1)*.85,b=add(a,[Math.cos(ang)*.10*scale,.12*scale,Math.sin(ang)*.10*scale]);tube(a,b,.0025,.001,stem,4);if(!dry){foliage(add(a,mul(sub(b,a),.45)),ang+1,.075*scale);foliage(b,ang-1,.07*scale)}if(bloom||fall||dry)for(let k=0;k<3;k++)spike(b,ang+k*2.1,.065+rnd()*.04,k*.015)}prev=a}if(bloom||fall||dry)for(let k=0;k<5;k++)spike(prev,angle+k*1.256,.085+rnd()*.045,k===0?0:.035)}
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)};
}

export const metadata = {
  "id": "tz-amorpha-canescens",
  "scientific": "Amorpha canescens",
  "common": "Leadplant",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=AMCA6",
  "morphology": [
    "Ascending multistem subshrub, gray hairy odd-pinnate leaves, terminal purple single-banner flowers with yellow-orange anthers, small single-seeded pods. Confirmed: https://www.nrcs.usda.gov/sites/default/files/2024-11/NRCS_Southern%20Plains%20Plant%20Guide_1024.pdf",
    "https://openprairie.sdstate.edu/nativeplant/3/"
  ],
  "notes": [
    "Primary profile supplied but not independently accessed. Original artistic approximations: hairiness represented by muted color; simplified banner and stamen geometry, reduced leaflet counts at low LOD, retained dry fruiting stems; stages illustrative."
  ],
  "triangleCounts": {
    "leafy": {
      "high": 49212,
      "medium": 46044,
      "low": 37260
    },
    "young": {
      "high": 27340,
      "medium": 25580,
      "low": 20700
    },
    "mature": {
      "high": 202464,
      "medium": 146628,
      "low": 99036
    },
    "fall": {
      "high": 93564,
      "medium": 75348,
      "low": 55476
    },
    "dry": {
      "high": 45504,
      "medium": 30168,
      "low": 18936
    }
  },
  "tests": "15 seed-42 stage/LOD finite matching Float32Array, positive bounds, RGB checks passed; mature high seed 42 repeatability and 73 variation passed.",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Young",
    "mature": "Flowering",
    "fall": "Fruiting",
    "dry": "Dormant"
  },
  "framing": "bounds",
  "ready": true
};
