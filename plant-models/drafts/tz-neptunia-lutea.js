const K="neptunia";
// Original procedural mesh; MIT.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),L=Math.max(0,['high','medium','low'].indexOf(detail)),dc=(n,m)=>Math.round(m+(n-m)*age);let state=seed>>>0;const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
const P=[],N=[],C=[],A=(a,b)=>a.map((v,i)=>v+b[i]),S=(a,b)=>a.map((v,i)=>v-b[i]),M=(a,s)=>a.map(v=>v*s),U=a=>M(a,1/(Math.hypot(...a)||1)),X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],R=(a,r,y=0)=>[Math.cos(a)*r,y,Math.sin(a)*r];
const dry=stage==='dry',fall=stage==='fall',bloom=stage!=='leafy'&&!dry;
function tri(a,b,c,col){const n=U(X(S(b,a),S(c,a)));if(!Math.hypot(...n))return;P.push(...a,...b,...c);N.push(...n,...n,...n);C.push(...col,...col,...col)}
function tube(a,b,r,s,col,k=[8,6,4][L]){let d=U(S(b,a)),u=U(X(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=X(d,u);for(let i=0;i<k;i++){const o=j=>A(M(u,Math.cos(j*6.283185/k)),M(v,Math.sin(j*6.283185/k))),x=o(i),z=o(i+1),aa=A(a,M(x,r)),bb=A(a,M(z,r)),cc=A(b,M(x,s)),dd=A(b,M(z,s));tri(aa,bb,cc,col);tri(bb,dd,cc,col)}}
function berry(p,r,c){const n=[6,5,4][L];for(let j=0;j<n;j++){let a=A(p,R(j*6.283185/n,r)),b=A(p,R((j+1)*6.283185/n,r));tri(A(p,[0,r,0]),a,b,c);tri(A(p,[0,-r,0]),b,a,M(c,.77))}}
function blade(p,a,len,w,tilt,col){const t=A(p,R(a,len,tilt)),m=A(p,R(a,len*.44,tilt*.5+.008)),s=R(a+1.5708,w),l=A(m,s),r=S(m,s),ridge=A(m,[0,w*.19,0]);tri(p,l,ridge,col);tri(l,t,ridge,col);tri(p,ridge,r,M(col,.79));tri(ridge,t,r,M(col,.79))}
const buttons=K==='buttons',mon=K==='monarda',nep=K==='neptunia',green=dry?[.46,.38,.22]:fall?[.43,.45,.23]:nep?[.29,.49,.35]:[.29,.48,.21],stem=dry?[.48,.36,.22]:[.30,.43,.19],white=[.95,.92,.83],purple=[.49,.21,.39],yellow=[.97,.78,.08];
function pinna(p,a,len){let e=A(p,R(a,len,.009));tube(p,e,.0008,.0003,stem,3);for(let j=1;j<= (L===0?3:2);j++){let z=A(p,R(a,len*j/4));for(let sign of [-1,1]){let az=a+sign*1.1,sz=len*.35;tube(z,A(z,R(az,sz)),.0005,.0002,stem,3);let n=[10,7,4][L];for(let k=1;k<=n;k++){let q=A(z,R(az,sz*k/(n+1)));for(let s of [-1,1])blade(q,az+s*1.25,sz*.20,sz*.055,-.002,green)}}}}
function puff(p,rad,col,n){berry(p,rad*.55,M(col,.73));for(let j=0;j<n;j++){let a=j*2.399,y=1-2*(j+.5)/n,r=Math.sqrt(1-y*y),v=[Math.cos(a)*r,y,Math.sin(a)*r],root=A(p,M(v,rad*.42)),end=A(p,M(v,rad*(nep?1.0:1.13)));tube(root,end,rad*.08,rad*.12,col,3);if(buttons){let u=U(X(v,Math.abs(v[1])>.9?[1,0,0]:[0,1,0])),w=X(v,u);for(let k=0;k<5;k++){let s=A(M(u,Math.cos(k*1.256)),M(w,Math.sin(k*1.256))),t=A(end,M(s,rad*.20));tri(end,A(t,M(v,rad*.08)),A(end,M(s,rad*.14)),col);}}else berry(end,rad*.07,col);}}
function whorl(p,a){let n=[9,7,5][L];for(let j=0;j<n;j++){let az=a+j*6.283/n,br=fall||dry?[.53,.40,.26]:j%3===0?[.85,.67,.78]:[.86,.80,.79];blade(p,az,.045,.013,-.008,br);let b=A(p,R(az,.012,.008)),e=A(b,R(az,.014,.011));tube(b,e,.0033,.0023,fall||dry?[.47,.34,.22]:[.88,.83,.51],4);if(!fall&&!dry){let top=A(e,R(az,.011,.005)),s=R(az+1.5708,.0055);tri(e,A(top,s),top,white);tri(e,top,S(top,s),[.93,.88,.59]);let speck=A(top,[0,.0006,0]);tri(speck,A(speck,R(az,.002)),A(speck,R(az+1.57,.0017)),purple);}}}
if(nep){let n=dc([12,8,5][L],2);for(let i=0;i<n;i++){let a=i*2.399+rand()*.4,len=(.45+.22*rand())*(.6+.4*age),prev=R(a,.025),ns=dc(10,4);for(let j=1;j<=ns;j++){let t=j/ns,az=a+Math.sin(t*4+i)*.27,p=R(az,len*t,.018+.025*Math.sin(t*Math.PI)+.014*Math.sin(t*6.283));tube(prev,p,.0022*(1-.55*t),.001,stem,3);if(!dry)pinna(p,az+(j%2?1:-1)*1.23,.09*(.75+.45*rand())*[1,1.1,1.25][L]);if(j>ns*.35&&j%3===0){let b=A(p,R(az+.9,len*.22,.022)),z=A(b,R(az+1.1,len*.15,.01));tube(p,b,.0015,.0009,stem,3);tube(b,z,.0009,.00055,stem,3);if(!dry)pinna(z,az+.8,.075);if(bloom){let q=A(z,[0,.04+.04*rand(),0]);tube(z,q,.001,.00055,stem,4);if(fall){for(let k=0;k<3;k++)blade(q,k*2.399,.037,.006,-.01,[.45,.32,.16]);}else puff(q,.009,yellow,[25,16,10][L]);}}prev=p;}}}
else{let n=dc((buttons?[19,12,8]:[17,11,7])[L],2);if(buttons){for(let i=0;i<dc([56,38,25][L],8);i++){let a=i*2.399+rand()*.3,b=R(a,.08*Math.sqrt(i/56)),len=.09+.10*rand();blade(b,a,len,len*.12,.045+.04*rand(),green);}}
for(let i=0;i<n;i++){let a=i*2.399+rand()*.5,base=R(a,(buttons?.07:.12)*Math.sqrt(i/n)),H=(buttons?.35:.66)*(.70+.30*rand()),lean=(buttons?.04:.10)*rand(),ns=dc(buttons?6:9,3),prev=base;for(let j=1;j<=ns;j++){let t=j/ns,p=A(base,R(a,lean*t*t,H*t));tube(prev,p,.0025*(1-.5*t),.0011,stem,mon?4:5);if(!dry&&j<ns*(buttons?.57:.76)){let az=a+j*1.57,len=(buttons?.045:.083)*(1-.42*t)*(.8+.3*rand());blade(p,az,len,len*.15,.013,green);if(mon)blade(p,az+Math.PI,len,len*.15,.013,green);}if(mon&&j>ns*.45&&stage!=='leafy')whorl(p,a+j*.6);prev=p;}
if(buttons&&stage!=='leafy'){let p=A(prev,[0,.008,0]);tube(prev,p,.004,.006,stem,5);puff(p,.016,fall||dry?[.55,.43,.29]:stage==='young'?[.69,.72,.54]:white,[30,20,12][L]);}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};}
export const metadata={
  "id": "tz-neptunia-lutea",
  "scientific": "Neptunia lutea",
  "common": "Yellow Sensitive Briar",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=NELU2",
  "morphology": "Prostrate unarmed perennial with long branching stems, sensitive bipinnate blue-green foliage, yellow oblong puff heads on upright peduncles and flat pods.",
  "notes": "USDA height less than 1 ft; 0 means unknown lower bound. USGS height field 1 m differs from low prostrate habit and USDA value; do not use it as typical upright height. WFO describes trailing stems 1 m or longer, not measured patch diameter. Unarmed, not thorny Mimosa. Spreading trailing architecture; no verified rooting-at-nodes claim. Potential trailing foliage fill 0/.2/.5/.7/.9/.9 only as estimated capacity, subject to coordinator mechanism review. Original stylized geometry; no copied images. Flower details and lower LOD counts simplified. BONAP county status not independently rechecked.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Buds / early bloom",
    "mature": "Flowering",
    "fall": "Seeds / pods",
    "dry": "Dry stems"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Independent radial trailing shoots, nodes, laterals, bipinnate foliage and upright flower peduncles; no off-footprint recruitment.",
  "growthProfile": {
    "scientific": "Neptunia lutea",
    "habit": "Low trailing unarmed perennial with bipinnate leaves",
    "reference": {
      "height": [
        0,
        1
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 0.6,
      "spread": 4,
      "initialHeight": 0.2,
      "initialSpread": 0.6,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "USDA NRCS East Texas Plant Materials Center",
        "https://www.nrcs.usda.gov/plantmaterials/etpmcbr12684.pdf"
      ],
      [
        "World Flora Online",
        "https://www.worldfloraonline.org/taxon/wfo-0000174147"
      ],
      [
        "USGS Plants of Louisiana",
        "https://warcapps.usgs.gov/PlantID/Species/Details/3015"
      ],
      [
        "Oklahoma State Extension",
        "https://extension.okstate.edu/programs/plant-id/plant-profiles/yellow-neptune"
      ]
    ],
    "note": "USDA height less than 1 ft; 0 means unknown lower bound. USGS height field 1 m differs from low prostrate habit and USDA value; do not use it as typical upright height. WFO describes trailing stems 1 m or longer, not measured patch diameter. Unarmed, not thorny Mimosa. Spreading trailing architecture; no verified rooting-at-nodes claim. Potential trailing foliage fill 0/.2/.5/.7/.9/.9 only as estimated capacity, subject to coordinator mechanism review. Editable stock, design and timing estimates."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 76176,
      "medium": 25056,
      "low": 9900
    },
    "young": {
      "high": 87456,
      "medium": 29440,
      "low": 11460
    },
    "mature": {
      "high": 87456,
      "medium": 29440,
      "low": 11460
    },
    "fall": {
      "high": 76656,
      "medium": 25376,
      "low": 10100
    },
    "dry": {
      "high": 1008,
      "medium": 672,
      "low": 420
    }
  },
  "tests": "Actual repo validators: 75 base, 150 development, profile errors 0; shared profile/proposed database true; visual review pending. []"
};
