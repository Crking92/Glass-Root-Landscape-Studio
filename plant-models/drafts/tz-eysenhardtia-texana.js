// MIT original procedural mesh, Y-up meters.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const L=detail==='high'?2:detail==='medium'?1:0,d=Math.max(0,Math.min(1,development)),P=[],N=[],C=[],tau=2*Math.PI;
 let state=seed>>>0;const r=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r();
 const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rad=(a,x,y)=>[Math.cos(a)*x,y,Math.sin(a)*x],tone=(c,v)=>c.map(x=>Math.max(0,Math.min(1,x*v)));
 function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(Math.hypot(...n)<.5)return;for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col);}}
 function tube(a,b,w,v,col,k=4){const f=unit(sub(b,a)),u=unit(cross(f,Math.abs(f[1])>.9?[1,0,0]:[0,1,0])),z=cross(f,u);for(let i=0;i<k;i++){const o=t=>add(mul(u,Math.cos(t*tau/k)),mul(z,Math.sin(t*tau/k))),A=add(a,mul(o(i),w)),B=add(a,mul(o(i+1),w)),D=add(b,mul(o(i),v)),E=add(b,mul(o(i+1),v));tri(A,D,B,col);tri(B,D,E,col);}}
 const dry=stage==='dry',fall=stage==='fall',green=fall?[.47,.48,.23]:[.31,.47,.23],wood=[.42,.39,.35],twig=[.40,.32,.27];
 function leaflet(a,az,len,w,col){const v=rad(az,1,j(-.15,.28)),u=rad(az+Math.PI/2,1,0),m=add(a,mul(v,len*.5)),tip=add(a,mul(v,len)),ridge=add(m,[0,w*.18,0]),left=add(m,mul(u,w)),right=add(m,mul(u,-w));if(L===0){tri(a,left,tip,col);tri(a,tip,right,tone(col,.88));}else{tri(a,left,ridge,col);tri(left,tip,ridge,col);tri(a,ridge,right,tone(col,.90));tri(right,ridge,tip,col);}}
 function leaf(a,az){const len=j(.055,.087),v=rad(az,1,j(.06,.28)),tip=add(a,mul(v,len)),pairs=[7,10,15][L],col=tone(green,j(.84,1.18));if(L>0)tube(a,tip,.0005,.00022,twig,3);
 for(let k=0;k<pairs;k++){const t=(k+1)/(pairs+1),b=add(a,mul(v,len*t)),l=j(.005,.009)*(L===0?1.55:1)*(.55+.45*Math.sin(Math.PI*t));leaflet(b,az+1.02,l,l*.30,col);leaflet(b,az-1.02,l,l*.30,col);}leaflet(tip,az,.007,.002,col);}
 function spike(a,az,fruit){const len=j(.045,.105),v=unit(rad(az,.26,1)),tip=add(a,mul(v,len));tube(a,tip,.001,.00035,twig,3);const n=[9,14,22][L];for(let k=0;k<n;k++){const t=(k+.5)/n,q=az+k*2.399963,root=add(a,mul(v,t*len)),b=add(root,rad(q,.003,0)),col=fruit?[.48,.36,.22]:tone([.96,.94,.80],j(.91,1.04));if(fruit){leaflet(b,q,.009,.0026,col);continue;}const s=L===0?.0035:.0025,top=add(b,[0,s,0]),side=rad(q+Math.PI/2,s,0),front=rad(q,s,0);tri(top,add(b,side),add(b,front),col);tri(top,add(b,front),sub(b,side),col);tri(top,sub(b,side),sub(b,front),col);tri(top,sub(b,front),add(b,side),col);}}
 const stems=Math.round([7,11,16][L]*(.30+.70*d)),nodes=Math.round(5+4*d);
 for(let i=0;i<stems;i++){const az=i*2.399963+j(-.3,.3),h=j(.85,1.55)*(.62+.38*d),spread=j(.22,.48)*(.6+.4*d),at=t=>rad(az,spread*t**1.35,.012+h*t),base=at(0);
 let last=base;for(let k=1;k<=nodes;k++){const t=k/nodes,p=at(t),w=.012*(1-.9*t);tube(last,p,w+.001,w,wood,L===2?6:4);last=p;
 if(k<2)continue;
 const branchCount=k>=3&&d>.3?2:1;for(let z=0;z<branchCount;z++){if(r()>.62+.28*d)continue;const a=az+(z?-.9:.9)+j(-.4,.4),len=j(.11,.29)*(1-.42*t)*(.7+.3*d),end=add(p,rad(a,len,j(.06,.18))),mid=add(p,mul(sub(end,p),.53));tube(p,mid,.003,.0017,wood,4);tube(mid,end,.0017,.00055,twig,3);
 const leaves=Math.round(3+4*d);for(let k=1;k<=leaves;k++){const b=add(p,mul(sub(end,p),k/(leaves+1)));if(!dry&&(!fall||r()<.65))leaf(b,a+(k%2?1.25:-1.25));}
 if(d>.3&&k>=3&&r()<.65){const a2=a+(z?1:-1),tip=add(mid,rad(a2,len*.55,.08));tube(mid,tip,.0014,.00035,twig,3);if(!dry&&(!fall||r()<.65)){leaf(add(mid,mul(sub(tip,mid),.45)),a2+1.1);leaf(tip,a2-1.1);}if(stage!=='leafy'&&r()<(dry?.18:stage==='young'?.18:fall?.38:.7))spike(tip,a2,dry||fall&&r()<.65);}
 if(stage!=='leafy'&&r()<(dry?.18:stage==='young'?.2:fall?.4:.8))spike(end,a,dry||fall&&r()<.65);
 }
 if(k===nodes){if(!dry)leaf(p,az+1);if(stage!=='leafy'&&r()<(dry?.25:stage==='young'?.3:fall?.65:.92))spike(p,az,dry||fall&&r()<.65);}
 }}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata = {
  "id": "tz-eysenhardtia-texana",
  "scientific": "Eysenhardtia texana",
  "common": "Texas Kidneywood",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=EYTE",
  "morphology": "https://w3.biosci.utexas.edu/prc/K12/pages/Eysenhardtia%20texana.html",
  "notes": "Open irregular multi-stem shrub with gray bark, fine alternate odd-pinnate leaves and narrow terminal white spike-like racemes. Lower LOD enlarges leaflets while preserving compound leaf silhouette. Dried pods and small flowers simplified; cold/drought leaf loss illustrative. No thorns or imported assets.",
  "stageLabels": {
    "leafy": "Fine compound foliage",
    "young": "Early bloom",
    "mature": "White flower spikes",
    "fall": "Sparse flowers and pods",
    "dry": "Leafless stems and pods"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Basal stems, branch nodes, secondary branching and compound leaf sites increase with development, independently of seasonal appearance.",
  "growthProfile": {
    "scientific": "Eysenhardtia texana",
    "habit": "Open, unarmed, multi-stem shrub or small tree with finely pinnate leaves",
    "reference": {
      "height": [
        3,
        10
      ],
      "spread": [
        6,
        8
      ],
      "foliage": null
    },
    "design": {
      "height": 8,
      "spread": 5,
      "initialHeight": 1.5,
      "initialSpread": 1,
      "heightYears": 5,
      "spreadYears": 5
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=EYTE"
      ],
      [
        "Austin Watershed Protection",
        "https://www.austintexas.gov/watershed-protection/plant-guide/kidneywood"
      ],
      [
        "University of Texas Vascular Plants of Williamson County",
        "https://w3.biosci.utexas.edu/prc/K12/pages/Eysenhardtia%20texana.html"
      ],
      [
        "Texas A&M Rangelands",
        "https://rangeplants.tamu.edu/plant/texas-kidneywood/"
      ]
    ],
    "note": "Wildflower Center gives 3–10 ft height; Austin gives 8–15 ft height and 6–8 ft spread. Retain existing 8 x 5 ft design for managed landscape; 5 ft spread is narrower than Austin's range and is not a natural maximum. Initial sizes and five-year timing are editable estimates. Texas A&M calls foliage evergreen while Wildflower Center and Williamson County flora describe deciduous leaves; model includes an illustrative winter leafless state."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 224896,
      "medium": 118342,
      "low": 26244
    },
    "young": {
      "high": 247198,
      "medium": 113266,
      "low": 26306
    },
    "mature": {
      "high": 264524,
      "medium": 125576,
      "low": 31668
    },
    "fall": {
      "high": 170310,
      "medium": 84244,
      "low": 20148
    },
    "dry": {
      "high": 12832,
      "medium": 5982,
      "low": 2642
    }
  },
  "tests": "75 base and 150 development cases passed using actual repository validator functions; shared profile valid; visual review pending."
};
