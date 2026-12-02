// Original procedural pecan, MIT.
export function buildSpecies(seed=42,stage='mature',detail='high'){
let s=seed>>>0;const rnd=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296),P=[],N=[],C=[],add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,k)=>a.map(v=>v*k),sub=(a,b)=>add(a,mul(b,-1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
const tri=(a,b,c,col)=>{let n=unit(cross(sub(b,a),sub(c,a)));for(const v of [a,b,c]){P.push(...v);N.push(...n);C.push(...col)}};
const d={high:3,medium:2,low:1}[detail],wood=[.34,.29,.23],green=stage==='fall'?[.73,.60,.20]:stage==='young'?[.48,.65,.24]:[.23,.43,.14];
function tube(a,b,r,t,col,k=6){const u=unit(sub(b,a)),v=unit(cross(u,Math.abs(u[1])>.9?[1,0,0]:[0,1,0])),w=cross(u,v);const ring=(p,r,i)=>add(p,add(mul(v,r*Math.cos(i*2*Math.PI/k)),mul(w,r*Math.sin(i*2*Math.PI/k))));for(let i=0;i<k;i++){let A=ring(a,r,i),B=ring(a,r,i+1),D=ring(b,t,i),E=ring(b,t,i+1);tri(A,B,D,col);tri(B,E,D,col)}}
function leaflet(a,angle,len,width){const u=[Math.cos(angle),.12,Math.sin(angle)],v=[-Math.sin(angle),0,Math.cos(angle)],tip=add(a,mul(u,len)),mid=add(a,mul(u,len*.45)),ridge=add(mid,[0,width*.23,0]);const l=add(mid,mul(v,width)),r=add(mid,mul(v,-width));let col=green.map(x=>x*(.85+.25*rnd()));tri(a,l,ridge,col);tri(l,tip,ridge,col);tri(tip,r,ridge,col);tri(r,a,ridge,col)}
function compound(a,angle){let u=[Math.cos(angle),.2,Math.sin(angle)],len=.38+.14*rnd();tube(a,add(a,mul(u,len)),.006,.002,green,3);for(let i=0;i<5;i++){let p=add(a,mul(u,len*(i+1)/6));for(let side of [-1,1])leaflet(p,angle+side*(.8+.3*rnd()),.12+.06*Math.sin((i+1)*Math.PI/6),.027)}leaflet(add(a,mul(u,len)),angle,.15,.027)}
let trunk=[0,0,0];for(let k=0;k<9;k++){let a=k*2*Math.PI/9,reach=.65+.45*rnd();tube([Math.cos(a)*reach,0,Math.sin(a)*reach],[0,.85,0],.12,.26,wood,8);}for(let i=0;i<8;i++){let end=[(rnd()-.5)*.35,(i+1)*2.35,(rnd()-.5)*.35];tube(trunk,end,.70*(1-i/8),.70*(1-(i+.85)/8),wood,8);trunk=end;}
for(let i=0;i<15;i++){let angle=i*2.399+rnd()*.35,y=5.8+i*.78,a=[0,y,0],span=6.7*Math.sin(Math.PI*(i+3)/20),b=[Math.cos(angle)*span*.55,y+2.2,Math.sin(angle)*span*.55],c=[Math.cos(angle)*span,y+3.4,Math.sin(angle)*span];tube(a,b,.24*(1-i/19),.12,wood);tube(b,c,.12,.035,wood);for(let j=0;j<5;j++){let t=(j+1)/6,p=add(b,mul(sub(c,b),t)),ang=angle+(j%2?1:-1)*(.65+rnd()*.5),q=add(p,[Math.cos(ang)*2.1,1.2+rnd(),Math.sin(ang)*2.1]);tube(p,q,.045,.012,wood,5);for(let k=0;k<4*d;k++){let az=ang+(k%2?1:-1)*(.6+rnd()),o=add(p,mul(sub(q,p),(k+1)/(4*d+1))),e=add(o,[Math.cos(az)*(.5+rnd()),.35,Math.sin(az)*(.5+rnd())]);tube(o,e,.012,.004,wood,3);if(stage!=='dry'){for(let h=0;h<3*d;h++)compound(add(o,mul(sub(e,o),(h+1)/(3*d+1))),az+(h%2?1:-1)*.9);if(stage==='young'&&k%3===0)for(let h=0;h<3;h++)tube(add(e,[h*.04,0,0]),add(e,[h*.04,-.16,0]),.015,.008,[.55,.57,.22],5);if(stage==='fall'&&k%3===0)tube(e,add(e,[0,-.055,0]),.019,.012,[.39,.46,.17],7)}}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-carya-illinoinensis",
  "scientific": "Carya illinoinensis",
  "common": "Pecan",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=CAIL2",
  "morphology": "https://www.wildflower.org/gallery/species.php?id_plant=CAIL2",
  "notes": "Original open-grown deciduous tree with single massive trunk with flared root collar and elevated ascending scaffold limbs, alternate compound sprays of narrow pointed leaflets, hanging spring catkins and green autumn husks. Crown density, leaflet dimensions and seasonal colors stylized; fine serration omitted. Approximate 20 m specimen.",
  "triangleCounts": {
    "leafy": {
      "high": 411782,
      "medium": 184982,
      "low": 48182
    },
    "young": {
      "high": 420782,
      "medium": 191732,
      "low": 52682
    },
    "mature": {
      "high": 411782,
      "medium": 184982,
      "low": 48182
    },
    "fall": {
      "high": 415982,
      "medium": 188132,
      "low": 50282
    },
    "dry": {
      "high": 6782,
      "medium": 4982,
      "low": 3182
    }
  },
  "tests": "75 independent validation cases passed; seed repeatability and variation passed.",
  "stageLabels": {
    "leafy": "Green foliage",
    "young": "Spring catkins",
    "mature": "Mature canopy",
    "fall": "Autumn nuts",
    "dry": "Dormant branches"
  },
  "framing": "bounds",
  "ready": true
};
