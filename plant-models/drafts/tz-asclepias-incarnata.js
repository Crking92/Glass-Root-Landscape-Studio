// Original procedural geometry, MIT. No external assets.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),grow=(a,b)=>Math.round(a+(b-a)*age);

 let state=seed>>>0; const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
 const p=[],n=[],c=[], D={high:3,medium:2,low:1}[detail]||2, dry=stage==='dry', fall=stage==='fall', young=stage==='young', bloom=stage==='mature';
 const add=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]), mul=(a,s)=>a.map(v=>v*s), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], unit=a=>mul(a,1/(Math.hypot(...a)||1)), mix=(a,b,t)=>add(mul(a,1-t),mul(b,t));
 function tri(a,b,d,col){const q=cross(sub(b,a),sub(d,a));if(Math.hypot(...q)<1e-12)return;const v=unit(q);p.push(...a,...b,...d);n.push(...v,...v,...v);c.push(...col,...col,...col);}
 function quad(a,b,d,e,col){tri(a,b,d,col);tri(a,d,e,col);}
 function tube(a,b,r,s,col,k=5+D){const axis=unit(sub(b,a)),u=unit(cross(axis,Math.abs(axis[1])>.9?[1,0,0]:[0,1,0])),v=cross(axis,u);const ring=(o,r,i)=>add(o,add(mul(u,r*Math.cos(i*2*Math.PI/k)),mul(v,r*Math.sin(i*2*Math.PI/k))));for(let i=0;i<k;i++)quad(ring(a,r,i),ring(a,r,i+1),ring(b,s,i+1),ring(b,s,i),col);}
 const stem=dry?[.48,.33,.20]:[.30,.43,.19], leaf=fall?[.55,.43,.22]:[.19,.40,.19];
 function blade(o,ang,len,w,col){const u=[Math.cos(ang),0,Math.sin(ang)],v=[-u[2],0,u[0]],k=3+D*2;let prev;for(let i=0;i<=k;i++){const t=i/k,mid=add(o,add(mul(u,len*t),[0,len*(.23*Math.sin(Math.PI*t)-.20*t*t),0])),width=w*Math.pow(Math.sin(Math.PI*t),.85),ridge=add(mid,[0,width*.19,0]),a=add(mid,mul(v,width)),b=add(mid,mul(v,-width));if(prev){quad(prev[0],a,ridge,prev[1],col);quad(prev[1],ridge,b,prev[2],mul(col,.86));}prev=[a,ridge,b];}}
 function flower(o,phase){const pink=[.75+rnd()*.14,.20+rnd()*.13,.48+rnd()*.12], cream=[.95,.68,.81];for(let j=0;j<5;j++){const a=phase+j*Math.PI*2/5,u=[Math.cos(a),0,Math.sin(a)],v=[-u[2],0,u[0]],at=(r,y,w)=>add(o,add(mul(u,r),add([0,y,0],mul(v,w))));const root=at(.0006,0,0),l=at(.003,-.001,.0017),r=at(.003,-.001,-.0017),tip=at(.0045,-.004,0);tri(root,l,r,pink);tri(l,tip,r,pink);const h=at(.0019,.003,0);quad(at(.001,-.0001,-.0008),at(.003,-.0001,-.0008),at(.003,.002,.0008),h,cream);tri(h,at(.003,.002,.0008),at(.0007,.004,0),cream);}tube(o,add(o,[0,.003,0]),.001,.0007,[.91,.78,.66],5);}
 function umbel(o){const count=8+D*5,phase=rnd()*6.283;for(let j=0;j<count;j++){const t=(j+.5)/count,a=j*2.39996+phase,rad=.021*Math.sqrt(t),end=add(o,[rad*Math.cos(a),.019+.012*Math.sqrt(1-t),rad*Math.sin(a)]);tube(o,end,.00065,.00035,stem,4);if(young){tube(end,add(end,[0,.003,0]),.002,.001,[.63,.35,.48],5);}else flower(end,a);}}
 function pod(o,a){const u=[Math.cos(a),0,Math.sin(a)],v=[-u[2],0,u[0]],col=dry?[.55,.37,.20]:[.48,.49,.23];let prev;for(let i=0;i<=6;i++){const t=i/6,mid=add(o,add(mul(u,.035*t),[0,.092*t,0])),r=.0055*Math.pow(Math.sin(Math.PI*t),.75),ring=Array.from({length:6},(_,j)=>add(mid,add(mul(u,r*Math.cos(j*Math.PI/3)),mul(v,r*Math.sin(j*Math.PI/3)))));if(prev)for(let j=0;j<6;j++)quad(prev[j],prev[(j+1)%6],ring[(j+1)%6],ring[j],col);prev=ring;}}
 const count=grow(1,3+D);for(let i=0;i<count;i++){const a=i*2.39996+rnd()*.5,h=(.92+rnd()*.38)*(young?.75:stage==='leafy'?.83:1),lean=.10+rnd()*.10,base=[Math.cos(a)*.035,0,Math.sin(a)*.035],at=t=>add(base,[Math.cos(a)*lean*t*t,h*t,Math.sin(a)*lean*t*t]);const nodes=grow(4,8+D);for(let j=0;j<nodes;j++){const t=j/nodes,b=(j+1)/nodes;tube(at(t),at(b),.0045*(1-.75*t),.0045*(1-.75*b),stem);if(!dry&&j>0){const angle=a+j*1.57;for(let k=0;k<2;k++){const aa=angle+k*Math.PI,len=(.09+rnd()*.045)*(1-.35*t);const o=at(t),q=add(o,[Math.cos(aa)*.009,0,Math.sin(aa)*.009]);tube(o,q,.0012,.0008,stem,4);blade(q,aa,len,len*.09,leaf);}}}
 for(let j=0;j<grow(1,3);j++){const t=.70+j*.10,aa=a+j*2.1,o=at(t),end=add(o,[Math.cos(aa)*.10,.12,Math.sin(aa)*.10]);tube(o,end,.002,.0008,stem);if(!dry){blade(mix(o,end,.4),aa,.065,.007,leaf);}if(bloom||young)umbel(end);if(fall||dry){pod(end,aa);pod(end,aa+1.2);}}
 if(bloom||young)umbel(at(1));if(fall||dry)pod(at(1),a);
 }
 return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)};
}

