export function buildSpecies(seed=42,stage='mature',detail='high'){
let s=seed>>>0;const rand=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
const p=[],n=[],c=[],D=detail==='high'?12:detail==='medium'?8:5;
const add=(a,b)=>a.map((v,i)=>v+b[i]), mul=(a,k)=>a.map(v=>v*k), sub=(a,b)=>add(a,mul(b,-1)), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,d,col){const normal=unit(cross(sub(b,a),sub(d,a)));if(!Math.hypot(...normal))return;for(const v of [a,b,d]){p.push(...v);n.push(...normal);c.push(...col);}}
function tube(points,radii,col,k=D){for(let j=0;j<points.length-1;j++){const axis=unit(sub(points[j+1],points[j])),u=unit(cross(axis,Math.abs(axis[1])>.9?[1,0,0]:[0,1,0])),v=cross(axis,u);const ring=(i,t)=>add(points[i],mul(add(mul(u,Math.cos(t)),mul(v,Math.sin(t))),radii[i]));for(let i=0;i<k;i++){let a=i*2*Math.PI/k,b=(i+1)*2*Math.PI/k;tri(ring(j,a),ring(j,b),ring(j+1,b),col);tri(ring(j,a),ring(j+1,b),ring(j+1,a),col);}}}
const dry=stage==='dry',fall=stage==='fall',young=stage==='young', bloom=stage==='mature',scale=young?.55:1;
const green=fall?[.43,.39,.16]:[.20,.43,.28],stem=dry?[.48,.32,.19]:[.29,.39,.19],red=[.76,.10,.14],yellow=[.98,.78,.22];
function leaflet(base,angle,len){const u=[Math.cos(angle),0,Math.sin(angle)],v=[-u[2],0,u[0]],center=add(base,add(mul(u,len*.52),[0,.012,0]));let rim=[];for(let i=0;i<D*2;i++){let t=i*Math.PI/D, lob=1+.16*Math.cos(5*t);rim.push(add(center,add(mul(u,Math.cos(t)*len*.49*lob),add(mul(v,Math.sin(t)*len*.36*lob),[0,-.009*Math.abs(Math.sin(t)),0]))));}for(let i=0;i<rim.length;i++){tri(center,rim[i],rim[(i+1)%rim.length],green);tri(center,rim[(i+1)%rim.length],rim[i],mul(green,.85));}}
for(let i=0;i<(young?7:13);i++){let a=i*2.399+rand()*.5,L=(.13+rand()*.12)*scale,h=(.12+rand()*.18)*scale,base=[Math.cos(a)*L,h,Math.sin(a)*L];tube([[0,0,0],base],[.0025,.0015],stem,5);if(!dry)for(let j=-1;j<=1;j++)leaflet(base,a+j*.95,(.045+rand()*.035)*scale);}
if(bloom||fall||dry){for(let i=0;i<(detail==='low'?4:7);i++){let a=i*2.399+rand(),h=.38+rand()*.32,r=.12+rand()*.15,top=[r*Math.cos(a),h,r*Math.sin(a)],neck=add(top,[.045*Math.cos(a),-.035,.045*Math.sin(a)]);tube([[0,0,0],[top[0]*.35,h*.55,top[2]*.35],top,neck],[.003,.0025,.0018,.0012],stem,5);if(!dry)for(let j=-1;j<=1;j++)leaflet([top[0]*.5,h*.55,top[2]*.5],a+j, .045);
for(let k=0;k<5;k++){let t=k*2*Math.PI/5+a,u=[Math.cos(t),0,Math.sin(t)],v=[-u[2],0,u[0]];const at=(r,y,w=0)=>add(neck,add(mul(u,r),add([0,y,0],mul(v,w))));
if(bloom){tube([at(.012,-.023),at(.017,.003),at(.021,.033),at(.029,.046)],[.008,.006,.003,.0015],red,D);tri(at(.006,-.008),at(.032,-.033,-.009),at(.047,-.041),red);tri(at(.006,-.008),at(.047,-.041),at(.032,-.033,.009),red);tube([at(.012,-.017),at(.014,-.034),at(.017,-.042)],[.008,.009,.009],yellow,D);for(let j=0;j<3;j++)tube([at(.004,-.019,j*.002),at(.005,-.053-rand()*.009,j*.002)],[.0007,.0011],yellow,4);}
else tube([at(.004,0),at(.011,.023),at(.016,.045)],[.003,.005,.001],fall?[.44,.40,.18]:stem,5);
}}}
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)};
}

export const metadata={
  "id": "tz-aquilegia-canadensis",
  "scientific": "Aquilegia canadensis",
  "common": "Eastern Red Columbine",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=AQCA",
  "morphology": "Rounded lobed compound foliage, nodding red and yellow flowers with five upward spurs, clustered stamens and upright follicles.",
  "notes": [
    "Primary profile not independently retrieved in this run. Morphology based on prior research: Flora of North America and NC State Extension https://plants.ces.ncsu.edu/plants/aquilegia-canadensis/",
    "Original stylized geometry; simplified leaflet lobes, floral tubes and follicles; stages illustrative."
  ],
  "triangleCounts": {
    "leafy": {
      "high": 2002,
      "medium": 1378,
      "low": 910
    },
    "young": {
      "high": 1078,
      "medium": 742,
      "low": 490
    },
    "mature": {
      "high": 8330,
      "medium": 5970,
      "low": 2790
    },
    "fall": {
      "high": 3920,
      "medium": 2960,
      "low": 1670
    },
    "dry": {
      "high": 1040,
      "medium": 1040,
      "low": 650
    }
  },
  "tests": [
    "15 stage/LOD smoke tests seed 42",
    "finite equal buffers, positive bounds, RGB range",
    "seed repeatability and variation"
  ],
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Young",
    "mature": "Flowering",
    "fall": "Seed follicles",
    "dry": "Dormant"
  },
  "framing": "bounds",
  "ready": true
};
