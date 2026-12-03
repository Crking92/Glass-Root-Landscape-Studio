// MIT — original procedural botanical mesh, Y-up meters.
const cfg={"type":"vine","h":5,"w":3,"green":[0.25,0.48,0.24],"fall":[0.7,0.16,0.15]};
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const d=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),L=detail==='high'?3:detail==='medium'?2:1,T=Math.PI*2;
 let state=seed>>>0;const r=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),jitter=(x,k=.18)=>x*(1+k*(r()*2-1)),count=(a,b)=>Math.round(a+(b-a)*d);
 const P=[],N=[],C=[],add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),rad=(a,y,w)=>[Math.cos(a)*w,y,Math.sin(a)*w];
 const dry=stage==='dry',fall=stage==='fall',bloom=stage==='mature',fruit=fall||dry,rep=bloom||fruit,ss=stage==='young'?.72:1,H=cfg.h*.3048*ss,W=cfg.w*.3048*ss;
 const green=dry?[.53,.43,.27]:fall?cfg.fall||[.52,.49,.29]:cfg.green,stemCol=dry?[.51,.39,.23]:[green[0]*.85,green[1]*.88,green[2]*.78],brown=[.48,.34,.20],cream=[.96,.92,.79],pale=[.82,.84,.73];
 function tri(a,b,c,col){let v=unit(cross(sub(b,a),sub(c,a)));for(const p of [a,b,c]){P.push(...p);N.push(...v);C.push(...col)}}
 function panel(a,b,c,col,back=col){tri(a,b,c,col);tri(a,c,b,back)}
 function tube(a,b,w,col=stemCol,k=L+2,tip=.7){if(Math.hypot(...sub(b,a))<1e-9)return;const axis=unit(sub(b,a)),u=unit(cross(axis,Math.abs(axis[1])>.9?[1,0,0]:[0,1,0])),v=cross(axis,u);for(let i=0;i<k;i++){let off=t=>add(mul(u,w*Math.cos(t)),mul(v,w*Math.sin(t))),x=off(i*T/k),y=off((i+1)*T/k);tri(add(a,x),add(a,y),add(b,mul(y,tip)),col);tri(add(a,x),add(b,mul(y,tip)),add(b,mul(x,tip)),col)}}
 function gem(o,w,h,col,k=L+3){for(let i=0;i<k;i++){const a=add(o,rad(i*T/k,0,w)),b=add(o,rad((i+1)*T/k,0,w));tri(add(o,[0,h,0]),a,b,col);tri(add(o,[0,-h*.6,0]),b,a,col)}}
 function leaf(o,a,len,w,shape='lance',rise=.14,col=green,back=col){
  const u=unit(rad(a,rise,1)),v=rad(a+Math.PI/2,0,1),segments=L===1?3:L===2?5:8;
  let last;
  for(let j=0;j<=segments;j++){const t=j/segments,mid=add(o,add(mul(u,len*t),[0,-len*.18*t*t,0]));let f=shape==='delta'?Math.max(.015,(1-t)*(t<.28?t/.28:1)):Math.max(.015,Math.sin(Math.PI*t)**(shape==='round'?.65:1));if(shape==='serrate'&&j%2===1&&j!==segments)f*=.83;const q=w*f,row=[add(mid,mul(v,q)),add(mid,[0,q*.17,0]),add(mid,mul(v,-q))];if(last)for(let k=0;k<2;k++){panel(last[k],row[k],row[k+1],col,back);panel(last[k],row[k+1],last[k+1],col,back)}last=row}
 }
 function lobed(o,a,len,w,pairs=4){const end=add(o,rad(a,len*.12,len));tube(o,end,len*.011,stemCol,3);for(let k=0;k<pairs;k++){const t=(k+1)/(pairs+1),b=mix(o,end,t);for(const sign of [-1,1])leaf(b,a+sign*.95,len*(.36-.19*t),w*(1-.44*t),'round',.13)}leaf(mix(o,end,.68),a,len*.35,w*.62,'round',.13)}
 function petal(o,a,z,w,col,inner=col,notch=false){const v=rad(a+Math.PI/2,0,1),mid=add(o,rad(a,z*.10,z*.43)),left=add(mid,mul(v,w)),right=add(mid,mul(v,-w)),tip=add(o,rad(a,z*.22,z));if(notch){let c=add(o,rad(a,z*.18,z*.88));panel(o,left,c,inner);panel(left,add(tip,mul(v,w*.55)),c,col);panel(o,c,right,inner);panel(c,add(tip,mul(v,-w*.55)),right,col)}else{panel(o,left,mid,inner);panel(o,mid,right,inner);panel(left,tip,mid,col);panel(mid,tip,right,col)}}
 function corolla(o,a,len,w,col,bilabiate=false){
  const axis=unit(rad(a,.16,1)),u=rad(a+Math.PI/2,0,1),v=unit(cross(axis,u)),mouth=add(o,mul(axis,len)),k=bilabiate?5:5;
  const ring=(c,i,radius)=>add(c,add(mul(u,Math.cos(i*T/k)*radius),mul(v,Math.sin(i*T/k)*radius)));
  for(let i=0;i<k;i++){let x=ring(o,i,w*.52),y=ring(o,i+1,w*.52),z=ring(mouth,i,w),zz=ring(mouth,i+1,w);panel(x,y,z,col);panel(y,zz,z,col);let lobe=add(mix(z,zz,.5),add(mul(axis,w*.7),mul(v,bilabiate&&i>=2?-w*.5:w*.24)));panel(z,zz,lobe,col)}
  return mouth;
 }
 function nemFlower(o,z){if(fruit){gem(o,z*.37,z*.31,brown);for(let i=0;i<5;i++)leaf(o,i*T/5,z*.8,z*.10,'lance',.4);return}for(let i=0;i<5;i++)petal(o,i*T/5,z,z*.44,[.40,.46,.88],[.90,.94,.97],true);gem(o,z*.13,z*.18,[.92,.91,.82]);for(let i=0;i<5;i++)gem(add(o,rad(i*T/5,z*.24,z*.18)),z*.055,z*.06,[.24,.24,.35],4)}
 function primFlower(o,a,z){if(fruit){tube(o,add(o,rad(a,z*1.05,z*.18)),z*.10,brown,5,.9);return}let top=add(o,rad(a,z*1.6,z*.65));tube(o,top,z*.065,[.48,.60,.27],5,.9);for(let k=0;k<4;k++){leaf(top,k*T/4+a+Math.PI,z*.80,z*.09,'lance',-.45);petal(top,k*T/4+a,z,z*.52,[.99,.82,.19],[.98,.87,.38],true)}for(let k=0;k<8;k++)tube(top,add(top,rad(k*T/8,z*.34,z*.34)),z*.018,[.90,.72,.16],3);tube(top,add(top,[0,z*.54,0]),z*.02,cream,3);for(let k=0;k<4;k++)tube(add(top,[0,z*.54,0]),add(top,rad(k*T/4,z*.59,z*.16)),z*.017,cream,3)}
 function curled(o,a,z,kind){let prev=o;const n=count(5,L*3+8);for(let j=1;j<=n;j++){let t=j/n,ang=t*4.65,at=add(o,rad(a,z*(.3+.82*Math.sin(ang/1.4)),z*(.25+.68*(1-Math.cos(ang)))));tube(prev,at,z*.043,stemCol,3);prev=at;if(j%1===0){if(fruit){gem(add(at,[0,z*.07,0]),z*.075,z*.086,kind==='marble'?[.91,.89,.81]:brown,4)}else if(bloom){let az=a+j*1.1;if(kind==='marble'){corolla(at,az,z*.27,z*.065,[.90,.92,.79]);for(let k=0;k<3;k++)leaf(at,az+k*T/3,z*.13,z*.023,'lance',.1)}else{let tip=corolla(at,az,z*.10,z*.088,[.57,.45,.80]);for(let k=0;k<5;k++)tube(tip,add(tip,rad(k*T/5,z*.15,z*.078)),z*.009,[.77,.68,.88],3)}}}}
 }
 function spike(o,a,z,kind){const n=count(3,L*2+6),height=z*(kind==='rock'?1:1.6);let prev=o;for(let j=1;j<=n;j++){let t=j/n,at=add(o,rad(a,height*t,z*.13*t*t));tube(prev,at,z*.026,stemCol,4);prev=at;const pairs=kind==='obedient'?2:2;for(let k=0;k<pairs;k++){let az=a+j*Math.PI/2+k*Math.PI,base=add(at,rad(az,z*.015,z*.05));if(fruit){gem(base,z*.065,z*.085,brown,4)}else if(bloom){corolla(base,az,z*(kind==='rock'?.24:.17)*(1-.3*t),z*(kind==='rock'?.037:.05),kind==='rock'?[.81,.10,.12]:[.78,.46,.65],true);leaf(at,az,z*.12,z*.018,'lance',.2)}}}}
 function basket(o,z){const g=fruit?[.67,.53,.34]:[.51,.56,.30];gem(o,z*.48,z*.28,g,6);for(let row=0;row<L+2;row++){const n=8+row*3;for(let k=0;k<n;k++){let a=k*T/n+row*.25,b=add(o,rad(a,-z*.20+row*z*.10,z*(.27+.055*row)));leaf(b,a,z*.32,z*.075,'lance',.7,[.69,.58,.35]);if(L>1)for(let j=-1;j<=1;j+=2)leaf(add(b,rad(a,z*.08,z*.14)),a+j*.5,z*.13,z*.025,'lance',.7,[.81,.71,.52])}}
  if(fruit){for(let k=0;k<L*12+12;k++){let a=k*2.399,b=add(o,rad(a,z*.22,z*.35*Math.sqrt((k+1)/(L*12+12))));tube(b,add(b,rad(a,z*.45,z*.10)),z*.011,pale,3)}return}
  let n=L*18+24;for(let k=0;k<n;k++){const a=k*2.399,t=Math.sqrt((k+.5)/n),b=add(o,rad(a,z*.21,z*.39*t)),top=add(b,rad(a,z*(.4-.12*t),z*.55*t));tube(b,top,z*.014,t<.48?cream:[.75,.42,.72],3,.65);for(let j=0;j<3;j++)petal(top,a+(j-1)*.50,z*.19,z*.027,t<.48?cream:[.76,.46,.76])}
 }
 function rosette(n,len){for(let j=0;j<n;j++){let a=j*2.399+r()*.2;leaf([0,.009,0],a,jitter(len),len*.12,'serrate',.28)}}
 if(cfg.type==='vine'){
  const canes=count(2,L*3+4),nodes=count(4,L*4+7);for(let i=0;i<canes;i++){let a=i*2.399+r()*.4,prev=[0,.01,0];for(let j=1;j<=nodes;j++){const t=j/nodes,az=a+Math.sin(t*8+i)*.7,o=rad(az,H*(.1+.86*t),W*(.10+.28*t));tube(prev,o,H*.004*(1-.7*t),brown);prev=o;let dir=az+j*2.399,p=add(o,rad(dir,H*.018,H*.048));tube(o,p,H*.0009,stemCol,3);if(!dry){for(let k=0;k<5;k++){let angle=dir+(k-2)*.62,len=jitter(H*.065*(1-.13*Math.abs(k-2)));leaf(p,angle,len,len*.25,'serrate',.18,green,[green[0]*.82,green[1]*.86,green[2]*.84])}}
    if(j%3===0){for(let k=0;k<3;k++){const tip=add(o,rad(az+k*.52,H*.012,H*.029));tube(o,tip,H*.0006,brown,3);gem(tip,H*.0018,H*.0006,brown,4)}}
    if(rep&&!dry&&j%4===0){const t=add(o,rad(dir,-H*.025,H*.023));tube(o,t,H*.0008,[.56,.21,.20],3);for(let k=0;k<L*3+4;k++){let p=add(t,rad(k*2.399,-H*.006*(k%3),H*.009*Math.sqrt((k+1)/(L*3+4))));tube(t,p,H*.0003,[.55,.24,.18],3);gem(p,H*(fall?.004:.0022),H*(fall?.004:.0022),fall?[.14,.19,.31]:[.72,.77,.47],5)}}
  }}
 }else if(cfg.type==='cotton'||cfg.type==='cherry'){
  const cotton=cfg.type==='cotton',bark=cotton?[.42,.39,.32]:[.33,.26,.22],youngBark=cotton?[.54,.53,.43]:[.48,.31,.27],levels=count(5,L*3+8),primary=count(4,L*4+8),second=count(2,L*2+4),twigs=L+2;
  let trunkPrev=[0,0,0];const drift=r()*T,center=t=>rad(drift,H*t,W*.045*t*t);
  for(let j=1;j<=levels;j++){let t=j/levels,at=center(t);tube(trunkPrev,at,H*.020*(1-(j-1)/levels)**1.2,bark,L+4,.72);trunkPrev=at}
  for(let i=0;i<primary;i++){
    let t=(i+.4)/primary,az=i*2.399+r()*.34,base=center((cotton?.27:.34)+t*.48),width=W*(cotton?.44:.39)*Math.sin(Math.PI*(.15+t*.79)),end=add(base,rad(az,H*(cotton?.20:.15)*(1-.45*t),jitter(width))),mid=mix(base,end,.55);
    tube(base,mid,H*.009*(1-.65*t),bark,L+3,.55);tube(mid,end,H*.004*(1-.6*t),youngBark,L+2,.42);
    for(let j=0;j<second;j++){
      let q=(j+1)/(second+1),origin=mix(base,end,q),dir=az+(j%2?1:-1)*(.75+r()*.4),end2=add(origin,rad(dir,H*(.06+.06*r()),W*(.07+.07*r())*(1-.35*t)));
      tube(origin,end2,H*.0018,youngBark,L+2,.5);
      for(let k=0;k<twigs;k++){
        let f=(k+1)/twigs,site=mix(origin,end2,f),a=dir+k*2.399,tip=add(site,rad(a,H*(.012+.024*r()),W*(.026+.034*r())));tube(site,tip,H*.0006,youngBark,3,.45);
        if(!dry){let leaves=L===1?4:L===2?7:12;for(let n=0;n<leaves;n++){const a2=a+n*2.399,loc=add(mix(site,tip,(n+1)/leaves),rad(a2,H*(r()-.5)*.013,W*(.014+.018*r()))),len=jitter(W*(L===1?.063:L===2?.048:.035)),co=green.map((c,i)=>Math.max(0,Math.min(1,c*(.86+.28*r()))));leaf(loc,a2,len,len*(cotton?.43:.19),cotton?'delta':'serrate',r()*.85-.22,co)}}
        if(rep&&k===twigs-1&&j%2===0){
          if(cotton){if(!fall){const a2=a+.5;let p=tip;for(let n=0;n<L*2+3;n++){let b=add(tip,rad(a2,-H*.0025*(n+1),H*.0018*n));tube(p,b,H*.00016,youngBark,3);gem(b,H*.0012,H*.0014,dry?cream:[.69,.52,.31],4);p=b}}}
          else if(!dry){let top=add(tip,rad(a,H*.007,H*.014));tube(tip,top,H*.00022,stemCol,3);for(let n=1;n<=L*2+3;n++){const b=mix(tip,top,n/(L*2+3)),p=add(b,rad(n*2.399,-H*.001,H*.002));tube(b,p,H*.00011,stemCol,3);if(fall)gem(p,H*.0017,H*.0015,[.19,.11,.16],5);else for(let l=0;l<5;l++)petal(p,l*T/5,H*.0018,H*.00062,cream)}}}
      }
    }
  }
 }else if(cfg.type==='prim'){
  rosette(count(5,L*3+9),W*(.28+.09*d));
  const stalk=count(2,L*2+7),bolt=rep?(.32+.68*d):(.16+.63*d);let prev=[0,.009,0],a=r()*T;
  for(let j=1;j<=stalk;j++){const t=j/stalk,at=rad(a,H*bolt*t,W*.035*t*t);tube(prev,at,H*.006*(1-.55*t),stemCol,L+3);prev=at;if(!dry)leaf(at,a+j*2.399,H*.25*(1-.65*t),H*.039*(1-.48*t),'serrate',.24);if(rep&&t>.52){const az=a+j*2.399;if(j===stalk||j===stalk-2||fruit)primFlower(at,az,.047*ss);else {let b=add(at,rad(az,.06*ss,.025*ss));tube(at,b,.003*ss);gem(b,.004*ss,.018*ss,[.64,.69,.28],5)}}}
 }else if(cfg.type==='rock'||cfg.type==='obedient'){
  let n=count(2,L*4+5);for(let i=0;i<n;i++){let a=i*2.399+r()*.3,o=rad(a,.008,W*(.06+r()*(cfg.type==='rock'?.20:.27))),h=jitter(H*(cfg.type==='rock'?.70:.76)),lean=W*(cfg.type==='rock'?.21:.06)*(r()+.3),nodes=count(4,L*2+7),prev=o;
    for(let j=1;j<=nodes;j++){let t=j/nodes,at=add(o,rad(a,h*t,lean*t*t));tube(prev,at,H*(cfg.type==='rock'?.004:.0026)*(1-.65*t),cfg.type==='rock'&&j<3?brown:stemCol,cfg.type==='obedient'?4:L+3);prev=at;if(!dry||cfg.type==='rock'&&j%2===0){let len=H*(cfg.type==='rock'?.062:.13)*(1-.43*t);for(let k=0;k<2;k++)leaf(at,a+j*Math.PI/2+k*Math.PI,len,len*(cfg.type==='rock'?.30:.12),'serrate',.22)}}
    if(rep)spike(prev,a,H*(cfg.type==='rock'?.26:.14),cfg.type);
  }
 }else{
  const kind=cfg.type,annual=kind!=='marble',n=count(3,L*2+6),stemHeight=H*(kind==='nem'?.48:kind==='basket'?.82:.69);let a=r()*T,prev=[0,.008,0],nodes=[];
  for(let j=1;j<=n;j++){let t=j/n,at=rad(a,stemHeight*t,W*(kind==='nem'?.12:.034)*t*t);tube(prev,at,H*.004*(1-.65*t),stemCol,L+2);prev=at;nodes.push(at);if(!dry){let dir=a+j*2.399,len=H*(kind==='nem'?.28:kind==='marble'?.17:.19)*(1-.55*t);if(kind==='nem'||kind==='phac')lobed(at,dir,len,len*.18,kind==='nem'?3:2);else leaf(at,dir,len,len*(kind==='marble'?.19:.14),'lance',.25,green,kind==='marble'?[.61,.66,.53]:green)}}
  const branches=count(1,kind==='nem'?L*3+5:kind==='basket'?3:L*2+4);
  for(let i=0;i<branches;i++){let a2=a+i*2.399+r()*.25,t=(i+1)/(branches+1),origin=nodes[Math.min(nodes.length-1,Math.floor((kind==='nem'?.1+t*.62:.48+t*.48)*nodes.length))],end=add(origin,rad(a2,H*(kind==='nem'?.27:kind==='basket'?.14:.22)*(1-.35*t),W*(kind==='nem'?.31:kind==='basket'?.23:.16)*(1-.32*t)));let last=origin,subn=count(2,L+4);
    for(let j=1;j<=subn;j++){let f=j/subn,p=mix(origin,end,f);tube(last,p,H*.0024*(1-.55*f),stemCol,3);last=p;if(!dry){let len=H*(kind==='nem'?.24:kind==='marble'?.13:.15)*(1-.6*f);if(kind==='nem'||kind==='phac')lobed(p,a2+j*2.399,len,len*.18,2);else leaf(p,a2+j*2.399,len,len*.18,'lance',.2)}}
    if(rep){if(kind==='nem'){let tip=add(end,rad(a2,.035*ss,.020*ss));tube(end,tip,.0012*ss);nemFlower(tip,.015*ss)}else if(kind==='basket')basket(end,.036*ss);else curled(end,a2,kind==='marble'?.052*ss:.067*ss,kind)}
  }
  if(rep){if(kind==='nem')nemFlower(prev,.015*ss);else if(kind==='basket')basket(prev,.039*ss);else curled(prev,a,.060*ss,kind)}
 }
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}
export const metadata={
  "id": "tz-parthenocissus-quinquefolia",
  "scientific": "Parthenocissus quinquefolia",
  "common": "Virginia Creeper",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=PAQU2",
  "morphology": [
    "Deciduous climbing vine, usually five serrated palmate leaflets, branched tendrils with adhesive tips, small greenish flowers and blue-black fruit; red fall color."
  ],
  "notes": [
    "More canes and nodes. Model is an assumed vertical support envelope, not freestanding shrub or wall collision solver. Soil-contact stems root at nodes; groundcover form about one foot high is distinct. Future separate groundcover mode could use 0/.2/.55/.8/1/1 visual fill estimates only with barriers and explicit ground placement; do not apply to climbing instances.",
    "Original MIT procedural graphics, not photo or microscopic identification model. No external textures. Existing nativity decisions preserved; BONAP county verification not repeated. No field-calibrated timing or browser review."
  ],
  "triangleCounts": {
    "leafy": {
      "high": 86268,
      "medium": 34200,
      "low": 11046
    },
    "young": {
      "high": 86268,
      "medium": 34200,
      "low": 11046
    },
    "mature": {
      "high": 97396,
      "medium": 39180,
      "low": 12698
    },
    "fall": {
      "high": 97396,
      "medium": 39180,
      "low": 12698
    },
    "dry": {
      "high": 7228,
      "medium": 4200,
      "low": 1806
    }
  },
  "tests": "Actual repository validator functions via connector JS evaluator: 75 base and 150 developmental cases; shared profile fail. HOLD: [[],[],[],[]]",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Young",
    "mature": "Flowering / mature",
    "fall": "Fruiting / autumn",
    "dry": "Dry / dormant"
  },
  "framing": "bounds",
  "ready": false,
  "growthArchitecture": true,
  "architectureNote": "More canes and nodes. Model is an assumed vertical support envelope, not freestanding shrub or wall collision solver. Soil-contact stems root at nodes; groundcover form about one foot high is distinct. Future separate groundcover mode could use 0/.2/.55/.8/1/1 visual fill estimates only with barriers and explicit ground placement; do not apply to climbing instances.",
  "growthProfile": {
    "scientific": "Parthenocissus quinquefolia",
    "habit": "Deciduous climbing vine, usually five serrated palmate leaflets, branched tendrils with adhesive tips, small greenish flowers and blue-black fruit; red fall color.",
    "reference": {
      "height": [
        30,
        50
      ],
      "spread": [
        5,
        10
      ],
      "foliage": null
    },
    "design": {
      "height": 5,
      "spread": 3,
      "initialHeight": 1,
      "initialSpread": 0.65,
      "heightYears": 5,
      "spreadYears": 5
    },
    "sources": [
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/parthenocissus-quinquefolia/"
      ],
      [
        "Ohio State University",
        "https://u.osu.edu/plants/parthenocissus-quinquefolia/"
      ],
      [
        "Wisconsin Extension",
        "https://hort.extension.wisc.edu/articles/virginia-creeper-parthenocissus-quinquefolia/"
      ],
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=PAQU2"
      ]
    ],
    "note": "NC State reports 30–50 ft supported height; Ohio State lists 5–10 ft spread, support dependent. Retain existing 5 × 3 ft landscape envelope for compatibility, not biological maximum. Installation stock, timing and any unsourced widths are editable estimates."
  }
};
