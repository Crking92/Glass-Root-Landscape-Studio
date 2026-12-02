// Original procedural mesh, MIT.
export function buildSpecies(seed=42,stage='mature',detail='high'){
let s=seed>>>0;const rnd=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],sub=(a,b)=>a.map((v,i)=>v-b[i]),add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,t)=>a.map(v=>v*t),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/Math.hypot(...a)),mix=(a,b,t)=>add(a,mul(sub(b,a),t));
const [sides,leafN,hairs]= {high:[9,22,22],medium:[6,13,11],low:[4,7,5]}[detail],size=stage==='young'?.68:1;
function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;for(const p of [a,b,c]){P.push(...mul(p,size));N.push(...mul(n,1/m));C.push(...col);}}
function quad(a,b,c,d,col){tri(a,b,c,col);tri(a,c,d,col);}
function tube(a,b,r,R,col,k=sides){let d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=cross(d,u);let ring=(p,r,i)=>add(p,add(mul(u,r*Math.cos(i*2*Math.PI/k)),mul(v,r*Math.sin(i*2*Math.PI/k))));for(let i=0;i<k;i++)quad(ring(a,r,i),ring(a,r,i+1),ring(b,R,i+1),ring(b,R,i),col.map(x=>x*(.83+.17*(i%3)/2)));}
const bark=[.24,.21,.18],tips=[];const root=[0,0,0],fork=[.13,1.05,-.08];tube(root,[.035,.24,0],.29,.18,bark);tube([.035,.24,0],fork,.18,.145,bark);
for(let i=0;i<5;i++){let a=i*1.256+.2, p=[.42*Math.cos(a),.025,.42*Math.sin(a)];tube(p,[.035,.24,0],.025,.105,bark);}
const scaffolds=[[-1.25,2.7,.35],[.9,3.1,-.8],[.35,3.7,.9],[-.25,3.4,-1.15],[1.45,2.4,.7]];
for(let i=0;i<scaffolds.length;i++){let start=i===4?[.06,.62,.02]:fork,end=scaffolds[i],mid=mix(start,end,.48);mid[0]+=(rnd()-.5)*.4;mid[2]+=(rnd()-.5)*.4;tube(start,mid,.105-i*.008,.075-i*.006,bark);tube(mid,end,.075-i*.006,.036,bark);
for(let j=0;j<5;j++){let a=i*2.4+j*1.9+rnd()*.5,base=mix(mid,end,.22+j*.17),reach=.55+rnd()*.65,tip=add(base,[Math.cos(a)*reach,.55+rnd()*.85,Math.sin(a)*reach]);tube(base,tip,.032,.012,bark);for(let k=0;k<5;k++){let b=mix(base,tip,.18+k*.19),ang=a+(k%2?1:-1)*(.65+rnd()*.5),t=add(b,[.38*Math.cos(ang),.32+rnd()*.4,.38*Math.sin(ang)]);tube(b,t,.011,.003,bark);tips.push([b,t,ang]);}}}
for(let i=0;i<tips.length;i++){let [b,t,a]=tips[i];let local=(seed^Math.imul(i+1,2654435761))>>>0;const r=()=>((local=(Math.imul(local,1664525)+1013904223)>>>0)/4294967296);
if(stage!=='dry')for(let j=0;j<leafN;j++){let p=mix(b,t,.15+.85*j/leafN),ang=a+(j%2?1:-1)*1.25+r()*.6,d=[Math.cos(ang),.22+r()*.35,Math.sin(ang)],w=[-Math.sin(ang),0,Math.cos(ang)],len=.085+r()*.060,base=add(p,mul(d,.025)),tip=add(base,mul(d,len)),col=stage==='fall'?[.65+r()*.28,.18+r()*.4,.045]:stage==='young'?[.44,.35+r()*.16,.30]:[.17+r()*.09,.34+r()*.13,.27];tube(p,base,.0015,.001,col,3);let prev=[base,base,base];for(let k=1;k<=5;k++){let f=k/5,center=mix(base,tip,f),width=.049*Math.pow(Math.sin(Math.PI*f),.8)*(.6+.5*f),row=[add(center,mul(w,width)),add(center,[0,.008*Math.sin(Math.PI*f),0]),add(center,mul(w,-width))];for(let m=0;m<2;m++){quad(prev[m],row[m],row[m+1],prev[m+1],col);quad(prev[m+1],row[m+1],row[m],prev[m],mul(col,.8));}prev=row;}}
if(stage==='mature'&&i%2===0){let top=add(t,[0,.24,0]);tube(t,top,.002,.001,[.43,.28,.29],3);for(let j=0;j<hairs;j++){let f=.15+.8*r(),p=mix(t,top,f),ang=r()*6.283,rad=(.06+.07*r())*Math.sin(Math.PI*f),q=add(p,[Math.cos(ang)*rad,.04+r()*.06,Math.sin(ang)*rad]),e=add(q,[Math.cos(ang)*.045,.025,Math.sin(ang)*.045]);tube(p,q,.0009,.00065,[.56,.34,.42],3);tube(q,e,.00065,.00025,[.66,.43,.51],3);}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}
export const metadata = {
  "id": "tz-cotinus-obovatus",
  "scientific": "Cotinus obovatus",
  "common": "American Smoke Tree",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=COOB2",
  "morphology": "Short trunk, open spreading gnarled crown, dark bark, alternate entire obovate blue-green leaves, pink-purple airy panicles, orange-red fall color; deciduous.",
  "notes": "Wildflower Center consulted. Single short trunk with low asymmetric scaffolds is one representative form; root flare, bark facet shading, branch counts and hair density are artistic approximations. Dormant architecture shared across LODs; visual inspection pending. Owner foliage revision: additional interior leafy branchlets, increased alternate leaf counts at every LOD, and slightly broader obovate blades; retains asymmetric crown, smoky panicles, autumn color and deciduous winter state.",
  "triangleCounts": {
    "leafy": {
      "high": 107506,
      "medium": 63754,
      "low": 34586
    },
    "young": {
      "high": 107506,
      "medium": 63754,
      "low": 34586
    },
    "mature": {
      "high": 124516,
      "medium": 72448,
      "low": 38744
    },
    "fall": {
      "high": 107506,
      "medium": 63754,
      "low": 34586
    },
    "dry": {
      "high": 3006,
      "medium": 2004,
      "low": 1336
    }
  },
  "tests": {
    "combinations": 75,
    "finiteBuffers": true,
    "seedRepeatability": true,
    "seedVariation": true,
    "warnings": []
  },
  "stageLabels": {
    "leafy": "Blue-green foliage",
    "young": "Young pinkish foliage",
    "mature": "Smoky panicles",
    "fall": "Orange-red foliage",
    "dry": "Dormant bare crown"
  },
  "framing": "bounds",
  "ready": true
};
