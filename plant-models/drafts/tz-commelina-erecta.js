export function buildSpecies(seed=42,stage='mature',detail='high'){
let s=seed>>>0;const rnd=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
const p=[],n=[],c=[],T=Math.PI*2,L=detail==='high'?3:detail==='medium'?2:1;
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,d,col){let v=unit(cross(sub(b,a),sub(d,a)));if(Math.hypot(...v)<.9)return;for(const q of [a,b,d]){p.push(...q);n.push(...v);c.push(...col)}}
function sheet(a,b,d,e,col){tri(a,b,d,col);tri(a,d,e,col);tri(a,d,b,col);tri(a,e,d,col)}
function stem(a,b,r,col){let w=unit(sub(b,a)),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),k=L+4;for(let i=0;i<k;i++){let ring=(o,j,rr)=>add(o,add(mul(u,rr*Math.cos(T*j/k)),mul(v,rr*Math.sin(T*j/k))));let x=ring(a,i,r),y=ring(a,i+1,r),z=ring(b,i+1,r*.8),h=ring(b,i,r*.8);tri(x,y,z,col);tri(x,z,h,col)}}
const dry=stage==='dry',fall=stage==='fall',scale=stage==='young'?.55:1,wood=dry?[.48,.34,.19]:[.32,.52,.23];
function blade(o,az,len,width,col,rise=.25){let d=[Math.cos(az),rise,Math.sin(az)],side=[-Math.sin(az),0,Math.cos(az)],prev;for(let i=0;i<=L*2+3;i++){let t=i/(L*2+3),w=width*(.03+.97*Math.pow(Math.sin(Math.PI*t),.8))*(1.15-.3*t),mid=add(o,add(mul(d,len*t),[0,len*(.24*Math.sin(Math.PI*t)-.23*t*t),0])),row=[add(mid,add(mul(side,w),[0,-w*.35,0])),mid,add(mid,add(mul(side,-w),[0,-w*.35,0]))];if(prev)for(let j=0;j<2;j++)sheet(prev[j],row[j],row[j+1],prev[j+1],col);prev=row}}
function petal(o,u,v,len,width,col){let prev;for(let i=0;i<=L*2+3;i++){let t=i/(L*2+3),w=width*(.04+.96*Math.pow(Math.sin(Math.PI*t),.65)),m=add(o,add(mul(u,len*t),[0,.003*Math.sin(Math.PI*t),0])),row=[add(m,mul(v,w)),m,add(m,mul(v,-w))];if(prev)for(let j=0;j<2;j++)sheet(prev[j],row[j],row[j+1],prev[j+1],col);prev=row}}
function flower(o,az,fruit){let f=[Math.cos(az),0,Math.sin(az)],side=[-f[2],0,f[0]],tip=add(o,[0,.018,0]);blade(o,az-.24,.035,.010,[.27,.49,.19],.15);blade(o,az+.24,.035,.010,[.35,.55,.23],.15);stem(o,tip,.001,wood);if(fruit){stem(tip,add(tip,[0,.009,0]),.003,[.55,.43,.24]);return}for(let sign of [-1,1]){let u=unit(add(mul(side,sign*.72),[0,.68,0]));petal(tip,u,unit(cross(f,u)),.019,.0095,[.10,.32,.94])}petal(tip,[0,-1,0],side,.006,.0025,[.85,.88,.93]);for(let j=0;j<6;j++){let end=add(tip,add(mul(side,(j-2.5)*.002),[0,.004+(j%2)*.003,0]));end=add(end,mul(f,.008));stem(tip,end,.00035,[.91,.76,.18]);stem(end,add(end,[0,.0015,0]),.0008,[1,.82,.12])}}
for(let i=0;i<8;i++){let az=i*2.399+rnd()*.4,R=(.18+rnd()*.27)*scale,H=(.25+rnd()*.37)*scale,prev=[0,.005,0];for(let j=1;j<=7;j++){let t=j/7,a=az+.18*Math.sin(j+i),at=[R*t*Math.cos(a),.008+H*Math.pow(t,1.5),R*t*Math.sin(a)];stem(prev,at,.003*scale*(1-.65*t),wood);let d=a+(j%2?1.45:-1.45);const retain=rnd(),shade=rnd(),green=rnd(),length=rnd(),bloom=rnd();if(!dry&&(!fall||retain>.35)){let co=fall?[.57,.55,.22]:[.20+shade*.09,.42+green*.15,.18];stem(add(at,[0,-.009*scale,0]),at,.004*scale,co);let len=(.065+length*.065)*scale;blade(at,d,len,.013*scale*(1-.25*t),co)}if(j>=5&&((stage==='mature'&&bloom<.7)||(fall&&bloom<.5)))flower(at,d,fall);prev=at}}
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)}
}

export const metadata = {
  "id": "tz-commelina-erecta",
  "scientific": "Commelina erecta",
  "common": "Dayflower",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=COER",
  "morphology": [
    "Ascending to spreading herb with alternate sheathing lanceolate leaves, folded green spathes, two conspicuous blue petals and a small pale third petal."
  ],
  "notes": [
    "Wildflower Center profile is the assigned reference; live source verification pending. Stem curvature, density, seasonal colors and simplified reproductive structures are artistic approximations. Eight shoots are retained across all LODs to preserve the spreading silhouette; tessellation alone changes. Paired converging spathe surfaces and reduced lower petal approximate the folded bract and unequal corolla. Upper leaves taper in width toward shoot tips; seasonal random draws are now fixed per node to preserve shoot architecture across stages; smoke testing remains pending.",
    "Runtime smoke tests passed for all stage/LOD combinations, finite matching buffers, triangle alignment and seed behavior."
  ],
  "triangleCounts": {
    "leafy": {
      "high": 5600,
      "medium": 4480,
      "low": 3360
    },
    "young": {
      "high": 5600,
      "medium": 4480,
      "low": 3360
    },
    "mature": {
      "high": 14272,
      "medium": 11456,
      "low": 8640
    },
    "fall": {
      "high": 6030,
      "medium": 4820,
      "low": 3610
    },
    "dry": {
      "high": 784,
      "medium": 672,
      "low": 560
    }
  },
  "tests": {
    "smokeCases": 15,
    "seedRepeatability": true,
    "seedVariation": true
  },
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Young",
    "mature": "Flowering",
    "fall": "Fruiting",
    "dry": "Dry stems"
  },
  "framing": "bounds",
  "ready": true
};
