// Original procedural Blue Grama mesh; MIT.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
let s=seed>>>0;const rnd=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296);
const P=[],N=[],C=[], tau=Math.PI*2, lod={high:3,medium:2,low:1}[detail]||1;
const dry=stage==='dry', fall=stage==='fall', young=stage==='young', leafy=stage==='leafy';
const add=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]), mul=(a,k)=>a.map(v=>v*k), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,c,col){let n=unit(cross(sub(b,a),sub(c,a)));for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col)}}
function quad(a,b,c,d,col){tri(a,b,c,col);tri(a,c,d,col)}
function tube(a,b,r,t,col){const d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=cross(d,u), k=lod+3;for(let j=0;j<k;j++){const radial=i=>add(mul(u,Math.cos(i*tau/k)),mul(v,Math.sin(i*tau/k)));let x=radial(j),y=radial(j+1);quad(add(a,mul(x,r)),add(a,mul(y,r)),add(b,mul(y,t)),add(b,mul(x,t)),col)}}
const green=dry?[.62,.48,.29]:fall?[.57,.53,.28]:[.31,.43,.32], stem=dry||fall?[.61,.47,.28]:[.38,.49,.31];
const count=Math.max(5,Math.round((lod*16+12)*(.25+.75*development)));
for(let i=0;i<count;i++){const a=rnd()*tau, d=[Math.cos(a),0,Math.sin(a)], w=[-d[2],0,d[0]], root=mul(d,.065*Math.sqrt(rnd())), len=.085+rnd()*.10, rise=.055+rnd()*.065, width=.0014+rnd()*.0018, col=green.map(v=>v*(.85+.15*rnd()));let prev=null;
for(let j=0;j<=lod+4;j++){let t=j/(lod+4),p=add(root,add(mul(d,len*t*t),[0,.003+rise*Math.sin(t*2.1),0])), h=width*(1-t)*.5, row=[add(p,mul(w,h)),add(p,[0,h*.45,0]),add(p,mul(w,-h))];if(prev){quad(prev[0],row[0],row[1],prev[1],col);quad(prev[1],row[1],row[2],prev[2],col);quad(prev[1],row[1],row[0],prev[0],col);quad(prev[2],row[2],row[1],prev[1],col)}prev=row}}
if(!leafy){for(let i=0;i<Math.max(1,Math.round((lod*4+5)*(.24+.76*development)));i++){const a=rnd()*tau,d=[Math.cos(a),0,Math.sin(a)],side=[-d[2],0,d[0]],root=mul(d,.055*rnd()),h=(.25+.15*rnd())*(young?.72:1),tip=add(root,add(mul(d,.025+.035*rnd()),[0,h,0])),mid=add(root,[0,h*.55,0]);tube(root,mid,.0014,.001,stem);tube(mid,tip,.001,.0007,stem);
const heads=rnd()<.65?2:1;for(let k=0;k<heads;k++){const base=add(tip,[0,-k*.027,0]), dir=k?mul(d,-1):d,L=.025+.024*rnd(), n=lod*5+7, headCol=dry||fall?[.66,.50,.30]:young?[.42,.54,.35]:[.40,.48,.37];let prev=base;for(let j=1;j<=n;j++){const t=j/n,p=add(base,add(mul(dir,L*t),[0,.006*Math.sin(t*Math.PI*.85),0]));tube(prev,p,.00065,.0005,stem);prev=p;const q=add(p,add(mul(dir,-.002),[0,-.0055*(.7+.3*Math.sin(t*Math.PI)),0]));const r=add(q,mul(dir,.0025));const b=add(p,mul(side,.0014)),c=add(p,mul(side,-.0014));tri(b,c,q,headCol);tri(b,q,r,headCol);tri(c,r,q,headCol);tri(b,r,c,headCol);if(lod>1){tube(q,add(q,add(mul(dir,-.001),[0,-.002,0])),.00028,.00006,headCol);if(!dry&&!fall&&!young&&j%2===0)tube(q,add(q,[0,-.0025,0]),.00045,.00035,[.72,.65,.34])}}}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata = {
  "id": "tz-bouteloua-gracilis",
  "scientific": "Bouteloua gracilis",
  "common": "Blue Grama",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=BOGR2",
  "morphology": [
    "Southern bunchgrass habit, fine linear foliage, elevated horizontal brushlike inflorescences, tan dormant foliage; confirmed from Wildflower Center profile."
  ],
  "notes": [
    "Original geometry; clump size, branch count, curvature, simplified one-sided spikelets and seasonal colors are artistic approximations. No external assets. Stages illustrative, not calendar predictions."
  ],
  "triangleCounts": {
    "leafy": {
      "high": 3360,
      "medium": 2112,
      "low": 1120
    },
    "young": {
      "high": 22248,
      "medium": 11756,
      "low": 3136
    },
    "mature": {
      "high": 26208,
      "medium": 13596,
      "low": 3136
    },
    "fall": {
      "high": 22248,
      "medium": 11756,
      "low": 3136
    },
    "dry": {
      "high": 22248,
      "medium": 11756,
      "low": 3136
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
    "young": "Young heads",
    "mature": "Mature heads",
    "fall": "Fall",
    "dry": "Dormant"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development increases fine basal blades and flowering culms, preserving horizontal one-sided heads and dormant coloration. Counts illustrative.",
  "growthProfile": {
    "scientific": "Bouteloua gracilis",
    "habit": "Fine-leaved warm-season bunchgrass in southern range, horizontal brushlike inflorescences",
    "reference": {
      "height": [
        1,
        1.1666666666666667
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 1.1666666666666667,
      "spread": 1,
      "initialHeight": 0.25,
      "initialSpread": 0.25,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=BOGR2"
      ],
      [
        "Wildflower Center, regional grass guidance",
        "https://www.wildflower.org/expert/show.php?id=4964"
      ]
    ],
    "note": "Wildflower Center reports 12–14 inches in full flower and southern bunching habit. No separately verified foliage height or clump spread in these references; 1-ft spread is an editable design allowance. Stock sizes and timing are estimates; sod formation, mowing and recruitment not simulated."
  }
};
