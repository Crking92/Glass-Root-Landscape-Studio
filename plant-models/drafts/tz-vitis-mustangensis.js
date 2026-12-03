// MIT — original procedural botanical geometry, Y-up meters.
const cfg={"type":"grape","h":35,"w":25,"green":[0.29,0.46,0.22]};
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
  const d=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)), L=detail==='high'?3:detail==='medium'?2:1,T=2*Math.PI;
  let state=seed>>>0;const r=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
  const P=[],N=[],C=[],add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),polar=(a,y,w)=>[Math.cos(a)*w,y,Math.sin(a)*w],mix=(a,b,t)=>add(a,mul(sub(b,a),t));
  const dry=stage==='dry',fall=stage==='fall',repro=['mature','fall','dry'].includes(stage),s=stage==='young'?.65:1,H=cfg.h*.3048*s,W=cfg.w*.3048*s;
  const green=dry?[.55,.43,.26]:fall?[.48,.47,.26]:cfg.green,wood=dry?[.49,.36,.22]:[green[0]*.85,green[1]*.85,green[2]*.8],brown=[.49,.34,.19],yellow=[.98,.73,.11],purple=[.57,.24,.68],count=(a,b)=>Math.round(a+(b-a)*d);
  function tri(a,b,c,col){let n=unit(cross(sub(b,a),sub(c,a)));for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col)}}
  function panel(a,b,c,col,back=col){tri(a,b,c,col);tri(a,c,b,back)}
  function tube(a,b,w,col=wood,k=L+3,tip=.7){let axis=unit(sub(b,a)),u=unit(cross(axis,Math.abs(axis[1])>.9?[1,0,0]:[0,1,0])),v=cross(axis,u);for(let i=0;i<k;i++){let at=t=>add(mul(u,Math.cos(t)*w),mul(v,Math.sin(t)*w)),x=at(i*T/k),y=at((i+1)*T/k);tri(add(a,x),add(a,y),add(b,mul(y,tip)),col);tri(add(a,x),add(b,mul(y,tip)),add(b,mul(x,tip)),col)}}
  function gem(o,w,h,col){for(let i=0;i<L+4;i++){let a=add(o,polar(i*T/(L+4),0,w)),b=add(o,polar((i+1)*T/(L+4),0,w));tri(add(o,[0,h,0]),a,b,col);tri(add(o,[0,-h*.4,0]),b,a,col)}}
  function blade(o,a,len,w,shape='linear',rise=.55,back=green){const segments=L+3,side=polar(a+Math.PI/2,0,1);let prev;for(let j=0;j<=segments;j++){let t=j/segments,mid=add(o,polar(a,len*(rise*t-.25*t*t),len*(.18*t+.65*t*t))),factor=shape==='linear'?(1-.98*t*t):shape==='triangle'?Math.max(.03,Math.sin(Math.PI*t**.55)):Math.max(.03,Math.sin(Math.PI*t)),width=w*factor;if(shape==='serrate'&&j%2)width*=.76;let row=[add(mid,mul(side,width)),add(mid,[0,width*.22,0]),add(mid,mul(side,-width))];if(prev)for(let k=0;k<2;k++){panel(prev[k],row[k],row[k+1],green,back);panel(prev[k],row[k+1],prev[k+1],green,back)}prev=row}}
  function petal(o,a,len,w,col,notch=false){let x=add(o,polar(a,len*.12,len*.48)),side=polar(a+Math.PI/2,0,w),tip=add(o,polar(a,len*.07,len)),l=add(x,side),rr=add(x,mul(side,-1));if(notch){let m=add(o,polar(a,len*.07,len*.84));panel(o,l,m,col);panel(l,add(tip,mul(side,.55)),m,col);panel(o,m,rr,col);panel(m,add(tip,mul(side,-.55)),rr,col)}else{panel(o,l,tip,col);panel(o,tip,rr,col)}}
  function head(o,type,z){
    if(fall||dry){gem(o,z*.34,z*.45,brown);if(type==='aster'||type==='iron')for(let j=0;j<L*4;j++)tube(o,add(o,polar(j*2.399,z*.7,z*.45)),z*.025,[.78,.73,.61],3,.4);return}
    if(type==='blue'){for(let j=0;j<6;j++)petal(o,j*T/6,z,z*.25,[.28,.34,.87]);gem(o,z*.16,z*.14,yellow)}
    if(type==='day'){petal(o,.4,z,z*.48,[.55,.47,.87]);petal(o,2.6,z,z*.48,[.55,.47,.87]);petal(o,4.7,z*.43,z*.22,[.94,.94,.89]);for(let j=0;j<6;j++)gem(add(o,polar(j*T/6,z*.18,z*.2)),z*.07,z*.07,yellow)}
    if(type==='aster'||type==='daisy'){let n=type==='aster'?L*5+8:L*3+7;for(let j=0;j<n;j++)petal(o,j*T/n,z,z*(type==='aster'?.09:.21),type==='aster'?[.67,.64,.89]:yellow,type==='daisy');gem(o,z*.35,z*.16,type==='daisy'?[.73,.48,.08]:yellow)}
    if(type==='iron'){gem(o,z*.42,z*.48,[.39,.42,.33]);for(let j=0;j<L*5+7;j++){let b=add(o,polar(j*2.399,z*.35,z*.45*Math.sqrt((j+1)/(L*5+7)))),t=add(b,polar(j*2.399,z*.62,z*.16));tube(b,t,z*.065,purple,3,.6);for(let k=0;k<3;k++)petal(t,k*T/3+j,z*.19,z*.045,purple)}}
    if(type==='germ'){gem(o,z*.22,z*.34,[.38,.51,.28]);for(let j=0;j<3;j++)petal(o,j*.55,z*.8,z*.24,[.81,.58,.75]);petal(o,3.1,z,z*.34,[.82,.59,.76])}
  }
  if(['setaria','indian','tridens'].includes(cfg.type)){
    let shoots=count(2,L*5+5),leaves=count(2,5),rows=count(4,L*4+8);
    for(let i=0;i<shoots;i++){
      let a=i*2.399+r()*.3,o=polar(a,.008,W*(.035+r()*.12)),h=H*(.8+r()*.4),lean=W*(.07+r()*.18)*(dry?1.4:1),pt=t=>add(o,polar(a,h*t,lean*t*t));
      for(let j=0;j<leaves;j++)blade(pt(.035+j*.095),a+j*2.4,H*cfg.leafLen*(.85+r()*.3),H*cfg.leafWidth,'linear',.7);
      if(!repro)continue;
      let prev=o;for(let j=1;j<=6;j++){let at=pt(j/6);tube(prev,at,H*.0022);prev=at}
      let col=dry?[.68,.48,.25]:fall?[.73,.55,.32]:cfg.seed;
      for(let j=0;j<rows;j++){
        const t=(cfg.type==='indian'?.72:.78)+j*(cfg.type==='indian'?.27:.21)/(rows-1),at=pt(t),az=a+j*2.399,rad=H*(cfg.type==='indian'?.042:cfg.type==='tridens'?.012:.013)*(.45+.55*Math.sin(Math.PI*(j+1)/(rows+1)));
        for(let k=0;k<(cfg.type==='indian'?L+2:L+1);k++){let az2=az+k*T/(L+2),end=add(at,polar(az2,H*.013,rad));tube(at,end,H*.00065,col,3);gem(end,H*(cfg.type==='indian'?.004:.0032),H*.008,col);if(cfg.type!=='tridens')tube(end,add(end,polar(az2,H*(cfg.type==='indian'?.019:.022),H*.013)),H*.00045,[.65,.52,.28],3,.15)}
      }
    }
  }else if(cfg.type==='blue'){
    for(let i=0;i<count(2,L*4+5);i++){let a=i*2.399+r()*.4,o=polar(a,.005,W*(.05+r()*.24));for(let j=0;j<count(3,7);j++)blade(o,a+(j-3)*.42,H*.83*(.85+r()*.3),H*.012,'linear',1.12);if(repro){let t=add(o,polar(a,H*.91*(.85+r()*.3),W*.1));tube(o,t,H*.003,wood,4);for(let j=0;j<count(1,3);j++){let b=add(t,polar(a+j*2.4,H*.025,W*.055));tube(t,b,H*.0015);head(b,'blue',H*.055)}}}
  }else if(cfg.type==='grape'){
    for(let i=0;i<count(2,L*3+4);i++){
      let a=i*2.399+r()*.4,prev=[0,.01,0],nodes=count(5,L*4+10);
      for(let j=1;j<=nodes;j++){let t=j/nodes,ang=a+Math.sin(t*6+i)*.48,o=polar(ang,H*(.09+.81*t)+Math.sin(t*5)*H*.035,W*(.13+.34*t));tube(prev,o,H*.006*(1-.8*t),[.40,.29,.18]);prev=o;
        if(!dry){let len=H*.024,aa=ang+j*2.4,leaf=add(o,polar(aa,H*.007,len*.5));tube(o,leaf,H*.0007);blade(leaf,aa,len*2,len*.58,'serrate',.14,[.73,.76,.66]);if(j%5===0)for(let k=0;k<3;k++)blade(leaf,aa+(k-1)*.65,len*1.1,len*.22,'triangle',.1,[.73,.76,.66])}
        if(j%3===0){let p=o;for(let k=1;k<=L+4;k++){let t=k/(L+4),b=add(o,polar(a+t*6.2,H*.012*t,H*.007));tube(p,b,H*.0005,wood,3);p=b}}
        if(repro&&!dry&&j%4===0){let tip=add(o,polar(ang,-H*.035,H*.01));tube(o,tip,H*.0008);for(let k=0;k<L*4+6;k++)gem(add(mix(o,tip,(k+1)/(L*4+6)),polar(k*2.399,0,H*.006)),H*.003,H*.003,fall?[.20,.15,.27]:[.46,.57,.24])}
      }
    }
  }else{
    for(let i=0;i<count(2,L*3+cfg.stems);i++){
      let a=i*2.399+r()*.45,o=polar(a,.006,W*(cfg.annual?.035:.12)*r()),h=H*(.8+r()*.4),lean=W*(.08+r()*.23),pt=t=>add(o,polar(a,h*t,lean*t*t)),prev=o,nodes=count(3,L*2+5);
      for(let j=1;j<=nodes;j++){
        let t=j/nodes,at=pt(t*.9),aa=a+j*2.399,len=H*cfg.leafLen*(1-.65*t);tube(prev,at,H*.003*(1-t*.5),wood,cfg.type==='germ'?4:L+3);prev=at;
        if(!dry){blade(at,aa,len,len*cfg.leafWidth,cfg.shape,.27,cfg.type==='iron'?[.70,.72,.62]:green);if(cfg.type==='germ'||cfg.type==='daisy'&&j<3)blade(at,aa+Math.PI,len,len*cfg.leafWidth,cfg.shape,.27)}
        if(cfg.type==='germ'&&repro&&t>.52){for(let k=0;k<L+2;k++)head(add(at,polar(a+k*T/(L+2),H*.012,H*.019)),'germ',H*.018)}
        if(t>.38&&t<.86&&cfg.type!=='germ'&&j%2===0){let b=add(at,polar(aa,H*(.13+.06*r()),W*(.10+.07*r())));tube(at,b,H*.0019);if(!dry)blade(mix(at,b,.55),aa+1,len*.65,len*cfg.leafWidth*.65,cfg.shape,.22);if(repro){let n=cfg.type==='iron'||cfg.type==='aster'?L+2:1;for(let k=0;k<n;k++){let c=add(b,polar(k*2.399,H*.03,H*.028));tube(b,c,H*.001);head(c,cfg.type,H*cfg.flower)}}}
      }
      let top=pt(1);tube(prev,top,H*.002);if(repro){let n=cfg.type==='aster'||cfg.type==='iron'?L*2+3:cfg.type==='germ'?2:1;for(let k=0;k<n;k++){let b=add(top,polar(k*2.399,H*.015,H*.035*Math.sqrt(k)));if(k)tube(top,b,H*.001);head(b,cfg.type,H*cfg.flower)}}
    }
  }
  return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}
