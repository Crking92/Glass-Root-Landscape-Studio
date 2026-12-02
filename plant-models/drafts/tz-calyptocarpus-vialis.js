export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
let s=seed>>>0;const r=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],pi=Math.PI,L=detail==='high'?2:detail==='medium'?1:0;
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));for(const v of [a,b,c]){P.push(...v);N.push(...n);C.push(...col)}}
function sheet(a,b,c,col){tri(a,b,c,col);tri(c,b,a,col.map(v=>v*.85))}
function tube(a,b,w,v,col,k=4){const d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),z=cross(d,u);for(let i=0;i<k;i++){const off=j=>add(mul(u,Math.cos(j*2*pi/k)),mul(z,Math.sin(j*2*pi/k))),A=add(a,mul(off(i),w)),B=add(a,mul(off(i+1),w)),D=add(b,mul(off(i),v)),E=add(b,mul(off(i+1),v));tri(A,D,B,col);tri(B,D,E,col)}}
const dry=stage==='dry',fall=stage==='fall',young=stage==='young',wood=dry?[.38,.29,.17]:[.25,.39,.13];
function leaf(a,ang){const l=.016+r()*.016,w=l*(.34+r()*.12),d=[Math.cos(ang),.12+r()*.4,Math.sin(ang)],u=[-Math.sin(ang),0,Math.cos(ang)],base=add(a,mul(d,.005)),g=.8+r()*.2,col=fall?[.31*g,.43*g,.12]:[.20*g,.49*g,.13*g];tube(a,base,.00065,.00045,wood);let steps=[4,6,10][L];for(let side of [-1,1]){let prev=base,mid=base;for(let j=1;j<=steps;j++){const t=j/steps,m=add(base,mul(d,l*t)),width=w*Math.pow(Math.sin(pi*t),.72)*(1.25-.55*t)*(j%2?.78:1),edge=add(add(m,mul(u,side*width)),[0,-width*.16,0]);if(j===steps){sheet(mid,prev,m,col)}else{if(j>1)sheet(mid,prev,edge,col);sheet(mid,edge,m,col)}prev=edge;mid=m;} }if(L>0)tube(base,add(base,mul(d,l*.92)),.00032,.00012,[.38,.56,.19],3)}
function head(a,fruit){const b=add(a,[0,.014+r()*.018,0]);tube(a,b,.0008,.00065,wood);const rad=.0024,center=add(b,[0,.0015,0]);for(let i=0;i<8;i++){const q=i*pi/4,t=(i+1)*pi/4,A=add(b,[rad*Math.cos(q),0,rad*Math.sin(q)]),B=add(b,[rad*Math.cos(t),0,rad*Math.sin(t)]);tri(A,center,B,fruit?[.32,.23,.12]:[.88,.55,.025]);tri(b,A,B,[.29,.43,.12])}if(fruit){for(let i=0;i<5;i++){const q=i*2*pi/5,p=add(center,[.0017*Math.cos(q),0,.0017*Math.sin(q)]);tube(p,add(p,[.001*Math.cos(q),.004,.001*Math.sin(q)]),.00035,.00008,[.53,.39,.21],3)}return}const rays=4+Math.floor(r()*4);for(let i=0;i<rays;i++){const q=i*2*pi/rays,d=[Math.cos(q),0,Math.sin(q)],u=[-Math.sin(q),0,Math.cos(q)],p=add(center,mul(d,.0018)),m=add(p,mul(d,.0027)),tip=add(m,mul(d,.0012));sheet(p,add(m,mul(u,.0011)),tip,[.98,.76,.035]);sheet(p,tip,add(m,mul(u,-.0011)),[.99,.83,.05])}for(let i=0;i<[5,10,15][L];i++){const q=i*2.39996,rr=.0019*Math.sqrt((i+.5)/[5,10,15][L]),p=add(center,[rr*Math.cos(q),0,rr*Math.sin(q)]);tube(p,add(p,[0,.0012,0]),.00028,.0004,[.99,.67,.035],3)}}
const count=Math.max(3,Math.round([9,15,23][L]*(.22+.78*development))),scale=young?.65:1;
for(let i=0;i<count;i++){let ang=i*2.39996+r()*.6,a=[0,.004,0],len=(.12+r()*.14)*scale;const nodes=Math.max(3,Math.round((5+Math.floor(r()*3))*(.5+.5*development)));for(let j=1;j<=nodes;j++){const t=j/nodes,dist=len*t, b=[Math.cos(ang)*dist,.007+(.025+r()*.045)*Math.sin(t*pi*.7)*scale,Math.sin(ang)*dist];tube(a,b,.0015,.001,wood);if(!dry||r()<.15){leaf(b,ang+pi/2+r()*.5);leaf(b,ang-pi/2-r()*.5)}if(j>2&&((stage==='mature'&&r()<.32)||(young&&r()<.12)||(fall&&r()<.25)||(dry&&r()<.12)))head(b,fall||dry);if(j===3&&!dry&&(development>=.5||i%2===0)){const q=ang+(i%2?1:-1)*.9,c=add(b,[.035*Math.cos(q),.025,.035*Math.sin(q)]);tube(b,c,.001,.0006,wood);leaf(c,q+1.2);leaf(c,q-1.2)}a=b;ang+=(r()-.5)*.4}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata = {
  "id": "tz-calyptocarpus-vialis",
  "scientific": "Calyptocarpus vialis",
  "common": "Horseherb",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=CAVI2",
  "morphology": "Creeping mat, opposite toothed triangular leaves, tiny yellow heads with few rays and multiple disk florets; dry awned fruits. https://plants.ces.ncsu.edu/plants/calyptocarpus-vialis/ https://txmg.org/hendersonmg/plant-library/horseherb/",
  "notes": "Queue primary link retained but not independently retrieved. Original procedural interpretation; branch density, leaf curvature, stage transitions and colors illustrative. Fine hairs and underground structures omitted; dry stage represents stress dormancy, not obligatory winter dieback.",
  "triangleCounts": {
    "leafy": {
      "high": 29160,
      "medium": 12180,
      "low": 4536
    },
    "young": {
      "high": 31968,
      "medium": 13392,
      "low": 5058
    },
    "mature": {
      "high": 31792,
      "medium": 13980,
      "low": 5152
    },
    "fall": {
      "high": 32094,
      "medium": 14010,
      "low": 5598
    },
    "dry": {
      "high": 4180,
      "medium": 2070,
      "low": 1086
    }
  },
  "tests": {
    "baseCases": 75,
    "developmentCases": 150,
    "matureEquality": 75,
    "warnings": 0
  },
  "stageLabels": {
    "leafy": "Green mat",
    "young": "Young spreading growth",
    "mature": "Yellow flowers",
    "fall": "Fruiting mat",
    "dry": "Dormant runners"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development increases creeping stem count, nodes and lateral branching while retaining opposite toothed leaves and seasonal yellow heads.",
  "growthProfile": {
    "scientific": "Calyptocarpus vialis",
    "habit": "Sprawling perennial groundcover forming mats by rooting runners",
    "reference": {
      "height": [
        0.5,
        1
      ],
      "spread": [
        1,
        1
      ],
      "foliage": null
    },
    "design": {
      "height": 0.5,
      "spread": 2,
      "initialHeight": 0.167,
      "initialSpread": 0.4,
      "heightYears": 1,
      "spreadYears": 3
    },
    "sources": [
      [
        "Wildflower Center, Comal County specimen",
        "https://www.wildflower.org/herbaria/show.php?id=435"
      ],
      [
        "Austin Watershed Protection",
        "https://www.austintexas.gov/watershed-protection/plant-guide/horseherb"
      ],
      [
        "Texas A&M AgriLife Master Gardeners, Henderson County",
        "https://txmg.org/hendersonmg/plant-library/horseherb/"
      ]
    ],
    "note": "Henderson County guide gives 6–12 inches height and a representative 12-inch spread; Austin lists 8–10 inches and 1 foot spread. Comal County specimen documents 20–60 cm sprawling stems, not colony diameter. Chosen 6-inch height is at lower end of guide range; 2-ft patch is an editable coverage allowance rather than a biological limit. Stock size and timing are estimates; mowing, rooting and competition are not dynamically simulated."
  }
};
