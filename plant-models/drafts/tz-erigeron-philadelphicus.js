// MIT — original procedural botanical mesh, Y-up meters.
function mesh(seed,detail,development){
 const L=detail==='high'?3:detail==='medium'?2:1,d=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),T=Math.PI*2;
 let state=seed>>>0;const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),jitter=(n,s=.15)=>n*(1+s*(2*rnd()-1)),count=(a,b)=>Math.round(a+(b-a)*d);
 const P=[],N=[],C=[],add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),rad=(a,y,r)=>[Math.cos(a)*r,y,Math.sin(a)*r];
 function tri(a,b,c,col){const n=cross(sub(b,a),sub(c,a)),mag=Math.hypot(...n);if(mag<1e-14)return;for(const p of [a,b,c]){P.push(...p);N.push(...mul(n,1/mag));C.push(...col)}}
 function panel(a,b,c,col,back=col){tri(a,b,c,col);tri(a,c,b,back)}
 function tube(a,b,w,col,k=L+3,tip=.75,rib=0){if(Math.hypot(...sub(b,a))<1e-8)return;const axis=unit(sub(b,a)),u=unit(cross(axis,Math.abs(axis[1])>.9?[1,0,0]:[0,1,0])),v=cross(axis,u);for(let i=0;i<k;i++){const off=j=>{let t=j*T/k,rr=w*(1+rib*(j%2?1:-1));return add(mul(u,rr*Math.cos(t)),mul(v,rr*Math.sin(t)))};let x=off(i),y=off(i+1);tri(add(a,x),add(a,y),add(b,mul(y,tip)),col);tri(add(a,x),add(b,mul(y,tip)),add(b,mul(x,tip)),col)}}
 function leaf(o,a,len,w,rise,col,shape='lance',back=col){const k=L===1?3:L===2?5:8,side=rad(a+Math.PI/2,0,1);let prev;for(let j=0;j<=k;j++){const t=j/k,mid=add(o,rad(a,len*(rise*t-.27*t*t),len*(.25*t+.75*t*t))),f=shape==='strap'?Math.max(.012,1-t*t):Math.max(.012,Math.sin(Math.PI*t)**(shape==='round'?.65:1)),ww=w*f,row=[add(mid,mul(side,ww)),add(mid,[0,ww*.21,0]),add(mid,mul(side,-ww))];if(prev)for(let i=0;i<2;i++){panel(prev[i],row[i],row[i+1],col,back);panel(prev[i],row[i+1],prev[i+1],col,back)}prev=row}}
 function gem(o,w,h,col,k=L+3){for(let i=0;i<k;i++){const a=add(o,rad(i*T/k,0,w)),b=add(o,rad((i+1)*T/k,0,w));tri(add(o,[0,h,0]),a,b,col);tri(add(o,[0,-h*.55,0]),b,a,col)}}
 return {L,d,T,rnd,jitter,count,add,sub,mul,cross,unit,mix,rad,tri,panel,tube,leaf,gem,done:()=>({positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)})};
}
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const {L,d,T,rnd,jitter,count,add,mul,mix,rad,panel,tube,leaf,gem,done}=mesh(seed,detail,development);
 const dry=stage==='dry',fall=stage==='fall',bloom=stage==='mature',rep=bloom||fall||dry,H=.762*(stage==='young'?.66:1),W=.4572*(stage==='young'?.66:1),green=dry?[.48,.40,.27]:fall?[.49,.48,.30]:[.30,.51,.26],stem=dry?[.43,.35,.24]:[.32,.46,.26],cream=[.84,.80,.70];
 function clasp(o,a,len){leaf(o,a,len,len*.16,.36,green);for(const sign of [-1,1]){const b=add(o,rad(a+sign*Math.PI/2,.001,len*.08));leaf(b,a+sign*2.25,len*.22,len*.10,.23,green,'round')}}
 function head(o,a,z){gem(o,z*.42,z*.17,fall||dry?[.47,.38,.23]:[.92,.72,.16],L+5);
  for(let k=0;k<L*3+6;k++){let az=k*T/(L*3+6),base=add(o,rad(az,-z*.10,z*.30));leaf(base,az,z*.45,z*.05,.16,stem)}
  if(bloom){const n=L===1?40:L===2?72:144;for(let i=0;i<n;i++){let az=i*T/n+a,origin=add(o,rad(az,0,z*.35)),len=jitter(z*.68,.18),side=rad(az+Math.PI/2,0,z*.048),mid=add(origin,rad(az,z*.045,len*.45)),end=add(origin,rad(az,-z*.035,len)),col=i%7===0?[.88,.78,.87]:[.96,.94,.92];panel(origin,add(mid,side),end,col);panel(origin,end,add(mid,mul(side,-1)),col)}}
  else{const n=L===1?13:L*12+10;for(let i=0;i<n;i++){let az=i*2.399,origin=add(o,rad(az,z*.10,z*.34*Math.sqrt((i+.5)/n))),tip=add(origin,rad(az,z*.50,z*.38));tube(origin,tip,z*.012,cream,3,.15)}}
 }
 const rosette=count(4,L===1?10:16+L*3);for(let i=0;i<rosette;i++){let a=i*2.399+rnd()*.3;leaf(rad(a,.006,W*.025),a,jitter(W*.27),W*.044,.37,green,'round')}
 const stems=count(1,L===1?3:2+L*2);
 for(let i=0;i<stems;i++){let a=i*2.399+rnd()*.25,base=rad(a,.008,W*.035),h=H*(i===0?.94:.66+rnd()*.20),lean=W*(.07+rnd()*.16),point=t=>add(base,rad(a,h*t,lean*t*t)),nodes=count(4,L*2+7),prev=base;
  for(let j=1;j<=nodes;j++){let t=j/nodes,o=point(t),az=a+j*2.399;tube(prev,o,.0022*(1-.65*t),stem,L+3);prev=o;if(!dry&&t<.94)clasp(o,az,W*(.23-.13*t));if(t>.57&&t<.92&&j%2===0){let tip=add(o,rad(az,H*(.12+.03*rnd()),W*(.10+.08*rnd())));tube(o,tip,.0011,stem,3);if(!dry)clasp(mix(o,tip,.50),az+.5,W*.08);if(rep){head(tip,az,.0125);if(L>1&&j%3===0){let tip2=add(mix(o,tip,.65),rad(az+1.2,H*.055,W*.07));tube(mix(o,tip,.65),tip2,.0007,stem,3);head(tip2,az+1.2,.011)}}}}
  if(rep)head(prev,a,.0125);
 }
 return done();
}

