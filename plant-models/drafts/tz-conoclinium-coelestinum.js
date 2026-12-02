// Original procedural mesh, MIT.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
let s=seed>>>0;const rnd=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],sub=(a,b)=>a.map((v,i)=>v-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;for(const p of [a,b,c]){P.push(...p);N.push(...n.map(v=>v/m));C.push(...col);}}
function quad(a,b,c,d,col){tri(a,b,c,col);tri(a,c,d,col);}
const [matureCount,sides,florets]= {high:[15,6,15],medium:[10,5,9],low:[6,3,5]}[detail],dry=stage==='dry',young=stage==='young',fall=stage==='fall',flower=stage==='mature'||fall||dry,scale=young?.58:1,stem=dry?[.43,.32,.19]:[.25,.43,.16];
const count=Math.max(2,Math.round(matureCount*(.24+.76*development))),leafPairs=Math.max(2,Math.round(2+3*development)),branches=Math.max(2,Math.round(2+3*development));
function tube(a,b,r,col){let d=sub(b,a),m=Math.hypot(...d),u=cross(d,[0,0,1]);if(Math.hypot(...u)<1e-8)u=cross(d,[1,0,0]);let l=Math.hypot(...u);u=u.map(v=>v/l);let v=cross(d,u).map(x=>x/m);let ring=(p,k)=>p.map((x,i)=>x+r*(u[i]*Math.cos(k*2*Math.PI/sides)+v[i]*Math.sin(k*2*Math.PI/sides)));for(let k=0;k<sides;k++)quad(ring(a,k),ring(a,k+1),ring(b,k+1),ring(b,k),col);}
function leaf(p,a,len,w,col){let dx=Math.cos(a),dz=Math.sin(a),prev;for(let j=0;j<=8;j++){let t=j/8,b=w*(j===0||j===8?.025:Math.pow(Math.sin(Math.PI*t),.65)*(1.3-.7*t)*(j%2?.83:1)),x=p[0]+dx*len*t,z=p[2]+dz*len*t,y=p[1]+len*(.4*t-.6*t*t),row=[[x-dz*b,y,z+dx*b],[x,y+.008*Math.sin(Math.PI*t),z],[x+dz*b,y,z-dx*b]];if(prev)for(let k=0;k<2;k++){quad(prev[k],row[k],row[k+1],prev[k+1],col);quad(prev[k+1],row[k+1],row[k],prev[k],col.map(v=>v*.83));}prev=row;}}
for(let i=0;i<count;i++){let a=rnd()*6.283,r=.24*Math.sqrt(rnd()),h=(.48+.37*rnd())*scale,dx=Math.cos(a),dz=Math.sin(a),lean=.06+.09*rnd(),at=t=>[dx*(r+lean*t*t),h*t,dz*(r+lean*t*t)];for(let j=0;j<7;j++)tube(at(j/7),at((j+1)/7),.0025,stem);
if(!dry)for(let j=1;j<=leafPairs;j++){let p=at(j*.14),angle=a+j*1.57,len=(.075+.035*rnd())*scale*(1-j*.07),v=rnd(),col=[.13+.08*v,.32+.15*v,.12+.05*v];for(let k=0;k<2;k++){let ang=angle+k*Math.PI,q=[p[0]+.018*Math.cos(ang),p[1]+.008,p[2]+.018*Math.sin(ang)];tube(p,q,.0012,stem);leaf(q,ang,len,len*.36,col);}}
if(flower||young){let p=at(.79);for(let k=0;k<branches;k++){let ang=a+k*2.4,rad=k===0?0:.035+.035*rnd(),q=[at(1)[0]+rad*Math.cos(ang),h+.015*rnd(),at(1)[2]+rad*Math.sin(ang)];tube(p,q,.0013,stem);for(let c=0;c<3;c++){let ca=c*2.094,head=[q[0]+.014*Math.cos(ca),q[1]+.012,q[2]+.014*Math.sin(ca)];tube(q,head,.0008,stem);for(let j=0;j<florets;j++){let f=j*2.399,rr=.011*Math.sqrt((j+.5)/florets),x=head[0]+rr*Math.cos(f),z=head[2]+rr*Math.sin(f),y=head[1]+.003*(1-rr/.011),v=rnd(),col=dry?[.48,.39,.28]:young?[.32,.42,.24]:[.29+.14*v,.25+.12*v,.68+.22*v],tip=[x+.002*Math.cos(f),y+.006,z+.002*Math.sin(f)];tube([x,y,z],tip,.0011,col);if(!young){let cc=dry?[.68,.61,.48]:[.55,.48,.88];for(let n=0;n<3;n++){let aa=f+n*2.094;tube(tip,[tip[0]+.002*Math.cos(aa),tip[1]+.003,tip[2]+.002*Math.sin(aa)],.00035,cc);}}}}}}
}return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}
export const metadata = {
  "id": "tz-conoclinium-coelestinum",
  "scientific": "Conoclinium coelestinum",
  "common": "Blue Mistflower",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=COCO13",
  "morphology": "Colonizing perennial with opposite bluntly toothed triangular leaves and nearly level terminal clusters of blue-violet tubular disc florets without rays; typical height 0.3–0.9 m.",
  "notes": "Wildflower Center description verified. Original geometry adapts folded double-sided surfaces and stem tubes from Cherokee sedge into opposite broad serrated leaves and branched corymbs. Floret counts, stylized styles, colony footprint and seasonal colors are artistic approximations.",
  "triangleCounts": {
    "leafy": {
      "high": 12660,
      "medium": 8100,
      "low": 4452
    },
    "young": {
      "high": 56760,
      "medium": 23600,
      "low": 7872
    },
    "mature": {
      "high": 178260,
      "medium": 64100,
      "low": 15972
    },
    "fall": {
      "high": 178260,
      "medium": 64100,
      "low": 15972
    },
    "dry": {
      "high": 166860,
      "medium": 56700,
      "low": 11772
    }
  },
  "tests": {
    "baseCases": 75,
    "developmentCases": 150,
    "matureEquality": 75,
    "warnings": 0
  },
  "stageLabels": {
    "leafy": "Vegetative shoots",
    "young": "Young shoots and buds",
    "mature": "Blue-violet flowering colony",
    "fall": "Late-season flowering",
    "dry": "Standing dry stems and seed heads"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development increases shoot number, opposite leaf pairs and terminal corymb branches, preserving mature geometry and seasonal flower states.",
  "growthProfile": {
    "scientific": "Conoclinium coelestinum",
    "habit": "Spreading herbaceous perennial with opposite toothed leaves and flat-topped clusters of tubular disc florets",
    "reference": {
      "height": [
        1.5,
        3
      ],
      "spread": [
        1.5,
        3
      ],
      "foliage": null
    },
    "design": {
      "height": 2.5,
      "spread": 2.5,
      "initialHeight": 0.5,
      "initialSpread": 0.4,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=COCO13"
      ],
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/conoclinium-coelestinum/"
      ]
    ],
    "note": "NC State gives 1.5–3 ft height and width; Wildflower Center describes typical height around 3 ft, sometimes up to 6 ft. Colony growth can exceed the individual design footprint. Installation dimensions and durations are editable design estimates, not measured rates. Rhizome recruitment and moisture-dependent spread not simulated."
  }
};
