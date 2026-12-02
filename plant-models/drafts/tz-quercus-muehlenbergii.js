// MIT original procedural chinquapin oak, Y-up meters.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const L=detail==='high'?2:detail==='medium'?1:0,d=Math.max(0,Math.min(1,development)),P=[],N=[],C=[],tau=2*Math.PI;
 let state=seed>>>0;const r=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r();
 const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rad=(a,x,y)=>[Math.cos(a)*x,y,Math.sin(a)*x],tone=(c,v)=>c.map(x=>Math.min(1,Math.max(0,x*v)));
 function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(Math.hypot(...n)<.5)return;for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col);}}
 function tube(a,b,w,v,col,k=5){const f=unit(sub(b,a)),u=unit(cross(f,Math.abs(f[1])>.9?[1,0,0]:[0,1,0])),z=cross(f,u);for(let i=0;i<k;i++){const o=t=>add(mul(u,Math.cos(t*tau/k)),mul(z,Math.sin(t*tau/k))),A=add(a,mul(o(i),w)),B=add(a,mul(o(i+1),w)),D=add(b,mul(o(i),v)),E=add(b,mul(o(i+1),v)),c=tone(col,.86+.22*(i%3)/2);tri(A,D,B,c);tri(B,D,E,c);}}
 const dry=stage==='dry',fall=stage==='fall',young=stage==='young',wood=[.46,.44,.39],twig=[.34,.31,.27];
 function leaf(a,az){const len=j(.075,.14)*[5.6,3.5,2.2][L],w=len*j(.18,.24),v=unit(rad(az,1,j(-.65,.7))),u=unit(cross(v,[0,1,0])),col=fall?(r()<.45?[.72,.53,.16]:[.54,.34,.13]):young?[.39,.55,.23]:[.23,.40,.17],c=tone(col,j(.78,1.25)),steps=[2,4,8][L];let prev=a,old=[a,a];
 for(let k=1;k<=steps;k++){const t=k/steps,m=add(a,mul(v,len*t)),width=w*Math.sin(Math.PI*t)**.65*(k%2?.76:1),edges=[add(m,mul(u,width)),add(m,mul(u,-width))];for(let z=0;z<2;z++){tri(prev,old[z],edges[z],tone(c,z?.91:1));tri(prev,edges[z],m,c);}old=edges;prev=m;}}
 function spray(p,az,size){const n=Math.round([10,15,22][L]*(.62+.38*d));for(let k=0;k<n;k++){const q=az+k*2.399963+j(-.15,.15),s=Math.sqrt(r()),base=add(p,rad(q,size*s,j(-.42,.48)*size));if(!dry&&(!fall||r()<.8))leaf(base,q+j(-.5,.5));if(L===2&&k%7===0&&!dry)tube(p,base,.006,.002,twig,3);}
 if(!dry&&(young||fall)&&r()<.48*d){const q=az+j(-1,1),a=add(p,rad(q,.06,.02));if(young){let prev=a;for(let k=1;k<=5;k++){const b=add(a,rad(q,k*.009,-k*.018));tube(prev,b,.004,.002,[.65,.63,.29],3);prev=b;}}else{tube(a,add(a,[0,-.025,0]),.012,.009,[.42,.29,.13],5);tube(a,add(a,[0,-.009,0]),.014,.013,[.48,.43,.29],5);}}}
 const H=5.8+2.2*d,W=1.75+2.75*d,trunk=.11+.22*d,spine=t=>[.13*Math.sin(t*4)*t,H*t,.12*Math.sin(t*5)*t];
 for(let k=0;k<12;k++){const t=k/12,u=(k+1)/12;tube(spine(t),spine(u),trunk*(1-.96*t),trunk*(1-.96*u),wood,[6,8,10][L]);}
 for(let k=0;k<5;k++){const a=k*tau/5;tube(rad(a,trunk*1.7,.01),spine(.045),trunk*.24,trunk*.58,wood,5);}
 const limbs=Math.round(4+6*d);
 for(let i=0;i<limbs;i++){const a=i*2.399963+j(-.2,.2),t=.30+.57*i/Math.max(1,limbs-1),base=spine(t),envelope=Math.sin(Math.PI*(.12+.83*i/limbs))**.7,reach=W*envelope*j(.81,1.08),rise=H*j(.12,.23)*(1-.5*i/limbs),mid=add(base,rad(a,reach*.48,rise*.52)),end=add(base,rad(a,reach,rise)),thick=trunk*j(.30,.52)*(1-.56*t);
 tube(base,mid,thick,thick*.61,wood);tube(mid,end,thick*.61,.014,wood);
 const second=Math.round(2+3*d);for(let k=0;k<second;k++){const t2=.29+.68*k/Math.max(1,second-1),p=t2<.5?add(base,mul(sub(mid,base),t2*2)):add(mid,mul(sub(end,mid),(t2-.5)*2)),q=a+(k%2?-.9:.9)+j(-.25,.25),len=reach*j(.27,.40)*(1-.3*t2),tip=add(p,rad(q,len,H*j(.075,.145))),joint=add(p,mul(sub(tip,p),.55));tube(p,joint,thick*.28,thick*.16,wood,5);tube(joint,tip,thick*.16,.006,twig,4);
 const tips=Math.round(1+2*d);for(let z=0;z<tips;z++){const root=add(p,mul(sub(tip,p),.43+.55*z/Math.max(1,tips-1))),q2=q+(z%2?1:-1)+j(-.4,.4),e=add(root,rad(q2,len*j(.30,.53),H*j(.025,.07)));tube(root,e,.012,.003,twig,3);spray(e,q2,W*j(.12,.20));}spray(tip,q,W*.15);}
 spray(end,a,W*.18);}
 for(let i=0;i<Math.round(3+5*d);i++){const a=i*2.399963,b=spine(.83),p=add(b,rad(a,W*j(.12,.32),H*j(.09,.18)));tube(b,p,.03,.005,wood);spray(p,a,W*.18);}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata = {
  "id": "tz-quercus-muehlenbergii",
  "scientific": "Quercus muehlenbergii",
  "common": "Chinquapin Oak",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=QUMU",
  "morphology": "https://texastreeid.tfs.tamu.edu/content/TreeDetails/?id=101",
  "notes": "Rounded irregular deciduous crown, juvenile central leader, ascending scaffold limbs, gray bark and simplified coarse-toothed elliptical foliage. All LODs enlarge leaf geometry for coverage; not an identification model. Catkins/acorns simplified. Bark flakes not modeled individually.",
  "stageLabels": {
    "leafy": "Green canopy",
    "young": "Spring foliage and catkins",
    "mature": "Summer canopy",
    "fall": "Autumn foliage and acorns",
    "dry": "Dormant branching"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Trunk taper, scaffold limb counts, secondary branching and foliage sites change independently with development; season independent.",
  "growthProfile": {
    "scientific": "Quercus muehlenbergii",
    "habit": "Medium to large deciduous oak with rounded spreading crown and strong scaffold limbs",
    "reference": {
      "height": [
        40,
        50
      ],
      "spread": [
        40,
        50
      ],
      "foliage": null
    },
    "design": {
      "height": 50,
      "spread": 45,
      "initialHeight": 10,
      "initialSpread": 5,
      "heightYears": 35,
      "spreadYears": 40
    },
    "sources": [
      [
        "Texas Tech Woody Plant Finder",
        "https://www.depts.ttu.edu/plantresources/Pages/directories/landscape-info-sheets/woody-info/Quercus_muehlenbergii.php"
      ],
      [
        "Texas A&M Forest Service",
        "https://texastreeid.tfs.tamu.edu/content/TreeDetails/?id=101"
      ],
      [
        "Austin Watershed Protection",
        "https://www.austintexas.gov/watershed-protection/plant-guide/oak-chinquapin"
      ],
      [
        "USDA Forest Service FEIS",
        "https://research.fs.usda.gov/feis/species-reviews/quemue"
      ]
    ],
    "note": "TTU landscape size 40–50 ft tall and wide; Austin 50–70+ ft height and 30–40 ft spread. Existing 50 x 45 ft design retained. Installation dimensions and 35/40-year target timing editable estimates, not measured local rates."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 151482,
      "medium": 48102,
      "low": 15354
    },
    "young": {
      "high": 154452,
      "medium": 51102,
      "low": 18534
    },
    "mature": {
      "high": 151482,
      "medium": 48102,
      "low": 15354
    },
    "fall": {
      "high": 124642,
      "medium": 41234,
      "low": 15084
    },
    "dry": {
      "high": 2370,
      "medium": 2322,
      "low": 2274
    }
  },
  "tests": "75 base and 150 developmental validation cases passed using actual repository validator functions; shared profile valid; visual review pending."
};
