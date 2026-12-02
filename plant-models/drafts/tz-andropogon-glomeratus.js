export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
let s=seed>>>0;const R=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
const p=[],n=[],c=[],D={high:3,medium:2,low:1}[detail]||2;
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,d,col){let v=cross(sub(b,a),sub(d,a));if(Math.hypot(...v)<1e-10)return;v=unit(v);for(const x of [a,b,d]){p.push(...x);n.push(...v);c.push(...col)}}
function quad(a,b,d,e,col){tri(a,b,d,col);tri(a,d,e,col)}
function tube(a,b,r,t,col,k=5){let u=unit(sub(b,a)),v=unit(cross(u,Math.abs(u[1])>.9?[1,0,0]:[0,1,0])),w=cross(u,v);for(let j=0;j<k;j++){let q=i=>add(mul(v,Math.cos(i*6.283185/k)),mul(w,Math.sin(i*6.283185/k)));let x=q(j),y=q(j+1);quad(add(a,mul(x,r)),add(a,mul(y,r)),add(b,mul(y,t)),add(b,mul(x,t)),col)}}
const dry=stage==='dry',fall=stage==='fall',young=stage==='young',flower=stage==='mature'||fall||dry;
const green=dry?[.59,.38,.19]:fall?[.65,.40,.19]:[.29,.43,.19],stem=dry||fall?[.56,.34,.17]:[.38,.46,.23];
function blade(a,angle,len,width,rise,col){let side=[-Math.sin(angle),0,Math.cos(angle)],last=null;for(let j=0;j<=D+3;j++){let t=j/(D+3),mid=add(a,[Math.cos(angle)*len*t,rise*Math.sin(t*2.2)-len*.20*t*t,Math.sin(angle)*len*t]),w=width*Math.sin(Math.PI*t)**.65;let pair=[add(mid,mul(side,w)),add(mid,mul(side,-w)),add(mid,[0,w*.28,0])];if(last){quad(last[0],last[2],pair[2],pair[0],col);quad(last[2],last[1],pair[1],pair[2],mul(col,.86))}last=pair}}
let count=Math.max(3,Math.round((12+D*12)*(.24+.76*development)));
for(let i=0;i<count;i++){let a=R()*6.283,rad=.04+.18*Math.sqrt(R()),base=[Math.cos(a)*rad,0,Math.sin(a)*rad],h=(.85+R()*.65)*(young?.52:stage==='leafy'?.72:1),lean=.12+R()*.27;let at=t=>add(base,[Math.cos(a)*lean*t*t,h*t,Math.sin(a)*lean*t*t]);for(let j=0;j<5;j++)tube(at(j/5),at((j+1)/5),.0035*(1-j*.13),.003*(1-j*.13),stem,4);
for(let j=0;j<Math.max(2,Math.round((4+D)*(.55+.45*development)));j++){let t=.05+j*.105;blade(at(t),a+j*2.4+R(),.23+R()*.34,.004+R()*.005,.15+R()*.20,green)}
if(!flower)continue;
// Dense terminal clusters of paired racemes, nested in narrow leafy spathes.
for(let j=0;j<3+D;j++){let t=.70+j*.045,ang=a+j*2.4,root=at(t),tip=add(root,[Math.cos(ang)*(.035+R()*.04),.09+R()*.08,Math.sin(ang)*(.035+R()*.04)]);tube(root,tip,.002,.001,stem,4);blade(root,ang,.07,.006,.12,fall||dry?stem:[.43,.45,.23]);for(let pair=0;pair<2;pair++){let end=add(tip,[Math.cos(ang+pair*2)*.025,.10+R()*.04,Math.sin(ang+pair*2)*.025]);tube(tip,end,.0018,.0006,stem,4);for(let k=0;k<5+D*3;k++){let f=k/(5+D*3),b=add(tip,mul(sub(end,tip),f)),theta=k*2.4+R(),l=.018+R()*.022;let v=add(b,[Math.cos(theta)*l,.018+R()*.025,Math.sin(theta)*l]);let silk=dry?[.76,.65,.48]:fall?[.83,.73,.55]:[.86,.83,.71];tube(b,add(b,[0,.009,0]),.0018,.0005,[.49,.38,.25],3);for(let z=0;z<D+1;z++){let w=add(v,[(R()-.5)*.012,R()*.018,(R()-.5)*.012]);tri(b,w,add(w,[.0015,0,.001]),silk);tri(b,w,add(w,[0,.0015,-.001]),silk)}}}}
}
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)};
}

export const metadata = {
  "id": "tz-andropogon-glomeratus",
  "scientific": "Andropogon glomeratus",
  "common": "Bushy Bluestem",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ANGL2",
  "morphology": [
    "Upright bunchgrass with narrow blades",
    "Dense terminal clusters of paired silky racemes and leafy spathes",
    "Copper-brown dormant foliage"
  ],
  "notes": [
    "Wildflower Center profile inaccessible in preceding research run; morphology based on previously consulted NC State Extension and USDA references.",
    "Reference: https://plants.ces.ncsu.edu/plants/andropogon-glomeratus/",
    "Dimensions, cluster density, silk geometry and seasonal colors are artistic approximations; not calendar phenology."
  ],
  "triangleCounts": {
    "leafy": {
      "high": 8640,
      "medium": 4896,
      "low": 2400
    },
    "young": {
      "high": 8640,
      "medium": 4896,
      "low": 2400
    },
    "mature": {
      "high": 134208,
      "medium": 59616,
      "low": 21216
    },
    "fall": {
      "high": 134208,
      "medium": 59616,
      "low": 21216
    },
    "dry": {
      "high": 134208,
      "medium": 59616,
      "low": 21216
    }
  },
  "tests": {
    "baseCases": 75,
    "developmentCases": 150,
    "matureEquality": 75,
    "warnings": 0
  },
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Young",
    "mature": "Flowering",
    "fall": "Copper fall",
    "dry": "Dormant"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development increases tiller and leaf counts, preserving paired silky racemes, leafy spathes and copper dormant coloration. Legacy young-season proportions retained.",
  "growthProfile": {
    "scientific": "Andropogon glomeratus",
    "habit": "Upright warm-season tufting grass with dense bushy terminal inflorescences",
    "reference": {
      "height": [
        2,
        6
      ],
      "spread": [
        2,
        3
      ],
      "foliage": null
    },
    "design": {
      "height": 4.5,
      "spread": 2.5,
      "initialHeight": 0.65,
      "initialSpread": 0.4,
      "heightYears": 3,
      "spreadYears": 4
    },
    "sources": [
      [
        "NC State Extension (Anatherum glomeratum, synonym Andropogon glomeratus)",
        "https://plants.ces.ncsu.edu/plants/anatherum-glomeratum/common-name/bush-beard-grass/"
      ],
      [
        "Wildflower Center Central Texas recommended list",
        "https://www.wildflower.org/collections/printable.php?collection=TX_central"
      ]
    ],
    "note": "NC State reports 2–6 ft height and 2–3 ft spread and recognizes Anatherum glomeratum; keep exact existing palette name for compatibility. Wildflower Center regional list confirms perennial moist/wet-site habit. Separate foliage height unverified. Target, stock dimensions and timing are editable design estimates; no recruitment or hydrology simulation."
  }
};
