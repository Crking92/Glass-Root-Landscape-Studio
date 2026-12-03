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
 const {L,d,T,rnd,jitter,count,add,mix,rad,tri,tube,gem,done}=mesh(seed,detail,development);
 const young=stage==='young',dry=stage==='dry',fall=stage==='fall',H=.9144*(young?.74:1),W=.4572*(young?.74:1),stemCount=count(3,L===1?17:L===2?29:45),segments=L===1?8:L===2?11:14,green=dry?[.35,.43,.25]:fall?[.29,.44,.23]:[.24,.46,.22],band=[.16,.19,.13],sheath=dry?[.47,.43,.30]:[.61,.64,.51];
 for(let i=0;i<stemCount;i++){
  const az=i*2.399+rnd()*.25,radius=W*.42*Math.sqrt((i+.5)/stemCount)*(.72+.25*rnd()),o=rad(az,.006,radius),h=jitter(H,.23)*(i<3?.88:1),lean=W*(.018+.06*rnd()),a=az+rnd()*.6,w=jitter(.0046,.25),point=t=>add(o,rad(a,h*t,lean*t*t)),k=L===1?6:L===2?12:20,n=count(4,segments);
  for(let j=0;j<n;j++){
   const t=j/n,u=(j+1)/n,base=point(t),top=point(u),width=w*(1-.27*t),sheathLen=Math.min(.009,h/n*.16),f=sheathLen/(h/n),b=point(t+(u-t)*f*.38),c=point(t+(u-t)*f),e=point(u-(u-t)*f*.20),col=green.map(v=>Math.min(1,v*(.88+.18*rnd())));
   tube(base,b,width*1.1,band,k,1.04,.055);tube(b,c,width*1.12,sheath,k,.96,.055);if(L===1){tube(c,top,width,col,k,.97,.12)}else{tube(c,e,width,col,k,.97,.12);tube(e,top,width*.97,band,k,1,.04)}
   if(L>1&&young){for(let l=0;l<k/2;l++){let angle=l*T/(k/2),x=add(c,rad(angle,0,width*1.08)),y=add(c,rad(angle+.15,0,width*1.05)),z=add(c,rad(angle,.003,width*.98));tri(x,y,z,band)}}
  }
  const top=point(1);
  if((stage==='mature'||fall)&&i%4===0){let b=add(top,[0,.007,0]);tube(top,b,w*.71,green,k,.9);const len=jitter(.018,.2),rows=L===1?3:5;gem(add(b,[0,len*.45,0]),w*1.04,len*.55,fall?[.50,.41,.23]:[.48,.45,.24],k);for(let j=0;j<rows;j++){const at=add(b,[0,len*(j+.4)/rows,0]);for(let m=0;m<k/2;m++){let a=m*T/(k/2)+j*.3;gem(add(at,rad(a,0,w*.65)),w*.28,len*.095,[.60,.53,.32],4)}}}
  else {gem(top,w*.7,w*.6,band,4)}
 }
 return done();
}

export const metadata={
  "id": "tz-equisetum-hyemale",
  "scientific": "Equisetum hyemale",
  "common": "Scouring-rush Horsetail",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=EQHY",
  "morphology": [
    "Evergreen rhizomatous scouring rush: unbranched ridged stems, dark joint bands, fused leaf sheaths and terminal strobili."
  ],
  "notes": [
    "Increasing independently emerging ramets and node counts; evergreen remains green in dry state, no flowers or seeds. Strobili on subset of stems. Aggressive branching rhizomes produce dense stands and are difficult to eradicate; recommend separate upright fill only with explicit containment, visual capacity estimates 0/.2/.55/.8/1/1 at installation/Y1/Y3/Y5/Y10/mature; no automatic off-footprint expansion. Hollow stems approximated by exterior ridges and dark apices.",
    "Original procedural approximation; no copied textures, no field-calibrated ages. Existing native classification preserved; county BONAP not independently checked."
  ],
  "triangleCounts": {
    "leafy": {
      "high": 101160,
      "medium": 30856,
      "low": 5032
    },
    "young": {
      "high": 107460,
      "medium": 32770,
      "low": 5032
    },
    "mature": {
      "high": 106824,
      "medium": 33096,
      "low": 5472
    },
    "fall": {
      "high": 106824,
      "medium": 33096,
      "low": 5472
    },
    "dry": {
      "high": 101160,
      "medium": 30856,
      "low": 5032
    }
  },
  "tests": "Actual repository functions in connector evaluator: 75 base and 150 development cases; shared profile pass. Numerical checks passed; visual review pending.",
  "stageLabels": {
    "leafy": "Vegetative stems",
    "young": "Young shoots",
    "mature": "Spore cones",
    "fall": "Late-season cones",
    "dry": "Evergreen / stress"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Increasing independently emerging ramets and node counts; evergreen remains green in dry state, no flowers or seeds. Strobili on subset of stems. Aggressive branching rhizomes produce dense stands and are difficult to eradicate; recommend separate upright fill only with explicit containment, visual capacity estimates 0/.2/.55/.8/1/1 at installation/Y1/Y3/Y5/Y10/mature; no automatic off-footprint expansion. Hollow stems approximated by exterior ridges and dark apices.",
  "growthProfile": {
    "scientific": "Equisetum hyemale",
    "habit": "Evergreen rhizomatous rush with unbranched ridged stems, dark nodes, fused leaf sheaths and terminal strobili.",
    "reference": {
      "height": [
        0,
        6.562
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 3,
      "spread": 1.5,
      "initialHeight": 0.65,
      "initialSpread": 0.45,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "South Dakota State University herbarium",
        "https://openprairie.sdstate.edu/nativeplant/224/"
      ],
      [
        "Iowa State Extension",
        "https://crops.extension.iastate.edu/encyclopedia/scouring-rush"
      ],
      [
        "Wildflower Center (palette link, unavailable)",
        "https://www.wildflower.org/plants/result.php?id_plant=EQHY"
      ]
    ],
    "note": "SDSU describes shoots reaching 2 m and 5–25 mm spore cones; retain existing 3 x 1.5 ft managed patch envelope, not a biological limit. Spread unknown/unbounded by source; timing/stock estimated. Some treatments separate North American E. praealtum, formerly E. hyemale var. affine; retain exact palette taxon and flag for coordinator taxonomic review."
  }
};
