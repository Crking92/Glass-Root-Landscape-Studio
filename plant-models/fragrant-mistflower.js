// Ageratina havanensis realism review 01: compact terminal bouquets. Prior mesh blob 59211b1ee52048cc8ef25705c25c783e0f67b925. Meters, Y-up, display RGB. See registry and README for sources.
export function buildMistflower(seed=42,stage="mature",detail="high",development=1){
 const hi=detail==="high",md=detail==="medium",v=[],n=[],c=[],TAU=2*Math.PI;
 let state=seed>>>0;const rand=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),r=(a,b)=>a+(b-a)*rand(),reset=(i,s)=>{state=(Math.imul(seed+s,2654435761)^Math.imul(i+1,1597334677))>>>0;rand()};
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,s)=>a.map(x=>x*s),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),mix=(a,b,t)=>a.map((x,i)=>x*(1-t)+b[i]*t),tone=(a,t)=>a.map(x=>Math.max(0,Math.min(1,x*t))),rad=(a,s,y=0)=>[Math.cos(a)*s,y,Math.sin(a)*s];
 function tri(a,b,d,col){const q=cross(sub(b,a),sub(d,a)),l=Math.hypot(...q);if(l<1e-12)return;const normal=mul(q,1/l);for(const p of [a,b,d]){v.push(...p);n.push(...normal);c.push(...col)}}
 function quad(a,b,d,e,col){tri(a,b,d,col);tri(a,d,e,col)}
 function frame(d){const u=unit(cross(d,Math.abs(d[1])>.92?[1,0,0]:[0,1,0]));return [u,cross(d,u)]}
