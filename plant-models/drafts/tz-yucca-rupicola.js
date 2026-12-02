// MIT original procedural geometry; source-linked traits, illustrative growth.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const L=detail==='high'?2:detail==='medium'?1:0,d=Math.max(0,Math.min(1,development)),P=[],N=[],C=[],tau=2*Math.PI;
 let state=seed>>>0;const r=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r();
 const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rad=(a,x,y)=>[Math.cos(a)*x,y,Math.sin(a)*x],tone=(c,v)=>c.map(x=>Math.max(0,Math.min(1,x*v)));
 function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(Math.hypot(...n)<.5)return;for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col);}}
 function quad(a,b,c,e,col){tri(a,b,c,col);tri(a,c,e,col);}
 function tube(a,b,w,v,col,k=4){const f=unit(sub(b,a)),u=unit(cross(f,Math.abs(f[1])>.9?[1,0,0]:[0,1,0])),z=cross(f,u);for(let i=0;i<k;i++){const off=t=>add(mul(u,Math.cos(t*tau/k)),mul(z,Math.sin(t*tau/k))),A=add(a,mul(off(i),w)),B=add(a,mul(off(i+1),w)),D=add(b,mul(off(i),v)),E=add(b,mul(off(i+1),v));quad(A,D,E,B,col);}}
 const dry=stage==='dry',fruit=stage==='fall'||dry,flower=stage==='mature'||stage==='young',green=dry?[.34,.43,.30]:[.31,.46,.32],margin=[.45,.25,.13],stalk=[.39,.45,.25];
 function leaf(root,a,outer,size){
  const length=j(.36,.56)*size,w=j(.012,.019)*(L===0?1.12:1),reach=length*(.28+.60*outer),rise=length*(.94-.46*outer),twist=outer*j(1.5,3.5),steps=[7,12,20][L],color=tone(green,j(.78,1.18));let prev=null;
  for(let k=0;k<=steps;k++){const t=k/steps,center=add(root,rad(a,reach*t**1.1,rise*Math.sin(t*1.8))),side=rad(a+Math.PI/2,1,0),up=unit(cross(rad(a,reach,rise*.6),side)),theta=twist*t*t,axis=add(mul(side,Math.cos(theta)),mul(up,Math.sin(theta))),curve=add(mul(up,Math.cos(theta)),mul(side,-Math.sin(theta))),width=w*Math.sin(Math.PI*t)**.68;
   const edge=sign=>add(add(center,mul(axis,sign*width)),mul(curve,width*.37)),left=edge(-1),right=edge(1),innerLeft=add(left,mul(axis,width*.13)),innerRight=add(right,mul(axis,-width*.13)),now=[left,innerLeft,center,innerRight,right];
   if(prev)for(let h=0;h<4;h++)quad(prev[h],now[h],now[h+1],prev[h+1],h===0||h===3?margin:tone(color,h===1?1:.9));
   prev=now;
  }
 }
 function bell(root,a){
  const tip=add(root,[0,-.054,0]),col=[.92,.94,.81];
  for(let i=0;i<6;i++){const q=i*tau/6+a,side=rad(q+Math.PI/2,.010,0),mid=add(root,rad(q,.020,-.026)),end=add(tip,rad(q,.014,0));quad(root,add(mid,side),end,sub(mid,side),tone(col,j(.91,1.02)));}
 }
 function capsule(root,a){const tip=add(root,[0,.047,0]);tube(root,tip,.009,.006,[.45,.34,.20],6);}
 const heads=1+Math.floor(d*3.99),leaves=Math.round([15,25,40][L]*(.45+.55*d));
 for(let i=0;i<heads;i++){const a=i*2.399963+j(-.3,.3),offset=i?rad(a,(.09+.07*i)*(.65+.35*d),0):[0,0,0],size=(i?j(.70,.91):1)*(.72+.28*d);
  for(let k=0;k<leaves;k++){const u=(k+.5)/leaves;leaf(offset,k*2.399963+j(-.12,.12),u,size);}
  if((flower||fruit)&&(i===0||d>.65&&i===2)){const h=(stage==='young'?.85:1.55)*(.72+.28*d),top=add(offset,[.026,h,0]);tube(offset,top,.009,.004,stalk,6);const branches=Math.round([7,11,17][L]*(.6+.4*d));for(let k=0;k<branches;k++){const u=k/Math.max(1,branches-1),a=k*2.399963,base=add(offset,[.026*u,h*(.62+.36*u),0]),tip=add(base,rad(a,.16*(1-.55*u),.075));tube(base,tip,.0035,.0018,stalk,4);for(let f=0;f<[2,3,4][L];f++){const q=add(tip,rad(a+f*2,.022,f*.023));tube(tip,q,.0018,.0012,stalk,3);if(fruit)capsule(q,a);else bell(q,a);}}}
 }
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata = {
  "id": "tz-yucca-rupicola",
  "scientific": "Yucca rupicola",
  "common": "Twistleaf Yucca",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=YURU",
  "morphology": "https://efloras.org/florataxon.aspx?flora_id=1&taxon_id=242102074",
  "notes": "Original flexible twisted concave strap leaves, dark reddish margins, ground-level rosettes and open clump formation. Branched tall flowering stalk with hanging six-part pale bells; upright dry capsules. Fine margin teeth and hairs omitted. Stage and clump sizes illustrative; evergreen foliage retained in dry stage.",
  "stageLabels": {
    "leafy": "Evergreen rosettes",
    "young": "Emerging bloom stalk",
    "mature": "Flowering clump",
    "fall": "Fruit capsules",
    "dry": "Evergreen with spent stalk"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Development changes offset rosette number, leaf count, leaf size, and flowering branch count; seasonal stage remains independent.",
  "growthProfile": {
    "scientific": "Yucca rupicola",
    "habit": "Evergreen stemless rosettes forming open clumps",
    "reference": {
      "height": null,
      "spread": [
        2,
        2
      ],
      "foliage": [
        0,
        2
      ]
    },
    "design": {
      "height": 2,
      "spread": 2.5,
      "initialHeight": 0.75,
      "initialSpread": 1,
      "heightYears": 3,
      "spreadYears": 5
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=YURU"
      ],
      [
        "Native Plant Society of Texas",
        "https://www.npsot.org/posts/native-plant/yucca-rupicola-2/"
      ],
      [
        "Flora of North America",
        "https://efloras.org/florataxon.aspx?flora_id=1&taxon_id=242102074"
      ]
    ],
    "note": "Foliage reaches under 2 ft in Wildflower Center account, NPSOT gives 2 ft spread and foliage height. Zero is unknown lower bound for the explicit upper limit. Flower stalks can exceed 5 ft; not used as the evergreen foliage target. Current normalization to one saved height may compress flowering stalks in Studio; separate stalk scale needs runtime review. Design spread, initial stock and times are estimates."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 24960,
      "medium": 9200,
      "low": 3120
    },
    "young": {
      "high": 27704,
      "medium": 10588,
      "low": 3760
    },
    "mature": {
      "high": 27704,
      "medium": 10588,
      "low": 3760
    },
    "fall": {
      "high": 27704,
      "medium": 10588,
      "low": 3760
    },
    "dry": {
      "high": 27704,
      "medium": 10588,
      "low": 3760
    }
  },
  "tests": "75 base and 150 developmental cases passed with repository validator functions in isolated JavaScript; visual review pending."
};
