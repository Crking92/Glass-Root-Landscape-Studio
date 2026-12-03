// MIT — original procedural scarlet clematis; unsupported climbing habit.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),dc=(m,start)=>age===1?m:Math.max(start,Math.round(start+(m-start)*age));
let s=seed>>>0;const rnd=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296},p=[],n=[],c=[];
const A=(a,b)=>a.map((x,i)=>x+b[i]),S=(a,b)=>a.map((x,i)=>x-b[i]),M=(a,k)=>a.map(x=>x*k),X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],U=a=>M(a,1/(Math.hypot(...a)||1));
function tri(a,b,d,col){let v=X(S(b,a),S(d,a));if(Math.hypot(...v)<1e-10)return;v=U(v);for(const q of [a,b,d]){p.push(...q);n.push(...v);c.push(...col)}}
const lod=detail==='high'?3:detail==='medium'?2:1, sides=lod*2+2;
function tube(a,b,r,t,col){const w=U(S(b,a)),u=U(X(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=X(w,u);const ring=(o,k,j)=>A(o,M(A(M(u,Math.cos(j*6.2831853/sides)),M(v,Math.sin(j*6.2831853/sides))),k));for(let i=0;i<sides;i++){const x=ring(a,r,i),y=ring(a,r,i+1),z=ring(b,t,i+1),q=ring(b,t,i);tri(x,y,z,col);tri(x,z,q,col)}}
const stem=stage==='dry'?[.35,.23,.14]:[.25,.38,.16];
function leaflet(o,dir,len,col){const w=U(dir),u=U(X(w,[0,1,.1])),v=U(X(u,w));let prevL=o,prevR=o,prevC=o;for(let j=1;j<=lod*3;j++){let t=j/(lod*3),mid=A(o,A(M(w,len*t),M(v,.012*Math.sin(Math.PI*t)))),width=len*.36*Math.pow(Math.sin(Math.PI*t),.7)*(1.2-.5*t),l=A(mid,M(u,width)),r=A(mid,M(u,-width));tri(prevL,l,mid,col);tri(prevL,mid,prevC,col);tri(prevC,mid,r,col);tri(prevC,r,prevR,col);prevL=l;prevR=r;prevC=mid;}}
function flower(o,az){const w=U([.28*Math.cos(az),-1,.28*Math.sin(az)]),u=U(X(w,[1,0,0])),v=X(w,u);const len=.032+rnd()*.014;for(let k=0;k<4;k++){const at=(t,f)=>{const ang=k*Math.PI/2+f*.76;const radius=.004+.010*Math.sin(Math.PI*t*.88)+.006*Math.pow(t,7);return A(o,A(M(w,len*t-.007*Math.pow(t,8)*Math.abs(f)),M(A(M(u,Math.cos(ang)),M(v,Math.sin(ang))),radius*(1-.13*Math.abs(f)))))};for(let j=0;j<lod*4;j++)for(let i=0;i<lod*2;i++){let t=j/(lod*4),T=(j+1)/(lod*4),f=-1+2*i/(lod*2),F=-1+2*(i+1)/(lod*2),col=[.67+.17*t,.035+.05*t,.055+.025*t];tri(at(t,f),at(T,f),at(T,F),col);tri(at(t,f),at(T,F),at(t,F),col)}}}
function seeds(o){for(let k=0;k<lod*7;k++){let a=rnd()*6.28,y=rnd()*2-1,w=[Math.cos(a)*Math.sqrt(1-y*y),y,Math.sin(a)*Math.sqrt(1-y*y)],end=A(o,M(w,.035+rnd()*.02));tube(o,end,.0008,.0002,[.67,.55,.39]);if(lod>1)for(let j=1;j<4;j++){let q=A(o,M(S(end,o),j/4));tube(q,A(q,[.005*Math.cos(a),.006,.005*Math.sin(a)]),.00035,.0001,[.78,.71,.56])}}}
const height=stage==='young'?1.65:2.85, count=dc(lod+2,1);
for(let k=0;k<count;k++){let az=rnd()*6.28,phase=rnd()*6.28,prev=[.04*Math.cos(az),0,.04*Math.sin(az)],steps=dc(18+lod*6,10);
for(let j=1;j<=steps;j++){let t=j/steps,y=height*t*(.84+.16*k/count),r=.08+.34*t,pt=[r*Math.cos(az+1.9*t)+.08*Math.sin(phase+8*t),y,r*Math.sin(az+1.9*t)+.08*Math.cos(phase+8*t)];tube(prev,pt,.004*(1-.65*t),.003*(1-.65*t),stem);prev=pt;if(y<.60||j%2)continue;
for(let side of [-1,1]){let a=az+j*1.3+(side===1?0:Math.PI),dir=[Math.cos(a),.24,Math.sin(a)],tip=A(pt,M(dir,.12));tube(pt,tip,.0018,.0009,stem);if(stage!=='dry'){let col=stage==='fall'?[.53,.49,.15]:[.16+rnd()*.07,.36+rnd()*.15,.13];for(let pair=0;pair<2;pair++){let base=A(pt,M(dir,.035+pair*.04));for(let sign of [-1,1])leaflet(base,[Math.cos(a+sign*.95),.25,Math.sin(a+sign*.95)],.065-pair*.012,col)}leaflet(tip,dir,.065,col)}
if(j%4===0&&side===1&&(stage==='young'||stage==='mature'||stage==='fall'||stage==='dry')){let num=stage==='dry'?1:1+Math.floor(rnd()*3);for(let h=0;h<num;h++){let o=A(pt,[.08*Math.cos(a+h*.7),.035+h*.024,.08*Math.sin(a+h*.7)]);tube(pt,o,.0015,.0007,stem);if(stage==='dry'||(stage==='fall'&&rnd()<.75))seeds(o);else flower(o,a+h)}}}
}}
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)};
}