function connected(pts,radius,col,sides=6){let prev;for(let k=0;k<pts.length;k++){const t=k/(pts.length-1),[u,w]=frame(unit(sub(pts[Math.min(k+1,pts.length-1)],pts[Math.max(k-1,0)]))),rr=radius(t),ring=Array.from({length:sides},(_,j)=>add(pts[k],add(mul(u,rr*Math.cos(j*2*Math.PI/sides)),mul(w,rr*Math.sin(j*2*Math.PI/sides)))));if(prev)for(let j=0;j<sides;j++)quad(prev[j],prev[(j+1)%sides],ring[(j+1)%sides],ring[j],tone(col,.9+.12*Math.cos(j*2*Math.PI/sides)));prev=ring;}}
 function tube(a,b,ra,rb,col,sides=4){const d=unit(sub(b,a)),[u,w]=frame(d),ring=(p,r,i)=>add(p,add(mul(u,r*Math.cos(i*TAU/sides)),mul(w,r*Math.sin(i*TAU/sides))));for(let i=0;i<sides;i++)quad(ring(a,ra,i),ring(a,ra,i+1),ring(b,rb,i+1),ring(b,rb,i),tone(col,.90+.12*Math.cos(i*TAU/sides)))}
 function needle(a,b,w,col){const d=unit(sub(b,a)),[u,s]=frame(d);tri(add(a,mul(u,w)),add(a,mul(u,-w)),b,col);tri(add(a,mul(s,w)),add(a,mul(s,-w)),b,col)}
 const dry=stage==="dry",early=stage==="young",leafy=stage==="leafy",wood=[.46,.35,.25],twig=[.36,.46,.24],green=[.32,.49,.22],cream=[.95,.92,.87],pink=[.85,.75,.76];
 function leaf(p,phi,len,w,tilt,col){
  const d=unit(rad(phi,1,tilt)),side=unit(cross([0,1,0],d)),up=unit(cross(d,side)),steps=hi?10:md?6:4;
  const center=t=>add(p,add(mul(d,len*t),mul(up,len*(.065*Math.sin(Math.PI*t)-.14*t*t))));
  const shape=t=>Math.pow(Math.sin(Math.PI*t),.72)*(1.32-.68*t);
  let prev=null;
  for(let j=0;j<=steps;j++){const t=j/steps,mid=center(t),width=w*shape(t)*(j%2===0?1:.76),row=[add(mid,add(mul(side,-width),mul(up,-width*.10))),add(mid,mul(up,width*.10)),add(mid,add(mul(side,width),mul(up,-width*.10)))];if(prev){quad(prev[0],prev[1],row[1],row[0],tone(col,1.04));quad(prev[1],prev[2],row[2],row[1],tone(col,.87))}prev=row}
  if(hi){const vein=tone(col,1.16);needle(p,center(.84),.00048,vein);for(const k of [-1,1])needle(p,add(center(.48),mul(side,k*w*.72)),.00038,vein)}
 }
 function pair(p,phi,id,small=false){reset(id,111);const len=r(.033,.065)*(small?.72:1),width=len*r(.27,.40),col=tone(mix(green,[.43,.55,.29],r(0,.55)),r(.77,1.24));for(let k=0;k<2;k++){const a=phi+k*Math.PI+r(-.13,.13),pet=add(p,rad(a,r(.006,.013),r(-.004,.002)));tube(p,pet,.00065,.00036,twig,3);leaf(pet,a,len*r(.86,1.12),width,r(-.55,.18),tone(col,r(.91,1.1)))}}
 function head(p,phi,id,bud){
  reset(id,241);const d=unit(rad(phi,r(.03,.36),1)),[u,w]=frame(d),size=r(.85,1.15),base=add(p,mul(d,.0018)),rim=add(p,mul(d,.0045*size));tube(p,base,.0011,.0027*size,twig,5);tube(base,rim,.0027*size,.0034*size,tone(twig,.89),5);
  if(bud){tube(rim,add(rim,mul(d,.002)),.0033*size,.0018*size,tone(mix(pink,twig,.35),r(.9,1.1)),5);return}
  const count=hi?12:md?9:5;
  for(let j=0;j<count;j++){
   const a=j*2.399,radial=Math.sqrt((j+.25)/count)*.0031*size,dir=add(mul(u,Math.cos(a)),mul(w,Math.sin(a))),root=add(rim,mul(dir,radial*.70)),end=add(root,add(mul(d,r(.0032,.0050)*size),mul(dir,.0017*size))),col=tone(mix(cream,pink,r(0,.24)),r(.93,1.05));
   const crossWidth=.00070*size;for(const x of [u,w])quad(add(root,mul(x,.00038*size)),add(root,mul(x,-.00038*size)),add(end,mul(x,-crossWidth)),add(end,mul(x,crossWidth)),col);
   if(hi){for(let k=0;k<5;k++){const a=k*TAU/5,petal=add(mul(u,Math.cos(a)),mul(w,Math.sin(a))),side=add(mul(u,-Math.sin(a)),mul(w,Math.cos(a)));tri(add(end,mul(side,.00035)),add(end,mul(side,-.00035)),add(end,add(mul(petal,.0011),mul(d,.0007))),col)}}
   for(const k of [-1,1]){const tip=add(end,add(mul(d,r(.0028,.0052)*size),mul(dir,k*.0018*size)));needle(end,tip,(hi?.00018:md?.00028:.00044)*size,tone(cream,r(.95,1.04)))}
  }
 }
 // Compact terminal corymb-like bouquet: a common peduncle, several short
 // secondary sprays, and closely spaced individual discoid heads.
 function cluster(p,phi,id){
  reset(id,173);
  const axis=unit(rad(phi,r(.22,.48),1)),[u,w]=frame(axis),size=r(.85,1.16),groups=hi?4:3,heads=hi?4:md?4:3,openChance=early?.34:.94;
  const hub=add(p,mul(axis,r(.027,.044))),apex=add(hub,mul(axis,.022*size));
  tube(p,hub,.00135,.00085,twig,4);tube(hub,apex,.00085,.00045,twig,4);
  const radial=a=>add(mul(u,Math.cos(a)),mul(w,Math.sin(a)));
  for(let j=0;j<groups;j++){
   reset(id*10+j,181);
   const ang=phi+j*TAU/groups+r(-.23,.23),dir=radial(ang),rr=r(.013,.022)*size,hh=r(.018,.026)*size;
   const fork=add(hub,add(mul(dir,rr*.57),mul(axis,hh*.48))),center=add(hub,add(mul(dir,rr),mul(axis,hh)));
   tube(hub,fork,.00070,.00043,twig,3);
   for(let k=0;k<heads;k++){
    reset(id*100+j*10+k,197);
    const beta=ang+k*2.399,spread=(k===0?.0025:r(.0055,.0105))*size,side=radial(beta),end=add(center,add(mul(side,spread),mul(axis,r(-.003,.005)*size))),bud=rand()>openChance;
    tube(fork,end,.00043,.00023,twig,3);
    if(dry){tube(end,add(end,mul(axis,.005)),.0019,.0011,[.51,.40,.27],4);for(let z=0;z<(hi?5:3);z++)needle(add(end,mul(axis,.005)),add(end,add(mul(radial(beta+z*2.399),.0035),mul(axis,.010))),.00025,[.76,.68,.53]);}
    else head(end,beta,id*100+j*10+k,bud);
   }
  }
  // A central head joins the sprays into one coherent, gently domed cap.
  const terminal=add(apex,mul(axis,.006*size));tube(apex,terminal,.00045,.00024,twig,3);
  if(dry){tube(terminal,add(terminal,mul(axis,.006)),.0019,.0011,[.51,.40,.27],4);}
  else head(terminal,phi,id*100+99,early);
 }
 reset(0,17);const scale=r(.90,1.14),height=r(.88,1.14),main=Math.max(2,Math.round((hi?12:md?9:6)*(.28+.72*development))),branches=Math.max(2,Math.round((hi?5:md?4:3)*(.55+.45*development))),shoots=Math.max(2,Math.round((hi?3:md?2:2)*(.65+.35*development)));
 for(let i=0;i<main;i++){
  reset(i,31);const a=i*2.399+r(-.38,.38),base=rad(a,r(.015,.08),.006),reach=r(.25,.48)*scale,h=r(.48,.88)*height,thick=r(.012,.022),pts=[];
  for(let k=0;k<=7;k++){const t=k/7;pts.push(add(base,rad(a+.22*Math.sin(t*3),reach*t**.88,h*t)));}connected(pts,t=>thick*(1-.85*t),wood,hi?8:5);
  for(let j=0;j<branches;j++){
   reset(i*20+j,43);const f=.13+j*.79/(branches-1),k=Math.min(6,Math.floor(f*7)),p=add(pts[k],mul(sub(pts[k+1],pts[k]),f*7-k)),phi=a+(j%2?1:-1)*r(.40,1.4),reach2=r(.13,.30)*(1-.46*f)*scale,up=r(.12,.24)*(1-.30*f)*height,q=add(p,rad(phi,reach2*.50,up*.42)),tip=add(p,rad(phi,reach2,up));tube(p,q,.004,.0022,wood,5);tube(q,tip,.0022,.0010,twig,4);
   const on=t=>t<.5?add(p,mul(sub(q,p),t*2)):add(q,mul(sub(tip,q),(t-.5)*2));
   for(let l=0;l<(hi?3:md?2:1);l++){const id=700000+i*100+j*10+l;reset(id,71);if(!dry||rand()>.32)pair(on((l+.5)/(hi?3:md?2:1)),phi+l*Math.PI/2,id,true)}
   for(let k=0;k<shoots;k++){
    reset(i*100+j*10+k,57);const t=.24+k*.71/(shoots-1),p0=on(t),pa=phi+(k%2?1:-1)*r(.35,1.2),len=r(.09,.19),end=add(p0,rad(pa,len*.60,len*.78)),m=add(p0,mul(sub(end,p0),.46));tube(p0,m,.0018,.0011,twig,4);tube(m,end,.0011,.00065,twig,4);
    const nodes=Math.max(2,Math.round((hi?4:md?4:3)*(.65+.35*development)));for(let z=0;z<nodes;z++){const id=i*10000+j*1000+k*100+z;reset(id,71);if(!dry||rand()>.32)pair(add(p0,mul(sub(end,p0),(z+.38)/nodes)),pa+z*Math.PI/2,id)}
    const id=i*100+j*10+k;reset(id,93);
    // Prioritize the outward/distal shoots, with a few upper secondary sprays.
    // Leave interior shoots vegetative so the canopy reads green between bouquets.
    const distal=k===shoots-1,upperSecondary=j>=branches-2&&k===shoots-2;
    const chance=distal?(dry?.50:early?.58:stage==="fall"?.94:.86):upperSecondary?(dry?.12:early?.16:stage==="fall"?.45:.30):0;
    if(!leafy&&rand()<chance)cluster(end,pa,id);
   }
  }
 }
 return {positions:new Float32Array(v),normals:new Float32Array(n),colors:new Float32Array(c)};
}

