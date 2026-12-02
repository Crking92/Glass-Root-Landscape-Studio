// Original procedural mesh, MIT.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
let s=seed>>>0; const R=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296);
const p=[],n=[],c=[], add=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]), mul=(a,k)=>a.map(v=>v*k), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,d,col){const norm=unit(cross(sub(b,a),sub(d,a)));if(!Math.hypot(...norm))return;for(const v of [a,b,d]){p.push(...v);n.push(...norm);c.push(...col)}}
const q=detail==='high'? 2:detail==='medium'?1:0;
function tube(a,b,r,t,col,k=6){const w=unit(sub(b,a)),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u);const ring=(x,h,i)=>add(x,add(mul(u,h*Math.cos(i*6.283185307/k)),mul(v,h*Math.sin(i*6.283185307/k))));for(let i=0;i<k;i++){let A=ring(a,r,i),B=ring(a,r,i+1),C=ring(b,t,i),D=ring(b,t,i+1);let f=.78+.22*R(),cc=mul(col,f);tri(A,B,C,cc);tri(B,D,C,cc)}}
function continuous(points,radii,col,k=12){let prev;for(let j=0;j<points.length;j++){const w=unit(sub(points[Math.min(j+1,points.length-1)],points[Math.max(0,j-1)])),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u);const ring=Array.from({length:k},(_,i)=>add(points[j],add(mul(u,radii[j]*Math.cos(i*6.283185307/k)),mul(v,radii[j]*Math.sin(i*6.283185307/k)))));if(prev)for(let i=0;i<k;i++){const next=(i+1)%k,cc=mul(col,.82+.18*Math.cos(i*6.283185307/k)**2);tri(prev[i],prev[next],ring[i],cc);tri(prev[next],ring[next],ring[i],cc)}prev=ring;}}
const bark=[.31,.25,.19], green=stage==='young'?[.43,.56,.22]:stage==='dry'?[.33,.36,.19]:[.22,.36,.15];
function leaf(a){let ang=R()*6.283, w=unit([Math.cos(ang),R()-.55,Math.sin(ang)]),u=unit(cross(w,[0,1,0])),v=cross(u,w),len=.045+R()*.035; // modest visual enlargement at lower LOD
len*=q===0?4.8:q===1?3.5:2.7;let tip=add(a,mul(w,len)),mid=add(a,mul(w,len*.5)),ridge=add(mid,mul(v,len*.07)),col=mul(green,.8+R()*.4);let left=add(mid,mul(u,len*.24)),right=add(mid,mul(u,-len*.24));for(const [A,B] of [[a,left],[left,tip],[tip,right],[right,a]]){tri(A,B,ridge,col);tri(B,A,ridge,mul([.46,.53,.37],.85+R()*.15))}}
function fruit(a){let b=add(a,[0,-.009,0]),d=add(b,[0,-.017,0]);tube(a,b,.004,.007,[.43,.42,.33],6);tube(b,d,.006,.001,[.36,.20,.10],6)}
const woodAge=.32+.68*development;
let root=[0,0,0], fork=[.15,2.0,.1];{const saved=s;for(let k=0;k<7;k++){let a=k*6.283/7,reach=.65+R()*.35;tube([Math.cos(a)*reach,0,Math.sin(a)*reach],[.03,.42,0],.10*woodAge,.25*woodAge,bark,8);}continuous([root,[.03,.35,0],[.02,.65,.02],[-.07,1.05,.05],[-.06,1.45,.08],fork,[.15,2.55,.1]],[.64,.48,.40,.35,.31,.29,.18].map(r=>r*woodAge),bark,16);s=saved;}
for(let i=0;i<Math.max(3,Math.round(9*(.34+.66*development)));i++){let angle=i*2.399+R()*.35,dx=Math.cos(angle),dz=Math.sin(angle),reach=2.5+R()*2.0;let a=add(fork,[0,R()*.8,0]),b=[dx*reach*.55,3.1+R(),dz*reach*.55],d=[dx*reach,4.1+R()*1.8,dz*reach];{const saved=s;let elbow=add(a,[dx*reach*.28,.35,dz*reach*.28]);let bend=add(b,mul(sub(d,b),.55));bend[1]-=.32;continuous([a,elbow,b,bend,d],[.23,.16,.105,.073,.045].map(r=>r*woodAge),bark,10);s=saved;}
for(let j=0;j<Math.max(3,Math.round(8*(.40+.60*development)));j++){let theta=angle+(j-3.5)*.36, h=R(),base=add(b,mul(sub(d,b),.3+h*.7)),end=add(base,[Math.cos(theta)*(1+R()),.5+R()*1.7,Math.sin(theta)*(1+R())]);tube(base,end,.04*woodAge,.009*woodAge,bark,5);
for(let k=0;k<Math.max(2,Math.round(5*(.45+.55*development)));k++){let t=k/5, twig=add(base,mul(sub(end,base),t)),a2=R()*6.283,tip=add(twig,[Math.cos(a2)*.6,.25+R()*.55,Math.sin(a2)*.6]);tube(twig,tip,.009,.002,bark,4);
let count=Math.max(6,Math.round([24,48,110][q]*(.45+.55*development)));if(stage==='dry')count=Math.floor(count*.65);for(let l=0;l<count;l++){let a3=R()*6.283,rr=Math.sqrt(R())*.48, y=(R()-.5)*.65;leaf(add(tip,[Math.cos(a3)*rr,y,Math.sin(a3)*rr]))}
if(stage==='fall'&&R()<.3)fruit(tip);if(stage==='young'&&R()<.25){let z=tip;for(let m=0;m<5;m++){let next=add(z,[.004,-.014,.002]);tube(z,next,.003,.002,[.66,.62,.27],4);z=next;}}
}}}
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)};
}
export const metadata = {
  "id": "p8",
  "scientific": "Quercus fusiformis",
  "common": "Escarpment Live Oak",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=QUFU",
  "morphology": [
    "Short trunk and spreading crooked limbs; semi-evergreen elliptic leathery leaves; yellow catkins and elongated acorns.",
    "Supplement: https://www.worldfloraonline.org/taxon/wfo-0000290856"
  ],
  "notes": [
    "Original stylized open-grown tree; branch arrangement, leaf density, LOD enlargement and colors are artistic approximations. Dry stage retains foliage; young represents spring flush, not tree age.",
    "Continuous shared-ring trunk and scaffold mesh; enlarged display foliage for canopy readability."
  ],
  "triangleCounts": {
    "leafy": {
      "high": 321424,
      "medium": 142864,
      "low": 73744
    },
    "young": {
      "high": 324664,
      "medium": 146784,
      "low": 77104
    },
    "mature": {
      "high": 321424,
      "medium": 142864,
      "low": 73744
    },
    "fall": {
      "high": 324040,
      "medium": 145000,
      "low": 76168
    },
    "dry": {
      "high": 209104,
      "medium": 93904,
      "low": 47824
    }
  },
  "tests": {
    "baseCases": 75,
    "developmentCases": 150,
    "matureEquality": 75,
    "defaultMatureEquality": 30,
    "warnings": 0,
    "method": "120 juvenile cases plus mature subset of 75 base cases; separate comparisons; all five maturity levels change topology in every LOD"
  },
  "stageLabels": {
    "leafy": "Green foliage",
    "young": "Spring flush and catkins",
    "mature": "Mature foliage",
    "fall": "Acorns",
    "dry": "Sparse evergreen foliage"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development increases trunk and scaffold radii, primary limbs, lateral branches, twigs and canopy leaf density. Seasonal leaf flush remains independent. Structural trajectories are illustrative.",
  "growthProfile": {
    "scientific": "Quercus fusiformis",
    "habit": "Spreading semi-evergreen tree with crooked scaffold limbs; sometimes forms thickets",
    "reference": {
      "height": [
        20,
        40
      ],
      "spread": [
        30,
        40
      ],
      "foliage": null
    },
    "design": {
      "height": 35,
      "spread": 40,
      "initialHeight": 6,
      "initialSpread": 3,
      "heightYears": 40,
      "spreadYears": 45
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=QUFU"
      ],
      [
        "Oklahoma State University Extension",
        "https://extension.okstate.edu/programs/oklahoma-proven/plant-profiles/escarpment-live-oak"
      ],
      [
        "UC Davis Arboretum",
        "https://publicgarden.ucdavis.edu/tree-database/escarpment-live-oak-quercus-fusiformis"
      ]
    ],
    "note": "Wildflower Center and OSU describe heights 20–40 ft; UC Davis gives 30–40 ft crown width. OSU describes slow growth. Open-grown 35-by-40-ft target, installation stock and decades to target are editable design estimates, not observed Texas growth rates or biological maxima."
  }
};
