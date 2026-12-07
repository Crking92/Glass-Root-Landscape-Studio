// Original procedural mesh; MIT.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),L=Math.max(0,['high','medium','low'].indexOf(detail)),dc=(n,m)=>Math.round(m+(n-m)*age);let state=seed>>>0;const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
const P=[],N=[],C=[],A=(a,b)=>a.map((v,i)=>v+b[i]),S=(a,b)=>a.map((v,i)=>v-b[i]),M=(a,s)=>a.map(v=>v*s),U=a=>M(a,1/(Math.hypot(...a)||1)),X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],R=(a,r,y=0)=>[Math.cos(a)*r,y,Math.sin(a)*r];
const dry=stage==='dry',fall=stage==='fall',bloom=stage!=='leafy'&&!dry;
function tri(a,b,c,col){const n=U(X(S(b,a),S(c,a)));if(!Math.hypot(...n))return;P.push(...a,...b,...c);N.push(...n,...n,...n);C.push(...col,...col,...col)}
function tube(a,b,r,s,col,k=[8,6,4][L]){let d=U(S(b,a)),u=U(X(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=X(d,u);for(let i=0;i<k;i++){const o=j=>A(M(u,Math.cos(j*6.283185/k)),M(v,Math.sin(j*6.283185/k))),x=o(i),z=o(i+1),aa=A(a,M(x,r)),bb=A(a,M(z,r)),cc=A(b,M(x,s)),dd=A(b,M(z,s));tri(aa,bb,cc,col);tri(bb,dd,cc,col)}}
function berry(p,r,c){const n=[6,5,4][L];for(let j=0;j<n;j++){let a=A(p,R(j*6.283185/n,r)),b=A(p,R((j+1)*6.283185/n,r));tri(A(p,[0,r,0]),a,b,c);tri(A(p,[0,-r,0]),b,a,M(c,.77))}}
function blade(p,a,len,w,tilt,col){const t=A(p,R(a,len,tilt)),m=A(p,R(a,len*.44,tilt*.5+.008)),s=R(a+1.5708,w),l=A(m,s),r=S(m,s),ridge=A(m,[0,w*.19,0]);tri(p,l,ridge,col);tri(l,t,ridge,col);tri(p,ridge,r,M(col,.79));tri(ridge,t,r,M(col,.79))}
const wood=[.38,.34,.27],green=fall?[.72,.31+.22*rand(),.12]:stage==='young'?[.38,.56,.23]:[.27,.45,.19],twig=[.42,.38,.27],female=seed%2===0;
function compound(p,a,len,pitch){if(L===2){const b=A(p,R(a,len*.10,pitch*.1)),e=A(b,R(a,len,pitch)),mid=A(b,R(a,len*.5,pitch*.5)),w=R(a+1.5708,.004);tri(b,A(mid,w),e,green);tri(b,e,S(mid,w),M(green,.83));function leaflet(q,az,l){let m=A(q,R(az,l*.47,.008)),t=A(q,R(az,l,.016)),s=R(az+1.5708,l*.34);tri(q,A(m,s),t,green);tri(q,t,S(m,s),M(green,.83));}for(let j=1;j<=2;j++){let t=j/3,z=A(b,R(a,len*t,pitch*t));for(let sign of [-1,1])leaflet(z,a+sign*(1.07-.23*t),len*.36);}leaflet(e,a,len*.30);return;}const base=A(p,R(a,len*.13,pitch*.13)),end=A(base,R(a,len,pitch));tube(p,base,.003,.0017,twig,3);tube(base,end,.0017,.0008,[.37,.45,.24],3);let pairs=2;for(let j=1;j<=pairs;j++){let t=j/(pairs+1),z=A(base,R(a,len*t,pitch*t));for(let s of [-1,1]){let az=a+s*(1.07-.23*t),l=len*(.30+.09*Math.sin(t*Math.PI));blade(z,az,l,l*.37,.016,green);}}blade(end,a,len*.29,len*.105,.013,green);}
function fruit(p,a){const n=[8,5,3][L];for(let j=0;j<n;j++){let az=a+j*2.399,b=A(p,R(az,.026,-.028)),m=A(b,R(az,.009,-.025)),e=A(b,R(az,.013,-.033)),s=R(az+1.5708,.006),c=fall||dry?[.63,.48,.25]:[.49,.53,.26];tube(p,b,.0012,.0006,twig,3);tri(b,A(m,s),e,c);tri(b,e,S(m,s),M(c,.85));}}
function flower(p,a){for(let k=0;k<[5,4,3][L];k++){let b=A(p,R(a+k*2.399,.024,.018));tube(p,b,.001,.0005,twig,3);berry(b,.005,female?[.54,.59,.28]:[.47,.32,.40]);}}
const H=10.8*(.92+.13*rand()),W=3.8*(.88+.22*rand()),juvenile=.48+.52*age,leaderH=H*juvenile,lean=R(rand()*6.283,.30+.35*rand()),radius=.15+.22*age,ns=dc([18,14,10][L],6);
function center(t){return [lean[0]*t*t,leaderH*t,lean[2]*t*t]}
let old=center(0);for(let j=1;j<=ns;j++){let t=j/ns,p=center(t);tube(old,p,radius*(1-.96*(j-1)/ns),radius*(1-.96*t),wood,[10,8,6][L]);if(L===0&&age>.5&&t<.60){for(let k=0;k<8;k++){let a=k*6.283/8+j*.42,b=A(old,R(a,radius*(1-.96*(j-1)/ns)*.98)),c=A(p,R(a+.3,radius*(1-.96*t)*.98)),m=A(A(b,M(S(c,b),.5)),R(a+.15,.014)),s=R(a+1.57,.014);tri(b,A(m,s),c,[.28,.26,.21]);tri(b,c,S(m,s),[.47,.42,.34]);}}old=p;}
let levels=dc([12,9,6][L],2),baseAz=rand()*6.283;
for(let j=0;j<levels;j++){let u=j/(levels-1),t=.23+.62*u,root=center(t),angle=baseAz+j*1.57+rand()*.23,extent=W*(.52+.48*Math.sin(Math.PI*(.08+.92*u)))*(.58+.42*age);
for(let pair=0;pair<2;pair++){let a=angle+pair*Math.PI,len=extent*(.80+.35*rand()),rise=H*(.14+.055*(1-u))*(.72+.28*age),mid=A(root,R(a,len*.43,rise*.53)),end=A(root,R(a,len,rise));let r=.09+.09*(1-u)*age;tube(root,mid,r,r*.45,wood);tube(mid,end,r*.45,.013,wood,5);
let n=dc([6,4,3][L],1);for(let k=0;k<n;k++){let f=(k+1)/(n+1),q=f<.43?A(root,M(S(mid,root),f/.43)):A(mid,M(S(end,mid),(f-.43)/.57));
for(let sign of [-1,1]){let az=a+sign*(.75+.48*rand()),len2=len*(.25+.21*rand())*(1-.45*f),bend=A(q,R(az,len2*.52,rise*.21)),tip=A(q,R(az,len2,rise*.35));tube(q,bend,.025*(1-.5*f),.013,wood,5);tube(bend,tip,.013,.004,twig,4);
let tw=dc([3,3,2][L],1);for(let m=0;m<tw;m++){let z=A(bend,M(S(tip,bend),(m+1)/(tw+1))),ta=az+(m%2?1:-1)*(.7+.3*rand()),tl=len2*(.37+.20*rand()),e=A(z,R(ta,tl,.15+.22*rand()));tube(z,e,.007,.0019,twig,3);if(!dry){let nl=[4,3,2][L];for(let l=0;l<nl;l++){let pos=A(z,M(S(e,z),(l+1)/nl)),la=ta+l*1.57,sz=.21*[1,1.5,2.05][L]*(.77+.45*rand());compound(pos,la,sz,.025);compound(pos,la+Math.PI,sz*.94,.012);}}if(female&&(fall||dry)&&m===tw-1&&k%2===0)fruit(e,ta);if(stage==='young'&&m===tw-1&&k%3===0)flower(e,ta);}
}}
}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};}
export const metadata={
  "id": "tz-fraxinus-albicans",
  "scientific": "Fraxinus albicans",
  "common": "Texas Ash",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=FRAL3",
  "morphology": "Rounded, densely branched deciduous ash with five rounded leaflets and vivid autumn color.",
  "notes": "Adapted original ash primitives into a smaller, rounded dense crown, five wider leaflets at each LOD and shorter female samaras. Separate sexes approximated by seed variation. No native eligibility changes. Ash borer survival not simulated; model represents existing or proposed specimens, not planting advice.",
  "framing": "bounds",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Early season",
    "mature": "Mature appearance",
    "fall": "Late season / fruit",
    "dry": "Dry or dormant"
  },
  "growthArchitecture": true,
  "architectureNote": "Age changes leader segments, paired scaffold limbs, lateral branches and twig count.",
  "growthProfile": {
    "scientific": "Fraxinus albicans",
    "habit": "Rounded, densely branched deciduous ash with five rounded leaflets and vivid autumn color.",
    "reference": {
      "height": [
        30,
        45
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 37.5,
      "spread": 25,
      "initialHeight": 5,
      "initialSpread": 3,
      "heightYears": 15,
      "spreadYears": 18
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=FRAL3"
      ]
    ],
    "note": "Adapted original ash primitives into a smaller, rounded dense crown, five wider leaflets at each LOD and shorter female samaras. Separate sexes approximated by seed variation. No native eligibility changes. Ash borer survival not simulated; model represents existing or proposed specimens, not planting advice. Stock size and growth duration are estimates."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 232696,
      "medium": 88748,
      "low": 9408
    },
    "young": {
      "high": 241336,
      "medium": 93356,
      "low": 10416
    },
    "mature": {
      "high": 232696,
      "medium": 88748,
      "low": 9408
    },
    "fall": {
      "high": 241912,
      "medium": 91628,
      "low": 10560
    },
    "dry": {
      "high": 20728,
      "medium": 8684,
      "low": 3648
    }
  },
  "tests": "Repository validator functions: 75 base, 150 developmental; no errors or warnings. Visual/browser review pending."
};
