// MIT original procedural geometry. Y-up meters; single subterranean crown.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const L=detail==='high'?2:detail==='medium'?1:0,d=Math.max(0,Math.min(1,development)),P=[],N=[],C=[],tau=2*Math.PI;
 let state=seed>>>0;const r=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r();
 const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rad=(a,x,y)=>[Math.cos(a)*x,y,Math.sin(a)*x],tone=(c,v)=>c.map(x=>Math.max(0,Math.min(1,x*v)));
 function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(Math.hypot(...n)<.5)return;for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col);}}
 function face(a,b,c,col){tri(a,b,c,col);tri(c,b,a,tone(col,.9));}
 function tube(a,b,w,v,col,k=5){const f=unit(sub(b,a)),u=unit(cross(f,Math.abs(f[1])>.9?[1,0,0]:[0,1,0])),z=cross(f,u);for(let i=0;i<k;i++){const o=t=>add(mul(u,Math.cos(t*tau/k)),mul(z,Math.sin(t*tau/k))),A=add(a,mul(o(i),w)),B=add(a,mul(o(i+1),w)),D=add(b,mul(o(i),v)),E=add(b,mul(o(i+1),v));tri(A,D,B,col);tri(B,D,E,col);}}
 function bead(p,s,col){const t=add(p,[0,s,0]),b=add(p,[0,-s,0]);for(let k=0;k<4;k++){const A=add(p,rad(k*tau/4,s,0)),B=add(p,rad((k+1)*tau/4,s,0));tri(t,A,B,col);tri(b,B,A,tone(col,.84));}}
 const dry=stage==='dry',fall=stage==='fall',green=[.24,.43,.32],stem=[.35,.45,.25],old=[.48,.40,.23];
 const fronds=Math.round(3+7*d),segments=Math.round([17,28,40][L]*(.42+.58*d));
 for(let i=0;i<fronds;i++){
 const a=i*2.399963+j(-.22,.22),outer=i/fronds,reach=j(.28,.48)*(.65+.35*d)*(1+.48*outer),height=j(.28,.47)*(.65+.35*d)*(1-.32*outer),base=rad(a,.025,.02),mid=rad(a,reach*.48,height*.65),hub=rad(a,reach,height),col=tone(dry&&i>=fronds-2?old:green,j(.83,1.18));
 tube(base,mid,.012,.008,stem);tube(mid,hub,.008,.005,stem);
 // Fan plane: outward/upward bisector with transverse axis. Common web joins inner 55% of rays.
 const forward=unit(rad(a,.68,.73)),side=rad(a+Math.PI/2,1,0),normal=unit(cross(side,forward)),len=j(.35,.52)*(.62+.38*d),half=1.34;
 const point=(q,t,crease=0)=>{const l=len*(.76+.24*Math.cos(q))*t;return add(add(hub,mul(add(mul(forward,Math.cos(q)),mul(side,Math.sin(q))),l)),mul(normal,crease-.055*t*t*t));};
 for(let k=0;k<segments;k++){
 const q0=-half+2*half*k/segments,q1=-half+2*half*(k+1)/segments,qm=(q0+q1)/2,root=point(qm,.06),A=point(q0,.56),B=point(q1,.56),ridge=point(qm,.56,.011),tip=point(qm,j(.91,1.04)),left=point(qm-(q1-q0)*.43,.83),right=point(qm+(q1-q0)*.43,.83),rib=point(qm,.82,.009);
 face(hub,A,ridge,col);face(hub,ridge,B,tone(col,.86));
 face(A,left,rib,col);face(A,rib,ridge,col);face(ridge,rib,right,tone(col,.86));face(ridge,right,B,tone(col,.86));
 // Split terminal lobes give the characteristic notched segment ends.
 const fork=add(tip,mul(forward,-.018)),t1=add(tip,mul(side,-.004)),t2=add(tip,mul(side,.004));face(left,t1,fork,col);face(left,fork,rib,col);face(rib,fork,right,tone(col,.86));face(fork,t2,right,tone(col,.86));
 }
 }
 if(stage!=='leafy'&&d>=.25){
 const count=Math.max(1,Math.round(1+2*d)),fruit=fall||dry,flower=fruit?[.14,.12,.11]:[.94,.91,.72];
 for(let i=0;i<count;i++){const a=i*2.399963+j(-.3,.3),h=j(.93,1.17)*(.65+.35*d),at=t=>rad(a,.12*t+.13*t*t,h*t-(fruit?.10*t*t:0));for(let k=0;k<8;k++)tube(at(k/8),at((k+1)/8),.006*(1-.8*k/8),.006*(1-.8*(k+1)/8),dry?old:stem,4);
 const branches=Math.round([7,10,14][L]*(.6+.4*d));for(let k=0;k<branches;k++){const t=.52+.45*k/branches,b=at(t),q=a+k*2.399963,len=j(.065,.14)*(1-.55*k/branches),end=add(b,rad(q,len,.055));tube(b,end,.0017,.00065,stem,3);for(let z=1;z<=([4,6,8][L]);z++){const p=add(b,mul(sub(end,b),z/[4,6,8][L])),tip=add(p,rad(q+(z%2?1:-1),.018,.012));tube(p,tip,.00065,.00035,stem,3);bead(tip,fruit?.004:.0028,flower);if(L>0)bead(add(tip,rad(q,.008,.005)),fruit?.004:.0028,flower);}}
 }
 }
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata = {
  "id": "tz-sabal-minor",
  "scientific": "Sabal minor",
  "common": "Dwarf Palmetto",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=SAMI8",
  "morphology": "https://www.biosci.utexas.edu/prc/DigFlora/Waller/Texas_Dwarf.html",
  "notes": "Single low crown, smooth petioles and pleated green fan blades with a joined basal web and split narrow tips. Erect compound panicles extend beyond leaves; dark fruit can bend stalks. Trunkless garden form, not wet-site arborescent exception. Dry stage retains evergreen foliage with limited damaged older fronds. Segment and fruit detail simplified at low LOD; no imported assets.",
  "stageLabels": {
    "leafy": "Evergreen fans",
    "young": "Developing flower stalks",
    "mature": "Cream flower panicles",
    "fall": "Dark fruit clusters",
    "dry": "Evergreen with weathered fronds"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Frond counts, fan division, reproductive branch counts increase with development; single crown remains fixed. Season independent; young installation stage suppresses panicles.",
  "growthProfile": {
    "scientific": "Sabal minor",
    "habit": "Usually trunkless evergreen fan palm, solitary crown and erect inflorescences",
    "reference": {
      "height": [
        3,
        5
      ],
      "spread": [
        4,
        6
      ],
      "foliage": null
    },
    "design": {
      "height": 4,
      "spread": 5,
      "initialHeight": 1,
      "initialSpread": 1.25,
      "heightYears": 8,
      "spreadYears": 8
    },
    "sources": [
      [
        "Austin Watershed Protection",
        "https://www.austintexas.gov/watershed-protection/plant-guide/palmetto-texas-dwarf"
      ],
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=SAMI8"
      ],
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/sabal-minor/common-name/dwarf-palmetto/"
      ],
      [
        "University of Texas",
        "https://www.biosci.utexas.edu/prc/DigFlora/Waller/Texas_Dwarf.html"
      ]
    ],
    "note": "Austin landscape ranges are 3–5 ft height and 4–6 ft spread; Wildflower Center gives 5–10 ft and occasional tree-size individuals. NC Extension describes slow growth. Chosen garden dimensions, initial stock and eight-year timing are estimates; stalk height may exceed the modeled foliage envelope."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 8200,
      "medium": 5800,
      "low": 3600
    },
    "young": {
      "high": 16036,
      "medium": 10132,
      "low": 5094
    },
    "mature": {
      "high": 16036,
      "medium": 10132,
      "low": 5094
    },
    "fall": {
      "high": 16036,
      "medium": 10132,
      "low": 5094
    },
    "dry": {
      "high": 16036,
      "medium": 10132,
      "low": 5094
    }
  },
  "tests": "75 base and 150 development cases passed with repository validator functions; visual review pending."
};