export const metadata={
  "id": "tz-asclepias-incarnata",
  "scientific": "Asclepias incarnata",
  "common": "Swamp Milkweed",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ASIN",
  "morphology": "Upright branched perennial with opposite narrow lanceolate leaves, terminal pink umbels, five reflexed petals and pale crown, slender paired follicles.",
  "notes": "Confirmed Wildflower Center profile and https://www.umass.edu/agriculture-food-environment/landscape/publications-resources/weed-identification/swamp-milkweed--asclepias-incarnata and https://mdc.mo.gov/discover-nature/field-guide/swamp-milkweed. Stem count, branching angles, simplified hood geometry, closed persistent pods and seasonal colors are artistic approximations; stages are illustrative, not calendar predictions. No copied assets. Growth retrofit: Development adds upright stems, nodes, opposite leaf pairs and terminal lateral umbels. Existing palette target retained.",
  "triangleCounts": {
    "leafy": {
      "high": 6720,
      "medium": 4150,
      "low": 2304
    },
    "young": {
      "high": 16656,
      "medium": 10630,
      "low": 6048
    },
    "mature": {
      "high": 30456,
      "medium": 19630,
      "low": 11248
    },
    "fall": {
      "high": 9240,
      "medium": 6250,
      "low": 3984
    },
    "dry": {
      "high": 3864,
      "medium": 3010,
      "low": 2256
    }
  },
  "tests": "Repository validator functions: 75 base, 150 developmental; no errors or budget warnings. Visual/browser review pending.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Budding",
    "mature": "Flowering",
    "fall": "Fruiting",
    "dry": "Dormant"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development adds upright stems, nodes, opposite leaf pairs and terminal lateral umbels.",
  "growthProfile": {
    "scientific": "Asclepias incarnata",
    "habit": "Upright wetland perennial with opposite narrow leaves and terminal pink umbels.",
    "reference": {
      "height": [
        0,
        5
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 3.5,
      "spread": 2,
      "initialHeight": 0.5,
      "initialSpread": 0.4,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=ASIN"
      ]
    ],
    "note": "Reference height upper bound; spread unverified. Preserve palette design defaults. No off-footprint recruitment. Stock dimensions and calendar growth durations are illustrative estimates."
  }
};
