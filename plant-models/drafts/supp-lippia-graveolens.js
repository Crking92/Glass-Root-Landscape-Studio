// MIT original procedural Mexican oregano (Lippia graveolens), supplemental palette only.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const L=detail==='high'?2:detail==='medium'?1:0,d=Math.max(0,Math.min(1,development)),P=[],N=[],C=[],tau=2*Math.PI;
 let state=seed>>>0;const rand=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*rand();
 const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rad=(a,x,y)=>[Math.cos(a)*x,y,Math.sin(a)*x],tone=(c,v)=>c.map(x=>Math.max(0,Math.min(1,x*v)));
 function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(Math.hypot(...n)<.5)return;for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col);}}
 function tube(a,b,w,v,col,k=4){const f=unit(sub(b,a)),u=unit(cross(f,Math.abs(f[1])>.9?[1,0,0]:[0,1,0])),z=cross(f,u);for(let i=0;i<k;i++){const o=t=>add(mul(u,Math.cos(t*tau/k)),mul(z,Math.sin(t*tau/k))),A=add(a,mul(o(i),w)),B=add(a,mul(o(i+1),w)),D=add(b,mul(o(i),v)),E=add(b,mul(o(i+1),v));tri(A,D,B,col);tri(B,D,E,col);}}
 const dry=stage==='dry',fall=stage==='fall',green=dry?[.35,.37,.25]:fall?[.34,.43,.24]:[.28,.43,.22],wood=[.39,.23,.17],twig=[.39,.31,.21];
 function leaf(a,az){
 const len=j(.020,.052)*(L===0?1.25:1),wide=len*j(.24,.37)*(L===0?1.2:1),v=rad(az,1,j(-.12,.36)),u=rad(az+Math.PI/2,1,0),col=tone(green,j(.78,1.23)),base=add(a,mul(v,.007));
 let old=base,edges=[base,base];const steps=[2,4,6][L];
 for(let k=1;k<=steps;k++){const t=k/steps,m=add(add(base,mul(v,len*t)),[0,Math.sin(t*Math.PI)*len*.08,0]),w=wide*Math.sin(Math.PI*t)**.65*(k%2?.89:1),q=[add(add(m,mul(u,w)),[0,-w*.15,0]),add(add(m,mul(u,-w)),[0,-w*.15,0])];for(let h=0;h<2;h++){tri(old,edges[h],q[h],tone(col,h?.91:1));tri(old,q[h],m,col);}old=m;edges=q;}
 if(L===2)tube(base,add(base,mul(v,len*.9)),.00045,.00015,tone(col,1.18),3);
 }
 function cluster(a,az,fruit){
 const stem=add(a,rad(az,j(.006,.016),j(.009,.023)));tube(a,stem,.00085,.00045,twig,3);
 const flowers=[4,6,9][L],size=L===0?.0026:.00165;
 for(let n=0;n<flowers;n++){const q=az+n*2.399963,t=Math.sqrt(n/flowers),b=add(stem,rad(q,.006*t,.005*(1-t))),top=add(b,[0,.0025,0]);const bract=[.39,.46,.24];tri(b,add(b,rad(q+.8,.002,0)),top,bract);tri(b,top,add(b,rad(q-.8,.002,0)),bract);
 const c=fruit?[.31,.24,.16]:[.96,.94,.78],center=add(top,[0,.0004,0]);
 if(fruit){for(let k=0;k<4;k++)tri(center,add(b,rad(k*tau/4,size*.7,0)),add(b,rad((k+1)*tau/4,size*.7,0)),c);continue;}
 for(let k=0;k<5;k++){const h=q+k*tau/5,m=add(top,rad(h,size,0)),u=rad(h+Math.PI/2,size*.48,0);tri(center,add(m,u),sub(m,u),c);}
 tri(center,add(top,rad(q,.0007,0)),add(top,rad(q+2,.0007,0)),[.92,.72,.16]);}
 }
 const count=Math.round([11,22,36][L]*(.32+.68*d)),nodes=Math.round(4+4*d);
 for(let i=0;i<count;i++){const a=i*2.399963+j(-.25,.25),spread=j(.18,.48)*(.65+.35*d),height=j(.48,.94)*(.72+.28*d),root=rad(a,j(.012,.06),.006);let last=root;
 for(let k=1;k<=nodes;k++){const t=k/nodes,az=a+j(-.14,.14),p=rad(az,spread*t**1.3,.015+height*t);tube(last,p,.006*(1-.8*t),.004*(1-.8*t),k<4?wood:twig,4);
 if(!dry||rand()<.28){leaf(p,az+1.35);leaf(p,az-1.35);}
 if(k>=2&&k<nodes&&rand()<.42+.4*d){const q=az+(i%2?1:-1),tip=add(p,rad(q,j(.06,.16),j(.07,.18))),m=add(p,mul(sub(tip,p),.52));tube(p,m,.0021,.0014,twig,3);tube(m,tip,.0014,.0006,twig,3);
 for(let z=1;z<=2+Math.round(2*d);z++){const x=add(p,mul(sub(tip,p),z/(2+Math.round(2*d))));if(!dry||rand()<.28){leaf(x,q+1.3);leaf(x,q-1.3);}if(stage!=='leafy'&&rand()<(dry?.06:stage==='young'?.09:fall?.18:.28))cluster(x,q+(z%2?1:-1),dry||fall&&rand()<.55);}}
 if(stage!=='leafy'&&k>=3&&rand()<(dry?.08:stage==='young'?.13:fall?.25:.40))cluster(p,az+1.2,dry||fall&&rand()<.55);last=p;}
 }
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata = {
  "id": "supp-lippia-graveolens",
  "scientific": "Lippia graveolens",
  "common": "Mexican Oregano (supplemental; local nativity unverified)",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ligr6",
  "morphology": "https://www.texaswildbuds.com/lippia-graveolens.html",
  "notes": "Upright open woody shrub with slender reddish branches, opposite oblong leaves with shallow rounded teeth, and axillary clusters of tiny pale five-lobed flowers with yellow centers. Low LOD enlarges leaves and flower marks illustratively. Frost-stress state is illustrative; not a calendar prediction. This is Lippia graveolens, not pink-flowered Poliomintha longiflora. Supplemental landscape use authorized; local native status unverified.",
  "stageLabels": {
    "leafy": "Green shrub",
    "young": "Early flowering",
    "mature": "White axillary clusters",
    "fall": "Flowers and fruits",
    "dry": "Cold-stressed stems"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Basal stem counts, node counts, secondary twig distribution and leaf pairs increase independently with maturity; season independent.",
  "growthProfile": {
    "scientific": "Lippia graveolens",
    "habit": "Upright to spreading aromatic woody shrub with slender branches",
    "reference": {
      "height": [
        3,
        9
      ],
      "spread": [
        3,
        6
      ],
      "foliage": null
    },
    "design": {
      "height": 5,
      "spread": 4,
      "initialHeight": 0.75,
      "initialSpread": 0.75,
      "heightYears": 3,
      "spreadYears": 3
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=ligr6"
      ],
      [
        "Texas Wildbuds (citing regional floras)",
        "https://www.texaswildbuds.com/lippia-graveolens.html"
      ],
      [
        "University of Arizona Campus Arboretum",
        "https://apps.cals.arizona.edu/arboretum/taxon.aspx?id=1292"
      ],
      [
        "Cypress Basin Master Gardeners / AgriLife",
        "https://cbmga.org/oregano-mexican-2/"
      ]
    ],
    "note": "Height 3–9 ft from Texas Wildbuds; Wildflower Center up to about 8 ft. Spread range combines 3–4 ft garden report and 6 ft arboretum maximum, not a single population measurement. Retain existing palette 5 x 4 ft design. Initial size and timing are editable estimates, not measured local rates; freeze and regrowth depend on site."
  },
  "ready": true,
  "eligibility": "Owner explicitly requested this one existing supplemental landscape record on 2026-12-02. Do not reclassify as regional native or expand other supplemental taxa. Publisher must handle explicit assignment exception; current lane whitelist does not include this ID.",
  "triangleCounts": {
    "leafy": {
      "high": 59260,
      "medium": 19356,
      "low": 5120
    },
    "young": {
      "high": 69030,
      "medium": 23998,
      "low": 6086
    },
    "mature": {
      "high": 81812,
      "medium": 28562,
      "low": 8258
    },
    "fall": {
      "high": 74582,
      "medium": 26024,
      "low": 7286
    },
    "dry": {
      "high": 23312,
      "medium": 9044,
      "low": 2648
    }
  },
  "tests": "75 base and 150 developmental cases passed with repository validator functions; visual and real-scene tests pending."
};