export const metadata={
  "id": "tz-vitis-mustangensis",
  "scientific": "Vitis mustangensis",
  "common": "Mustang Grape",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=VIMU2",
  "morphology": [
    "Deciduous high-climbing vine with broad shallowly lobed leaves, pale woolly undersides, tendrils and dark grapes."
  ],
  "notes": [
    "Cane and node counts increase. Support-envelope proxy, not self-supporting; fruiting female example.",
    "Original procedural geometry; visual approximation, simplified microscopic structures, no field-calibrated growth. Existing nativity classification preserved; county-level BONAP not independently reverified."
  ],
  "triangleCounts": {
    "leafy": {
      "high": 31902,
      "medium": 16560,
      "low": 6888
    },
    "young": {
      "high": 31902,
      "medium": 16560,
      "low": 6888
    },
    "mature": {
      "high": 49062,
      "medium": 23680,
      "low": 9156
    },
    "fall": {
      "high": 49062,
      "medium": 23680,
      "low": 9156
    },
    "dry": {
      "high": 7254,
      "medium": 3960,
      "low": 1624
    }
  },
  "tests": "Actual repository functions, connector evaluator: 75 base / 150 development, shared profile pass. Numerical checks passed; visual review pending.",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Young",
    "mature": "Flowering / seedheads",
    "fall": "Fruiting / fall",
    "dry": "Dry / dormant"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Cane and node counts increase. Support-envelope proxy, not self-supporting; fruiting female example.",
  "growthProfile": {
    "scientific": "Vitis mustangensis",
    "habit": "Deciduous high-climbing vine with broad shallowly lobed leaves, pale woolly undersides, tendrils and dark grapes.",
    "reference": {
      "height": [
        0,
        40
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 35,
      "spread": 25,
      "initialHeight": 2,
      "initialSpread": 1,
      "heightYears": 8,
      "spreadYears": 8
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=VIMU2"
      ],
      [
        "Garden Style San Antonio",
        "https://www.gardenstylesanantonio.com/plants/mustang-grape/"
      ],
      [
        "Trees and Shrubs Online",
        "https://www.treesandshrubsonline.org/articles/vitis/vitis-mustangensis/"
      ]
    ],
    "note": "San Antonio guide maximum climbing height 40 ft; Wildflower Center stems to 50 ft, not vertical height. Retain 35 x 25 ft design envelope; actual support and management determine dimensions. Width, installation dimensions and growth timing are estimates, not measured rates."
  }
};
