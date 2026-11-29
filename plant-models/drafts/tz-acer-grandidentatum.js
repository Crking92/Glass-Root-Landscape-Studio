// Original procedural mesh, MIT. No imported assets.
export function buildSpecies(seed=42,stage='mature',detail='high'){
let s=seed>>>0;const r=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);
const P=[],N=[],C=[], tau=Math.PI*2, add=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]), mul=(a,k)=>a.map(v=>v*k), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], unit=a=>mul(a,1/(Math.hypot(...a)||1));
const tri=(a,b,c,col)=>{let n=unit(cross(sub(b,a),sub(c,a)));for(const v of [a,b,c]){P.push(...v);N.push(...n);C.push(...col);}};
const two=(a,b,c,col)=>{tri(a,b,c,col);tri(c,b,a,col.map(v=>v*.84));};
const lod={high:0,medium:1,low:2}[detail]??0, sides=[8,6,4][lod];
function tube(a,b,w,z,col){let d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=cross(d,u);for(let j=0;j<sides;j++){let ring=t=>add(mul(u,Math.cos(t)),mul(v,Math.sin(t))),q=ring(j*tau/sides),p=ring((j+1)*tau/sides),A=add(a,mul(q,w)),B=add(a,mul(p,w)),D=add(b,mul(q,z)),E=add(b,mul(p,z));let c=col.map(x=>x*(.83+.17*(j%2)));tri(A,B,D,c);tri(B,E,D,c);}}
const bark=[.35,.29,.24],twig=[.43,.25,.19], fall=stage==='fall',dry=stage==='dry',young=stage==='young',scale=young?.42:1;
const outline=[[0,0],[-.23,.08],[-.48,.25],[-.34,.39],[-.79,.48],[-.92,.67],[-.67,.72],[-.59,.91],[-.35,.78],[-.23,.63],[-.18,.95],[0,1.16],[.18,.95],[.23,.63],[.35,.78],[.59,.91],[.67,.72],[.92,.67],[.79,.48],[.34,.39],[.48,.25],[.23,.08]];
function leaf(a,angle,len,col){let u=[Math.cos(angle),0,Math.sin(angle)],v=[-Math.sin(angle)*.85,.52,Math.cos(angle)*.85],base=add(a,mul(v,len*.32));tube(a,base,.0015,.0008,twig);let center=add(base,add(mul(v,len*.49),[0,len*.045,0]));let points=outline.map(([x,y])=>add(base,add(mul(u,x*len*.53),mul(v,y*len))));for(let i=0;i<points.length;i++)two(center,points[i],points[(i+1)%points.length],col);}
function samara(a,ang){for(let sign of [-1,1]){let u=[Math.cos(ang)*sign,0,Math.sin(ang)*sign],b=add(a,add(mul(u,.009),[0,-.012,0])),c=add(a,add(mul(u,.015),[0,-.028,0])),d=add(a,add(mul(u,.005),[0,-.032,0]));two(a,b,c,[.58,.65,.28]);two(a,c,d,[.65,.71,.35]);}}
let trunks=2+Math.floor(r()*2);
for(let t=0;t<trunks;t++){let angle=t*tau/trunks+r()*.3, root=[Math.cos(angle)*.16,0,Math.sin(angle)*.16],fork=[Math.cos(angle)*.52,2.2+r()*.45,Math.sin(angle)*.52],top=[Math.cos(angle)*1.1,5.6+r()*.7,Math.sin(angle)*1.1];tube(root,fork,.19,.13,bark);tube(fork,top,.13,.035,bark);
for(let j=0;j<9;j++){let f=.12+j*.092, a=add(fork,mul(sub(top,fork),f)),ang=angle+j*2.399+r()*.35, reach=2.1*Math.sin(Math.PI*(.18+f*.72))*(.8+r()*.35),b=add(a,[Math.cos(ang)*reach,.75+r()*.55,Math.sin(ang)*reach]);tube(a,b,.065*(1-f)+.012,.012,bark);
for(let k=0;k<5;k++){let q=.25+k*.17,base=add(a,mul(sub(b,a),q));for(let side of [-1,1]){let theta=ang+side*(.75+r()*.5),end=add(base,[Math.cos(theta)*(.48+r()*.55),.35+r()*.4,Math.sin(theta)*(.48+r()*.55)]);tube(base,end,.012,.003,twig);
for(let m=0;m<([12,7,4][lod]);m++){let h=(m+1)/([12,7,4][lod]+1),node=add(base,mul(sub(end,base),h)),az=theta+m*1.57; if(dry)continue;for(let sign of [-1,1]){let a2=az+(sign===1?0:Math.PI),len=(.075+r()*.045)*(young?.8:1),tone=r(),col=fall?(tone<.33?[.76,.19,.07]:tone<.66?[.91,.42,.08]:[.91,.68,.14]):[.20+tone*.12,.39+tone*.17,.12+tone*.08];leaf(node,a2,len,col);}
if(fall&&m===2&&r()<.4)samara(node,az);if(young&&m===2&&r()<.4){for(let n=0;n<4;n++){let p=add(node,[Math.cos(n*1.57)*.012,-.035,Math.sin(n*1.57)*.012]);tube(node,p,.001,.002,[.58,.62,.22]);}}}
}}}}
return {positions:new Float32Array(P.map(v=>v*scale)),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata = {
  "id": "tz-acer-grandidentatum",
  "scientific": "Acer grandidentatum",
  "common": "Bigtooth Maple",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ACGR3",
  "morphology": [
    "Rounded spreading deciduous crown, opposite simple coarsely lobed leaves, paired winged fruits, small yellow-green spring flowers.",
    "https://extension.usu.edu/rangeplants/shrubs-and-trees/bigtooth-maple",
    "https://research.fs.usda.gov/feis/species-reviews/acegra"
  ],
  "notes": [
    "Artistic approximations: multi-trunk specimen, faceted five-lobed leaves, simplified flowers and samaras, reduced foliage density for performance; seasonal stages illustrative. Young stage represents smaller spring specimen."
  ],
  "triangleCounts": {
    "leafy": {
      "high": 262432,
      "medium": 143544,
      "low": 76496
    },
    "young": {
      "high": 266528,
      "medium": 147096,
      "low": 79152
    },
    "mature": {
      "high": 262432,
      "medium": 143544,
      "low": 76496
    },
    "fall": {
      "high": 262944,
      "medium": 144136,
      "low": 77160
    },
    "dry": {
      "high": 3232,
      "medium": 2424,
      "low": 1616
    }
  },
  "tests": "15 seed-42 stage/LOD smoke tests; exact repeatability and seed-73 variation at mature high; publisher matrix pending",
  "stageLabels": {
    "leafy": "Green foliage",
    "young": "Young spring growth",
    "mature": "Mature green crown",
    "fall": "Autumn foliage and samaras",
    "dry": "Dormant bare branches"
  },
  "framing": "bounds",
  "ready": true
};
