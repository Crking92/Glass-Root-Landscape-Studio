// MIT original procedural botanical mesh.
const cfg={"mode":"fern","h":0.75,"w":2};

export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const d=Math.max(0,Math.min(1,development)),L=detail==='high'?2:detail==='medium'?1:0,T=2*Math.PI,H=cfg.h*.3048,W=cfg.w*.1524,M=cfg.mode,P=[],N=[],C=[];
 let s=seed>>>0;const r=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r(),a=(p,q)=>[p[0]+q[0],p[1]+q[1],p[2]+q[2]],m=(p,k)=>[p[0]*k,p[1]*k,p[2]*k],sub=(p,q)=>a(p,m(q,-1)),cross=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]],u=p=>m(p,1/(Math.hypot(...p)||1)),rad=(q,x,y)=>[Math.cos(q)*x,y,Math.sin(q)*x],tone=(c,k)=>c.map(v=>Math.min(1,Math.max(0,v*k)));
 const dry=stage==='dry',fall=stage==='fall',bloom=stage==='mature'||stage==='young',fruit=fall||dry,green=dry?[.49,.40,.23]:fall?[.45,.47,.23]:[.29,.48,.23],stem=dry?[.43,.32,.18]:M==='lud'?[.40,.34,.21]:[.32,.43,.22],gold=[.96,.72,.05];
 function tri(p,q,v,c){const n=u(cross(sub(q,p),sub(v,p)));if(Math.hypot(...n)<.5)return;for(const z of [p,q,v]){P.push(...z);N.push(...n);C.push(...c);}}
 function quad(p,q,v,w,c){tri(p,q,v,c);tri(p,v,w,c);}
 function tube(p,q,w,v,c,k=4){const f=u(sub(q,p)),x=u(cross(f,Math.abs(f[1])>.9?[1,0,0]:[0,1,0])),z=cross(f,x);for(let i=0;i<k;i++){const off=t=>a(m(x,Math.cos(t*T/k)),m(z,Math.sin(t*T/k)));quad(a(p,m(off(i),w)),a(q,m(off(i),v)),a(q,m(off(i+1),v)),a(p,m(off(i+1),w)),c);}}
 function leaf(p,q,len,w,shape='oval',rise=.25){const f=rad(q,1,rise),x=rad(q+T/4,1,0),n=[4,6,8][L],c=tone(green,j(.78,1.18));let prev=[p,p,p];for(let i=1;i<=n;i++){const t=i/n;let k=Math.sin(Math.PI*t)**.75;if(shape==='halberd')k*=t<.42?1.45:.42+.15*Math.sin(t*Math.PI);if(shape==='serrate')k*=i%2?.76:1;if(shape==='blade')k=(1-t)**.6;const z=a(p,a(m(f,len*t),[0,len*(shape==='blade'?.6:.12)*Math.sin(Math.PI*t),0])),edges=[a(z,a(m(x,-w*k),[0,-w*k*.25,0])),z,a(z,a(m(x,w*k),[0,-w*k*.25,0]))];quad(prev[0],edges[0],edges[1],prev[1],c);quad(prev[1],edges[1],edges[2],prev[2],tone(c,.86));prev=edges;}}
 function ball(p,x,y,c){const n=6+2*L;for(let i=0;i<n;i++){const q=a(p,rad(i*T/n,x,0)),v=a(p,rad((i+1)*T/n,x,0));tri(a(p,[0,y,0]),q,v,c);tri(a(p,[0,-y,0]),v,q,tone(c,.83));}}
 function flower(p,q,sz,n,col,cup,eye){const center=a(p,[0,sz*.06,0]);ball(center,sz*.22,sz*.13,eye);for(let i=0;i<n;i++){const z=q+i*T/n,x=rad(z+T/4,1,0),f=rad(z,1,0),steps=[3,5,7][L];let prev=[center,center,center];for(let k=1;k<=steps;k++){const t=k/steps,w=sz*(M==='hib'?.60:M==='star'?.23:.45)*Math.sin(Math.PI*t*.87),mid=a(center,a(m(f,sz*t),[0,cup*t*t,0])),now=[a(mid,m(x,-w)),mid,a(mid,m(x,w))],c=t<.34&&M==='hib'?eye:tone(col,1-.10*t);quad(prev[0],now[0],now[1],prev[1],c);quad(prev[1],now[1],now[2],prev[2],tone(c,.95));prev=now;}}
 if(M==='hib'){const tip=a(p,[0,sz*.72,0]);tube(p,tip,sz*.04,sz*.025,[.91,.74,.54],6);for(let i=0;i<10;i++){const z=i*2.4,b=a(tip,rad(z,sz*.10,-sz*.05*(i%4)));ball(b,sz*.037,sz*.035,[.94,.74,.14]);}}
 }
 function trumpet(p,q,sz){const f=rad(q,1,.22),x=rad(q+T/4,1,0),y=u(cross(f,x)),end=a(p,m(f,sz*.76)),col=[.83,.075,.025];tube(p,end,sz*.12,sz*.21,col,6);for(let i=0;i<5;i++){const off=k=>a(m(x,Math.cos(k*T/5)),m(y,Math.sin(k*T/5))),tip=a(end,a(m(f,sz*.20),m(off(i),sz*.46)));tri(end,a(end,m(off(i-.35),sz*.22)),tip,col);tri(end,tip,a(end,m(off(i+.35),sz*.22)),tone(col,1.08));}ball(a(end,m(f,sz*.06)),sz*.095,sz*.08,[.99,.64,.08]);}
 function divided(p,q,len){const tip=a(p,rad(q,len,len*.16));tube(p,tip,.001,.0003,green,3);for(let k=1;k<=7;k++)for(const sign of [-1,1])leaf(a(p,m(sub(tip,p),k/8)),q+sign*1.15,len*.20*(1-k/10),.002,'blade');}
 if(M==='fern'){
  const rays=Math.round(3+5*d),nodes=Math.round(2+5*d);for(let i=0;i<rays;i++){const q=i*2.399963+j(-.2,.2);let prev=[0,.006,0];for(let k=1;k<=nodes;k++){const t=k/nodes,root=rad(q+j(-.14,.14),W*t*(.5+.5*d),.008);tube(prev,root,.003,.002,[.42,.34,.19],4);const count=dry?1:Math.round([1,2,3][L]*(.7+.3*d));for(let n=0;n<count;n++){const z=q+n*2.4,top=a(root,rad(z,j(.01,.045),H*j(.55,.95)*(dry?.25:1)));tube(root,top,.0018,.001,stem,4);if(!dry||r()<.35){for(let f=0;f<4;f++){const v=z+f*T/4,len=j(.034,.055),side=rad(v+T/4,1,0),mid=a(top,rad(v,len*.65,.003)),edge=t=>a(top,a(rad(v,len*Math.cos(t),.004),m(side,len*Math.sin(t))));const steps=4+2*L;for(let z=0;z<steps;z++)tri(mid,edge(-.65+1.3*z/steps),edge(-.65+1.3*(z+1)/steps),tone(green,j(.88,1.12)));tri(top,edge(-.65),mid,green);tri(top,mid,edge(.65),green);}}if(fruit){const b=a(root,rad(z,.015,.025));tube(root,b,.001,.0007,stem,3);ball(b,.0035,.005,[.37,.25,.15]);}}prev=root;}}
 }else if(M==='grass'){
 const n=Math.round([12,22,34][L]*(.28+.72*d));for(let i=0;i<n;i++){const q=i*2.399963+j(-.2,.2),root=rad(q,W*j(.04,.25),0),h=H*j(.62,.99)*(.6+.4*d),top=a(root,rad(q,W*j(.06,.36),h)),mid=a(root,rad(q,W*.10,h*.50));tube(root,mid,.0028,.0019,stem);tube(mid,top,.0019,.001,stem);
 for(let k=0;k<Math.round(3+3*d);k++){const t=k/7,at=a(root,m(sub(top,root),t)),len=H*j(.24,.43);leaf(at,q+(k%2?1:-1)*j(.35,1.7),len,.006*(L===0?1.35:1),'blade',j(.20,.8));}
 if(bloom||fruit){const spikes=5+Math.floor(r()*8);for(let k=0;k<spikes;k++){const t=k/spikes,z=q+k*2.399963,base=a(top,[0,-h*.22*(1-t),0]),tip=a(base,rad(z,h*j(.12,.24)*(1-.5*t),h*.04-h*.06*t)),bend=a(base,m(sub(tip,base),.62));tube(base,bend,.0011,.0007,stem,3);tube(bend,tip,.0007,.00035,stem,3);for(let k=1;k<=6+L*3;k++){const at=a(base,m(sub(tip,base),k/(7+L*3))),sz=.0045;ball(a(at,rad(z+(k%2?1:-1)*1.5,sz,0)),sz*.48,sz,fruit?[.63,.55,.31]:[.42,.53,.24]);}}}
 }
 }else if(M==='ipo'){
 const leaves=Math.round([12,18,26][L]*(.5+.5*d));for(let i=0;i<leaves;i++)divided(rad(i*2.4,.008,.01),i*2.399963,Math.min(W*.90,.16)*j(.68,1.12));
 if(d>=.25){const stalks=d>.83&&L>0?2:1;for(let i=0;i<stalks;i++){const q=i*2.4,h=H*(.35+.65*d)*j(.90,1.02),root=rad(q,.025*i,0),nodes=Math.round(8+13*d);let prev=root;for(let k=1;k<=nodes;k++){const t=k/nodes,p=a(root,rad(q,.04*t*t,h*t));tube(prev,p,.0045*(1-.8*t),.003*(1-.85*t),stem,5);if(!dry&&t<.57)divided(p,q+k*2.4,.10*(1-t));if(t>.45&&(bloom||fruit)){const count=2+L;for(let n=0;n<count;n++){const z=q+k*2.4+n*T/count,at=a(p,rad(z,.010,.004*n));tube(p,at,.0015,.0008,stem,3);if(fruit)ball(at,.005,.008,[.43,.31,.18]);else if(stage!=='young'||t>.72)trumpet(at,z,.033);}}prev=p;}}}
 }else{
 const count=M==='star'?1:Math.round((M==='hib'?8:7)*(.34+.66*d)),nodes=Math.round(4+4*d);
 for(let i=0;i<count;i++){const q=i*2.399963+j(-.2,.2),root=rad(q,W*.04,0),h=H*j(.68,1)*(.65+.35*d),w=W*j(.17,.5);let prev=root;
 for(let k=1;k<=nodes;k++){const t=k/nodes,p=a(root,rad(q,w*t*t,h*t));tube(prev,p,(M==='hib'?.009:.005)*(1-.78*t),.002*(1-.55*t),stem,5);const z=q+k*2.399963;
 if(!dry){if(M==='hib')leaf(p,z,.17*(1-.42*t),.07*(1-.4*t),'halberd');else leaf(p,z,M==='lud'?.088:.12,M==='lud'?.012:.032,M==='star'?'serrate':'oval');}
 if(M==='hib'&&t>.45&&(bloom||fruit)&&(!bloom||stage==='mature'||k>=nodes-1)){const at=a(p,rad(z,.035,.025));tube(p,at,.003,.002,stem,4);if(fruit)ball(at,.014,.021,[.43,.31,.18]);else flower(at,z,.075,5,[.91,.68,.72],.022,[.46,.08,.18]);}
 if((M==='star'||M==='lud')&&t>.27){const br=1+(d>.5?1:0);for(let b=0;b<br;b++){const v=z+b*Math.PI,tip=a(p,rad(v,W*(M==='star'?.75:.44)*(1-.48*t),h*(M==='star'?.19:.10)));tube(p,tip,.003,.001,stem,4);for(let l=1;l<=Math.round(2+2*d);l++){const at=a(p,m(sub(tip,p),l/4));if(!dry)leaf(at,v+l*2.4,M==='star'?.09:.065,M==='star'?.025:.010,M==='star'?'serrate':'oval');if(M==='lud'&&l%2===0&&(bloom||fruit)){const f=a(at,rad(v+l*2.4,.02,.02));tube(at,f,.0018,.001,stem,3);if(fruit){const end=a(f,[0,.037,0]);tube(f,end,.0034,.0028,[.47,.32,.17],8);for(let z=0;z<4;z++)leaf(end,z*T/4,.012,.003);}else flower(f,v,.019,4,gold,.002,[.73,.60,.10]);}}
 if(M==='star'&&(bloom||fruit)){const at=a(tip,[0,.045,0]);tube(tip,at,.0015,.0007,stem,4);if(fruit){ball(at,.006,.005,[.32,.23,.13]);for(let f=0;f<5;f++)leaf(at,f*T/5,.015,.005);}else flower(at,v,.016,5,gold,-.001,[.82,.58,.08]);}}}
 prev=p;}}
 }
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-marsilea-macropoda",
  "scientific": "Marsilea macropoda",
  "common": "Bigfoot Water-clover",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=MAMA9",
  "morphology": "https://www.austintexas.gov/watershed-protection/plant-guide/clover-fern",
  "notes": "Horizontal rhizomes with long stalked four fan-shaped leaflets; branched sporocarp stalks, no flowers. Recommend bounded shoreline leaf colony overlay 0/.25/.55/.8/1/1 illustrative capacity only; water level and winter dieback constrain expansion. City Austin labels native to Texas but not Edwards Plateau/Blackland; preserve existing palette decision, county BONAP review outstanding. Original geometry, no imported images. Fine hairs, microscopic reproductive structures and exact seasonal timing omitted. Visual review pending.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Early reproductive",
    "mature": "Representative mature appearance",
    "fall": "Fruit/spores or fall foliage",
    "dry": "Winter or spent growth"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Independent rhizome branch, ramet and frond counts change with development. Horizontal rhizomes with long stalked four fan-shaped leaflets; branched sporocarp stalks, no flowers. Recommend bounded shoreline leaf colony overlay 0/.25/.55/.8/1/1 illustrative capacity only; water level and winter dieback constrain expansion. City Austin labels native to Texas but not Edwards Plateau/Blackland; preserve existing palette decision, county BONAP review outstanding.",
  "growthProfile": {
    "scientific": "Marsilea macropoda",
    "habit": "Rhizomatous shoreline fern with four-part leaf blades",
    "reference": {
      "height": [
        0.5,
        1
      ],
      "spread": [
        0,
        2
      ],
      "foliage": null
    },
    "design": {
      "height": 0.75,
      "spread": 2,
      "initialHeight": 0.2,
      "initialSpread": 0.4,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=MAMA9"
      ],
      [
        "City of Austin",
        "https://www.austintexas.gov/watershed-protection/plant-guide/clover-fern"
      ],
      [
        "Botanical Research Institute of Texas",
        "https://ferns.brit.org/?q=node%2F73"
      ]
    ],
    "note": "Height reference from City of Austin; Spread reference from same source; zero lower bound denotes unspecified minimum. Height zero lower bound denotes unknown minimum of stated upper limit. Editable design target, stock and timing are estimates. County nativity unchanged, BONAP not independently reviewed."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 8512,
      "medium": 4928,
      "low": 2240
    },
    "young": {
      "high": 8512,
      "medium": 4928,
      "low": 2240
    },
    "mature": {
      "high": 8512,
      "medium": 4928,
      "low": 2240
    },
    "fall": {
      "high": 12880,
      "medium": 7392,
      "low": 3248
    },
    "dry": {
      "high": 3032,
      "medium": 2832,
      "low": 2360
    }
  },
  "tests": "Actual repository validator functions in JavaScript: 75 base, 150 developmental cases; validProfile=true; validPublished=true; errors/warnings []; visual/browser review pending."
};
