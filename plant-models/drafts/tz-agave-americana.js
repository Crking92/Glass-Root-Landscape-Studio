export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const dev=Number.isFinite(development)?Math.max(0,Math.min(1,development)):1;
let s=seed>>>0;const rnd=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
const p=[],n=[],c=[],add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,d,col){const normal=unit(cross(sub(b,a),sub(d,a)));for(const v of [a,b,d]){p.push(...v);n.push(...normal);c.push(...col);}}
function tube(a,b,r,q,col,k=6){const axis=unit(sub(b,a)),u=unit(cross(axis,Math.abs(axis[1])>.9?[1,0,0]:[0,1,0])),v=cross(axis,u);for(let j=0;j<k;j++){const ring=(t)=>add(mul(u,Math.cos(t)),mul(v,Math.sin(t)));const x=ring(j*2*Math.PI/k),y=ring((j+1)*2*Math.PI/k);const A=add(a,mul(x,r)),B=add(a,mul(y,r)),C=add(b,mul(y,q)),D=add(b,mul(x,q));tri(A,B,C,col);if(q>0)tri(A,C,D,col);}}
const lod={high:0,medium:1,low:2}[detail]??0,steps=[18,12,8][lod],count=dev===1?[34,26,18][lod]:Math.round([34,26,18][lod]*(.35+.65*dev)),scale=(stage==='young'?.52:1)*(dev===1?1:.28+.72*dev),dead=stage==='dry'&&dev===1,flower=stage==='fall';
for(let i=0;i<count;i++){
const f=i/(count-1),a=i*2.399963+rnd()*.18,dir=[Math.cos(a),0,Math.sin(a)],side=[-dir[2],0,dir[0]],L=scale*(1.65-.65*f)*(.88+.24*rnd()),W=L*(.12+.025*rnd()),rise=.48+1.05*f+(dev===1?0:.25*(1-dev)),spread=(1.12-.89*f)*(dev===1?1:.65+.35*dev);
const shade=.85+.15*rnd(),base=dead?[.55,.43,.28]:[.34*shade,.55*shade,.56*shade],edge=dead?[.40,.29,.18]:[.22,.36,.35];
function center(t){return add(mul(dir,.07+L*spread*Math.sin(t*1.28)),[0,.05+L*(rise*t-(1-f)*.63*t*t*t),0]);}
function row(t){const w=W*Math.pow(Math.sin(Math.PI*t),.75)*(1-.35*t),m=center(t),th=.035*L*Math.sin(Math.PI*t);return [add(m,mul(side,-w)),add(m,[0,th,0]),add(m,mul(side,w)),add(m,[0,-th,0])];}
for(let j=0;j<steps;j++){const t=j/steps,z=(j+1)/steps,A=row(t),B=row(z);for(let k=0;k<4;k++){const h=(k+1)%4,col=k<2?base:base.map(v=>v*.82);tri(A[k],B[k],B[h],col);tri(A[k],B[h],A[h],col);}if(j>1&&j<steps-1){for(const k of [0,2]){const sign=k===0?-1:1,root=A[k],end=B[k],tip=add(add(root,mul(side,sign*L*.026)),mul(dir,L*.018));tri(root,end,tip,edge);tri(tip,end,root,edge);}}}
const tip=center(1);tube(center(.94),add(tip,mul(unit(sub(tip,center(.94))),.075*scale)),.013*scale,0,[.25,.17,.11],5);
}
if((flower||dead)&&dev===1){const H=5.8*scale,stalk=dead?[.42,.30,.17]:[.36,.45,.22];tube([0,0,0],[.07,H,0],.075,.024,stalk,8);for(let j=0;j<9;j++){const y=H*(.52+j*.052),a=j*2.399963,dir=[Math.cos(a),0,Math.sin(a)],start=[.07*y/H,y,0],end=add(start,add(mul(dir,.9*(1-j*.065)),[0,.23,0]));tube(start,end,.026,.009,stalk);for(let k=0;k<[12,8,5][lod];k++){const angle=k*2.399963,root=add(end,[.13*Math.cos(angle),.04*(k%3),.13*Math.sin(angle)]);tube(end,root,.008,.004,stalk,4);tube(root,add(root,[0,.075,0]),.018,.012,dead?[.40,.25,.12]:[.82,.76,.24],5);}}}
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)};
}
export const metadata = {
  "id": "tz-agave-americana",
  "scientific": "Agave americana",
  "common": "Blue Agave (Century Plant)",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=AGAM",
  "morphology": "Evergreen blue-green succulent foliage, terminal spines, tall yellow flowering stalk, brown capsules; confirmed by Wildflower Center.",
  "notes": "Original artistic approximation of spiral rosette, recurved thick blades, marginal teeth, branched inflorescence and capsules. Fall represents rare reproductive maturity, not seasonal flowering; dry represents post-flowering senescence. No county nativity assertion.",
  "triangleCounts": {
    "leafy": {
      "high": 7106,
      "medium": 3562,
      "low": 1602
    },
    "young": {
      "high": 7106,
      "medium": 3562,
      "low": 1602
    },
    "mature": {
      "high": 7106,
      "medium": 3562,
      "low": 1602
    },
    "fall": {
      "high": 9174,
      "medium": 4982,
      "low": 2536
    },
    "dry": {
      "high": 9174,
      "medium": 4982,
      "low": 2536
    }
  },
  "tests": {
    "smokeCases": 15,
    "seed": 42,
    "variationSeed": 73,
    "repeatability": true,
    "finite": true,
    "bounds": true,
    "colors": true,
    "baseCases": 75,
    "developmentCases": 150,
    "matureComparisonCases": 75,
    "matureComparisonFailures": 0,
    "validationErrors": [],
    "budgetWarnings": []
  },
  "stageLabels": {
    "leafy": "Vegetative rosette",
    "young": "Juvenile rosette",
    "mature": "Mature rosette",
    "fall": "Rare flowering adult",
    "dry": "Post-flowering senescence"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Installation begins with fewer, shorter, more erect spiral leaves; additional outer leaves and recurvature develop as the rosette expands. Reproductive stalk and terminal senescence are restricted to mature development because this is monocarpic. Offsets are omitted to preserve the original mature asset; leaf counts and transition thresholds are artistic estimates. At development 1 the original arithmetic and geometry are retained.",
  "growthProfile": {
    "scientific": "Agave americana",
    "habit": "Slow-growing evergreen succulent with a basal spiral rosette; monocarpic, capable of offsets",
    "reference": {
      "height": [
        6,
        10
      ],
      "spread": [
        6,
        10
      ],
      "foliage": null
    },
    "design": {
      "height": 6,
      "spread": 8,
      "initialHeight": 1,
      "initialSpread": 1.5,
      "heightYears": 10,
      "spreadYears": 10
    },
    "sources": [
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/agave-americana/"
      ]
    ],
    "note": "Extension lists 6–10 ft height and width and a separate 15–30 ft or taller reproductive stalk. Design dimensions describe vegetative landscape form; installation dimensions and ten-year size targets are estimates, not flowering predictions. Wildflower Center link retained in primary but not independently verified in this run."
  },
  "ready": true
};
