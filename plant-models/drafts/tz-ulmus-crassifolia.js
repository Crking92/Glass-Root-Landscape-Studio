// MIT original procedural cedar elm; Y-up meters.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const L=detail==='high'?2:detail==='medium'?1:0,d=Math.max(0,Math.min(1,development)),P=[],N=[],C=[],tau=Math.PI*2;
 let state=seed>>>0;const r=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r();
 const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rad=(a,x,y)=>[Math.cos(a)*x,y,Math.sin(a)*x],tone=(c,v)=>c.map(x=>Math.max(0,Math.min(1,x*v)));
 function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(Math.hypot(...n)<.5)return;for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col);}}
 function tube(a,b,w,v,col,k=5){const f=unit(sub(b,a)),u=unit(cross(f,Math.abs(f[1])>.9?[1,0,0]:[0,1,0])),z=cross(f,u);for(let i=0;i<k;i++){const o=t=>add(mul(u,Math.cos(t*tau/k)),mul(z,Math.sin(t*tau/k))),A=add(a,mul(o(i),w)),B=add(a,mul(o(i+1),w)),D=add(b,mul(o(i),v)),E=add(b,mul(o(i+1),v)),c=tone(col,.85+.25*(i%3)/2);tri(A,D,B,c);tri(B,D,E,c);}}
 const dry=stage==='dry',fall=stage==='fall',young=stage==='young',wood=[.43,.39,.34],twig=[.36,.29,.24];
 function leaf(a,az){const len=j(.035,.060)*[8.5,6.0,4.0][L],w=len*j(.28,.38),v=unit(rad(az,1,j(-.55,.5))),u=unit(cross(v,[0,1,0])),c=tone(fall?(r()<.8?[.78,.64,.13]:[.65,.43,.16]):young?[.38,.53,.23]:[.22,.40,.19],j(.78,1.22)),steps=[2,4,8][L];let prev=a,old=[a,a];
 for(let k=1;k<=steps;k++){const t=k/steps,m=add(a,mul(v,len*t)),width=w*Math.sin(Math.PI*t)**.62*(k%2?.90:1),e=[add(m,mul(u,width)),add(m,mul(u,-width*(1-.10*(1-t))))];for(let z=0;z<2;z++){tri(prev,old[z],e[z],tone(c,z?.88:1));tri(prev,e[z],m,c);}old=e;prev=m;}}
 function fruit(p,q){const v=rad(q,.02,-.017),a=add(p,v),b=add(a,rad(q+Math.PI/2,.008,0)),c=add(a,rad(q-Math.PI/2,.008,0)),tip=add(a,mul(v,.65)),col=[.60,.47,.26];tube(p,a,.0009,.0004,twig,3);tri(p,b,a,col);tri(b,tip,a,col);tri(a,tip,c,col);tri(p,a,c,col);}
 function spray(a,b,az){const n=Math.round([8,12,20][L]*(.65+.35*d));for(let k=0;k<n;k++){const t=(k+.5)/n,q=az+(k%2?1:-1)*j(.65,1.3),root=add(a,mul(sub(b,a),t)),p=add(root,rad(q,j(.02,.22),j(-.14,.17)));if(!dry&&(!fall||r()<.82))leaf(p,q);if(fall&&r()<.12*d)fruit(root,q);if(L===2&&k%5===0)tube(root,p,.003,.001,twig,3);}}
 const H=5.7+2.8*d,W=1.05+1.95*d,R=.09+.19*d,spine=t=>[.09*Math.sin(t*5)*t,H*t,.08*Math.sin(t*4)*t];
 for(let k=0;k<12;k++){const t=k/12,u=(k+1)/12;tube(spine(t),spine(u),R*(1-.96*t),R*(1-.96*u),wood,[6,8,10][L]);}
 for(let k=0;k<5;k++){const a=k*tau/5;tube(rad(a,R*1.6,.01),spine(.045),R*.25,R*.5,wood,5);}
 const limbs=Math.round(4+7*d);
 for(let i=0;i<limbs;i++){const az=i*2.399963+j(-.24,.24),t=.30+.61*i/Math.max(1,limbs-1),base=spine(t),envelope=Math.sin(Math.PI*(.12+.83*i/limbs))**.65,reach=W*envelope*j(.78,1.1),rise=H*j(.11,.20)*(1-.45*i/limbs),mid=add(base,rad(az,reach*.43,rise*.68)),end=add(base,rad(az,reach,rise)),thick=R*j(.24,.42)*(1-.60*t);tube(base,mid,thick,thick*.56,wood);tube(mid,end,thick*.56,.010,wood);
 const second=Math.round(2+3*d);for(let k=0;k<second;k++){const t2=.24+.73*k/Math.max(1,second-1),p=t2<.5?add(base,mul(sub(mid,base),t2*2)):add(mid,mul(sub(end,mid),(t2-.5)*2)),q=az+(k%2?.85:-.85)+j(-.22,.22),len=reach*j(.28,.47),tip=add(p,rad(q,len,H*j(.055,.11))),joint=add(p,mul(sub(tip,p),.55));tube(p,joint,thick*.24,thick*.14,wood,4);tube(joint,tip,thick*.14,.004,twig,4);
 const tips=Math.round(1+2*d);for(let z=0;z<tips;z++){const root=add(p,mul(sub(tip,p),.40+.54*z/Math.max(1,tips-1))),q2=q+(z%2?1:-1)+j(-.3,.3),elbow=add(root,rad(q2,len*.27,.14)),e=add(elbow,rad(q2,len*j(.35,.58),j(-.24,-.06)));tube(root,elbow,.009,.004,twig,3);tube(elbow,e,.004,.0015,twig,3);spray(elbow,e,q2);}spray(joint,tip,q);}
 spray(mid,end,az);}
 for(let i=0;i<Math.round(3+4*d);i++){const a=i*2.399963,b=spine(.85),p=add(b,rad(a,W*j(.12,.32),H*j(.07,.14)));tube(b,p,.018,.003,twig);spray(b,p,a);}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata = {
  "id": "tz-ulmus-crassifolia",
  "scientific": "Ulmus crassifolia",
  "common": "Cedar Elm",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ULCR",
  "morphology": "https://texastreeid.tfs.tamu.edu/content/treedetails/?id=127",
  "notes": "Tall central leader, ascending scaffold limbs and fine drooping terminal twigs, gray-brown bark, alternate small blunt elliptic finely toothed leaves, yellow autumn foliage and fall samaras. Leaf geometry deliberately enlarged at all LODs for canopy representation; low LOD simplifies teeth; flowers and occasional corky twig wings not separately modeled. Seasonal appearance illustrative.",
  "stageLabels": {
    "leafy": "Green canopy",
    "young": "Spring leaf emergence",
    "mature": "Full summer canopy",
    "fall": "Yellow foliage and samaras",
    "dry": "Dormant branching"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Trunk taper, scaffold counts, secondary branches, fine twig sites and foliage counts change with development. Seasonal appearance independent.",
  "growthProfile": {
    "scientific": "Ulmus crassifolia",
    "habit": "Upright deciduous tree with narrow to rounded crown and drooping fine twigs",
    "reference": {
      "height": [
        50,
        75
      ],
      "spread": [
        25,
        35
      ],
      "foliage": null
    },
    "design": {
      "height": 40,
      "spread": 25,
      "initialHeight": 10,
      "initialSpread": 5,
      "heightYears": 25,
      "spreadYears": 30
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=ULCR"
      ],
      [
        "Texas A&M Forest Service",
        "https://texastreeid.tfs.tamu.edu/content/treedetails/?id=127"
      ],
      [
        "Austin Watershed Protection",
        "https://www.austintexas.gov/watershed-protection/plant-guide/elm-cedar"
      ],
      [
        "USDA Forest Service Silvics",
        "https://www.srs.fs.usda.gov/pubs/misc/ag_654/volume_2/ulmus/crassifolia.htm"
      ]
    ],
    "note": "Austin landscape ranges 50–75 ft height and 25–35 ft spread. USDA reports mature heights from 20 ft on Edwards Plateau to about 98 ft elsewhere. Existing editable 40 x 25 ft palette target intentionally conservative, not a maximum. Installation sizes and 25/30-year growth times are estimates."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 151952,
      "medium": 43376,
      "low": 14768
    },
    "young": {
      "high": 151952,
      "medium": 43376,
      "low": 14768
    },
    "mature": {
      "high": 151952,
      "medium": 43376,
      "low": 14768
    },
    "fall": {
      "high": 131702,
      "medium": 39528,
      "low": 14992
    },
    "dry": {
      "high": 9152,
      "medium": 3392,
      "low": 3344
    }
  },
  "tests": "75 base and 150 development cases passed using actual repository validator functions; shared profile valid; visual review pending."
};
