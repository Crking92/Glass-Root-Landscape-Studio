export function buildSpecies(seed=42,stage='mature',detail='high'){
let s=seed>>>0;const rnd=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a));if(Math.hypot(...n)<1e-12)return;n=unit(n);for(const v of [a,b,c]){P.push(...v);N.push(...n);C.push(...col)}}
function quad(a,b,c,d,col){tri(a,b,c,col);tri(a,c,d,col)}
function tube(a,b,ra,rb,col,k){let w=unit(sub(b,a)),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),ring=(p,r,j)=>add(p,add(mul(u,r*Math.cos(j*2*Math.PI/k)),mul(v,r*Math.sin(j*2*Math.PI/k))));for(let j=0;j<k;j++)quad(ring(a,ra,j),ring(a,ra,j+1),ring(b,rb,j+1),ring(b,rb,j),col)}
const lod={high:3,medium:2,low:1}[detail],young=stage==='young',dry=stage==='dry',fall=stage==='fall',scale=young?.48:1;
function leaf(b,a,L){let u=[Math.cos(a),-.22,Math.sin(a)],v=[-Math.sin(a),0,Math.cos(a)],at=(t,w)=>add(b,add(mul(u,L*t),mul(v,L*w))),col=fall?[.48,.48,.13]:[.19,.42,.17];let outline=[at(0,0),at(-.08,.23),at(.17,.43),at(.49,.37),at(.78,.19),at(1,0),at(.78,-.19),at(.49,-.37),at(.17,-.43),at(-.08,-.23)],m=add(at(.4,0),[0,.008,0]);for(let j=0;j<outline.length;j++){tri(m,outline[j],outline[(j+1)%outline.length],col);tri(m,outline[(j+1)%outline.length],outline[j],mul(col,.85))}}
function berry(b,rad,col){let k=lod===3?8:5;for(let j=0;j<k;j++){let a=j*2*Math.PI/k,z=(j+1)*2*Math.PI/k,p=add(b,[rad*Math.cos(a),0,rad*Math.sin(a)]),q=add(b,[rad*Math.cos(z),0,rad*Math.sin(z)]);tri(add(b,[0,rad,0]),q,p,col);tri(add(b,[0,-rad,0]),p,q,col)}}
for(let i=0;i<4;i++){let a=rnd()*6.28,h=(1.6+rnd()*1.1)*scale,reach=(.35+rnd()*.45)*scale,phase=rnd()*6.28;const at=t=>[scale*.035*i+reach*t*Math.cos(a+phase*t+5*t*t),h*t,reach*t*Math.sin(a+phase*t+5*t*t)];for(let j=0;j<24;j++)tube(at(j/24),at((j+1)/24),(.009-.007*j/24)*scale,(.009-.007*(j+1)/24)*scale,[.34,.25,.16],lod+3);
for(let j=1;j<=12;j++){let b=at(j/13),az=a+j*2.399,tip=add(b,[Math.cos(az)*.24*scale,.12*scale,Math.sin(az)*.24*scale]);tube(b,tip,.0025*scale,.0008*scale,[.30,.37,.17],lod+3);for(let k=0;k<6;k++){let t=(k+1)/6,q=add(b,mul(sub(tip,b),t)),phi=az+k*2.399,L=(.065+.04*rnd())*scale,fruit=rnd();if(!dry&&k%(4-lod)===0)leaf(q,phi,L);if((stage==='mature'||fall)&&fruit<.28&&k%(4-lod)===0){for(let z=0;z<3;z++){let e=add(q,[.012*Math.cos(z*2.4),-.035-z*.008,.012*Math.sin(z*2.4)]);tube(q,e,.0008,.0005,[.39,.40,.17],3);berry(e,.0045,fall?[.74,.045,.035]:[.57,.13,.08])}}}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}}
export const metadata={
  "id": "tz-cocculus-carolinus",
  "scientific": "Cocculus carolinus",
  "common": "Carolina Snailseed",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=COCA",
  "morphology": "Twining woody vine with alternate broadly heart-shaped leaves and clusters of red drupes.",
  "notes": "Original geometry; unsupported display uses an implied climbing support. Stem count, leaf outline, fruit arrangement and seasonal colors are artistic approximations. Wildflower Center queue reference not independently retrieved. Woody paths remain consistent across LODs.",
  "triangleCounts": {
    "leafy": {
      "high": 7488,
      "medium": 4320,
      "low": 3072
    },
    "young": {
      "high": 7488,
      "medium": 4320,
      "low": 3072
    },
    "mature": {
      "high": 12702,
      "medium": 6192,
      "low": 4416
    },
    "fall": {
      "high": 12702,
      "medium": 6192,
      "low": 4416
    },
    "dry": {
      "high": 1728,
      "medium": 1440,
      "low": 1152
    }
  },
  "tests": 75,
  "stageLabels": {
    "leafy": "Leafy vine",
    "young": "Young vine",
    "mature": "Fruiting vine",
    "fall": "Red fruit",
    "dry": "Dormant stems"
  },
  "framing": "bounds",
  "ready": true
};