export const metadata={
  "id": "tz-erigeron-philadelphicus",
  "scientific": "Erigeron philadelphicus",
  "common": "Philadelphia Fleabane",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ERPH",
  "morphology": [
    "Rosetted biennial or short-lived perennial; clasping stem leaves, branched tips and many narrow white to pink rays."
  ],
  "notes": [
    "More rosette leaves, basal shoots and upper nodes/branches independently. Distinct clasping leaf lobes, numerous narrow ray florets (LOD simplifies actual 120–400), persistent pappus approximations. Regional flora explicitly describes nonclonal fibrous-rooted caudex, not rhizomes; naturalization via seed only, no mat overlay.",
    "Original procedural approximation; no copied images, no field-calibrated ages. Existing native classification preserved; county BONAP not independently checked."
  ],
  "triangleCounts": {
    "leafy": {
      "high": 24448,
      "medium": 10252,
      "low": 2652
    },
    "young": {
      "high": 24448,
      "medium": 10252,
      "low": 2652
    },
    "mature": {
      "high": 61696,
      "medium": 24328,
      "low": 6144
    },
    "fall": {
      "high": 54496,
      "medium": 22816,
      "low": 5406
    },
    "dry": {
      "high": 32992,
      "medium": 14176,
      "low": 3246
    }
  },
  "tests": "Actual repository functions in connector evaluator: 75 base and 150 development cases; shared profile pass. Numerical checks passed; visual review pending.",
  "stageLabels": {
    "leafy": "Rosette and leaves",
    "young": "Young foliage",
    "mature": "Flowering",
    "fall": "Pappus / fruit",
    "dry": "Dry stems"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "More rosette leaves, basal shoots and upper nodes/branches independently. Distinct clasping leaf lobes, numerous narrow ray florets (LOD simplifies actual 120–400), persistent pappus approximations. Regional flora explicitly describes nonclonal fibrous-rooted caudex, not rhizomes; naturalization via seed only, no mat overlay.",
  "growthProfile": {
    "scientific": "Erigeron philadelphicus",
    "habit": "Rosetted biennial or short-lived perennial; clasping stem leaves, branched tips and many narrow white to pink rays.",
    "reference": {
      "height": [
        0.984,
        2.625
      ],
      "spread": [
        1,
        1.5
      ],
      "foliage": null
    },
    "design": {
      "height": 2.5,
      "spread": 1.5,
      "initialHeight": 0.25,
      "initialSpread": 0.3,
      "heightYears": 1,
      "spreadYears": 1.5
    },
    "sources": [
      [
        "UT Austin Williamson County flora, var. philadelphicus",
        "https://w3.biosci.utexas.edu/prc/K12/pages/Erigeron%20philadelphicus%20philadelphicus.html"
      ],
      [
        "Missouri Department of Conservation",
        "https://mdc.mo.gov/discover-nature/field-guide/philadelphia-fleabane"
      ],
      [
        "Missouri Botanical Garden indexed profile",
        "https://www.missouribotanicalgarden.org/plantfinder/PlantFinderDetails.aspx?taxonid=277185"
      ],
      [
        "Wildflower Center (existing palette link, unavailable)",
        "https://www.wildflower.org/plants/result.php?id_plant=ERPH"
      ]
    ],
    "note": "UT regional flora gives 30–80 cm, indexed MOBOT width 1–1.5 ft. Retain 2.5 ft height, reduce 2 ft palette spread to 1.5 ft proposed default. Existing explicit sizes unchanged. Stock and growth timing estimated; future year views may represent replacement individuals."
  }
};
