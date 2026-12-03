// MIT original procedural grass geometry
const cfg={h:3,w:1.75,mode:'cup'};
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const d=Math.max(0,Math.min(1,development)),L=detail==='high'?2:detail==='medium'?1:0,T=2*Math.PI,H=cfg.h*.3048,W=cfg.w*.1524,M=cfg.mode,P=[],N=[],C=[];
 let s=seed>>>0;const r=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r(),a=(p,q)=>[p[0]+q[0],p[1]+q[1],p[2]+q[2]],m=(p,k)=>[p[0]*k,p[1]*k,p[2]*k],sub=(p,q)=>a(p,m(q,-1)),cross=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]],u=p=>m(p,1/(Math.hypot(...p)||1)),rad=(q,x,y)=>[Math.cos(q)*x,y,Math.sin(q)*x],tone=(c,k)=>c.map(v=>Math.min(1,Math.max(0,v*k)));
 const dry=stage==='dry',fall=stage==='fall',bloom=stage==='mature'||stage==='young',fruit=fall||dry,green=dry?[.68,.59,.37]:fall?[.58,.55,.31]:[.34,.48,.25],stem=dry?[.62,.54,.34]:[.41,.49,.28];
 function tri(p,q,v,c){const n=u(cross(sub(q,p),sub(v,p)));if(Math.hypot(...n)<.5)return;for(const z of [p,q,v]){P.push(...z);N.push(...n);C.push(...c);}}
 function quad(p,q,v,w,c){tri(p,q,v,c);tri(p,v,w,c);}
 function tube(p,q,w,v,c,k=4){const f=u(sub(q,p)),x=u(cross(f,Math.abs(f[1])>.9?[1,0,0]:[0,1,0])),z=cross(f,x);for(let i=0;i<k;i++){const off=t=>a(m(x,Math.cos(t*T/k)),m(z,Math.sin(t*T/k)));quad(a(p,m(off(i),w)),a(q,m(off(i),v)),a(q,m(off(i+1),v)),a(p,m(off(i+1),w)),c);}}
 function leaf(p,q,len,w,shape='oval',rise=.25){const f=rad(q,1,rise),x=rad(q+T/4,1,0),n=[4,6,8][L],c=tone(green,j(.78,1.18));let prev=[p,p,p];for(let i=1;i<=n;i++){const t=i/n;let k=Math.sin(Math.PI*t)**.75;if(shape==='halberd')k*=t<.42?1.45:.42+.15*Math.sin(t*Math.PI);if(shape==='serrate')k*=i%2?.76:1;if(shape==='blade')k=(1-t)**.6;const z=a(p,a(m(f,len*t),[0,len*(shape==='blade'?.6:.12)*Math.sin(Math.PI*t),0])),edges=[a(z,a(m(x,-w*k),[0,-w*k*.25,0])),z,a(z,a(m(x,w*k),[0,-w*k*.25,0]))];quad(prev[0],edges[0],edges[1],prev[1],c);quad(prev[1],edges[1],edges[2],prev[2],tone(c,.86));prev=edges;}}
 function ball(p,x,y,c){const n=6+2*L;for(let i=0;i<n;i++){const q=a(p,rad(i*T/n,x,0)),v=a(p,rad((i+1)*T/n,x,0));tri(a(p,[0,y,0]),q,v,c);tri(a(p,[0,-y,0]),v,q,tone(c,.83));}}


 const cup=M==='cup',scale=.63+.37*d;
 const stalks=Math.round((cup?[12,19,28][L]:[9,15,22][L])*(.32+.68*d)),nBlades=Math.round(3+3*d),heads=stage!=='leafy';
 const spike=fruit?[.66,.59,.42]:cup?[.66,.69,.49]:[.52,.49,.41],rachis=fruit?[.63,.54,.34]:[.46,.53,.30];
 function ribbon(p,q,len,w,rise){const seg=[4,6,9][L],f=rad(q,1,0),s=rad(q+T/4,1,0);let last=[p,p,p];for(let i=1;i<=seg;i++){const t=i/seg,k=w*(1-t)**.63,z=a(p,a(m(f,len*(.28*t+.52*t*t)),[0,len*(rise*t-.50*t*t),0])),now=[a(z,a(m(s,-k),[0,-k*.25,0])),z,a(z,a(m(s,k),[0,-k*.25,0]))];quad(last[0],now[0],now[1],last[1],green);quad(last[1],now[1],now[2],last[2],tone(green,.87));last=now;}}
 function grain(p,dir,len,w,c){const f=u(dir),side=u(cross(f,Math.abs(f[1])>.9?[1,0,0]:[0,1,0])),other=u(cross(f,side)),end=a(p,m(f,len)),mid=a(p,m(f,len*.45));quad(p,a(mid,m(side,w)),end,a(mid,m(side,-w)),c);quad(p,a(mid,m(other,w*.75)),end,a(mid,m(other,-w*.75)),tone(c,.86));}
 function airy(top,q,h,culmEnd){const axisLen=h*j(.39,.52),base=a(top,[0,-axisLen,0]),levels=5+L*2;let prev=culmEnd;
 for(let k=0;k<levels;k++){const t=(k+.5)/levels,at=a(base,[0,axisLen*t,0]);tube(prev,at,.00085,.00048,rachis,3);const spread=Math.sin(Math.PI*(.14+.82*t)),n=2+L;for(let i=0;i<n;i++){const z=q+k*2.4+i*T/n,dist=h*j(.075,.14)*spread,tip=a(at,rad(z,dist,axisLen*j(.14,.29)*(1-.6*t))),joint=a(at,m(sub(tip,at),.56));tube(at,joint,.00048,.00033,rachis,3);tube(joint,tip,.00033,.00015,rachis,3);for(let s=0;s<2+L;s++){const v=(s+.55)/(2+L),p=a(at,m(sub(tip,at),v)),ang=z+(s%2?1:-1)*j(.65,1.4),end=a(p,rad(ang,dist*j(.18,.33),axisLen*j(.035,.09)));tube(p,end,.00025,.0001,rachis,3);grain(end,rad(ang,.6,.7),.004*(L===0?1.6:1),.0009*(L===0?1.5:1),tone(spike,j(.84,1.15)));if(L>0){const at=a(p,m(sub(end,p),.55)),end2=a(at,rad(ang+.9,dist*.10,axisLen*.025));tube(at,end2,.00017,.00008,rachis,3);grain(end2,rad(ang,.4,1),.0038,.0008,spike);}}}prev=at;}tube(prev,top,.00048,.00015,rachis,3);}
 function compact(top,q,h,culmEnd){const len=j(.10,.19),base=a(top,[0,-len,0]),n=4+Math.floor(r()*7);let prev=culmEnd;for(let k=0;k<n;k++){const t=(k+.2)/n,at=a(base,rad(q+(k%2?1:-1)*.6,.0025,len*t));tube(prev,at,.001,.0007,rachis,4);const z=q+k*2.399963,dir=u(rad(z,.48,1)),tip=a(at,m(dir,j(.017,.03)));tube(at,tip,.0007,.0003,rachis,3);const seeds=4+L;for(let i=0;i<seeds;i++){const mid=a(at,m(sub(tip,at),(i+.5)/seeds)),ang=z+(i%2?1:-1)*.8,p=a(mid,rad(ang,.0019,.0015));tube(mid,p,.00045,.00025,rachis,3);grain(p,dir,.0045*(L===0?1.6:1),.0016*(L===0?1.3:1),spike);if(L>0){ball(p,.001,.001,rachis);if(L===2){for(let k=0;k<2;k++){const a2=ang+k*2.1,side=rad(a2,.0016,.001);tri(p,a(p,side),a(p,rad(a2+.4,.0009,.0028)),[.78,.75,.58]);}}}}prev=at;}tube(prev,top,.0007,.0002,rachis,3);}
 for(let i=0;i<stalks;i++){const q=i*2.399963+j(-.21,.21),root=rad(q,W*j(.025,.25)*scale,0),h=H*j(.70,1.0)*scale*(stage==='young'?.83:1),top=a(root,rad(q,W*j(.06,cup?.18:.34)*scale,h)),mid=a(root,m(sub(top,root),.55));const leafyHeight=cup?.65:.43;const culmEnd=heads? a(top,[0,-(cup?.14:h*.43),0]):a(root,m(sub(top,root),leafyHeight));tube(root,mid[1]>culmEnd[1]?a(root,m(sub(culmEnd,root),.55)):mid,.0021,.0015,stem,4);tube(mid[1]>culmEnd[1]?a(root,m(sub(culmEnd,root),.55)):mid,culmEnd,.0015,.0008,stem,4);for(let n=0;n<nBlades;n++){const t=n/(nBlades+1)*leafyHeight,at=a(root,m(sub(top,root),t)),z=q+n*2.399963;const len=(cup?j(.15,.27):j(.22,.38))*(.80+.20*d);ribbon(at,z,len,(cup?.0018:.0037)*(L===0?1.8:1),j(.68,1.12));}
 if(heads){if(cup)compact(top,q,h,culmEnd);else airy(top,q,h,culmEnd);}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}


