// MIT original procedural woody species geometry.
const cfg={"mode":"mul","h":22,"w":22};

export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const d=Math.max(0,Math.min(1,development)),L=detail==='high'?2:detail==='medium'?1:0,T=2*Math.PI,H=cfg.h*.3048,W=cfg.w*.1524,M=cfg.mode,P=[],N=[],C=[];
 let state=seed>>>0;const r=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r(),a=(p,q)=>[p[0]+q[0],p[1]+q[1],p[2]+q[2]],m=(p,k)=>[p[0]*k,p[1]*k,p[2]*k],sub=(p,q)=>a(p,m(q,-1)),cross=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]],u=p=>m(p,1/(Math.hypot(...p)||1)),rad=(q,x,y)=>[Math.cos(q)*x,y,Math.sin(q)*x],tone=(c,k)=>c.map(v=>Math.min(1,Math.max(0,v*k)));
 const dry=stage==='dry',fall=stage==='fall',bloom=stage==='mature'||stage==='young',ever=M==='jun'||M==='aga',female=(seed>>>0)%2===0,green=M==='jun'?[.21,.36,.22]:M==='aga'?[.37,.49,.42]:fall?[.66,.49,.19]:[.30,.48,.22],wood=M==='mim'?[.24,.21,.18]:[.36,.28,.21];
 function tri(p,q,v,c){const n=u(cross(sub(q,p),sub(v,p)));if(Math.hypot(...n)<.5)return;for(const z of [p,q,v]){P.push(...z);N.push(...n);C.push(...c);}}
 function quad(p,q,v,w,c){tri(p,q,v,c);tri(p,v,w,c);}
 function tube(p,q,w,v,c,k=4){const f=u(sub(q,p)),x=u(cross(f,Math.abs(f[1])>.9?[1,0,0]:[0,1,0])),z=cross(f,x);for(let i=0;i<k;i++){const off=t=>a(m(x,Math.cos(t*T/k)),m(z,Math.sin(t*T/k))),cc=tone(c,i%2?.84:1.08);quad(a(p,m(off(i),w)),a(q,m(off(i),v)),a(q,m(off(i+1),v)),a(p,m(off(i+1),w)),cc);}}
 function leaf(p,q,len,w,shape='oval',rise=.24){const f=rad(q,1,rise),x=rad(q+T/4,1,0),n=shape==='holly'? [6,8,10][L]:[2,4,6][L],c=tone(green,j(.79,1.18));let prev=[p,p,p];for(let i=1;i<=n;i++){const t=i/n;let k=Math.sin(Math.PI*t)**.66;if(shape==='holly')k*=i%2?1.23:.62;if(shape==='serrate')k*=i%2?1:.83;if(shape==='lobed')k*=.58+.42*Math.abs(Math.sin(t*3*Math.PI));const z=a(p,a(m(f,len*t),[0,len*.10*Math.sin(Math.PI*t),0])),edges=[a(z,a(m(x,-w*k),[0,-w*k*.3,0])),z,a(z,a(m(x,w*k),[0,-w*k*.3,0]))];quad(prev[0],edges[0],edges[1],prev[1],c);quad(prev[1],edges[1],edges[2],prev[2],tone(c,.88));prev=edges;}}
 function ball(p,x,y,c){const n=6+L*2;for(let i=0;i<n;i++){const q=a(p,rad(i*T/n,x,0)),v=a(p,rad((i+1)*T/n,x,0));tri(a(p,[0,y,0]),q,v,c);tri(a(p,[0,-y,0]),v,q,tone(c,.83));}}
 function spray(p,q,len){
  if(M==='jun'){const end=a(p,rad(q,len,len*.28));tube(p,end,len*.017,len*.006,green,3);const branches=[5,6,7][L];for(let i=0;i<branches;i++){const t=(i+.5)/branches,z=q+(i%2?1:-1)*j(.55,1.05),at=a(p,m(sub(end,p),t)),tip=a(at,rad(z,len*(.36*(1-.6*t)),len*.13)),side=rad(z+T/4,len*.045*(1-.5*t),0),mid=a(at,m(sub(tip,at),.52)),c=tone(green,j(.78,1.18));quad(at,a(mid,side),tip,sub(mid,side),c);const up=[0,len*.046,0];quad(at,a(mid,up),tip,sub(mid,up),tone(c,.88));if(L===2){for(let n=1;n<=1;n++){const x=a(at,m(sub(tip,at),n/4));leaf(x,z+(n%2?1:-1)*.9,len*.085,len*.017,'oval');}}}}
  else if(M==='aga'){const at=a(p,rad(q,len*.20,.018));tube(p,at,.0016,.0008,wood,3);leaf(at,q,len,len*.28,'holly',.30);leaf(at,q+1.05,len*.84,len*.25,'holly',.20);leaf(at,q-1.05,len*.84,len*.25,'holly',.20);}
  else if(M==='mim'){const end=a(p,rad(q,len,len*.18));tube(p,end,.001,.0004,green,3);for(let i=0;i<2+(L===2?1:0);i++){const t=(i+.7)/(3+(L===2?1:0)),root=a(p,m(sub(end,p),t));for(const sign of [-1,1]){const z=q+sign*.92,tip=a(root,rad(z,len*.48,.013));tube(root,tip,.0006,.0002,green,3);for(let k=0;k<3+L;k++){const at=a(root,m(sub(tip,root),(k+.5)/(3+L)));leaf(at,z+1.2,len*.13,len*.046);leaf(at,z-1.2,len*.13,len*.046);}}}}
  else leaf(p,q,len,len*.40,r()<.24?'lobed':'serrate',j(-.15,.42));
 }
 function repro(p,q){
 if(M==='jun'){if(female&&(bloom||fall)){for(let n=0;n<3;n++)ball(a(p,rad(q+n*2.4,.018,.012)),.006,.006,[.27,.36,.49]);}else if(!female&&dry){for(let n=0;n<3;n++)ball(a(p,rad(q+n*2.4,.017,.009)),.005,.008,[.65,.47,.24]);}}
 else if(M==='aga'){for(let f=0;f<3;f++){const z=q+f*2.4,at=a(p,rad(z,.022,.018));tube(p,at,.001,.0005,wood,3);if(fall)ball(at,.005,.006,[.76,.08,.05]);else if(bloom){ball(at,.003,.002,[.72,.49,.05]);for(let k=0;k<6;k++){const ang=z+k*T/6,x=rad(ang+T/4,.003,0),mid=a(at,rad(ang,.004,.001)),tip=a(at,rad(ang,.006,.003));quad(at,a(mid,x),tip,sub(mid,x),[.98,.77,.07]);}}}}
 else if(M==='mim'){if(bloom){const c=[.90,.68,.75],sz=.009,at=a(p,rad(q,.018,.012));tube(p,at,.001,.0005,wood,3);ball(at,sz*.50,sz*.50,c);for(let k=0;k<12+L*10;k++){const z=k*2.4,y=1-2*(k+.5)/(12+L*10),reach=sz*Math.sqrt(1-y*y),tip=a(at,rad(z,reach,sz*y));tube(at,tip,.00045,.00020,c,3);}}else if(fall){const end=a(p,rad(q,.045,-.025)),mid=a(p,m(sub(end,p),.5)),x=rad(q+T/4,.005,0);quad(p,a(mid,x),end,sub(mid,x),[.56,.24,.15]);}}
 else if(M==='mul'){if(fall||bloom){const at=a(p,rad(q,.016,-.020));tube(p,at,.001,.0005,wood,3);for(let k=0;k<5+L;k++)ball(a(at,rad(k*2.4,.004,-.004*k)),.004,.004,fall?[.26,.10,.17]:[.57,.18,.19]);}}
 }
 const tree=M==='jun'||M==='mul',main=[0,tree?H*.16*(.65+.35*d):0,0];if(tree)tube([0,0,0],main,H*.022*(.65+.35*d),H*.014,wood,6+L);
 const branches=Math.round((M==='jun'?17:M==='mul'?14:M==='aga'?16:12)*(.30+.70*d)),nodes=Math.round(3+3*d),twigs=[1,2,3][L];
 for(let b=0;b<branches;b++){const q=b*2.399963+j(-.42,.42),root=a(main,rad(q,W*j(.012,.07),tree?-main[1]*j(.05,.5):0)),height=H*j(.48,.84)*(.62+.38*d),width=W*j(.45,.9)*(.65+.35*d);let prev=root;
 for(let k=1;k<=nodes;k++){const t=k/nodes,p=a(root,rad(q+j(-.20,.20),width*Math.sin(t*1.48),height*(M==='aga'?Math.sin(t*1.7):t**.85)));tube(prev,p,H*(tree?.013:.009)*(1-.87*t),H*(tree?.009:.006)*(1-.9*t),wood,5+L);if(k>1)for(let v=0;v<twigs;v++){const z=q+(v%2?1:-1)*j(.6,1.8),tip=a(p,rad(z,W*j(.10,.19)*(1-.26*t),H*j(.035,.12)));tube(p,tip,H*.0021,H*.0005,wood,4);if(M==='mim'){const base=a(p,m(sub(tip,p),.35)),end=a(base,rad(z+1.4,.009,-.005)),back=a(end,rad(z+3,.006,-.002));tube(base,end,.0011,.0006,wood,3);tube(end,back,.0006,.00015,wood,3);}
 if(!dry||ever){const n=[3,4,5][L];for(let i=0;i<n;i++){const at=a(p,m(sub(tip,p),(i+.5)/n)),angle=z+(i%2?1:-1)*j(.65,1.3),len=(M==='jun'?.21:M==='aga'?.065:M==='mim'?.075:.10)*(L===0?1.55:1);spray(at,angle,len*j(.82,1.15));}}
 if((bloom||fall||M==='jun'&&dry)&&r()<.55)repro(tip,z);
 }prev=p;}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-morus-microphylla",
  "scientific": "Morus microphylla",
  "common": "Texas Mulberry",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=MOMI",
  "morphology": "https://arboretum.ucdavis.edu/tree-database/texas-mulberry-morus-microphylla",
  "notes": "Small serrate leaves, variable lobing, short catkins and compound red to dark fruit, with reproductive state illustrative. UC Davis size range reflects their tree database, not universal maxima for rocky Hill Country sites. No continuous colony assumed. Scale sprays and leaf panels simplified at low detail. Original geometry; visual density and large-scene performance require review. Reduced woody twig/spray counts for bounded validation and large-scene geometry cost; enlarged simplified foliage at low detail.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Early reproductive",
    "mature": "Mature appearance",
    "fall": "Fruit or fall foliage",
    "dry": "Leafless winter"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Development independently increases primary branches, nodes and foliage-bearing twig number; seasons independent. Small serrate leaves, variable lobing, short catkins and compound red to dark fruit, with reproductive state illustrative. UC Davis size range reflects their tree database, not universal maxima for rocky Hill Country sites. No continuous colony assumed.",
  "growthProfile": {
    "scientific": "Morus microphylla",
    "habit": "Small multistemmed deciduous tree with irregular crown",
    "reference": {
      "height": [
        20,
        30
      ],
      "spread": [
        20,
        30
      ],
      "foliage": null
    },
    "design": {
      "height": 22,
      "spread": 22,
      "initialHeight": 4,
      "initialSpread": 2.5,
      "heightYears": 20,
      "spreadYears": 25
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=MOMI"
      ],
      [
        "UC Davis Arboretum",
        "https://arboretum.ucdavis.edu/tree-database/texas-mulberry-morus-microphylla"
      ]
    ],
    "note": "Height from UC Davis Arboretum; Spread range from same source. Zero denotes unspecified lower bound. Targets, stock and maturation timing are illustrative editable estimates, not measured growth rates. Nativity unchanged; independent county BONAP verification outstanding."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 25972,
      "medium": 9982,
      "low": 2672
    },
    "young": {
      "high": 41740,
      "medium": 18448,
      "low": 5048
    },
    "mature": {
      "high": 41740,
      "medium": 18448,
      "low": 5048
    },
    "fall": {
      "high": 41740,
      "medium": 18448,
      "low": 5048
    },
    "dry": {
      "high": 2872,
      "medium": 2142,
      "low": 1412
    }
  },
  "tests": "Actual repository validators: 75 base, 150 development, validProfile=true, validPublished=true; errors/warnings []. Visual review pending."
};
