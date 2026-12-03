export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),dc=(m,start)=>age===1?m:Math.max(start,Math.round(start+(m-start)*age));
let s=seed>>>0;const R=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296),D={high:3,medium:2,low:1}[detail],P=[],N=[],C=[];
const A=(a,b)=>a.map((v,i)=>v+b[i]),M=(a,k)=>a.map(v=>v*k),S=(a,b)=>A(a,M(b,-1)),X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],U=a=>M(a,1/(Math.hypot(...a)||1));
function tri(a,b,c,col){let n=X(S(b,a),S(c,a));if(Math.hypot(...n)<1e-12)return;n=U(n);for(const v of [a,b,c]){P.push(...v);N.push(...n);C.push(...col)}}
function tube(a,b,r,t,col,k=3){let d=U(S(b,a)),u=U(X(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=X(d,u);let ring=(o,w,i)=>A(o,M(A(M(u,Math.cos(i*2*Math.PI/k)),M(v,Math.sin(i*2*Math.PI/k))),w));for(let i=0;i<k;i++){let x=ring(a,r,i),y=ring(a,r,i+1),z=ring(b,t,i),w=ring(b,t,i+1);tri(x,y,z,col);tri(y,w,z,col)}}
const dry=stage==='dry',fall=stage==='fall',young=stage==='young',scale=young?.7:1,green=dry?[.53,.43,.25]:fall?[.43,.48,.23]:[.23,.43,.19],stem=dry?[.56,.45,.27]:[.40,.51,.23];
for(let i=0;i<dc(12+D*8,5);i++){let ang=i*2.399+R()*.4,d=[Math.cos(ang),0,Math.sin(ang)],u=[-d[2],0,d[0]],base=M(d,.025*Math.sqrt(R())),len=(.16+R()*.20)*scale,reach=len*(.3+R()*.65),h=len*(.65+R()*.25),width=.0011+R()*.0012,prev,col=M(green,.82+R()*.3);for(let j=0;j<=D*3+3;j++){let t=j/(D*3+3),mid=A(base,A(M(d,reach*t*t),[0,h*(Math.sin(t*2.0)),0])),w=width*(1-.85*t*t),row=[A(mid,M(u,w)),A(mid,[0,w*.6,0]),A(mid,M(u,-w))];if(prev)for(let k=0;k<2;k++){tri(prev[k],row[k],row[k+1],col);tri(prev[k],row[k+1],prev[k+1],col);tri(row[k+1],row[k],prev[k],col);tri(prev[k+1],row[k+1],prev[k],col)}prev=row}}
if(stage!=='leafy')for(let i=0;i<dc(7+D*3,1);i++){let a=i*2.399+R()*.5,d=[Math.cos(a),0,Math.sin(a)],base=M(d,.018+R()*.018),h=(.24+R()*.25)*scale,mid=A(base,A(M(d,.025),[0,h*.55,0])),top=A(base,A(M(d,.055+R()*.035),[0,h,0]));tube(base,mid,.0015,.0012,stem);tube(mid,top,.0012,.0008,stem);let count=5+Math.floor(R()*7),headcol=dry?[.47,.32,.17]:fall?[.58,.45,.24]:[.48,.55,.25];for(let j=0;j<count;j++){let t=j/(count-1),o=A(top,[0,-.028*t,0]),phi=a+j*2.399;for(let k=0;k<3+D;k++){let q=phi+k*2.399,v=[Math.cos(q),0,Math.sin(q)],b=A(o,A(M(v,.0025),[0,.002,0])),c=A(b,A(M(v,.0015),[0,.002,0])),tip=A(c,A(M(v,.001),[0,.002,0]));tube(o,b,.0005,.0013,headcol,4);tube(b,c,.0013,.0007,headcol,4);tube(c,tip,.0007,.00012,headcol,3)}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata={
  "id": "tz-carex-perdentata",
  "scientific": "Carex perdentata",
  "common": "Sand Sedge",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=CAPE40",
  "morphology": "https://worldfloraonline.org/taxon/wfo-0000349933 ; https://www.npsot.org/posts/native-plant/carex-perdentata/",
  "notes": "Original tufted sedge with narrow folded arching blades, upright triangular culms, compact groups of 5–11 spikes and tapered beaked perigynia. Counts, seasonal color and enlarged reproductive details are artistic approximations. Wildflower Center designated primary; profile not independently verified in this run. No imported assets. NPSOT describes a cool-season clumping perennial with spring fruiting; WFO species treatment describes no conspicuous rhizomes. Short inconspicuous rhizomes may be present; no basis for aggressive continuous cover or autonomous recruitment. Seed reproduction and clump development; existing semi-evergreen palette and NPSOT deciduous description differ, so seasonal brown foliage is illustrative. https://www.npsot.org/posts/native-plant/carex-perdentata/ https://worldfloraonline.org/taxon/wfo-0000349933",
  "triangleCounts": {
    "leafy": {
      "high": 3456,
      "medium": 2016,
      "low": 960
    },
    "young": {
      "high": 19488,
      "medium": 12952,
      "low": 8648
    },
    "mature": {
      "high": 19488,
      "medium": 12952,
      "low": 8648
    },
    "fall": {
      "high": 19488,
      "medium": 12952,
      "low": 8648
    },
    "dry": {
      "high": 19488,
      "medium": 12952,
      "low": 8648
    }
  },
  "tests": "75 base, 150 development and 75 exact mature buffer comparisons passed in connector evaluator. Visual/browser review pending.",
  "stageLabels": {
    "leafy": "Vegetative tuft",
    "young": "Emerging spikes",
    "mature": "Mature spikes",
    "fall": "Ripening fruit",
    "dry": "Dry foliage and spikes"
  },
  "framing": "bounds",
  "ready": true,
  "architectureNote": "Progressively increases leaf count and fertile culms within the individual tuft, retaining exact mature geometry. No independent colony overlay.",
  "growthProfile": {
    "scientific": "Carex perdentata",
    "habit": "Cool-season clumping perennial sedge with arching narrow leaves and clustered spikes",
    "reference": {
      "height": [
        1,
        3
      ],
      "spread": [
        1,
        3
      ],
      "foliage": null
    },
    "design": {
      "height": 1.5,
      "spread": 1.5,
      "initialHeight": 0.35,
      "initialSpread": 0.3,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Native Plant Society of Texas",
        "https://www.npsot.org/posts/native-plant/carex-perdentata/"
      ],
      [
        "World Flora Online / Flora of North America",
        "https://worldfloraonline.org/taxon/wfo-0000349933"
      ]
    ],
    "note": "NPSOT gives 1–3 ft height and spread; WFO describes culms 17–75 cm, occasionally 90 cm. Retain existing 1.5 x 1.5 ft design. Installation and growth timing estimated. BONAP map linked by NPSOT taxon 8614; county colors not independently checked."
  },
  "growthArchitecture": true
};
