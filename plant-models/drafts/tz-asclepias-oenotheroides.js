export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),dc=(m,start)=>age===1?m:Math.max(start,Math.round(start+(m-start)*age));
let s=seed>>>0;const r=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],T=Math.PI*2;
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,c,col){const v=cross(sub(b,a),sub(c,a)),m=Math.hypot(...v);if(m<1e-12)return;const n=mul(v,1/m);for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col)}}
const k=detail==='high'?8:detail==='medium'?6:4;
function tube(a,b,w,z,col){const d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=cross(d,u);const ring=(p,rad,i)=>add(p,add(mul(u,rad*Math.cos(T*i/k)),mul(v,rad*Math.sin(T*i/k))));for(let i=0;i<k;i++){const A=ring(a,w,i),B=ring(a,w,i+1),D=ring(b,z,i),E=ring(b,z,i+1);tri(A,B,D,col);tri(B,E,D,col)}}
const green=stage==='fall'?[.48,.48,.19]:[.30,.48,.23],wood=stage==='dry'?[.48,.35,.20]:[.38,.48,.26];
function leaf(a,ang,l,w){const d=[Math.cos(ang),.18+r()*.28,Math.sin(ang)],u=[-Math.sin(ang),0,Math.cos(ang)],base=add(a,mul(d,.014));tube(a,base,.0013,.0008,green);const n=k+2;for(const side of [-1,1]){let prev=base,mid=base;for(let j=1;j<=n;j++){const t=j/n,center=add(base,add(mul(d,l*t),[0,-.025*t*t,0])),edge=add(center,add(mul(u,side*w*Math.pow(Math.sin(Math.PI*t),.8)),[0,.004*Math.sin(t*5*T)*Math.sin(Math.PI*t),0]));tri(mid,prev,edge,green);tri(mid,edge,center,green);tri(mid,edge,prev,green);tri(mid,center,edge,green);prev=edge;mid=center;}}tube(base,add(base,add(mul(d,l*.92),[0,-.021,0])),.00065,.0002,[.49,.61,.32]);}
function flower(a){for(let j=0;j<5;j++){const q=T*j/5,d=[Math.cos(q),0,Math.sin(q)],u=[-d[2],0,d[0]],b=add(a,mul(d,.002)),tip=add(a,add(mul(d,.008),[0,-.005,0])),left=add(add(a,mul(d,.005)),mul(u,.0018)),right=add(add(a,mul(d,.005)),mul(u,-.0018));tri(b,left,tip,[.76,.81,.48]);tri(b,tip,right,[.76,.81,.48]);tri(b,tip,left,[.76,.81,.48]);tri(b,right,tip,[.76,.81,.48]);const h=add(a,add(mul(d,.002),[0,.006,0])),end=add(a,add(mul(d,.0045),[0,.010,0]));tube(b,h,.0011,.00085,[.57,.65,.36]);tube(h,end,.00085,.0003,[.79,.79,.51]);}tube(a,add(a,[0,.004,0]),.0018,.0014,[.55,.43,.29]);}
function umbel(a,ang){const b=add(a,[.018*Math.cos(ang),.025,.018*Math.sin(ang)]);tube(a,b,.0015,.001,green);const count=detail==='high'?15:detail==='medium'?11:7;for(let j=0;j<count;j++){const q=j*2.39996,rad=.023*Math.sqrt(j/count),p=add(b,[rad*Math.cos(q),.012+.013*(1-j/count),rad*Math.sin(q)]);tube(b,p,.0007,.00045,green);flower(p)}}
function pod(a,ang){const d=unit([Math.cos(ang)*.55,.8,Math.sin(ang)*.55]),len=.075, col=stage==='dry'?[.54,.39,.23]:[.44,.57,.27];let prev=a,rad=.001;for(let j=1;j<=8;j++){const t=j/8,p=add(a,mul(d,len*t)),w=.001+.014*Math.pow(Math.sin(Math.PI*t),.85);tube(prev,p,rad,w,col);prev=p;rad=w;}}
const stems=dc(3+Math.floor(r()*3),1),scale=stage==='young'?.62:1;for(let i=0;i<stems;i++){const ang=i*T/stems+r()*.4,h=(.27+r()*.17)*scale,spread=(.12+r()*.10)*scale;let prev=[.008*Math.cos(ang),0,.008*Math.sin(ang)];const nodes=dc(8,4);for(let j=1;j<=nodes;j++){const t=j/nodes,p=[Math.cos(ang)*spread*t, h*(.45*t+.55*t*t),Math.sin(ang)*spread*t];tube(prev,p,.0035*(1-.65*(j-1)/nodes),.0035*(1-.65*t),wood);if(stage!=='dry'&&j>1&&j<nodes&&(stage!=='fall'||j%2===0)){const a=ang+j*1.35;for(let side=0;side<2;side++)leaf(p,a+side*Math.PI,(.055+r()*.035)*scale*(1-.35*t),(.017+r()*.008)*scale);}
if((stage==='mature'||stage==='young')&&j>=4&&j%2===0&&(stage==='mature'||j===6))umbel(p,ang+j);if((stage==='fall'||stage==='dry')&&j===Math.min(6,nodes)&&i%2===0){pod(p,ang+.4);pod(p,ang-.5)}prev=p;}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-asclepias-oenotheroides",
  "scientific": "Asclepias oenotheroides",
  "common": "Zizotes Milkweed",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ASOE",
  "morphology": "Low ascending stems, opposite wavy ovate leaves, lateral umbels, reflexed greenish corollas and elongated outward-flaring hoods, paired follicles. https://tpwd.texas.gov/publications/pwdpubs/media/pwd_rp_w7000_1803.pdf https://monarchwatch.org/bring-back-the-monarchs/milkweed/milkweed-profiles/asclepias-oenotheroides/",
  "notes": "Original procedural interpretation; primary profile not independently retrieved. Flower hoods simplified, hairs and seed floss omitted; stage retention and stem counts illustrative. Basally clustered shoots and seed recruitment; NPSOT describes low-density habit and paired follicles. No verified lateral rhizome expansion from checked sources; no automatic colony layer. Deciduous shoots and rainfall-responsive regrowth are illustrative.",
  "triangleCounts": {
    "leafy": {
      "high": 4128,
      "medium": 3168,
      "low": 2208
    },
    "young": {
      "high": 13716,
      "medium": 8616,
      "low": 4668
    },
    "mature": {
      "high": 32892,
      "medium": 19512,
      "low": 9588
    },
    "fall": {
      "high": 2768,
      "medium": 2112,
      "low": 1456
    },
    "dry": {
      "high": 896,
      "medium": 672,
      "low": 448
    }
  },
  "tests": "75 base, 150 development and 75 exact mature buffer comparisons passed in connector evaluator. Visual and browser review pending.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Young flowering",
    "mature": "Full flowering",
    "fall": "Paired follicles",
    "dry": "Dry stems and pods"
  },
  "framing": "bounds",
  "ready": true,
  "architectureNote": "Increases basal stems and nodes supporting opposite leaves and lateral umbels, retaining original mature geometry. No automatic seed recruitment.",
  "growthProfile": {
    "scientific": "Asclepias oenotheroides",
    "habit": "Low ascending or spreading perennial with basally branched shoots",
    "reference": {
      "height": [
        1,
        3
      ],
      "spread": [
        1,
        3
      ],
      "foliage": null
    },
    "design": {
      "height": 1.5,
      "spread": 1.5,
      "initialHeight": 0.3,
      "initialSpread": 0.3,
      "heightYears": 2,
      "spreadYears": 2
    },
    "sources": [
      [
        "Native Plant Society of Texas",
        "https://www.npsot.org/posts/native-plant/asclepias-oenotheroides/"
      ],
      [
        "Texas Wildbuds",
        "https://texaswildbuds.com/asclepias-oenotheroides.html"
      ]
    ],
    "note": "NPSOT lists 1–3 ft height and spread; retain 1.5 x 1.5 ft palette target. Installation size and growth timing estimated. BONAP map linked by NPSOT, taxon 1429; county colors not checked."
  },
  "growthArchitecture": true
};
