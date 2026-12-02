export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
let s=seed>>>0;const rnd=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);
const p=[],n=[],c=[],lod={high:0,medium:1,low:2}[detail]??0;
const add=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]), mul=(a,k)=>a.map(v=>v*k), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,d,col){const v=unit(cross(sub(b,a),sub(d,a)));for(const x of [a,b,d]){p.push(...x);n.push(...v);c.push(...col)}}
function quad(a,b,d,e,col){tri(a,b,d,col);tri(a,d,e,col)}
function tube(a,b,r,t,col,k=5){const u=unit(sub(b,a)),v=unit(cross(u,Math.abs(u[1])>.9?[1,0,0]:[0,1,0])),w=cross(u,v);for(let i=0;i<k;i++){const ring=j=>add(mul(v,Math.cos(j*6.2831853/k)),mul(w,Math.sin(j*6.2831853/k)));const x=ring(i),y=ring(i+1);quad(add(a,mul(x,r)),add(a,mul(y,r)),add(b,mul(y,t)),add(b,mul(x,t)),col)}}
const young=stage==='young',dry=stage==='dry',fall=stage==='fall',heads=['mature','fall','dry'].includes(stage);
const green=dry?[.58,.43,.26]:fall?[.55,.29,.16]:young?[.32,.48,.36]:[.25,.39,.29];
const stem=dry?[.62,.45,.29]:fall?[.47,.24,.19]:[.31,.35,.36];
function blade(base,angle,len,width,col){const dir=[Math.cos(angle),0,Math.sin(angle)],side=[-dir[2],0,dir[0]],steps=[10,7,4][lod];let prev;
for(let i=0;i<=steps;i++){const t=i/steps,center=add(base,add(mul(dir,len*(.22*t+.65*t*t)),[0,len*(.95*t-.57*t*t*t),0]));const w=width*(.15+.85*Math.sin(Math.PI*Math.pow(t,.65)))*(1-t*.65)+.00005;const row=[add(center,mul(side,-w/2)),add(center,[0,w*.13,0]),add(center,mul(side,w/2))];if(prev){for(let j=0;j<2;j++){quad(prev[j],prev[j+1],row[j+1],row[j],col);quad(prev[j],row[j],row[j+1],prev[j+1],mul(col,.88))}}prev=row}}
const count=Math.max(2,Math.round((young?[20,14,9][lod]:[44,30,18][lod])*(.22+.78*development)));
for(let i=0;i<count;i++){const a=rnd()*Math.PI*2,r=.23*Math.sqrt(rnd())*(young?.65:1),base=[r*Math.cos(a),0,r*Math.sin(a)],h=(heads?1.25+rnd()*.65:young?.25+rnd()*.22:.55+rnd()*.45),lean=.07+rnd()*.12,top=add(base,[Math.cos(a)*lean,h,Math.sin(a)*lean]);const at=t=>add(base,mul(sub(top,base),t));tube(base,top,.0032,.0015,stem,[6,5,4][lod]);
for(let j=0;j<Math.max(2,Math.round((dry?3:5)*(.55+.45*development)));j++){const t=(j+1)*.105,origin=at(t);tube(at(t-.07),origin,.004,.0035,stem,4);blade(origin,a+j*2.4+rnd()*.5,(young?.25:.42)+rnd()*.22,.008+rnd()*.005,mul(green,.83+rnd()*.3))}
if(!heads)continue;
const toes=3+(rnd()<.18?1:0),az=rnd()*6.28;
for(let j=0;j<toes;j++){const ang=az+j*6.28/toes,dir=unit([Math.cos(ang)*(.35+j*.14),1,Math.sin(ang)*(.35+j*.14)]),len=.065+rnd()*.035,end=add(top,mul(dir,len)),side=unit(cross(dir,[0,0,1]));const grain=dry?[.48,.35,.23]:fall?[.48,.25,.19]:[.36,.22,.31];tube(top,end,.0014,.0007,grain,4);
const pairs=[10,7,5][lod];for(let k=0;k<pairs;k++){if(dry&&rnd()<.32)continue;const b=add(top,mul(dir,len*(k+.5)/pairs)),v=mul(side,k%2?1:-1),tip=add(b,add(mul(dir,.008),mul(v,.0025)));tube(b,tip,.0017,.0005,grain,4);const stalk=add(b,mul(v,-.004));tube(b,stalk,.0005,.0004,grain,3);tube(stalk,add(stalk,mul(dir,.008)),.001,.0003,grain,3);tube(tip,add(tip,add(mul(dir,.012),mul(v,.004))),.00035,.00012,stem,3);if(stage==='mature'&&lod===0){const an=add(stalk,[0,-.004,0]);tube(stalk,an,.0006,.0007,[.78,.65,.24],3)}}}}
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)};
}

export const metadata = {
  "id": "tz-andropogon-gerardii",
  "scientific": "Andropogon gerardii",
  "common": "Big Bluestem",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ANGE",
  "morphology": [
    "Tall clumping grass with blue-green foliage, bronze fall color and usually three fingerlike racemes: https://mdc.mo.gov/discover-nature/field-guide/big-bluestem",
    "Paired sessile awned and pedicellate awnless spikelets, racemes 5–10 cm: https://research.fs.usda.gov/feis/species-reviews/andger"
  ],
  "notes": [
    "Primary profile not independently verified. Artistic approximations: simplified folded blades, exaggerated visible spikelets, reduced tiller and spikelet counts at lower LOD, illustrative stages; no roots or microscopic hairs."
  ],
  "triangleCounts": {
    "leafy": {
      "high": 19888,
      "medium": 9900,
      "low": 3744
    },
    "young": {
      "high": 9040,
      "medium": 4620,
      "low": 1872
    },
    "mature": {
      "high": 65152,
      "medium": 27570,
      "low": 11334
    },
    "fall": {
      "high": 56872,
      "medium": 27570,
      "low": 11334
    },
    "dry": {
      "high": 38510,
      "medium": 18564,
      "low": 7882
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
    "fall": "Bronze seedheads",
    "dry": "Dormant"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development increases tillers and leaves per culm, preserving turkeyfoot racemes, paired spikelets and seasonal colors. Legacy seasonal young proportions preserved; counts illustrative.",
  "growthProfile": {
    "scientific": "Andropogon gerardii",
    "habit": "Tall warm-season bunchgrass with upright culms and branched turkeyfoot inflorescences",
    "reference": {
      "height": [
        4,
        8
      ],
      "spread": [
        2,
        3
      ],
      "foliage": null
    },
    "design": {
      "height": 6,
      "spread": 2.5,
      "initialHeight": 0.75,
      "initialSpread": 0.4,
      "heightYears": 3,
      "spreadYears": 5
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=ange"
      ],
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/andropogon-gerardi/"
      ]
    ],
    "note": "Both sources describe 4–8 ft height; NC State gives 2–3 ft width and slow establishment. Overall height includes flowering stems. Six-ft design target, nursery dimensions and timing are editable estimates; no rhizome, fire, grazing or recruitment simulation."
  }
};
