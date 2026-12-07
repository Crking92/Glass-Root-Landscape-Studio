export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),grow=(a,b)=>Math.round(a+(b-a)*age);

let s=seed>>>0;const rnd=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296), P=[],N=[],C=[],q={high:3,medium:2,low:1}[detail]||2;
const add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,k)=>a.map(v=>v*k),sub=(a,b)=>add(a,mul(b,-1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));for(const v of [a,b,c]){P.push(...v);N.push(...n);C.push(...col)}}
const bark=[.39,.34,.29];
function tube(a,b,r,t,col=bark,k=4+q*2){const d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=cross(d,u);for(let i=0;i<k;i++){const ring=j=>add(mul(u,Math.cos(j*6.283185/k)),mul(v,Math.sin(j*6.283185/k)));let x=ring(i),y=ring(i+1),A=add(a,mul(x,r)),B=add(a,mul(y,r)),D=add(b,mul(x,t)),E=add(b,mul(y,t));tri(A,B,D,col);tri(B,E,D,col)}}
function blade(a,ang,len,w,col){const d=[Math.cos(ang),-.18,Math.sin(ang)],u=[-Math.sin(ang),0,Math.cos(ang)];let prev=a,L=a,R=a;for(let i=1;i<=q+2;i++){let t=i/(q+2),m=add(a,mul(d,len*t)),width=w*Math.pow(Math.sin(Math.PI*t),.85)*(i%2?.91:1),l=add(m,mul(u,width)),r=add(m,mul(u,-width));m[1]+=.012*Math.sin(Math.PI*t);tri(prev,L,m,col);tri(L,l,m,col);tri(prev,m,R,col);tri(R,m,r,col);prev=m;L=l;R=r}}
function leaf(a,ang){const h=add(a,[.10*Math.cos(ang),.035,.10*Math.sin(ang)]);tube(a,h,.003,.001,[.36,.48,.19],4);let col=stage==='fall'?[.65+rnd()*.23,.36+rnd()*.25,.09]:[.16+rnd()*.10,.36+rnd()*.19,.12+rnd()*.06];for(let j=-2;j<=2;j++)blade(h,ang+j*.62,.15-Math.abs(j)*.025,.026-Math.abs(j)*.003,col)}
function fruit(a){const r=.022,col=[.57,.45,.24];for(let j=0;j<8;j++){let t=j*Math.PI/4,u=[Math.cos(t)*r,0,Math.sin(t)*r],v=[Math.cos(t+Math.PI/4)*r,0,Math.sin(t+Math.PI/4)*r];tri(add(a,u),add(a,v),add(a,[0,r,0]),col);tri(add(a,v),add(a,u),add(a,[0,-r,0]),col);tube(add(a,u),add(a,mul(u,1.22)),.004,0,col,3)}}
function panicle(a){let b=add(a,[0,.17,0]);tube(a,b,.004,.001,[.46,.55,.22],4);for(let j=0;j<3;j++)for(let k=0;k<2;k++){let ang=k*2.094+j*1.7,base=add(a,[0,.025+j*.029,0]),tip=add(base,[Math.cos(ang)*(.055-j*.008),.018,Math.sin(ang)*(.055-j*.008)]);tube(base,tip,.002,.001,[.45,.55,.2],3);for(let p=0;p<3;p++)blade(tip,ang+p*1.57,.019,.005,[.83,.84,.43]);tube(tip,add(tip,[0,.027,0]),.001,.001,[.9,.81,.38],3)}}
let top=[.12,5.8,.1];tube([0,0,0],[.03,2.1,0],.23,.15);tube([.03,2.1,0],top,.15,.025);
for(let i=0;i<grow(4,13);i++){let ang=i*2.399+rnd()*.3,y=1.7+i*.29,rad=(2.65-1.1*Math.pow((y-3.2)/2.6,2))*(.85+rnd()*.25),a=[.03,y,0],b=[Math.cos(ang)*rad*.55,y+.65,Math.sin(ang)*rad*.55],c=[Math.cos(ang)*rad,y+1.05,Math.sin(ang)*rad];tube(a,b,.09*(1-i/18),.045);tube(b,c,.045,.012);
for(let j=0;j<grow(2,5);j++){let t=.22+j*.68/Math.max(1,grow(2,5)-1),o=add(b,mul(sub(c,b),t)),theta=ang+(j%2?1:-1)*(.6+rnd()*.65),e=add(o,[Math.cos(theta)*(.45+rnd()*.5),.3+rnd()*.55,Math.sin(theta)*(.45+rnd()*.5)]);tube(o,e,.018,.005);
for(let k=0;k<grow(2,3);k++){let f=add(o,mul(sub(e,o),.35+k*.6/Math.max(1,grow(2,3)-1))),az=theta+(k%2?1:-1)*1.1,g=add(f,[Math.cos(az)*.28,.15,Math.sin(az)*.28]);tube(f,g,.006,.002);if(stage!=='dry'){for(let l=0;l<q;l++){let h=add(f,mul(sub(g,f),(l+1)/q));leaf(h,az+1.25);leaf(h,az-1.25)}if(stage==='mature'&&k%2===0)panicle(g);if(stage==='fall'&&k===grow(2,3)-1)fruit(g)}else tube(g,add(g,[0,.025,0]),.006,.002,[.39,.24,.16],4)}
}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-aesculus-glabra",
  "scientific": "Aesculus glabra",
  "common": "Ohio Buckeye",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=AEGL",
  "morphology": [
    "Opposite palmate leaves with five pointed serrate leaflets; upright yellow-green panicles; prickly capsules; rounded deciduous crown. Confirmed: https://landscapeplants.oregonstate.edu/plants/aesculus-glabra and https://ohiodnr.gov/discover-and-learn/plants-trees/broad-leaf-trees/ohio-buckeye-aesculus-glabra"
  ],
  "notes": "Wildflower Center link supplied, not independently verified in this run. Branch layout, density, colors and simplified fruit geometry are artistic approximations. Young is a foliage appearance, not juvenile tree size; leafy and young currently share geometry. Mature represents flowering. Growth retrofit: Development adds major limbs, lateral branches, twig fans and compound foliage. Mature LOD reduced for performance. Existing palette target retained.",
  "triangleCounts": {
    "leafy": {
      "high": 132120,
      "medium": 73248,
      "low": 29976
    },
    "young": {
      "high": 132120,
      "medium": 73248,
      "low": 29976
    },
    "mature": {
      "high": 189320,
      "medium": 121088,
      "low": 68456
    },
    "fall": {
      "high": 136280,
      "medium": 77408,
      "low": 34136
    },
    "dry": {
      "high": 7320,
      "medium": 6168,
      "low": 5016
    }
  },
  "tests": "Repository validator functions: 75 base, 150 developmental; no errors or budget warnings. Visual/browser review pending.",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Young foliage",
    "mature": "Flowering",
    "fall": "Autumn fruit",
    "dry": "Dormant"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development adds major limbs, lateral branches, twig fans and compound foliage. Mature LOD reduced for performance.",
  "growthProfile": {
    "scientific": "Aesculus glabra",
    "habit": "Rounded deciduous tree with palmately compound foliage and upright yellow-green flower panicles.",
    "reference": {
      "height": [
        20,
        40
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 30,
      "spread": 22.5,
      "initialHeight": 5,
      "initialSpread": 3,
      "heightYears": 18,
      "spreadYears": 20
    },
    "sources": [
      [
        "Oregon State University",
        "https://landscapeplants.oregonstate.edu/plants/aesculus-glabra"
      ]
    ],
    "note": "Height reference from Oregon State; WFC page inaccessible. Existing palette targets retained. Former draft exceeded all triangle budgets; fewer twig and petal panels and leaf tessellation reduce cost. Visual review of density required. Stock dimensions and growth durations are editable estimates."
  }
};
