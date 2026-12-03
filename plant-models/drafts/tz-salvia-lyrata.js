// MIT original procedural geometry; no imported assets.
const cfg={"mode":"lyre","h":1.5,"w":1};

export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const d=Math.max(0,Math.min(1,development)),L=detail==='high'?2:detail==='medium'?1:0,H=cfg.h*.3048,W=cfg.w*.1524,M=cfg.mode,T=2*Math.PI,P=[],N=[],C=[];
let s=seed>>>0;const r=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r(),a=(p,q)=>[p[0]+q[0],p[1]+q[1],p[2]+q[2]],m=(p,k)=>[p[0]*k,p[1]*k,p[2]*k],sub=(p,q)=>a(p,m(q,-1)),cross=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]],u=p=>m(p,1/(Math.hypot(...p)||1)),rad=(q,x,y)=>[Math.cos(q)*x,y,Math.sin(q)*x],tone=(c,k)=>c.map(v=>Math.max(0,Math.min(1,v*k)));
const dry=stage==='dry',fall=stage==='fall',bloom=stage==='mature'||stage==='young',fruit=dry||fall,ever=M==='lyre'||M==='skull',green=M==='lyre'&&(fall||dry)?[.34,.24,.30]:M==='senna'?[.43,.51,.36]:[.28,.45,.24],stem=dry?[.46,.34,.23]:[.33,.43,.24],wood=[.38,.31,.24];
function tri(p,q,v,c){const n=u(cross(sub(q,p),sub(v,p)));if(Math.hypot(...n)<.5)return;for(const z of [p,q,v]){P.push(...z);N.push(...n);C.push(...c);}}
function quad(p,q,v,w,c){tri(p,q,v,c);tri(p,v,w,c);}
function tube(p,q,w,v,c,k=4){const f=u(sub(q,p)),x=u(cross(f,Math.abs(f[1])>.9?[1,0,0]:[0,1,0])),z=cross(f,x);for(let i=0;i<k;i++){const off=t=>a(m(x,Math.cos(t*T/k)),m(z,Math.sin(t*T/k)));quad(a(p,m(off(i),w)),a(q,m(off(i),v)),a(q,m(off(i+1),v)),a(p,m(off(i+1),w)),c);}}
function leaf(p,q,len,w,shape='oval'){const f=rad(q,1,.26),x=rad(q+T/4,1,0),n=[4,6,8][L],c=tone(green,j(.78,1.17));let prev=[p,p,p];for(let i=1;i<=n;i++){const t=i/n;let k=Math.sin(Math.PI*t)**.66;if(shape==='lyre')k*=(.3+.9*t)*(t>.66?1:.65+.30*Math.cos(t*5*Math.PI));if(shape==='heart')k=Math.sin(Math.PI*t**.60)**.72*(i%2?.90:1);if(shape==='serrate')k*=i%2?.84:1;const z=a(p,a(m(f,len*t),[0,len*.12*Math.sin(Math.PI*t),0])),edges=[a(z,a(m(x,-w*k),[0,-w*k*.2,0])),z,a(z,a(m(x,w*k),[0,-w*k*.2,0]))];quad(prev[0],edges[0],edges[1],prev[1],c);quad(prev[1],edges[1],edges[2],prev[2],tone(c,.9));prev=edges;}}
function compound(p,q,len,w,pairs,odd){const tip=a(p,rad(q,len,len*.22));tube(p,tip,w*.08,w*.025,stem,3);for(let i=0;i<pairs;i++){const z=a(p,m(sub(tip,p),(i+1)/(pairs+1)));for(const side of [-1,1])leaf(z,q+side*1.05,len*(M==='senna'?.34:.40),w,M==='elder'?'serrate':'oval');}if(odd)leaf(tip,q,len*.39,w,'serrate');}
function ball(p,x,y,c){const n=6+L*2;for(let i=0;i<n;i++){const q=a(p,rad(i*T/n,x,0)),v=a(p,rad((i+1)*T/n,x,0));tri(a(p,[0,y,0]),q,v,c);tri(a(p,[0,-y,0]),v,q,tone(c,.84));}}
function lip(p,q,sz,c){const end=a(p,rad(q,sz*.75,sz*.12)),hood=a(end,[0,sz*.23,0]),lo=a(end,rad(q,sz*.42,-sz*.24)),x=rad(q+T/4,sz*.24,0);tube(p,end,sz*.13,sz*.19,c,4+L);quad(end,a(hood,x),a(hood,rad(q,sz*.28,0)),sub(hood,x),tone(c,.80));quad(end,a(lo,x),a(lo,rad(q,sz*.15,0)),sub(lo,x),tone(c,1.12));}
function petals(p,q,sz,c){ball(p,sz*.20,sz*.16,[.65,.48,.12]);for(let i=0;i<5;i++){const z=q+i*T/5,x=rad(z+T/4,sz*.23,0),mid=a(p,rad(z,sz*.58,.003)),tip=a(p,rad(z,sz,.004));quad(p,a(mid,x),tip,sub(mid,x),c);}}
if(M==='elder'){
const branches=Math.round(4+9*d),nodes=Math.round(3+3*d);for(let i=0;i<branches;i++){const q=i*2.399963+j(-.3,.3),root=rad(q,W*.075*(.5+.5*d),0),h=H*j(.65,1)*(.7+.3*d),w=W*j(.48,.86);let prev=root;for(let k=1;k<=nodes;k++){const t=k/nodes,p=a(root,rad(q+j(-.12,.12),w*t,h*Math.sin(t*1.8)));tube(prev,p,H*.009*(1-.83*t),H*.006*(1-.86*t),wood,5);if(k>=2)for(let v=0;v<1+L;v++){const z=q+(v%2?1:-1)*j(.6,1.5),tip=a(p,rad(z,W*.15,H*.06));tube(p,tip,.009,.003,wood,4);if(!dry)for(let n=0;n<3+L;n++){const at=a(p,m(sub(tip,p),(n+.5)/(3+L)));for(const side of [-1,1])compound(at,z+side*1.2,.21*(L===0?1.3:1),.031,3,true);}if((bloom||fall)&&r()<.45){const ct=6+L*4;for(let f=0;f<ct;f++){const angle=z+f*2.399963,at=a(tip,rad(angle,.095*Math.sqrt((f+.5)/ct),.023));tube(tip,at,.0018,.0006,stem,3);if(fall)ball(at,.005,.005,[.16,.12,.22]);else petals(at,angle,.006,[.92,.92,.80]);}}}prev=p;}}
}else{
const roots=M==='skull'?Math.round(2+7*d):M==='lyre'?Math.round(1+2*d):1;
for(let i=0;i<roots;i++){const q=i*2.399963+j(-.1,.1),root=i?rad(q,W*.68*Math.sqrt(i/roots),0):[0,0,0],count=Math.round((M==='azure'?12:M==='senna'?9:M==='skull'?3:4)*(.34+.66*d)),nodes=Math.round((M==='senna'?8:6)*(.6+.4*d));
if(M==='lyre')for(let n=0;n<Math.round([8,13,20][L]*(.45+.55*d));n++){const z=n*2.399963+q,len=Math.min(.20,W*.94)*j(.72,1.12);leaf(a(root,rad(z,.014,.012)),z,len,len*.25,'lyre');}
for(let b=0;b<count;b++){const z=q+b*2.399963+j(-.2,.2),h=H*j(.66,1)*(.65+.35*d),w=W*j(.22,.70)*(M==='lyre'?.30:M==='skull'?.28:1);let prev=root;for(let k=1;k<=nodes;k++){const t=k/nodes,p=a(root,rad(z,w*t*t,h*t));tube(prev,p,(M==='senna'?.006:.003)*(1-.73*t),.0008,stem,4);if((!dry||ever)&&t<(M==='lyre'?.48:.86)){const len=(M==='azure'?.11:M==='skull'?.09:M==='senna'?.22:.085)*(1-.45*t)*j(.78,1.1);if(M==='senna')compound(p,z+(k%2?1:-1)*1.1,len,.020,Math.round(j(4,8)),false);else for(const side of [-1,1])leaf(p,z+side*1.1+k*T/4,len,len*(M==='azure'?.067:M==='skull'?.43:.25),M==='skull'?'heart':M==='lyre'?'lyre':'oval');}
if(t>=.65&&(bloom||fruit)){if(M==='senna'){for(let f=0;f<2+L;f++){const angle=z+f*2.3,at=a(p,rad(angle,.045,.025));tube(p,at,.0018,.001,stem,3);if(fruit)tube(at,a(at,rad(angle,.026,-.075)),.0045,.0025,[.38,.27,.15],5);else petals(at,angle,.028,[.99,.71,.04]);}}else{for(let f=0;f<(M==='skull'?2:3);f++){const angle=z+f*T/3,at=a(p,rad(angle,.005,.006));if(fruit)ball(at,.003,.004,[.36,.29,.19]);else if(stage!=='young'||k>=nodes-1)lip(at,angle,M==='lyre'?.025:.023,M==='azure'?[.33,.60,.94]:M==='lyre'?[.65,.63,.87]:[.39,.38,.80]);}}}prev=p;}}
}
}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-salvia-lyrata",
  "scientific": "Salvia lyrata",
  "common": "Lyreleaf Sage",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=SALY2",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=saly2",
  "notes": "Lobed basal leaves, winter purple tint, few upper leaves, pale violet tubular flowers. Seed recruitment can create cover under favorable conditions; recommend separate rosette recruitment pilot, illustrative visual fractions 0/.15/.45/.75/1/1, not stolons; mowing suppresses spikes. Simplified leaf panels and reproductive geometry; no visual review or county nativity reassessment.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Early bloom",
    "mature": "Flowering",
    "fall": "Fruit or seed",
    "dry": "Winter foliage"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Development varies rosette numbers, leaves and flowering shoots. Seasonal state independent. Lobed basal leaves, winter purple tint, few upper leaves, pale violet tubular flowers. Seed recruitment can create cover under favorable conditions; recommend separate rosette recruitment pilot, illustrative visual fractions 0/.15/.45/.75/1/1, not stolons; mowing suppresses spikes.",
  "growthProfile": {
    "scientific": "Salvia lyrata",
    "habit": "Low evergreen basal rosette with erect interrupted flower spikes",
    "reference": {
      "height": [
        1,
        2
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 1.5,
      "spread": 1,
      "initialHeight": 0.25,
      "initialSpread": 0.35,
      "heightYears": 1,
      "spreadYears": 2
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=SALY2"
      ],
      [
        "Morphology reference",
        "https://www.wildflower.org/plants/result.php?id_plant=saly2"
      ]
    ],
    "note": "Height from linked authority; zero means unknown lower bound of explicit upper limit. Spread range unknown. Target sizes, installation stock and editable timing estimated, not measured. BONAP verification outstanding; native flags unchanged."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 3816,
      "medium": 2490,
      "low": 1584
    },
    "young": {
      "high": 4968,
      "medium": 3498,
      "low": 2448
    },
    "mature": {
      "high": 5544,
      "medium": 4002,
      "low": 2880
    },
    "fall": {
      "high": 5976,
      "medium": 4218,
      "low": 2880
    },
    "dry": {
      "high": 5976,
      "medium": 4218,
      "low": 2880
    }
  },
  "tests": "Actual repository validator functions in JavaScript: 75 base, 150 developmental cases; validProfile=true; validPublished=true; errors/warnings []; visual/browser review pending."
};
