// Original procedural geometry, MIT.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
let s=seed>>>0;const R=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296),D={high:3,medium:2,low:1}[detail]||2,P=[],N=[],C=[];
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a));if(Math.hypot(...n)<1e-12)return;n=unit(n);P.push(...a,...b,...c);N.push(...n,...n,...n);C.push(...col,...col,...col)}
function quad(a,b,c,d,col){tri(a,b,c,col);tri(a,c,d,col)}
function tube(a,b,r,t,col,k=D+3){let u=unit(sub(b,a)),v=unit(cross(u,Math.abs(u[1])>.9?[1,0,0]:[0,1,0])),w=cross(u,v);let ring=(p,z,i)=>add(p,add(mul(v,z*Math.cos(i*2*Math.PI/k)),mul(w,z*Math.sin(i*2*Math.PI/k))));for(let i=0;i<k;i++)quad(ring(a,r,i),ring(a,r,i+1),ring(b,t,i+1),ring(b,t,i),col)}
const dry=stage==='dry',fall=stage==='fall',young=stage==='young',stem=dry?[.48,.34,.21]:[.31,.43,.22],green=fall?[.48,.48,.23]:[.19,.43,.20];
function leaf(o,a){let l=.027+R()*.027,u=[Math.cos(a),0,Math.sin(a)],v=[-u[2],0,u[0]],hub=add(o,add(mul(u,.035),[0,.035,0]));tube(o,hub,.0014,.0008,stem);let last;const count=10*(D+1);for(let i=0;i<=count;i++){let t=-2.5+5*i/count,rad=l*(.30+.70*Math.pow(Math.abs(Math.cos(t* Math.PI)),.8))*(.95+.05*Math.cos(i*2.4)),p=add(hub,add(mul(u,rad*Math.cos(t)),add(mul(v,rad*Math.sin(t)),[0,.006*Math.cos(t),0])));if(last){tri(hub,last,p,green);tri(hub,p,last,mul(green,.82))}last=p}}
function flower(o,a){let b=add(o,[Math.cos(a)*.025,.065+R()*.035,Math.sin(a)*.025]);tube(o,b,.0015,.0009,stem);let fruit=fall||dry;for(let j=0;j<5;j++){let t=j*2*Math.PI/5;tri(b,add(b,[.009*Math.cos(t),.009,.009*Math.sin(t)]),add(b,[.009*Math.cos(t+.7),.009,.009*Math.sin(t+.7)]),stem)}
if(fruit){for(let j=0;j<10;j++){let t=j*2*Math.PI/10,p=add(b,[.006*Math.cos(t),.006,.006*Math.sin(t)]);tube(p,add(p,[0,.006,0]),.0025,.0015,[.48,.35,.20],4)}return}
let radius=(.022+R()*.009)*(young?.55:1);for(let j=0;j<5;j++){let angle=j*2*Math.PI/5+a,prev;for(let k=0;k<=D+3;k++){let f=k/(D+3),row=[];for(let m=0;m<=D+2;m++){let z=2*m/(D+2)-1,t=angle+z*.68*Math.sin(f*Math.PI/2),r=.001+radius*f;row.push(add(b,[r*Math.cos(t),.004+.019*f*f+.003*z*z*f,r*Math.sin(t)]))}if(prev)for(let m=0;m<row.length-1;m++){let col=f<.3?[.96,.87,.83]:[.66+.12*f,.045,.31+.15*f];quad(prev[m],row[m],row[m+1],prev[m+1],col);quad(prev[m+1],row[m+1],row[m],prev[m],mul(col,.88))}prev=row}}
tube(b,add(b,[0,.014,0]),.0025,.0018,[.91,.83,.69],6);for(let j=0;j<8+D*3;j++){let t=j*2.4,p=add(b,[.003*Math.cos(t),.007+j*.00035,.003*Math.sin(t)]);tube(p,add(p,[.002*Math.cos(t),.002,.002*Math.sin(t)]),.0007,.0009,[.98,.89,.61],3)}}
for(let i=0;i<Math.max(2,Math.round((4+D*3)*(.24+.76*development)));i++){let a=i*2.39996+R()*.4,len=(.35+R()*.32)*(young?.6:1),h=.045+R()*.075,prev=[0,.005,0];const nodes=Math.max(3,Math.round(3+4*development));for(let j=1;j<=nodes;j++){let t=j/nodes,ang=a+.22*Math.sin(t*4+i),o=[len*t*Math.cos(ang),.008+h*Math.sin(t*2.6),len*t*Math.sin(ang)];tube(prev,o,.003*(1-.65*t),.0025*(1-.65*t),stem);prev=o;if(!dry)leaf(o,ang+(j%2?1:-1)*1.2);if(j>=Math.max(2,Math.ceil(nodes*3/7))&&stage!=='leafy'&&(!young||j===Math.max(2,Math.round(nodes*6/7)))&&(!dry||j%3===0))flower(o,ang+(j%2?1:-1));}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}
export const metadata = {
  "id": "tz-callirhoe-involucrata",
  "scientific": "Callirhoe involucrata",
  "common": "Winecup",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=CAIN2",
  "morphology": "https://www.wildflower.org/gallery/search_image.php?id_photographer=1129&pagecount=50&start=150",
  "notes": "Original spreading stems, alternate deeply palmately lobed leaves, solitary five-petaled magenta cups with pale basal eye and staminal column, segmented dry fruit. Gallery taxon confirmed; profile morphology text not retrieved. Artistic dimensions, density and seasonal persistence; no imported assets.",
  "triangleCounts": {
    "leafy": {
      "high": 9464,
      "medium": 5600,
      "low": 2744
    },
    "young": {
      "high": 18317,
      "medium": 10310,
      "low": 4851
    },
    "mature": {
      "high": 53729,
      "medium": 29150,
      "low": 13279
    },
    "fall": {
      "high": 15769,
      "medium": 10350,
      "low": 5999
    },
    "dry": {
      "high": 3614,
      "medium": 2600,
      "low": 1694
    }
  },
  "tests": {
    "baseCases": 75,
    "developmentCases": 150,
    "matureEquality": 75,
    "warnings": 0
  },
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Early bloom",
    "mature": "Full bloom",
    "fall": "Fruit",
    "dry": "Dry stems"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development increases spreading stem count and leaf-bearing nodes, with more solitary flower sites. Preserve mature deeply lobed leaves, flower cups and fruit geometry.",
  "growthProfile": {
    "scientific": "Callirhoe involucrata",
    "habit": "Trailing perennial with palmately lobed leaves and solitary magenta cup-shaped flowers",
    "reference": {
      "height": [
        0.5,
        1
      ],
      "spread": [
        4,
        5
      ],
      "foliage": null
    },
    "design": {
      "height": 0.75,
      "spread": 4.5,
      "initialHeight": 0.25,
      "initialSpread": 0.5,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=CAIN2"
      ],
      [
        "Austin Watershed Protection",
        "https://www.austintexas.gov/watershed-protection/plant-guide/winecup-perennial"
      ]
    ],
    "note": "Austin reports 6–12 inches height and 4–5 ft spread. Wildflower Center describes trailing habit and possible summer dormancy with regrowth following rain. Stock and timing are editable estimates; root/tuber development and rainfall-driven dormancy not simulated. Retain legacy season states."
  }
};
