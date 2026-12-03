// MIT original procedural geometry.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const L=detail==='high'?2:detail==='medium'?1:0,d=Math.max(0,Math.min(1,development)),P=[],N=[],C=[],tau=2*Math.PI;let state=seed>>>0;const r=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r(),add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rad=(a,x,y)=>[Math.cos(a)*x,y,Math.sin(a)*x],tone=(c,v)=>c.map(x=>Math.max(0,Math.min(1,x*v)));
 function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(Math.hypot(...n)<.5)return;for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col);}}
 function tube(a,b,w,v,col,k=5){const f=unit(sub(b,a)),u=unit(cross(f,Math.abs(f[1])>.9?[1,0,0]:[0,1,0])),z=cross(f,u);for(let i=0;i<k;i++){const off=t=>add(mul(u,Math.cos(t*tau/k)),mul(z,Math.sin(t*tau/k))),A=add(a,mul(off(i),w)),B=add(a,mul(off(i+1),w)),D=add(b,mul(off(i),v)),E=add(b,mul(off(i+1),v));tri(A,D,B,col);tri(B,D,E,col);}}
 function leaf(o,a,len,w,rise,col,serrate=false){const u=rad(a+Math.PI/2,1,0),v=rad(a,1,rise);let old=o,edges=[o,o];const n=[2,2,3][L];for(let k=1;k<=n;k++){let t=k/n,m=add(o,mul(v,len*t)),ww=w*Math.sin(Math.PI*t)**.8*(serrate&&k%2?.78:1),q=[add(add(m,mul(u,ww)),[0,-ww*.15,0]),add(add(m,mul(u,-ww)),[0,-ww*.15,0])];for(let h=0;h<2;h++){tri(old,edges[h],q[h],col);tri(old,q[h],m,tone(col,h?.88:1));}old=m;edges=q;}}
 function berry(o,w,h,col){const a=add(o,[0,-h,0]),b=add(o,[0,h,0]);for(let k=0;k<6;k++){let p=add(o,rad(k*tau/6,w,0)),q=add(o,rad((k+1)*tau/6,w,0));tri(a,p,q,col);tri(b,q,p,tone(col,1.12));}}
 function flower(o,a,w,col,n=5){for(let k=0;k<n;k++){let b=a+k*tau/n,m=add(o,rad(b,w*.65,.12*w)),tip=add(o,rad(b,w,.03*w)),u=rad(b+Math.PI/2,w*.32,0);tri(o,add(m,u),tip,col);tri(o,tip,sub(m,u),tone(col,.90));}}
 const dry=stage==='dry',fall=stage==='fall',bloom=stage==='young'||stage==='mature'; const stem=dry?[.53,.41,.25]:[.34,.45,.25],green=fall?[.45,.46,.23]:[.27,.43,.25],H=7*.3048,R=3*.1524;
 function blade(o,a,len,w,col){const side=rad(a+Math.PI/2,1,0),steps=[3,5,7][L];let old=[o,o,o];for(let k=1;k<=steps;k++){let t=k/steps,p=add(o,rad(a,len*t,len*(.31*Math.sin(Math.PI*t)-.18*t*t))),ww=w*Math.sin(Math.PI*t)**.80,q=[add(add(p,mul(side,ww)),[0,-ww*.52,0]),p,add(add(p,mul(side,-ww)),[0,-ww*.52,0])];for(let s=0;s<2;s++){tri(old[s],q[s],q[s+1],col);tri(old[s],q[s+1],old[s+1],tone(col,s?.83:1));}old=q;}}
 function head(o,a,show){const axis=unit(rad(a,1,.65)),u=rad(a+Math.PI/2,1,0),v=unit(cross(axis,u)),disk=j(.012,.017),size=j(.026,.036),base=add(o,mul(axis,.004)),tip=add(o,mul(axis,.012));const ring=(ang,radius,p)=>add(add(p,mul(u,Math.cos(ang)*radius)),mul(v,Math.sin(ang)*radius));for(let k=0;k<12;k++){let ang=k*tau/12,next=(k+1)*tau/12,A=ring(ang,disk,base),B=ring(next,disk,base),q=ring(ang,disk*.8,tip);tri(o,A,B,[.32,.38,.19]);tri(tip,A,B,show?[.61,.43,.08]:[.32,.22,.12]);tri(A,q,B,[.32,.38,.19]);if(show){let b=ring(ang,disk,tip),m=ring(ang,size*.81,tip),e=ring(ang,size,add(tip,mul(axis,-.003))),side=add(mul(u,-Math.sin(ang)*.0045),mul(v,Math.cos(ang)*.0045));tri(b,add(m,side),e,[.98,.71,.04]);tri(b,e,sub(m,side),[.91,.59,.025]);}}if(L>0){for(let k=0;k<[0,13,29][L];k++){let ang=k*2.4,p=ring(ang,disk*.86*Math.sqrt((k+1)/29),tip);berry(p,.0016,.0019,show?[.83,.56,.07]:[.42,.31,.15]);}}}
 const count=Math.round([7,12,18][L]*(.25+.75*d)),nodes=Math.round([12,16,21][L]*(.55+.45*d));for(let i=0;i<count;i++){let a=i*2.4+j(-.28,.28),offset=R*.72*Math.sqrt(i/Math.max(1,count-1))*(.40+.60*d),root=rad(a,offset,.003),prev=root,h=H*j(.72,1.04)*(.58+.42*d),reach=j(.045,.15),col=tone(green,j(.84,1.18));for(let k=1;k<=nodes;k++){let t=k/nodes,p=add(root,rad(a,reach*t*t,h*t));tube(prev,p,.0055*(1-.60*(k-1)/nodes),.0055*(1-.60*t),stem,[3,4,5][L]);let az=a+k*2.4;if(!dry&&(!(bloom||fall)||t>.18)){let len=j(.14,.25)*(1-.58*t);blade(p,az,len,len*j(.075,.115),col);}if((bloom||fall||dry)&&t>.48&&(k%2===0||k===nodes)){let heads=L===2&&t<.78?2:1;for(let b=0;b<heads;b++){let a2=az+b*1.4,q=add(p,rad(a2,j(.035,.080),j(.015,.045)));tube(p,q,.0025,.0014,stem,3);head(q,a2,bloom||(fall&&r()<.18));}}prev=p;}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata = {
  "id": "tz-helianthus-maximiliani",
  "scientific": "Helianthus maximiliani",
  "common": "Maximilian Sunflower",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=HEMA2",
  "morphology": "https://w3.biosci.utexas.edu/prc/K12/pages/Helianthus%20maximiliani.html",
  "notes": "Narrow longitudinally folded leaves, mostly unbranched erect shoots, axillary and terminal yellow ray heads with darker disks; lower leaf loss at flowering. USDA FEIS and UT Williamson County flora document rhizomes. Represent ramets within target footprint, not off-footprint spread. Recommend bounded upright shoot colony overlay for sunny suitable beds, additional capacity installation/Y1/Y3/Y5/Y10/mature 0/.20/.55/.80/1/1 (illustrative, not measured); seasonal dry stems, no guarantee of establishment. No county nativity change.",
  "stageLabels": {
    "leafy": "Leafy shoots",
    "young": "Early bloom",
    "mature": "Flowering",
    "fall": "Seed maturation",
    "dry": "Dry stems"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Development varies rhizome-derived shoot number, occupied footprint, node count, leaves and reproductive sites; season independent.",
  "growthProfile": {
    "scientific": "Helianthus maximiliani",
    "habit": "Tall rhizomatous perennial, erect leafy stems",
    "reference": {
      "height": [
        3,
        10
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 7,
      "spread": 3,
      "initialHeight": 0.75,
      "initialSpread": 0.65,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=HEMA2"
      ],
      [
        "University of Texas Williamson County flora",
        "https://w3.biosci.utexas.edu/prc/K12/pages/Helianthus%20maximiliani.html"
      ],
      [
        "USDA Forest Service FEIS",
        "https://research.fs.usda.gov/feis/species-reviews/helmax"
      ]
    ],
    "note": "WFC gives 3–10 ft height; spread unverified. Existing 7 x 3 ft design retained. Stock and timing estimated, not measured."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 13608,
      "medium": 4992,
      "low": 1344
    },
    "young": {
      "high": 79272,
      "medium": 17880,
      "low": 3052
    },
    "mature": {
      "high": 79272,
      "medium": 17880,
      "low": 3052
    },
    "fall": {
      "high": 76080,
      "medium": 16608,
      "low": 2524
    },
    "dry": {
      "high": 66960,
      "medium": 13416,
      "low": 1680
    }
  },
  "tests": "Actual repository pure validators: 75 base, 150 development; Studio validProfile true; issues []. Browser review pending."
};
