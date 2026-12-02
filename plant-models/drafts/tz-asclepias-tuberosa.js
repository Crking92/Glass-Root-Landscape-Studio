// Original procedural butterflyweed mesh, MIT. No external assets.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
let s=seed>>>0; const rnd=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296};
const P=[],N=[],C=[], tau=2*Math.PI, lod=detail==='high'?8:detail==='medium'?5:3;
const add=(a,b)=>a.map((x,i)=>x+b[i]), sub=(a,b)=>a.map((x,i)=>x-b[i]), mul=(a,k)=>a.map(x=>x*k), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], unit=a=>mul(a,1/(Math.hypot(...a)||1)), rad=(a,r,y=0)=>[Math.cos(a)*r,y,Math.sin(a)*r];
function tri(a,b,c,col){let v=cross(sub(b,a),sub(c,a));if(Math.hypot(...v)<1e-12)return;v=unit(v);for(const p of [a,b,c]){P.push(...p);N.push(...v);C.push(...col)}}
function quad(a,b,c,d,col){tri(a,b,c,col);tri(a,c,d,col)}
function tube(a,b,r,t,col,k=lod){const u=unit(sub(b,a)),v=unit(cross(u,Math.abs(u[1])>.9?[1,0,0]:[0,1,0])),w=cross(u,v);const pt=(p,R,i)=>add(p,add(mul(v,R*Math.cos(i*tau/k)),mul(w,R*Math.sin(i*tau/k))));for(let i=0;i<k;i++)quad(pt(a,r,i),pt(a,r,i+1),pt(b,t,i+1),pt(b,t,i),col)}
const dry=stage==='dry',fall=stage==='fall',young=stage==='young',bloom=stage==='mature'||young;
const stem=dry?[.43,.31,.19]:[.32,.43,.18], green=fall?[.57,.48,.18]:[.19,.39,.12];
function leaf(p,a,L,W){const col=green.map(x=>x*(.82+.18*rnd()));const point=(t,side)=>add(p,add(rad(a,L*t,.024*Math.sin(Math.PI*t)-.018*t*t),rad(a+Math.PI/2,side*W*Math.pow(Math.sin(Math.PI*t),.85),side===0?.003*Math.sin(Math.PI*t):0)));let k=lod;for(let i=0;i<k;i++){let t=i/k,u=(i+1)/k;for(let side of [-1,1]){let A=point(t,0),B=point(u,0),D=point(t,side),E=point(u,side);if(side===1){quad(A,B,E,D,col);quad(D,E,B,A,mul(col,.82))}else{quad(D,E,B,A,col);quad(A,B,E,D,mul(col,.82))}}}}
function flower(p,a,bud){const orange=[.98,.29+.16*rnd(),.025], hood=[1,.58,.045];if(bud){tube(p,add(p,[0,.006,0]),.002,.003,orange,5);tube(add(p,[0,.006,0]),add(p,[0,.009,0]),.003,.0003,orange,5);return}for(let j=0;j<5;j++){let q=a+j*tau/5;let A=add(p,rad(q,.001,.002)),B=add(p,rad(q,.005,-.003)),D=add(p,rad(q-.42,.004,-.001)),E=add(p,rad(q+.42,.004,-.001));tri(A,D,B,orange);tri(A,B,E,orange);const h=add(p,rad(q,.002,.002)),tip=add(p,rad(q,.003,.007));tube(h,tip,.0015,.001,hood,4);tube(tip,add(p,rad(q,.001,.009)),.0008,.00015,hood,3)}tube(p,add(p,[0,.006,0]),.0014,.001,[.96,.72,.16],5)}
function cluster(p,a){let count=lod===8?23:lod===5?15:10,R=.035+rnd()*.018;for(let j=0;j<count;j++){let angle=a+j*2.399963, r=R*Math.sqrt((j+.5)/count),q=add(p,rad(angle,r,.047-.013*(r/R)**2+rnd()*.004));tube(p,q,.00065,.00035,stem,3);flower(q,angle,young&&j%3!==0)}}
function pod(p,a){const L=.10+rnd()*.045, col=dry?[.47,.34,.20]:[.48,.56,.34];let prev=p,pr=.001;for(let j=1;j<=lod+2;j++){let t=j/(lod+2),q=add(p,rad(a,.035*t*t,L*t)),r=.009*Math.pow(Math.sin(Math.PI*t),.75)+.0004;tube(prev,q,pr,r,col);prev=q;pr=r}}
const count=Math.max(1,Math.round((5+Math.floor(rnd()*3))*(.24+.76*development)));
for(let i=0;i<count;i++){let a=i*2.399963+rnd()*.4,H=(.38+rnd()*.19)*(young?.82:1),spread=.08+rnd()*.10;const at=t=>rad(a,.012+spread*t*t,H*t);let steps=Math.max(4,Math.round(12*(.55+.45*development)));for(let j=0;j<steps;j++){let t=j/steps,u=(j+1)/steps;tube(at(t),at(u),.0035*(1-.7*t),.0035*(1-.7*u),stem);if(!dry&&j>0&&(!fall||j%3!==0)){let angle=a+j*2.399963;leaf(at(t),angle,(.055+rnd()*.035)*(1-.38*t),.008+rnd()*.004)}}for(let j=0;j<Math.round(1+2*development);j++){let t=.68+j*.105,angle=a+(j-1)*1.45,base=at(t),end=add(base,rad(angle,.065+rnd()*.035,.065+(1-t)*.15));tube(base,end,.0018,.0008,stem);if(!dry)leaf(add(base,mul(sub(end,base),.5)),angle+1,.045,.007);if(bloom)cluster(end,angle);if((fall||dry)&&j%2===0)pod(end,angle)}if(bloom)cluster(at(1),a);if(fall||dry)pod(at(1),a)}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}
export const metadata = {
  "id": "tz-asclepias-tuberosa",
  "scientific": "Asclepias tuberosa",
  "common": "Butterflyweed",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ASTU",
  "morphology": "https://hort.extension.wisc.edu/articles/butterflyweed-asclepias-tuberosa/",
  "notes": "Botanical basis: ascending clump, alternate narrow blades, flattened orange flower clusters with reflexed petals and five hoods, upright spindle follicles. Branch counts, color variation, hood simplification and dry persistence are artistic approximations; hairs and seed floss omitted.",
  "triangleCounts": {
    "leafy": {
      "high": 5120,
      "medium": 2990,
      "low": 1570
    },
    "young": {
      "high": 28280,
      "medium": 17790,
      "low": 12370
    },
    "mature": {
      "high": 49280,
      "medium": 31790,
      "low": 20770
    },
    "fall": {
      "high": 6680,
      "medium": 3560,
      "low": 1780
    },
    "dry": {
      "high": 3600,
      "medium": 1800,
      "low": 900
    }
  },
  "tests": {
    "baseCases": 75,
    "developmentCases": 150,
    "matureEquality": 75,
    "warnings": 0
  },
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Early bloom",
    "mature": "Full bloom",
    "fall": "Seed pods",
    "dry": "Dry stalks"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Installation has fewer basal stems, shorter node sequences and fewer flowering laterals, increasing toward the original mature clump. Seasonal appearance independent; branch counts illustrative.",
  "growthProfile": {
    "scientific": "Asclepias tuberosa",
    "habit": "Stem clump",
    "reference": {
      "height": [
        1,
        2
      ],
      "spread": [
        1,
        1.5
      ],
      "foliage": null
    },
    "design": {
      "height": 1.75,
      "spread": 1.5,
      "initialHeight": 0.5,
      "initialSpread": 0.4,
      "heightYears": 3,
      "spreadYears": 5
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=ASTU"
      ],
      [
        "Ohio State University",
        "https://u.osu.edu/plants/asclepias-tuberosa/"
      ]
    ],
    "note": "Reference heights differ regionally; the design target follows the Wildflower Center range. Does not simulate seedling recruitment or flowering establishment."
  }
};
