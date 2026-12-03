export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),dc=(m,start)=>age===1?m:Math.max(start,Math.round(start+(m-start)*age));
let s=seed>>>0;const rnd=()=> (s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296;
const P=[],N=[],C=[],pi=Math.PI,q=detail==='high'?8:detail==='medium'?6:4;
const add=(a,b)=>a.map((x,i)=>x+b[i]),mul=(a,k)=>a.map(x=>x*k),sub=(a,b)=>add(a,mul(b,-1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(!Math.hypot(...n))return;for(const v of [a,b,c]){P.push(...v);N.push(...n);C.push(...col);}}
function quad(a,b,c,d,col){tri(a,b,c,col);tri(a,c,d,col);}
function tube(a,b,r,t,col,k=q){const d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=cross(d,u);const at=(p,r,i)=>add(p,add(mul(u,r*Math.cos(i*2*pi/k)),mul(v,r*Math.sin(i*2*pi/k))));for(let i=0;i<k;i++)quad(at(a,r,i),at(a,r,i+1),at(b,t,i+1),at(b,t,i),col);}
const dry=stage==='dry',young=stage==='young',fall=stage==='fall',flowering=stage==='mature';
const stem=dry?[.48,.34,.20]:[.36,.38,.19];
function leaf(p,a,l){const u=[Math.cos(a),0,Math.sin(a)],v=[-u[2],0,u[0]],b=add(p,mul(u,.008));tube(p,b,.0008,.0006,stem,4);const g=.31+rnd()*.12,col=dry?[.45,.36,.20]:[.13,g,.12];let prev;
for(let j=0;j<=q*2;j++){const t=j/(q*2),w=l*.30*Math.pow(Math.sin(pi*t),.85)*(j%2?.84:1),m=add(b,add(mul(u,l*t),[0,l*(.30*Math.sin(pi*t)+.12*t),0])),row=[add(m,add(mul(v,w),[0,-w*.25,0])),m,add(m,add(mul(v,-w),[0,-w*.25,0]))];if(prev)for(let k=0;k<2;k++){quad(prev[k],row[k],row[k+1],prev[k+1],col);quad(prev[k+1],row[k+1],row[k],prev[k],mul(col,.85));}if(prev&&q>4)tube(prev[1],m,.00035,.0002,[.35,.49,.20],3);prev=row;}}
function head(p,fruit){const r=.0045+rnd()*.0015,h=.008+rnd()*.004,rot=rnd()*2*pi;const at=(rad,y,a)=>add(p,[rad*Math.cos(a),y,rad*Math.sin(a)]);for(let i=0;i<q;i++){const a=rot+i*2*pi/q,b=a+.25;tri(at(.001,-.003,a),at(r,-.001,a-.22),at(r,-.001,b),[.25,.39,.13]);}
if(!fruit){const rays=7+Math.floor(rnd()*5);for(let i=0;i<rays;i++){const a=rot+i*2*pi/rays;const root=at(r*.8,0,a),tip=at(r+.0045,-.001,a);quad(root,at(r+.003,.0004,a-.19),tip,at(r+.003,.0004,a+.19),[.98,.77,.08]);}}
let last;for(let j=0;j<=q;j++){const t=j/q,rad=r*Math.pow(Math.cos(t*pi/2),.7),row=[];for(let i=0;i<=q*2;i++)row.push(at(rad,h*t,rot+i*pi/q));if(last)for(let i=0;i<q*2;i++)quad(last[i],last[i+1],row[i+1],row[i],fruit?[.34,.25,.13]:[.85,.55,.045]);last=row;}
const n=q*q*2;for(let i=0;i<n;i++){const t=(i+.5)/n,a=rot+i*2.39996,rad=r*Math.pow(Math.cos(t*pi/2),.7),b=at(rad,h*t,a),tip=at(rad+.001,h*t+.001,a);tube(b,tip,.00055,.00035,fruit?[.20,.16,.10]:[.99,.68+rnd()*.18,.06],3);}}
const count=dc(young?4:7+Math.floor(rnd()*4),2),offset=rnd()*2*pi;
for(let i=0;i<count;i++){const a=offset+i*2*pi/count+(rnd()-.5)*.5,u=[Math.cos(a),0,Math.sin(a)],v=[-u[2],0,u[0]],len=(.19+rnd()*.19)*(young?.55:1),nodes=dc(young?5:8,3);let prev=[0,.006,0];for(let j=1;j<=nodes;j++){const t=j/nodes,p=add(mul(u,len*t),add(mul(v,.025*Math.sin(t*pi*2+i)),[0,.012+.025*Math.sin(t*pi)+.065*t*t,0]));tube(prev,p,.0018,.0012,stem);if(!dry||j%4===0){const l=(.023+rnd()*.017)*(young?.8:1);leaf(p,a+pi/2+.25,l);leaf(p,a-pi/2+.25,l*.95);}if((flowering||fall||dry)&&j>=3&&j%2===0){const b=add(p,add(mul(v,(rnd()-.5)*.04),[0,.05+rnd()*.10,0]));tube(p,b,.0011,.00065,stem,4);head(b,fall||dry);}prev=p;}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-acmella-oppositifolia-var-repens",
  "scientific": "Acmella oppositifolia var. repens",
  "common": "Spotflower",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ACOPR",
  "morphology": "Creeping stems with ascending flowering shoots, opposite serrate petiolate leaves, solitary yellow heads with short rays and elongated conical disks.",
  "notes": [
    "Primary profile returned 403; regional morphology confirmed in City of Austin wetland guide p.128 https://services.austintexas.gov/edims/document.cfm?id=203088",
    "https://www.npsot.org/posts/native-plant/acmella-oppositifolia-var-repens/ uses Acmella repens; retain palette name.",
    "Artistic approximations: radial runner arrangement, leaf tooth count, disk floret geometry and dry retention; stages illustrative.",
    "NPSOT recognizes current name Acmella repens and previous name Acmella oppositifolia var. repens; preserve exact palette name and ID. Sprawling stems root at lower nodes (Missouri Plants), and NPSOT describes wet-site groundcover, deciduous foliage and summer/fall flowers. Nominate bounded broadleaf colony fill consisting of individual leaves, not solid green sheets; illustrative extra fill at installation/Y1/Y3/Y5/Y10/mature 0/.15/.50/.80/1/1, conditional on moist habitat, not measured rates. Do not implement in mesh; coordinator owns overlay. Existing regional status not independently reverified; NPSOT ecoregion range includes Blackland Prairies, not proof of county eligibility. https://www.npsot.org/posts/native-plant/acmella-repens/ https://missouriplants.com/Acmella_repens_page.html"
  ],
  "triangleCounts": {
    "leafy": {
      "high": 30208,
      "medium": 22784,
      "low": 9216
    },
    "young": {
      "high": 9440,
      "medium": 7120,
      "low": 2880
    },
    "mature": {
      "high": 55598,
      "medium": 37378,
      "low": 16070
    },
    "fall": {
      "high": 55168,
      "medium": 36944,
      "low": 15648
    },
    "dry": {
      "high": 33280,
      "medium": 20432,
      "low": 9120
    }
  },
  "tests": "75 base, 150 development and 75 exact mature buffer comparisons passed in connector evaluator. Visual/browser review pending.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Young growth",
    "mature": "Flowering",
    "fall": "Seed heads",
    "dry": "Dry stems"
  },
  "framing": "bounds",
  "ready": true,
  "architectureNote": "Increases runner count, stem nodes and flowering positions independently of size. Existing mature geometry preserved. Does not simulate rooting or colony spread.",
  "growthProfile": {
    "scientific": "Acmella oppositifolia var. repens",
    "habit": "Low sprawling perennial, rooting lower stem nodes and ascending flower stalks",
    "reference": {
      "height": [
        0.75,
        1
      ],
      "spread": [
        0.5,
        1
      ],
      "foliage": null
    },
    "design": {
      "height": 0.75,
      "spread": 0.75,
      "initialHeight": 0.25,
      "initialSpread": 0.25,
      "heightYears": 1,
      "spreadYears": 2
    },
    "sources": [
      [
        "Native Plant Society of Texas",
        "https://www.npsot.org/posts/native-plant/acmella-repens/"
      ],
      [
        "Missouri Plants",
        "https://missouriplants.com/Acmella_repens_page.html"
      ]
    ],
    "note": "NPSOT gives 0.75–1 ft height, 0.5–1 ft spread; existing 0.75 x 0.75 ft design retained. Timing and stock estimates, not field observations. BONAP exact map linked in NPSOT (taxon 1964); county colors not independently checked."
  },
  "growthArchitecture": true
};
