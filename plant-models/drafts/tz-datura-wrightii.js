// MIT original procedural geometry
const cfg={h:4,w:5};
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const d=Math.max(0,Math.min(1,development)),L=detail==='high'?2:detail==='medium'?1:0,T=2*Math.PI,H=cfg.h*.3048,W=cfg.w*.1524,M='datura',P=[],N=[],C=[];
 let s=seed>>>0;const r=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r(),a=(p,q)=>[p[0]+q[0],p[1]+q[1],p[2]+q[2]],m=(p,k)=>[p[0]*k,p[1]*k,p[2]*k],sub=(p,q)=>a(p,m(q,-1)),cross=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]],u=p=>m(p,1/(Math.hypot(...p)||1)),rad=(q,x,y)=>[Math.cos(q)*x,y,Math.sin(q)*x],tone=(c,k)=>c.map(v=>Math.min(1,Math.max(0,v*k)));
 const dry=stage==='dry',fall=stage==='fall',bloom=stage==='mature'||stage==='young',fruit=fall||dry,green=dry?[.49,.40,.23]:fall?[.47,.49,.31]:[.36,.49,.33],stem=dry?[.43,.32,.18]:[.39,.47,.29];
 function tri(p,q,v,c){const n=u(cross(sub(q,p),sub(v,p)));if(Math.hypot(...n)<.5)return;for(const z of [p,q,v]){P.push(...z);N.push(...n);C.push(...c);}}
 function quad(p,q,v,w,c){tri(p,q,v,c);tri(p,v,w,c);}
 function tube(p,q,w,v,c,k=4){const f=u(sub(q,p)),x=u(cross(f,Math.abs(f[1])>.9?[1,0,0]:[0,1,0])),z=cross(f,x);for(let i=0;i<k;i++){const off=t=>a(m(x,Math.cos(t*T/k)),m(z,Math.sin(t*T/k)));quad(a(p,m(off(i),w)),a(q,m(off(i),v)),a(q,m(off(i+1),v)),a(p,m(off(i+1),w)),c);}}
 function leaf(p,q,len,w,shape='oval',rise=.25){const f=rad(q,1,rise),x=rad(q+T/4,1,0),n=[4,6,8][L],c=tone(green,j(.78,1.18));let prev=[p,p,p];for(let i=1;i<=n;i++){const t=i/n;let k=Math.sin(Math.PI*t)**.75;if(shape==='halberd')k*=t<.42?1.45:.42+.15*Math.sin(t*Math.PI);if(shape==='serrate')k*=i%2?.76:1;if(shape==='blade')k=(1-t)**.6;const z=a(p,a(m(f,len*t),[0,len*(shape==='blade'?.6:.12)*Math.sin(Math.PI*t),0])),edges=[a(z,a(m(x,-w*k),[0,-w*k*.25,0])),z,a(z,a(m(x,w*k),[0,-w*k*.25,0]))];quad(prev[0],edges[0],edges[1],prev[1],c);quad(prev[1],edges[1],edges[2],prev[2],tone(c,.86));prev=edges;}}
 function ball(p,x,y,c){const n=6+2*L;for(let i=0;i<n;i++){const q=a(p,rad(i*T/n,x,0)),v=a(p,rad((i+1)*T/n,x,0));tri(a(p,[0,y,0]),q,v,c);tri(a(p,[0,-y,0]),v,q,tone(c,.83));}}

 function funnel(p,q){const length=.18,axis=u(rad(q,.55,1)),x=rad(q+T/4,1,0),z=u(cross(axis,x)),n=[10,15,25][L],rings=[4,6,8][L];let prev=[];for(let k=0;k<=rings;k++){const t=k/rings,w=.012+.078*t**2.7,center=a(p,m(axis,length*t)),arr=[];for(let i=0;i<n;i++){const ang=i*T/n,lobe=Math.cos(5*ang),edge=k===rings?1+.14*lobe:1;arr.push(a(center,a(m(x,w*edge*Math.cos(ang)),a(m(z,w*edge*Math.sin(ang)),m(axis,k===rings?.014*lobe:0)))));}if(k)for(let i=0;i<n;i++){const c=t<.5?[.83,.86,.72]:[.98,.97,.93];quad(prev[i],arr[i],arr[(i+1)%n],prev[(i+1)%n],c);}prev=arr;}tube(p,a(p,m(axis,.055)),.013,.016,[.40,.53,.27],5);}
 function capsule(p,q){const center=a(p,rad(q,.025,-.022));tube(p,center,.003,.002,stem,4);ball(center,.022,.023,dry?[.52,.37,.22]:[.46,.53,.25]);const n=[10,18,30][L];for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,angle=i*2.399963,vec=rad(angle,Math.sqrt(1-y*y),y);tube(a(center,m(vec,.019)),a(center,m(vec,.035)),.0028,.0002,dry?[.48,.32,.18]:[.44,.48,.22],3);}}
 const count=Math.round(3+6*d),nodes=Math.round(3+4*d);
 for(let b=0;b<count;b++){const q=b*2.399963+j(-.23,.23),root=rad(q,.015,0),h=H*j(.47,.78)*(.55+.45*d),w=W*j(.38,.69)*(.62+.38*d);let prev=root;for(let k=1;k<=nodes;k++){const t=k/nodes,p=rad(q,w*t**1.28,h*t**.8);tube(prev,p,.012*(1-.8*t),.008*(1-.8*t),stem,5);const z=q+k*2.4;if(!dry)leaf(p,z,j(.12,.20)*(1-.25*t),.06,'serrate',.14);
 if(t>.27){const branches=d>.7?2:1;for(let v=0;v<branches;v++){const ang=q+(v?1:-1)*j(.7,1.2),end=a(p,rad(ang,W*j(.12,.23),H*j(.08,.16))),mid=a(p,m(sub(end,p),.5));tube(p,end,.005,.002,stem,4);if(!dry){leaf(mid,ang+1.1,.13,.054,'oval',.2);leaf(end,ang-1.4,.11,.049,'serrate',.13);}if(t>.5&&(bloom||fruit)){if(fruit)capsule(end,ang);else if(stage==='mature'||v===0&&k===nodes)funnel(end,ang);}}}prev=p;}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-datura-wrightii",
  "scientific": "Datura wrightii",
  "common": "Jimsonweed",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=DAWR2",
  "morphology": "https://www.npsot.org/posts/native-plant/datura-wrightii/",
  "notes": "Broad spreading, forked shoots, gray-green ovate blades with shallow lobing, five-pointed white funnel flowers, spiny pendent capsules. Poisonous plant; visual asset only. Reseeding possible, not a mat. Wildflower Center page inaccessible at check; Austin and NPSOT verified. County BONAP not rechecked. Original procedural mesh; visual review pending.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Early flowers",
    "mature": "Flowering",
    "fall": "Capsules",
    "dry": "Spent stems and capsules"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Independent basal shoots, nodes and forks increase with development. Season independent; cold dieback represented by bare stems, not survival prediction.",
  "growthProfile": {
    "scientific": "Datura wrightii",
    "habit": "Spreading branching herbaceous perennial",
    "reference": {
      "height": [
        4,
        5
      ],
      "spread": [
        4,
        5
      ],
      "foliage": null
    },
    "design": {
      "height": 4,
      "spread": 5,
      "initialHeight": 0.5,
      "initialSpread": 0.7,
      "heightYears": 2,
      "spreadYears": 2
    },
    "sources": [
      [
        "City of Austin plant guide",
        "https://www.austintexas.gov/watershed-protection/plant-guide/datura-or-jimson-weed"
      ],
      [
        "Native Plant Society of Texas",
        "https://www.npsot.org/posts/native-plant/datura-wrightii/"
      ]
    ],
    "note": "Austin landscape reference gives 4–5 ft height and spread; variable with site. Chosen stock and timing are illustrative estimates, not field measurements."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 9864,
      "medium": 7632,
      "low": 5400
    },
    "young": {
      "high": 13554,
      "medium": 9342,
      "low": 6210
    },
    "mature": {
      "high": 39384,
      "medium": 21312,
      "low": 11880
    },
    "fall": {
      "high": 24840,
      "medium": 17136,
      "low": 11160
    },
    "dry": {
      "high": 16470,
      "medium": 10998,
      "low": 7254
    }
  },
  "tests": "Actual repository functions: 75 base, 150 development; profile true, published schema true; []. Browser review pending."
};
