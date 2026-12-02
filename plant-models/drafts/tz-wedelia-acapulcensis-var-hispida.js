// MIT original procedural model — no imported geometry or textures.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const L=detail==='high'?2:detail==='medium'?1:0,d=Math.max(0,Math.min(1,development)),P=[],N=[],C=[],tau=2*Math.PI;
 let state=seed>>>0;const r=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r();
 const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rad=(a,x,y)=>[Math.cos(a)*x,y,Math.sin(a)*x],tone=(c,v)=>c.map(x=>Math.max(0,Math.min(1,x*v)));
 function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(Math.hypot(...n)<.5)return;for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col);}}
 function tube(a,b,w,v,col,k=4){const f=unit(sub(b,a)),u=unit(cross(f,Math.abs(f[1])>.9?[1,0,0]:[0,1,0])),z=cross(f,u);for(let i=0;i<k;i++){const off=t=>add(mul(u,Math.cos(t*tau/k)),mul(z,Math.sin(t*tau/k))),A=add(a,mul(off(i),w)),B=add(a,mul(off(i+1),w)),D=add(b,mul(off(i),v)),E=add(b,mul(off(i+1),v));tri(A,D,B,col);tri(B,D,E,col);}}
 const dry=stage==='dry',fall=stage==='fall',young=stage==='young',flowering=stage==='mature'||fall||young,green=dry?[.30,.33,.23]:fall?[.36,.43,.25]:[.29,.43,.25],wood=[.37,.28,.18],shoot=dry?wood:[.34,.41,.22];
 function leaf(base,angle){
  const len=j(.036,.062)*(L===0?1.24:1),wide=len*j(.24,.39)*(L===0?1.17:1),v=rad(angle,1,j(.08,.5)),u=rad(angle+Math.PI/2,1,0),steps=[3,4,6][L],col=tone(green,j(.8,1.22));
  let old=base,edges=[base,base];for(let k=1;k<=steps;k++){const t=k/steps,m=add(base,mul(v,len*t)),w=wide*Math.sin(Math.PI*t)**.72*(k%2?.89:1),q=[add(add(m,mul(u,w)),[0,-w*.18,0]),add(add(m,mul(u,-w)),[0,-w*.18,0])];for(let h=0;h<2;h++){tri(old,edges[h],q[h],col);tri(old,q[h],m,tone(col,h?.91:1));}old=m;edges=q;}
  if(L===2)tube(base,add(base,mul(v,len*.87)),.0006,.00018,tone(col,1.25),3);
 }
 function head(a,angle,fruit=false){
  const top=add(a,rad(angle,j(.009,.025),j(.09,.14))),center=add(top,[0,.002,0]);tube(a,top,.0017,.0009,shoot,4);
  for(let k=0;k<10;k++){const q=k*tau/10,t=(k+1)*tau/10,A=add(top,rad(q,.0048,0)),B=add(top,rad(t,.0048,0));tri(A,B,center,fruit?[.46,.33,.18]:[.91,.53,.025]);tri(A,top,B,green);}
  if(fruit)return;
  const rays=10+Math.floor(r()*3);for(let k=0;k<rays;k++){const q=k*tau/rays+angle,base=add(center,rad(q,.0043,0)),m=add(center,rad(q,.0085,.001)),tip=add(center,rad(q,.012,j(-.001,.002))),u=rad(q+Math.PI/2,.0021,0),col=tone([.99,.68,.025],j(.85,1.08));tri(base,add(m,u),tip,col);tri(base,tip,sub(m,u),col);}
 }
 const count=Math.round([12,25,43][L]*(.30+.70*d)),nodes=Math.round(4+3*d);
 for(let i=0;i<count;i++){
  const angle=i*2.399963+j(-.25,.25),spread=j(.20,.34)*(.6+.4*d),height=j(.31,.49)*(.7+.3*d),root=rad(angle,j(.01,.045),.004);let last=root;
  for(let k=1;k<=nodes;k++){const t=k/nodes,a=angle+j(-.13,.13),p=rad(a,spread*t,.015+height*Math.sin(t*1.38));tube(last,p,.003*(1-.72*t),.0025*(1-.72*t),k<3?wood:shoot,4);
   if(!dry||r()<.30){leaf(p,angle+(k%2?Math.PI/2:0));leaf(p,angle+(k%2?-Math.PI/2:Math.PI));}
   if(d>.20&&k>=2&&k<nodes&&r()<.25+.46*d){const q=a+(i%2?-.9:.9),tip=add(p,rad(q,j(.045,.105),j(.025,.09)));tube(p,tip,.0018,.0006,shoot,3);if(!dry||r()<.30){leaf(tip,q+1.1);leaf(tip,q-1.1);}if(flowering&&r()<(young?.08:fall?.24:.38))head(tip,q,fall&&r()<.55);}
   if(k===nodes&&(flowering&&r()<(young?.25:fall?.62:.92)||dry&&r()<.25))head(p,a,dry||fall&&r()<.55);
   last=p;
  }
 }
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata = {
  "id": "tz-wedelia-acapulcensis-var-hispida",
  "scientific": "Wedelia acapulcensis var. hispida",
  "common": "Zexmenia",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=WEACH",
  "morphology": "https://w3.biosci.utexas.edu/prc/K12/pages/Wedelia%20acapulcensis%20hispida.html",
  "notes": "Spreading many-stemmed subshrub with woody bases, opposite paired narrow-to-ovate slightly toothed leaves, solitary elevated yellow-orange radiate heads. Leaf roughness and rooting stems simplified; dry stage partial foliage and seed-head retention are illustrative. Low LOD uses enlarged leaf geometry for canopy coverage, not exact leaf size.",
  "stageLabels": {
    "leafy": "Leafy mound",
    "young": "Early flowering",
    "mature": "Full flowering",
    "fall": "Flowers and dry heads",
    "dry": "Partial dormant foliage"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Basal shoot counts, node counts and secondary branching increase with development; season is independent. Calendar timing and density are design estimates.",
  "growthProfile": {
    "scientific": "Wedelia acapulcensis var. hispida",
    "habit": "Spreading woody-based perennial subshrub",
    "reference": {
      "height": [
        1.5,
        2.5
      ],
      "spread": [
        2,
        3
      ],
      "foliage": null
    },
    "design": {
      "height": 2,
      "spread": 2.5,
      "initialHeight": 0.5,
      "initialSpread": 0.75,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Native Plant Society of Texas",
        "https://www.npsot.org/posts/native-plant/wedelia-acapulcensis-var-hispida/"
      ],
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=WEACH"
      ],
      [
        "University of Texas vascular plants of Williamson County",
        "https://w3.biosci.utexas.edu/prc/K12/pages/Wedelia%20acapulcensis%20hispida.html"
      ]
    ],
    "note": "Reference size range from NPSOT; Wildflower Center reports broader height variation. Design target, stock dimensions and maturation times are editable estimates, not observed growth rates."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 28254,
      "medium": 9292,
      "low": 3366
    },
    "young": {
      "high": 30458,
      "medium": 10098,
      "low": 3800
    },
    "mature": {
      "high": 33422,
      "medium": 12230,
      "low": 4662
    },
    "fall": {
      "high": 30600,
      "medium": 10556,
      "low": 3834
    },
    "dry": {
      "high": 11944,
      "medium": 4356,
      "low": 1672
    }
  },
  "tests": "75 base and 150 development cases passed using repository validator functions in a standalone JS environment; visual review pending."
};
