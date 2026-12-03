const rice=true;
// Original procedural mesh; MIT.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),L=Math.max(0,['high','medium','low'].indexOf(detail)),dc=(n,m)=>Math.round(m+(n-m)*age);let state=seed>>>0;const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
const P=[],N=[],C=[],A=(a,b)=>a.map((v,i)=>v+b[i]),S=(a,b)=>a.map((v,i)=>v-b[i]),M=(a,s)=>a.map(v=>v*s),U=a=>M(a,1/(Math.hypot(...a)||1)),X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],R=(a,r,y=0)=>[Math.cos(a)*r,y,Math.sin(a)*r];
const dry=stage==='dry',fall=stage==='fall',bloom=stage!=='leafy'&&!dry;
function tri(a,b,c,col){const n=U(X(S(b,a),S(c,a)));if(!Math.hypot(...n))return;P.push(...a,...b,...c);N.push(...n,...n,...n);C.push(...col,...col,...col)}
function tube(a,b,r,s,col,k=[8,6,4][L]){let d=U(S(b,a)),u=U(X(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=X(d,u);for(let i=0;i<k;i++){const o=j=>A(M(u,Math.cos(j*6.283185/k)),M(v,Math.sin(j*6.283185/k))),x=o(i),z=o(i+1),aa=A(a,M(x,r)),bb=A(a,M(z,r)),cc=A(b,M(x,s)),dd=A(b,M(z,s));tri(aa,bb,cc,col);tri(bb,dd,cc,col)}}
function berry(p,r,c){const n=[6,5,4][L];for(let j=0;j<n;j++){let a=A(p,R(j*6.283185/n,r)),b=A(p,R((j+1)*6.283185/n,r));tri(A(p,[0,r,0]),a,b,c);tri(A(p,[0,-r,0]),b,a,M(c,.77))}}
function blade(p,a,len,w,tilt,col){const t=A(p,R(a,len,tilt)),m=A(p,R(a,len*.44,tilt*.5+.008)),s=R(a+1.5708,w),l=A(m,s),r=S(m,s),ridge=A(m,[0,w*.19,0]);tri(p,l,ridge,col);tri(l,t,ridge,col);tri(p,ridge,r,M(col,.79));tri(ridge,t,r,M(col,.79))}
const green=dry?[.53,.43,.26]:fall?[.48,.49,.23]:rice?[.31,.54,.23]:[.31,.45,.23],straw=[.52,.42,.26],stem=dry||fall?[.58,.47,.29]:[.31,.46,.20],grain=dry||fall?[.64,.50,.34]:rice?[.55,.69,.37]:stage==='young'?[.61,.58,.45]:[.66,.46,.54];
function ribbon(start,a,len,width,rise,arch,col,steps){let old=start,ol=start,orr=start;for(let j=1;j<=steps;j++){let t=j/steps,p=A(start,R(a,len*t,rise*t+arch*Math.sin(Math.PI*t))),w=width*Math.sin(Math.PI*t)**.55,side=R(a+1.5708,w),l=A(p,side),r=S(p,side);tri(ol,l,p,col);tri(ol,p,old,col);tri(orr,old,p,M(col,.83));tri(orr,p,r,M(col,.83));old=p;ol=l;orr=r}}
function spike(p,a,len){let tip=A(p,R(a,len,.001)),mid=A(p,R(a,len*.52,.001)),side=R(a+1.5708,len*.21);tri(p,A(mid,side),tip,grain);tri(p,tip,S(mid,side),M(grain,.80));}
let n=dc((rice?[55,36,24]:[82,54,34])[L],rice?6:8),rr=rice?.36:.19;
for(let i=0;i<n;i++){let a=i*2.399+rand()*.3,r=rr*Math.sqrt(i/n)*(.55+.45*age),base=R(a,r),h=(rice?.88:.51)*(.62+.38*rand())*(.8+.2*age),lean=(rice?.19:.12)*rand(),old=base,ns=dc(rice?7:5,3);
for(let j=1;j<=ns;j++){let t=j/ns,p=A(base,R(a,lean*t*t,h*t));tube(old,p,(rice?.0025:.0017)*(1-.5*t),.001,stem,3);if(j<ns&&(rice||j<3)){let az=a+j*2.399,len=(rice?.30:.38)*(.65+rand()*.5),w=rice?.008:.0026;ribbon(p,az,len,w,-len*.10,len*.30,green,[6,5,3][L]);}old=p}
if(!rice){for(let k=0;k<dc([3,2,1][L],1);k++){let az=a+k*2.399,len=.28+rand()*.24;ribbon(base,az,len,.0025,.16,.13,green,[7,5,4][L]);}if(age>.1){let old2=A(base,[0,.012,0]),loops=dc([2,2,1][L],1),steps=loops*[10,8,6][L],rad=.035+rand()*.025;for(let j=1;j<=steps;j++){let t=j/steps,ang=a+t*6.283*loops,p=A(base,R(ang,rad*(.6+.4*t),.035+.025*Math.sin(t*6.283*loops)));let s=R(ang,.002);tri(A(old2,s),S(old2,s),p,straw);old2=p;}}}
if(stage!=='leafy'&&i% (rice?2:3)===0){let pan=rice?.23:.27,nn=dc(rice?6:7,3),prev=old;for(let j=1;j<=nn;j++){let t=j/nn,p=A(old,[0,pan*t,0]);tube(prev,p,.0012*(1-.5*t),.00055,stem,3);let nb=[3,2,2][L];for(let k=0;k<nb;k++){let az=a+j*2.399+k*6.283/nb,len=(rice?.11:.09)*(1-.72*t)*(.65+.5*rand()),mid=A(p,R(az,len*.52,len*.22)),end=A(p,R(az,len,len*(rice?.1:.55)));tube(p,mid,.00065,.00045,stem,3);tube(mid,end,.00045,.00025,stem,3);for(let z=1;z<=[4,3,2][L];z++){let f=z/5,root=A(mid,M(S(end,mid),f)),b=A(root,R(az+((z%2)?1:-1)*.8,(rice?.019:.014)*(1-.35*f),.008));tube(root,b,.00035,.00018,stem,3);spike(b,az,rice?.006:.0035);}}prev=p;}}
}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};}
export const metadata={
  "id": "tz-leersia-oryzoides",
  "scientific": "Leersia oryzoides",
  "common": "Rice Cutgrass",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=LEOR",
  "morphology": "Rhizomatous wetland grass with leafy spreading culms, rough flat blades and loose, wavy-branched panicles of flattened elliptic spikelets.",
  "notes": "Height 2.5–5 ft from Tennessee Extension; individual patch spread unknown. Rhizomatous upright wetland stands; candidate future upright fill, visual capacity 0/.25/.65/.85/1/1 (installation/Y1/Y3/Y5/Y10/mature), illustrative not measured. Rough blade edges not individually modeled. Original stylized geometry; seasonal states illustrative; BONAP county status unchanged, not reverified.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Emerging panicles",
    "mature": "Open panicles",
    "fall": "Ripening seed",
    "dry": "Dry foliage"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Independent ramet positions, culms, nodes, blades and open-panicle branch counts. Rhizome spread within footprint represented by distributed ramets.",
  "growthProfile": {
    "scientific": "Leersia oryzoides",
    "habit": "Rhizomatous wetland grass with leafy spreading culms, rough flat blades and loose, wavy-branched panicles of flattened elliptic spikelets.",
    "reference": {
      "height": [
        2.5,
        5
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 4,
      "spread": 3,
      "initialHeight": 0.7,
      "initialSpread": 0.7,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Tennessee Extension",
        "https://tnyards.utk.edu/leersia-oryzoides/"
      ],
      [
        "NC Wetlands Guide",
        "https://harvest.cals.ncsu.edu/plantguidedb/index.cfm?ViewPlantID=10652"
      ]
    ],
    "note": "Height 2.5–5 ft from Tennessee Extension; individual patch spread unknown. Rhizomatous upright wetland stands; candidate future upright fill, visual capacity 0/.25/.65/.85/1/1 (installation/Y1/Y3/Y5/Y10/mature), illustrative not measured. Rough blade edges not individually modeled. Editable stock, patch width and timing estimates, not field measurements."
  },
  "ready": false,
  "triangleCounts": {
    "leafy": {
      "high": 9570,
      "medium": 5400,
      "low": 2448
    },
    "young": {
      "high": 32754,
      "medium": 13824,
      "low": 6912
    },
    "mature": {
      "high": 32754,
      "medium": 13824,
      "low": 6912
    },
    "fall": {
      "high": 32754,
      "medium": 13824,
      "low": 6912
    },
    "dry": {
      "high": 32754,
      "medium": 13824,
      "low": 6912
    }
  },
  "tests": "Actual repo validators: 75 base, 150 development, profile errors 0, StudioGrowth.validProfile=false; visual review pending. []"
};
