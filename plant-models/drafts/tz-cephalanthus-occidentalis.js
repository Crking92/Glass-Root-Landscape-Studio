export function buildSpecies(seed=42,stage='mature',detail='high'){
let s=seed>>>0;const rand=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296), P=[],N=[],C=[],tau=2*Math.PI, lod={high:0,medium:1,low:2}[detail], add=(a,b)=>a.map((v,i)=>v+b[i]), mul=(a,k)=>a.map(v=>v*k), sub=(a,b)=>add(a,mul(b,-1)), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(!Math.hypot(...n))return;for(const v of [a,b,c]){P.push(...v);N.push(...n);C.push(...col)}}
function tube(a,b,r,t,col,k=6){const d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=cross(d,u);for(let j=0;j<k;j++){const ring=i=>add(mul(u,Math.cos(i*tau/k)),mul(v,Math.sin(i*tau/k))),x=ring(j),y=ring(j+1),p=add(a,mul(x,r)),q=add(a,mul(y,r)),z=add(b,mul(x,t)),w=add(b,mul(y,t));tri(p,q,z,col);tri(q,w,z,col)}}
function sweep(pts,ra,rb,col,k=8){let prev;for(let j=0;j<pts.length;j++){const d=unit(sub(pts[Math.min(j+1,pts.length-1)],pts[Math.max(0,j-1)])),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=cross(d,u),rr=ra+(rb-ra)*j/(pts.length-1),ring=[];for(let i=0;i<k;i++){const a=i*2*Math.PI/k;ring.push(add(pts[j],add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a)))))}if(prev)for(let i=0;i<k;i++){const z=(i+1)%k;tri(prev[i],prev[z],ring[i],col);tri(prev[z],ring[z],ring[i],col)}prev=ring}}
const bark=[.36,.28,.19], green=stage==='fall'?[.48,.52,.19]:[.18,.39,.12];
function leaf(a,angle,L){const d=[Math.cos(angle),.18,Math.sin(angle)],v=[-Math.sin(angle),0,Math.cos(angle)],b=add(a,mul(d,.018));tube(a,b,.0015,.001,green,3);let prev=[b,b,b];const steps=[8,5,3][lod];for(let j=1;j<=steps;j++){let t=j/steps,m=add(b,add(mul(d,L*t),[0,-L*.22*t*t,0])),w=L*.24*Math.pow(Math.sin(Math.PI*t),.85),row=[add(m,mul(v,w)),add(m,[0,w*.14,0]),add(m,mul(v,-w))];for(let k=0;k<2;k++){tri(prev[k],row[k],row[k+1],green);tri(prev[k],row[k+1],prev[k+1],green)}prev=row}}
function head(c){const fruit=stage==='fall'||stage==='dry',bud=stage==='young',r=bud?.008:.0125,count=[80,42,20][lod];for(let j=0;j<count;j++){let y=1-2*(j+.5)/count,a=j*2.399963,d=[Math.sqrt(1-y*y)*Math.cos(a),y,Math.sqrt(1-y*y)*Math.sin(a)],p=add(c,mul(d,r*.45)),q=add(c,mul(d,r)),col=fruit?[.46,.22,.12]:bud?[.54,.65,.32]:[.94,.92,.78];tube(p,q,r*.16,r*.12,col,4);if(!fruit&&!bud){const u=unit(cross(d,Math.abs(y)>.9?[1,0,0]:[0,1,0])),v=cross(d,u);for(let k=0;k<4;k++){let h=add(mul(u,Math.cos(k*tau/4)),mul(v,Math.sin(k*tau/4))),side=cross(d,h);tri(q,add(q,add(mul(h,.0024),mul(side,.001))),add(q,add(mul(h,.0024),mul(side,-.001))),col)}tube(q,add(q,mul(d,.006)),.00035,.00025,[.98,.95,.83],3)}}}
for(let i=0;i<9;i++){let a=i*2.399963+rand()*.5,h=1.12+rand()*.85,base=[.08*Math.cos(a),0,.08*Math.sin(a)],mid=[(.31+rand()*.30)*Math.cos(a+.20),h*.47,(.31+rand()*.30)*Math.sin(a+.20)],tip=[(.70+rand()*.30)*Math.cos(a+.44),h,.84*Math.sin(a+.44)];sweep([base,mid,tip],.027,.004,bark);for(let j=0;j<8;j++){let t=(j+1)/9,root=t<.5?add(base,mul(sub(mid,base),t*2)):add(mid,mul(sub(tip,mid),(t-.5)*2)),ang=a+(j%2?1:-1)*(0.7+rand()),end=add(root,[(.34+rand()*.13)*Math.cos(ang),.08+rand()*.24,.43*Math.sin(ang)]);tube(root,end,.006,.002,bark);if(stage!=='dry')for(let k=1;k<=7;k++){let p=add(root,mul(sub(end,root),k/8)),az=ang+k*Math.PI/2;for(let m=0;m<2;m++)leaf(p,az+m*Math.PI,.095+rand()*.055)}for(let z=0;z<3;z++){const q=add(root,mul(sub(end,root),.25+z*.27)),phi=ang+(z%2?1:-1)*1.1,e=add(q,[.20*Math.cos(phi),.035+rand()*.14,.20*Math.sin(phi)]);tube(q,e,.0025,.0007,bark,4);if(stage!=='dry')for(let k=1;k<=4;k++){const node=add(q,mul(sub(e,q),k/4));leaf(node,phi+k*1.57,.10);leaf(node,phi+k*1.57+Math.PI,.10)}}if(stage!=='leafy'&&j%2===0){let c=add(end,[.02,.045,.01]);tube(end,c,.0015,.001,bark,4);head(c)}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata = {
  "id": "tz-cephalanthus-occidentalis",
  "scientific": "Cephalanthus occidentalis",
  "common": "Common Buttonbush",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=CEOC2",
  "morphology": "https://www.wildflower.org/herbaria/show.php?id=321",
  "notes": "Original multistem shrub with opposite pointed entire leaves, terminal spherical white tubular four-lobed flowers with projecting styles, reddish brown fruit heads and deciduous winter habit. Comal herbarium specimen supports height and 25 mm heads; branching, density, color and seasonal persistence illustrative. No cultivar claim. Owner-requested fuller branching revision; visual verification pending. Owner re-review: more curved, outward-spreading basal stems and irregular angled secondary shoots, reduced upright linear form; spherical flowering heads retained. Visual review pending; legacy mature model is not growth-migrated.",
  "triangleCounts": {
    "leafy": {
      "high": 101376,
      "medium": 68544,
      "low": 46656
    },
    "young": {
      "high": 124704,
      "medium": 80928,
      "low": 52704
    },
    "mature": {
      "high": 153504,
      "medium": 96048,
      "low": 59904
    },
    "fall": {
      "high": 124704,
      "medium": 80928,
      "low": 52704
    },
    "dry": {
      "high": 26208,
      "medium": 15264,
      "low": 8928
    }
  },
  "tests": "75 actual repository mesh validation cases passed, zero warnings/errors; developmental migration still outstanding.",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Buds",
    "mature": "White flowers",
    "fall": "Fruit heads",
    "dry": "Dormant"
  },
  "framing": "bounds",
  "ready": true
};
