// Original MIT procedural red pricklypoppy.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),dc=(m,start)=>age===1?m:Math.max(start,Math.round(start+(m-start)*age));
let s=seed>>>0;const r=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],pi=Math.PI,L={high:2,medium:1,low:0}[detail],dry=stage==='dry',fall=stage==='fall',young=stage==='young';
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,c,col){let n=unit(cross(sub(b,a),sub(c,a)));if(!Math.hypot(...n))return;for(let v of [a,b,c]){P.push(...v);N.push(...n);C.push(...col)}}
function sheet(a,b,c,col){tri(a,b,c,col);tri(a,c,b,col)}
function tube(a,b,w,v,col,k=5){let d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),z=cross(d,u);for(let i=0;i<k;i++){let off=j=>add(mul(u,Math.cos(j*2*pi/k)),mul(z,Math.sin(j*2*pi/k))),A=add(a,mul(off(i),w)),B=add(a,mul(off(i+1),w)),D=add(b,mul(off(i),v)),E=add(b,mul(off(i+1),v));tri(A,B,D,col);tri(B,E,D,col)}}
const stem=dry?[.48,.38,.24]:[.36,.49,.40],spine=dry?[.64,.48,.29]:[.75,.72,.43],vein=[.65,.75,.67];
function leaf(a,ang,len){let d=[Math.cos(ang),.12+r()*.22,Math.sin(ang)],u=[-Math.sin(ang),0,Math.cos(ang)],col=fall?[.48,.48,.28]:[.25+r()*.08,.43+r()*.08,.39+r()*.06],steps=12;let prev=a,edges=[a,a];for(let j=1;j<=steps;j++){let t=j/steps,m=add(a,add(mul(d,len*t),[0,-len*.24*t*t,0])),w=len*.24*Math.sin(pi*t)**.65*(j%2?.27:1);for(let k=0;k<2;k++){let side=k?1:-1,b=add(m,add(mul(u,w*side),mul(d,j%2?0:len*.035)));sheet(prev,edges[k],b,col);sheet(prev,b,m,col);if(j%2===0&&j<steps){tube(b,add(b,add(mul(u,side*.007),mul(d,.005))),.00065,0,spine,3);if(L>0)tube(m,b,.00045,.00015,vein,3)}edges[k]=b}tube(prev,m,.00065,.00035,vein,3);prev=m}}
function capsule(a,bud){let h=bud?.018:.036,w=bud?.007:.0075,col=dry?[.55,.39,.22]:fall?[.48,.49,.28]:[.36,.51,.39],k=6+L*2;for(let j=0;j<5;j++){let t=j/5,t2=(j+1)/5,rad=t=>w*(.25+.75*Math.sin(pi*t));tube(add(a,[0,h*t,0]),add(a,[0,h*t2,0]),rad(t),rad(t2),col,k);for(let i=0;i<k;i++){let q=i*2*pi/k+j*.7,base=add(a,[rad(t)*Math.cos(q),h*t,rad(t)*Math.sin(q)]);tube(base,add(base,[.005*Math.cos(q),.002,.005*Math.sin(q)]),.0008,0,spine,3)}}if(bud)for(let i=0;i<3;i++){let q=i*2*pi/3;tube(add(a,[w*.3*Math.cos(q),h*.8,w*.3*Math.sin(q)]),add(a,[w*.7*Math.cos(q),h+.007,w*.7*Math.sin(q)]),.0015,0,col,4)}}
function flower(a){let radius=.035+r()*.009,rot=r()*pi,rose=.62+r()*.2;for(let i=0;i<6;i++){let q=rot+i*pi/3,rows=3+L*2,cols=4+L*2;const pt=(j,k)=>{let t=j/rows,v=k/cols*2-1,ang=q+v*(.64+.12*t),rr=.004+radius*t;return add(a,[rr*Math.cos(ang),.016*t*t+.002*Math.sin(k*2.7+i)*t*t,rr*Math.sin(ang)])};for(let j=0;j<rows;j++)for(let k=0;k<cols;k++){let c=[.94,rose+.12*j/rows,.83+.1*j/rows];sheet(pt(j,k),pt(j+1,k),pt(j+1,k+1),c);sheet(pt(j,k),pt(j+1,k+1),pt(j,k+1),c)}}for(let i=0;i<[30,75,150][L];i++){let q=i*2.39996,rr=.002+.009*Math.sqrt(r()),p=add(a,[rr*Math.cos(q),0,rr*Math.sin(q)]),b=add(p,[.002*Math.cos(q),.008+r()*.005,.002*Math.sin(q)]);tube(p,b,.00045,.00045,[.91,.65,.15],3);tube(b,add(b,[0,.002,0]),.0011,.0007,[.98,.75,.19],4)}tube(a,add(a,[0,.012,0]),.003,.003,[.42,.36,.19],6)}
let h=(.48+r()*.23)*(young?.65:1),main=[0,0,0],rot=r()*pi*2;const nodes=dc(9,3);for(let j=1;j<=nodes;j++){let t=j/nodes,b=[.04*t*t*Math.cos(rot),h*t,.04*t*t*Math.sin(rot)];tube(main,b,.006*(1-.7*(t-1/nodes)),.006*(1-.7*t),stem,6);if(!dry&&(!fall||j%3===0))leaf(main,rot+j*2.4,(.16-.085*t)*(young?.8:1));if(j%2===0)tube(b,add(b,[.006*Math.cos(j),.003,.006*Math.sin(j)]),.001,0,spine,3);if(j>=4&&j<=8&&j%2===0){let q=rot+j*2.4,tip=add(b,[.14*Math.cos(q),h*(.24+r()*.12),.14*Math.sin(q)]),mid=add(mul(add(b,tip),.5),[0,.025,0]);tube(b,mid,.003,.002,stem,5);tube(mid,tip,.002,.0015,stem,5);if(!dry&&!fall){leaf(mid,q+.8,.085);leaf(add(mul(add(mid,tip),.5),[0,0,0]),q-1,.055)}if(stage==='mature')flower(tip);else if(fall||dry||young)capsule(tip,young)}main=b}if(stage==='mature')flower(main);else if(fall||dry||young)capsule(main,young);if(!dry&&!fall)for(let i=0;i<dc(5,2);i++)leaf([0,.025,0],rot+i*2*pi/5,.16*(young?.8:1));return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}}