export const metadata={
  "id": "tz-eriochloa-sericea",
  "scientific": "Eriochloa sericea",
  "common": "Texas Cupgrass",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ERSE5",
  "morphology": "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:402055-1/general-information",
  "notes": "Dense non-rhizomatous warm-season bunch with soft narrow lax blades; compact seedhead with ascending short unilateral racemes and paired fuzzy ovate spikelets, small cup-like bases represented at medium/high LOD, fine hairs approximated at high LOD. Kew reports 4–10 racemes 1.5–3 cm long. Texas A&M reports 12–48 in height, WFC up to 4 ft. No continuous clonal mat. County BONAP not independently checked. Fine grass ID characters not suitable for diagnosis at landscape scale.",
  "stageLabels": {
    "leafy": "Vegetative bunch",
    "young": "Emerging racemes",
    "mature": "Compact fuzzy seedhead",
    "fall": "Seed-bearing",
    "dry": "Tan dormant"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Increasing basal tiller and blade counts change the clump independently of season and size. Dense non-rhizomatous warm-season bunch with soft narrow lax blades; compact seedhead with ascending short unilateral racemes and paired fuzzy ovate spikelets, small cup-like bases represented at medium/high LOD, fine hairs approximated at high LOD. Kew reports 4–10 racemes 1.5–3 cm long. Texas A&M reports 12–48 in height, WFC up to 4 ft. No continuous clonal mat. County BONAP not independently checked. Fine grass ID characters not suitable for diagnosis at landscape scale.",
  "growthProfile": {
    "scientific": "Eriochloa sericea",
    "habit": "Dense tufted non-rhizomatous warm-season perennial grass",
    "reference": {
      "height": [
        1,
        4
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 3,
      "spread": 1.75,
      "initialHeight": 0.35,
      "initialSpread": 0.35,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=ERSE5"
      ],
      [
        "Texas A&M AgriLife",
        "https://rangeplants.tamu.edu/plant/texas-cupgrass/"
      ],
      [
        "Kew GrassBase",
        "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:402055-1/general-information"
      ]
    ],
    "note": "Texas A&M gives 12–48 in height; width and foliage-only height not verified. Design, stock and maturation timings estimated. Dense non-rhizomatous warm-season bunch with soft narrow lax blades; compact seedhead with ascending short unilateral racemes and paired fuzzy ovate spikelets, small cup-like bases represented at medium/high LOD, fine hairs approximated at high LOD. Kew reports 4–10 racemes 1.5–3 cm long. Texas A&M reports 12–48 in height, WFC up to 4 ft. No continuous clonal mat. County BONAP not independently checked. Fine grass ID characters not suitable for diagnosis at landscape scale."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 5824,
      "medium": 2584,
      "low": 1056
    },
    "young": {
      "high": 44308,
      "medium": 20554,
      "low": 5610
    },
    "mature": {
      "high": 44308,
      "medium": 20554,
      "low": 5610
    },
    "fall": {
      "high": 44308,
      "medium": 20554,
      "low": 5610
    },
    "dry": {
      "high": 44308,
      "medium": 20554,
      "low": 5610
    }
  },
  "tests": "Actual repository functions after culm/seedhead join correction: 75 base, 150 development; profile true, published schema true; []. Browser review pending."
};
