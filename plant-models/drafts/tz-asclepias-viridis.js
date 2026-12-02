// Original procedural green milkweed; no imported assets.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
let s=seed>>>0; const rand=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);
const P=[],N=[],C=[], pi=Math.PI, q=detail==='high'?8:detail==='medium'?6:4;
const add=(a,b)=>a.map((x,i)=>x+b[i]), mul=(a,k)=>a.map(x=>x*k), sub=(a,b)=>add(a,mul(b,-1)), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,c,col){let n=unit(cross(sub(b,a),sub(c,a)));if(!Math.hypot(...n))return; for(const v of [a,b,c]){P.push(...v);N.push(...n);C.push(...col);}}
function quad(a,b,c,d,col){tri(a,b,c,col);tri(a,c,d,col);}
function tube(a,b,r,t,col,k=q){let d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=cross(d,u);const at=(p,r,i)=>add(p,add(mul(u,r*Math.cos(i*2*pi/k)),mul(v,r*Math.sin(i*2*pi/k))));for(let i=0;i<k;i++)quad(at(a,r,i),at(a,r,i+1),at(b,t,i+1),at(b,t,i),col);}
const dry=stage==='dry',fall=stage==='fall',young=stage==='young', bloom=stage==='mature';
const stem=dry?[.49,.35,.20]:[.32,.43,.20], green=fall?[.49,.49,.23]:[.27,.43,.20];
function leaf(base,angle,len,w){let u=[Math.cos(angle),0,Math.sin(angle)],v=[-u[2],0,u[0]],start=add(base,mul(u,.006));tube(base,start,.0018,.0012,stem,4);let last=null;for(let i=0;i<=q;i++){let t=i/q,mid=add(start,add(mul(u,len*t),[0,len*(.25*Math.sin(pi*t)-.19*t*t),0])),width=w*Math.pow(Math.sin(pi*t),.85)*(1+.09*Math.sin(t*5*pi));let row=[add(mid,add(mul(v,-width),[0,width*.24,0])),mid,add(mid,add(mul(v,width),[0,width*.24,0]))];if(last)for(let j=0;j<2;j++){quad(last[j],row[j],row[j+1],last[j+1],green);quad(last[j+1],row[j+1],row[j],last[j],[green[0]*.87,green[1]*.94,green[2]*.92]);}if(last&&q>4)tube(add(last[1],[0,.0006,0]),add(mid,[0,.0006,0]),.00055,.00035,[.52,.60,.32],3);last=row;}}
function flower(p,rot){for(let j=0;j<5;j++){let a=rot+j*2*pi/5,u=[Math.cos(a),0,Math.sin(a)],v=[-u[2],0,u[0]];let at=(r,y,w)=>add(p,add(mul(u,r),add(mul(v,w),[0,y,0])));let root=at(.001,0,0),l=at(.006,.002,-.004),r=at(.006,.002,.004),tip=at(.011,.006,0),mid=at(.007,.003,0);tri(root,l,mid,[.66,.76,.38]);tri(root,mid,r,[.72,.79,.43]);tri(l,tip,mid,[.74,.81,.47]);tri(mid,tip,r,[.67,.76,.39]);let h=at(.004,.005,0);tube(at(.003,.001,0),h,.0022,.0025,[.52,.23,.42],5);tube(h,at(.004,.008,0),.0025,.001,[.68,.37,.55],5);}tube(p,add(p,[0,.007,0]),.002,.0018,[.78,.81,.52],5);}
function pod(p,a){let u=[Math.cos(a),0,Math.sin(a)],d=unit(add(mul(u,.45),[0,1,0])),v=unit(cross(d,u[0]===0?[1,0,0]:[0,0,1])),w=cross(d,v),len=.08+rand()*.035,col=dry?[.53,.35,.19]:[.48,.57,.25];let prev;for(let i=0;i<=q;i++){let t=i/q,center=add(p,mul(d,len*t)),r=.014*Math.pow(Math.sin(pi*t),.8)*(1-.35*t),row=[];for(let j=0;j<=q;j++){let angle=(dry?.45:0)+j*(2*pi-(dry?.9:0))/q;row.push(add(center,add(mul(v,r*Math.cos(angle)),mul(w,r*Math.sin(angle)))));}if(prev)for(let j=0;j<q;j++)quad(prev[j],prev[j+1],row[j+1],row[j],col);prev=row;}if(dry)for(let j=0;j<5;j++){let b=add(p,mul(d,len*(.35+j*.08)));tube(b,add(b,mul(v,.014)),.002,.001,[.40,.26,.15],4);for(let k=0;k<5;k++)tube(b,add(b,add(mul(d,.025),mul(w,(k-2)*.004))),.00045,.0001,[.91,.88,.78],3);}}
let count=Math.max(1,Math.round((young?2:3+Math.floor(rand()*3))*(.30+.70*development))), offset=rand()*2*pi;
for(let i=0;i<count;i++){let a=offset+i*2*pi/count+.3*rand(),u=[Math.cos(a),0,Math.sin(a)],h=(.29+rand()*.22)*(young?.53:1),spread=.10+rand()*.12,base=mul(u,.009),prev=base, nodes=Math.max(3,Math.round((young?6:9)*(.55+.45*development)));
for(let j=1;j<=nodes;j++){let t=j/nodes,p=add(base,add(mul(u,spread*Math.sin(t*pi/2)),[0,h*t*t,0]));tube(prev,p,.0045*(1-.65*(j-1)/nodes),.0045*(1-.65*t),stem);if(j>1&&j<nodes&&(!dry||j%3===0)){let l=(.065+rand()*.045)*(young?.7:1)*(dry?.65:1);leaf(p,a+j*2.4,l,l*(.23+rand()*.10));}prev=p;}
if(bloom){let hub=add(prev,[0,.018,0]);tube(prev,hub,.0025,.0018,stem);let n=q===8?15:q===6?12:9;for(let j=0;j<n;j++){let ang=j*2.39996,rad=.047*Math.sqrt(j/(n-1)),p=add(hub,[rad*Math.cos(ang),.018+.027*Math.sqrt(1-(rad/.049)**2),rad*Math.sin(ang)]);tube(hub,p,.001,.00065,stem,4);flower(p,rand()*2*pi);}}else if(fall||dry){let b=add(prev,mul(u,.025));tube(prev,b,.002,.0015,stem,4);pod(b,a);}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}
export const metadata = {
  "id": "tz-asclepias-viridis",
  "scientific": "Asclepias viridis",
  "common": "Green Milkweed",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ASVI2",
  "morphology": "Ascending stout stems, alternate broad leaves, terminal umbels with upward green corolla lobes and purple hornless hoods, pointed follicles.",
  "notes": [
    "Primary profile returned HTTP 403; morphology confirmed independently: https://mdc.mo.gov/discover-nature/field-guide/green-flowered-milkweed-spider-milkweed",
    "https://monarchwatch.org/bring-back-the-monarchs/milkweed/milkweed-profiles/asclepias-viridis/",
    "https://missouriplants.com/Asclepias_viridis_page.html",
    "Artistic choices: compact multi-stem habit, simplified folded leaves, faceted corona and dry split follicles; stages illustrative, not calendar predictions."
  ],
  "triangleCounts": {
    "leafy": {
      "high": 2868,
      "medium": 2172,
      "low": 972
    },
    "young": {
      "high": 1120,
      "medium": 848,
      "low": 384
    },
    "mature": {
      "high": 9126,
      "medium": 7176,
      "low": 4722
    },
    "fall": {
      "high": 3252,
      "medium": 2394,
      "low": 1080
    },
    "dry": {
      "high": 2082,
      "medium": 1644,
      "low": 1110
    }
  },
  "tests": {
    "baseCases": 75,
    "developmentCases": 150,
    "matureEquality": 75,
    "warnings": 0
  },
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Young growth",
    "mature": "Flowering",
    "fall": "Green follicles",
    "dry": "Dry split follicles"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Installation has fewer ascending shoots and leaf nodes, progressively filling the mature stem clump. Seasonal flowering and fruit states remain independent; counts illustrative.",
  "growthProfile": {
    "scientific": "Asclepias viridis",
    "habit": "Low stem clump",
    "reference": {
      "height": [
        0.8125,
        2.125
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 1.5,
      "spread": 1.75,
      "initialHeight": 0.5,
      "initialSpread": 0.5,
      "heightYears": 3,
      "spreadYears": 5
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=ASVI2"
      ]
    ],
    "note": "Height range converts the reference measurements from inches. Target spread is an editable design allowance, not a verified clonal expansion rate."
  }
};
