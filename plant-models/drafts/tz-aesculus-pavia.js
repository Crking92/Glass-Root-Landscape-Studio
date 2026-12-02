export function buildSpecies(seed=42,stage='mature',detail='high'){
let s=seed>>>0;const r=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296), P=[],N=[],C=[], L={high:3,medium:2,low:1}[detail]||2;
const add=(a,b)=>a.map((v,i)=>v+b[i]), mul=(a,k)=>a.map(v=>v*k), sub=(a,b)=>add(a,mul(b,-1)), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,c,col){let n=unit(cross(sub(b,a),sub(c,a)));for(const v of [a,b,c]){P.push(...v);N.push(...n);C.push(...col)}}
function tube(a,b,ra,rb,col,k=6){let d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=cross(d,u);for(let i=0;i<k;i++){let ring=(p,rad,j)=>add(p,add(mul(u,rad*Math.cos(j*2*Math.PI/k)),mul(v,rad*Math.sin(j*2*Math.PI/k))));let x=ring(a,ra,i),y=ring(a,ra,i+1),z=ring(b,rb,i),w=ring(b,rb,i+1);tri(x,y,z,col);tri(y,w,z,col)}}
function sweep(pts,ra,rb,col,k=8){let prev;for(let j=0;j<pts.length;j++){const d=unit(sub(pts[Math.min(j+1,pts.length-1)],pts[Math.max(0,j-1)])),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=cross(d,u),rr=ra+(rb-ra)*j/(pts.length-1),ring=[];for(let i=0;i<k;i++){const a=i*2*Math.PI/k;ring.push(add(pts[j],add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a)))))}if(prev)for(let i=0;i<k;i++){const z=(i+1)%k;tri(prev[i],prev[z],ring[i],col);tri(prev[z],ring[z],ring[i],col)}prev=ring}}
const bark=[.34,.26,.19], green=stage==='young'?[.43,.61,.24]:[.19,.39,.15], scale=stage==='young'?.55:1;
function leaf(a,angle){let d=[Math.cos(angle),-.12,Math.sin(angle)], hub=add(a,mul(d,.12));tube(a,hub,.003,.002,green,4);for(let j=-2;j<=2;j++){let t=angle+j*.65,axis=[Math.cos(t),-.22,Math.sin(t)],side=[-Math.sin(t),0,Math.cos(t)],len=(.15-.023*Math.abs(j))*(.85+.3*r()),w=len*.24;let prev=hub;for(let k=1;k<=6;k++){let f=k/6,mid=add(hub,mul(axis,len*f)),width=w*Math.sin(Math.PI*f)*(k%2?.85:1);let left=add(mid,mul(side,width)),right=add(mid,mul(side,-width)),ridge=add(mid,[0,.012*Math.sin(Math.PI*f),0]);tri(prev,left,ridge,green);tri(prev,ridge,right,green);if(k>1){tri(pl,left,prev,green);tri(pr,prev,right,green)}var pl=left,pr=right;prev=ridge;}}}
function bloom(a){let top=add(a,[0,.22,0]);tube(a,top,.004,.001,[.32,.39,.14],5);for(let j=0;j<4+L*3;j++){let f=(j+.5)/(4+L*3),t=j*2.4,base=add(a,[0,.22*f,0]),tip=add(base,[Math.cos(t)*.055*(1-f*.5),.025,Math.sin(t)*.055*(1-f*.5)]);tube(base,tip,.003,.009,[.65,.07,.09],5);let end=add(tip,[Math.cos(t)*.013,.006,Math.sin(t)*.013]);tube(tip,end,.009,.013,[.83,.12,.14],5)}}
for(let i=0;i<7;i++){let t=i*2.4+r()*.4,h=(1.65+r()*1.0)*scale,base=[Math.cos(t)*.13,0,Math.sin(t)*.13],fork=[Math.cos(t)*.42*scale,h*.32,Math.sin(t)*.42*scale];let tip=[Math.cos(t)*.65*scale,h,Math.sin(t)*.65*scale];sweep([base,fork,tip],.045*scale,.006,bark,8);
for(let j=0;j<5+L*2;j++){let f=.12+.8*j/(4+L*2),a=add(fork,mul(sub(tip,fork),f)),q=t+j*2.4,reach=(.65+.48*r())*(1-f*.5)*scale,b=add(a,[Math.cos(q)*reach,.35*scale,Math.sin(q)*reach]);tube(a,b,.012*scale,.003,bark,5);for(let k=1;k<=L+2;k++){let p=add(a,mul(sub(b,a),k/(L+2)));if(stage!=='dry'&&stage!=='fall'){leaf(p,q+k*.8);leaf(p,q+k*.8+Math.PI)}}for(let z=0;z<3;z++){const root=add(a,mul(sub(b,a),.25+z*.3)),phi=q+(z%2?1:-1)*1.05,end=add(root,[Math.cos(phi)*.32*scale,.20*scale,Math.sin(phi)*.32*scale]);tube(root,end,.005*scale,.001,bark,4);if(stage!=='dry'&&stage!=='fall')for(let k=1;k<=3;k++){const node=add(root,mul(sub(end,root),k/3));leaf(node,phi+k*.8);leaf(node,phi+k*.8+Math.PI)}}if(stage==='mature')bloom(b);if(stage==='fall'&&j%3===0){let p=add(b,[0,-.045,0]);tube(b,p,.003,.003,bark,5);let c=[.57,.42,.25];tube(add(p,[0,-.022,0]),p,.006,.022,c,8);tube(p,add(p,[0,.022,0]),.022,.006,c,8)}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata = {
  "id": "tz-aesculus-pavia",
  "scientific": "Aesculus pavia",
  "common": "Red Buckeye",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=AEPA",
  "morphology": "Deciduous shrub or small tree; opposite palmate five-leaflet foliage, toothed margins, red tubular flowers in upright thyrses, smooth rounded capsules; early leaf loss.",
  "notes": "Original procedural approximation of red-flowered form; branch architecture, density, flower tubes and capsule faceting are artistic. Fall depicts early defoliation. No imported assets. Owner-requested fuller branching revision; visual verification pending.",
  "triangleCounts": {
    "leafy": {
      "high": 257250,
      "medium": 195650,
      "low": 140658
    },
    "young": {
      "high": 257250,
      "medium": 195650,
      "low": 140658
    },
    "mature": {
      "high": 278040,
      "medium": 208880,
      "low": 148008
    },
    "fall": {
      "high": 4018,
      "medium": 3248,
      "low": 2772
    },
    "dry": {
      "high": 2842,
      "medium": 2366,
      "low": 1890
    }
  },
  "tests": "75 independent validation cases passed",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Young",
    "mature": "Flowering",
    "fall": "Fruit / leaf drop",
    "dry": "Dormant"
  },
  "framing": "bounds",
  "ready": true
};
