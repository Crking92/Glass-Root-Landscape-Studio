// Original procedural geometry, MIT. No external assets.
export function buildSpecies(seed=42,stage='mature',detail='high'){
let s=seed>>>0; const rnd=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296};
const P=[],N=[],C=[],lod={high:0,medium:1,low:2}[detail]??0, sides=[9,7,5][lod], tau=2*Math.PI;
const add=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]), mul=(a,k)=>a.map(v=>v*k), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,c,col){let n=unit(cross(sub(b,a),sub(c,a)));if(!Math.hypot(...n))return;for(const v of [a,b,c]){P.push(...v);N.push(...n);C.push(...col)}}
function tube(a,b,r,t,col,k=sides){let d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=cross(d,u);for(let i=0;i<k;i++){let w=j=>add(mul(u,Math.cos(j*tau/k)),mul(v,Math.sin(j*tau/k))),x=w(i),y=w(i+1),p=add(a,mul(x,r)),q=add(a,mul(y,r)),h=add(b,mul(x,t)),j=add(b,mul(y,t));tri(p,q,h,col);tri(q,j,h,col)}}
function sweep(pts,ra,rb,col,k=8){let prev;for(let j=0;j<pts.length;j++){const d=unit(sub(pts[Math.min(j+1,pts.length-1)],pts[Math.max(0,j-1)])),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=cross(d,u),rr=ra+(rb-ra)*j/(pts.length-1),ring=[];for(let i=0;i<k;i++){const a=i*2*Math.PI/k;ring.push(add(pts[j],add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a)))))}if(prev)for(let i=0;i<k;i++){const z=(i+1)%k;tri(prev[i],prev[z],ring[i],col);tri(prev[z],ring[z],ring[i],col)}prev=ring}}
const bark=[.58,.25,.14], cream=[.83,.58,.39], twig=[.43,.25,.13];
function limb(a,b,r,t){tube(a,b,r,t,bark);let d=sub(b,a),u=unit(cross(d,[0,0,1]));if(Math.hypot(...u)<.1)u=[1,0,0];let p=add(add(a,mul(d,.18)),mul(u,r*.87)),q=add(add(a,mul(d,.68)),mul(u,(r+t)*.46));tube(p,q,r*.15,r*.08,cream,4)}
function leaf(a,angle){let len=.055+rnd()*.045,w=len*.23,d=[Math.cos(angle)*.88,(rnd()-.4)*.7,Math.sin(angle)*.88],u=unit(cross(d,[0,1,0])),b=add(a,mul(d,len)),m=add(a,mul(d,len*.48)),ridge=add(m,[0,len*.08,0]),l=add(m,mul(u,w)),r=add(m,mul(u,-w));let g=.27+rnd()*.19,col=[.12,g,.13],under=[.28,.43,.25];if(stage==='dry')col=[.26,.36,.18];for(const [x,y,z] of [[a,l,ridge],[l,b,ridge],[b,r,ridge],[r,a,ridge]]){tri(x,y,z,col);tri(z,y,x,under)}}
function cluster(a,fruit){let stem=add(a,[0,-.075,0]);tube(a,stem,.002,.001,twig,4);for(let i=0;i<7;i++){let ang=i*2.4,p=add(a,[Math.cos(ang)*.025,-.015-i*.008,Math.sin(ang)*.025]);tube(add(a,[0,-.008*i,0]),p,.001,.0006,twig,4);let c=fruit?[.82,.16+rnd()*.15,.035]:[.96,.89,.79],rad=fruit?.0045:.0038;let q=add(p,[0,-.004,0]),h=add(q,[0,-.004,0]);tube(p,q,rad*.55,rad,c,6);tube(q,h,rad,rad*(fruit?.15:.45),c,6)}}
const trunks=3;for(let i=0;i<trunks;i++){let ang=i*tau/trunks+rnd()*.5,a=[Math.cos(ang)*.13,0,Math.sin(ang)*.13],b=add(a,[Math.cos(ang)*.65,2.1+rnd()*.5,Math.sin(ang)*.65]),c=add(b,[Math.cos(ang)*.55,1.6,Math.sin(ang)*.55]);sweep([a,add(a,[Math.cos(ang)*.18,.8,Math.sin(ang)*.18]),b,c],.19,.065,bark);limb(a,b,.12,.07);for(let j=0;j<9;j++){let theta=ang+(j-3)*.55,base=j<3?add(a,mul(sub(b,a),.48+j*.17)):add(b,mul(sub(c,b),(j-3)/6)),tip=add(base,[Math.cos(theta)*(1.1+rnd()*.8),.65+rnd()*1.2,Math.sin(theta)*(1.1+rnd()*.8)]);sweep([base,add(base,[Math.cos(theta-.35)*.55,.32,Math.sin(theta-.35)*.55]),tip],.075,.018,bark);limb(base,tip,.035,.012);for(let k=0;k<6;k++){let phi=theta+(k-2.5)*.55,start=add(base,mul(sub(tip,base),.48+k*.085)),end=add(start,[Math.cos(phi)*(.45+rnd()*.5),.35+rnd()*.7,Math.sin(phi)*(.45+rnd()*.5)]);sweep([start,add(start,mul(sub(end,start),.45)),end],.024,.004,bark);const fork=add(start,mul(sub(end,start),.45)),forkTip=add(fork,[Math.cos(phi+1.1)*.55,.35,Math.sin(phi+1.1)*.55]);tube(fork,forkTip,.012,.002,bark);for(let z=0;z<[14,12,10][lod];z++)leaf(add(fork,mul(sub(forkTip,fork),z/[14,12,10][lod])),phi+z*2.4);for(let m=0;m<[9,6,4][lod];m++){let alpha=phi+m*2.4,root=add(start,mul(sub(end,start),.45+.55*m/[9,6,4][lod])),e=add(root,[Math.cos(alpha)*.27,.12+rnd()*.18,Math.sin(alpha)*.27]);tube(root,e,.004,.001,twig,4);for(let n=0;n<[20,15,10][lod];n++)leaf(add(root,mul(sub(e,root),n/[20,15,10][lod])),alpha+n*2.4);if((stage==='young'||stage==='fall')&&m%[4,4,5][lod]===0)cluster(e,stage==='fall');}}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata = {
  "id": "tz-arbutus-xalapensis",
  "scientific": "Arbutus xalapensis",
  "common": "Texas Madrone",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ARXA80",
  "morphology": "Evergreen multi-stem tree, crooked spreading limbs, reddish peeling bark, alternate elliptic leathery leaves, pale urn flowers and red-orange clustered berries.",
  "notes": "USDA FEIS https://research.fs.usda.gov/feis/species-reviews/arbxal corroborates morphology. Original stylized branching, bark strips and simplified leaf/fruit geometry; dry stage retains evergreen foliage. No external assets. Owner-requested fuller branching revision; visual verification pending. Owner re-review: substantially denser evergreen leaf sprays along existing twigs and branch forks; reddish bark remains visible, reproductive clusters reduced at low detail. Visual review pending; legacy mature model is not growth-migrated.",
  "triangleCounts": {
    "leafy": {
      "high": 272976,
      "medium": 149088,
      "low": 78336
    },
    "young": {
      "high": 385728,
      "medium": 224256,
      "low": 115920
    },
    "mature": {
      "high": 272976,
      "medium": 149088,
      "low": 78336
    },
    "fall": {
      "high": 385728,
      "medium": 224256,
      "low": 115920
    },
    "dry": {
      "high": 272976,
      "medium": 149088,
      "low": 78336
    }
  },
  "tests": "75 actual repository mesh validation cases passed, zero warnings/errors; developmental migration still outstanding.",
  "stageLabels": {
    "leafy": "Evergreen foliage",
    "young": "Spring flowers",
    "mature": "Mature evergreen",
    "fall": "Fruit clusters",
    "dry": "Dry-season evergreen"
  },
  "framing": "bounds",
  "ready": true
};
