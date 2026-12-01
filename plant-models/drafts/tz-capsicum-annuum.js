// Original procedural mesh, MIT.
export function buildSpecies(seed=42,stage='mature',detail='high'){
let s=seed>>>0;const R=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296),D={high:3,medium:2,low:1}[detail]||2,P=[],N=[],C=[];
const A=(a,b)=>a.map((v,i)=>v+b[i]),M=(a,k)=>a.map(v=>v*k),S=(a,b)=>A(a,M(b,-1)),X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],U=a=>M(a,1/(Math.hypot(...a)||1));
function tri(a,b,c,col){let n=X(S(b,a),S(c,a));if(Math.hypot(...n)<1e-11)return;n=U(n);for(const v of [a,b,c]){P.push(...v);N.push(...n);C.push(...col)}}
function tube(a,b,r,t,col,k=D+4){let d=U(S(b,a)),u=U(X(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=X(d,u);let ring=(o,w,i)=>A(o,M(A(M(u,Math.cos(i*2*Math.PI/k)),M(v,Math.sin(i*2*Math.PI/k))),w));for(let i=0;i<k;i++){let x=ring(a,r,i),y=ring(a,r,i+1),z=ring(b,t,i),w=ring(b,t,i+1);tri(x,y,z,col);tri(y,w,z,col)}}
const dry=stage==='dry',fall=stage==='fall',young=stage==='young',scale=young?.58:1,wood=dry?[.43,.32,.22]:[.35,.42,.23],green=fall?[.42,.48,.19]:[.22,.45,.17];
function leaf(a,ang){let d=[Math.cos(ang),.12+R()*.4,Math.sin(ang)],u=[-Math.sin(ang),0,Math.cos(ang)],b=A(a,M(d,.012*scale)),len=(.035+R()*.025)*scale,w=len*.25,col=M(green,.85+R()*.25);tube(a,b,.001,.0006,wood,4);let prev;for(let j=0;j<=D+3;j++){let t=j/(D+3),mid=A(A(b,M(d,len*t)),[0,.006*Math.sin(Math.PI*t)-.012*t*t,0]),width=w*Math.sin(Math.PI*t)**.8*(1.15-.4*t),row=[A(mid,M(u,width)),A(mid,[0,width*.18,0]),A(mid,M(u,-width))];if(prev)for(let k=0;k<2;k++){tri(prev[k],row[k],row[k+1],col);tri(prev[k],row[k+1],prev[k+1],col);tri(row[k+1],row[k],prev[k],[.36,.49,.23]);tri(prev[k+1],row[k+1],prev[k],[.36,.49,.23])}prev=row}}
function reproductive(a,ang,fruit){let d=[Math.cos(ang),0,Math.sin(ang)],b=A(a,A(M(d,.018),[0,.009,0])),o=A(b,A(M(d,.009),[0,-.012,0]));tube(a,b,.0008,.00065,wood,4);tube(b,o,.00065,.0005,wood,4);if(fruit){let col=fall?[.85,.065,.025]:[.32,.49,.12],mid=A(o,[0,-.004,0]),end=A(o,[0,-.011,0]);tube(o,mid,.002,.0045,col,D+5);tube(mid,end,.0045,.001,col,D+5);return}for(let k=0;k<5;k++){let t=ang+k*2*Math.PI/5,u=[Math.cos(t),0,Math.sin(t)],v=[-u[2],0,u[0]],m=A(o,A(M(u,.004),[0,-.002,0])),tip=A(o,A(M(u,.008),[0,-.004,0])),l=A(m,M(v,.0025)),r=A(m,M(v,-.0025));for(const q of [[o,l,m],[l,tip,m],[tip,r,m],[r,o,m]]){tri(...q,[.96,.95,.87]);tri(q[2],q[1],q[0],[.89,.91,.80])}tube(A(o,M(u,.0015)),A(o,A(M(u,.0025),[0,-.003,0])),.00065,.0005,[.82,.73,.38],4)}}
for(let i=0;i<5;i++){let ang=i*2.399+R()*.45,h=(.39+R()*.22)*scale,spread=(.12+R()*.14)*scale,d=[Math.cos(ang),0,Math.sin(ang)],base=M(d,.018),mid=A(M(d,spread*.45),[0,h*.48,0]),top=A(M(d,spread),[0,h,0]);tube(base,mid,.008*scale,.004*scale,wood);tube(mid,top,.004*scale,.0015,wood);for(let j=0;j<4+D;j++){let t=.12+.83*j/(3+D),a=A(mid,M(S(top,mid),t)),q=ang+j*2.399,reach=(.09+R()*.08)*scale,b=A(a,[Math.cos(q)*reach,.07*scale,Math.sin(q)*reach]);tube(a,b,.0025,.001,wood);for(let k=1;k<=4+D;k++){let o=A(a,M(S(b,a),k/(4+D))),phi=q+k*2.399;if(!dry){leaf(o,phi);if(k%3===0)leaf(o,phi+2.6)}if(k%2===0&&(stage==='mature'||fall||young&&k===4))reproductive(o,phi,fall||stage==='mature'&&R()<.28)}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata = {
  "id": "tz-capsicum-annuum",
  "scientific": "Capsicum annuum",
  "common": "Chile Tepin",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=CAAN4",
  "morphology": "https://www.wildflower.org/herbaria/show.php?id=496",
  "notes": "Native wild var. glabriusculum form; branched subshrub, pointed ovate leaves, white five-lobed axillary flowers, recurved peduncles and small red berries. See https://www.wildflower.org/plants/result.php?id_plant=CAANG . Original artistic geometry; dry stage represents frost dieback, not universal phenology. No external assets.",
  "triangleCounts": {
    "leafy": {
      "high": 15750,
      "medium": 10080,
      "low": 5150
    },
    "young": {
      "high": 19110,
      "medium": 12960,
      "low": 7550
    },
    "mature": {
      "high": 24630,
      "medium": 17732,
      "low": 8998
    },
    "fall": {
      "high": 20790,
      "medium": 14040,
      "low": 7150
    },
    "dry": {
      "high": 630,
      "medium": 480,
      "low": 350
    }
  },
  "tests": {
    "smoke": 15,
    "seedRepeatability": true,
    "seedVariation": true
  },
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Young / early flowers",
    "mature": "Flowers and green fruit",
    "fall": "Red berries",
    "dry": "Dry stems"
  },
  "framing": "bounds",
  "ready": true
};
