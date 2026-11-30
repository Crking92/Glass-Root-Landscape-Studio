// Original procedural False Boneset mesh; MIT.
export function buildSpecies(seed=42,stage='mature',detail='high'){
let state=seed>>>0;const rand=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296);
const P=[],N=[],C=[],lod=['high','medium','low'].indexOf(detail),dry=stage==='dry',fall=stage==='fall',young=stage==='young',flower=stage!=='leafy';
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,s)=>a.map(v=>v*s),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rad=(a,r,y=0)=>[Math.cos(a)*r,y,Math.sin(a)*r];
function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(!Math.hypot(...n))return;P.push(...a,...b,...c);N.push(...n,...n,...n);C.push(...col,...col,...col)}
function tube(a,b,r,s,col,k=[7,5,4][lod]){const d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=cross(d,u);for(let i=0;i<k;i++){const off=j=>add(mul(u,Math.cos(j*2*Math.PI/k)),mul(v,Math.sin(j*2*Math.PI/k)));const x=off(i),z=off(i+1),A=add(a,mul(x,r)),B=add(a,mul(z,r)),D=add(b,mul(x,s)),E=add(b,mul(z,s));tri(A,B,D,col);tri(B,E,D,col)}}
const stem=dry?[.42,.30,.17]:[.27,.39,.17],green=fall?[.43,.43,.18]:[.25,.43,.16];
function leaf(p,a,len){const tip=add(p,rad(a,len,.025)),side=rad(a+Math.PI/2,len*.13),mid=add(p,rad(a,len*.42,.019)),ridge=add(mid,[0,.004,0]),l=add(mid,side),r=sub(mid,side);tri(p,l,ridge,green);tri(l,tip,ridge,green);tri(p,ridge,r,mul(green,.85));tri(ridge,tip,r,mul(green,.85));}
function head(p){const h=young?.008:.015; tube(p,add(p,[0,h,0]),.0025,.004,fall||dry?[.48,.34,.18]:[.44,.49,.25]);if(young)return;for(let j=0;j<[12,8,5][lod];j++){const a=j*2.399,base=add(p,rad(a,.003,h*.8)),tip=add(base,rad(a,fall||dry?.009:.003,fall||dry?.012:.009));tube(base,tip,fall||dry?.00035:.0008,.00022,fall||dry?[.83,.78,.62]:[.94,.91,.72],3);}}
for(let i=0;i<[12,8,5][lod];i++){const a=i*2.399+rand()*.4,H=(.65+rand()*.45)*(young?.72:1),lean=.08+rand()*.14;let prev=rad(a,.025);for(let j=1;j<=12;j++){const t=j/12,p=rad(a,.025+lean*t*t,H*t);tube(prev,p,.0035*(1-.8*t),.0035*(1-.8*t)-.0001,stem);if(!dry&&j<11)leaf(p,a+j*2.399,.065*(1-.65*t)*(.8+rand()*.4));if(j>=7&&flower){const az=a+j*2.399,b=add(p,rad(az,.07*(1-t)+.025,.06));tube(p,b,.0013,.00065,stem);if(!dry)leaf(p,az,.032);for(let k=0;k<[5,4,3][lod];k++){const q=add(b,rad(az+k*2.399,.012+rand()*.025,.025+rand()*.035));tube(b,q,.0007,.00035,stem,4);head(q)}}prev=p;}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}
export const metadata = {
  "id": "tz-brickellia-eupatorioides",
  "scientific": "Brickellia eupatorioides",
  "common": "False Boneset",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=BREU",
  "morphology": "Upright branching perennial with alternate narrow lanceolate leaves, clustered cream disk-only heads and pale bristly pappus.",
  "notes": "Wildflower Center species gallery indexed at https://www.wildflower.org/collections/collection.php?collection=er32&pagecount=50&start=250 ; profile morphology not directly retrieved. Original stylized geometry; leaf margins, floret counts and pappus simplified; stages illustrative.",
  "triangleCounts": {
    "leafy": {
      "high": 2496,
      "medium": 1280,
      "low": 680
    },
    "young": {
      "high": 11712,
      "medium": 5408,
      "low": 2480
    },
    "mature": {
      "high": 37632,
      "medium": 14624,
      "low": 5180
    },
    "fall": {
      "high": 37632,
      "medium": 14624,
      "low": 5180
    },
    "dry": {
      "high": 36864,
      "medium": 14112,
      "low": 4860
    }
  },
  "tests": "15 stage/LOD finite matching Float32Array and RGB checks; exact seed repeatability and seed variation passed.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Buds",
    "mature": "Cream disk florets",
    "fall": "Bristly seed heads",
    "dry": "Dry stems"
  },
  "framing": "bounds",
  "ready": true
};
