// Original procedural roughleaf dogwood, MIT, Y-up meters.
export function buildSpecies(seed=42,stage='mature',detail='high'){
let s=seed>>>0;const rnd=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296),r=(a,b)=>a+(b-a)*rnd(),p=[],n=[],c=[],add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rad=(a,x,y)=>[Math.cos(a)*x,y,Math.sin(a)*x],hi=detail==='high',md=detail==='medium',dry=stage==='dry',fall=stage==='fall',scale=stage==='young'?.55:r(.85,1.15),wood=[.43,.38,.30],green=fall?[.55,.38,.19]:[.29,.45,.20];
function tri(a,b,d,col){const q=unit(cross(sub(b,a),sub(d,a)));for(const x of [a,b,d]){p.push(...x);n.push(...q);c.push(...col)}}
function quad(a,b,d,e,col){tri(a,b,d,col);tri(a,d,e,col)}
function sweep(pts,ra,rb,col,k=6){let prev;for(let j=0;j<pts.length;j++){const w=unit(sub(pts[Math.min(j+1,pts.length-1)],pts[Math.max(j-1,0)])),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),rr=ra+(rb-ra)*j/(pts.length-1);const ring=[];for(let i=0;i<k;i++){const a=i*2*Math.PI/k;ring.push(add(pts[j],add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a)))))}if(prev)for(let i=0;i<k;i++)quad(prev[i],prev[(i+1)%k],ring[(i+1)%k],ring[i],col);prev=ring}}
function tube(a,b,ra,rb,col,k=4){sweep([a,b],ra,rb,col,k)}
function leaf(q,a){const L=r(.055,.105)*scale,u=rad(a,1,r(-.25,.3)),v=rad(a+Math.PI/2,1,0),b=add(q,mul(u,.015*scale)),mid=add(b,mul(u,L*.46)),col=green.map(x=>Math.min(1,x*r(.85,1.13))),ring=[],k=hi?16:md?10:8;tube(q,b,.001,.0005,green,3);for(let j=0;j<k;j++){const t=j*2*Math.PI/k;const offset=add(mul(u,L*(.5+.5*Math.cos(t))),mul(v,L*.28*Math.sin(t)*(1-.15*Math.cos(t))));ring.push(add(b,add(offset,[0,-.006*Math.abs(Math.sin(t)),0])))}for(let j=0;j<k;j++){tri(mid,ring[j],ring[(j+1)%k],col);tri(mid,ring[(j+1)%k],ring[j],col)}if(hi){tube(b,ring[0],.0005,.0002,[.47,.57,.29],3);for(let j of [3,5,11,13]){const start=add(b,mul(u,L*.22)),bend=add(b,add(mul(u,L*.5),mul(v,j<8?L*.13:-L*.13)));sweep([start,bend,ring[j]],.00025,.0001,[.43,.53,.27],3)}}}
function cluster(b){const k=hi?22:md?13:7;for(let i=0;i<k;i++){const a=i*2.399,R=.055*Math.sqrt(i/k)*scale,q=add(b,rad(a,R,.045*scale-.2*R));tube(b,q,.0007,.00035,green,3);if(fall){const rr=.0035,top=add(q,[0,rr,0]),bottom=add(q,[0,-rr,0]);for(let j=0;j<6;j++){const x=add(q,rad(j*Math.PI/3,rr,0)),y=add(q,rad((j+1)*Math.PI/3,rr,0));tri(top,x,y,[.91,.91,.82]);tri(bottom,y,x,[.85,.85,.76])}}else for(let j=0;j<4;j++){const t=j*Math.PI/2,u=rad(t,.0035,0),v=rad(t+Math.PI/2,.0015,0);quad(q,add(add(q,mul(u,.55)),v),add(q,u),sub(add(q,mul(u,.55)),v),[.97,.96,.87])}}}
const count=hi?8:md?6:4;
for(let i=0;i<count;i++){const a=i*2.399+r(-.2,.2),base=rad(a,r(.05,.40)*scale,0),H=r(1.7,3.2)*scale,R=r(.35,.95)*scale,on=t=>add(base,rad(a+.25*Math.sin(t*4),R*t**1.6,H*t));const pts=Array.from({length:9},(_,j)=>on(j/8));sweep(pts,r(.022,.044)*scale,.005*scale,wood,hi?9:6);for(let j=0;j<(hi?8:md?6:4);j++){const t=.28+.68*j/(hi?7:md?5:3),q=on(t),az=a+j*2.399,reach=r(.28,.65)*scale*(1-.35*t),e=add(q,rad(az,reach,.30*scale)),m=add(q,rad(az-.12,reach*.48,.11*scale));sweep([q,m,e],.008*scale,.002*scale,wood,5);for(let k=0;k<(hi?5:md?4:3);k++){const b=add(m,mul(sub(e,m),k/(hi?4:md?3:2))),phi=az+(k%2?1:-1)*1.05,tip=add(b,rad(phi,r(.12,.29)*scale,r(.08,.22)*scale));tube(b,tip,.002,.0006,wood);for(let z=1;z<=4;z++){const node=add(b,mul(sub(tip,b),z/4));if(!dry&&(!fall||rnd()<.7)){leaf(node,phi+z*1.57);leaf(node,phi+z*1.57+Math.PI)}}if(!dry&&stage!=='leafy'&&rnd()<(stage==='young'?.12:.42))cluster(tip)}}}
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)};}

export const metadata={
  "id": "tz-cornus-drummondii",
  "scientific": "Cornus drummondii",
  "common": "Roughleaf Dogwood",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=CODR",
  "morphology": "Thicket-forming deciduous shrub or small tree, opposite ovate leaves with arcuate veins, broad clusters of four-petaled white flowers, white drupes.",
  "notes": "Original stylized mesh; multiple basal stems approximate a suckering clump, leaf texture and flowers simplified, seasonal color illustrative.",
  "triangleCounts": {
    "leafy": {
      "high": 240512,
      "medium": 32400,
      "low": 9536
    },
    "young": {
      "high": 254064,
      "medium": 35312,
      "low": 10222
    },
    "mature": {
      "high": 283324,
      "medium": 41318,
      "low": 12574
    },
    "fall": {
      "high": 223684,
      "medium": 35936,
      "low": 8654
    },
    "dry": {
      "high": 4992,
      "medium": 2448,
      "low": 1088
    }
  },
  "tests": 75,
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Young shrub",
    "mature": "Flowering",
    "fall": "Fruiting",
    "dry": "Dormant"
  },
  "framing": "bounds",
  "ready": true
};
