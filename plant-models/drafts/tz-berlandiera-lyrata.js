export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),dc=(m,start)=>age===1?m:Math.max(start,Math.round(start+(m-start)*age));
let s=seed>>>0; const rnd=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
const p=[],n=[],c=[], T=Math.PI*2, L={high:3,medium:2,low:1}[detail]||1;
const add=(a,b)=>a.map((v,i)=>v+b[i]), mul=(a,k)=>a.map(v=>v*k), sub=(a,b)=>add(a,mul(b,-1)), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,d,col){let z=cross(sub(b,a),sub(d,a));if(Math.hypot(...z)<1e-12)return;z=unit(z);for(const v of [a,b,d]){p.push(...v);n.push(...z);c.push(...col)}}
function quad(a,b,d,e,col){tri(a,b,d,col);tri(a,d,e,col)}
function tube(a,b,r,t,col){const v=unit(sub(b,a)),u=unit(cross(v,Math.abs(v[1])>.9?[1,0,0]:[0,1,0])),w=cross(v,u),k=3+L;for(let i=0;i<k;i++){const q=j=>add(mul(u,Math.cos(j*T/k)),mul(w,Math.sin(j*T/k)));let x=q(i),y=q(i+1);quad(add(a,mul(x,r)),add(a,mul(y,r)),add(b,mul(y,t)),add(b,mul(x,t)),col)}}
const green=stage==='fall'?[.48,.48,.27]:[.39,.48,.34], stem=stage==='dry'?[.48,.35,.20]:[.35,.43,.26];
function leaf(o,a,len){const u=[Math.cos(a),.25,Math.sin(a)],v=[-Math.sin(a),0,Math.cos(a)];let prev=null;const widths=[.015,.19,.075,.23,.10,.29,.34,.20,0];for(let i=0;i<widths.length;i++){let t=i/(widths.length-1),m=add(o,mul(u,len*t));m[1]+=len*(.24*Math.sin(t*Math.PI)-.20*t*t);let w=len*widths[i], row=[add(m,mul(v,w)),add(m,[0,len*.035*Math.sin(t*Math.PI),0]),add(m,mul(v,-w))];if(prev){quad(prev[0],row[0],row[1],prev[1],green);quad(prev[1],row[1],row[2],prev[2],mul(green,.88));}prev=row}}
function head(o,flower){const disk=flower?[.30,.085,.075]:[.45,.49,.25], ray=[.98,.76,.12], r=.009;for(let i=0;i<8;i++){let a=i*T/8,b=(i+1)*T/8;const at=(ang,rad,y)=>add(o,[Math.cos(ang)*rad,y,Math.sin(ang)*rad]);tri(add(o,[0,.004,0]),at(a,r,.002),at(b,r,.002),disk);let u=[Math.cos(a),0,Math.sin(a)],v=[-Math.sin(a),0,Math.cos(a)];const pt=(x,y,z)=>add(o,add(mul(u,x),add(mul(v,z),[0,y,0])));if(flower){let A=pt(.007,0,0),B=pt(.017,.001,.005),C=pt(.026,-.002,.004),D=pt(.028,-.003,0),E=pt(.026,-.002,-.004),F=pt(.017,.001,-.005);tri(A,B,F,ray);quad(B,C,D,F,ray);tri(F,D,E,ray)}else{quad(pt(.004,0,-.003),pt(.013,.008,-.005),pt(.017,.011,0),pt(.013,.008,.005),disk);tri(pt(.004,0,-.003),pt(.013,.008,.005),pt(.004,0,.003),disk)}}if(flower)for(let j=0;j<6*L;j++){let a=rnd()*T,d=Math.sqrt(rnd())*.007;let b=add(o,[Math.cos(a)*d,.003,Math.sin(a)*d]);tube(b,add(b,[0,.002+rnd()*.002,0]),.0006,.0004,[.72,.44,.12])}}
let count=dc(5+L*4,2), scale=stage==='young'?.65:1;
for(let i=0;i<count;i++){let a=i*2.399+rnd()*.4,rad=.10+rnd()*.19,h=(.26+rnd()*.29)*scale;let base=[Math.cos(a)*.025,0,Math.sin(a)*.025],mid=[Math.cos(a)*rad*.65,h*.48,Math.sin(a)*rad*.65],tip=[Math.cos(a)*rad,h,Math.sin(a)*rad];tube(base,mid,.003,.002,stem);tube(mid,tip,.002,.001,stem);if(stage!=='dry'){const nodes=dc(3+L,2);for(let j=0;j<nodes;j++){let t=j/nodes,o=add(base,mul(sub(mid,base),t));leaf(o,a+j*2.4,(.065+rnd()*.045)*scale)}if(stage==='leafy')leaf(mid,a+.8,.09*scale)}if(stage!=='leafy'){head(tip,stage==='mature'||stage==='young'&&i%2===0||stage==='fall'&&i%5===0)}}
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)}
}

export const metadata={
  "id": "tz-berlandiera-lyrata",
  "scientific": "Berlandiera lyrata",
  "common": "Chocolate Daisy",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=BELY",
  "morphology": "Low branching gray-green perennial with lobed foliage, elevated yellow ray flowers around maroon disks and cup-shaped fruiting heads; Wildflower Center profile verified.",
  "notes": "Original geometry; branch count, eight rays, leaf lobing, matte color and stage transitions are artistic approximations. No imported assets. Long taproot and self-seeding documented by Missouri Botanical Garden and NC State Extension. Clump development from crown, not a continuous rooting mat; no colony overlay or automatic seed recruitment recommended. Winter retention illustrative.",
  "triangleCounts": {
    "leafy": {
      "high": 3978,
      "medium": 2600,
      "low": 1494
    },
    "young": {
      "high": 6028,
      "medium": 3522,
      "low": 1792
    },
    "mature": {
      "high": 7820,
      "medium": 4290,
      "low": 2016
    },
    "fall": {
      "high": 4908,
      "medium": 3010,
      "low": 1624
    },
    "dry": {
      "high": 952,
      "medium": 676,
      "low": 432
    }
  },
  "tests": "75 base, 150 development and 75 exact mature buffer comparisons passed in connector evaluator. Visual/browser review pending.",
  "stageLabels": {
    "leafy": "Foliage",
    "young": "Young flowering",
    "mature": "Flowering",
    "fall": "Mixed fruiting",
    "dry": "Dormant fruiting"
  },
  "framing": "bounds",
  "ready": true,
  "architectureNote": "Progressive basal shoots, leaf nodes and elevated flower/fruit heads. Exact original mature geometry retained; no seed recruitment simulated.",
  "growthProfile": {
    "scientific": "Berlandiera lyrata",
    "habit": "Taprooted perennial with lobed foliage and elevated yellow flower heads",
    "reference": {
      "height": [
        1,
        2
      ],
      "spread": [
        1,
        2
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
        "Missouri Botanical Garden",
        "https://plantfinder.mobot.org/PlantFinderDetails.aspx?cv=7&index=2&isprofile=0&mobile=0&taxonid=242272"
      ],
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/berlandiera-lyrata/common-name/chocolate-flower/"
      ]
    ],
    "note": "Missouri Botanical Garden reports 1–2 ft height and spread, existing 1.5 x 1.5 ft target retained. Installation and timing estimates; existing county eligibility unchanged, BONAP not rechecked."
  },
  "growthArchitecture": true
};
