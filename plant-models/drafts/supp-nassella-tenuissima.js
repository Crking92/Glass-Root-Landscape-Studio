// MIT original procedural Mexican feathergrass; supplemental visualization only. Y-up meters.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const L=detail==='high'?2:detail==='medium'?1:0,d=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),P=[],N=[],C=[],T=Math.PI*2;
 let state=seed>>>0;const r=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r(),A=(a,b)=>a.map((x,i)=>x+b[i]),S=(a,b)=>a.map((x,i)=>x-b[i]),M=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],rad=(a,k,y=0)=>[Math.cos(a)*k,y,Math.sin(a)*k],tone=(c,k)=>c.map(x=>Math.max(0,Math.min(1,x*k)));
 function tri(a,b,c,col){const n=cross(S(b,a),S(c,a)),m=Math.hypot(...n);if(m<1e-12)return;for(const p of [a,b,c]){P.push(...p);N.push(...M(n,1/m));C.push(...col)}}
 function panel(a,b,w,z,ang,col){const v=rad(ang+Math.PI/2,w),u=rad(ang+Math.PI/2,z),p=S(a,v),q=A(a,v),s=A(b,u),t=S(b,u);tri(p,q,s,col);tri(p,s,t,col);tri(p,s,q,col);tri(p,t,s,col)}
 function strand(at,steps,w,ang,col){let p=at(0);for(let k=1;k<=steps;k++){const t=k/steps,q=at(t);panel(p,q,w*(1-.89*(k-1)/steps),w*(1-.89*t),ang,col);p=q}}
 const dry=stage==='dry',fall=stage==='fall',young=stage==='young',heads=stage!=='leafy',base=dry?[.66,.53,.32]:fall?[.64,.57,.36]:[.34,.49,.21],straw=dry?[.72,.60,.38]:fall?[.80,.70,.45]:young?[.65,.69,.41]:[.87,.78,.54],size=j(.88,1.12);
 const tillers=Math.round(12+([48,96,172][L]-12)*d),leaves=[3,4,5][L],steps=[5,7,10][L];
 for(let i=0;i<tillers;i++){const a=i*2.39996+j(-.35,.35),b=rad(a,j(.005,.065)),h=j(.18,.38)*size,reach=j(.09,.27)*size;
 for(let k=0;k<leaves;k++){const ang=a+j(-.7,.7),H=h*j(.65,1.15),R=reach*j(.75,1.22),col=tone(base,j(.77,1.22)),w=[.0019,.0012,.00075][L]*j(.7,1.25);
 const at=t=>A(b,rad(ang+.16*Math.sin(t*3),R*t**1.6,H*(Math.sin(t*1.95)*.98-.12*t*t)));strand(at,steps,w,ang,col)}
 }
 if(heads){const count=Math.round(5+([29,57,100][L]-5)*d);
 for(let i=0;i<count;i++){const a=i*2.39996+j(-.24,.24),b=rad(a,j(.008,.06)),h=j(.35,.58)*size,R=j(.12,.30)*size,at=t=>A(b,rad(a+.1*Math.sin(t*4),R*t**2,h*(Math.sin(t*1.70)-.06*t*t)));strand(at,steps,[.00115,.00085,.00062][L],a,tone(straw,j(.72,.95)));
 const branches=[3,5,7][L];
 for(let k=0;k<branches;k++){const t=.70+.25*k/Math.max(1,branches-1),root=at(t),ang=a+(k%2?1:-1)*j(.35,1.0),end=A(root,rad(ang,j(.012,.035),j(.015,.043))),col=tone(straw,j(.86,1.16));panel(root,end,.0006,.00035,ang,col);
 const grain=A(end,rad(ang,.004,.003));panel(end,grain,.0012,.0006,ang,col);
 const awn=j(.047,.092)*(young?.72:1),atA=u=>A(grain,rad(ang+.12*u,awn*.75*u,awn*(.60*u-.50*u*u)));strand(atA,L===2?5:3,[.00075,.00050,.00033][L],ang,col);
 if(L===2&&k%2===0){const e=A(end,rad(ang+.38,.014,.013));panel(end,e,.00040,.00025,ang,col);strand(u=>A(e,rad(ang+.38,awn*.63*u,awn*(.48*u-.40*u*u))),4,.00028,ang+.38,col)}
 }
 }}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "supp-nassella-tenuissima",
  "scientific": "Nassella tenuissima",
  "common": "Mexican Feathergrass",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=NATE3",
  "morphology": "https://plants.ces.ncsu.edu/plants/nassella-tenuissima/",
  "notes": "Owner-authorized supplemental reconstruction asset only; excluded from approved regional native recommendations. Known potentially invasive reseeding outside native range; Garden Style San Antonio flags invasive; California Invasive Plant Council lists it. Native range includes far-west Texas, not evidence of Hays nativity. https://www.gardenstylesanantonio.com/plants/mexican-feathergrass/ https://www.cal-ipc.org/plants/profile/stipa-tenuissima-profile/ . Fine arching threadlike leaves, dense basal bunch, delicate panicles with long pale awns and seasonal tan color. Artistic widening of ribbons and simplified spikelets at low LOD. Seed recruitment can be aggressive; no continuous clonal mat or automatic recruitment represented, no colony-fill recommendation. Keep supplemental/invasive-risk labeling explicit; no native ecology claims.",
  "growthArchitecture": true,
  "architectureNote": "Increasing tiller number, independent leaf count and flowering culm count from a single tuft as development advances. No automatic recruitment, stolons or off-footprint expansion. Season independent of size; dry stage tan foliage and retained seedheads illustrative.",
  "growthProfile": {
    "scientific": "Nassella tenuissima",
    "habit": "Fine-textured perennial bunchgrass with arching leaves and slender awned inflorescences",
    "reference": {
      "height": [
        1,
        2
      ],
      "spread": [
        1,
        2
      ],
      "foliage": null
    },
    "design": {
      "height": 2,
      "spread": 1.5,
      "initialHeight": 0.45,
      "initialSpread": 0.35,
      "heightYears": 2,
      "spreadYears": 2
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=NATE3"
      ],
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/nassella-tenuissima/"
      ],
      [
        "Texas Tech Plant Database",
        "https://www.depts.ttu.edu/plantresources/Pages/directories/landscape-info-sheets/herbaceous-info/Nassella_tenuissima.php"
      ]
    ],
    "note": "NC State height and width 1–2 ft; TTU reports 1–3 ft height. Chosen 2 x 1.5 ft design and installation stock/two-year timing are illustrative. BONAP county map https://bonap.net/TDC/Image/Map?locationType=County&mapType=Normal&taxonId=18615&taxonType=Species identified; individual county colors not verified, owner excludes species regardless."
  },
  "stageLabels": {
    "leafy": "Green fine foliage",
    "young": "Emerging panicles",
    "mature": "Pale feathery awns",
    "fall": "Golden foliage",
    "dry": "Dry straw-colored tuft"
  },
  "framing": "bounds",
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 34400,
      "medium": 10752,
      "low": 2880
    },
    "young": {
      "high": 66000,
      "medium": 18048,
      "low": 5200
    },
    "mature": {
      "high": 66000,
      "medium": 18048,
      "low": 5200
    },
    "fall": {
      "high": 66000,
      "medium": 18048,
      "low": 5200
    },
    "dry": {
      "high": 66000,
      "medium": 18048,
      "low": 5200
    }
  },
  "tests": "75 base + 150 developmental cases passed with repository validator functions in connector evaluator; visual review pending."
};