export const metadata = {
  "id": "tz-ageratina-havanensis",
  "scientific": "Ageratina havanensis",
  "common": "Fragrant mistflower",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=AGHA4",
  "morphology": "https://www.texaswildbuds.com/ageratina-havanensis.html",
  "notes": "Retains previously approved compact terminal flower bouquets and opposite toothed leaves.",
  "growthArchitecture": true,
  "architectureNote": "Development adds basal stems, lateral branches, shoots and paired foliage nodes; flower clusters retain seasonal behavior. Counts illustrative.",
  "growthProfile": {
    "scientific": "Ageratina havanensis",
    "habit": "Rounded, multistem deciduous shrub with terminal clusters of discoid flowers",
    "reference": {
      "height": [
        3,
        5
      ],
      "spread": [
        2,
        3
      ],
      "foliage": null
    },
    "design": {
      "height": 4,
      "spread": 2.5,
      "initialHeight": 0.75,
      "initialSpread": 0.65,
      "heightYears": 4,
      "spreadYears": 4
    },
    "sources": [
      [
        "Austin Watershed Protection",
        "https://www.austintexas.gov/watershed-protection/plant-guide/mistflower-white"
      ],
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=AGHA4"
      ]
    ],
    "note": "Austin reports height 3–5 ft and spread 2–3 ft. Chosen midpoint target, initial nursery size and time to target are editable estimates, not measured growth. No pruning or frost recovery model."
  },
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Early bloom",
    "mature": "Flowering",
    "fall": "Fall bloom",
    "dry": "Dry heads and foliage"
  },
  "framing": "bounds",
  "triangleCounts": {
    "leafy": {
      "high": 91704,
      "medium": 21150,
      "low": 5856
    },
    "young": {
      "high": 153398,
      "medium": 37278,
      "low": 11938
    },
    "mature": {
      "high": 252764,
      "medium": 59088,
      "low": 17958
    },
    "fall": {
      "high": 285924,
      "medium": 70550,
      "low": 20674
    },
    "dry": {
      "high": 83154,
      "medium": 21450,
      "low": 7332
    }
  },
  "tests": {
    "baseCases": 75,
    "developmentCases": 150,
    "matureEquality": 75,
    "warnings": 0
  },
  "ready": true
};
