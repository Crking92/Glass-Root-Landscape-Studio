export function buildSpecies(seed=42,stage='mature',detail='high'){
let s=seed>>>0;const rnd=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
const p=[],n=[],c=[],D={high:12,medium:8,low:5}[detail]||8, dry=stage==='dry', fruit=dry||stage==='fall', bloom=stage==='mature'||stage==='young';
const green=dry?[.48,.36,.21]:[.36,.53,.48], thorn=[.72,.68,.39], white=[.98,.97,.93], yellow=[.98,.72,.08];
const add=(a,b)=>a.map((v,i)=>v+b[i]), mul=(a,k)=>a.map(v=>v*k), sub=(a,b)=>add(a,mul(b,-1)), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,d,col){const v=unit(cross(sub(b,a),sub(d,a)));for(const x of [a,b,d]){p.push(...x);n.push(...v);c.push(...col)}}
function quad(a,b,d,e,col){tri(a,b,d,col);tri(a,d,e,col)}
function tube(a,b,r,t,col,k=D){const axis=unit(sub(b,a)),u=unit(cross(axis,Math.abs(axis[1])>.9?[1,0,0]:[0,1,0])),v=cross(axis,u);const pt=(o,R,i)=>add(o,add(mul(u,R*Math.cos(i*6.283185/k)),mul(v,R*Math.sin(i*6.283185/k))));for(let i=0;i<k;i++)quad(pt(a,r,i),pt(a,r,i+1),pt(b,t,i+1),pt(b,t,i),col)}
function leaf(o,ang,L,W){const f=[Math.cos(ang),.18,Math.sin(ang)],v=[-Math.sin(ang),0,Math.cos(ang)];let last;for(let i=0;i<=D*2;i++){const t=i/(D*2),w=W*Math.pow(Math.sin(Math.PI*t),.7)*(i%2?.42:1),mid=add(o,add(mul(f,L*t),[0,.018*Math.sin(t*Math.PI),0])),a=add(mid,mul(v,w)),b=add(mid,mul(v,-w));if(last){quad(last.a,last.mid,mid,a,green);quad(last.mid,last.b,b,mid,green);if(i%2===0&&i<D*2){for(const q of [a,b])tube(q,add(q,mul(unit(sub(q,mid)),.006)),.0007,0,thorn,3)}}last={a,b,mid}}tube(o,add(o,mul(f,L)),.0012,.0003,[.55,.65,.54],4)}
function capsule(o){let last;for(let j=0;j<=6;j++){const t=j/6,rr=.0075*Math.sin(Math.PI*(.05+.9*t)),q=add(o,[0,.042*t,0]);if(last)tube(last.q,q,last.rr,rr,green);last={q,rr};if(j>0&&j<6)for(let k=0;k<4;k++){const a=k*1.57+j*.7,v=[Math.cos(a),.4,Math.sin(a)],b=add(q,mul(v,rr));tube(b,add(b,mul(v,.006)),.001,0,thorn,3)}}}
function flower(o){const phase=rnd()*6.28;for(let k=0;k<6;k++){const a=phase+k*Math.PI/3,f=[Math.cos(a),0,Math.sin(a)],v=[-f[2],0,f[0]];let prev;for(let j=0;j<=D;j++){const t=j/D,mid=add(o,add(mul(f,.047*t),[0,.012*t*t+.002*Math.sin(t*13+k),0])),w=.023*Math.sin(Math.PI*t*.85),l=add(mid,mul(v,w)),r=add(mid,mul(v,-w));if(prev){quad(prev.l,prev.mid,mid,l,white);quad(prev.mid,prev.r,r,mid,white)}prev={l,r,mid}}}for(let k=0;k<D*8;k++){const a=rnd()*6.28,r=.013*Math.sqrt(rnd()),b=add(o,[r*Math.cos(a),0,r*Math.sin(a)]),e=add(b,[.002*Math.cos(a),.009+rnd()*.005,.002*Math.sin(a)]);tube(b,e,.0006,.0009,yellow,3)}tube(o,add(o,[0,.015,0]),.003,.004,[.42,.29,.19],6)}
const H=(.57+rnd()*.22)*(stage==='leafy'?.65:1), top=[.025,H,0];tube([0,0,0],top,.008,.003,green);for(let i=0;i<12;i++){const t=(i+1)/15,o=mul(top,t),a=i*2.399+rnd()*.3;if(!dry)leaf(o,a,.18*(1-.55*t),.042*(1-.5*t));const v=[Math.cos(a),.3,Math.sin(a)];tube(o,add(o,mul(v,.009)),.001,0,thorn,3)}
for(let i=0;i<5;i++){const a=i*2.399+rnd()*.4,b=mul(top,.48+i*.09),e=add(b,[Math.cos(a)*(.12+rnd()*.09),.14+rnd()*.08,Math.sin(a)*(.12+rnd()*.09)]);tube(b,e,.004,.0018,green);if(!dry)for(let j=1;j<=3;j++)leaf(add(b,mul(sub(e,b),j/4)),a+j*2.4,.09,.022);if(bloom)flower(e);else if(fruit)capsule(e)}if(bloom)flower(top);else if(fruit)capsule(top);
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)}}

export const metadata = {
  "id": "tz-argemone-polyanthemos",
  "scientific": "Argemone polyanthemos",
  "common": "White Prickly Poppy",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ARPO2",
  "morphology": "Glaucous lobed foliage with marginal prickles, unarmed upper leaf surfaces, white flowers with yellow stamens, sparsely prickly ellipsoid capsules. Confirmed via https://www.worldfloraonline.org/taxon/wfo-0000547088 and https://openprairie.sdstate.edu/nativeplant/205/.",
  "notes": "Original artistic geometry; branch counts, petal folds and reduced stamen counts approximate. Primary profile not independently verified. Stages illustrative, not calendar phenology.",
  "triangleCounts": {
    "leafy": {
      "high": 6588,
      "medium": 4380,
      "low": 2724
    },
    "young": {
      "high": 11844,
      "medium": 7908,
      "low": 4956
    },
    "mature": {
      "high": 11844,
      "medium": 7908,
      "low": 4956
    },
    "fall": {
      "high": 8172,
      "medium": 5676,
      "low": 3804
    },
    "dry": {
      "high": 1800,
      "medium": 1464,
      "low": 1212
    }
  },
  "tests": "15 seed-42 stage/LOD checks: finite matching Float32Arrays, positive XYZ bounds, bounded colors, repeatability and seed 73 variation.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Early bloom",
    "mature": "Flowering",
    "fall": "Fruit",
    "dry": "Dry capsules"
  },
  "framing": "bounds",
  "ready": true
};
