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
 const {L,d,T,rnd,jitter,count,add,mul,mix,rad,tri,panel,tube,gem,done}=mesh(seed,detail,development);
 const dry=stage==='dry',fall=stage==='fall',rep=['mature','fall','dry'].includes(stage),H=1.2192*(stage==='young'?.7:1),W=.762*(stage==='young'?.7:1),green=dry?[.53,.43,.28]:fall?[.49,.49,.32]:[.32,.47,.36],back=dry?[.59,.49,.34]:[.46,.57,.45],stem=dry?[.46,.35,.23]:[.40,.49,.36];
 function strap(o,a,len,w,rise){const steps=L===1?5:L===2?9:13,side=rad(a+Math.PI/2,0,1);let prev;for(let j=0;j<=steps;j++){let t=j/steps,mid=add(o,rad(a,len*(rise*t-.43*t*t),len*(.20*t+.80*t*t))),width=w*Math.max(.008,(1-t*t)*(.55+.45*Math.sin(Math.PI*t))),row=[add(mid,mul(side,width)),add(mid,[0,width*.25,0]),add(mid,mul(side,-width))];if(prev)for(let k=0;k<2;k++){panel(prev[k],row[k],row[k+1],green,back);panel(prev[k],row[k+1],prev[k+1],green,back)}if(j>1&&j<steps){for(const sign of [-1,1]){let b=add(mid,mul(side,sign*width)),tip=add(b,add(mul(side,sign*w*.34),rad(a,w*.05,w*.44)));panel(b,add(b,rad(a,0,w*.13)),tip,back)}}prev=row}}
 function sphere(o,z){const core=dry?[.44,.33,.22]:fall?[.40,.48,.43]:[.73,.76,.60],tipcol=dry?[.65,.50,.31]:fall?[.58,.63,.57]:[.91,.92,.79];gem(o,z*.84,z*.84,core,L+7);let n=L===1?32:L===2?64:112;
  for(let i=0;i<n;i++){let v=1-2*(i+.5)/n,a=i*2.399,dir=rad(a,v,Math.sqrt(1-v*v)),b=add(o,mul(dir,z*.84)),tip=add(o,mul(dir,z*1.18));const side=rad(a+Math.PI/2,0,z*.085);panel(add(b,side),add(b,mul(side,-1)),tip,tipcol);if(L>1&&!dry){gem(add(b,mul(dir,z*.1)),z*.06,z*.06,tipcol,4)}}
  for(let k=0;k<5;k++){let a=k*T/5,b=add(o,rad(a,-z*.48,z*.53));panel(b,add(b,rad(a+.7,0,z*.12)),add(b,rad(a,-z*.42,z*.55)),stem)}
 }
 const leaves=count(5,L===1?15:L===2?26:40);for(let i=0;i<leaves;i++){let a=i*2.399+rnd()*.24,len=jitter(W*(.61+.22*rnd())),o=rad(a,.008,W*.035),rise=.66+.63*rnd();strap(o,a,len,len*.047,rise)}
 const shoots=count(1,L===1?3:L===2?4:6);for(let i=0;i<shoots;i++){let a=i*2.399+rnd()*.3,o=rad(a,.008,W*.06*Math.sqrt(i/shoots)),h=H*(.80+.17*rnd()),lean=W*(.04+rnd()*.10),pt=t=>add(o,rad(a,h*t,lean*t*t)),prev=o,n=count(4,L+6);
  for(let j=1;j<=n;j++){let t=j/n,at=pt(t);tube(prev,at,.0036*(1-.66*t),stem,L+3);prev=at;if(j<n-1&&t<.72&&!dry){let len=W*(.38-.26*t);strap(at,a+j*2.399,len,len*.051,.63)}}
  if(rep){const branches=count(2,L===1?4:L*2+4);sphere(prev,.013);for(let k=0;k<branches;k++){let az=a+k*2.399,base=pt(.64+.20*k/branches),tip=add(base,rad(az,H*(.18-.075*k/branches),W*(.13+.045*rnd())));tube(base,tip,.0018,stem,L+2,.42);sphere(tip,.012);if(L>1&&k%2===0){let b=mix(base,tip,.53),end=add(b,rad(az+.8,H*.075,W*.05));tube(b,end,.001,stem,3);sphere(end,.0105)}}}
 }
 return done();
}

export const metadata={
  "id": "tz-eryngium-yuccifolium",
  "scientific": "Eryngium yuccifolium",
  "common": "Rattlesnake Master",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ERYU",
  "morphology": [
    "Taprooted perennial with dense stiff blue-green strap leaves, bristly margins and branched globular pale flower heads."
  ],
  "notes": [
    "Increasing basal strap leaves, stems, nodes and branching head counts independently. Edge bristles and spherical pointed bracts remain visible at all LODs; florets approximated. Taprooted clump with documented self-seeding and division; no evidence of creeping rhizomatous mat. No colony overlay; self-seeding not simulated beyond footprint.",
    "Original procedural approximation; no copied images, no field-calibrated ages. Existing native classification preserved; county BONAP not independently checked."
  ],
  "triangleCounts": {
    "leafy": {
      "high": 11896,
      "medium": 4920,
      "low": 1728
    },
    "young": {
      "high": 11896,
      "medium": 4920,
      "low": 1728
    },
    "mature": {
      "high": 123076,
      "medium": 40008,
      "low": 3150
    },
    "fall": {
      "high": 123076,
      "medium": 40008,
      "low": 3150
    },
    "dry": {
      "high": 31732,
      "medium": 11384,
      "low": 2370
    }
  },
  "tests": "Actual repository functions in connector evaluator: 75 base and 150 development cases; shared profile pass. Numerical checks passed; visual review pending.",
  "stageLabels": {
    "leafy": "Basal strap leaves",
    "young": "Young foliage",
    "mature": "Green-white heads",
    "fall": "Blue-green ripening heads",
    "dry": "Dry seedheads"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Increasing basal strap leaves, stems, nodes and branching head counts independently. Edge bristles and spherical pointed bracts remain visible at all LODs; florets approximated. Taprooted clump with documented self-seeding and division; no evidence of creeping rhizomatous mat. No colony overlay; self-seeding not simulated beyond footprint.",
  "growthProfile": {
    "scientific": "Eryngium yuccifolium",
    "habit": "Taprooted perennial with dense stiff blue-green strap leaves, bristly margins and branched globular pale flower heads.",
    "reference": {
      "height": [
        4,
        5
      ],
      "spread": [
        2,
        3
      ],
      "foliage": null
    },
    "design": {
      "height": 4,
      "spread": 2.5,
      "initialHeight": 0.35,
      "initialSpread": 0.4,
      "heightYears": 3,
      "spreadYears": 4
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=ERYU"
      ],
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/eryngium-yuccifolium/common-name/rattlesnake-master/"
      ],
      [
        "Wisconsin Extension",
        "https://hort.extension.wisc.edu/articles/rattlesnake-master-eryngium-yuccifolium/"
      ]
    ],
    "note": "NC State descriptive range 4–5 ft height and 2–3 ft spread; Wildflower Center notes up to 6 ft with 1-inch heads. Retain existing 4 × 2.5 ft design, separate source range from stock and timing estimates."
  }
};
