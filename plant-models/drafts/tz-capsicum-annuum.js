// Original procedural mesh, MIT.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),dc=(m,start)=>age===1?m:Math.max(start,Math.round(start+(m-start)*age));
let s=seed>>>0;const R=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296),D={high:3,medium:2,low:1}[detail]||2,P=[],N=[],C=[];
const A=(a,b)=>a.map((v,i)=>v+b[i]),M=(a,k)=>a.map(v=>v*k),S=(a,b)=>A(a,M(b,-1)),X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],U=a=>M(a,1/(Math.hypot(...a)||1));
function tri(a,b,c,col){let n=X(S(b,a),S(c,a));if(Math.hypot(...n)<1e-11)return;n=U(n);for(const v of [a,b,c]){P.push(...v);N.push(...n);C.push(...col)}}
function tube(a,b,r,t,col,k=D+4){let d=U(S(b,a)),u=U(X(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=X(d,u);let ring=(o,w,i)=>A(o,M(A(M(u,Math.cos(i*2*Math.PI/k)),M(v,Math.sin(i*2*Math.PI/k))),w));for(let i=0;i<k;i++){let x=ring(a,r,i),y=ring(a,r,i+1),z=ring(b,t,i),w=ring(b,t,i+1);tri(x,y,z,col);tri(y,w,z,col)}}
const dry=stage==='dry',fall=stage==='fall',young=stage==='young',scale=young?.58:1,wood=dry?[.43,.32,.22]:[.35,.42,.23],green=fall?[.42,.48,.19]:[.22,.45,.17];
function leaf(a,ang){let d=[Math.cos(ang),.12+R()*.4,Math.sin(ang)],u=[-Math.sin(ang),0,Math.cos(ang)],b=A(a,M(d,.012*scale)),len=(.035+R()*.025)*scale,w=len*.25,col=M(green,.85+R()*.25);tube(a,b,.001,.0006,wood,4);let prev;for(let j=0;j<=D+3;j++){let t=j/(D+3),mid=A(A(b,M(d,len*t)),[0,.006*Math.sin(Math.PI*t)-.012*t*t,0]),width=w*Math.sin(Math.PI*t)**.8*(1.15-.4*t),row=[A(mid,M(u,width)),A(mid,[0,width*.18,0]),A(mid,M(u,-width))];if(prev)for(let k=0;k<2;k++){tri(prev[k],row[k],row[k+1],col);tri(prev[k],row[k+1],prev[k+1],col);tri(row[k+1],row[k],prev[k],[.36,.49,.23]);tri(prev[k+1],row[k+1],prev[k],[.36,.49,.23])}prev=row}}
function reproductive(a,ang,fruit){let d=[Math.cos(ang),0,Math.sin(ang)],b=A(a,A(M(d,.018),[0,.009,0])),o=A(b,A(M(d,.009),[0,-.012,0]));tube(a,b,.0008,.00065,wood,4);tube(b,o,.00065,.0005,wood,4);if(fruit){let col=fall?[.85,.065,.025]:[.32,.49,.12],mid=A(o,[0,-.004,0]),end=A(o,[0,-.011,0]);tube(o,mid,.002,.0045,col,D+5);tube(mid,end,.0045,.001,col,D+5);return}for(let k=0;k<5;k++){let t=ang+k*2*Math.PI/5,u=[Math.cos(t),0,Math.sin(t)],v=[-u[2],0,u[0]],m=A(o,A(M(u,.004),[0,-.002,0])),tip=A(o,A(M(u,.008),[0,-.004,0])),l=A(m,M(v,.0025)),r=A(m,M(v,-.0025));for(const q of [[o,l,m],[l,tip,m],[tip,r,m],[r,o,m]]){tri(...q,[.96,.95,.87]);tri(q[2],q[1],q[0],[.89,.91,.80])}tube(A(o,M(u,.0015)),A(o,A(M(u,.0025),[0,-.003,0])),.00065,.0005,[.82,.73,.38],4)}}
for(let i=0;i<dc(5,2);i++){let ang=i*2.399+R()*.45,h=(.39+R()*.22)*scale,spread=(.12+R()*.14)*scale,d=[Math.cos(ang),0,Math.sin(ang)],base=M(d,.018),mid=A(M(d,spread*.45),[0,h*.48,0]),top=A(M(d,spread),[0,h,0]);tube(base,mid,.008*scale,.004*scale,wood);tube(mid,top,.004*scale,.0015,wood);const branches=dc(4+D,2);for(let j=0;j<branches;j++){let t=.12+.83*j/(branches-1),a=A(mid,M(S(top,mid),t)),q=ang+j*2.399,reach=(.09+R()*.08)*scale,b=A(a,[Math.cos(q)*reach,.07*scale,Math.sin(q)*reach]);tube(a,b,.0025,.001,wood);const nodes=dc(4+D,2);for(let k=1;k<=nodes;k++){let o=A(a,M(S(b,a),k/nodes)),phi=q+k*2.399;if(!dry){leaf(o,phi);if(k%3===0)leaf(o,phi+2.6)}if(k%2===0&&(stage==='mature'||fall||young&&k===4))reproductive(o,phi,fall||stage==='mature'&&R()<.28)}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata={
  "id": "tz-capsicum-annuum",
  "scientific": "Capsicum annuum",
  "common": "Chile Tepin",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=CAAN4",
  "morphology": "https://www.wildflower.org/herbaria/show.php?id=496",
  "notes": "Native wild var. glabriusculum form; branched subshrub, pointed ovate leaves, white five-lobed axillary flowers, recurved peduncles and small red berries. See https://www.wildflower.org/plants/result.php?id_plant=CAANG . Original artistic geometry; dry stage represents frost dieback, not universal phenology. No external assets. Restrict visualization to wild native Capsicum annuum var. glabriusculum (not domesticated or nonnative C. annuum varieties); broad existing ID/name retained, exact variety identity review recommended. Wildflower Center CAANG lists annual duration and height up to 2 ft, while FNPS describes short-lived perennial in warmer Florida; winter dieback or survival varies with climate. Seed dispersal by fruit-eating birds, no verified clonal expansion; no colony overlay. Existing draft has simplified elongated pendant fruit and flowers; true wild form commonly has small round/ovoid fruit on erect pedicels (WFO), flag for visual refinement before approval, preserve prior draft geometry in this age migration. https://www.worldfloraonline.org/taxon/wfo-0001019999",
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
  "tests": "75 base, 150 development and 75 exact mature buffer comparisons passed in connector evaluator. Visual/browser review pending.",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Young / early flowers",
    "mature": "Flowers and green fruit",
    "fall": "Red berries",
    "dry": "Dry stems"
  },
  "framing": "bounds",
  "ready": true,
  "architectureNote": "Adds basal stems, laterals, leaf nodes and reproductive positions; retains exact prior mature geometry. No seed renewal simulated.",
  "growthProfile": {
    "scientific": "Capsicum annuum",
    "habit": "Wild var. glabriusculum form, branching frost-sensitive subshrub or annual",
    "reference": {
      "height": [
        0,
        2
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 2.5,
      "spread": 2,
      "initialHeight": 0.4,
      "initialSpread": 0.3,
      "heightYears": 1,
      "spreadYears": 1
    },
    "sources": [
      [
        "Wildflower Center wild variety",
        "https://www.wildflower.org/plants/result.php?id_plant=CAANG"
      ],
      [
        "Wildflower Center species profile",
        "https://www.wildflower.org/plants/result.php?id_plant=CAAN4"
      ],
      [
        "Florida Native Plant Society",
        "https://www.fnps.org/plant/capsicum-annuum-var-glabriusculum"
      ],
      [
        "World Flora Online",
        "https://www.worldfloraonline.org/taxon/wfo-0001019999"
      ]
    ],
    "note": "Wildflower Center reports upper height about 2 ft (zero means unknown lower bound); FNPS describes 3 x 2.5 ft in Florida, not local typical size. Retain existing 2.5 x 2 ft design pending review; stock/timing estimated, no survival prediction. Native variety only; BONAP county verification not repeated."
  },
  "growthArchitecture": true
};
