export function buildSpecies(seed=42,stage='mature',detail='high'){
let s=seed>>>0;const rnd=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],sub=(a,b)=>a.map((v,i)=>v-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;for(const p of [a,b,c]){P.push(...p);N.push(...n.map(v=>v/m));C.push(...col);}}
function quad(a,b,c,d,col){tri(a,b,c,col);tri(a,c,d,col);}
function tube(a,b,r,col){let d=sub(b,a),m=Math.hypot(...d),u=cross(d,[0,0,1]);if(Math.hypot(...u)<1e-8)u=cross(d,[1,0,0]);let l=Math.hypot(...u);u=u.map(v=>v/l);let v=cross(d,u).map(x=>x/m);let ring=(p,k)=>p.map((x,i)=>x+r*(u[i]*Math.cos(k*2*Math.PI/4)+v[i]*Math.sin(k*2*Math.PI/4)));for(let k=0;k<4;k++)quad(ring(a,k),ring(a,k+1),ring(b,k+1),ring(b,k),col);}
const [shoots,leaves,rays]= {high:[30,18,12],medium:[20,12,9],low:[10,7,6]}[detail],dry=stage==='dry',fall=stage==='fall',scale=stage==='young'?.65:1;
for(let i=0;i<shoots;i++){let a=rnd()*6.283,dx=Math.cos(a),dz=Math.sin(a),r=.045*Math.sqrt(rnd()),h=(.10+.17*rnd())*scale,reach=.035+.10*rnd(),at=t=>[dx*(r+reach*t*t),h*t,dz*(r+reach*t*t)],stem=dry?[.45,.34,.20]:[.30,.38,.20];for(let j=0;j<5;j++)tube(at(j/5),at((j+1)/5),.0009,stem);
for(let j=0;j<leaves;j++){let t=(j+.5)/leaves*.9,p=at(t),ang=a+j*2.399,ux=Math.cos(ang),uz=Math.sin(ang),len=(.007+.007*rnd())*(1-.45*t),w=.0011,mid=[p[0]+ux*len*.55,p[1]+len*.45,p[2]+uz*len*.55],tip=[p[0]+ux*len,p[1]+len*.8,p[2]+uz*len],l=[mid[0]-uz*w,mid[1],mid[2]+ux*w],rr=[mid[0]+uz*w,mid[1],mid[2]-ux*w],col=dry?[.48,.39,.24]:[.26,.43+.09*rnd(),.23];if(!dry||j%3===0){tri(p,l,tip,col);tri(p,tip,rr,col);tri(p,tip,l,col);tri(p,rr,tip,col);}}
if(stage==='leafy')continue;let p=at(1),rad=stage==='young'?.0025:.0038,col=dry||fall?[.48,.35,.19]:[.91,.73,.19];for(let k=0;k<rays;k++){let ang=k*6.283/rays,ux=Math.cos(ang),uz=Math.sin(ang),v=[p[0]+rad*ux,p[1],p[2]+rad*uz],w=[p[0]+rad*Math.cos(ang+6.283/rays),p[1],p[2]+rad*Math.sin(ang+6.283/rays)];tri([p[0],p[1]+.002,p[2]],v,w,col);if(stage==='mature'){let tip=[p[0]+ux*.010,p[1]+.001,p[2]+uz*.010],l=[tip[0]-uz*.0013,tip[1],tip[2]+ux*.0013],rr=[tip[0]+uz*.0013,tip[1],tip[2]-ux*.0013];quad(v,l,tip,rr,[.95,.94,.91]);quad(rr,tip,l,v,[.88,.88,.85]);}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}
export const metadata = {
  "id": "tz-chaetopappa-ericoides",
  "scientific": "Chaetopappa ericoides",
  "common": "Rose Heath",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=CHER2",
  "morphology": "Low branching perennial with slender ascending shoots, tiny narrow heathlike leaves and solitary small white-rayed yellow-centered heads.",
  "notes": "Original procedural approximation of low colony habit, ray counts and seasonal appearance; Wildflower Center reference supplied by queue, not independently retrieved.",
  "triangleCounts": {
    "leafy": {
      "high": 3360,
      "medium": 1760,
      "low": 680
    },
    "young": {
      "high": 3720,
      "medium": 1940,
      "low": 740
    },
    "mature": {
      "high": 4800,
      "medium": 2480,
      "low": 920
    },
    "fall": {
      "high": 3720,
      "medium": 1940,
      "low": 740
    },
    "dry": {
      "high": 2280,
      "medium": 1300,
      "low": 580
    }
  },
  "tests": {
    "combinations": 15,
    "finiteBuffers": true,
    "unitNormals": true,
    "seedRepeatability": true,
    "seedVariation": true
  },
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Budding",
    "mature": "Flowering",
    "fall": "Spent heads",
    "dry": "Dry stems"
  },
  "framing": "bounds",
  "ready": true
};