export const metadata={
  "id": "tz-argemone-sanguinea",
  "scientific": "Argemone sanguinea",
  "common": "Red Pricklypoppy",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ARSA4",
  "morphology": "https://www.worldfloraonline.org/taxon/wfo-0000547094 ; https://stxflora.org/prickly-poppy/ ; https://www.texaswildbuds.com/argemone-sanguinea.html",
  "notes": "Primary profile retained from queue, not independently retrieved. Regional flora supports erect branching habit, deeply lobed lower leaves, pale veins, prickles, white to lavender flowers, numerous stamens and prickly ellipsoid capsules. Rose-pink color represents documented regional variation; six petals, simplified stamens at lower LOD, branch arrangement, retained dry stems and stage transitions are artistic choices. No imported assets. Annual or perennial according to Kew; seed recruitment, no documented continuous clonal mat. Seasonal development within a growing cycle, not accumulation of woody perennial growth. No colony overlay.",
  "triangleCounts": {
    "leafy": {
      "high": 5260,
      "medium": 5260,
      "low": 4060
    },
    "young": {
      "high": 6308,
      "medium": 6108,
      "low": 4708
    },
    "mature": {
      "high": 19084,
      "medium": 12388,
      "low": 6940
    },
    "fall": {
      "high": 1942,
      "medium": 1742,
      "low": 1362
    },
    "dry": {
      "high": 1180,
      "medium": 980,
      "low": 780
    }
  },
  "tests": "75 base, 150 development and 75 exact mature buffer comparisons passed in connector evaluator. Visual and browser review pending.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Young buds",
    "mature": "Rose flowers",
    "fall": "Seed capsules",
    "dry": "Dry capsules"
  },
  "framing": "bounds",
  "ready": true,
  "architectureNote": "Progressive stem nodes, lateral flowering branches and basal leaves; exact mature buffers retained.",
  "growthProfile": {
    "scientific": "Argemone sanguinea",
    "habit": "Erect herb, annual or perennial, one or few branching prickly stems",
    "reference": {
      "height": [
        1.3333333333333333,
        4
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 2.5,
      "spread": 1.5,
      "initialHeight": 0.35,
      "initialSpread": 0.3,
      "heightYears": 0.5,
      "spreadYears": 0.5
    },
    "sources": [
      [
        "Texas Wildbuds",
        "https://texaswildbuds.com/argemone-sanguinea.html"
      ],
      [
        "Kew POWO",
        "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:18865-2/general-information"
      ],
      [
        "South Texas Flora",
        "https://stxflora.org/prickly-poppy/"
      ]
    ],
    "note": "Texas Wildbuds reports 16–48 inch stems; spread unverified. Existing 2.5 x 1.5 ft design retained. Stock size and half-year establishment are estimates within a growing cycle; not multiyear survival predictions. Existing regional eligibility unchanged; BONAP not rechecked."
  },
  "growthArchitecture": true
};