export const metadata={
  "id": "tz-clematis-texensis",
  "scientific": "Clematis texensis",
  "common": "Scarlet Clematis",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=CLTE2",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=CLTE2",
  "notes": "Original climbing vine with bare lower stems, opposite pinnate leaves, nodding scarlet four-sepal urn flowers and plumed achenes. Implied support not modeled; leaflet shape, floral curvature and seed plumes are artistic approximations. Wildflower Center describes a deciduous perennial climbing by leaf structures, flowering on new growth, propagated by seed and cuttings; natural continuous colony formation is not established. No automatic expansion. Supported climbing extent, not freestanding height.",
  "triangleCounts": {
    "leafy": {
      "high": 27872,
      "medium": 12192,
      "low": 3360
    },
    "young": {
      "high": 57280,
      "medium": 19332,
      "low": 4728
    },
    "mature": {
      "high": 69904,
      "medium": 24520,
      "low": 5664
    },
    "fall": {
      "high": 115104,
      "medium": 38544,
      "low": 5496
    },
    "dry": {
      "high": 54112,
      "medium": 19008,
      "low": 2000
    }
  },
  "tests": "75 base, 150 development and 75 exact mature buffer comparisons passed in connector evaluator. Visual/browser review pending.",
  "stageLabels": {
    "leafy": "Green foliage",
    "young": "Early flowering",
    "mature": "Full flowering",
    "fall": "Late flowers and seed heads",
    "dry": "Dormant stems and seed heads"
  },
  "framing": "bounds",
  "ready": true,
  "architectureNote": "Increasing primary climbing stems and nodes, supporting additional leaf pairs, flowers and seed clusters. Mature geometry unchanged. Support attachment is not simulated.",
  "growthProfile": {
    "scientific": "Clematis texensis",
    "habit": "Herbaceous to slightly woody deciduous climbing perennial",
    "reference": {
      "height": [
        6,
        9
      ],
      "spread": [
        2,
        3
      ],
      "foliage": null
    },
    "design": {
      "height": 10,
      "spread": 5,
      "initialHeight": 1,
      "initialSpread": 0.5,
      "heightYears": 3,
      "spreadYears": 3
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=CLTE2"
      ],
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/clematis-texensis/"
      ]
    ],
    "note": "Wildflower Center describes climbing stems up to 10 ft; NC State gives 6–9 ft height and 2–3 ft width. Retain existing 10 x 5 ft supported design envelope; dimensions and growth time editable estimates. No county map recheck."
  },
  "growthArchitecture": true
};
